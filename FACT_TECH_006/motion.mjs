import { create3DStage } from './scene3d.mjs';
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

const stage3D = create3DStage(id('gl-canvas'));
const stage2D = create2DFX(id('fx-canvas'), id('fx-top-canvas'));

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const mix = (a, b, u) => a + (b - a) * u;
const easeOut = gsap.parseEase('power3.out');
const easeInOut = gsap.parseEase('power2.inOut');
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

const slash1 = id('s3-slash1');
const slash2 = id('s3-slash2');
const s1Len = slash1.getTotalLength();
const s2Len = slash2.getTotalLength();
slash1.style.strokeDasharray = String(s1Len);
slash2.style.strokeDasharray = String(s2Len);

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Background & header auto-contrast (Cream vs Black)
  const isCream = t < 2.70 || (t >= 6.75 && t < 10.35) || (t >= 13.70 && t < 16.70);
  id('bg-layer').className = isCream ? 'cream' : 'dark';
  id('top-header').className = isCream ? 'on-cream' : 'on-dark';

  // Render procedural 2D FX (bg + unified top grain/bloom) & Three.js 3D stage
  stage2D.renderAt(t);
  stage3D.renderAt(t);

  // Active scenes
  const inS1 = t < 2.70;
  const inS2 = t >= 2.70 && t < 6.75;
  const inS3 = t >= 6.75 && t < 13.70;
  const inS4 = t >= 13.70 && t < 16.70;
  const inS5 = t >= 16.70 && t < 22.85;
  const inS6 = t >= 22.85 && t < 28.60;
  const inS7 = t >= 28.60;

  css('s1', { display: inS1 ? 'block' : 'none' });
  css('s2', { display: inS2 ? 'block' : 'none' });
  css('s3', { display: inS3 ? 'block' : 'none' });
  css('s4', { display: inS4 ? 'block' : 'none' });
  css('s5', { display: inS5 ? 'block' : 'none' });
  css('s6', { display: inS6 ? 'block' : 'none' });
  css('s7', { display: inS7 ? 'block' : 'none' });

  // Continuous subtle breathing motion for text layers
  const driftX = Math.sin(t * 0.9) * 3.5;
  const driftY = Math.cos(t * 0.7) * 3.5;

  // ==================== 1. HOOK (0.00s - 2.70s) ====================
  if (inS1) {
    const camS = mix(0.84, 1.05, p(t, 0.0, 2.35, easeOut));
    const camTf = `translate3d(${driftX}px,${driftY}px,0) scale(${camS})`;
    css('s1-back', { transform: camTf });
    css('s1-front', { transform: camTf });

    wordBlur('s1-w1', t, 0.25, 0.58, 16);
    wordBlur('s1-w2', t, 0.85, 1.15, 16);
    wordBounce('s1-w3', t, 1.18, 1.42, 1.72, 0.12);

    // 4-frame strobe flicker cut into Scene 2 (2.46s - 2.68s)
    let strobe = 0;
    if (t >= 2.46 && t < 2.50) strobe = 0.55;
    else if (t >= 2.50 && t < 2.55) strobe = 1.0;
    else if (t >= 2.55 && t < 2.60) strobe = 0.0;
    else if (t >= 2.60 && t < 2.65) strobe = 0.65;
    else if (t >= 2.65) strobe = 1.0;
    css('s1-strobe', { opacity: String(strobe) });
    css('top-header', { opacity: String(strobe >= 0.99 ? 0 : 1) });
  } else {
    css('top-header', { opacity: '1' });
  }

  // ==================== 2. PIVOT BLOOM (2.70s - 6.75s) ====================
  if (inS2) {
    const showA = t >= 2.78 && t < 4.10;
    const showB = t >= 4.18 && t < 6.72;
    css('s2-bloom-a', { display: showA ? 'block' : 'none', transform: `translate3d(${driftX}px,${driftY}px,0)` });
    css('s2-bloom-b', { display: showB ? 'block' : 'none', transform: `translate3d(${driftX}px,${driftY}px,0)` });

    if (showA) {
      wordBounce('s2-w1', t, 2.82, 3.05, 3.30, 0.06);
      wordBounce('s2-w2', t, 3.30, 3.55, 3.85, 0.10);
    }
    if (showB) {
      wordBounce('s2-w3', t, 4.18, 4.42, 4.70, 0.06);
      wordBounce('s2-w4', t, 4.65, 4.88, 5.15, 0.04);
      wordBounce('s2-w5', t, 5.05, 5.28, 5.55, 0.06);
      wordBounce('s2-w6', t, 5.42, 5.68, 6.00, 0.14);
    }
  }

  // ==================== 3. BROWSER CLOSE & VANISH (6.75s - 13.70s) ====================
  if (inS3) {
    const in3A = t < 10.35;
    const in3B = t >= 10.42;
    css('s3a', { display: in3A ? 'block' : 'none' });
    css('s3b', { display: in3B ? 'block' : 'none' });

    if (in3A) {
      wordBlur('s3-w1', t, 6.90, 7.35, 16);
      wordBlur('s3-w2', t, 7.75, 8.30, 16);
      wordBounce('s3-w3', t, 8.95, 9.22, 9.55, 0.12);
    }

    if (in3B) {
      const dim = p(t, 11.75, 12.25, easeInOut);
      wordBounce('s3-row-hist', t, 10.45, 10.72, 11.00, 0.06);
      wordBounce('s3-row-cook', t, 11.15, 11.42, 11.70, 0.06);
      css('s3-row-hist', { opacity: String(p(t, 10.45, 10.62) * (1 - 0.62 * dim)), filter: dim > 0 ? `blur(${dim * 2.5}px)` : 'none' });
      css('s3-row-cook', { opacity: String(p(t, 11.15, 11.32) * (1 - 0.62 * dim)), filter: dim > 0 ? `blur(${dim * 2.5}px)` : 'none' });

      css(slash1, { strokeDashoffset: String(s1Len * (1 - p(t, 11.45, 11.95, easeOut))) });
      css(slash2, { strokeDashoffset: String(s2Len * (1 - p(t, 11.70, 12.20, easeOut))) });
      wordBounce('s3-not-saved', t, 12.20, 12.46, 12.80, 0.14);
    }
  }

  // ==================== 4. REMAINS (13.70s - 16.70s) ====================
  if (inS4) {
    wordBlur('s4-w1', t, 13.80, 14.08, 14);
    wordBounce('s4-w2', t, 14.02, 14.28, 14.58, 0.10);
    wordBlur('s4-w3', t, 14.95, 15.20, 14);
    wordBounce('s4-w4', t, 15.15, 15.40, 15.68, 0.10);
    wordBounce('s4-w5', t, 15.55, 15.80, 16.10, 0.14);
  }

  // ==================== 5. 3D NETWORK PULL-BACK (16.70s - 22.85s) ====================
  if (inS5) {
    wordBounce('s5-w1', t, 16.82, 17.10, 17.40, 0.10);
    wordBlur('s5-w2', t, 17.25, 17.75, 16);
    wordBlur('s5-w3', t, 18.60, 18.90, 12);
    wordBounce('s5-w4', t, 18.85, 19.15, 19.50, 0.10);
    wordBlur('s5-w5', t, 20.15, 20.60, 14);
    wordBounce('s5-w6', t, 20.75, 21.05, 21.40, 0.12);
  }

  // ==================== 6. SHARED DEVICE HALFTONE (22.85s - 28.60s) ====================
  if (inS6) {
    const breath = Math.sin((t - 22.80) * 1.4) * 0.008;
    const zoom = 0.72 + 0.30 * (1 - Math.pow(1 - Math.min(1, ((t - 22.80) / 5.75) * 2.2), 3)) + breath;
    css('s6-circle-text', { transform: `translate3d(${Math.sin(t * 0.8) * 6}px,${Math.cos(t * 0.65) * 6}px,0) scale(${zoom})` });

    css('s6-w1', { opacity: String(p(t, 22.98, 23.35, easeOut)) });
    css('s6-w2', { opacity: String(p(t, 23.40, 23.85, easeOut)) });
    css('s6-w3', { opacity: String(p(t, 24.45, 25.05, easeOut)) });

    wordBounce('s6-w4', t, 25.60, 25.92, 26.25, 0.08);
    wordBounce('s6-w5', t, 26.40, 26.72, 27.10, 0.12);
  }

  // ==================== 7. OUTRO (28.60s - 34.00s) ====================
  if (inS7) {
    wordBlur('s7-lead', t, 28.80, 29.40, 18);
    wordBounce('s7-w1', t, 29.80, 30.12, 30.50, 0.08);
    wordBounce('s7-w2', t, 30.40, 30.72, 31.15, 0.14);
    const fU = p(t, 31.40, 32.15, easeOut);
    css('s7-foot', { opacity: String(fU), transform: `translate3d(${driftX * 0.5}px,${(1 - fU) * 18}px,0)` });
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
