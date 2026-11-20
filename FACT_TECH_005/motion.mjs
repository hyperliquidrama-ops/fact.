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
  // Cream: hook 0-3.00, cause-A 8.00-11.50, cause-C 17.00-20.50. Dark: everything else.
  const isCream = t < 3.00 || (t >= 8.00 && t < 11.50) || (t >= 17.00 && t < 20.50);
  id('bg-layer').className = isCream ? 'cream' : 'dark';
  id('top-header').className = isCream ? 'on-cream' : 'on-dark';

  // Render procedural 2D FX (bg grid + unified top grain/bloom)
  stage2D.renderAt(t);

  // Active scenes
  const inS1 = t < 3.00;
  const inS2 = t >= 3.00 && t < 8.00;
  const inS3 = t >= 8.00 && t < 11.50;
  const inS4 = t >= 11.50 && t < 17.00;
  const inS5 = t >= 17.00 && t < 20.50;
  const inS6 = t >= 20.50 && t < 27.52;
  const inS7 = t >= 27.52;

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

  // ==================== 1. HOOK (0.00s - 3.00s) ====================
  // Phone macro edge-crop slides in from the right, then wobbles like a stuck buffer.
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
    css('s1-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s1-w1', t, 0.28, 0.58, 16);
    wordBlur('s1-w2', t, 1.20, 1.50, 16);
    wordBounce('s1-w3', t, 2.20, 2.45, 2.75, 0.12);
  }

  // ==================== 2. DETAIL / WHIP TO ROUTER (3.00s - 8.00s) ====================
  if (inS2) {
    const u = p(t, 3.0, 3.8, easeOut);
    const push = 1 + 0.04 * p(t, 3.8, 8.0, easeInOut);
    css('s2-router', {
      transform: `translate3d(${mix(340, 0, u) + Math.sin(t * 0.6) * 5}px,${Math.cos(t * 0.5) * 5}px,0) rotate(${mix(10, 3, u)}deg) scale(${mix(1.18, 1, u) * push})`
    });
    css('s2-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s2-w1', t, 3.75, 4.05, 16);
    wordBounce('s2-w2', t, 5.00, 5.25, 5.55, 0.08);
    wordBounce('s2-w3', t, 5.85, 6.12, 6.45, 0.14);
    wordBlur('s2-w4', t, 6.20, 6.50, 14);
    wordBlur('s2-w5', t, 6.85, 7.20, 16);
  }

  // ==================== 3. CAUSE-A / BAR = SINYAL (8.00s - 11.50s) ====================
  if (inS3) {
    // Wi-Fi arcs light up one by one as "kuatnya sinyal Wi-Fi" is spoken.
    const lit = t < 8.35 ? 0 : t < 8.70 ? 1 : t < 9.05 ? 2 : 3;
    const litCol = '#FF632B';
    const dimCol = 'rgba(20,18,25,.16)';
    css('s3-dot', { fill: lit >= 1 ? litCol : dimCol });
    css('s3-arc1', { stroke: lit >= 1 ? litCol : dimCol });
    css('s3-arc2', { stroke: lit >= 2 ? litCol : dimCol });
    css('s3-arc3', { stroke: lit >= 3 ? litCol : dimCol });

    const u = p(t, 8.0, 8.7, easeOut);
    const breath = 1 + 0.01 * Math.sin(t * 1.8);
    css('s3-phone', {
      transform: `translate3d(0,${mix(120, 0, u)}px,0) scale(${mix(1.06, 1, u) * breath})`
    });
    css('s3-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s3-w1', t, 8.20, 8.50, 16);
    wordBlur('s3-w2', t, 8.80, 9.10, 16);
    wordBlur('s3-w3', t, 9.50, 9.85, 16);
  }

  // ==================== 4. CAUSE-B / DUAL-PATH DIAGRAM (11.50s - 17.00s) ====================
  if (inS4) {
    // Nodes build in: HP from the left, router drops in, globe pops.
    const u1 = p(t, 11.5, 12.1, easeOut);
    css('s4-hp', { opacity: String(u1), transform: `translate3d(${mix(-160, 0, u1)}px,0,0)` });
    const u2 = p(t, 11.7, 12.3, easeOut);
    css('s4-router', { opacity: String(u2), transform: `translate3d(0,${mix(60, 0, u2)}px,0) scale(${mix(0.9, 1, u2)})` });
    const u3 = p(t, 11.9, 12.5, easeBack);
    css('s4-globe', { opacity: String(u3), transform: `scale(${mix(0.8, 1, u3)})` });

    // Legs fade in; leg 2 turns orange when it stalls at 13.6s.
    css('s4-leg1', { opacity: String(p(t, 11.6, 12.0)) });
    const leg2Hot = t >= 13.6;
    css('s4-leg2', {
      opacity: String(p(t, 11.8, 12.2)),
      background: leg2Hot ? 'rgba(255,99,43,.75)' : 'rgba(165,121,227,.5)'
    });
    css('s4-lab1', { opacity: String(p(t, 12.0, 12.4)) });
    css('s4-lab2', { opacity: String(p(t, 12.2, 12.6)) });

    // Flow dots: leg 1 always flows violet; leg 2 flows, then stalls and turns orange.
    const DOT_Y = 1032;
    for (let i = 0; i < 3; i++) {
      const off = i / 3;
      const u1d = ((t - 11.5) * 0.45 + off) % 1;
      css('s4-d' + i, {
        top: DOT_Y + 'px',
        left: String(280 + u1d * 170 - 10) + 'px',
        background: '#B88FF2',
        boxShadow: '0 0 14px rgba(165,121,227,.9)'
      });
    }
    const stallT = 13.6;
    for (let i = 0; i < 3; i++) {
      const off = i / 3;
      let u2d;
      if (t < stallT) {
        u2d = ((t - 11.5) * 0.45 + off) % 1;
      } else {
        const frozen = ((stallT - 11.5) * 0.45 + off) % 1;
        u2d = frozen + 0.03 * (1 - Math.exp(-(t - stallT) * 1.5));
      }
      const hot = t >= stallT;
      css('s4-d' + (3 + i), {
        top: DOT_Y + 'px',
        left: String(640 + u2d * 150 - 10) + 'px',
        background: hot ? '#FF632B' : '#B88FF2',
        boxShadow: hot ? '0 0 14px rgba(255,99,43,.9)' : '0 0 14px rgba(165,121,227,.9)'
      });
    }
    css('s4-stall', { opacity: String(p(t, 14.3, 14.7)) });

    css('s4-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s4-w1', t, 11.60, 11.95, 16);
    wordBlur('s4-w2', t, 12.30, 12.70, 16);
    wordBounce('s4-w3', t, 13.20, 13.45, 13.75, 0.10);
    wordBlur('s4-w4', t, 15.10, 15.45, 16);
    wordBounce('s4-w5', t, 16.45, 16.70, 17.00, 0.14);
  }

  // ==================== 5. CAUSE-C / BAR PENUH PUNCH (17.00s - 20.50s) ====================
  if (inS5) {
    wordBounce('s5-p1', t, 17.35, 17.60, 17.90, 0.12);
    wordBlur('s5-p2', t, 17.85, 18.20, 16);
    css('s5-w1', {
      opacity: String(p(t, 18.50, 18.90)),
      transform: `translate3d(0,${(1 - p(t, 18.50, 18.90)) * 18}px,0)`
    });
    const pulse = 1 + 0.02 * Math.sin(t * 2);
    css('s5-arcs', { transform: `scale(${pulse})` });
    const u = p(t, 17.0, 17.7, easeOut);
    css('s5-phone', {
      transform: `translate3d(0,${mix(140, 0, u)}px,0) rotate(${-5 + Math.sin(t * 7) * 0.7}deg)`
    });
  }

  // ==================== 6. ANSWER / TWO PHONES (20.50s - 27.52s) ====================
  if (inS6) {
    const u1 = p(t, 20.5, 21.2, easeOut);
    css('s6-ph1', {
      opacity: String(u1),
      transform: `translate3d(${mix(-420, 0, u1)}px,0,0) rotate(${mix(-14, -7, u1) + Math.sin(t * 0.8) * 0.5}deg)`
    });
    const u2 = p(t, 20.8, 21.5, easeOut);
    css('s6-ph2', {
      opacity: String(u2),
      transform: `translate3d(${mix(420, 0, u2)}px,0,0) rotate(${mix(14, 7, u2) + Math.cos(t * 0.8) * 0.5}deg)`
    });
    css('s6-text', { transform: `translate3d(${driftX}px,${driftY}px,0)` });
    wordBlur('s6-w1', t, 20.75, 21.10, 16);
    wordBlur('s6-w2', t, 21.55, 21.90, 16);
    wordBlur('s6-w3', t, 22.35, 22.70, 16);
    wordBlur('s6-w4', t, 23.95, 24.30, 16);

    // Shared-path diagram fades in once both phones are in.
    css('s6-line1', { opacity: String(p(t, 23.0, 23.5)) });
    css('s6-line2', { opacity: String(p(t, 23.0, 23.5)) });
    const nodeU = t < 23.4 ? 0 : easeBack(clamp((t - 23.4) / 0.4));
    css('s6-node', {
      opacity: String(t < 23.4 ? 0 : clamp((t - 23.4) / 0.12)),
      transform: `scale(${mix(0.4, 1, nodeU)})`
    });
    css('s6-shared', { opacity: String(p(t, 23.5, 23.9)) });

    wordBlur('s6-a1', t, 25.05, 25.40, 16);
    wordBounce('s6-a2', t, 25.95, 26.20, 26.50, 0.08);
  }

  // ==================== 7. OUTRO (27.52s - 29.00s) ====================
  if (inS7) {
    wordBlur('s7-w0', t, 27.60, 27.95, 18);
    wordBounce('s7-w1', t, 28.00, 28.25, 28.55, 0.10);
    css('s7-w2', { opacity: String(p(t, 28.35, 28.70)) });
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
