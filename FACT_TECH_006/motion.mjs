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

// S2 floor-plan bar widgets (4 bars each).
const b1bars = [...id('s2-bars1').children];
const b2bars = [...id('s2-bars2').children];
const LINE_LEN = 273;

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Background & header auto-contrast (Cream vs Black)
  // Cream: hook 0-7.10, result 20.58-28.16. Dark: floor-plan test + action/closing.
  const isCream = t < 7.10 || (t >= 20.58 && t < 28.16);
  id('bg-layer').className = isCream ? 'cream' : 'dark';
  id('top-header').className = isCream ? 'on-cream' : 'on-dark';

  // Render procedural 2D FX (bg grid + unified top grain/bloom)
  stage2D.renderAt(t);

  // Active scenes
  const inS1 = t < 7.10;
  const inS2 = t >= 7.10 && t < 20.58;
  const inS3 = t >= 20.58 && t < 28.16;
  const inS4 = t >= 28.16;

  css('s1', { display: inS1 ? 'block' : 'none' });
  css('s2', { display: inS2 ? 'block' : 'none' });
  css('s3', { display: inS3 ? 'block' : 'none' });
  css('s4', { display: inS4 ? 'block' : 'none' });

  // Continuous subtle breathing motion for text layers
  const driftX = Math.sin(t * 0.9) * 3.5;
  const driftY = Math.cos(t * 0.7) * 3.5;

  // ==================== 1. HOOK (0.00s - 7.10s) ====================
  // Phone in the bedroom wobbles like a stuck buffer while the hook lands.
  if (inS1) {
    const u = p(t, 0.0, 0.9, easeOut);
    let rot, tx, ty, sc;
    if (t < 0.9) {
      rot = mix(-14, -6, u);
      tx = mix(280, 0, u);
      ty = mix(40, 0, u);
      sc = mix(1.12, 1, u);
    } else {
      rot = -6 + Math.sin(t * 7) * 0.7;
      tx = Math.sin(t * 5) * 4;
      ty = Math.cos(t * 4.2) * 4;
      sc = 1 + 0.008 * Math.sin(t * 6);
    }
    css('s1-phone', { transform: `translate3d(${tx}px,${ty}px,0) rotate(${rot}deg) scale(${sc})` });
    css('s1-room', { opacity: String(p(t, 0.3, 0.6)) });
    css('s1-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s1-w1', t, 0.00, 0.30, 16);
    wordBlur('s1-w2', t, 1.20, 1.50, 16);
    wordBlur('s1-w3', t, 2.72, 3.02, 16);
    wordBlur('s1-w4', t, 4.42, 4.72, 16);
  }

  // ==================== 2. FLOOR-PLAN TEST (7.10s - 20.58s) ====================
  // Plan holds through the whole comparison; router, phones, lines, wall and
  // bars animate in step with the spoken test. Same phone used at both points.
  if (inS2) {
    // Plan + nodes build in.
    css('s2-plan', { opacity: String(p(t, 7.10, 7.60)) });
    const rU = p(t, 7.30, 7.80, easeBack);
    css('s2-router-node', {
      opacity: String(p(t, 7.30, 7.60)),
      transform: `scale(${mix(0.4, 1, rU)})`
    });
    css('s2-ph1', {
      opacity: String(p(t, 7.50, 7.80)),
      transform: `scale(${mix(0.6, 1, p(t, 7.50, 7.90, easeBack))})`
    });
    css('s2-ph2', {
      opacity: String(p(t, 7.70, 8.00)),
      transform: `scale(${mix(0.6, 1, p(t, 7.70, 8.10, easeBack))})`
    });

    // Two equal-length lines draw from the router: clear path first, then the
    // path that crosses the wall.
    const l1u = p(t, 10.08, 10.50);
    const l2u = p(t, 13.72, 14.10);
    id('s2-line1').style.strokeDashoffset = String(LINE_LEN * (1 - l1u));
    id('s2-line2').style.strokeDashoffset = String(LINE_LEN * (1 - l2u));
    const wallHot = t >= 15.14;
    id('s2-line2').style.stroke = wallHot ? '#FF632B' : '#A579E3';

    // Phone 1 glows while its clear line of sight is described;
    // phone 2 glows once the walled-off point is described.
    css('s2-ph1', {
      boxShadow: (t >= 11.20 && t < 13.32) ? '0 0 26px rgba(165,121,227,.9)' : '0 0 0 rgba(0,0,0,0)'
    });
    css('s2-ph2', {
      boxShadow: t >= 13.72
        ? (wallHot ? '0 0 26px rgba(255,99,43,.9)' : '0 0 26px rgba(165,121,227,.9)')
        : '0 0 0 rgba(0,0,0,0)'
    });

    // The wall lights up orange exactly when "tembok" is spoken (15.14).
    css('s2-wall', {
      background: wallHot ? '#FF632B' : '#6B5A78',
      boxShadow: wallHot ? '0 0 24px rgba(255,99,43,.9)' : 'none',
      transform: wallHot ? `scaleX(${1 + 0.08 * Math.sin(t * 6)})` : 'scaleX(1)'
    });
    css('s2-wall-tag', { opacity: String(p(t, 15.14, 15.44)) });
    css('s2-cap', { opacity: String(p(t, 10.50, 10.90)) });

    // Bars comparison (labelled "contoh"): point 1 lights all four bars as
    // "Wi-Fi" is spoken; point 2 keeps a single bar.
    const barsOp = p(t, 17.14, 17.44);
    css('s2-bars1', { opacity: String(barsOp) });
    css('s2-bars2', { opacity: String(barsOp) });
    css('s2-contoh', { opacity: String(barsOp) });
    b1bars.forEach((bar, i) => {
      const lit = t >= 18.16 + i * 0.15;
      css(bar, {
        background: lit ? '#B88FF2' : 'rgba(216,198,236,.25)',
        boxShadow: lit ? '0 0 12px rgba(165,121,227,.8)' : 'none'
      });
    });
    b2bars.forEach((bar, i) => {
      const lit = i === 0;
      css(bar, {
        background: lit ? '#FF632B' : 'rgba(216,198,236,.25)',
        boxShadow: lit ? '0 0 12px rgba(255,99,43,.8)' : 'none'
      });
    });

    // Text: setup group, then comparison group at the 13.32s pause.
    css('s2-ta', { display: t < 13.32 ? 'block' : 'none' });
    css('s2-tb', { display: t >= 13.32 ? 'block' : 'none' });
    css('s2-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s2-w1', t, 7.10, 7.40, 16);
    wordBlur('s2-w2', t, 8.18, 8.48, 16);
    wordBlur('s2-w3', t, 11.20, 11.50, 16);
    wordBlur('s2-w4', t, 13.72, 14.02, 16);
    wordBlur('s2-w5', t, 17.14, 17.44, 16);
  }

  // ==================== 3. RESULT (20.58s - 28.16s) ====================
  // Bars drop when "turun" is spoken; concrete wall as one possible cause.
  if (inS3) {
    css('s3-ta', { display: t < 25.14 ? 'block' : 'none' });
    css('s3-tb', { display: t >= 25.14 ? 'block' : 'none' });
    css('s3-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s3-w1', t, 20.58, 20.88, 16);
    wordBlur('s3-w2', t, 21.82, 22.12, 16);
    wordBlur('s3-w3', t, 23.06, 23.36, 16);
    wordBounce('s3-w4', t, 25.14, 25.38, 25.68, 0.12);
    wordBlur('s3-w5', t, 25.98, 26.28, 16);

    // Bars 1-3 collapse from 21.26s ("turun"); bar 0 stays, turns orange.
    for (let i = 0; i < 4; i++) {
      const bar = id('s3-bar' + i);
      if (i === 0) {
        const pulse = 1 + 0.02 * Math.sin(t * 2);
        css(bar, {
          background: t >= 21.26 ? '#FF632B' : '#B88FF2',
          boxShadow: t >= 21.26 ? '0 0 26px rgba(255,99,43,.7)' : '0 0 26px rgba(165,121,227,.55)',
          transform: `scale(${pulse})`
        });
      } else {
        const u = p(t, 21.26 + i * 0.07, 21.26 + i * 0.07 + 0.22);
        css(bar, {
          opacity: String(1 - 0.4 * u),
          transform: `scaleY(${1 - 0.82 * u})`
        });
      }
    }
    const pu = p(t, 20.58, 21.10, easeOut);
    css('s3-phone', {
      opacity: String(pu),
      transform: `translate3d(0,${mix(120, 0, pu)}px,0) rotate(${-4 + Math.sin(t * 7) * 0.6}deg)`
    });
    const wu = p(t, 25.14, 25.50, easeOut);
    css('s3-wall', {
      opacity: String(wu),
      transform: `translate3d(0,${mix(60, 0, wu)}px,0)`
    });
  }

  // ==================== 4. ACTION + CLOSING (28.16s - 36.00s) ====================
  // Router slides to a more open spot, back in the bedroom the same video
  // plays, closing question + brand outro.
  if (inS4) {
    css('s4-ta', { display: t < 31.56 ? 'block' : 'none' });
    css('s4-tb', { display: t >= 31.56 && t < 34.06 ? 'block' : 'none' });
    css('s4-tc', { display: t >= 34.06 ? 'block' : 'none' });
    css('s4-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s4-w1', t, 28.16, 28.46, 16);
    wordBlur('s4-w2', t, 29.52, 29.82, 16);
    wordBlur('s4-w3', t, 31.56, 31.86, 16);
    wordBounce('s4-w4', t, 34.06, 34.30, 34.60, 0.12);

    // Router slides in from the left, settles, then fades as the phone returns.
    const su = p(t, 28.16, 29.00, easeOut);
    const slideX = t < 29.00 ? mix(-340, 0, su) : Math.sin(t * 0.8) * 4;
    css('s4-router', {
      opacity: String(1 - p(t, 31.30, 31.56)),
      transform: `translate3d(${slideX}px,${Math.cos(t * 0.7) * 4}px,0) rotate(${2 + Math.sin(t * 0.8) * 0.5}deg)`
    });
    css('s4-open-tag', { opacity: String(p(t, 29.84, 30.14) * (1 - p(t, 31.30, 31.56))) });

    // Same phone, now playing: progress fills while "putar video yang tadi".
    const phOp = p(t, 31.56, 31.90) * (1 - p(t, 34.74, 35.00));
    css('s4-phone', { opacity: String(phOp) });
    css('s4-room', { opacity: String(phOp) });
    css('s4-play', { opacity: String(phOp) });
    const prog = clamp((t - 31.56) / (33.58 - 31.56), 0, 1);
    id('s4-progress').firstElementChild.style.width = (prog * 100).toFixed(1) + '%';

    // Outro: brand + source under the closing question.
    css('s4-outro', { display: t >= 34.06 ? 'block' : 'none' });
    css('s4-brand', { opacity: String(p(t, 34.30, 34.60)) });
    css('s4-src', { opacity: String(p(t, 34.60, 34.90)) });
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
