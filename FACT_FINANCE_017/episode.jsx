/**
 * FACT_FINANCE_017 — MSCI vs IHSG (Review MSCI November 2026)
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/ — strictly new for F017):
 *   - index-clipboard-sticker.png    (S1 hero, S5 hero, S6, S7, S9)
 *   - red-x-stamp-sticker.png        (S1 hero, S2, S3 hero, S4, S10)
 *   - scissors-cut-sticker.png       (S4 hero, S6 hero)
 *   - red-arrow-down-sticker.png     (S3 hero, S7 hero, S8, S11 hero, S12 bookend)
 *   - green-arrow-up-sticker.png     (S2 hero, S8 hero, S12 bookend)
 *   - hourglass-deadline-sticker.png (S5, S9 hero, S10 hero, S11, S12 accent)
 *
 * Locked duration: 34.00s @ 30fps, 1080x1920, 12 scenes + Main (13 comps),
 * 11 varied physical transitions, alternating Cream / Dark cotton paper stocks.
 * Every scene cut & text snap locked strictly to Whisper base word timestamps.
 *
 * Hard editorial boundaries respected:
 *   - BRMS moved down to Small Cap ("BRMS -> SMALL CAP"), NOT removed completely ("BRPT OUT").
 *   - Standalone is an active MSCI consultation ("STANDALONE? PUTUSAN JUN 2027"), Indonesia remains Emerging Market.
 *   - ~US$4.5B passive outflow is explicitly labeled as investment bank estimate ("PERKIRAAN BANK INVESTASI").
 *   - IHSG +2.66% on 12 Nov states timing only ("DI HARI PENGUMUMAN"), never claims MSCI caused the rebound.
 *   - Closing block transition (S8->S9) finishes at 21.34s & lands headline+prop by 21.48s — BEFORE "Tapi" (21.66s).
 *   - Cover frame (S1 @ 1.62s) composed strictly inside center-safe vertical 60% band (y=384..1536).
 *   - Pure-CPU safe (Gaussian blur only, zero camera-lens bokeh blur).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 34.0;

// Tactile paper stocks & mixed master audio (exact 34.000000s)
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props (strictly new for F017)
var pClipboard = EC.imp(EC_A + "/props/index-clipboard-sticker.png");
var pRedX      = EC.imp(EC_A + "/props/red-x-stamp-sticker.png");
var pScissors  = EC.imp(EC_A + "/props/scissors-cut-sticker.png");
var pArrowDown = EC.imp(EC_A + "/props/red-arrow-down-sticker.png");
var pArrowUp   = EC.imp(EC_A + "/props/green-arrow-up-sticker.png");
var pHourglass = EC.imp(EC_A + "/props/hourglass-deadline-sticker.png");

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

// Editorial accent colors
var C_TEAL        = [0.05, 0.49, 0.46];
var C_TEAL_LIGHT  = [0.38, 0.88, 0.83];
var C_GREEN_MINT  = [0.34, 0.90, 0.56];
var C_MUTED_LIGHT = [0.78, 0.75, 0.71];
var C_CARD_DARK   = [0.07, 0.07, 0.10];
var C_CARD_SLATE  = [0.14, 0.15, 0.19];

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
  EC.animSnap(tp, tSnap, 0.14, 14, -18, 120);
  return tp;
}

function addLabelPill(comp, name, colorRGB, x, y, w, h, z, tSnap, dx, dur) {
  var pill = comp.layers.addSolid(colorRGB, name, w, h, 1, dur);
  EC.set3DPlane(pill, x, y, z, 100);
  EC.animSnap(pill, tSnap, 0.16, dx || -45, 0, 100);
  return pill;
}

// =========================================================================
// SCENE 1 (0.00 - 2.26s | active 0.00 - 2.02s = 2.02s):
//   "MSCI baru aja nyoret delapan saham Indonesia."
// Frame 0 (t=0.05s) ALREADY shows bold headline + props!
// HERO COVER FRAME at t=1.62s — strictly inside center-safe vertical 60% band (y=384..1536)!
// Whisper: MSCI 0.00, baru 0.54, nyoret 0.96, 8 1.26, Indonesia 1.68-2.04
// Required screen text: "MSCI REVIEW NOV 2026 / 8 SAHAM DICORET"
// =========================================================================
var s1 = app.project.items.addComp("S1_HookMSCI", EC.W, EC.H, 1, 2.32, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

// Center-safe top pill (y=414)
var s1TopP = addLabelPill(s1, "HookPill", C_CARD_DARK, 540, 414, 650, 58, 0, 0.00, -24, 2.32);
s1TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s1TopT = make3DTxt(s1, "MSCI REVIEW NOV 2026", {
  x: 540, y: 425, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s1TopT, 0.00, 0.14, -24, 0, 100);

// Frame 0 bold hero headlines (baselines y=584 -> y=774, gap=190px)
var s1H1 = make3DTxt(s1, "8 SAHAM", {
  x: 540, y: 584, size: 138, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -0.8, center: true
}, -12);
EC.animSnap(s1H1, 0.00, 0.16, 0, -10, 112);
EC.addLineBoil(s1H1, 2.8, 22, 10);

var s1H2 = make3DTxt(s1, "DICORET", {
  x: 540, y: 774, size: 132, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -1.2, center: true
}, -16);
EC.animSnap(s1H2, 0.00, 0.18, 0, -8, 114);
EC.addLineBoil(s1H2, 3.2, 22, 10);

// Hand-drawn orange oval sweeps cleanly around "DICORET" on "8" (1.26s -> 1.56s) — never crosses top pill!
var s1Oval = s1.layers.add(gOvalOrange);
EC.set3DPlane(s1Oval, 540, 726, -22);
s1Oval.property("Transform").property("Scale").setValue([130, 68, 100]);
EC.animRadialReveal(s1Oval, 1.26, 1.56, 245);
EC.addLineBoil(s1Oval, 3.6, 20, 10);

// Subtitle snaps on "baru" (0.54s) — baseline y=902 (clean breathing room below oval)
var s1Sub = make3DTxt(s1, "MSCI baru aja nyoret saham Indonesia", {
  x: 540, y: 902, size: 38, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED, center: true
}, 0);
EC.animSnap(s1Sub, 0.54, 0.16, -24, 0, 100);

// Props visible from Frame 0 (t=0.05s) strictly inside center-safe band (y=1020..1460) with clean side margins
var s1Clip = s1.layers.add(pClipboard);
EC.addRostrumDrop3D(s1Clip, 0.00, 0.22, [346, 1295, -180], [398, 1254, -112], 52, 46, -7.0, -2.8, false, -14);
addTapePin(s1, 398, 1068, -126, 64, -8, 0.24);

var s1Stamp = s1.layers.add(pRedX);
EC.addRostrumDrop3D(s1Stamp, 0.00, 0.28, [826, 1320, -175], [776, 1294, -102], 44, 38, 9.0, 4.5, false, -14);

EC.addForegroundScrap(s1, gScrapOrg, 995, 1835, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 78, 1840, 16, 20);
EC.add3DCamera(s1, 2.32, [520, 955, -1485], [562, 968, -1380], 1.26);

// =========================================================================
// SCENE 2 (2.02 - 5.06s | active 2.26 - 5.06s = 2.80s):
//   "Tapi IHSG-nya malah naik. Kok bisa?"
// Whisper (local = main - 2.02): tapi 2.30 (0.28), IHSG 2.58 (0.56),
//   malah 3.14 (1.12), naik 3.36 (1.34), kok bisa 3.94-4.16 (1.92)
// =========================================================================
var s2 = app.project.items.addComp("S2_IHSGMalahNaik", EC.W, EC.H, 1, 3.10, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Pill = addLabelPill(s2, "ParadoxPill", C_TEAL, 344, 238, 520, 56, 0, 0.24, -32, 3.10);
s2Pill.property("Transform").property("Z Rotation").setValue(-0.6);
var s2PillT = make3DTxt(s2, "KONTRAS PASAR  ·  12 NOV 2026", {
  x: 344, y: 249, size: 26, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s2PillT, 0.24, 0.14, -32, 0, 100);

// Stacked kinetic lines (baselines 376, 526, 712 — generous gaps 150px & 186px)
var s2Tapi = make3DTxt(s2, "Tapi,", {
  x: 86, y: 376, size: 70, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s2Tapi, 0.28, 0.14, -22, 0, 100);

var s2IHSG = make3DTxt(s2, "IHSG-NYA", {
  x: 82, y: 526, size: 118, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s2IHSG, 0.56, 0.16, -24, 0, 112);
EC.addLineBoil(s2IHSG, 2.8, 22, 10);

var s2Naik = make3DTxt(s2, "MALAH NAIK", {
  x: 80, y: 712, size: 124, style: "Bold", tracking: -48, color: C_GREEN_MINT, rot: -1.0
}, -16);
EC.animSnap(s2Naik, 1.34, 0.18, 0, 0, 124);
EC.addGlow(s2Naik, 58, 46, 0.68);
EC.addLineBoil(s2Naik, 3.2, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 444, 756, -22, 108);
EC.animLinearReveal(s2UL, 1.36, 1.68, 270);
EC.addLineBoil(s2UL, 3.0, 18, 10);

// Cream impact card for "KOK BISA?" (snaps on 1.92s)
var s2Card = addLabelPill(s2, "KokCard", EC.COLOR.ORANGE, 378, 892, 592, 134, -12, 1.92, -48, 3.10);
s2Card.property("Transform").property("Z Rotation").setValue(-1.2);
var s2Kok = make3DTxt(s2, "KOK BISA?", {
  x: 378, y: 926, size: 92, style: "Bold", tracking: -36, color: EC.COLOR.INK, rot: -1.2, center: true
}, -18);
EC.animSnap(s2Kok, 1.92, 0.16, 0, 0, 122);
EC.addLineBoil(s2Kok, 3.0, 22, 10);

// Props: Green Arrow Up hero right + Red X stamp contrast left
var s2Up = s2.layers.add(pArrowUp);
EC.addRostrumDrop3D(s2Up, 0.56, 0.84, [1100, 1460, -320], [776, 1345, -118], 58, 50, 14, 3.5, true, -24);

var s2Stamp = s2.layers.add(pRedX);
EC.addRostrumDrop3D(s2Stamp, 1.92, 2.20, [-80, 1490, -280], [312, 1445, -102], 48, 40, -14, -4.0, true, -22);

EC.addForegroundScrap(s2, gScrapOrg, 90, 1810, 18, 22);
EC.add3DCamera(s2, 3.10, [568, 955, -1485], [505, 970, -1355], 1.34);

// =========================================================================
// SCENE 3 (5.06 - 8.62s | active 5.06 - 8.38s = 3.32s):
//   "BRPT dicopot dari indeks utama, BRMS turun ke Small Cap,"
// Whisper (local = main - 5.06): BRPT 5.30 (0.24), dicopot 5.86 (0.80),
//   BRMS 7.38 (2.32), turun 7.68 (2.62), Small Cap 7.96 (2.90)
// HARD BOUNDARY: Explicitly distinguishes BRPT OUT vs BRMS -> SMALL CAP (NOT removed completely!)
// Required screen text: "BRPT OUT · BRMS → SMALL CAP"
// =========================================================================
var s3 = app.project.items.addComp("S3_BRPTvsBRMS", EC.W, EC.H, 1, 3.62, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperCream);

var s3TopP = addLabelPill(s3, "SplitPill", C_CARD_DARK, 540, 238, 764, 58, 0, 0.16, -32, 3.62);
s3TopP.property("Transform").property("Z Rotation").setValue(-0.5);
var s3TopT = make3DTxt(s3, "BRPT OUT  ·  BRMS → SMALL CAP", {
  x: 540, y: 249, size: 28, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.5, center: true
}, -6);
EC.animSnap(s3TopT, 0.16, 0.14, -32, 0, 100);

// Card 1 (Top — Dark): BRPT OUT (dicopot dari Global Standard)
var s3Card1 = addLabelPill(s3, "CardBRPT", C_CARD_DARK, 540, 488, 916, 326, -12, 0.24, -54, 3.62);
s3Card1.property("Transform").property("Z Rotation").setValue(-0.7);

var s3BRPT = make3DTxt(s3, "BRPT", {
  x: 132, y: 472, size: 124, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -0.7
}, -18);
EC.animSnap(s3BRPT, 0.24, 0.16, -24, 0, 114);
EC.addLineBoil(s3BRPT, 2.8, 22, 10);

var s3OutP = addLabelPill(s3, "OutPill", EC.COLOR.ORANGE, 836, 412, 214, 86, -16, 0.80, 24, 3.62);
s3OutP.property("Transform").property("Z Rotation").setValue(1.4);
var s3OutT = make3DTxt(s3, "OUT", {
  x: 836, y: 438, size: 64, style: "Bold", tracking: -22, color: EC.COLOR.INK, rot: 1.4, center: true
}, -22);
EC.animSnap(s3OutT, 0.80, 0.16, 0, 0, 124);

var s3BRPTSub1 = make3DTxt(s3, "DICOPOT DARI GLOBAL STANDARD", {
  x: 134, y: 558, size: 36, style: "Bold", tracking: -8, color: EC.COLOR.ORANGE, rot: -0.7
}, -18);
EC.animSnap(s3BRPTSub1, 0.80, 0.14, -20, 0, 104);

var s3BRPTSub2 = make3DTxt(s3, "Keluar total dari indeks MSCI", {
  x: 134, y: 618, size: 30, font: "URW Bookman", style: "Light Italic", color: C_MUTED_LIGHT, rot: -0.7
}, -18);
EC.animSnap(s3BRPTSub2, 0.92, 0.14, -16, 0, 100);

// Card 2 (Middle — Teal): BRMS -> SMALL CAP (pindah kelas, BUKAN dicoret total!)
var s3Card2 = addLabelPill(s3, "CardBRMS", C_TEAL, 540, 880, 916, 326, -12, 2.32, 54, 3.62);
s3Card2.property("Transform").property("Z Rotation").setValue(0.6);

var s3BRMS = make3DTxt(s3, "BRMS", {
  x: 132, y: 864, size: 124, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: 0.6
}, -18);
EC.animSnap(s3BRMS, 2.32, 0.16, 24, 0, 114);
EC.addLineBoil(s3BRMS, 2.8, 22, 10);

var s3PindahP = addLabelPill(s3, "PindahPill", EC.COLOR.CREAM, 796, 804, 304, 74, -16, 2.62, 24, 3.62);
s3PindahP.property("Transform").property("Z Rotation").setValue(-1.0);
var s3PindahT = make3DTxt(s3, "PINDAH KELAS", {
  x: 796, y: 816, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.INK, rot: -1.0, center: true
}, -22);
EC.animSnap(s3PindahT, 2.62, 0.16, 0, 0, 118);

var s3BRMSSub1 = make3DTxt(s3, "TURUN  →  MSCI SMALL CAP", {
  x: 134, y: 950, size: 40, style: "Bold", tracking: -10, color: C_TEAL_LIGHT, rot: 0.6
}, -18);
EC.animSnap(s3BRMSSub1, 2.90, 0.16, 20, 0, 108);

var s3BRMSSub2 = make3DTxt(s3, "Bukan dicoret total — masih di Small Cap", {
  x: 134, y: 1012, size: 30, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.CREAM, rot: 0.6
}, -18);
EC.animSnap(s3BRMSSub2, 2.96, 0.14, 16, 0, 100);

// Props: Red X Stamp left (BRPT OUT) + Red Arrow Down right (BRMS tier move)
var s3Stamp = s3.layers.add(pRedX);
EC.addRostrumDrop3D(s3Stamp, 0.28, 0.56, [-80, 1455, -300], [318, 1418, -114], 48, 40, -14, -3.5, false, -24);

var s3Down = s3.layers.add(pArrowDown);
EC.addRostrumDrop3D(s3Down, 2.56, 2.84, [1100, 1445, -320], [786, 1415, -116], 52, 44, 12, 3.0, false, -24);

EC.addForegroundScrap(s3, gScrapCream, 90, 1815, -18, 20);
EC.add3DCamera(s3, 3.62, [502, 945, -1495], [578, 975, -1350], 0.80);

// =========================================================================
// SCENE 4 (8.38 - 10.38s | active 8.62 - 10.38s = 1.76s):
//   "tujuh saham lain ikut dicoret."
// Whisper (local = main - 8.38): 7 8.74 (0.36), saham lain 8.86-9.16 (0.48), dicoret 9.58 (1.20)
// Visual detail from review.md: AVIA, CTRA, MTEL, EMTK, JSMR, RAJA, WIFI
// =========================================================================
var s4 = app.project.items.addComp("S4_TujuhLainDicoret", EC.W, EC.H, 1, 2.06, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperDark);

var s4Pill = addLabelPill(s4, "SmallCapPill", C_CARD_SLATE, 344, 238, 520, 56, 0, 0.10, -32, 2.06);
s4Pill.property("Transform").property("Z Rotation").setValue(-0.6);
var s4PillT = make3DTxt(s4, "MSCI SMALL CAP  ·  KELUAR", {
  x: 344, y: 249, size: 26, style: "Bold", tracking: -4, color: C_MUTED_LIGHT, rot: -0.6, center: true
}, -6);
EC.animSnap(s4PillT, 0.10, 0.14, -32, 0, 100);

var s4H1 = make3DTxt(s4, "7 SAHAM LAIN", {
  x: 82, y: 416, size: 116, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6
}, -12);
EC.animSnap(s4H1, 0.36, 0.16, -24, 0, 114);
EC.addLineBoil(s4H1, 2.8, 22, 10);

var s4H2 = make3DTxt(s4, "IKUT DICORET", {
  x: 80, y: 600, size: 116, style: "Bold", tracking: -46, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s4H2, 1.20, 0.18, 0, 0, 124);
EC.addGlow(s4H2, 58, 46, 0.70);
EC.addLineBoil(s4H2, 3.2, 22, 10);

// Cream Ticker Board listing all 7 Small Cap removals
var s4Card = addLabelPill(s4, "TickerCard", EC.COLOR.CREAM, 540, 816, 916, 214, -12, 0.48, -52, 2.06);
s4Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s4Row1 = make3DTxt(s4, "AVIA  ·  CTRA  ·  MTEL  ·  EMTK", {
  x: 540, y: 786, size: 44, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: -0.6, center: true
}, -18);
EC.animSnap(s4Row1, 0.52, 0.14, -24, 0, 104);

var s4Row2 = make3DTxt(s4, "JSMR  ·  RAJA  ·  WIFI", {
  x: 540, y: 878, size: 46, style: "Bold", tracking: -10, color: EC.COLOR.ORANGE, rot: -0.6, center: true
}, -18);
EC.animSnap(s4Row2, 0.80, 0.16, 24, 0, 108);

// Props: Scissors cutting paper hero left + Red X stamp right (clean side margins)
var s4Scis = s4.layers.add(pScissors);
EC.addRostrumDrop3D(s4Scis, 0.12, 0.40, [-40, 1410, -300], [386, 1388, -118], 52, 44, -14, -3.5, true, -24);
addTapePin(s4, 386, 1214, -132, 62, -10, 0.44);

var s4Stamp = s4.layers.add(pRedX);
EC.addRostrumDrop3D(s4Stamp, 1.18, 1.44, [1080, 1465, -280], [776, 1430, -104], 44, 36, 16, 5.0, true, -22);

EC.addForegroundScrap(s4, gScrapOrg, 985, 1805, -20, 22);
EC.add3DCamera(s4, 2.06, [575, 955, -1485], [500, 972, -1360], 1.20);

// =========================================================================
// SCENE 5 (10.38 - 13.10s | active 10.38 - 12.88s = 2.50s):
//   "Sisa cuma tujuh saham, efektif 1 Desember."
// Whisper (local = main - 10.38): sisa 10.44 (0.06), cuma 10.58 (0.20),
//   7 10.78 (0.40), efektif 11.68 (1.30), 1 Desember 12.06-12.22 (1.68)
// Required screen text: "SISA 7 SAHAM · EFEKTIF 1 DES 2026"
// =========================================================================
var s5 = app.project.items.addComp("S5_SisaTujuhSaham", EC.W, EC.H, 1, 2.78, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

var s5TopP = addLabelPill(s5, "SisaPill", C_CARD_DARK, 540, 238, 804, 58, 0, 0.06, -32, 2.78);
s5TopP.property("Transform").property("Z Rotation").setValue(-0.5);
var s5TopT = make3DTxt(s5, "SISA 7 SAHAM  ·  EFEKTIF 1 DES 2026", {
  x: 540, y: 249, size: 28, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.5, center: true
}, -6);
EC.animSnap(s5TopT, 0.06, 0.14, -32, 0, 100);

var s5Lead = make3DTxt(s5, "SISA CUMA", {
  x: 84, y: 376, size: 70, style: "Bold", tracking: -28, color: EC.COLOR.MUTED, rot: -0.4
}, 0);
EC.animSnap(s5Lead, 0.06, 0.16, -24, 0, 104);

var s5HL = s5.layers.add(gHighlight);
EC.set3DPlane(s5HL, 456, 526, 6);
s5HL.property("Transform").property("Scale").setValue([148, 130, 100]);
EC.animLinearReveal(s5HL, 0.44, 0.80, 270);
EC.addLineBoil(s5HL, 2.8, 20, 10);

var s5Seven = make3DTxt(s5, "7 SAHAM", {
  x: 78, y: 564, size: 164, style: "Bold", tracking: -56, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s5Seven, 0.40, 0.18, 0, 0, 124);
EC.addLineBoil(s5Seven, 3.2, 22, 10);

// Shrinking Index Dossier Card (18 awal 2026 -> 9 -> 7 saham)
var s5Card = addLabelPill(s5, "ShrinkCard", C_CARD_DARK, 540, 774, 916, 196, -12, 0.48, -48, 2.78);
s5Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s5CTag = make3DTxt(s5, "ANGGOTA MSCI INDONESIA INDEX (STANDARD)", {
  x: 540, y: 734, size: 28, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -0.6, center: true
}, -18);
EC.animSnap(s5CTag, 0.48, 0.14, -24, 0, 100);

var s5CVal = make3DTxt(s5, "18 (AWAL 2026)   →   9   →   7 SAHAM", {
  x: 540, y: 826, size: 44, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s5CVal, 0.60, 0.16, 0, 12, 110);

// Effective Date Stamp Card (snaps on "efektif" 1.30s -> "1 Desember" 1.68s)
var s5EffP = addLabelPill(s5, "EffPill", C_TEAL, 540, 990, 776, 106, -12, 1.30, -44, 2.78);
s5EffP.property("Transform").property("Z Rotation").setValue(0.8);
var s5EffT = make3DTxt(s5, "EFEKTIF  1 DESEMBER 2026", {
  x: 540, y: 1008, size: 44, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: 0.8, center: true
}, -18);
EC.animSnap(s5EffT, 1.30, 0.16, 0, 0, 114);

var s5UL = s5.layers.add(gUnderline);
EC.set3DPlane(s5UL, 608, 1054, -22, 86);
EC.animLinearReveal(s5UL, 1.68, 2.00, 270);

// Props: Index Clipboard left + Hourglass Deadline right
var s5Clip = s5.layers.add(pClipboard);
EC.addRostrumDrop3D(s5Clip, 0.34, 0.62, [-80, 1455, -320], [356, 1422, -114], 54, 48, -14, -3.5, false, -24);
addTapePin(s5, 356, 1236, -128, 66, -10, 0.66);

var s5Hour = s5.layers.add(pHourglass);
EC.addRostrumDrop3D(s5Hour, 1.66, 1.94, [1120, 1450, -300], [816, 1420, -108], 50, 42, 12, 3.0, false, -24);

EC.addForegroundScrap(s5, gScrapCream, 90, 1810, 18, 20);
EC.add3DCamera(s5, 2.78, [505, 945, -1485], [575, 972, -1355], 0.40);

// =========================================================================
// SCENE 6 (12.88 - 15.96s | active 13.10 - 15.72s = 2.62s):
//   "Yang dicoret delapan saham, bukan seluruh pasar."
// Whisper (local = main - 12.88): Yang dicoret 13.24 (0.36), 8 13.98 (1.10),
//   bukan 14.64 (1.76), seluruh pasar 14.92-15.26 (2.04)
// Key explanatory comparison board: 8 MSCI stocks vs entire IDX market!
// =========================================================================
var s6 = app.project.items.addComp("S6_BukanSeluruhPasar", EC.W, EC.H, 1, 3.14, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

var s6Pill = addLabelPill(s6, "WhyPill", C_CARD_SLATE, 376, 238, 584, 56, 0, 0.24, -32, 3.14);
s6Pill.property("Transform").property("Z Rotation").setValue(-0.6);
var s6PillT = make3DTxt(s6, "KENAPA IHSG BISA BEDA ARAH?", {
  x: 376, y: 249, size: 26, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -0.6, center: true
}, -6);
EC.animSnap(s6PillT, 0.24, 0.14, -32, 0, 100);

// Left Card (Dark Slate): YANG DICORET -> 8 SAHAM MSCI
var s6CardL = addLabelPill(s6, "CardEight", C_CARD_SLATE, 304, 628, 444, 514, -10, 0.36, -48, 3.14);
s6CardL.property("Transform").property("Z Rotation").setValue(-1.2);

var s6LTag = make3DTxt(s6, "YANG DICORET", {
  x: 304, y: 446, size: 32, style: "Bold", tracking: -4, color: C_MUTED_LIGHT, rot: -1.2, center: true
}, -16);
EC.animSnap(s6LTag, 0.36, 0.14, -24, 0, 100);

var s6LNum = make3DTxt(s6, "8", {
  x: 304, y: 626, size: 170, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.2, center: true
}, -18);
EC.animSnap(s6LNum, 1.10, 0.18, 0, 0, 128);
EC.addGlow(s6LNum, 58, 46, 0.72);
EC.addLineBoil(s6LNum, 3.2, 22, 10);

var s6LLbl = make3DTxt(s6, "SAHAM MSCI", {
  x: 304, y: 722, size: 46, style: "Bold", tracking: -14, color: EC.COLOR.CREAM, rot: -1.2, center: true
}, -16);
EC.animSnap(s6LLbl, 1.18, 0.14, 0, 12, 108);

var s6LSub = make3DTxt(s6, "Hanya anggota indeks", {
  x: 304, y: 810, size: 28, font: "URW Bookman", style: "Light Italic", color: C_MUTED_LIGHT, rot: -1.2, center: true
}, -16);
EC.animSnap(s6LSub, 1.24, 0.14, 0, 10, 100);

// Right Card (Teal): BUKAN SELURUH PASAR
var s6CardR = addLabelPill(s6, "CardPasar", C_TEAL, 776, 638, 444, 514, -10, 1.76, 48, 3.14);
s6CardR.property("Transform").property("Z Rotation").setValue(1.2);

var s6RTag = make3DTxt(s6, "BUKAN", {
  x: 776, y: 468, size: 44, style: "Bold", tracking: -10, color: EC.COLOR.ORANGE, rot: 1.2, center: true
}, -16);
EC.animSnap(s6RTag, 1.76, 0.14, 24, 0, 114);

var s6R1 = make3DTxt(s6, "SELURUH", {
  x: 776, y: 602, size: 74, style: "Bold", tracking: -28, color: EC.COLOR.CREAM, rot: 1.2, center: true
}, -16);
EC.animSnap(s6R1, 2.04, 0.16, 0, 14, 118);
EC.addLineBoil(s6R1, 2.8, 22, 10);

var s6R2 = make3DTxt(s6, "PASAR", {
  x: 776, y: 744, size: 96, style: "Bold", tracking: -36, color: EC.COLOR.CREAM, rot: 1.2, center: true
}, -18);
EC.animSnap(s6R2, 2.24, 0.16, 0, 14, 120);
EC.addLineBoil(s6R2, 3.0, 22, 10);

var s6RSub = make3DTxt(s6, "IHSG = ratusan emiten RI", {
  x: 776, y: 836, size: 28, font: "URW Bookman", style: "Light Italic", color: C_TEAL_LIGHT, rot: 1.2, center: true
}, -16);
EC.animSnap(s6RSub, 2.30, 0.14, 0, 10, 100);

// Hand-drawn compare arrows bridging the two cards
var s6Arr = s6.layers.add(gArrows);
EC.set3DPlane(s6Arr, 540, 964, -18, 72);
EC.animLinearReveal(s6Arr, 1.82, 2.18, 270);

// Props: Scissors left (cut subset) + Index Clipboard right (full market index) — clean side margins
var s6Scis = s6.layers.add(pScissors);
EC.addRostrumDrop3D(s6Scis, 1.08, 1.36, [-40, 1455, -300], [362, 1430, -112], 50, 42, -14, -4.0, true, -24);

var s6Clip = s6.layers.add(pClipboard);
EC.addRostrumDrop3D(s6Clip, 2.04, 2.32, [1060, 1455, -300], [734, 1430, -108], 50, 42, 14, 3.5, true, -24);

EC.addForegroundScrap(s6, gScrapOrg, 86, 1810, 20, 22);
EC.add3DCamera(s6, 3.14, [575, 955, -1485], [500, 975, -1350], 1.76);

// =========================================================================
// SCENE 7 (15.72 - 18.56s | active 15.96 - 18.56s = 2.60s):
//   "IHSG sempat jatuh di bawah 5.000 awal November,"
// Whisper (local = main - 15.72): IHSG 16.06 (0.34), sempat 16.44 (0.72),
//   jatuh 16.74 (1.02), 5.000 17.22 (1.50), awal November 17.68 (1.96)
// Data from review.md: IHSG 3 Nov 2026 tutup 4.904,29 (-3,78%), terendah 52 minggu
// =========================================================================
var s7 = app.project.items.addComp("S7_IHSGJatuh5000", EC.W, EC.H, 1, 2.90, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7TopP = addLabelPill(s7, "NovPill", C_CARD_DARK, 354, 238, 540, 56, 0, 0.24, -32, 2.90);
s7TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s7TopT = make3DTxt(s7, "JEJAK IHSG  ·  AWAL NOVEMBER", {
  x: 354, y: 249, size: 26, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s7TopT, 0.24, 0.14, -32, 0, 100);

var s7Lead = make3DTxt(s7, "IHSG SEMPAT JATUH", {
  x: 82, y: 382, size: 78, style: "Bold", tracking: -32, color: EC.COLOR.MUTED, rot: -0.4
}, 0);
EC.animSnap(s7Lead, 0.34, 0.16, -24, 0, 106);

var s7Five = make3DTxt(s7, "< 5.000", {
  x: 78, y: 574, size: 168, style: "Bold", tracking: -56, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s7Five, 1.50, 0.18, 0, 0, 126);
EC.addLineBoil(s7Five, 3.2, 22, 10);

var s7Oval = s7.layers.add(gOvalOrange);
EC.set3DPlane(s7Oval, 412, 520, -22);
s7Oval.property("Transform").property("Scale").setValue([108, 76, 100]);
EC.animRadialReveal(s7Oval, 1.54, 1.90, 245);
EC.addLineBoil(s7Oval, 3.4, 20, 10);

// Dark Data Dossier Card: IHSG 4.904 (3 NOV)
var s7Card = addLabelPill(s7, "DropCard", C_CARD_DARK, 540, 874, 916, 336, -12, 1.02, -52, 2.90);
s7Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s7CTop = make3DTxt(s7, "TUTUP 3 NOV 2026  ·  TERENDAH 52 MINGGU", {
  x: 540, y: 766, size: 28, style: "Bold", tracking: -4, color: C_MUTED_LIGHT, rot: -0.6, center: true
}, -18);
EC.animSnap(s7CTop, 1.02, 0.14, -24, 0, 100);

var s7CVal = make3DTxt(s7, "IHSG 4.904", {
  x: 540, y: 908, size: 116, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s7CVal, 1.50, 0.18, 0, 0, 118);
EC.addLineBoil(s7CVal, 2.8, 22, 10);

var s7CSub = make3DTxt(s7, "−3,78% HARIAN  ·  DI BAWAH 5.000", {
  x: 540, y: 994, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.ORANGE, rot: -0.6, center: true
}, -18);
EC.animSnap(s7CSub, 1.96, 0.16, -24, 0, 106);

// Props: Red Arrow Down hero right + Index Clipboard left
var s7Down = s7.layers.add(pArrowDown);
EC.addRostrumDrop3D(s7Down, 0.90, 1.18, [1100, 1445, -340], [752, 1412, -120], 60, 52, 12, 3.0, false, -26);

var s7Clip = s7.layers.add(pClipboard);
EC.addRostrumDrop3D(s7Clip, 1.50, 1.78, [-40, 1500, -280], [358, 1470, -100], 46, 40, -14, -4.0, false, -22);

EC.addForegroundScrap(s7, gScrapCream, 985, 1815, 20, 20);
EC.add3DCamera(s7, 2.90, [505, 950, -1485], [572, 970, -1355], 1.50);

// =========================================================================
// SCENE 8 (18.56 - 21.34s | active 18.56 - 21.10s = 2.54s):
//   "lalu mantul 2,66 persen di hari pengumuman."
// Whisper (local = main - 18.56): lalu 18.60 (0.04), mantul 18.70 (0.14),
//   2,66 19.06 (0.50), pengumuman 20.52 (1.96)
// Required screen text: "IHSG 4.904 (3 NOV) → +2,66% (12 NOV)"
// HARD BOUNDARY: Mentions timing ONLY ("DI HARI PENGUMUMAN"), never claims MSCI caused rebound!
// =========================================================================
var s8 = app.project.items.addComp("S8_MantulPengumuman", EC.W, EC.H, 1, 2.84, EC.FPS);
s8.motionBlur = true;
make3DBG(s8, fPaperDark);

var s8Pill = addLabelPill(s8, "RebPill", C_TEAL, 366, 238, 564, 56, 0, 0.14, -32, 2.84);
s8Pill.property("Transform").property("Z Rotation").setValue(-0.6);
var s8PillT = make3DTxt(s8, "DI HARI PENGUMUMAN  ·  12 NOV", {
  x: 366, y: 249, size: 26, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s8PillT, 0.14, 0.14, -32, 0, 100);

var s8Lead = make3DTxt(s8, "LALU MANTUL", {
  x: 84, y: 378, size: 80, style: "Bold", tracking: -32, color: C_MUTED_LIGHT, rot: -0.4
}, 0);
EC.animSnap(s8Lead, 0.14, 0.16, -24, 0, 106);

var s8HL = s8.layers.add(gHighlight);
EC.set3DPlane(s8HL, 444, 530, 6);
s8HL.property("Transform").property("Scale").setValue([146, 130, 100]);
EC.animLinearReveal(s8HL, 0.56, 0.92, 270);

var s8Pct = make3DTxt(s8, "+2,66%", {
  x: 78, y: 568, size: 168, style: "Bold", tracking: -56, color: C_GREEN_MINT, rot: -1.0
}, -18);
EC.animSnap(s8Pct, 0.50, 0.18, 0, 0, 126);
EC.addGlow(s8Pct, 58, 48, 0.70);
EC.addLineBoil(s8Pct, 3.2, 22, 10);

// Comparison Chart Card: IHSG 4.904 (3 NOV) -> +2,66% (12 NOV)
var s8Card = addLabelPill(s8, "ChartCard", C_CARD_SLATE, 540, 902, 916, 434, -12, 0.42, -52, 2.84);
s8Card.property("Transform").property("Z Rotation").setValue(-0.5);

var s8CH = make3DTxt(s8, "IHSG 4.904 (3 NOV)  →  +2,66% (12 NOV)", {
  x: 540, y: 734, size: 32, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -0.5, center: true
}, -18);
EC.animSnap(s8CH, 0.42, 0.14, -24, 0, 100);

// Axis line inside card (y=1016)
addLabelPill(s8, "AxisS8", C_CARD_DARK, 540, 1016, 804, 6, -15, 0.48, 0, 2.84);

// Bar 1 (Left, Orange): 4.904 (3 NOV) -> height 94px (bottom=1016, top=922, cy=969)
var s8B1 = addLabelPill(s8, "Bar3Nov", EC.COLOR.ORANGE, 336, 969, 214, 94, -16, 0.50, 0, 2.84);
EC.animSnap(s8B1, 0.50, 0.16, 0, 40, 100);
var s8V1 = make3DTxt(s8, "4.904", {
  x: 336, y: 896, size: 48, style: "Bold", tracking: -16, color: EC.COLOR.ORANGE, center: true
}, -20);
EC.animSnap(s8V1, 0.50, 0.16, 0, 20, 112);
var s8L1 = make3DTxt(s8, "3 NOV 2026", {
  x: 336, y: 1068, size: 28, style: "Bold", tracking: -4, color: C_MUTED_LIGHT, center: true
}, -20);
EC.animSnap(s8L1, 0.50, 0.14, 0, 10, 100);

// Bar 2 (Right, Mint/Teal): 5.250,90 (+2,66%) -> height 164px (bottom=1016, top=852, cy=934)
var s8B2 = addLabelPill(s8, "Bar12Nov", C_TEAL, 744, 934, 214, 164, -16, 1.30, 0, 2.84);
EC.animSnap(s8B2, 1.30, 0.20, 0, 80, 100);
var s8V2 = make3DTxt(s8, "5.250 (+2,66%)", {
  x: 744, y: 826, size: 40, style: "Bold", tracking: -12, color: C_GREEN_MINT, center: true
}, -20);
EC.animSnap(s8V2, 1.30, 0.16, 0, 20, 114);
var s8L2 = make3DTxt(s8, "12 NOV (PENGUMUMAN)", {
  x: 744, y: 1068, size: 26, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, center: true
}, -20);
EC.animSnap(s8L2, 1.96, 0.14, 0, 10, 100);

// Props: Red Arrow Down small left + Green Arrow Up hero right
var s8Down = s8.layers.add(pArrowDown);
EC.addRostrumDrop3D(s8Down, 0.22, 0.48, [-80, 1510, -280], [312, 1480, -98], 44, 36, -14, -4.0, true, -20);

var s8Up = s8.layers.add(pArrowUp);
EC.addRostrumDrop3D(s8Up, 0.34, 0.62, [1100, 1455, -340], [754, 1418, -120], 60, 52, 12, 2.5, true, -26);

EC.addForegroundScrap(s8, gScrapOrg, 90, 1810, 20, 20);
EC.add3DCamera(s8, 2.84, [572, 955, -1485], [505, 970, -1355], 0.50);

// =========================================================================
// SCENE 9 (21.10 - 24.92s | active 21.34 - 24.70s = 3.36s):
//   "Tapi ancaman besarnya belum lewat: MSCI lagi konsultasi nurunin..."
// CRITICAL AI-016 LESSON: S8 film burn finishes at 21.34s (local 0.24s).
//   Headline ("TAPI ANCAMAN") + primary prop (hourglass-deadline) FINISH landing by
//   local 0.38s (21.48s Main) — 0.18s BEFORE Whisper "Tapi" (21.66s)!
// Whisper (local = main - 21.10): Tapi 21.66 (0.56), ancaman 22.08 (0.98),
//   belum lewat 22.64 (1.54), MSCI 23.52 (2.42), konsultasi 24.16 (3.06)
// =========================================================================
var s9 = app.project.items.addComp("S9_TapiAncamanBesar", EC.W, EC.H, 1, 3.88, EC.FPS);
s9.motionBlur = true;
make3DBG(s9, fPaperCream);

// ALREADY LANDED BEFORE "Tapi" (21.66s = local 0.56s)!
var s9Pill = addLabelPill(s9, "RiskPill", C_CARD_DARK, 356, 238, 544, 56, 0, 0.12, -24, 3.88);
s9Pill.property("Transform").property("Z Rotation").setValue(-0.6);
var s9PillT = make3DTxt(s9, "RISIKO BERIKUTNYA  ·  MSCI", {
  x: 356, y: 249, size: 26, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s9PillT, 0.12, 0.14, -24, 0, 100);

var s9Tapi = make3DTxt(s9, "TAPI ANCAMAN", {
  x: 82, y: 404, size: 102, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s9Tapi, 0.14, 0.16, 0, 12, 112);
EC.addLineBoil(s9Tapi, 2.8, 22, 10);

var s9Besar = make3DTxt(s9, "BESARNYA", {
  x: 82, y: 586, size: 102, style: "Bold", tracking: -42, color: EC.COLOR.MUTED, rot: -0.6
}, -10);
EC.animSnap(s9Besar, 0.98, 0.16, -24, 0, 108);

var s9Belum = make3DTxt(s9, "BELUM LEWAT.", {
  x: 80, y: 768, size: 112, style: "Bold", tracking: -44, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s9Belum, 1.54, 0.18, 0, 0, 122);
EC.addLineBoil(s9Belum, 3.2, 22, 10);

// Dark Dossier Card snaps on "MSCI" (2.42s) -> "konsultasi" (3.06s)
var s9Card = addLabelPill(s9, "KonsulCard", C_CARD_DARK, 480, 974, 800, 192, -12, 2.42, -48, 3.88);
s9Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s9CKons = make3DTxt(s9, "MSCI LAGI KONSULTASI", {
  x: 480, y: 954, size: 54, style: "Bold", tracking: -16, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s9CKons, 3.06, 0.16, 0, 0, 114);

var s9CSub = make3DTxt(s9, "Usulan reklasifikasi  ·  Belum diputuskan", {
  x: 480, y: 1032, size: 30, font: "URW Bookman", style: "Light Italic", color: C_TEAL_LIGHT, rot: -0.6, center: true
}, -18);
EC.animSnap(s9CSub, 3.12, 0.14, -16, 0, 100);

// Props: Hourglass ALREADY LANDED right by local 0.38s (21.48s Main — BEFORE "Tapi" 21.66s!) + Clipboard left on "konsultasi"
var s9Hour = s9.layers.add(pHourglass);
EC.addRostrumDrop3D(s9Hour, 0.10, 0.38, [1080, 1435, -280], [790, 1390, -118], 56, 48, 12, 3.0, false, -20);

var s9Clip = s9.layers.add(pClipboard);
EC.addRostrumDrop3D(s9Clip, 3.04, 3.32, [-80, 1480, -300], [336, 1445, -104], 52, 46, -14, -3.5, false, -24);

EC.addForegroundScrap(s9, gScrapCream, 90, 1810, -18, 20);
EC.add3DCamera(s9, 3.88, [505, 945, -1485], [575, 975, -1355], 1.54);

// =========================================================================
// SCENE 10 (24.70 - 28.22s | active 24.92 - 28.22s = 3.30s):
//   "...Indonesia ke Standalone, putusannya Juni 2027."
// Whisper (local = main - 24.70): Indonesia 24.98 (0.28), Standalone 25.48 (0.78),
//   putusannya 25.94 (1.24), Juni 26.80 (2.10), 2027 27.04 (2.34)
// Required screen text: "STANDALONE? PUTUSAN JUN 2027"
// HARD BOUNDARY: Explicitly framed as active consultation; Indonesia remains Emerging Market!
// =========================================================================
var s10 = app.project.items.addComp("S10_StandaloneJun2027", EC.W, EC.H, 1, 3.58, EC.FPS);
s10.motionBlur = true;
make3DBG(s10, fPaperDark);

var s10TopP = addLabelPill(s10, "StatPill", C_TEAL, 540, 238, 840, 56, 0, 0.24, -32, 3.58);
s10TopP.property("Transform").property("Z Rotation").setValue(-0.5);
var s10TopT = make3DTxt(s10, "USULAN KONSULTASI  ·  MASIH EMERGING MARKET", {
  x: 540, y: 249, size: 25, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.5, center: true
}, -6);
EC.animSnap(s10TopT, 0.24, 0.14, -32, 0, 100);

var s10Lead = make3DTxt(s10, "INDONESIA KE", {
  x: 84, y: 382, size: 74, style: "Bold", tracking: -30, color: C_MUTED_LIGHT, rot: -0.4
}, 0);
EC.animSnap(s10Lead, 0.28, 0.16, -24, 0, 106);

var s10Stand = make3DTxt(s10, "STANDALONE?", {
  x: 540, y: 566, size: 112, style: "Bold", tracking: -44, color: EC.COLOR.ORANGE, rot: -1.0, center: true
}, -18);
EC.animSnap(s10Stand, 0.78, 0.18, 0, 0, 124);
EC.addGlow(s10Stand, 58, 48, 0.72);
EC.addLineBoil(s10Stand, 3.4, 22, 10);

var s10Oval = s10.layers.add(gOvalOrange);
EC.set3DPlane(s10Oval, 540, 522, -24);
s10Oval.property("Transform").property("Scale").setValue([142, 74, 100]);
EC.animRadialReveal(s10Oval, 0.82, 1.20, 245);
EC.addLineBoil(s10Oval, 3.4, 20, 10);

// Cream Deadline Card: PUTUSAN JUN 2027
var s10Card = addLabelPill(s10, "JunCard", EC.COLOR.CREAM, 540, 822, 916, 256, -12, 1.24, -54, 3.58);
s10Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s10CTag = make3DTxt(s10, "PUTUSAN FINAL PALING LAMBAT", {
  x: 540, y: 760, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.MUTED, rot: -0.6, center: true
}, -18);
EC.animSnap(s10CTag, 1.24, 0.14, -24, 0, 100);

var s10Jun = make3DTxt(s10, "JUNI 2027", {
  x: 540, y: 904, size: 116, style: "Bold", tracking: -44, color: EC.COLOR.INK, rot: -0.6, center: true
}, -18);
EC.animSnap(s10Jun, 2.10, 0.18, 0, 0, 122);
EC.addLineBoil(s10Jun, 3.0, 22, 10);

// Exact required text readout strip
var s10Strip = make3DTxt(s10, "STANDALONE?  PUTUSAN JUN 2027", {
  x: 540, y: 1022, size: 32, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, center: true
}, 0);
EC.animSnap(s10Strip, 2.34, 0.14, -24, 0, 104);

// Props: Hourglass hero left + Red X Stamp right
var s10Hour = s10.layers.add(pHourglass);
EC.addRostrumDrop3D(s10Hour, 1.26, 1.54, [-80, 1455, -340], [342, 1418, -120], 58, 50, -12, -2.5, true, -26);

var s10Stamp = s10.layers.add(pRedX);
EC.addRostrumDrop3D(s10Stamp, 2.10, 2.38, [1060, 1480, -280], [756, 1445, -104], 46, 38, 14, 4.5, true, -22);

EC.addForegroundScrap(s10, gScrapOrg, 985, 1810, -20, 22);
EC.add3DCamera(s10, 3.58, [575, 955, -1485], [500, 972, -1350], 0.78);

// =========================================================================
// SCENE 11 (28.22 - 31.88s | active 28.22 - 31.64s = 3.42s):
//   "Kalau jadi, dana pasif 4,5 miliar dolar bisa keluar."
// Whisper (local = main - 28.22): Kalau jadi 28.32 (0.10), dana pasif 29.26 (1.04),
//   4,5 29.84 (1.62), miliar dolar 30.50 (2.28), bisa keluar 31.04 (2.82)
// Required screen text: "DANA PASIF ~US$4,5 M"
// HARD BOUNDARY: Explicitly labeled "PERKIRAAN BANK INVESTASI" (not official MSCI figure)!
// =========================================================================
var s11 = app.project.items.addComp("S11_DanaPasif45M", EC.W, EC.H, 1, 3.72, EC.FPS);
s11.motionBlur = true;
make3DBG(s11, fPaperCream);

var s11TopP = addLabelPill(s11, "CondPill", C_CARD_DARK, 366, 238, 564, 56, 0, 0.10, -32, 3.72);
s11TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s11TopT = make3DTxt(s11, "SKENARIO  ·  KALAU DOWNGRADE JADI", {
  x: 366, y: 249, size: 25, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s11TopT, 0.10, 0.14, -32, 0, 100);

var s11Kalau = make3DTxt(s11, "Kalau jadi,", {
  x: 84, y: 368, size: 64, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s11Kalau, 0.10, 0.14, -22, 0, 100);

var s11Dana = make3DTxt(s11, "DANA PASIF", {
  x: 82, y: 522, size: 108, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -0.6
}, -12);
EC.animSnap(s11Dana, 1.04, 0.16, -24, 0, 114);
EC.addLineBoil(s11Dana, 2.8, 22, 10);

var s11HL = s11.layers.add(gHighlight);
EC.set3DPlane(s11HL, 462, 676, 6);
s11HL.property("Transform").property("Scale").setValue([156, 134, 100]);
EC.animLinearReveal(s11HL, 1.66, 2.02, 270);
EC.addLineBoil(s11HL, 2.8, 20, 10);

var s11Amt = make3DTxt(s11, "~US$4,5 M", {
  x: 78, y: 718, size: 158, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.0
}, -18);
EC.animSnap(s11Amt, 1.62, 0.18, 0, 0, 126);
EC.addLineBoil(s11Amt, 3.4, 22, 10);

// Explicit investment bank estimate attribution pill (snaps on "miliar dolar" 2.28s)
var s11EstP = addLabelPill(s11, "EstPill", C_CARD_DARK, 480, 848, 796, 72, -12, 2.28, -44, 3.72);
s11EstP.property("Transform").property("Z Rotation").setValue(-0.6);
var s11EstT = make3DTxt(s11, "4,5 MILIAR DOLAR  ·  PERKIRAAN BANK INVESTASI", {
  x: 480, y: 859, size: 26, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s11EstT, 2.28, 0.16, -44, 0, 106);

// Orange impact badge: BISA KELUAR (snaps on 2.82s)
var s11OutP = addLabelPill(s11, "KeluarPill", EC.COLOR.ORANGE, 366, 1004, 568, 126, -12, 2.82, -48, 3.72);
s11OutP.property("Transform").property("Z Rotation").setValue(0.8);
var s11OutT = make3DTxt(s11, "BISA KELUAR", {
  x: 366, y: 1034, size: 74, style: "Bold", tracking: -28, color: EC.COLOR.INK, rot: 0.8, center: true
}, -18);
EC.animSnap(s11OutT, 2.82, 0.16, 0, 0, 120);
EC.addLineBoil(s11OutT, 3.0, 22, 10);

// Props: Red Arrow Down hero right (outflow) + Hourglass left (deadline pressure)
var s11Down = s11.layers.add(pArrowDown);
EC.addRostrumDrop3D(s11Down, 1.68, 1.96, [1100, 1445, -340], [780, 1412, -120], 60, 52, 12, 3.0, false, -26);

var s11Hour = s11.layers.add(pHourglass);
EC.addRostrumDrop3D(s11Hour, 2.82, 3.10, [-80, 1475, -300], [318, 1445, -106], 52, 44, -14, -3.5, false, -24);

EC.addForegroundScrap(s11, gScrapCream, 90, 1815, 18, 20);
EC.add3DCamera(s11, 3.72, [505, 945, -1485], [575, 972, -1355], 1.62);

// =========================================================================
// SCENE 12 (31.64 - 34.00s | active 31.88 - 34.00s = 2.12s):
//   "Menurut lu, IHSG bertahan?"
// Whisper (local = main - 31.64): Menurut lu 32.08 (0.44),
//   IHSG 32.74 (1.10), bertahan 33.06-33.44 (1.42)
// =========================================================================
var s12 = app.project.items.addComp("S12_IHSGBertahan", EC.W, EC.H, 1, 2.42, EC.FPS);
s12.motionBlur = true;
make3DBG(s12, fPaperDark);

// Top factual recap strip
var s12RecapP = addLabelPill(s12, "RecapPill", C_CARD_SLATE, 540, 264, 892, 60, 0, 0.24, -36, 2.42);
s12RecapP.property("Transform").property("Z Rotation").setValue(-0.5);
var s12RecapT = make3DTxt(s12, "8 DICORET  ·  STANDALONE? JUN 2027  ·  ~US$4,5 M", {
  x: 540, y: 275, size: 26, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -0.5, center: true
}, -6);
EC.animSnap(s12RecapT, 0.24, 0.14, -36, 0, 100);

// Conversational Closing Question (baselines 452, 642, 852 — generous >= 1.9x spacing!)
var s12Q1 = make3DTxt(s12, "MENURUT LU,", {
  x: 540, y: 452, size: 100, style: "Bold", tracking: -42, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -12);
EC.animSnap(s12Q1, 0.44, 0.16, 0, 16, 114);
EC.addLineBoil(s12Q1, 2.8, 22, 10);

var s12Q2 = make3DTxt(s12, "IHSG", {
  x: 540, y: 642, size: 138, style: "Bold", tracking: -48, color: EC.COLOR.LAVENDER, rot: -0.6, center: true
}, -14);
EC.animSnap(s12Q2, 1.10, 0.16, 0, 16, 118);
EC.addLineBoil(s12Q2, 2.8, 22, 10);

var s12QPill = addLabelPill(s12, "CtaPill", EC.COLOR.ORANGE, 540, 816, 824, 150, -14, 1.38, 0, 2.42);
s12QPill.property("Transform").property("Z Rotation").setValue(-1.0);

var s12Q3 = make3DTxt(s12, "BERTAHAN?", {
  x: 540, y: 852, size: 102, style: "Bold", tracking: -40, color: EC.COLOR.INK, rot: -1.0, center: true
}, -20);
EC.animSnap(s12Q3, 1.42, 0.18, 0, 0, 124);
EC.addLineBoil(s12Q3, 3.2, 22, 10);

var s12UL = s12.layers.add(gUnderline);
EC.set3DPlane(s12UL, 540, 926, -22, 116);
EC.animLinearReveal(s12UL, 1.44, 1.82, 270);
EC.addLineBoil(s12UL, 3.0, 18, 10);

// Bookend Props: Red Arrow Down left vs Green Arrow Up right + Hourglass center-bottom accent
var s12Down = s12.layers.add(pArrowDown);
EC.addRostrumDrop3D(s12Down, 0.20, 0.48, [-80, 1430, -300], [312, 1395, -112], 54, 46, -14, -4.5, true, -24);

var s12Up = s12.layers.add(pArrowUp);
EC.addRostrumDrop3D(s12Up, 0.28, 0.56, [1100, 1430, -300], [768, 1395, -114], 54, 46, 14, 4.5, true, -24);

var s12Hour = s12.layers.add(pHourglass);
EC.addRostrumDrop3D(s12Hour, 1.42, 1.68, [540, 1740, -240], [540, 1540, -94], 42, 34, -8, -1.5, true, -20);

EC.addForegroundScrap(s12, gScrapOrg, 985, 1815, -20, 20);
EC.addForegroundScrap(s12, gScrapCream, 85, 1825, 16, 20);
EC.add3DCamera(s12, 2.42, [510, 950, -1485], [570, 970, -1370], 1.42);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 34.00s) — 12 Scenes, 11 Varied Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Verified bottom -> top stacking order (last added = top of stack) for every overlap pair:
// Overlaps: l1>l2, l3>l4, l6>l5, l6>l7, l8>l9, l10>l9, l12>l11
var l11 = main.layers.add(s11); l11.startTime = 28.22; l11.inPoint = 28.22; l11.outPoint = 31.88;
var l12 = main.layers.add(s12); l12.startTime = 31.64; l12.inPoint = 31.64; l12.outPoint = 34.00;
var l9  = main.layers.add(s9);  l9.startTime  = 21.10; l9.inPoint  = 21.10; l9.outPoint  = 24.92;
var l10 = main.layers.add(s10); l10.startTime = 24.70; l10.inPoint = 24.70; l10.outPoint = 28.22;
var l8  = main.layers.add(s8);  l8.startTime  = 18.56; l8.inPoint  = 18.56; l8.outPoint  = 21.34;
var l7  = main.layers.add(s7);  l7.startTime  = 15.72; l7.inPoint  = 15.72; l7.outPoint  = 18.56;
var l5  = main.layers.add(s5);  l5.startTime  = 10.38; l5.inPoint  = 10.38; l5.outPoint  = 13.10;
var l6  = main.layers.add(s6);  l6.startTime  = 12.88; l6.inPoint  = 12.88; l6.outPoint  = 15.96;
var l4  = main.layers.add(s4);  l4.startTime  = 8.38;  l4.inPoint  = 8.38;  l4.outPoint  = 10.38;
var l3  = main.layers.add(s3);  l3.startTime  = 5.06;  l3.inPoint  = 5.06;  l3.outPoint  = 8.62;
var l2  = main.layers.add(s2);  l2.startTime  = 2.02;  l2.inPoint  = 2.02;  l2.outPoint  = 5.06;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 2.26;

// 11 Varied Physical Transitions (zero consecutive repeats, 100% CPU-safe):
// 1. S1 -> S2: 3D Page Curl (315 deg, cream back)
EC.addPageCurl(l1, 2.02, 2.26, 130);

// 2. S2 -> S3: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l2, 4.86, 5.06, 78);

// 3. S3 -> S4: Analog Darkroom Film Burn (seed 37)
EC.addFilmBurnOut(l3, 8.38, 8.62, 37);

// 4. S4 -> S5: Horizontal Directional Whip Out (90 deg)
EC.addWhipOut(l4, 10.20, 10.38, 90, 95);

// 5. S5 -> S6: Serrated Paper Tear In (S6 tears OVER S5)
EC.addPaperTearIn(l6, 12.88, 13.10);

// 6. S6 -> S7: Reverse-Angle 3D Page Curl (225 deg, dark paper back)
var curlRev = l6.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(120);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(15.72, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(15.96, [-950, 2360]);

// 7. S7 -> S8: Vertical Directional Whip Out (0 deg)
EC.addWhipOut(l7, 18.38, 18.56, 0, 95);

// 8. S8 -> S9: Early Analog Darkroom Film Burn (seed 79) — finishes at 21.34s BEFORE "Tapi" (21.66s)!
EC.addFilmBurnOut(l8, 21.10, 21.34, 79);

// 9. S9 -> S10: Diagonal Editorial Paper Wipe In (45 deg, S10 wipes OVER S9)
var diagWipe = l10.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(24.70, 100);
diagWipe.property("Transition Completion").setValueAtTime(24.92, 0);

// 10. S10 -> S11: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l10, 28.02, 28.22, 78);

// 11. S11 -> S12: Serrated Paper Tear In (S12 tears OVER S11)
EC.addPaperTearIn(l12, 31.64, 31.88);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,   0.00,  2.14);
EC.addHeaderSpan(main, gHeadLight,  2.14,  5.06);
EC.addHeaderSpan(main, gHeadDark,   5.06,  8.50);
EC.addHeaderSpan(main, gHeadLight,  8.50, 10.38);
EC.addHeaderSpan(main, gHeadDark,  10.38, 12.99);
EC.addHeaderSpan(main, gHeadLight, 12.99, 15.84);
EC.addHeaderSpan(main, gHeadDark,  15.84, 18.56);
EC.addHeaderSpan(main, gHeadLight, 18.56, 21.22);
EC.addHeaderSpan(main, gHeadDark,  21.22, 24.81);
EC.addHeaderSpan(main, gHeadLight, 24.81, 28.22);
EC.addHeaderSpan(main, gHeadDark,  28.22, 31.76);
EC.addHeaderSpan(main, gHeadLight, 31.76, 34.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_FINANCE_017 EffectCraft v5 3D Cinema Stop-Motion project.");
