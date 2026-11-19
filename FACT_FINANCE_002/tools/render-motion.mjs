import { chromium } from 'playwright';
import sharp from 'sharp';
import { startServer } from './serve.mjs';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

function findBrowser() {
  if (process.env.CHROME_PATH && fsSync.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome'
  ];
  for (const c of candidates) {
    if (fsSync.existsSync(c)) return c;
  }
  return undefined;
}

async function buildQaSheet(selectedPaths, outPath = 'output/qa_sheet.png') {
  const cols = 4;
  const rows = Math.ceil(selectedPaths.length / cols);
  const cellW = 270;
  const cellH = 480;
  const tiles = await Promise.all(
    selectedPaths.slice(0, 16).map(async (p, idx) => ({
      input: await sharp(p).resize(cellW, cellH).png().toBuffer(),
      left: (idx % cols) * cellW,
      top: Math.floor(idx / cols) * cellH
    }))
  );
  await sharp({
    create: {
      width: cols * cellW,
      height: rows * cellH,
      channels: 3,
      background: { r: 10, g: 10, b: 14 }
    }
  })
    .composite(tiles)
    .png()
    .toFile(outPath);
}

const cfg = JSON.parse(await fs.readFile('episode.json', 'utf8'));
const width = Number(process.env.WIDTH || cfg.width);
const height = Math.round(width * 16 / 9);
const fps = Number(process.env.FPS || cfg.fps);
const frames = Math.round(cfg.duration * fps);
const finalOut = process.env.OUTPUT || cfg.output;
const visualOut = cfg.visualOutput || 'output/FACT_template_v3_visual.mp4';
const preview = process.env.PREVIEW === '1' || process.argv.includes('--preview');

await fs.mkdir('output', { recursive: true });
await fs.mkdir('output/frames', { recursive: true });
await fs.mkdir('output/selected', { recursive: true });

const port = Number(process.env.PORT || 8129);
const server = await startServer(port);
const executablePath = findBrowser();
const started = performance.now();

const browser = await chromium.launch({
  ...(executablePath ? { executablePath } : {}),
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--force-color-profile=srgb'
  ]
});

try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => {
    if (m.type() === 'error' && !m.text().includes('favicon')) errors.push(m.text());
  });

  await page.goto(`http://127.0.0.1:${port}/?render=1`);
  await page.waitForFunction(() => window.factReady && window.__player, { timeout: 60000 });
  await page.evaluate(() => window.__player.enableRenderMode?.());

  const seek = async t => {
    await page.evaluate(t => new Promise(resolve => {
      window.__player.renderSeek(t);
      requestAnimationFrame(() => resolve());
    }), t);
    const actual = await page.evaluate(() => window.__lastFactTime);
    if (Math.abs(actual - t) > 1e-6) throw Error(`Seek mismatch ${actual} / ${t}`);
  };

  await seek(cfg.qaSeek[0]);
  const shot1 = await page.screenshot({ type: 'png' });
  await seek(cfg.qaSeek[1]);
  await seek(cfg.qaSeek[0]);
  const shot2 = await page.screenshot({ type: 'png' });

  const byteExact = shot1.equals(shot2);
  let changedPixels = 0;
  let maxChannelDifference = 0;
  if (!byteExact) {
    const a = await sharp(shot1).removeAlpha().raw().toBuffer();
    const b = await sharp(shot2).removeAlpha().raw().toBuffer();
    if (a.length !== b.length) throw Error('Seek image dimensions changed');
    for (let i = 0; i < a.length; i += 3) {
      let changed = false;
      for (let j = 0; j < 3; j++) {
        const d = Math.abs(a[i + j] - b[i + j]);
        maxChannelDifference = Math.max(maxChannelDifference, d);
        changed ||= d > 0;
      }
      if (changed) changedPixels++;
    }
  }
  const deterministic = byteExact || (maxChannelDifference <= 1 && changedPixels <= width * height * 0.0005);
  if (!deterministic) {
    await fs.writeFile('output/seek-a.png', shot1);
    await fs.writeFile('output/seek-b.png', shot2);
    throw Error(`Non-deterministic seek: changedPixels=${changedPixels}, maxChannelDifference=${maxChannelDifference}`);
  }

  const selectedPaths = [];
  for (const t of cfg.qaTimes) {
    await seek(t);
    const p = `output/selected/${String(t).replace('.', '_')}s.png`;
    await page.screenshot({ path: p });
    selectedPaths.push(p);
  }
  await buildQaSheet(selectedPaths, 'output/qa_sheet.png');

  if (preview) {
    console.log(JSON.stringify({ event: 'preview-ready', width, height, fps, deterministic, byteExact, changedPixels, qaSheet: 'output/qa_sheet.png', errors }));
    if (errors.length) throw Error(errors.join('\n'));
  } else {
    const cdp = await page.context().newCDPSession(page);
    const captureStart = performance.now();
    let lastPrint = -Infinity;
    for (let i = 0; i < frames; i++) {
      await seek(i / fps);
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg', quality: 96,
        captureBeyondViewport: false,
        fromSurface: true,
        optimizeForSpeed: true
      });
      await fs.writeFile(`output/frames/${String(i).padStart(5, '0')}.jpg`, Buffer.from(shot.data, 'base64'));
      if (performance.now() - lastPrint > 10000) {
        console.log(JSON.stringify({ event: 'capture', frame: i + 1, frames, elapsedSeconds: (performance.now() - captureStart) / 1000 }));
        lastPrint = performance.now();
      }
    }
    const captureSeconds = (performance.now() - captureStart) / 1000;
    await browser.close();
    server.close();

    const encStart = performance.now();
    execFileSync('python', ['tools/make-sound.py'], { stdio: 'inherit' });

    // 1) Encode visual + sfx-bed
    execFileSync('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-framerate', String(fps),
      '-i', 'output/frames/%05d.jpg',
      '-i', 'assets/sfx-bed.wav',
      '-frames:v', String(frames), '-t', String(cfg.duration),
      '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      '-movflags', '+faststart',
      visualOut
    ], { stdio: 'inherit' });

    // 2) Mux VO cleanly over sfx-bed without re-encoding video
    if (fsSync.existsSync('assets/vo.wav')) {
      execFileSync('ffmpeg', [
        '-hide_banner', '-loglevel', 'error', '-y',
        '-i', visualOut,
        '-i', 'assets/vo.wav',
        '-filter_complex', `[0:a]volume=0.35[bed];[1:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-1.5:LRA=9,apad[vo];[bed][vo]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95:level=false[a]`,
        '-map', '0:v', '-map', '[a]',
        '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
        '-t', String(cfg.duration), '-movflags', '+faststart',
        finalOut
      ], { stdio: 'inherit' });
    }

    const probeTarget = fsSync.existsSync(finalOut) ? finalOut : visualOut;
    const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', probeTarget], { encoding: 'utf8' }));
    const video = probe.streams.find(x => x.codec_type === 'video');
    if (video.width !== width || video.height !== height || Number(video.nb_frames) !== frames) {
      throw Error(`Final video mismatch: ${video.width}x${video.height}, frames=${video.nb_frames}`);
    }
    if (errors.length) throw Error(errors.join('\n'));

    const report = {
      created: new Date().toISOString(),
      width, height, fps, duration: cfg.duration, frames,
      captureSeconds, encodeSeconds: (performance.now() - encStart) / 1000,
      totalSeconds: (performance.now() - started) / 1000,
      deterministicSeek: deterministic, byteExact, changedPixels,
      seekHash: createHash('sha256').update(shot1).digest('hex'),
      output: probeTarget,
      visualOutput: visualOut
    };
    await fs.writeFile('output/benchmark.json', JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ event: 'done', ...report }));
  }
} finally {
  await browser.close().catch(() => {});
  server.closeAllConnections?.();
  server.close();
}
