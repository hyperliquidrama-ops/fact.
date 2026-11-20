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

// Pre-decode cutout images so the first renderSeek frame is complete.
await Promise.all(
  [...document.querySelectorAll('#stage img')].map(im => im.decode().catch(() => {}))
);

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

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Background & header auto-contrast (Cream vs Black)
  // Cream: hook 0–2.47, pemicu 5.44–7.22, BI quote 19.49–20.85. Dark: everything else.
  const isCream = t < 2.47 || (t >= 5.44 && t < 7.22) || (t >= 19.49 && t < 20.85);
  id('bg-layer').className = isCream ? 'cream' : 'dark';

  // Render procedural 2D FX (bg grid + unified top grain/bloom)
  stage2D.renderAt(t);

  // Active scenes
  const inS1 = t < 2.47;
  const inS2 = t >= 2.47 && t < 5.44;
  const inS3 = t >= 5.44 && t < 7.22;
  const inS4 = t >= 7.22 && t < 13.00;
  const inS5 = t >= 13.00 && t < 18.01;
  const inS6 = t >= 18.01 && t < 19.49;
  const inS7 = t >= 19.49 && t < 20.85;
  const inS8 = t >= 20.85 && t < 24.83;
  const inS9 = t >= 24.83 && t < 33.33;
  const inS10 = t >= 33.33;

  css('s1', { display: inS1 ? 'block' : 'none' });
  css('s2', { display: inS2 ? 'block' : 'none' });
  css('s3', { display: inS3 ? 'block' : 'none' });
  css('s4', { display: inS4 ? 'block' : 'none' });
  css('s5', { display: inS5 ? 'block' : 'none' });
  css('s6', { display: inS6 ? 'block' : 'none' });
  css('s7', { display: inS7 ? 'block' : 'none' });
  css('s8', { display: inS8 ? 'block' : 'none' });
  css('s9', { display: inS9 ? 'block' : 'none' });
  css('s10', { display: inS10 ? 'block' : 'none' });

  // Header contrast: split scene keeps a dark wordmark on the cream panel.
  id('top-header').className = inS4 ? 'split' : (isCream ? 'on-cream' : 'on-dark');

  // Continuous subtle breathing motion for text layers
  const driftX = Math.sin(t * 0.9) * 3.5;
  const driftY = Math.cos(t * 0.7) * 3.5;

  // ==================== 1. HOOK (0.00s - 2.47s) ====================
  // Macro edge-crop cash zoom: scale 1.30 -> 1.02, slide in from the right.
  if (inS1) {
    const u = p(t, 0.0, 2.30, easeOut);
    css('s1-cash', {
      transform: `translate3d(${mix(140, 0, u)}px,${mix(40, 0, u)}px,0) rotate(${mix(-5, 0, u)}deg) scale(${mix(1.30, 1.02, u)})`
    });
    css('s1-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s1-w1', t, 0.08, 0.38, 16);
    wordBlur('s1-w2', t, 0.42, 0.72, 16);
    wordBounce('s1-w3', t, 0.78, 1.05, 1.35, 0.12);
    wordBounce('s1-w4', t, 1.10, 1.38, 1.68, 0.14);
    wordBlur('s1-w5', t, 1.55, 2.10, 14);
  }

  // ==================== 2. TRENDING TICKER (2.47s - 5.44s) ====================
  if (inS2) {
    wordBlur('s2-w1', t, 2.47, 2.85, 16);
    // Kinetic ticker scrolls left at 200px/s from 2.47s (no wrap inside the window).
    const tx = -Math.max(0, (t - 2.47)) * 200;
    css('s2-track', { transform: `translate3d(${tx}px,0,0)` });
    css('s2-ticker', { opacity: String(p(t, 2.47, 2.67)) });
    wordBlur('s2-w2', t, 3.60, 4.05, 16);
    wordBounce('s2-w3', t, 4.05, 4.32, 4.65, 0.10);
    css('s2-tag', { opacity: String(p(t, 4.30, 4.70)) });
  }

  // ==================== 3. PEMICU DUA (5.44s - 7.22s) ====================
  if (inS3) {
    wordBounce('s3-w1', t, 5.52, 5.78, 6.05, 0.06);
    wordBounce('s3-w2', t, 5.85, 6.12, 6.45, 0.14);
    // Chips slide in from opposite sides.
    const c1 = p(t, 6.15, 6.50, easeOut);
    css('s3-chip1', { opacity: String(c1), transform: `translate3d(${(1 - c1) * -420}px,0,0)` });
    const c2 = p(t, 6.50, 6.85, easeOut);
    css('s3-chip2', { opacity: String(c2), transform: `translate3d(${(1 - c2) * 420}px,0,0)` });
  }

  // ==================== 4. HOAX SPLIT-SCREEN (7.22s - 13.00s) ====================
  if (inS4) {
    // Orange divider sweeps down.
    css('s4-div', { transform: `scaleY(${p(t, 7.22, 7.50, easeOut)})` });
    // Phone slides in from the left, settling at -8deg.
    const ph = p(t, 7.30, 7.95, easeOut);
    css('s4-phone', {
      opacity: String(ph),
      transform: `translate3d(${(1 - ph) * -260}px,0,0) rotate(${mix(-14, -8, ph)}deg)`
    });
    wordBlur('s4-w1', t, 7.40, 7.80, 16);
    wordBlur('s4-w2', t, 7.75, 8.15, 16);
    wordBounce('s4-w3', t, 8.10, 8.38, 8.70, 0.12);
    // "CEK FAKTA ?" placeholder fills the right panel until the stamp slams.
    css('s4-check', { opacity: String(p(t, 7.30, 7.70) * (1 - p(t, 10.40, 10.62))) });
    // HOAKS stamp slams in with rotation + scale pop.
    const st = t < 10.60 ? 0 : easeOut(clamp((t - 10.60) / 0.45));
    css('s4-stamp', {
      opacity: String(t < 10.60 ? 0 : clamp((t - 10.60) / 0.12)),
      transform: `rotate(${mix(-22, -12, st)}deg) scale(${mix(2.6, 1, st)})`
    });
    wordBlur('s4-w4', t, 11.20, 11.80, 16);
    css('s4-date', { opacity: String(p(t, 11.90, 12.40)) });
  }

  // ==================== 5. SCAM REVEAL (13.00s - 18.01s) ====================
  if (inS5) {
    const hd = p(t, 13.10, 14.60, easeOut);
    css('s5-hand', {
      opacity: String(hd),
      transform: `translate3d(${Math.sin(t * 0.6) * 8}px,${(1 - hd) * 340 + Math.cos(t * 0.5) * 6}px,0)`
    });
    wordBlur('s5-w1', t, 13.10, 13.70, 16);
    wordBounce('s5-w2', t, 14.00, 14.30, 14.62, 0.10);
    wordBounce('s5-w3', t, 14.45, 14.75, 15.10, 0.14);
    css('s5-tag', { opacity: String(p(t, 15.60, 16.10)) });
  }

  // ==================== 6. NUMBER PUNCH (18.01s - 19.49s) ====================
  if (inS6) {
    const u = t < 18.05 ? 0 : easeBack(clamp((t - 18.05) / 0.45));
    css('s6-w1', {
      opacity: String(t < 18.05 ? 0 : clamp((t - 18.05) / 0.12)),
      transform: `scale(${mix(1.7, 1, u)})`
    });
    wordBlur('s6-w2', t, 18.50, 18.90, 16);
    css('s6-fine', { opacity: String(p(t, 18.90, 19.35)) });
  }

  // ==================== 7. BI QUOTE / CASHBACK DISSOLVE (19.49s - 20.85s) ====================
  if (inS7) {
    wordBlur('s7-w1', t, 19.55, 20.00, 14);
    const pop = t < 20.00 ? 0 : easeBack(clamp((t - 20.00) / 0.30));
    const dis = p(t, 20.30, 20.72, easeInOut);
    css('s7-w2', {
      opacity: String((t < 20.00 ? 0 : clamp((t - 20.00) / 0.10)) * (1 - 0.88 * dis)),
      transform: `scale(${mix(1.5, 1, pop)}) translate3d(0,${dis * 14}px,0)`,
      filter: dis > 0.02 ? `blur(${dis * 7}px)` : 'none'
    });
    wordBlur('s7-w3', t, 20.35, 20.70, 14);
  }

  // ==================== 8. THE TURN (20.85s - 24.83s) ====================
  if (inS8) {
    const cs = p(t, 21.20, 22.20, easeOut);
    css('s8-cash', {
      opacity: String(cs),
      transform: `translate3d(${(1 - cs) * 560}px,${mix(30, 0, cs)}px,0) rotate(${mix(8, 0, cs)}deg)`
    });
    wordBlur('s8-w1', t, 20.95, 21.45, 16);
    wordBlur('s8-w2', t, 21.55, 21.95, 16);
    wordBounce('s8-w3', t, 22.05, 22.40, 22.80, 0.12);
  }

  // ==================== 9. CLOSE — KARENA TAKUT (24.83s - 33.33s) ====================
  // Slow zoom 1.00 -> 1.16 across the whole close, holding through the ~29.5s energy dip.
  if (inS9) {
    const zoom = mix(1.0, 1.16, p(t, 24.83, 33.33, easeInOut));
    css('s9-cash', {
      transform: `translate3d(${Math.sin(t * 0.5) * 10}px,${Math.cos(t * 0.4) * 8}px,0) scale(${zoom})`
    });
    css('s9-text', { transform: `translate3d(${driftX}px,${driftY}px,0) scale(${zoom})` });
    wordBounce('s9-w1', t, 24.90, 25.18, 25.50, 0.08);
    wordBounce('s9-w2', t, 25.30, 25.65, 26.05, 0.14);
    css('s9-w3', { opacity: String(p(t, 28.60, 29.20)) });
  }

  // ==================== 10. OUTRO (33.33s - 35.00s) ====================
  if (inS10) {
    css('s10-brand', {
      opacity: String(p(t, 33.40, 33.75)),
      transform: `translate3d(0,${(1 - p(t, 33.40, 33.75)) * 24}px,0)`
    });
    css('s10-src', { opacity: String(p(t, 33.80, 34.20)) });
    css('s10-tag', { opacity: String(p(t, 34.20, 34.50)) });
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
