import { create2DFX } from './halftone.mjs';

const cfg = window.factEpisode;
const D = cfg.duration;
const $ = s => document.querySelector(s);
const id = s => document.getElementById(s);

await Promise.all([
  document.fonts.load('400 50px InterLocal'),
  document.fonts.load('600 70px InterLocal'),
  document.fonts.load('700 90px InterLocal'),
  document.fonts.load('800 140px InterLocal'),
  document.fonts.load('400 50px BookItalic')
]);
await document.fonts.ready;

// ---- Deterministic QR-like pattern (seeded, same seed everywhere: it is the
// SAME sticker in every scene). Finder squares at three corners, random
// modules elsewhere. Generated once at load, so renderSeek(t) stays stable.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const QR_N = 25;
function qrMarkup(seed) {
  const rand = mulberry32(seed);
  const inFinder = (x, y) => (x < 8 && y < 8) || (x >= QR_N - 8 && y < 8) || (x < 8 && y >= QR_N - 8);
  let s = '';
  for (let y = 0; y < QR_N; y++) {
    for (let x = 0; x < QR_N; x++) {
      if (inFinder(x, y)) continue;
      if (rand() < 0.46) s += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    }
  }
  const finder = (fx, fy) =>
    `<rect x="${fx}" y="${fy}" width="7" height="7"/>` +
    `<rect x="${fx + 1}" y="${fy + 1}" width="5" height="5" fill="#FFFFFF"/>` +
    `<rect x="${fx + 2}" y="${fy + 2}" width="3" height="3"/>`;
  s += finder(0, 0) + finder(QR_N - 7, 0) + finder(0, QR_N - 7);
  return s;
}
const qrHTML = qrMarkup(20261121);
document.querySelectorAll('svg.qr-code').forEach(svg => { svg.innerHTML = qrHTML; });

const stage2D = create2DFX(id('fx-canvas'), id('fx-top-canvas'));

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const mix = (a, b, u) => a + (b - a) * u;
const easeOut = gsap.parseEase('power3.out');
const easeInOut = gsap.parseEase('power2.inOut');
const easeBack = gsap.parseEase('back.out(1.8)');
const p = (t, a, b, e = easeOut) => e(clamp((t - a) / (b - a)));

const css = (node, props) => Object.assign((typeof node === 'string' ? id(node) : node).style, props);

function wordBlur(elId, t, a, b, dy = 20) {
  const u = p(t, a, b, easeOut);
  css(elId, {
    opacity: String(u),
    transform: `translate3d(0,${(1 - u) * dy}px,0)`,
    filter: u < 0.99 ? `blur(${(1 - u) * 7}px)` : 'none'
  });
}

function wordBounce(elId, t, start, peak, settle, scalePop = 0.08) {
  if (t <= start) {
    css(elId, { opacity: '0', transform: 'translate3d(0,36px,0) scale(0.92)', filter: 'blur(6px)' });
    return;
  }
  const op = clamp((t - start) / 0.14);
  let y = 0, sc = 1;
  if (t < peak) {
    const u = easeOut((t - start) / (peak - start));
    y = mix(36, -18, u);
    sc = mix(0.92, 1 + scalePop, u);
  } else if (t < settle) {
    const u = easeInOut((t - peak) / (settle - peak));
    y = mix(-18, 0, u);
    sc = mix(1 + scalePop, 1, u);
  }
  css(elId, {
    opacity: String(op),
    transform: `translate3d(0,${y}px,0) scale(${sc})`,
    filter: op < 0.99 ? `blur(${(1 - op) * 6}px)` : 'none'
  });
}

// S1 tiles: centers (row starts x=117, tile 150px + 24px gap, top 900, height 190).
const TILE_CX = [192, 366, 540, 714, 888];
const TILE_CY = 995;
const STICKER_CX = 540;
const STICKER_CY = 1090;

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Background & header auto-contrast (Cream vs Black)
  // Cream: hook 0-8.50, answer 18.32-28.82. Dark: test + closing.
  const isCream = t < 8.50 || (t >= 18.32 && t < 28.82);
  id('bg-layer').className = isCream ? 'cream' : 'dark';
  id('top-header').className = isCream ? 'on-cream' : 'on-dark';

  // Render procedural 2D FX (bg grid + unified top grain/bloom)
  stage2D.renderAt(t);

  // Active scenes
  const inS1 = t < 8.50;
  const inS2 = t >= 8.50 && t < 18.32;
  const inS3 = t >= 18.32 && t < 28.82;
  const inS4 = t >= 28.82;

  css('s1', { display: inS1 ? 'block' : 'none' });
  css('s2', { display: inS2 ? 'block' : 'none' });
  css('s3', { display: inS3 ? 'block' : 'none' });
  css('s4', { display: inS4 ? 'block' : 'none' });

  // Continuous subtle breathing motion for text layers
  const driftX = Math.sin(t * 0.9) * 3.5;
  const driftY = Math.cos(t * 0.7) * 3.5;

  // ==================== 1. HOOK (0.00s - 8.50s) ====================
  // Five separate codes (one per wallet/bank) collapse into one QRIS sticker
  // when "Padahal dulu" is spoken (5.16s).
  if (inS1) {
    css('s1-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s1-w1', t, 0.00, 0.30, 16);
    wordBlur('s1-w2', t, 2.04, 2.34, 16);
    wordBounce('s1-w3', t, 4.16, 4.40, 4.70, 0.12);
    wordBlur('s1-w4', t, 5.16, 5.46, 16);

    // Tiles fade in, then fly into the sticker centre and shrink away.
    const tilesIn = p(t, 0.0, 0.50);
    const collapse = p(t, 5.16, 6.50, easeInOut);
    for (let i = 0; i < 5; i++) {
      const dx = (STICKER_CX - TILE_CX[i]) * collapse;
      const dy = (STICKER_CY - TILE_CY) * collapse;
      css('s1-tile' + i, {
        opacity: String(tilesIn * (1 - collapse)),
        transform: `translate3d(${dx}px,${dy}px,0) scale(${1 - 0.8 * collapse}) rotate(${collapse * (i - 2) * 6}deg)`
      });
    }

    // Single sticker pops in with a bounce as the tiles collapse.
    const popU = p(t, 5.16, 6.00, easeBack);
    const breathe = 1 + 0.008 * Math.sin(t * 1.8);
    css('s1-sticker', {
      opacity: String(p(t, 5.16, 5.40)),
      transform: `scale(${mix(0.6, 1, popU) * breathe}) rotate(${mix(-4, 0, popU)}deg)`
    });
    css('s1-counter', { opacity: String(p(t, 6.60, 6.90)) });
  }

  // ==================== 2. TEST (8.50s - 18.32s) ====================
  // Same sticker, scanned by two phones alternately: GoPay (13.30s), then
  // m-banking (15.64s). Both succeed ("masuk").
  if (inS2) {
    css('s2-ta', { display: t < 13.30 ? 'block' : 'none' });
    css('s2-tb', { display: t >= 13.30 ? 'block' : 'none' });
    css('s2-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s2-w1', t, 8.50, 8.80, 16);
    wordBlur('s2-w2', t, 10.98, 11.28, 16);
    wordBlur('s2-w3', t, 13.30, 13.60, 16);
    wordBlur('s2-w4', t, 15.64, 15.94, 16);

    // The sticker stays put; it glows while a scan is running.
    const scanning = (t >= 13.54 && t < 14.32) || (t >= 15.90 && t < 16.38);
    const stU = p(t, 8.50, 9.00, easeOut);
    css('s2-sticker', {
      opacity: String(p(t, 8.50, 8.80)),
      transform: `scale(${mix(0.92, 1, stU) * (1 + 0.006 * Math.sin(t * 1.8))})`,
      boxShadow: scanning
        ? '0 0 60px rgba(255,99,43,.55), 0 24px 48px rgba(0,0,0,.5)'
        : '0 24px 48px rgba(0,0,0,.5)'
    });
    css('s2-warung', { opacity: String(p(t, 8.50, 8.80)) });
    css('s2-cap', { opacity: String(p(t, 11.00, 11.30)) });

    // Phone 1 (GoPay) slides in from the left, scans, confirms, leaves.
    const ph1In = p(t, 13.30, 13.70, easeOut);
    const ph1Out = p(t, 15.20, 15.64, easeInOut);
    const ph1Scan = clamp((t - 13.54) / (14.32 - 13.54), 0, 1);
    const scan1 = id('s2-ph1').querySelector('.s2-scanline');
    css('s2-ph1', {
      opacity: String(ph1In * (1 - ph1Out)),
      transform: `translate3d(${mix(-280, 0, ph1In) - 280 * ph1Out}px,${Math.cos(t * 0.7) * 4}px,0) rotate(-6deg)`
    });
    css(scan1, {
      opacity: String(t >= 13.54 && t < 14.32 ? 1 : 0),
      top: `${mix(10, 80, ph1Scan)}%`
    });
    const ok1U = p(t, 14.58, 14.80, easeBack);
    css('s2-ok1', {
      opacity: String(p(t, 14.58, 14.78) * (1 - p(t, 15.20, 15.64))),
      transform: `scale(${mix(0.6, 1, ok1U)})`
    });

    // Phone 2 (m-banking) slides in from the right, scans, confirms.
    const ph2In = p(t, 15.64, 16.00, easeOut);
    const ph2Scan = clamp((t - 15.90) / (16.38 - 15.90), 0, 1);
    const scan2 = id('s2-ph2').querySelector('.s2-scanline');
    css('s2-ph2', {
      opacity: String(ph2In),
      transform: `translate3d(${mix(280, 0, ph2In)}px,${Math.cos(t * 0.7) * 4}px,0) rotate(6deg)`
    });
    css(scan2, {
      opacity: String(t >= 15.90 && t < 16.38 ? 1 : 0),
      top: `${mix(10, 80, ph2Scan)}%`
    });
    const ok2U = p(t, 16.92, 17.14, easeBack);
    css('s2-ok2', {
      opacity: String(p(t, 16.92, 17.12)),
      transform: `scale(${mix(0.6, 1, ok2U)})`
    });
  }

  // ==================== 3. ANSWER (18.32s - 28.82s) ====================
  // Zoom into the code: it carries the merchant identity (shop name / NMID).
  // Punch: "QRIS itu standar Bank Indonesia".
  if (inS3) {
    css('s3-ta', { display: t < 22.82 ? 'block' : 'none' });
    css('s3-tb', { display: t >= 22.82 ? 'block' : 'none' });
    css('s3-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s3-w1', t, 18.32, 18.62, 16);
    wordBlur('s3-w2', t, 20.94, 21.24, 16);
    wordBounce('s3-w3', t, 22.82, 23.06, 23.36, 0.12);
    wordBlur('s3-w4', t, 25.56, 25.86, 16);

    // Sticker zooms in and holds while the answer is explained.
    const zoomU = p(t, 18.32, 19.50, easeOut);
    css('s3-sticker', {
      opacity: String(p(t, 18.32, 18.60)),
      transform: `scale(${mix(0.85, 1.14, zoomU) * (1 + 0.008 * Math.sin(t * 1.8))})`
    });

    // Merchant card pops in when "si penjual" is spoken (19.84s).
    const mU = p(t, 19.84, 20.20, easeOut);
    css('s3-merchant', {
      opacity: String(p(t, 19.84, 20.14)),
      transform: `translate3d(0,${mix(40, 0, mU)}px,0)`
    });
    css('s3-std', { opacity: String(p(t, 24.16, 24.46)) });
  }

  // ==================== 4. CLOSING (28.82s - 40.00s) ====================
  // Two apps side by side; the only difference is the funding source.
  // Closing question + brand outro over the music-only tail.
  if (inS4) {
    css('s4-ta', { display: t < 36.44 ? 'block' : 'none' });
    css('s4-tc', { display: t >= 36.44 ? 'block' : 'none' });
    css('s4-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s4-w1', t, 28.82, 29.12, 16);
    wordBlur('s4-w2', t, 32.16, 32.46, 16);
    wordBounce('s4-w3', t, 36.44, 36.68, 36.98, 0.12);

    // App cards slide in from opposite sides.
    const appsFade = 1 - p(t, 36.00, 36.44);
    const c1U = p(t, 28.82, 29.30, easeOut);
    const c2U = p(t, 28.82, 29.30, easeOut);
    css('s4-card1', {
      opacity: String(p(t, 28.82, 29.10) * appsFade),
      transform: `translate3d(${mix(-320, 0, c1U)}px,0,0)`,
      boxShadow: t >= 34.80 ? '0 0 44px rgba(165,121,227,.75)' : 'none'
    });
    css('s4-card2', {
      opacity: String(p(t, 28.82, 29.10) * appsFade * (t >= 34.80 ? 0.55 : 1)),
      transform: `translate3d(${mix(320, 0, c2U)}px,0,0)`
    });

    // Saldo bars fill while "bayar pake aplikasi yang saldonya ada" is spoken;
    // the GoPay card (the one with balance) glows at 34.80s. No numbers.
    const barU = p(t, 33.66, 34.80, easeInOut);
    id('s4-card1').querySelector('.s4-bar i').style.width = `${(72 * barU).toFixed(1)}%`;
    id('s4-card2').querySelector('.s4-bar i').style.width = `${(38 * barU).toFixed(1)}%`;
    css('s4-src-tag', { opacity: String(p(t, 30.72, 31.02) * appsFade) });

    // Outro: brand + source under the closing question.
    css('s4-outro', { display: t >= 36.44 ? 'block' : 'none' });
    css('s4-brand', { opacity: String(p(t, 36.72, 37.00)) });
    css('s4-src', { opacity: String(p(t, 37.00, 37.30)) });
  }

  $('#scrub').value = t;
  $('#control-time').textContent = t.toFixed(2) + 's';
  window.__lastFactTime = t;
}

window.addEventListener('hf-seek', e => draw(Number(e.detail?.time ?? e.detail?.timeSeconds ?? e.detail ?? 0)));
window.drawFact = draw;
if (new URLSearchParams(location.search).has('render')) document.body.classList.add('render');
draw(0);
window.__renderReady = true;
window.factReady = true;

let playing = false, origin = 0, sound = false;
const audio = new Audio('./assets/vo.wav');
audio.preload = 'none';
$('#play').onclick = () => {
  if (window.__lastFactTime >= D) draw(0);
  playing = !playing;
  $('#play').textContent = playing ? 'Jeda' : 'Putar';
  origin = performance.now() - window.__lastFactTime * 1000;
  if (playing && sound) {
    audio.currentTime = window.__lastFactTime;
    audio.play().catch(() => {});
  } else audio.pause();
};
$('#sound').onclick = () => {
  sound = !sound;
  $('#sound').textContent = 'Suara: ' + (sound ? 'nyala' : 'mati');
  if (!sound) audio.pause();
  else if (playing) {
    audio.currentTime = window.__lastFactTime;
    audio.play().catch(() => {});
  }
};
$('#scrub').oninput = e => {
  playing = false;
  audio.pause();
  $('#play').textContent = 'Putar';
  draw(Number(e.target.value));
};
function tick() {
  requestAnimationFrame(tick);
  if (playing) {
    const t = (performance.now() - origin) / 1000;
    draw(Math.min(t, D));
    if (t >= D) {
      playing = false;
      audio.pause();
      $('#play').textContent = 'Putar';
    }
  }
}
tick();
addEventListener('resize', () => draw(window.__lastFactTime));
