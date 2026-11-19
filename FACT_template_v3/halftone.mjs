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

  // Stylized halftone dual-user silhouette for Scene 6 (Shared Device)
  function drawHalftoneShared(t) {
    const prog = Math.max(0, Math.min(1, (t - 22.80) / 5.75));
    const breath = Math.sin((t - 22.80) * 1.4) * 0.008;
    const zoom = 0.72 + 0.30 * (1 - Math.pow(1 - Math.min(1, prog * 2.2), 3)) + breath;
    ctx.save();
    ctx.translate(540 + Math.sin(t * 0.8) * 6, 940 + Math.cos(t * 0.65) * 6);
    ctx.scale(zoom, zoom);

    const glow = ctx.createRadialGradient(0, -300, 140, 0, -300, 460);
    glow.addColorStop(0, 'rgba(255,255,255,0.36)');
    glow.addColorStop(0.5, 'rgba(165,121,227,0.18)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -300, 460, 0, Math.PI * 2);
    ctx.fill();

    const spacing = 16;
    for (let gx = -340; gx <= 340; gx += spacing) {
      for (let gy = -80; gy <= 380; gy += spacing) {
        const shoulderTop = -60 + 0.0014 * gx * gx;
        if (gy < shoulderTop) continue;
        const edgeX = 1 - Math.max(0, (Math.abs(gx) - 210) / 130);
        const edgeY = 1 - Math.max(0, (gy - 210) / 170);
        const density = Math.max(0, Math.min(1, edgeX * edgeY));
        if (density <= 0.05) continue;

        const inCollar = Math.abs(gx) < (110 - (gy + 60) * 0.45) && gy < 170;
        const inTie = Math.abs(gx) < 22 && gy >= -40 && gy < 230;
        let r = 2.6 * density;
        let col = 'rgba(235, 228, 245, 0.82)';
        if (inCollar && !inTie) {
          r = 4.8 * density;
          col = 'rgba(255, 255, 255, 0.95)';
        } else if (inTie) {
          r = 4.2 * density;
          col = 'rgba(255, 133, 81, 0.95)';
        }
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(gx, gy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(255,255,255,0.68)';
    ctx.shadowBlur = 44;
    ctx.beginPath();
    ctx.arc(0, -300, 228, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    const ghostU = Math.max(0, Math.min(1, (t - 24.8) / 0.8));
    if (ghostU > 0.01) {
      ctx.globalAlpha = 0.28 * ghostU;
      ctx.strokeStyle = '#a579e3';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.arc(230, -230, 118, 0, Math.PI * 2);
      ctx.stroke();
    }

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
      const isCream = t < 2.70 || (t >= 6.75 && t < 10.35) || (t >= 13.70 && t < 16.70);
      if (isCream) {
        drawGrid(t, 1.0, false);
      } else if (t >= 22.80 && t < 28.58) {
        drawGrid(t, 0.45, true);
        drawHalftoneShared(t);
      } else {
        drawGrid(t, 0.35, true);
      }
      renderTopOverlay(t, isCream);
    }
  };
}
