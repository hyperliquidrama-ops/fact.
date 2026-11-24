/**
 * FACT_AI_015 — Foto Lu Bisa Jadi Video Pemerasan AI (Polda Metro Jaya)
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/):
 *   - phone-photo-gallery-sticker.png  (S1, S3)
 *   - ai-video-frame-sticker.png       (S1, S3, S4)
 *   - threat-chat-bubble-sticker.png   (S4, S10)
 *   - heart-coins-sticker.png          (S5, S6)
 *   - headset-ticket-sticker.png       (S7, S8)
 *   - report-folder-sticker.png        (S2, S9, S11)
 *
 * Locked duration: 30.50s @ 30fps, 1080x1920, 11 scenes + Main (12 comps),
 * 10 distinct physical transitions, alternating Cream / Dark backgrounds.
 * On-screen figures: 9 ORANG, 3 TERSANGKA, Rp136 JT, Rp304 JT, 7 KASUS, Rp1,2 M+.
 * Pure-CPU safe (Gaussian DOF only; zero slow lens blur).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 30.5;

// PATCHABLE_TRIP_LOSS_TEXT — ganti ke "Rp344 JT" bila user konfirmasi VO menyebut 344
var TRIP_LOSS_TXT = "Rp304 JT";

// Tactile paper stocks & mixed master audio
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props
var pGallery    = EC.imp(EC_A + "/props/phone-photo-gallery-sticker.png");
var pAiFrame    = EC.imp(EC_A + "/props/ai-video-frame-sticker.png");
var pBubble     = EC.imp(EC_A + "/props/threat-chat-bubble-sticker.png");
var pHeart      = EC.imp(EC_A + "/props/heart-coins-sticker.png");
var pHeadset    = EC.imp(EC_A + "/props/headset-ticket-sticker.png");
var pFolder     = EC.imp(EC_A + "/props/report-folder-sticker.png");

// Tactile graphic kit
var gOvalOrange = EC.imp(EC_A + "/fx-oval-orange.png");
var gOvalBlack  = EC.imp(EC_A + "/fx-oval-black.png");
var gTape       = EC.imp(EC_A + "/fx-tape.png");
var gUnderline  = EC.imp(EC_A + "/fx-underline.png");
var gHighlight  = EC.imp(EC_A + "/fx-highlighter.png");
var gArrows     = EC.imp(EC_A + "/fx-compare-arrows.png");
var gScrapCream = EC.imp(EC_A + "/fx-scrap-cream.png");
var gScrapOrg   = EC.imp(EC_A + "/fx-scrap-orange.png");
var gHeadDark   = EC.imp(EC_A + "/fx-header-dark-ink.png");
var gHeadLight  = EC.imp(EC_A + "/fx-header-light-ink.png");

var C_MUTED_LIGHT = [0.78, 0.75, 0.71];
var C_CARD_DARK   = [0.06, 0.06, 0.085];

function make3DBG(comp, footage) {
  var bg = comp.layers.add(footage);
  EC.set3DPlane(bg, EC.W / 2, EC.H / 2, 260, 130);
  return bg;
}

function make3DTxt(comp, str, opts, z) {
  var l = EC.addTxt(comp, str, opts);
  l.threeDLayer = true;
  l.property("Transform").property("Position").setValue([opts.x, opts.y, z || 0]);
  return l;
}

function addTapePin(comp, x, y, z, scalePct, rotZ, tSnap) {
  var tp = comp.layers.add(gTape);
  EC.set3DPlane(tp, x, y, z, scalePct);
  tp.property("Transform").property("Z Rotation").setValue(rotZ);
  EC.animSnap(tp, tSnap, 0.14, 14, -20, 122);
  return tp;
}

function addLabelPill(comp, name, colorRGB, x, y, w, h, z, tSnap, dx, dur) {
  var pill = comp.layers.addSolid(colorRGB, name, w, h, 1, dur);
  EC.set3DPlane(pill, x, y, z, 100);
  animSnap3D(pill, tSnap, 0.16, dx || -45, 0, 100);
  return pill;
}

function animSnap3D(layer, t0, dur, dx, dy, startScale) {
  var tr = layer.property("Transform");
  var p = tr.property("Position");
  var s = tr.property("Scale");
  var o = tr.property("Opacity");
  var base = p.value;
  var bz = base.length >= 3 ? base[2] : 0;
  var sc0 = startScale || 100;
  if (t0 > 0.01) {
    o.setValueAtTime(Math.max(0, t0 - 0.02), 0);
    o.setValueAtTime(t0 + 0.05, 100);
  }
  p.setValueAtTime(t0, [base[0] + (dx || 0), base[1] + (dy || 0), bz]);
  p.setValueAtTime(t0 + dur, [base[0], base[1], bz]);
  if (sc0 !== 100) {
    s.setValueAtTime(t0, [sc0, sc0, sc0]);
    s.setValueAtTime(t0 + dur, [100, 100, 100]);
  }
  p.expression = "posterizeTime(12); value";
  s.expression = "posterizeTime(12); value";
}

// =========================================================================
// SCENE 1 (0.00 - 3.54s | active 0.00 - 3.24s): Hook — "JADI VIDEO PEMERASAN AI?"
// Whisper: Foto 0.00, medsos 0.30-0.94, video 1.98, pemerasan AI 2.30-3.10
// =========================================================================
var s1 = app.project.items.addComp("S1_Hook", EC.W, EC.H, 1, 3.58, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

// Frame 0 (t=0.05s) ALREADY shows bold hero headline + photo gallery phone!
var s1Kick = make3DTxt(s1, "FOTO LU DI MEDSOS BISA", {
  x: 86, y: 248, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1Kick, 0.00, 0.14, -20, 0, 100);

var s1H1 = make3DTxt(s1, "JADI VIDEO", {
  x: 84, y: 404, size: 124, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -0.8
}, 0);
EC.animSnap(s1H1, 0.00, 0.18, 0, -10, 112);
EC.addLineBoil(s1H1, 2.4, 24, 10);

var s1H2 = make3DTxt(s1, "PEMERASAN AI?", {
  x: 112, y: 556, size: 96, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.2
}, -12);
animSnap3D(s1H2, 0.00, 0.20, 0, 14, 116);
EC.addLineBoil(s1H2, 3.0, 22, 10);

// Hand-drawn orange oval circles "PEMERASAN AI?" cleanly with breathing room on both sides
var s1Oval = s1.layers.add(gOvalOrange);
EC.set3DPlane(s1Oval, 496, 520, -22);
s1Oval.property("Transform").property("Scale").setValue([154, 72, 100]);
EC.animRadialReveal(s1Oval, 2.30, 2.64, 245);
EC.addLineBoil(s1Oval, 3.6, 20, 10);

// Editorial dark tag pill snaps on "video" (1.98s) linking the two phones visually
var s1Pill = addLabelPill(s1, "HookTagPill", C_CARD_DARK, 310, 720, 446, 84, -135, 1.98, -56, 3.58);
s1Pill.property("Transform").property("Z Rotation").setValue(-1.5);
var s1Tag = make3DTxt(s1, "FOTO → VIDEO AI", {
  x: 310, y: 737, size: 46, style: "Bold", tracking: -15, color: EC.COLOR.CREAM, rot: -1.5, center: true
}, -142);
animSnap3D(s1Tag, 1.98, 0.16, 0, 0, 118);
EC.addLineBoil(s1Tag, 2.4, 22, 10);

// Prop 1: Phone photo gallery visible from Frame 0 (lands 0.28s)
var s1Gal = s1.layers.add(pGallery);
EC.addRostrumDrop3D(s1Gal, 0.00, 0.28, [200, 1400, -260], [282, 1345, -90], 70, 56, -12, -4.5, false, -24);
addTapePin(s1, 282, 1015, -108, 76, -8, 0.30);

// Prop 2: AI video frame slaps in 3D right beside gallery on "video" (1.98s)
var s1Ai = s1.layers.add(pAiFrame);
EC.addRostrumDrop3D(s1Ai, 1.98, 2.28, [960, 1410, -340], [772, 1335, -128], 78, 60, 16, 3.5, false, -28);
addTapePin(s1, 792, 998, -142, 74, 14, 2.30);

EC.addForegroundScrap(s1, gScrapOrg, 985, 1775, -22, 18);
EC.addForegroundScrap(s1, gScrapCream, 78, 1805, 16, 20);
EC.add3DCamera(s1, 3.58, [505, 945, -1485], [575, 975, -1360], 2.28);

// =========================================================================
// SCENE 2 (3.24 - 6.40s | active 3.54 - 6.14s): "POLDA METRO JAYA NANGKAP 9 ORANG"
// Whisper: Kemarin 3.56, Polda Metro Jaya 4.20-4.84, nangkap 4.84, 9 5.10, orang 5.38-5.78
// Local time = main - 3.24
// =========================================================================
var s2 = app.project.items.addComp("S2_PoldaTangkap", EC.W, EC.H, 1, 3.20, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Kick = make3DTxt(s2, "KEMARIN,", {
  x: 86, y: 256, size: 48, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s2Kick, 0.04, 0.16, -28, 0, 100);

var s2Polda = make3DTxt(s2, "POLDA METRO JAYA", {
  x: 84, y: 382, size: 80, style: "Bold", tracking: -42, color: EC.COLOR.CREAM, rot: -0.6
}, 0);
EC.animSnap(s2Polda, 0.96, 0.18, 0, 22, 108);
EC.addLineBoil(s2Polda, 2.4, 24, 10);

var s2Nang = make3DTxt(s2, "nangkap", {
  x: 88, y: 492, size: 68, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s2Nang, 1.60, 0.16, -26, 0, 100);

var s2Num = make3DTxt(s2, "9 ORANG", {
  x: 82, y: 696, size: 164, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s2Num, 1.86, 0.20, 0, 0, 126);
EC.addGlow(s2Num, 58, 48, 0.72);
EC.addLineBoil(s2Num, 3.2, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 440, 750, -24, 118);
EC.animLinearReveal(s2UL, 1.94, 2.28, 270);
EC.addLineBoil(s2UL, 3.2, 18, 10);

// Prop: Official kraft report folder drops onto darkroom desk
var s2Prop = s2.layers.add(pFolder);
EC.addRostrumDrop3D(s2Prop, 0.08, 0.38, [640, 1540, -350], [545, 1345, -115], 94, 76, 14, -2.5, true, -28);

EC.addForegroundScrap(s2, gScrapOrg, 985, 1785, 22, 22);
EC.add3DCamera(s2, 3.20, [575, 950, -1485], [500, 975, -1360], 1.88);

// =========================================================================
// SCENE 3 (6.14 - 9.48s | active 6.40 - 9.28s): KEY CHAIN 1 — Foto Korban -> Video AI
// Whisper: Tiga tersangka 6.40-7.10, ngedit foto korban 7.10-8.00, jadi 8.00, video AI 8.16-8.78
// Local time = main - 6.14
// =========================================================================
var s3 = app.project.items.addComp("S3_EditFotoAI", EC.W, EC.H, 1, 3.38, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperCream);

var s3Pill = addLabelPill(s3, "TigaTersangkaPill", C_CARD_DARK, 278, 252, 388, 72, -10, 0.26, -48, 3.38);
s3Pill.property("Transform").property("Z Rotation").setValue(-1.2);
var s3Tag = make3DTxt(s3, "3 TERSANGKA", {
  x: 278, y: 268, size: 44, style: "Bold", tracking: -10, color: EC.COLOR.ORANGE, rot: -1.2, center: true
}, -16);
animSnap3D(s3Tag, 0.26, 0.16, -48, 0, 110);

var s3H1 = make3DTxt(s3, "NGEDIT FOTO KORBAN", {
  x: 84, y: 422, size: 78, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -0.6
}, 0);
EC.animSnap(s3H1, 0.96, 0.18, 0, 22, 108);
EC.addLineBoil(s3H1, 2.4, 24, 10);

var s3Jadi = make3DTxt(s3, "diubah jadi", {
  x: 88, y: 526, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s3Jadi, 1.86, 0.16, -24, 0, 100);

var s3HL = s3.layers.add(gHighlight);
EC.set3DPlane(s3HL, 390, 646, 6, 128);
EC.animLinearReveal(s3HL, 2.02, 2.36, 270);
EC.addLineBoil(s3HL, 2.8, 20, 10);

var s3H2 = make3DTxt(s3, "VIDEO AI", {
  x: 82, y: 696, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -16);
EC.animSnap(s3H2, 2.02, 0.18, 0, 0, 124);
EC.addLineBoil(s3H2, 3.0, 22, 10);

// Key comprehension chain: Photo gallery phone (left) -> Arrow pill -> AI video frame (right)
var s3Gal = s3.layers.add(pGallery);
EC.addRostrumDrop3D(s3Gal, 0.26, 0.56, [-140, 1420, -320], [275, 1345, -90], 68, 54, -18, -4.0, false, -26);
addTapePin(s3, 275, 1030, -108, 72, -10, 0.58);

var s3ArrPill = addLabelPill(s3, "ArrowBadge", EC.COLOR.ORANGE, 535, 1335, 96, 84, -138, 1.86, -24, 3.38);
var s3ArrTxt = make3DTxt(s3, "→", {
  x: 535, y: 1356, size: 64, style: "Bold", color: EC.COLOR.INK, center: true
}, -144);
animSnap3D(s3ArrTxt, 1.86, 0.16, -24, 0, 120);

var s3Ai = s3.layers.add(pAiFrame);
EC.addRostrumDrop3D(s3Ai, 2.02, 2.32, [1060, 1440, -360], [785, 1335, -126], 76, 58, 16, 3.5, false, -28);
addTapePin(s3, 795, 1010, -142, 74, 12, 2.34);

EC.addForegroundScrap(s3, gScrapCream, 88, 1795, -18, 20);
EC.add3DCamera(s3, 3.38, [500, 950, -1490], [575, 970, -1360], 2.30);

// =========================================================================
// SCENE 4 (9.44 - 11.68s | active 9.48 - 11.38s): KEY CHAIN 2 — Video AI -> Ancaman Chat Bubble
// Whisper: buat 9.46, ngancam 9.74-10.12, dan 10.12, meras 10.30-10.80
// Local time = main - 9.44
// =========================================================================
var s4 = app.project.items.addComp("S4_AncamMeras", EC.W, EC.H, 1, 2.28, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperDark);

var s4Kick = make3DTxt(s4, "DIPAKAI BUAT:", {
  x: 86, y: 254, size: 44, style: "SemiBold", tracking: 10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s4Kick, 0.02, 0.14, -26, 0, 100);

var s4H1 = make3DTxt(s4, "NGANCAM", {
  x: 82, y: 418, size: 138, style: "Bold", tracking: -54, color: EC.COLOR.CREAM, rot: -1.0
}, -10);
EC.animSnap(s4H1, 0.30, 0.18, 0, 22, 114);
EC.addLineBoil(s4H1, 2.8, 22, 10);

var s4H2 = make3DTxt(s4, "& MERAS.", {
  x: 82, y: 586, size: 146, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s4H2, 0.86, 0.18, 0, 0, 126);
EC.addGlow(s4H2, 58, 48, 0.72);
EC.addLineBoil(s4H2, 3.2, 22, 10);

var s4UL = s4.layers.add(gUnderline);
EC.set3DPlane(s4UL, 410, 642, -24, 112);
EC.animLinearReveal(s4UL, 0.90, 1.22, 270);
EC.addLineBoil(s4UL, 3.2, 18, 10);

// Video AI frame (left-back) paired directly with Threat Chat Bubble (right-front)
var s4Ai = s4.layers.add(pAiFrame);
EC.addRostrumDrop3D(s4Ai, 0.02, 0.28, [160, 1460, -280], [260, 1320, -75], 64, 52, -16, -6.0, true, -24);

var s4Bub = s4.layers.add(pBubble);
EC.addRostrumDrop3D(s4Bub, 0.30, 0.58, [1100, 1360, -380], [705, 1300, -135], 74, 56, 18, 3.0, true, -30);

var s4BubTxt = make3DTxt(s4, "ANCAMAN", {
  x: 705, y: 1278, size: 62, style: "Bold", tracking: -25, color: EC.COLOR.ORANGE, rot: 3.0, center: true
}, -148);
animSnap3D(s4BubTxt, 0.44, 0.16, 0, 0, 122);
EC.addGlow(s4BubTxt, 56, 36, 0.72);
EC.addLineBoil(s4BubTxt, 2.8, 20, 10);

EC.addForegroundScrap(s4, gScrapOrg, 985, 1790, -22, 22);
EC.add3DCamera(s4, 2.28, [575, 955, -1485], [500, 970, -1355], 0.88);

// =========================================================================
// SCENE 5 (11.38 - 14.42s | active 11.66 - 14.24s): Modus Lain 01 — Love Scam Investasi Kripto
// Whisper: Modus lainnya 11.42-12.24, love scam 12.50-12.82, berkedok 12.82, investasi kripto 13.12-14.10
// Local time = main - 11.38
// =========================================================================
var s5 = app.project.items.addComp("S5_LoveScam", EC.W, EC.H, 1, 3.08, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

var s5Pill = addLabelPill(s5, "Modus01Pill", C_CARD_DARK, 286, 252, 404, 68, -10, 0.04, -48, 3.08);
s5Pill.property("Transform").property("Z Rotation").setValue(-1.0);
var s5Tag = make3DTxt(s5, "MODUS LAIN · 01", {
  x: 286, y: 267, size: 40, style: "Bold", tracking: -5, color: EC.COLOR.CREAM, rot: -1.0, center: true
}, -16);
animSnap3D(s5Tag, 0.04, 0.16, -48, 0, 104);

var s5H1 = make3DTxt(s5, "LOVE SCAM", {
  x: 82, y: 432, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -14);
EC.animSnap(s5H1, 1.12, 0.18, 0, 0, 122);
EC.addLineBoil(s5H1, 3.0, 22, 10);

var s5Berk = make3DTxt(s5, "berkedok", {
  x: 88, y: 534, size: 60, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s5Berk, 1.44, 0.16, -24, 0, 100);

var s5HL = s5.layers.add(gHighlight);
EC.set3DPlane(s5HL, 445, 636, 6, 134);
EC.animLinearReveal(s5HL, 1.74, 2.08, 270);
EC.addLineBoil(s5HL, 2.8, 20, 10);

var s5H2 = make3DTxt(s5, "INVESTASI KRIPTO", {
  x: 84, y: 672, size: 86, style: "Bold", tracking: -45, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s5H2, 1.74, 0.18, 0, 22, 110);
EC.addLineBoil(s5H2, 2.6, 22, 10);

// Prop: Origami red heart + gold coins
var s5Prop = s5.layers.add(pHeart);
EC.addRostrumDrop3D(s5Prop, 0.08, 0.38, [1040, 1440, -340], [545, 1335, -115], 96, 78, 16, -2.5, false, -26);
addTapePin(s5, 760, 1020, -132, 78, 16, 0.42);

EC.addForegroundScrap(s5, gScrapCream, 88, 1795, 16, 20);
EC.addForegroundScrap(s5, gScrapOrg, 985, 1770, -24, 18);
EC.add3DCamera(s5, 3.08, [500, 950, -1485], [575, 970, -1360]);

// =========================================================================
// SCENE 6 (14.38 - 16.84s | active 14.42 - 16.54s): Love Scam Loss — "Rp136 JT"
// Whisper: korban 14.42, rugi 14.70, 136 14.98, juta 15.86-16.24
// Local time = main - 14.38
// =========================================================================
var s6 = app.project.items.addComp("S6_Rugi136", EC.W, EC.H, 1, 2.50, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

var s6Kick = make3DTxt(s6, "LOVE SCAM KRIPTO — KORBAN RUGI:", {
  x: 86, y: 256, size: 38, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s6Kick, 0.04, 0.16, -26, 0, 100);

var s6Num = make3DTxt(s6, "Rp136 JT", {
  x: 136, y: 500, size: 148, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
animSnap3D(s6Num, 0.60, 0.18, 0, 0, 126);
EC.addGlow(s6Num, 58, 48, 0.72);
EC.addLineBoil(s6Num, 3.2, 22, 10);

// Hand-drawn orange oval circles "Rp136 JT" with generous margin
var s6Oval = s6.layers.add(gOvalOrange);
EC.set3DPlane(s6Oval, 492, 452, -24);
s6Oval.property("Transform").property("Scale").setValue([146, 82, 100]);
EC.animRadialReveal(s6Oval, 0.68, 1.04, 245);
EC.addLineBoil(s6Oval, 3.6, 20, 10);

var s6Sub = make3DTxt(s6, "kerugian dari modus investasi kripto", {
  x: 88, y: 662, size: 46, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s6Sub, 1.48, 0.18, -24, 0, 100);

// Reframed heart & coins at opposite tilt (+4.0 deg) on darkroom desk
var s6Prop = s6.layers.add(pHeart);
EC.addRostrumDrop3D(s6Prop, 0.04, 0.34, [-140, 1460, -340], [550, 1345, -120], 96, 78, -16, 4.0, true, -26);

EC.addForegroundScrap(s6, gScrapOrg, 86, 1795, 20, 22);
EC.add3DCamera(s6, 2.50, [575, 955, -1485], [500, 970, -1360], 0.62);

// =========================================================================
// SCENE 7 (16.54 - 18.64s | active 16.84 - 18.46s): Modus Lain 02 — Ngaku CS Trip.com
// Whisper: sama 16.58, penipuan 16.72, ngaku 17.12, customer service 17.38-18.02, Trip.com 18.02-18.60
// Local time = main - 16.54
// =========================================================================
var s7 = app.project.items.addComp("S7_TripModus", EC.W, EC.H, 1, 2.14, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7Pill = addLabelPill(s7, "Modus02Pill", C_CARD_DARK, 286, 252, 404, 68, -10, 0.04, -48, 2.14);
s7Pill.property("Transform").property("Z Rotation").setValue(-1.0);
var s7Tag = make3DTxt(s7, "MODUS LAIN · 02", {
  x: 286, y: 267, size: 40, style: "Bold", tracking: -5, color: EC.COLOR.CREAM, rot: -1.0, center: true
}, -16);
animSnap3D(s7Tag, 0.04, 0.16, -48, 0, 104);

var s7Ngaku = make3DTxt(s7, "penipuan ngaku", {
  x: 88, y: 368, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s7Ngaku, 0.18, 0.16, -24, 0, 100);

var s7CS = make3DTxt(s7, "CUSTOMER SERVICE", {
  x: 84, y: 498, size: 84, style: "Bold", tracking: -45, color: EC.COLOR.INK, rot: -0.6
}, 0);
EC.animSnap(s7CS, 0.84, 0.16, 0, 22, 108);
EC.addLineBoil(s7CS, 2.4, 24, 10);

var s7Trip = make3DTxt(s7, "TRIP.COM", {
  x: 82, y: 668, size: 142, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s7Trip, 1.48, 0.18, 0, 0, 122);
EC.addLineBoil(s7Trip, 3.0, 22, 10);

var s7UL = s7.layers.add(gUnderline);
EC.set3DPlane(s7UL, 415, 720, -22, 114);
EC.animLinearReveal(s7UL, 1.50, 1.80, 270);
EC.addLineBoil(s7UL, 3.2, 18, 10);

// Prop: Origami headset & folded travel tickets
var s7Prop = s7.layers.add(pHeadset);
EC.addRostrumDrop3D(s7Prop, 0.08, 0.38, [1040, 1460, -340], [545, 1345, -115], 96, 78, 16, -3.0, false, -26);
addTapePin(s7, 290, 1030, -132, 78, -16, 0.40);

EC.addForegroundScrap(s7, gScrapCream, 985, 1785, 20, 20);
EC.add3DCamera(s7, 2.14, [500, 950, -1485], [575, 970, -1360]);

// =========================================================================
// SCENE 8 (18.60 - 21.12s | active 18.64 - 20.84s): Trip.com Loss — "Rp304 JT"
// Whisper: rugi 18.60, [304/344] 19.08, juta 20.04-20.44
// Local time = main - 18.60
// =========================================================================
var s8 = app.project.items.addComp("S8_RugiTrip", EC.W, EC.H, 1, 2.56, EC.FPS);
s8.motionBlur = true;
make3DBG(s8, fPaperDark);

var s8Kick = make3DTxt(s8, "NGAKU CS TRIP.COM — KORBAN RUGI:", {
  x: 86, y: 256, size: 38, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s8Kick, 0.02, 0.16, -26, 0, 100);

// Uses top-level TRIP_LOSS_TXT ("Rp304 JT") for clean 1-line patchability
var s8Num = make3DTxt(s8, TRIP_LOSS_TXT, {
  x: 136, y: 500, size: 148, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
animSnap3D(s8Num, 0.48, 0.18, 0, 0, 126);
EC.addGlow(s8Num, 58, 48, 0.72);
EC.addLineBoil(s8Num, 3.2, 22, 10);

var s8Oval = s8.layers.add(gOvalOrange);
EC.set3DPlane(s8Oval, 492, 452, -24);
s8Oval.property("Transform").property("Scale").setValue([146, 82, 100]);
EC.animRadialReveal(s8Oval, 0.56, 0.92, 245);
EC.addLineBoil(s8Oval, 3.6, 20, 10);

var s8Sub = make3DTxt(s8, "korban penipuan customer service palsu", {
  x: 88, y: 662, size: 46, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s8Sub, 1.44, 0.18, -24, 0, 100);

// Headset & tickets at opposite tilt (+4.2 deg) on darkroom desk
var s8Prop = s8.layers.add(pHeadset);
EC.addRostrumDrop3D(s8Prop, 0.04, 0.34, [-140, 1480, -340], [545, 1345, -120], 96, 78, -16, 4.2, true, -26);

EC.addForegroundScrap(s8, gScrapOrg, 985, 1790, -22, 22);
EC.add3DCamera(s8, 2.56, [575, 950, -1485], [500, 975, -1360], 0.50);

// =========================================================================
// SCENE 9 (20.84 - 24.12s | active 21.10 - 23.84s): Rekap — "7 KASUS" / "Rp1,2 M+"
// Whisper: Total 20.88, tujuh kasus 21.24-21.82, kerugian 21.82, di atas 22.28, 1,2 miliar 22.58-23.56
// Local time = main - 20.84
// =========================================================================
var s9 = app.project.items.addComp("S9_TotalKasus", EC.W, EC.H, 1, 3.32, EC.FPS);
s9.motionBlur = true;
make3DBG(s9, fPaperCream);

var s9Kick = make3DTxt(s9, "TOTAL PENGUNGKAPAN POLDA:", {
  x: 86, y: 250, size: 40, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s9Kick, 0.04, 0.16, -26, 0, 100);

var s9Kasus = make3DTxt(s9, "7 KASUS", {
  x: 142, y: 428, size: 136, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -1.0
}, -12);
animSnap3D(s9Kasus, 0.40, 0.18, 0, 20, 114);
EC.addLineBoil(s9Kasus, 2.8, 22, 10);

var s9Oval = s9.layers.add(gOvalBlack);
EC.set3DPlane(s9Oval, 424, 380, -20);
s9Oval.property("Transform").property("Scale").setValue([132, 82, 100]);
EC.animRadialReveal(s9Oval, 0.50, 0.84, 240);
EC.addLineBoil(s9Oval, 3.4, 20, 10);

// Dark ink dossier summary box snaps on "di atas" (22.28 -> local 1.44)
var s9Card = addLabelPill(s9, "TotalLossCard", C_CARD_DARK, 520, 696, 864, 260, -10, 1.44, -68, 3.32);
s9Card.property("Transform").property("Z Rotation").setValue(-1.2);

var s9CardLbl = make3DTxt(s9, "KERUGIAN DI ATAS", {
  x: 124, y: 632, size: 42, style: "SemiBold", tracking: 12, color: C_MUTED_LIGHT, rot: -1.2
}, -18);
animSnap3D(s9CardLbl, 1.44, 0.16, -40, 0, 100);

var s9Total = make3DTxt(s9, "Rp1,2 M+", {
  x: 120, y: 782, size: 148, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.2
}, -22);
animSnap3D(s9Total, 1.74, 0.18, 0, 0, 124);
EC.addLineBoil(s9Total, 3.2, 22, 10);

// Report folder pinned with masking tape on cream desk
var s9Prop = s9.layers.add(pFolder);
EC.addRostrumDrop3D(s9Prop, 0.10, 0.40, [1040, 1460, -350], [545, 1365, -115], 96, 76, 16, 3.0, false, -28);
addTapePin(s9, 240, 1090, -132, 76, -16, 0.44);
addTapePin(s9, 855, 1075, -132, 76, 15, 0.48);

EC.addForegroundScrap(s9, gScrapCream, 88, 1795, -18, 20);
EC.add3DCamera(s9, 3.32, [500, 950, -1485], [580, 975, -1355], 1.76);

// =========================================================================
// SCENE 10 (23.84 - 26.76s | active 24.10 - 26.58s): Action 1 — "JANGAN TRANSFER!"
// Whisper: Kalau lu diancam 23.88-24.52, pake video begitu 24.52-25.22, jangan transfer 25.74-26.22
// Local time = main - 23.84
// =========================================================================
var s10 = app.project.items.addComp("S10_JanganTransfer", EC.W, EC.H, 1, 2.96, EC.FPS);
s10.motionBlur = true;
make3DBG(s10, fPaperDark);

var s10Lead = make3DTxt(s10, "KALAU LU DIANCAM", {
  x: 84, y: 266, size: 58, style: "Bold", tracking: -24, color: EC.COLOR.CREAM
}, 10);
EC.animSnap(s10Lead, 0.04, 0.16, -28, 0, 100);

var s10Sub = make3DTxt(s10, "pakai video AI begitu,", {
  x: 88, y: 366, size: 56, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s10Sub, 0.68, 0.16, -24, 0, 100);

var s10H1 = make3DTxt(s10, "JANGAN", {
  x: 82, y: 568, size: 156, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -16);
EC.animSnap(s10H1, 1.78, 0.18, 0, 0, 124);
EC.addGlow(s10H1, 58, 48, 0.72);
EC.addLineBoil(s10H1, 3.2, 22, 10);

var s10H2 = make3DTxt(s10, "TRANSFER!", {
  x: 84, y: 734, size: 142, style: "Bold", tracking: -54, color: EC.COLOR.CREAM, rot: -0.8
}, -12);
EC.animSnap(s10H2, 1.90, 0.18, 0, 22, 114);
EC.addLineBoil(s10H2, 2.8, 22, 10);

var s10UL = s10.layers.add(gUnderline);
EC.set3DPlane(s10UL, 460, 788, -24, 126);
EC.animLinearReveal(s10UL, 1.96, 2.28, 270);
EC.addLineBoil(s10UL, 3.2, 18, 10);

// Threat chat bubble macro drops in 3D with bold "STOP!" stamp inside
var s10Prop = s10.layers.add(pBubble);
EC.addRostrumDrop3D(s10Prop, 0.08, 0.38, [560, 1580, -370], [540, 1345, -120], 84, 68, 14, -3.0, true, -28);

var s10Stop = make3DTxt(s10, "STOP!", {
  x: 540, y: 1332, size: 112, style: "Bold", tracking: -40, color: EC.COLOR.ORANGE, rot: -3.0, center: true
}, -138);
animSnap3D(s10Stop, 1.90, 0.16, 0, 0, 130);
EC.addGlow(s10Stop, 56, 40, 0.72);
EC.addLineBoil(s10Stop, 3.0, 20, 10);

EC.addForegroundScrap(s10, gScrapOrg, 985, 1790, 22, 22);
EC.add3DCamera(s10, 2.96, [575, 955, -1485], [500, 970, -1360], 1.92);

// =========================================================================
// SCENE 11 (26.58 - 30.50s | active 26.76 - 30.50s): Finale — Simpan Bukti & Lapor Anti-Scam
// Whisper: simpan buktinya 26.66-27.24, lapor 27.62, anti-scam 28.20-28.60, Polda Metro Jaya 28.60-29.40
// Local time = main - 26.58
// =========================================================================
var s11 = app.project.items.addComp("S11_SimpanLapor", EC.W, EC.H, 1, 3.96, EC.FPS);
s11.motionBlur = true;
make3DBG(s11, fPaperCream);

var s11P1 = addLabelPill(s11, "Step01Pill", C_CARD_DARK, 152, 252, 136, 62, -10, 0.08, -36, 3.96);
var s11N1 = make3DTxt(s11, "01", {
  x: 152, y: 268, size: 42, style: "Bold", tracking: 10, color: EC.COLOR.CREAM, center: true
}, -16);
animSnap3D(s11N1, 0.08, 0.14, -36, 0, 100);

var s11HL = s11.layers.add(gHighlight);
EC.set3DPlane(s11HL, 445, 368, 6, 134);
EC.animLinearReveal(s11HL, 0.14, 0.48, 270);
EC.addLineBoil(s11HL, 2.8, 20, 10);

var s11Simpan = make3DTxt(s11, "SIMPAN BUKTINYA", {
  x: 84, y: 404, size: 88, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s11Simpan, 0.08, 0.18, 0, 20, 110);
EC.addLineBoil(s11Simpan, 2.6, 22, 10);

var s11P2 = addLabelPill(s11, "Step02Pill", EC.COLOR.ORANGE, 152, 520, 136, 62, -10, 1.04, -36, 3.96);
var s11N2 = make3DTxt(s11, "02", {
  x: 152, y: 536, size: 42, style: "Bold", tracking: 10, color: EC.COLOR.INK, center: true
}, -16);
animSnap3D(s11N2, 1.04, 0.14, -36, 0, 100);

var s11Lapor = make3DTxt(s11, "LAPOR ANTI-SCAM", {
  x: 82, y: 676, size: 96, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s11Lapor, 1.04, 0.18, 0, 0, 122);
EC.addLineBoil(s11Lapor, 3.0, 22, 10);

var s11Polda = make3DTxt(s11, "Polda Metro Jaya.", {
  x: 88, y: 786, size: 74, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s11Polda, 2.02, 0.18, -24, 0, 100);

var s11UL = s11.layers.add(gUnderline);
EC.set3DPlane(s11UL, 390, 834, -22, 108);
EC.animLinearReveal(s11UL, 2.04, 2.38, 270);
EC.addLineBoil(s11UL, 3.2, 18, 10);

// Finale kraft report folder lands cleanly on cream desk with tape pins
var s11Prop = s11.layers.add(pFolder);
EC.addRostrumDrop3D(s11Prop, 0.08, 0.38, [560, 1580, -370], [545, 1345, -115], 96, 78, 14, -2.0, false, -30);
addTapePin(s11, 250, 1065, -132, 78, -16, 0.42);
addTapePin(s11, 845, 1055, -132, 78, 16, 0.46);

EC.addForegroundScrap(s11, gScrapOrg, 985, 1785, -20, 20);
EC.addForegroundScrap(s11, gScrapCream, 85, 1810, 16, 20);
EC.add3DCamera(s11, 3.96, [505, 950, -1485], [565, 970, -1370], 1.06);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 30.50s) — 11 Scenes, 10 Distinct Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Topological stacking order (bottom -> top) verified for all 10 outgoing & incoming overlaps:
var l11 = main.layers.add(s11); l11.startTime = 26.58; l11.inPoint = 26.58; l11.outPoint = 30.50;
var l8  = main.layers.add(s8);  l8.startTime  = 18.60; l8.inPoint  = 18.60; l8.outPoint  = 21.12;
var l9  = main.layers.add(s9);  l9.startTime  = 20.84; l9.inPoint  = 20.84; l9.outPoint  = 24.12;
var l10 = main.layers.add(s10); l10.startTime = 23.84; l10.inPoint = 23.84; l10.outPoint = 26.76;
var l7  = main.layers.add(s7);  l7.startTime  = 16.54; l7.inPoint  = 16.54; l7.outPoint  = 18.64;
var l6  = main.layers.add(s6);  l6.startTime  = 14.38; l6.inPoint  = 14.38; l6.outPoint  = 16.84;
var l4  = main.layers.add(s4);  l4.startTime  = 9.44;  l4.inPoint  = 9.44;  l4.outPoint  = 11.68;
var l5  = main.layers.add(s5);  l5.startTime  = 11.38; l5.inPoint  = 11.38; l5.outPoint  = 14.42;
var l3  = main.layers.add(s3);  l3.startTime  = 6.14;  l3.inPoint  = 6.14;  l3.outPoint  = 9.48;
var l2  = main.layers.add(s2);  l2.startTime  = 3.24;  l2.inPoint  = 3.24;  l2.outPoint  = 6.40;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 3.54;

// 10 Distinct Physical Transition Patterns (zero consecutive repeats, all CPU-safe):
// 1. S1 -> S2: 3D Page Curl (bottom-right -> top-left, 315 deg)
EC.addPageCurl(l1, 3.24, 3.54, 130);

// 2. S2 -> S3: Analog Darkroom Film Burn
EC.addFilmBurnOut(l2, 6.14, 6.40, 23);

// 3. S3 -> S4: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l3, 9.28, 9.48, 76);

// 4. S4 -> S5: Serrated Paper Tear In — Horizontal Jaws (90 deg, S5 tears OVER S4)
EC.addPaperTearIn(l5, 11.38, 11.66);

// 5. S5 -> S6: Directional Whip Out — Horizontal (90 deg)
EC.addWhipOut(l5, 14.24, 14.42, 90, 95);

// 6. S6 -> S7: Reverse-Angle 3D Page Curl (top-right -> bottom-left, 225 deg)
var curlRev = l6.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(118);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(16.54, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(16.84, [-950, 2360]);

// 7. S7 -> S8: Directional Whip Out — Vertical (0 deg)
EC.addWhipOut(l7, 18.46, 18.64, 0, 95);

// 8. S8 -> S9: Diagonal Editorial Paper Wipe In (45 deg linear wipe, S9 wipes OVER S8)
var diagWipe = l9.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(20.84, 100);
diagWipe.property("Transition Completion").setValueAtTime(21.10, 0);

// 9. S9 -> S10: Serrated Paper Tear In — Vertical Jaws (0 deg, S10 tears OVER S9)
var vTear = l10.property("Effects").addProperty("ec.transition.ccjaws");
vTear.property("Direction").setValue(0);
vTear.property("Height").setValue(32);
vTear.property("Width").setValue(42);
vTear.property("Completion").setValueAtTime(23.84, 100);
vTear.property("Completion").setValueAtTime(24.10, 0);

// 10. S10 -> S11: Diagonal Whip (45 deg) + Radial Zoom Punch Combo
EC.addWhipOut(l10, 26.58, 26.76, 45, 72);
EC.addRadialBlurOut(l10, 26.60, 26.76, 68);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,  0.00,  3.39);
EC.addHeaderSpan(main, gHeadLight, 3.39,  6.27);
EC.addHeaderSpan(main, gHeadDark,  6.27,  9.44);
EC.addHeaderSpan(main, gHeadLight, 9.44,  11.52);
EC.addHeaderSpan(main, gHeadDark,  11.52, 14.38);
EC.addHeaderSpan(main, gHeadLight, 14.38, 16.69);
EC.addHeaderSpan(main, gHeadDark,  16.69, 18.60);
EC.addHeaderSpan(main, gHeadLight, 18.60, 20.97);
EC.addHeaderSpan(main, gHeadDark,  20.97, 23.97);
EC.addHeaderSpan(main, gHeadLight, 23.97, 26.67);
EC.addHeaderSpan(main, gHeadDark,  26.67, 30.50);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_AI_015 EffectCraft v5 3D Cinema Stop-Motion project.");
