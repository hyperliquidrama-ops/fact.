import { create3DStage } from './scene3d.mjs';
import { create2DFX } from './halftone.mjs';

const cfg = window.factEpisode;
const D = cfg.duration;
const $ = s => document.querySelector(s);
const id = s => document.getElementById(s);

await Promise.all([
  document.fonts.load('400 50px InterLocal'),
  document.fonts.load('500 60px InterLocal'),
  document.fonts.load('600 70px InterLocal'),
  document.fonts.load('700 90px InterLocal'),
  document.fonts.load('800 160px InterLocal'),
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

function wordBlur(elId, t, a, b, dy = 22) {
  const u = p(t, a, b, easeOut);
  css(elId, {
    opacity: String(u),
    transform: `translate3d(0,${(1 - u) * dy}px,0)`,
    filter: u < 0.99 ? `blur(${(1 - u) * 7.5}px)` : 'none'
  });
}

function wordBounce(elId, t, start, peak, settle, scalePop = 0.10) {
  if (t <= start) {
    css(elId, { opacity: '0', transform: 'translate3d(0,38px,0) scale(0.90)', filter: 'blur(6px)' });
    return;
  }
  const op = clamp((t - start) / 0.13);
  let y = 0, sc = 1;
  if (t < peak) {
    const u = easeOut((t - start) / (peak - start));
    y = mix(38, -18, u);
    sc = mix(0.90, 1 + scalePop, u);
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

const slash1 = id('s7-slash1');
const s1Len = slash1.getTotalLength();
slash1.style.strokeDasharray = String(s1Len);

function draw(time) {
  const t = clamp(time, 0, D);
  css('composition', { width: innerWidth + 'px', height: innerHeight + 'px' });
  css('frame', { transform: `translate(-50%,-50%) scale(${Math.min(innerWidth / 1080, innerHeight / 1920)})` });

  // Cream <-> Deep Black rhythmic alternation
  const isCream = (t < 7.35) || (t >= 10.35 && t < 16.05) || (t >= 28.80 && t < 33.15);
  id('bg-layer').className = isCream ? 'cream' : 'dark';
  id('top-header').className = isCream ? 'on-cream' : 'on-dark';

  stage2D.renderAt(t, isCream);
  stage3D.renderAt(t, isCream);

  // Scene visibility windows synced directly to vo.wav pauses
  const inS1 = t < 7.35;
  const inS2 = t >= 7.35 && t < 10.35;
  const inS3 = t >= 10.35 && t < 16.05;
  const inS4 = t >= 16.05 && t < 20.95;
  const inS5 = t >= 20.95 && t < 28.80;
  const inS6 = t >= 28.80 && t < 33.15;
  const inS7 = t >= 33.15 && t < 38.55;
  const inS8 = t >= 38.55;

  css('s1', { display: inS1 ? 'block' : 'none' });
  css('s2', { display: inS2 ? 'block' : 'none' });
  css('s3', { display: inS3 ? 'block' : 'none' });
  css('s4', { display: inS4 ? 'block' : 'none' });
  css('s5', { display: inS5 ? 'block' : 'none' });
  css('s6', { display: inS6 ? 'block' : 'none' });
  css('s7', { display: inS7 ? 'block' : 'none' });
  css('s8', { display: inS8 ? 'block' : 'none' });

  const driftX = Math.sin(t * 0.9) * 3.5;
  const driftY = Math.cos(t * 0.7) * 3.5;

  // ==================== SCENE 1: HOOK (0.00 - 7.35s) ====================
  if (inS1) {
    const in1A = t < 3.85;
    const in1B = t >= 3.85;
    css('s1a', { display: in1A ? 'block' : 'none' });
    css('s1b', { display: in1B ? 'block' : 'none' });

    if (in1A) {
      const camS = mix(0.88, 1.04, p(t, 0.0, 3.4, easeOut));
      const tf = `translate3d(${driftX}px,${driftY}px,0) scale(${camS})`;
      css('s1a-back', { transform: tf });
      css('s1a-front', { transform: tf });

      // "Anthropic (0.22s), pembuat Claude (1.06s), baru aja (2.10s) IPO hari ini (2.45s)"
      wordBounce('s1-w1', t, 0.18, 0.42, 0.68, 0.07);
      wordBlur('s1-w2', t, 1.02, 1.42, 16);
      wordBlur('s1-w3', t, 2.02, 2.34, 16);
      wordBounce('s1-w4', t, 2.38, 2.62, 2.94, 0.15);
      wordBounce('s1-w5', t, 2.74, 3.00, 3.30, 0.09);
    }

    if (in1B) {
      const tf = `translate3d(${driftX}px,${driftY}px,0)`;
      css('s1b-back', { transform: tf });
      css('s1b-front', { transform: tf });

      // "Dan lu udah bisa (4.08s) beli sahamnya (4.80s) lewat (5.45s) aplikasi kripto (5.75s)"
      wordBlur('s1b-w1', t, 4.02, 4.42, 16);
      wordBounce('s1b-w2', t, 4.72, 4.98, 5.26, 0.08);
      wordBlur('s1b-w3', t, 5.40, 5.68, 14);
      wordBounce('s1b-w4', t, 5.70, 5.98, 6.32, 0.12);
    }

    // 4-frame strobe flicker cut into Scene 2 (7.08s - 7.34s)
    let strobe = 0;
    if (t >= 7.08 && t < 7.13) strobe = 0.55;
    else if (t >= 7.13 && t < 7.18) strobe = 1.0;
    else if (t >= 7.18 && t < 7.23) strobe = 0.0;
    else if (t >= 7.23 && t < 7.29) strobe = 0.70;
    else if (t >= 7.29) strobe = 1.0;
    css('strobe-overlay', { opacity: String(strobe) });
    css('top-header', { opacity: String(strobe >= 0.99 ? 0 : 1) });
  } else {
    css('strobe-overlay', { opacity: '0' });
    css('top-header', { opacity: '1' });
  }

  // ==================== SCENE 2: PIVOT BLOOM (7.35 - 10.35s) ====================
  if (inS2) {
    const showA = t >= 7.42 && t < 8.38;
    const showB = t >= 8.46 && t < 10.30; // 1-frame black dip at 8.40s!
    css('s2-a', { display: showA ? 'block' : 'none', transform: `translate3d(${driftX}px,${driftY}px,0)` });
    const pushB = mix(0.95, 1.05, p(t, 8.46, 10.25, easeOut));
    css('s2-b', { display: showB ? 'block' : 'none', transform: `translate3d(${driftX}px,${driftY}px,0) scale(${pushB})` });

    if (showA) {
      // "Tapi (7.50s) tunggu (7.70s)"
      wordBounce('s2-w1', t, 7.46, 7.66, 7.88, 0.07);
      wordBounce('s2-w2', t, 7.68, 7.90, 8.18, 0.12);
    }
    if (showB) {
      // "Itu (8.58s) saham (8.78s) BENERAN (9.08s) bukan? (9.45s)"
      wordBlur('s2-w3', t, 8.54, 8.76, 14);
      wordBounce('s2-w4', t, 8.72, 8.94, 9.18, 0.07);
      wordBounce('s2-w5', t, 9.00, 9.26, 9.56, 0.15);
      wordBlur('s2-w6', t, 9.28, 9.58, 16);
    }
  }

  // ==================== SCENE 3: NASDAQ ANT $83 (10.35 - 16.05s) ====================
  if (inS3) {
    // "Di Nasdaq (10.58s), saham aslinya (11.50s) ANT (12.60s), dibuka di (13.78s) $83 (14.40s)"
    css('s3-top', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    css('s3-bot', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s3-w1', t, 10.52, 10.92, 16);
    wordBlur('s3-w2', t, 11.46, 11.88, 16);
    wordBounce('s3-w3', t, 12.50, 12.78, 13.10, 0.14);
    wordBlur('s3-w4', t, 13.75, 14.12, 14);
    wordBounce('s3-w5', t, 14.28, 14.56, 14.92, 0.16);
    wordBlur('s3-w6', t, 14.65, 15.05, 14);
  }

  // ==================== SCENE 4: CRYPTO ANTX (16.05 - 20.95s) ====================
  if (inS4) {
    // "Di kripto, yang dijual (16.30s) ANTX (17.85s), namanya (19.18s) tokenized stock (19.65s)"
    css('s4-top', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    css('s4-mid', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    css('s4-bot', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s4-w1', t, 16.25, 16.85, 16);
    wordBounce('s4-w2', t, 17.75, 18.04, 18.40, 0.15);
    wordBlur('s4-w3', t, 19.15, 19.48, 14);
    wordBounce('s4-w4', t, 19.55, 19.84, 20.20, 0.10);
  }

  // ==================== SCENE 5: 3D VAULT -> BLOCKCHAIN PULL-BACK (20.95 - 28.80s) ====================
  if (inS5) {
    // "Cara kerjanya (21.22s)" fades out smoothly when pull-back starts at 25.1s
    const leadFade = 1 - p(t, 22.35, 22.85, easeInOut);
    css('s5-lead', { opacity: String(leadFade), transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s5-w0', t, 21.18, 21.65, 18);

    // "Saham asli DIKUNCI di brankas kustodian (22.46s - 25.30s)"
    css('s5-vault-label', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s5-w1', t, 22.42, 22.82, 16);
    wordBounce('s5-w2', t, 23.15, 23.44, 23.78, 0.12);
    wordBlur('s5-w3', t, 23.90, 24.45, 16);

    // "DICETAK 1 : 1 (25.75s)"
    css('s5-mid-label', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBounce('s5-w4', t, 25.75, 26.06, 26.42, 0.14);

    // "jadi token di BLOCKCHAIN (26.95s - 28.38s)"
    css('s5-top-label', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s5-w5', t, 26.75, 27.15, 14);
    wordBounce('s5-w6', t, 27.45, 27.76, 28.14, 0.14);
  }

  // ==================== SCENE 6: MIRROR PRICE & FRACTIONAL (28.80 - 33.15s) ====================
  if (inS6) {
    // "Harganya (29.08s) NGIKUTIN (29.65s) saham asli (30.15s), dan gampang dibeli (31.08s) MODAL KECIL (31.95s)"
    css('s6-top', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    css('s6-bot', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s6-w1', t, 29.05, 29.40, 14);
    wordBounce('s6-w2', t, 29.60, 29.88, 30.20, 0.12);
    wordBlur('s6-w3', t, 30.10, 30.48, 16);
    wordBlur('s6-w4', t, 31.05, 31.48, 14);
    wordBounce('s6-w5', t, 31.88, 32.18, 32.55, 0.14);
  }

  // ==================== SCENE 7: TWIST — LASER STRIKE & RISK (33.15 - 38.55s) ====================
  if (inS7) {
    const in7A = t < 36.10;
    const in7B = t >= 36.18; // 1-frame black dip at 36.12s!
    css('s7a', { display: in7A ? 'block' : 'none' });
    css('s7b', { display: in7B ? 'block' : 'none' });

    if (in7A) {
      // "Cuma (33.40s), lu nggak punya hak suara di perusahaan (33.90s - 35.94s)"
      wordBlur('s7-w0', t, 33.35, 33.68, 14);
      const dim = p(t, 34.80, 35.25, easeInOut);
      wordBounce('s7-row-vote', t, 33.85, 34.12, 34.42, 0.06);
      css('s7-row-vote', {
        opacity: String(p(t, 33.85, 34.04) * (1 - 0.58 * dim)),
        filter: dim > 0 ? `blur(${dim * 2.4}px)` : 'none'
      });
      css(slash1, { strokeDashoffset: String(s1Len * (1 - p(t, 34.50, 35.02, easeOut))) });
      wordBounce('s7-no-vote', t, 34.92, 35.20, 35.56, 0.15);
    }

    if (in7B) {
      // "dan tetap ada (36.24s) RISIKO (36.85s) pihak penerbit (37.25s)"
      css('s7b-top', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
      css('s7b-bot', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
      wordBlur('s7b-w1', t, 36.22, 36.60, 14);
      wordBounce('s7b-w2', t, 36.82, 37.10, 37.45, 0.15);
      wordBlur('s7b-w3', t, 37.25, 37.68, 16);
    }
  }

  // ==================== SCENE 8: OUTRO DEBATE HOOK (38.55 - 43.00s) ====================
  if (inS8) {
    // "Jadi kalau lu (38.84s), TIM SAHAM ASLI (39.60s), ATAU TIM TOKEN? (40.55s)"
    wordBlur('s8-lead', t, 38.80, 39.25, 16);
    wordBounce('s8-w1', t, 39.55, 39.84, 40.18, 0.09);
    wordBlur('s8-w2', t, 40.48, 40.78, 14);
    wordBounce('s8-w3', t, 40.82, 41.12, 41.52, 0.16);
    const fU = p(t, 41.45, 42.10, easeOut);
    css('s8-foot', { opacity: String(fU), transform: `translate3d(${driftX * 0.5}px,${(1 - fU) * 18}px,0)` });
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

// Real-time preview player with VO + subtle BGM sync
let playing = false, origin = 0, sound = false;
const voAudio = new Audio('./assets/vo.wav');
const bgmAudio = new Audio('./assets/bgm.mp3');
voAudio.preload = 'none';
bgmAudio.preload = 'none';
bgmAudio.volume = 0.22;

function stopAudio() {
  voAudio.pause();
  bgmAudio.pause();
}
function playAudioAt(t) {
  voAudio.currentTime = Math.min(t, 41.9);
  bgmAudio.currentTime = t;
  voAudio.play().catch(() => {});
  bgmAudio.play().catch(() => {});
}

$('#play').onclick = () => {
  if (window.__lastFactTime >= D) draw(0);
  playing = !playing;
  $('#play').textContent = playing ? 'Jeda' : 'Putar';
  origin = performance.now() - window.__lastFactTime * 1000;
  if (playing && sound) playAudioAt(window.__lastFactTime);
  else stopAudio();
};
$('#sound').onclick = () => {
  sound = !sound;
  $('#sound').textContent = 'Suara: ' + (sound ? 'nyala' : 'mati');
  if (!sound) stopAudio();
  else if (playing) playAudioAt(window.__lastFactTime);
};
$('#scrub').oninput = e => {
  playing = false;
  stopAudio();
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
      stopAudio();
      $('#play').textContent = 'Putar';
    }
  }
}
tick();
addEventListener('resize', () => draw(window.__lastFactTime));
