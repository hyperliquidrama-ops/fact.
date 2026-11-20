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

  // Pre-bake deterministic 256x256 film grain tile once
  const GRAIN_SIZE = 256;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = GRAIN_SIZE;
  grainCanvas.height = GRAIN_SIZE;
  const gctx = grainCanvas.getContext('2d');
  const img = gctx.createImageData(GRAIN_SIZE, GRAIN_SIZE);
  const rand = mulberry32(20261118);
  for (let i = 0; i < img.data.length; i += 4) {
    // Soft monochrome grain centered around neutral gray
    const v = Math.round(128 + (rand() - 0.5) * 96);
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
    // Continuous subtle grid parallax drift
    const ox = Math.sin(t * 0.42) * 10;
    const oy = Math.cos(t * 0.35) * 10;
    const stroke = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(90,78,68,0.12)';
    const dot = darkMode ? 'rgba(255,255,255,0.16)' : 'rgba(90,78,68,0.28)';

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    for (let x = 90; x <= 990; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + ox, 180);
      ctx.lineTo(x + ox, 1700);
      ctx.stroke();
    }
    for (let y = 220; y <= 1660; y += step) {
      ctx.beginPath();
      ctx.moveTo(60, y + oy);
      ctx.lineTo(1020, y + oy);
      ctx.stroke();
    }
    ctx.fillStyle = dot;
    for (let x = 90; x <= 990; x += step) {
      for (let y = 220; y <= 1660; y += step) {
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Soft radial vignette mask erasing edges into background
    ctx.globalCompositeOperation = 'destination-in';
    const grad = ctx.createRadialGradient(540, 880, 120, 540, 880, 740);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.65, 'rgba(0,0,0,0.65)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function renderTopOverlay(t, isCream) {
    if (!topCtx) return;
    topCtx.clearRect(0, 0, W, H);

    // 1. Unified optical bloom / atmospheric halation
    topCtx.save();
    if (!isCream) {
      topCtx.globalCompositeOperation = 'screen';
      const bx = 540 + Math.sin(t * 0.55) * 90;
      const by = 880 + Math.cos(t * 0.45) * 110;
      const bloom = topCtx.createRadialGradient(bx, by, 40, bx, by, 720);
      bloom.addColorStop(0, 'rgba(165, 121, 227, 0.10)');
      bloom.addColorStop(0.45, 'rgba(255, 99, 43, 0.055)');
      bloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
      topCtx.fillStyle = bloom;
      topCtx.fillRect(0, 0, W, H);
    } else {
      // Soft warm optical vignette + light lift uniting 3D & cream paper
      const vgrad = topCtx.createRadialGradient(540, 880, 320, 540, 880, 1120);
      vgrad.addColorStop(0, 'rgba(255, 248, 236, 0.04)');
      vgrad.addColorStop(0.72, 'rgba(0, 0, 0, 0)');
      vgrad.addColorStop(1, 'rgba(30, 22, 16, 0.085)');
      topCtx.fillStyle = vgrad;
      topCtx.fillRect(0, 0, W, H);
    }
    topCtx.restore();

    // 2. Deterministic frame-locked fine film grain
    if (grainPattern) {
      const frameIdx = Math.round(t * 30);
      const gx = (frameIdx * 73) % GRAIN_SIZE;
      const gy = (frameIdx * 139) % GRAIN_SIZE;
      topCtx.save();
      topCtx.globalCompositeOperation = 'overlay';
      topCtx.globalAlpha = isCream ? 0.045 : 0.065;
      topCtx.translate(-gx, -gy);
      topCtx.fillStyle = grainPattern;
      topCtx.fillRect(gx, gy, W, H);
      topCtx.restore();
    }
  }

  return {
    renderAt(t) {
      ctx.clearRect(0, 0, W, H);
      // 005 cream windows: hook 0-3.00, cause-A 8.00-11.50, cause-C 17.00-20.50.
      const isCream = t < 3.00 || (t >= 8.00 && t < 11.50) || (t >= 17.00 && t < 20.50);
      if (isCream) {
        drawGrid(t, 1.0, false);
      } else {
        drawGrid(t, 0.35, true);
      }
      renderTopOverlay(t, isCream);
    }
  };
}
