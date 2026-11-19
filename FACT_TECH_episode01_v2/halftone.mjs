export function create2DFX(canvas) {
  const ctx = canvas.getContext('2d');

  // Precompute halftone bust mask once (clean crisp geometric silhouette: circle shoulders + laptop/user contour)
  const W = 1080, H = 1920;

  function drawGrid(alpha, darkMode) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const step = 90;
    const stroke = darkMode ? 'rgba(255,255,255,0.06)' : 'rgba(90,78,68,0.12)';
    const dot = darkMode ? 'rgba(255,255,255,0.15)' : 'rgba(90,78,68,0.28)';

    // Radial mask via gradient
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    for (let x = 90; x <= 990; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 220);
      ctx.lineTo(x, 1660);
      ctx.stroke();
    }
    for (let y = 220; y <= 1660; y += step) {
      ctx.beginPath();
      ctx.moveTo(90, y);
      ctx.lineTo(990, y);
      ctx.stroke();
    }
    ctx.fillStyle = dot;
    for (let x = 90; x <= 990; x += step) {
      for (let y = 220; y <= 1660; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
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
    const zoom = 0.72 + 0.30 * (1 - Math.pow(1 - Math.min(1, prog * 2.2), 3));
    ctx.save();
    ctx.translate(540, 940);
    ctx.scale(zoom, zoom);

    // Soft radial white bloom behind circle head
    const glow = ctx.createRadialGradient(0, -300, 140, 0, -300, 440);
    glow.addColorStop(0, 'rgba(255,255,255,0.34)');
    glow.addColorStop(0.5, 'rgba(165,121,227,0.16)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -300, 440, 0, Math.PI * 2);
    ctx.fill();

    // Halftone dot torso (two stylized shoulders side-by-side / shared device collar)
    const spacing = 16;
    for (let gx = -340; gx <= 340; gx += spacing) {
      for (let gy = -80; gy <= 380; gy += spacing) {
        // Bust shape: broad curved shoulders tapering down
        const shoulderTop = -60 + 0.0014 * gx * gx;
        if (gy < shoulderTop) continue;
        // Fade at sides & bottom
        const edgeX = 1 - Math.max(0, (Math.abs(gx) - 210) / 130);
        const edgeY = 1 - Math.max(0, (gy - 210) / 170);
        const density = Math.max(0, Math.min(1, edgeX * edgeY));
        if (density <= 0.05) continue;

        // Collar V-neck highlight + tie/lapel accent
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

    // Glowing White Circle Head
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(255,255,255,0.65)';
    ctx.shadowBlur = 42;
    ctx.beginPath();
    ctx.arc(0, -300, 228, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Second subtle purple-outline ghost user behind right shoulder (representing "perangkat bersama")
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

  return {
    renderAt(t) {
      ctx.clearRect(0, 0, W, H);
      // Cream scenes: Scene 1 (0..2.70), Scene 3A (6.75..10.35), Scene 4 (13.70..16.70)
      const isCream = t < 2.70 || (t >= 6.75 && t < 10.35) || (t >= 13.70 && t < 16.70);
      if (isCream) {
        drawGrid(1.0, false);
      } else if (t >= 22.80 && t < 28.58) {
        drawGrid(0.45, true);
        drawHalftoneShared(t);
      } else {
        drawGrid(0.35, true);
      }
    }
  };
}
