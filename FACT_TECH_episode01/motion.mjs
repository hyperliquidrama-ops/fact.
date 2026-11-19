const cfg = window.factEpisode;
const D = cfg.duration;
const $ = s => document.querySelector(s);
const id = s => document.getElementById(s);

await Promise.all([
  document.fonts.load('800 180px Jakarta'),
  document.fonts.load('700 64px Jakarta'),
  document.fonts.load('600 32px Jakarta'),
  document.fonts.load('400 32px Jakarta'),
  document.fonts.load('400 72px Book'),
  document.fonts.load('400 50px BookItalic')
]);
await document.fonts.ready;

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const mix = (a, b, u) => a + (b - a) * u;
const easeInOut = gsap.parseEase('power3.inOut');
const easeOut = gsap.parseEase('power3.out');
const p = (t, a, b, e = easeInOut) => e(clamp((t - a) / (b - a)));

const css = (node, props) => Object.assign((typeof node === 'string' ? id(node) : node).style, props);
const fade = (node, v) => css(node, { opacity: String(clamp(v)) });
const xform = (node, x = 0, y = 0, r = 0, s = 1) =>
  css(node, { transform: `translate3d(${x}px,${y}px,0) rotate(${r}deg) scale(${s})` });

function scene(nodeId, t, a, b, fadeIn = 0.25, fadeOut = 0.25) {
  const active = t >= a && t <= b;
  const u = a === 0 ? 1 : p(t, a, a + fadeIn, easeOut);
  const v = b >= D ? 0 : p(t, b - fadeOut, b, easeInOut);
  css(nodeId, { display: active ? 'block' : 'none', visibility: 'visible', opacity: String(u * (1 - v)) });
  return { u, v };
}

// Precompute stroke lengths
const strikeHist = id('strike-hist');
const strikeCook = id('strike-cook');
const histLen = strikeHist.getTotalLength();
const cookLen = strikeCook.getTotalLength();
strikeHist.style.strokeDasharray = String(histLen);
strikeCook.style.strokeDasharray = String(cookLen);

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Active scenes timed cleanly to Voice Over Incognito.wav silences
  scene('scene-hook', t, 0, 2.78, 0.05, 0.26);
  scene('scene-pivot', t, 2.60, 6.82, 0.24, 0.26);
  scene('scene-close', t, 6.62, 13.78, 0.24, 0.26);
  scene('scene-keep', t, 13.60, 16.78, 0.22, 0.24);
  scene('scene-network', t, 16.60, 22.92, 0.24, 0.26);
  scene('scene-shared', t, 22.74, 28.70, 0.24, 0.26);
  scene('scene-outro', t, 28.50, 34.00, 0.26, 0.01);

  // ==================== 1. HOOK (0.00s - 2.75s) ====================
  // VO: "Incognito bikin lu anonim?" (0.30s - 2.06s)
  const hookZoom = mix(0.90, 1.04, p(t, 0.0, 2.35, easeOut));
  css('hook-cam', { transform: `scale(${hookZoom})` });

  const brIn = p(t, 0.0, 0.48, easeOut);
  xform('hook-browser', 0, 42 * (1 - brIn), -2.5 * (1 - brIn), 0.96 + 0.04 * brIn);
  fade('hook-browser', 0.65 + 0.35 * brIn);

  // Hat & Glasses drop onto browser header right around 0.30s - 0.90s
  const hatDrop = p(t, 0.30, 0.88, easeOut);
  const hatBounce = t > 0.80 ? Math.sin(clamp((t - 0.80) / 0.35) * Math.PI) * -6 : 0;
  xform('incognito-badge', 0, -145 * (1 - hatDrop) + hatBounce, -8 * (1 - hatDrop), 0.82 + 0.18 * hatDrop);
  fade('incognito-badge', hatDrop);

  // "ANONIM?" hits right at 1.15s (VO says "anonim?" 1.22s - 2.06s)
  const anonU = p(t, 1.12, 1.48, easeOut);
  xform('hook-anonim', -90 * (1 - anonU), 18 * (1 - anonU), 0, 0.95 + 0.05 * anonU);
  fade('hook-anonim', anonU);
  css('hook-rule', { transform: `scaleX(${p(t, 1.25, 1.68, easeOut)})` });

  // ==================== 2. PIVOT (2.65s - 6.80s) ====================
  // VO: "Sebelum percaya, coba lihat apa yang sebenarnya hilang." (2.87s - 6.20s)
  const pivTitle = p(t, 2.82, 3.55, easeOut);
  const pivCard = p(t, 3.95, 4.70, easeOut);
  const pr1 = p(t, 4.35, 4.85, easeOut);
  const pr2 = p(t, 4.95, 5.45, easeOut);

  xform('pivot-eyebrow', 0, 24 * (1 - pivTitle), 0, 1);
  fade('pivot-eyebrow', pivTitle);
  xform('pivot-title', -60 * (1 - pivTitle), 25 * (1 - pivTitle), 0, 1);
  fade('pivot-title', pivTitle);
  xform('pivot-card', 0, 90 * (1 - pivCard), -2, 0.96 + 0.04 * pivCard);
  fade('pivot-card', pivCard);
  fade('pr-1', pr1);
  fade('pr-2', pr2);

  // ==================== 3. WINDOW CLOSED (6.70s - 13.75s) ====================
  // VO: "Di Chrome (6.96), setelah semua jendela incognito ditutup (7.80-10.27),
  //      riwayat browsing dan cookies sesi itu nggak disimpan (10.54-13.24)."
  const closeHead = p(t, 6.78, 7.35, easeOut);
  xform('close-heading', 0, 30 * (1 - closeHead), 0, 1);
  fade('close-heading', closeHead);

  const winIn = p(t, 6.85, 7.45, easeOut);
  const winClose = p(t, 9.35, 10.20, easeInOut);
  xform('chrome-win', 0, 60 * (1 - winIn) - 120 * winClose, 0, (0.95 + 0.05 * winIn) * (1 - 0.85 * winClose));
  fade('chrome-win', winIn * (1 - winClose));

  // Cursor moves to X button (8.2s -> 9.05s), clicks (9.15s)
  const curMove = p(t, 8.10, 9.00, easeOut);
  xform('win-cursor', -180 * (1 - curMove), 150 * (1 - curMove), 0, 1 - 0.15 * p(t, 9.10, 9.28));
  fade('win-cursor', p(t, 7.95, 8.25) * (1 - winClose));
  const pulseU = p(t, 9.15, 9.60, easeOut);
  css('close-pulse', { opacity: String(pulseU * (1 - pulseU) * 3.5), transform: `scale(${1 + 0.9 * pulseU})` });

  // Two data cards rise up (7.5s, 8.1s), then get struck through (10.55s - 11.8s)
  const histIn = p(t, 7.45, 8.05, easeOut);
  const cookIn = p(t, 8.05, 8.65, easeOut);
  const strikeU = p(t, 10.55, 11.45, easeOut);
  const strikeU2 = p(t, 11.05, 11.95, easeOut);
  const dimCards = p(t, 11.45, 12.20, easeInOut);

  xform('card-history', -180 * (1 - histIn), 30 * (1 - histIn), -2, 1);
  fade('card-history', histIn * (1 - 0.58 * dimCards));
  css(strikeHist, { strokeDashoffset: String(histLen * (1 - strikeU)) });

  xform('card-cookies', 180 * (1 - cookIn), 30 * (1 - cookIn), 2, 1);
  fade('card-cookies', cookIn * (1 - 0.58 * dimCards));
  css(strikeCook, { strokeDashoffset: String(cookLen * (1 - strikeU2)) });

  const stampNS = p(t, 12.10, 12.45, easeOut);
  const stampSettle = p(t, 12.45, 12.75, easeInOut);
  xform('not-saved-stamp', 0, -40 * (1 - stampNS), -8, 1.24 - 0.24 * stampSettle);
  fade('not-saved-stamp', stampNS);

  // ==================== 4. DOWNLOADS & BOOKMARKS REMAIN (13.65s - 16.75s) ====================
  // VO: "Tapi file download dan bookmark tetap ada." (13.88s - 16.13s)
  const keepHead = p(t, 13.70, 14.20, easeOut);
  xform('keep-heading', 0, 28 * (1 - keepHead), 0, 1);
  fade('keep-heading', keepHead);

  const keepSheet = p(t, 13.75, 14.35, easeOut);
  xform('keep-sheet', 0, 80 * (1 - keepSheet), -1.5, 0.96 + 0.04 * keepSheet);
  fade('keep-sheet', keepSheet);

  const dlIn = p(t, 13.90, 14.40, easeOut);
  const bmIn = p(t, 14.85, 15.35, easeOut);
  xform('keep-dl', 0, 24 * (1 - dlIn), 0, 0.96 + 0.04 * dlIn);
  fade('keep-dl', dlIn);
  xform('keep-bm', 0, 24 * (1 - bmIn), 0, 0.96 + 0.04 * bmIn);
  fade('keep-bm', bmIn);

  const kStamp = p(t, 15.40, 15.72, easeOut);
  const kSettle = p(t, 15.72, 16.00, easeInOut);
  xform('keep-stamp', 0, -50 * (1 - kStamp), 5, 1.22 - 0.22 * kSettle);
  fade('keep-stamp', kStamp);

  // ==================== 5. CAMERA PULLS BACK: NETWORK & SITES (16.65s - 22.90s) ====================
  // VO: "Situs yang lu kunjungi (16.86-18.54) dan pihak pengelola jaringan (18.65-22.25)..."
  const netHead = p(t, 16.75, 17.30, easeOut);
  xform('net-heading', 0, 25 * (1 - netHead), 0, 1);
  fade('net-heading', netHead);

  // Pull camera from zoomed-in on Perangkat Lu (1.36) back out to full diagram (0.98)
  const pullBack = p(t, 16.95, 20.15, easeInOut);
  const netScale = mix(1.36, 0.98, pullBack);
  const netY = mix(-140, 0, pullBack);
  css('net-cam', { transform: `translate3d(0,${netY}px,0) scale(${netScale})` });

  fade('node-device', p(t, 16.65, 17.05, easeOut));
  const siteIn = p(t, 17.25, 18.00, easeOut);
  const ispIn = p(t, 18.55, 19.35, easeOut);
  xform('node-isp', 0, 35 * (1 - ispIn), 0, 1);
  fade('node-isp', ispIn);
  xform('node-site', 0, 35 * (1 - siteIn), 0, 1);
  fade('node-site', siteIn);

  // Flowing packet dash animation along wires
  const dashFlow = -(t - 16.6) * 140;
  css('wire-1', { strokeDashoffset: String(dashFlow), opacity: String(p(t, 17.3, 18.1)) });
  css('wire-2', { strokeDashoffset: String(dashFlow), opacity: String(p(t, 18.0, 18.8)) });

  const pSite = (t > 17.5 ? ((t - 17.5) % 1.4) / 1.4 : 0);
  css('pulse-site', { opacity: String(siteIn * (1 - pSite) * 0.7), transformOrigin: '540px 155px', transform: `scale(${0.85 + 0.35 * pSite})` });
  const pNet = (t > 18.8 ? ((t - 18.8) % 1.4) / 1.4 : 0);
  css('pulse-net', { opacity: String(ispIn * (1 - pNet) * 0.7), transformOrigin: '540px 480px', transform: `scale(${0.85 + 0.35 * pNet})` });

  fade('net-note', p(t, 19.60, 20.30, easeOut));

  // ==================== 6. SHARED DEVICE (22.80s - 28.65s) ====================
  // VO: "Incognito berguna buat membatasi jejak browser di perangkat yang dipakai bersama." (23.03s - 27.92s)
  const shHead = p(t, 22.90, 23.50, easeOut);
  xform('shared-heading', 0, 28 * (1 - shHead), 0, 1);
  fade('shared-heading', shHead);

  const shCard = p(t, 23.05, 23.75, easeOut);
  xform('shared-card', 0, 70 * (1 - shCard), -2, 0.96 + 0.04 * shCard);
  fade('shared-card', shCard);

  fade('user-a', p(t, 23.60, 24.15, easeOut));
  fade('user-b', p(t, 25.00, 25.60, easeOut));
  const resIn = p(t, 25.85, 26.50, easeOut);
  xform('shared-result', 0, 20 * (1 - resIn), 0, 1);
  fade('shared-result', resIn);

  // ==================== 7. CLOSING QUESTION (28.55s - 34.00s) ====================
  // VO: "Lu selama ini ngira incognito nyembunyiin apa?" (28.85s - 31.55s)
  const o1 = p(t, 28.75, 29.45, easeOut);
  const o2 = p(t, 29.65, 30.35, easeOut);
  const oPrompt = p(t, 28.85, 29.60, easeOut);
  const oCta = p(t, 30.80, 31.55, easeOut);
  const oBrand = p(t, 31.10, 31.80, easeOut);

  fade('outro-question', p(t, 28.65, 29.40));
  xform('outro-line1', -120 * (1 - o1), 0, 0, 1);
  fade('outro-line1', o1);
  xform('outro-line2', 140 * (1 - o2), 0, 0, 1);
  fade('outro-line2', o2);
  css('outro-rule', { transform: `rotate(-4.5deg) scaleX(${p(t, 29.55, 30.35, easeOut)})` });
  xform('outro-prompt', 0, 20 * (1 - oPrompt), -3.5, 1);
  fade('outro-prompt', oPrompt);
  xform('outro-cta', 0, 22 * (1 - oCta), 0, 1);
  fade('outro-cta', oCta);
  fade('outro-source', oBrand);
  fade('outro-brand', oBrand);

  // Subtitles & Chapter badge
  const caption = cfg.captions.find(c => t >= c.start && t < c.end);
  $('#caption>span').textContent = caption?.text || '';
  css('caption', {
    display: caption ? 'block' : 'none',
    opacity: caption ? String(clamp((t - caption.start) / 0.08)) : '0'
  });

  const chapter =
    t < 2.70 ? '01 / ANONIM?' :
    t < 6.72 ? '02 / CEK FAKTA' :
    t < 13.70 ? '03 / JENDELA DITUTUP' :
    t < 16.70 ? '04 / TETAP TERTINGGAL' :
    t < 22.80 ? '05 / SITUS & JARINGAN' :
    t < 28.55 ? '06 / PERANGKAT BERSAMA' :
    '07 / GILIRAN LU';

  id('chapter').textContent = chapter;
  id('badge-chapter').textContent = chapter;
  css('progress', { transform: `scaleX(${clamp(t / D)})` });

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

// Preview playback loop with VO audio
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
