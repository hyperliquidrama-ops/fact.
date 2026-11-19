/**
 * Procedural 2D FX & Unified Top Film-Grain / Optical Bloom Pass
 * Deterministic by time `t` so renderSeek(t) produces byte-identical frames.
 */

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

export function create2DFX(bgCanvas, topCanvas) {
  const ctx = bgCanvas.getContext('2d');
  const topCtx = topCanvas ? topCanvas.getContext('2d') : null;
  const W = 1080, H = 1920;

  // Pre-bake deterministic 256x256 monochrome film grain tile once
  const GRAIN_SIZE = 256;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = GRAIN_SIZE;
  grainCanvas.height = GRAIN_SIZE;
  const gctx = grainCanvas.getContext('2d');
  const img = gctx.createImageData(GRAIN_SIZE, GRAIN_SIZE);
  const rand = mulberry32(20261119);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.round(128 + (rand() - 0.5) * 92);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  gctx.putImageData(img, 0, 0);
  const grainPattern = topCtx ? topCtx.createPattern(grainCanvas, 'repeat') : null;

  function drawGrid(t, alpha, darkMode) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const step = 90;
    const ox = Math.sin(t * 0.45) * 12;
    const oy = Math.cos(t * 0.36) * 12;
    const stroke = darkMode ? 'rgba(255,255,255,0.055)' : 'rgba(90,78,68,0.115)';
    const dot = darkMode ? 'rgba(184,143,242,0.18)' : 'rgba(90,78,68,0.28)';

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    for (let x = 90; x <= 990; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + ox, 180);
      ctx.lineTo(x + ox, 1740);
      ctx.stroke();
    }
    for (let y = 210; y <= 1710; y += step) {
      ctx.beginPath();
      ctx.moveTo(60, y + oy);
      ctx.lineTo(1020, y + oy);
      ctx.stroke();
    }
    ctx.fillStyle = dot;
    for (let x = 90; x <= 990; x += step) {
      for (let y = 210; y <= 1710; y += step) {
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Radial mask fading cleanly into edges
    ctx.globalCompositeOperation = 'destination-in';
    const grad = ctx.createRadialGradient(540, 900, 140, 540, 900, 760);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.65, 'rgba(0,0,0,0.62)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function drawAccentGlow(t, isCream) {
    if (isCream) return;
    ctx.save();
    const gx = 540 + Math.sin(t * 0.65) * 70;
    const gy = 880 + Math.cos(t * 0.52) * 80;
    const g = ctx.createRadialGradient(gx, gy, 30, gx, gy, 560);
    // Warm violet/orange ambient glow shifting subtly per dark scene
    const warmPulse = (t >= 33.15 && t < 38.55);
    g.addColorStop(0, warmPulse ? 'rgba(255,99,43,0.16)' : 'rgba(165,121,227,0.16)');
    g.addColorStop(0.55, warmPulse ? 'rgba(165,121,227,0.06)' : 'rgba(255,99,43,0.06)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function renderTopOverlay(t, isCream) {
    if (!topCtx) return;
    topCtx.clearRect(0, 0, W, H);

    topCtx.save();
    if (!isCream) {
      topCtx.globalCompositeOperation = 'screen';
      const bx = 540 + Math.sin(t * 0.55) * 90;
      const by = 880 + Math.cos(t * 0.45) * 110;
      const bloom = topCtx.createRadialGradient(bx, by, 40, bx, by, 720);
      bloom.addColorStop(0, 'rgba(165, 121, 227, 0.095)');
      bloom.addColorStop(0.45, 'rgba(255, 99, 43, 0.05)');
      bloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
      topCtx.fillStyle = bloom;
      topCtx.fillRect(0, 0, W, H);
    } else {
      const vgrad = topCtx.createRadialGradient(540, 880, 340, 540, 880, 1140);
      vgrad.addColorStop(0, 'rgba(255, 248, 236, 0.04)');
      vgrad.addColorStop(0.72, 'rgba(0, 0, 0, 0)');
      vgrad.addColorStop(1, 'rgba(30, 22, 16, 0.08)');
      topCtx.fillStyle = vgrad;
      topCtx.fillRect(0, 0, W, H);
    }
    topCtx.restore();

    if (grainPattern) {
      const frameIdx = Math.round(t * 30);
      const gx = (frameIdx * 73) % GRAIN_SIZE;
      const gy = (frameIdx * 139) % GRAIN_SIZE;
      topCtx.save();
      topCtx.globalCompositeOperation = 'overlay';
      topCtx.globalAlpha = isCream ? 0.042 : 0.062;
      topCtx.translate(-gx, -gy);
      topCtx.fillStyle = grainPattern;
      topCtx.fillRect(gx, gy, W, H);
      topCtx.restore();
    }
  }

  return {
    renderAt(t, isCream) {
      ctx.clearRect(0, 0, W, H);
      drawAccentGlow(t, isCream);
      drawGrid(t, isCream ? 1.0 : 0.42, !isCream);
      renderTopOverlay(t, isCream);
    }
  };
}
