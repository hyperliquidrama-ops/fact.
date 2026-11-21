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

// Whisper beat spans (vo_words_008.json, 90 words, lang id prob 1.0):
//   B1 hook   0.00-9.06  ("83%" 0.00-1.38; "nurut" 2.74; "21%" 5.48-6.44; "Kok bisa?" 8.28-9.06)
//   B2 setup  9.60-17.80 ("Ini survei UOB" 9.60-10.74; "bandingin produk bank" 13.82-15.22;
//                         "baca dokumen keuangan" 15.42-16.52; "ngatur anggaran" 16.52-17.80)
//   B3 data   18.12-26.94 ("Padahal dari yang pernah pakai" 18.12-19.52;
//                         "tujuh puluh tujuh persen" 19.74-20.56;
//                         "tapi percaya penuh cuma 21%" 22.10-24.60;
//                         "di bawah bank utama dan penasihat keuangan" 24.60-26.94)
//   B4 close  26.94-34.88 ("Jadi AI dipakai buat bantu cari info" 26.94-30.16;
//                         "keputusan tetap di tangan lu" 30.16-32.28;
//                         "Lu sendiri pernah nurut saran AI soal duit?" 32.78-34.88)
//   Outro music-only 34.88-36.0.

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Background & header auto-contrast (Cream vs Black)
  // Cream: hook 0-9.60, data 18.12-26.94. Dark: setup + closing.
  const isCream = t < 9.60 || (t >= 18.12 && t < 26.94);
  id('bg-layer').className = isCream ? 'cream' : 'dark';
  id('top-header').className = isCream ? 'on-cream' : 'on-dark';

  // Render procedural 2D FX (bg grid + unified top grain/bloom)
  stage2D.renderAt(t);

  // Active scenes
  const inS1 = t < 9.60;
  const inS2 = t >= 9.60 && t < 18.12;
  const inS3 = t >= 18.12 && t < 26.94;
  const inS4 = t >= 26.94;

  css('s1', { display: inS1 ? 'block' : 'none' });
  css('s2', { display: inS2 ? 'block' : 'none' });
  css('s3', { display: inS3 ? 'block' : 'none' });
  css('s4', { display: inS4 ? 'block' : 'none' });

  // Continuous subtle breathing motion for text layers
  const driftX = Math.sin(t * 0.9) * 3.5;
  const driftY = Math.cos(t * 0.7) * 3.5;

  // ==================== 1. HOOK (0.00s - 9.60s) ====================
  // Someone asks an AI about money, then follows its advice.
  if (inS1) {
    css('s1-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s1-w1', t, 0.00, 0.30, 16);
    wordBlur('s1-w2', t, 2.12, 2.42, 16);
    wordBlur('s1-w3', t, 4.92, 5.22, 16);
    wordBounce('s1-w4', t, 8.28, 8.52, 8.82, 0.12);

    // Phone slides in; chat bubbles appear as the words are spoken.
    const phU = p(t, 0.50, 0.90, easeOut);
    css('s1-phone', {
      opacity: String(p(t, 0.50, 0.80)),
      transform: `translate3d(0,${mix(40, 0, phU)}px,0) scale(${mix(0.94, 1, phU)})`
    });
    css('s1-bubble-user', { opacity: String(p(t, 1.38, 1.68)) });
    css('s1-bubble-ai', { opacity: String(p(t, 2.74, 3.04)) });
    const folU = p(t, 3.36, 3.60, easeBack);
    css('s1-follow', {
      opacity: String(p(t, 3.36, 3.56)),
      transform: `scale(${mix(0.6, 1, folU)})`
    });
  }

  // ==================== 2. SETUP (9.60s - 18.12s) ====================
  // The survey behind the numbers + three uses, each revealed as spoken.
  if (inS2) {
    css('s2-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s2-w1', t, 9.60, 9.90, 16);
    wordBlur('s2-w2', t, 12.60, 12.90, 16);
    css('s2-survey', { opacity: String(p(t, 10.74, 11.04)) });

    // One row per use, sliding in from the left at its spoken moment.
    const uses = [
      ['s2-use1', 13.82, 14.20],
      ['s2-use2', 15.42, 15.80],
      ['s2-use3', 16.52, 16.90]
    ];
    for (const [elId, a, b] of uses) {
      const u = p(t, a, b, easeOut);
      css(elId, {
        opacity: String(u),
        transform: `translate3d(${mix(-48, 0, u)}px,0,0)`
      });
    }
  }

  // ==================== 3. DATA (18.12s - 26.94s) ====================
  // Key scene: two labeled bars — 83% "pernah pakai saran AI" (violet, tall)
  // vs 21% "percaya penuh" (orange, short). The 77% is always scoped
  // "dari yang pernah pakai". Survey label/sample/period readable throughout.
  if (inS3) {
    css('s3-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s3-w1', t, 18.12, 18.42, 16);
    wordBlur('s3-w2', t, 19.74, 20.04, 16);
    wordBlur('s3-w3', t, 22.10, 22.40, 16);
    css('s3-scope', { opacity: String(p(t, 19.74, 20.04)) });

    // 83% bar grows as the beat opens; 21% bar grows when "tapi percaya
    // penuh cuma 21%" is spoken (22.10s). Numbers fade in with the bars.
    const b1U = p(t, 18.12, 19.30, easeOut);
    css('s3-bar1', { transform: `scaleY(${Math.max(b1U, 0.001)})` });
    css('s3-num1', { opacity: String(p(t, 18.60, 18.90)) });
    const b2U = p(t, 22.10, 22.90, easeOut);
    css('s3-bar2', { transform: `scaleY(${Math.max(b2U, 0.001)})` });
    css('s3-num2', { opacity: String(p(t, 22.50, 22.80)) });

    // Sourced comparison (Bareksa, full-trust): bank utama 49%,
    // penasihat keuangan 27% — appears with "di bawah bank utama..." (24.60).
    css('s3-compare', { opacity: String(p(t, 24.60, 24.90)) });
    css('s3-survey', { opacity: String(p(t, 18.12, 18.50)) });
  }

  // ==================== 4. CLOSING (26.94s - 36.00s) ====================
  // AI as assistant, human decides. Closing question + brand outro over the
  // music-only tail (34.88-36.0).
  if (inS4) {
    css('s4-ta', { display: t < 32.78 ? 'block' : 'none' });
    css('s4-tc', { display: t >= 32.78 ? 'block' : 'none' });
    css('s4-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s4-w1', t, 26.94, 27.24, 16);
    wordBlur('s4-w2', t, 30.16, 30.46, 16);
    wordBounce('s4-w3', t, 32.78, 33.02, 33.32, 0.12);

    // AI card slides in; decision card pops when "keputusan tetap di tangan
    // lu" is spoken (30.16s). Both fade out for the closing question.
    const cardsFade = 1 - p(t, 32.78, 33.20);
    const aiU = p(t, 26.94, 27.40, easeOut);
    css('s4-ai', {
      opacity: String(p(t, 26.94, 27.24) * cardsFade),
      transform: `translate3d(${mix(-320, 0, aiU)}px,0,0)`
    });
    css('s4-arrow', { opacity: String(p(t, 28.50, 28.80) * cardsFade) });
    const decU = p(t, 30.16, 30.60, easeBack);
    css('s4-dec', {
      opacity: String(p(t, 30.16, 30.46) * cardsFade),
      transform: `scale(${mix(0.7, 1, decU)})`,
      boxShadow: t >= 30.16 ? '0 0 44px rgba(255,99,43,.55)' : 'none'
    });

    // Outro: brand + source under the closing question.
    css('s4-outro', { display: t >= 32.78 ? 'block' : 'none' });
    css('s4-brand', { opacity: String(p(t, 33.50, 33.80)) });
    css('s4-src', { opacity: String(p(t, 33.80, 34.10)) });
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
