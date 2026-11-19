import { chromium } from 'playwright';
import sharp from 'sharp';
import { startServer } from './serve.mjs';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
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
  return undefined; // Let Playwright fall back to its managed Chromium
}

const cfg = JSON.parse(await fs.readFile('episode.json', 'utf8'));
const width = Number(process.env.WIDTH || cfg.width);
const height = Math.round(width * 16 / 9);
const fps = Number(process.env.FPS || cfg.fps);
const frames = Math.round(cfg.duration * fps);
const out = process.env.OUTPUT || cfg.output;
const preview = process.env.PREVIEW === '1';

await fs.mkdir('output', { recursive: true });
await fs.mkdir('output/frames', { recursive: true });
await fs.mkdir('output/selected', { recursive: true });

const port = Number(process.env.PORT || 8126);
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
    await page.evaluate(t => window.__player.renderSeek(t), t);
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

  for (const t of cfg.qaTimes) {
    await seek(t);
    const frameIdx = Math.round(t * fps);
    await page.screenshot({ path: `output/selected/f_${String(frameIdx).padStart(4, '0')}.png` });
  }

  if (preview) {
    console.log(JSON.stringify({ event: 'preview-ready', width, height, fps, deterministic, byteExact, changedPixels, errors }));
    if (errors.length) throw Error(errors.join('\n'));
  } else {
    const cdp = await page.context().newCDPSession(page);
    const captureStart = performance.now();
    for (let i = 0; i < frames; i++) {
      await seek(i / fps);
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: false,
        fromSurface: true,
        optimizeForSpeed: true
      });
      await fs.writeFile(`output/frames/${String(i).padStart(5, '0')}.png`, Buffer.from(shot.data, 'base64'));
    }
    const captureSeconds = (performance.now() - captureStart) / 1000;
    await browser.close();
    server.close();

    await fs.mkdir(path.dirname(out), { recursive: true });
    const encStart = performance.now();
    execFileSync('ffmpeg', [
      '-hide_banner', '-loglevel', 'error', '-y',
      '-framerate', String(fps),
      '-i', 'output/frames/%05d.png',
      '-frames:v', String(frames),
      '-t', String(cfg.duration),
      '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      '-movflags', '+faststart',
      out
    ], { stdio: 'inherit' });

    const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', out], { encoding: 'utf8' }));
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
      output: out
    };
    await fs.writeFile('output/benchmark.json', JSON.stringify(report, null, 2));
    console.log(JSON.stringify({ event: 'done', ...report }));
  }
} finally {
  await browser.close().catch(() => {});
  server.close();
}
