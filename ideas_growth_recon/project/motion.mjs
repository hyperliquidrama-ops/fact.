const cfg = window.factEpisode;
const D = cfg.duration;
const $ = s => document.querySelector(s);
const id = s => document.getElementById(s);

await Promise.all([
  document.fonts.load('400 40px InterLocal'),
  document.fonts.load('500 50px InterLocal'),
  document.fonts.load('600 50px InterLocal'),
  document.fonts.load('700 90px InterLocal')
]);
await document.fonts.ready;

// Build Scene 1 72px dot-intersection grid + Scene 2 faint collar grid
function buildGrid(svgId, strokeColor, dotColor, xStart, xEnd, yStart, yEnd, cx, cy, fadeR) {
  const svg = id(svgId);
  const step = 72;
  let html = `<defs><radialGradient id="${svgId}-mask-grad" cx="${cx/720}" cy="${cy/1280}" r="${fadeR/1280}">
    <stop offset="0%" stop-color="white" stop-opacity="1"/>
    <stop offset="55%" stop-color="white" stop-opacity="0.75"/>
    <stop offset="100%" stop-color="white" stop-opacity="0"/>
  </radialGradient>
  <mask id="${svgId}-mask"><rect x="0" y="0" width="720" height="1280" fill="url(#${svgId}-mask-grad)"/></mask></defs>
  <g mask="url(#${svgId}-mask)">`;
  for (let x = xStart; x <= xEnd; x += step) {
    html += `<line x1="${x}" y1="${yStart}" x2="${x}" y2="${yEnd}" stroke="${strokeColor}" stroke-width="1"/>`;
  }
  for (let y = yStart; y <= yEnd; y += step) {
    html += `<line x1="${xStart}" y1="${y}" x2="${xEnd}" y2="${y}" stroke="${strokeColor}" stroke-width="1"/>`;
  }
  for (let x = xStart; x <= xEnd; x += step) {
    for (let y = yStart; y <= yEnd; y += step) {
      html += `<circle cx="${x}" cy="${y}" r="2.3" fill="${dotColor}"/>`;
    }
  }
  html += '</g>';
  svg.innerHTML = html;
}

buildGrid('s1-grid', 'rgba(140, 132, 124, 0.16)', 'rgba(130, 122, 114, 0.36)', 180, 684, 277, 925, 420, 580, 480);
buildGrid('s2-grid', 'rgba(255, 255, 255, 0.055)', 'rgba(255, 255, 255, 0.12)', 144, 576, 460, 760, 360, 560, 320);

// Build crisp barcode SVG matching f_0034.png rhythm
(function buildBarcode() {
  const bars = [
    [2, 5], [10, 2], [15, 7], [24, 4], [30, 3], [36, 8], [47, 3],
    [52, 6], [61, 2], [65, 9], [77, 4], [83, 7], [93, 2], [97, 8],
    [108, 3], [113, 6], [122, 9], [134, 4], [140, 3], [146, 7], [155, 3]
  ];
  id('barcode-svg').innerHTML = bars
    .map(([x, w]) => `<rect x="${x}" y="2" width="${w}" height="66" fill="#181818"/>`)
    .join('');
})();

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const mix = (a, b, u) => a + (b - a) * u;
const easeOut = gsap.parseEase('power3.out');
const easeOutQuart = gsap.parseEase('power4.out');
const easeInOut = gsap.parseEase('power2.inOut');

function p(t, a, b, ease = easeOut) {
  return ease(clamp((t - a) / (b - a)));
}

// Piecewise keyframe linear/smooth interpolator
function sampleKeys(keys, t) {
  if (t <= keys[0][0]) return keys[0][1];
  if (t >= keys[keys.length - 1][0]) return keys[keys.length - 1][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t >= t0 && t <= t1) {
      const u = (t - t0) / (t1 - t0);
      return mix(v0, v1, u);
    }
  }
  return keys[keys.length - 1][1];
}

// Overshoot bounce curve for Scene 3 word entrance: starts +32px low, overshoots -16px high, settles to 0
function bounceY(t, start, peak, settle) {
  if (t <= start) return 30;
  if (t < peak) {
    const u = easeOut((t - start) / (peak - start));
    return mix(30, -17, u);
  }
  if (t < settle) {
    const u = easeInOut((t - peak) / (settle - peak));
    return mix(-17, 0, u);
  }
  return 0;
}

// Exact measured camera scale keys for Scene 1 (from barcode width tracking)
const s1CamScaleKeys = [
  [0.00, 0.597],
  [0.04, 0.673],
  [0.08, 0.711],
  [0.16, 0.761],
  [0.24, 0.799],
  [0.40, 0.862],
  [0.60, 0.906],
  [0.80, 0.937],
  [1.00, 0.969],
  [1.20, 0.981],
  [1.36, 1.000],
  [1.40, 1.019],
  [1.60, 1.045]
];

// Butterfly path in Scene 1 world coordinates (camScale=1 space)
const flyKeysX = [
  [0.08, 220], [0.16, 365], [0.24, 386], [0.32, 422], [0.40, 434],
  [0.48, 448], [0.56, 488], [0.64, 504], [0.72, 502], [0.80, 514],
  [0.88, 522], [0.96, 564], [1.04, 570], [1.12, 568], [1.20, 566],
  [1.28, 575], [1.36, 594], [1.60, 598]
];
const flyKeysY = [
  [0.08, 725], [0.16, 728], [0.24, 712], [0.32, 665], [0.40, 655],
  [0.48, 653], [0.56, 665], [0.64, 659], [0.72, 626], [0.80, 620],
  [0.88, 619], [0.96, 631], [1.04, 628], [1.12, 618], [1.20, 612],
  [1.28, 608], [1.36, 608], [1.60, 607]
];

// Scene 2 camera/figure zoom scale keys (from head radius tracking r=116.5..205.5)
const s2CamScaleKeys = [
  [1.64, 0.567],
  [1.72, 0.652],
  [1.80, 0.732],
  [1.88, 0.815],
  [2.00, 0.900],
  [2.20, 0.920],
  [2.40, 0.946],
  [2.60, 0.973],
  [2.80, 0.985],
  [2.96, 0.995],
  [3.16, 1.000]
];

function css(node, props) {
  Object.assign((typeof node === 'string' ? id(node) : node).style, props);
}

function draw(time) {
  const t = clamp(time, 0, D);
  const vw = innerWidth, vh = innerHeight;
  css('composition', { width: vw + 'px', height: vh + 'px' });
  css('frame', { transform: `translate(-50%, -50%) scale(${Math.min(vw / 720, vh / 1280)})` });

  // Active scene visibility (hard cut at frame boundaries)
  // S1: 0.00..1.62s (f00..f40)
  // S2: 1.64..3.18s (f41..f79)
  // S3: 3.20..4.86s (f80..f121)
  // S4: 4.88..5.00s (f122..f124)
  const inS1 = t < 1.62;
  const inS2 = t >= 1.62 && t < 3.18;
  const inS3 = t >= 3.18 && t < 4.86;
  const inS4 = t >= 4.86;

  css('scene1', { display: inS1 ? 'block' : 'none' });
  css('scene2', { display: inS2 ? 'block' : 'none' });
  css('scene3', { display: inS3 ? 'block' : 'none' });
  css('scene4', { display: inS4 ? 'block' : 'none' });

  // ==================== SCENE 1 ====================
  if (inS1) {
    const camS = sampleKeys(s1CamScaleKeys, t);
    css('s1-cam', { transform: `scale(${camS})` });

    // Lightbulb in world coords (camScale=1), centered at transform-origin 50% 50% (192, 301.5):
    // At t=0.00s (camS=0.597): bulb screen origin (67, 368), center (259, 669.5) -> world center (190.8, 689.4)
    // At t=1.36s (camS=1.000): bulb world center (+44, 712), rotated +15.0deg, scale 1.78 -> cap visible on left, right glass belly at x=306
    const bulbProg = p(t, 0.0, 1.36, easeOutQuart);
    const bCx = mix(190.8, 44, bulbProg);
    const bCy = mix(689.4, 712, bulbProg);
    const bRot = mix(0, 15.0, bulbProg);
    const bScale = mix(1.675, 1.78, bulbProg);
    css('s1-bulb-wrap', {
      transform: `translate3d(${bCx - 192}px, ${bCy - 301.5}px, 0) rotate(${bRot}deg) scale(${bScale})`
    });

    // Word-by-word reveal with subtle blur-to-sharp
    const wordAnim = (elId, a, b, dy = 8) => {
      const u = p(t, a, b, easeOut);
      css(elId, {
        opacity: String(u),
        transform: `translate3d(0, ${(1 - u) * dy}px, 0)`,
        filter: u < 0.99 ? `blur(${(1 - u) * 3.5}px)` : 'none'
      });
    };
    wordAnim('w-youve', 0.08, 0.36, 6);
    wordAnim('w-got', 0.20, 0.44, 6);
    wordAnim('w-the', 0.40, 0.64, 6);
    wordAnim('w-ideas', 0.62, 0.88, 10);
    wordAnim('w-and', 0.86, 1.08, 8);
    wordAnim('w-content', 1.10, 1.32, 12);

    // Butterfly flight + wing flap
    const bfVis = p(t, 0.08, 0.20, easeOut);
    const fx = sampleKeys(flyKeysX, t);
    const fy = sampleKeys(flyKeysY, t);
    // Flap cycle: oscillates between open wings & side/closed wings
    const flap = Math.cos(t * 24.0);
    const useGlide = t < 0.70 && flap < 0.15;
    const wingScaleX = useGlide ? 0.95 : 0.45 + 0.55 * Math.abs(flap);
    const bodyRot = t < 1.10 ? mix(-22, -6, p(t, 0.16, 1.10)) : -4 + 3 * Math.sin(t * 14);
    const bfScale = mix(0.75, 1.06, p(t, 0.08, 1.15, easeOut));

    css('s1-butterfly-wrap', {
      opacity: String(bfVis),
      transform: `translate3d(${fx - 45}px, ${fy - 41}px, 0) rotate(${bodyRot}deg) scale(${bfScale * wingScaleX}, ${bfScale})`
    });
    css('s1-bf-glide', { display: useGlide ? 'block' : 'none' });
    css('s1-bf-open', { display: useGlide ? 'none' : 'block' });

    // Strobe flicker transition (1.44s..1.60s: f36=0.5, f37=1.0, f38=0.5, f39=0.0, f40=0.5)
    let strobeOpacity = 0;
    if (t >= 1.42 && t < 1.46) strobeOpacity = 0.52;       // f36
    else if (t >= 1.46 && t < 1.50) strobeOpacity = 1.0;   // f37 (black)
    else if (t >= 1.50 && t < 1.54) strobeOpacity = 0.52;  // f38
    else if (t >= 1.54 && t < 1.58) strobeOpacity = 0.0;   // f39 (flash back)
    else if (t >= 1.58 && t < 1.62) strobeOpacity = 0.72;  // f40
    css('s1-strobe', { opacity: String(strobeOpacity) });
  }

  // ==================== SCENE 2 ====================
  if (inS2) {
    const camS = sampleKeys(s2CamScaleKeys, t);
    css('s2-cam', { transform: `scale(${camS})` });

    const wordFade = (elId, a, b) => {
      const u = p(t, a, b, easeOut);
      css(elId, { opacity: String(u) });
    };
    wordFade('w-but', 1.66, 1.84);
    wordFade('w-your', 1.86, 2.04);
    wordFade('w-growth', 2.06, 2.34);

    const stillU = p(t, 2.44, 2.64, easeOut);
    css('w-still', {
      opacity: String(stillU),
      transform: `translate3d(0, ${(1 - stillU) * 14}px, 0)`,
      filter: stillU < 0.99 ? `blur(${(1 - stillU) * 3}px)` : 'none'
    });

    const stuckU = p(t, 2.64, 2.84, easeOut);
    css('w-stuck', {
      opacity: String(stuckU),
      transform: `translate3d(0, ${(1 - stuckU) * 14}px, 0)`,
      filter: stuckU < 0.99 ? `blur(${(1 - stuckU) * 3}px)` : 'none'
    });
  }

  // ==================== SCENE 3 ====================
  if (inS3) {
    // 3.20s (f80) and 4.08s (f102) are pure 1-frame black dips!
    const in3a = t >= 3.22 && t < 4.06;
    const in3b = t >= 4.10 && t < 4.86;
    css('s3a', { display: in3a ? 'block' : 'none' });
    css('s3b', { display: in3b ? 'block' : 'none' });

    if (in3a) {
      const bU = p(t, 3.22, 3.34, easeOut);
      const bY = bounceY(t, 3.22, 3.36, 3.60);
      css('w-because', {
        opacity: String(bU),
        transform: `translate3d(0, ${bY}px, 0)`,
        filter: bU < 0.99 ? `blur(${(1 - bU) * 4}px)` : 'none'
      });

      const cU = p(t, 3.30, 3.44, easeOut);
      const cY = bounceY(t, 3.30, 3.45, 3.68);
      css('w-content3', {
        opacity: String(cU),
        transform: `translate3d(0, ${cY}px, 0)`,
        filter: cU < 0.99 ? `blur(${(1 - cU) * 4}px)` : 'none'
      });
    }

    if (in3b) {
      // Anticipation zoom right before Scene 4 cut (4.76s -> 4.84s)
      const zoomOut = p(t, 4.74, 4.86, easeInOut);
      css('s3b', { transform: `scale(${1 + 0.065 * zoomOut})` });

      const wU = p(t, 4.10, 4.22, easeOut);
      const wY = bounceY(t, 4.10, 4.24, 4.48);
      css('w-without', {
        opacity: String(wU),
        transform: `translate3d(0, ${wY}px, 0)`,
        filter: wU < 0.99 ? `blur(${(1 - wU) * 4}px)` : 'none'
      });

      const aU = p(t, 4.18, 4.30, easeOut);
      const aY = bounceY(t, 4.18, 4.34, 4.56) + (1 - p(t, 4.18, 4.34, easeOut)) * 18;
      css('w-an', {
        opacity: String(aU),
        transform: `translate3d(0, ${aY}px, 0)`,
        filter: aU < 0.99 ? `blur(${(1 - aU) * 3}px)` : 'none'
      });

      const audU = p(t, 4.26, 4.40, easeOut);
      // Overshoots strongly upward (-26px) at ~4.40s then settles
      let audY = 34;
      if (t > 4.26 && t < 4.41) {
        audY = mix(34, -26, easeOut((t - 4.26) / 0.15));
      } else if (t >= 4.41 && t < 4.64) {
        audY = mix(-26, 0, easeInOut((t - 4.41) / 0.23));
      } else if (t >= 4.64) {
        audY = 0;
      }
      css('w-audience', {
        opacity: String(audU),
        transform: `translate3d(0, ${audY}px, 0)`,
        filter: audU < 0.99 ? `blur(${(1 - audU) * 4}px)` : 'none'
      });
    }
  }

  // ==================== SCENE 4 TAIL ====================
  if (inS4) {
    const u = p(t, 4.86, 4.98, easeOut);
    const cScale = mix(0.78, 1.01, u);
    css('s4-clown-center', {
      opacity: String(mix(0.85, 1.0, u)),
      transform: `translate(-50%, -50%) scale(${cScale})`
    });
    css('s4-clown-tr', { opacity: String(mix(0.22, 0.30, u)) });
    css('s4-clown-bl', { opacity: String(mix(0.22, 0.30, u)) });
    css('w-is', { opacity: String(p(t, 4.92, 5.00, easeOut)) });
    css('s4-arc', { opacity: String(p(t, 4.97, 5.04, easeOut)) });
  }

  $('#scrub').value = t;
  $('#control-time').textContent = t.toFixed(2) + 's';
  window.__lastFactTime = t;
}

window.addEventListener('hf-seek', e => draw(Number(e.detail?.time ?? e.detail?.timeSeconds ?? e.detail ?? 0)));
window.drawFact = draw;

if (new URLSearchParams(location.search).has('render')) {
  document.body.classList.add('render');
}
draw(0);
window.__renderReady = true;
window.factReady = true;

// Preview playback loop
let playing = false;
let origin = 0;
$('#play').onclick = () => {
  if (window.__lastFactTime >= D) draw(0);
  playing = !playing;
  $('#play').textContent = playing ? 'Pause' : 'Play';
  origin = performance.now() - window.__lastFactTime * 1000;
};
$('#scrub').oninput = e => {
  playing = false;
  $('#play').textContent = 'Play';
  draw(Number(e.target.value));
};
function tick() {
  requestAnimationFrame(tick);
  if (playing) {
    const t = (performance.now() - origin) / 1000;
    draw(Math.min(t, D));
    if (t >= D) {
      playing = false;
      $('#play').textContent = 'Play';
    }
  }
}
tick();
addEventListener('resize', () => draw(window.__lastFactTime));
