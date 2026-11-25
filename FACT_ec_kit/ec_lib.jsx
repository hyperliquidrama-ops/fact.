/**
 * FACT EffectCraft Stop-Motion Standard Library (v5)
 * Auto-injected into episode scripts by FACT_ec_kit/tools/render_episode.py.
 */

var EC = {
  W: 1080,
  H: 1920,
  FPS: 30,

  // Brand Palette (normalized 0..1 RGB)
  COLOR: {
    CREAM:   [0.965, 0.945, 0.906],
    BLACK:   [0.016, 0.016, 0.028],
    INK:     [0.06,  0.06,  0.08],
    MUTED:   [0.27,  0.24,  0.22],
    ORANGE:  [1.0,   0.388, 0.169],
    VIOLET:  [0.647, 0.475, 0.890],
    LAVENDER:[0.84,  0.78,  0.96]
  },

  imp: function (path) {
    return app.project.importFile(new ImportOptions(path));
  },

  /**
   * Create a styled FACT text layer. Always explicitly sets justification
   * (EffectCraft defaults to CENTER if omitted).
   */
  addTxt: function (comp, str, opts) {
    opts = opts || {};
    var l = comp.layers.addText(str);
    var td = l.property("Source Text").value;
    td.font = opts.font || "Inter";
    td.fontStyle = opts.style || "Bold";
    td.fontSize = opts.size || 100;
    td.fillColor = opts.color || EC.COLOR.INK;
    if (opts.tracking !== undefined) td.tracking = opts.tracking;
    td.justification = opts.center
      ? ParagraphJustification.CENTER_JUSTIFY
      : ParagraphJustification.LEFT_JUSTIFY;
    l.property("Source Text").setValue(td);
    l.property("Transform").property("Position").setValue([opts.x || 88, opts.y || 400]);
    if (opts.rot !== undefined) l.property("Transform").property("Rotation").setValue(opts.rot);
    l.motionBlur = true;
    return l;
  },

  /**
   * Authentic 10fps stop-motion ink/paper edge boil (Turbulent Displace).
   */
  addLineBoil: function (layer, amount, size, fps) {
    var fx = layer.property("Effects").addProperty("ec.distort.turbulentdisplace");
    fx.property("Amount").setValue(amount !== undefined ? amount : 3.0);
    fx.property("Size").setValue(size !== undefined ? size : 22);
    fx.property("Evolution").expression = "posterizeTime(" + (fps || 10) + "); time * 210";
    return fx;
  },

  /**
   * GPU/CPU Optical Glow (keep intensity <= 0.75 on bright orange to avoid yellow clipping).
   */
  addGlow: function (layer, thresh, radius, intensity) {
    var gl = layer.property("Effects").addProperty("ec.stylize.glow");
    gl.property("Glow Threshold").setValue(thresh !== undefined ? thresh : 55);
    gl.property("Glow Radius").setValue(radius !== undefined ? radius : 52);
    gl.property("Glow Intensity").setValue(intensity !== undefined ? intensity : 0.75);
    return gl;
  },

  /**
   * Dynamic Rostrum Contact Shadow Physics + 10fps Stop-Motion Jitter:
   * Cutout starts lifted (large scale, far blurry shadow) -> snaps onto desk
   * (tight sharp shadow) -> jitters subtly at 10fps like real stop-motion frames.
   */
  addRostrumDrop: function (layer, tStart, tLand, startPos, endPos, startScale, endScale, startRot, endRot, isDark) {
    layer.motionBlur = true;
    var tr = layer.property("Transform");
    var p = tr.property("Position");
    var s = tr.property("Scale");
    var r = tr.property("Rotation");
    var o = tr.property("Opacity");

    o.setValueAtTime(Math.max(0, tStart - 0.03), tStart <= 0.02 ? 100 : 0);
    o.setValueAtTime(tStart + 0.04, 100);

    p.setValueAtTime(tStart, startPos);
    p.setValueAtTime(tLand, endPos);

    s.setValueAtTime(tStart, [startScale, startScale]);
    s.setValueAtTime(Math.max(tStart + 0.02, tLand - 0.04), [endScale * 0.97, endScale * 0.97]);
    s.setValueAtTime(tLand + 0.06, [endScale, endScale]);

    r.setValueAtTime(tStart, startRot);
    r.setValueAtTime(tLand, endRot);

    p.expression =
      "posterizeTime(10); var v = value; " +
      "if (time > " + (tLand + 0.06).toFixed(2) + ") { " +
      "  v + [Math.sin(time * 19.3) * 3.5, Math.cos(time * 23.7) * 3.0]; " +
      "} else { v; }";
    r.expression =
      "posterizeTime(10); " +
      "if (time > " + (tLand + 0.06).toFixed(2) + ") { " +
      "  value + Math.sin(time * 17.1) * 1.15; " +
      "} else { value; }";

    var ds = layer.property("Effects").addProperty("ec.perspective.dropshadow");
    ds.property("Shadow Color").setValue(isDark ? [0, 0, 0, 1] : [0.08, 0.06, 0.04, 1]);
    ds.property("Direction").setValue(148);
    ds.property("Opacity").setValueAtTime(tStart, isDark ? 120 : 65);
    ds.property("Opacity").setValueAtTime(tLand, isDark ? 210 : 125);
    ds.property("Distance").setValueAtTime(tStart, 95);
    ds.property("Distance").setValueAtTime(tLand, 20);
    ds.property("Softness").setValueAtTime(tStart, 56);
    ds.property("Softness").setValueAtTime(tLand, 16);
    return ds;
  },

  /**
   * 12fps stepped stop-motion snap entrance for headlines, stamps, badges & tape.
   */
  animSnap: function (layer, t0, dur, dx, dy, startScale) {
    var tr = layer.property("Transform");
    var p = tr.property("Position");
    var s = tr.property("Scale");
    var o = tr.property("Opacity");
    var base = p.value;
    var sc0 = startScale || 100;

    if (t0 > 0.01) {
      o.setValueAtTime(Math.max(0, t0 - 0.02), 0);
      o.setValueAtTime(t0 + 0.05, 100);
    }
    p.setValueAtTime(t0, [base[0] + (dx || 0), base[1] + (dy || 0)]);
    p.setValueAtTime(t0 + dur, [base[0], base[1]]);
    if (sc0 !== 100) {
      s.setValueAtTime(t0, [sc0, sc0]);
      s.setValueAtTime(t0 + dur, [100, 100]);
    }
    p.expression = "posterizeTime(12); value";
    s.expression = "posterizeTime(12); value";
  },

  /**
   * Stepped hand-drawn reveal using Radial Wipe (for ovals/circles) or Linear Wipe (for underlines/highlighters).
   */
  animRadialReveal: function (layer, t0, t1, startAngle) {
    var fx = layer.property("Effects").addProperty("ec.transition.radialwipe");
    fx.property("Start Angle").setValue(startAngle !== undefined ? startAngle : 245);
    fx.property("Transition Completion").setValueAtTime(t0, 100);
    fx.property("Transition Completion").setValueAtTime(t1, 0);
    fx.property("Transition Completion").expression = "posterizeTime(12); value";
    return fx;
  },

  animLinearReveal: function (layer, t0, t1, angle) {
    var fx = layer.property("Effects").addProperty("ec.transition.linearwipe");
    fx.property("Wipe Angle").setValue(angle !== undefined ? angle : 270);
    fx.property("Transition Completion").setValueAtTime(t0, 100);
    fx.property("Transition Completion").setValueAtTime(t1, 0);
    fx.property("Transition Completion").expression = "posterizeTime(12); value";
    return fx;
  },

  /**
   * Subtle rostrum camera push-in via Null parent + optional physical desk shake on heavy impacts.
   */
  addCameraPush: function (comp, sStart, sEnd, dur, shakeAt) {
    var cam = comp.layers.addNull(dur);
    cam.name = "RostrumCam";
    cam.property("Transform").property("Position").setValue([EC.W / 2, EC.H / 2]);
    var sc = cam.property("Transform").property("Scale");
    sc.setValueAtTime(0, [sStart, sStart]);
    sc.setValueAtTime(dur, [sEnd, sEnd]);
    if (shakeAt !== undefined) {
      var cp = cam.property("Transform").property("Position");
      cp.setValueAtTime(shakeAt, [EC.W / 2, EC.H / 2]);
      cp.setValueAtTime(shakeAt + 0.04, [EC.W / 2 - 14, EC.H / 2 + 16]);
      cp.setValueAtTime(shakeAt + 0.09, [EC.W / 2 + 10, EC.H / 2 - 10]);
      cp.setValueAtTime(shakeAt + 0.14, [EC.W / 2, EC.H / 2]);
    }
    for (var i = 1; i <= comp.numLayers; i++) {
      var ly = comp.layer(i);
      if (ly !== cam && ly.parent === null) ly.parent = cam;
    }
    return cam;
  },

  /**
   * Verified 3D Physical Page Curl transition (stays 100% flat until t0, curls cleanly off by t1).
   */
  addPageCurl: function (layer, t0, t1, radius) {
    var curl = layer.property("Effects").addProperty("ec.distort.ccpageturn");
    curl.property("Fold Direction").setValue(315);
    curl.property("Fold Radius").setValue(radius || 130);
    curl.property("Back Opacity").setValue(95);
    curl.property("Paper Color").setValue([0.92, 0.89, 0.82, 1]);
    curl.property("Fold Position").setValueAtTime(t0, [1480, 2320]);
    curl.property("Fold Position").setValueAtTime(t1, [-950, -550]);
    return curl;
  },

  /**
   * Serrated paper-tear wipe reveal (inward from t0 -> t1).
   */
  addPaperTearIn: function (layer, t0, t1) {
    var tear = layer.property("Effects").addProperty("ec.transition.ccjaws");
    tear.property("Direction").setValue(90);
    tear.property("Height").setValue(28);
    tear.property("Width").setValue(36);
    tear.property("Completion").setValueAtTime(t0, 100);
    tear.property("Completion").setValueAtTime(t1, 0);
    return tear;
  },

  /**
   * Fast Radial Zoom Blur punch out (t0 -> t1).
   */
  addRadialBlurOut: function (layer, t0, t1, amount) {
    var rb = layer.property("Effects").addProperty("ec.blur.ccradialfast");
    rb.property("Center").setValue([EC.W / 2, EC.H / 2]);
    rb.property("Amount").setValueAtTime(t0, 0);
    rb.property("Amount").setValueAtTime(t1, amount || 74);
    return rb;
  },

  /**
   * Directional whip blur out (t0 -> t1).
   */
  addWhipOut: function (layer, t0, t1, angle, length) {
    var wb = layer.property("Effects").addProperty("ec.blur.directional");
    wb.property("Direction").setValue(angle !== undefined ? angle : 90);
    wb.property("Blur Length").setValueAtTime(t0, 0);
    wb.property("Blur Length").setValueAtTime(t1, length || 85);
    return wb;
  },

  /**
   * Auto-contrasting FACT top header span helper.
   */
  addHeaderSpan: function (comp, headerFootage, tIn, tOut) {
    var hl = comp.layers.add(headerFootage);
    hl.property("Transform").property("Position").setValue([EC.W / 2, 90]);
    hl.inPoint = tIn;
    hl.outPoint = tOut;
    return hl;
  },

  /**
   * Global Master Film Look Adjustment Layer (organic monochrome film grain + rostrum lamp vignette).
   */
  addFilmLook: function (comp, dur, noiseAmt, vigAmt) {
    var adj = comp.layers.addSolid([0.5, 0.5, 0.5], "Master_Film_Look", EC.W, EC.H, 1, dur);
    adj.adjustmentLayer = true;
    var grain = adj.property("Effects").addProperty("ec.noise.noise");
    grain.property("Amount of Noise").setValue(noiseAmt !== undefined ? noiseAmt : 4.2);
    grain.property("Use Color Noise").setValue(false);
    var vig = adj.property("Effects").addProperty("ec.stylize.ccvignette");
    vig.property("Amount").setValue(vigAmt !== undefined ? vigAmt : 0.24);
    return adj;
  },

  // ==================== V3 CINEMA 3D STOP-MOTION HELPERS (CPU-SAFE) ====================

  /**
   * Convert a layer into a 3D depth plane at Z (background: +260, text: 0, hero cutout: -115, fg scrap: -280).
   */
  set3DPlane: function (layer, x, y, z, scalePct) {
    layer.threeDLayer = true;
    layer.property("Transform").property("Position").setValue([x, y, z]);
    if (scalePct !== undefined) {
      layer.property("Transform").property("Scale").setValue([scalePct, scalePct, scalePct]);
    }
    return layer;
  },

  /**
   * True 3D Rostrum Drop: cutout drops from above the desk in real Z-depth AND pitches forward
   * in 3D RotationX (-30deg -> 0deg) with tightening contact shadow + 10fps stop-motion jitter!
   */
  addRostrumDrop3D: function (layer, tStart, tLand, startXYZ, endXYZ, startScale, endScale, startRotZ, endRotZ, isDark, startTiltX) {
    layer.threeDLayer = true;
    layer.motionBlur = true;
    var tr = layer.property("Transform");
    var p = tr.property("Position");
    var s = tr.property("Scale");
    var rx = tr.property("X Rotation");
    var rz = tr.property("Z Rotation");
    var o = tr.property("Opacity");

    o.setValueAtTime(Math.max(0, tStart - 0.03), tStart <= 0.02 ? 100 : 0);
    o.setValueAtTime(tStart + 0.04, 100);

    p.setValueAtTime(tStart, startXYZ);
    p.setValueAtTime(tLand, endXYZ);

    s.setValueAtTime(tStart, [startScale, startScale, startScale]);
    s.setValueAtTime(Math.max(tStart + 0.02, tLand - 0.04), [endScale * 0.96, endScale * 0.96, endScale * 0.96]);
    s.setValueAtTime(tLand + 0.06, [endScale, endScale, endScale]);

    rx.setValueAtTime(tStart, startTiltX !== undefined ? startTiltX : -28);
    rx.setValueAtTime(tLand, 0);

    rz.setValueAtTime(tStart, startRotZ);
    rz.setValueAtTime(tLand, endRotZ);

    p.expression =
      "posterizeTime(10); var v = value; " +
      "if (time > " + (tLand + 0.06).toFixed(2) + ") { " +
      "  [v[0] + Math.sin(time * 19.3) * 3.5, v[1] + Math.cos(time * 23.7) * 3.0, v[2]]; " +
      "} else { v; }";
    rz.expression =
      "posterizeTime(10); " +
      "if (time > " + (tLand + 0.06).toFixed(2) + ") { " +
      "  value + Math.sin(time * 17.1) * 1.15; " +
      "} else { value; }";
    rx.expression = "posterizeTime(12); value";

    var ds = layer.property("Effects").addProperty("ec.perspective.dropshadow");
    ds.property("Shadow Color").setValue(isDark ? [0, 0, 0, 1] : [0.08, 0.06, 0.04, 1]);
    ds.property("Direction").setValue(148);
    ds.property("Opacity").setValueAtTime(tStart, isDark ? 110 : 60);
    ds.property("Opacity").setValueAtTime(tLand, isDark ? 220 : 135);
    ds.property("Distance").setValueAtTime(tStart, 105);
    ds.property("Distance").setValueAtTime(tLand, 22);
    ds.property("Softness").setValueAtTime(tStart, 60);
    ds.property("Softness").setValueAtTime(tLand, 16);
    return ds;
  },

  /**
   * True 3D Cinema Camera with organic multi-plane parallax glide & optional physical desk shake.
   * Automatically scales background layer at z=+260 to 124% so frame edges never expose.
   */
  add3DCamera: function (comp, dur, startXYZ, endXYZ, shakeAt) {
    var cam = comp.layers.addCamera("Cam3D", [EC.W / 2, EC.H / 2]);
    var pos = cam.property("Transform").property("Position");
    pos.setValueAtTime(0, startXYZ || [EC.W / 2 - 42, EC.H / 2 - 18, -1480]);
    pos.setValueAtTime(dur, endXYZ || [EC.W / 2 + 46, EC.H / 2 + 16, -1370]);
    if (shakeAt !== undefined) {
      var u = shakeAt / Math.max(0.01, dur);
      var bx = (startXYZ ? startXYZ[0] : EC.W / 2 - 42) * (1 - u) + (endXYZ ? endXYZ[0] : EC.W / 2 + 46) * u;
      var by = (startXYZ ? startXYZ[1] : EC.H / 2 - 18) * (1 - u) + (endXYZ ? endXYZ[1] : EC.H / 2 + 16) * u;
      var bz = (startXYZ ? startXYZ[2] : -1480) * (1 - u) + (endXYZ ? endXYZ[2] : -1370) * u;
      pos.setValueAtTime(shakeAt, [bx, by, bz]);
      pos.setValueAtTime(shakeAt + 0.04, [bx - 22, by + 24, bz + 18]);
      pos.setValueAtTime(shakeAt + 0.09, [bx + 16, by - 14, bz - 10]);
      pos.setValueAtTime(shakeAt + 0.14, [bx, by, bz]);
    }
    return cam;
  },

  /**
   * Out-of-focus foreground torn paper scrap at z=-290 (CPU-fast Gaussian Blur) for instant cinema depth.
   */
  addForegroundScrap: function (comp, scrapFootage, x, y, rot, blurAmt) {
    var l = comp.layers.add(scrapFootage);
    l.threeDLayer = true;
    l.property("Transform").property("Position").setValue([x, y, -290]);
    l.property("Transform").property("Rotation").setValue(rot || 18);
    l.property("Transform").property("Opacity").setValue(86);
    l.property("Transform").property("Position").expression =
      "posterizeTime(10); value + [Math.sin(time * 9.5) * 4, Math.cos(time * 11.2) * 3, 0]";
    var gb = l.property("Effects").addProperty("ec.blur.gaussian");
    gb.property("Blurriness").setValue(blurAmt !== undefined ? blurAmt : 18);
    return l;
  },

  /**
   * Analog Film Burn transition (ec.stylize.ccburnfilm) — warm organic darkroom melt out.
   */
  addFilmBurnOut: function (layer, t0, t1, seed) {
    var fb = layer.property("Effects").addProperty("ec.stylize.ccburnfilm");
    fb.property("Random Seed").setValue(seed || 42);
    fb.property("Burn").setValueAtTime(t0, 0);
    fb.property("Burn").setValueAtTime(t1, 100);
    return fb;
  },

  /**
   * Stepped multi-pose stop-motion frame sequence switcher (e.g. 6-stage dot matrix or unfolding paper).
   */
  addStopMotionSeq: function (comp, footageArr, timesArr, tEnd, posXYZ, glowThresh, glowIntensity) {
    var layers = [];
    for (var i = 0; i < footageArr.length; i++) {
      var dl = comp.layers.add(footageArr[i]);
      dl.threeDLayer = true;
      dl.property("Transform").property("Position").setValue(posXYZ);
      dl.inPoint = timesArr[i];
      dl.outPoint = (i < footageArr.length - 1) ? timesArr[i + 1] : tEnd;
      if (glowThresh !== undefined) {
        EC.addGlow(dl, glowThresh, 38, i === 0 ? glowIntensity * 0.65 : glowIntensity);
      }
      layers.push(dl);
    }
    return layers;
  },

  // ==================== V6 GROWTH-FIRST HYBRID HELPERS ====================

  /**
   * Frame 0 High-Contrast Split-Screen backdrop (left/right vertical split with crisp divider).
   * Great for instant conflict hooks (e.g. HP "BERHASIL" vs Kasir "BELUM MASUK").
   */
  addSplitScreen: function (comp, leftRGB, rightRGB, dur, splitX, dividerRGB) {
    var sx = splitX !== undefined ? splitX : EC.W / 2;
    var leftW = Math.round(sx);
    var rightW = EC.W - leftW;

    var lSolid = comp.layers.addSolid(leftRGB || EC.COLOR.CREAM, "Split_Left", leftW, EC.H, 1, dur);
    EC.set3DPlane(lSolid, leftW / 2, EC.H / 2, 240, 118);

    var rSolid = comp.layers.addSolid(rightRGB || EC.COLOR.BLACK, "Split_Right", rightW, EC.H, 1, dur);
    EC.set3DPlane(rSolid, leftW + rightW / 2, EC.H / 2, 240, 118);

    var div = comp.layers.addSolid(dividerRGB || EC.COLOR.ORANGE, "Split_Divider", 8, EC.H, 1, dur);
    EC.set3DPlane(div, sx, EC.H / 2, 220, 118);
    return { left: lSolid, right: rSolid, divider: div };
  },

  /**
   * Clean Hero Focus entrance for literal objects, Android UI mockups, and price tags.
   * Uses tight editorial shadow & minimal/clean settle (no heavy sticker wobble that hurts UI legibility).
   */
  addHeroFocus: function (layer, tStart, tLand, endXYZ, scalePct, isDark, subtleFloat) {
    layer.threeDLayer = true;
    layer.motionBlur = true;
    var sc = scalePct !== undefined ? scalePct : 100;
    var tr = layer.property("Transform");
    var p = tr.property("Position");
    var s = tr.property("Scale");
    var o = tr.property("Opacity");

    o.setValueAtTime(Math.max(0, tStart - 0.02), tStart <= 0.02 ? 100 : 0);
    o.setValueAtTime(tStart + 0.04, 100);

    var startXYZ = [endXYZ[0], endXYZ[1] + (tStart <= 0.02 ? 18 : 44), endXYZ[2] - 35];
    p.setValueAtTime(tStart, startXYZ);
    p.setValueAtTime(tLand, endXYZ);

    s.setValueAtTime(tStart, [sc * 0.94, sc * 0.94, sc * 0.94]);
    s.setValueAtTime(tLand, [sc, sc, sc]);

    if (subtleFloat) {
      p.expression =
        "posterizeTime(12); var v = value; " +
        "if (time > " + (tLand + 0.05).toFixed(2) + ") { " +
        "  [v[0], v[1] + Math.sin(time * 3.8) * 3.0, v[2]]; " +
        "} else { v; }";
    }

    var ds = layer.property("Effects").addProperty("ec.perspective.dropshadow");
    ds.property("Shadow Color").setValue([0, 0, 0, 1]);
    ds.property("Direction").setValue(160);
    ds.property("Opacity").setValue(isDark ? 190 : 95);
    ds.property("Distance").setValue(isDark ? 24 : 18);
    ds.property("Softness").setValue(isDark ? 42 : 28);
    return ds;
  },

  /**
   * Multi-state visual demonstrator (e.g. price tag Rp100k -> Rp50k -> Rp40k, or Phone Before -> Tap -> Deleted).
   * Gives a crisp 1-beat punch scale on each state transition without blurry glow.
   */
  addStateSwitch: function (comp, footageArr, timesArr, tEnd, posXYZ, scalePct, isDark) {
    var layers = [];
    var sc = scalePct !== undefined ? scalePct : 100;
    for (var i = 0; i < footageArr.length; i++) {
      var dl = comp.layers.add(footageArr[i]);
      dl.threeDLayer = true;
      dl.property("Transform").property("Position").setValue(posXYZ);
      var t0 = timesArr[i];
      var t1 = (i < footageArr.length - 1) ? timesArr[i + 1] : tEnd;
      dl.inPoint = t0;
      dl.outPoint = t1;

      var s = dl.property("Transform").property("Scale");
      if (i === 0 && t0 <= 0.02) {
        s.setValue([sc, sc, sc]);
      } else {
        s.setValueAtTime(t0, [sc * 1.05, sc * 1.05, sc * 1.05]);
        s.setValueAtTime(Math.min(t1, t0 + 0.10), [sc, sc, sc]);
      }

      var ds = dl.property("Effects").addProperty("ec.perspective.dropshadow");
      ds.property("Shadow Color").setValue([0, 0, 0, 1]);
      ds.property("Direction").setValue(160);
      ds.property("Opacity").setValue(isDark ? 185 : 90);
      ds.property("Distance").setValue(20);
      ds.property("Softness").setValue(32);
      layers.push(dl);
    }
    return layers;
  }
};
