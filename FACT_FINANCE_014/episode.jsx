/**
 * FACT_FINANCE_014 — QRIS Statis vs Dinamis (Kenapa Nominalnya Beda?)
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/ — all new for 014):
 *   - qris-sticker-paper-sticker.png  (S1, S2, S3, S7, S8, S12)
 *   - warung-storefront-sticker.png   (S1, S4, S6, S8, S11, S12)
 *   - keypad-keys-sticker.png         (S1, S2, S4, S8, S10, S12)
 *   - checkmark-badge-sticker.png     (S1, S5, S6, S8, S10, S11)
 *   - shop-sign-sticker.png           (S3, S5, S7, S9)
 *   - sticky-note-check-sticker.png   (S9, S12)
 *
 * Locked duration: 36.00s @ 30fps, 1080x1920, 12 scenes + Main (13 comps),
 * 11 varied physical transitions, alternating Cream / Dark cotton paper backgrounds.
 * Every scene cut & text snap locked strictly to Whisper base word timestamps.
 * Dedicated Split Screen comparison in S8 (Statis kiri vs Dinamis kanan).
 * Both QRIS Dinamis & Statis framed clearly as official Bank Indonesia standards.
 * Pure-CPU safe (Gaussian blur only).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 36.0;

// Tactile paper stocks & mixed master audio
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props (strictly new for F014)
var pQrisPaper  = EC.imp(EC_A + "/props/qris-sticker-paper-sticker.png");
var pWarung     = EC.imp(EC_A + "/props/warung-storefront-sticker.png");
var pKeypad     = EC.imp(EC_A + "/props/keypad-keys-sticker.png");
var pCheck      = EC.imp(EC_A + "/props/checkmark-badge-sticker.png");
var pShopSign   = EC.imp(EC_A + "/props/shop-sign-sticker.png");
var pStickyNote = EC.imp(EC_A + "/props/sticky-note-check-sticker.png");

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
var C_GREEN_LIGHT = [0.38, 0.90, 0.56];
var C_MUTED_LIGHT = [0.78, 0.75, 0.71];
var C_CARD_DARK   = [0.07, 0.07, 0.10];
var C_CARD_SLATE  = [0.14, 0.15, 0.19];
var C_CARD_WARM   = [0.89, 0.85, 0.79];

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
// SCENE 1 (0.00 - 3.52s | active 0.00 - 3.24s): Hook — Warung vs Toko Sebelah
// HERO COVER THUMBNAIL AT t = 2.55s! Frame 0 (t=0.05s) ALREADY shows bold headline + props!
// Whisper: Scan 0.00, QRIS 0.40, warung 0.82, nominalnya 1.26, langsung 2.04, muncul 2.26
// =========================================================================
var s1 = app.project.items.addComp("S1_HookWarung", EC.W, EC.H, 1, 3.58, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

var s1TopP = addLabelPill(s1, "HookPill", C_CARD_DARK, 326, 236, 488, 56, 0, 0.00, -24, 3.58);
s1TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s1TopT = make3DTxt(s1, "SCAN QRIS · KENAPA BEDA?", {
  x: 326, y: 247, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s1TopT, 0.00, 0.14, -24, 0, 100);

// Frame 0 (t=0.05s) bold hero headline matching IG Cover ("NOMINAL MUNCUL vs KETIK SENDIRI?")
var s1H1 = make3DTxt(s1, "NOMINAL MUNCUL", {
  x: 82, y: 386, size: 94, style: "Bold", tracking: -44, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s1H1, 0.00, 0.16, 0, -10, 108);
EC.addLineBoil(s1H1, 2.8, 22, 10);

var s1H2 = make3DTxt(s1, "vs KETIK SENDIRI?", {
  x: 82, y: 520, size: 88, style: "Bold", tracking: -42, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s1H2, 0.00, 0.18, 0, -10, 110);
EC.addLineBoil(s1H2, 3.0, 22, 10);

// Hand-drawn underline sweeps on "QRIS" (0.40s)
var s1UL = s1.layers.add(gUnderline);
EC.set3DPlane(s1UL, 468, 560, -20, 118);
EC.animLinearReveal(s1UL, 0.40, 0.78, 270);
EC.addLineBoil(s1UL, 3.0, 18, 10);

// Side-by-side shop cards above the two props
var s1CardL = addLabelPill(s1, "CardWarung", C_CARD_DARK, 298, 738, 424, 212, -10, 0.00, -28, 3.58);
s1CardL.property("Transform").property("Z Rotation").setValue(-1.4);
var s1L1 = make3DTxt(s1, "DI WARUNG", {
  x: 298, y: 678, size: 32, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -1.4, center: true
}, -16);
EC.animSnap(s1L1, 0.00, 0.14, -20, 0, 100);

var s1L2 = make3DTxt(s1, "Rp25.000", {
  x: 298, y: 760, size: 70, style: "Bold", tracking: -30, color: EC.COLOR.CREAM, rot: -1.4, center: true
}, -18);
EC.animSnap(s1L2, 1.26, 0.16, 0, 0, 118);

var s1L3 = make3DTxt(s1, "LANGSUNG MUNCUL", {
  x: 298, y: 820, size: 28, style: "Bold", tracking: -4, color: C_GREEN_LIGHT, rot: -1.4, center: true
}, -16);
EC.animSnap(s1L3, 2.26, 0.16, 0, 10, 112);

var s1CardR = addLabelPill(s1, "CardSebelah", C_CARD_WARM, 782, 744, 424, 212, -10, 0.00, 28, 3.58);
s1CardR.property("Transform").property("Z Rotation").setValue(1.4);
var s1R1 = make3DTxt(s1, "TOKO SEBELAH", {
  x: 782, y: 684, size: 32, style: "Bold", tracking: -4, color: EC.COLOR.MUTED, rot: 1.4, center: true
}, -16);
EC.animSnap(s1R1, 0.00, 0.14, 20, 0, 100);

var s1R2 = make3DTxt(s1, "Rp ______", {
  x: 782, y: 766, size: 64, style: "Bold", tracking: -26, color: EC.COLOR.ORANGE, rot: 1.4, center: true
}, -18);
EC.animSnap(s1R2, 0.00, 0.16, 20, 0, 100);

var s1R3 = make3DTxt(s1, "KETIK SENDIRI?", {
  x: 782, y: 826, size: 28, style: "Bold", tracking: -4, color: EC.COLOR.INK, rot: 1.4, center: true
}, -16);
EC.animSnap(s1R3, 0.00, 0.14, 20, 0, 100);

// Props: ALL visible from Frame 0 (t=0.05s) + checkmark lands on "muncul" (2.26s)
var s1War = s1.layers.add(pWarung);
EC.addRostrumDrop3D(s1War, 0.00, 0.24, [298, 1245, -180], [298, 1205, -112], 50, 45, -6.0, -2.5, false, -14);

var s1Qris = s1.layers.add(pQrisPaper);
EC.addRostrumDrop3D(s1Qris, 0.00, 0.26, [782, 1225, -175], [782, 1185, -104], 47, 42, 6.0, 2.5, false, -14);
addTapePin(s1, 782, 1038, -118, 66, 4, 0.30);

var s1Key = s1.layers.add(pKeypad);
EC.addRostrumDrop3D(s1Key, 0.04, 0.32, [840, 1615, -160], [782, 1560, -86], 42, 37, 10.0, 4.0, false, -16);

var s1Chk = s1.layers.add(pCheck);
EC.addRostrumDrop3D(s1Chk, 2.04, 2.26, [240, 1630, -240], [298, 1568, -94], 38, 28, -14.0, -4.5, false, -22);

EC.addForegroundScrap(s1, gScrapOrg, 995, 1835, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 78, 1840, 16, 20);
EC.add3DCamera(s1, 3.58, [515, 950, -1485], [568, 970, -1375], 2.26);

// =========================================================================
// SCENE 2 (3.24 - 6.04s | active 3.24 - 6.04s): Toko Sebelah — Disuruh Ketik Sendiri
// Whisper: scan 3.24 (0.00), toko 3.60 (0.36), sebelah 3.76 (0.52),
//          malah 4.46 (1.22), disuruh 4.70 (1.46), ketik 5.00 (1.76), sendiri 5.14 (1.90)
// Local time = main - 3.24
// =========================================================================
var s2 = app.project.items.addComp("S2_TokoSebelah", EC.W, EC.H, 1, 2.86, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Kick = make3DTxt(s2, "SCAN DI", {
  x: 86, y: 252, size: 44, style: "SemiBold", tracking: -8, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s2Kick, 0.00, 0.14, -24, 0, 100);

var s2Toko = make3DTxt(s2, "TOKO SEBELAH,", {
  x: 82, y: 388, size: 100, style: "Bold", tracking: -44, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s2Toko, 0.36, 0.16, 0, 18, 112);
EC.addLineBoil(s2Toko, 2.6, 22, 10);

var s2Mal = make3DTxt(s2, "malah disuruh", {
  x: 88, y: 508, size: 64, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s2Mal, 1.22, 0.16, -24, 0, 100);

var s2Ket = make3DTxt(s2, "KETIK SENDIRI.", {
  x: 82, y: 664, size: 112, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -1.2
}, -16);
EC.animSnap(s2Ket, 1.76, 0.18, 0, 0, 122);
EC.addGlow(s2Ket, 58, 48, 0.72);
EC.addLineBoil(s2Ket, 3.0, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 446, 704, -22, 118);
EC.animLinearReveal(s2UL, 1.76, 2.12, 270);
EC.addLineBoil(s2UL, 3.2, 18, 10);

// Empty input prompt box on "sendiri" (1.90s)
var s2Box = addLabelPill(s2, "EmptyInputCard", C_CARD_SLATE, 496, 826, 824, 114, -12, 1.90, -56, 2.86);
s2Box.property("Transform").property("Z Rotation").setValue(-0.8);
var s2BoxT = make3DTxt(s2, "MASUKKAN NOMINAL:  Rp ________", {
  x: 496, y: 842, size: 39, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -18);
EC.animSnap(s2BoxT, 1.90, 0.16, -56, 0, 108);

// Props: QRIS flat sticker on desk (upper-left) + numeric keypad slapping in on "ketik" (1.46->1.76)
var s2Qris = s2.layers.add(pQrisPaper);
EC.addRostrumDrop3D(s2Qris, 0.04, 0.34, [-60, 1260, -300], [344, 1218, -96], 58, 48, -14, -4.0, true, -24);
addTapePin(s2, 344, 1044, -110, 72, -16, 0.38);

var s2Key = s2.layers.add(pKeypad);
EC.addRostrumDrop3D(s2Key, 1.46, 1.76, [1040, 1520, -340], [696, 1495, -124], 68, 54, 16, 3.5, true, -26);

EC.addForegroundScrap(s2, gScrapOrg, 985, 1805, 22, 20);
EC.add3DCamera(s2, 2.86, [570, 955, -1485], [505, 975, -1355], 1.76);

// =========================================================================
// SCENE 3 (6.04 - 9.16s | active 6.04 - 8.90s): Kok Bisa Beda? Ada 2 Jenis QRIS
// Whisper: kok 6.04 (0.00), bisa 6.14 (0.10), beda 6.30 (0.26),
//          soalnya 7.18 (1.14), ada 7.58 (1.54), 2 7.76 (1.72), jenis 7.90 (1.86), QRIS 8.14 (2.10)
// Local time = main - 6.04
// =========================================================================
var s3 = app.project.items.addComp("S3_DuaJenis", EC.W, EC.H, 1, 3.18, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperCream);

var s3Kok = make3DTxt(s3, "KOK BISA", {
  x: 84, y: 354, size: 104, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s3Kok, 0.00, 0.16, 0, 16, 110);
EC.addLineBoil(s3Kok, 2.6, 22, 10);

var s3Bed = make3DTxt(s3, "BEDA?", {
  x: 82, y: 498, size: 138, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -16);
EC.animSnap(s3Bed, 0.26, 0.18, 0, 0, 122);
EC.addLineBoil(s3Bed, 3.0, 22, 10);

var s3Soal = make3DTxt(s3, "soalnya ada", {
  x: 88, y: 616, size: 62, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s3Soal, 1.14, 0.16, -24, 0, 100);

var s3Dua = make3DTxt(s3, "2 JENIS QRIS", {
  x: 112, y: 780, size: 116, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -0.8
}, -14);
EC.animSnap(s3Dua, 1.72, 0.18, 0, 0, 120);
EC.addLineBoil(s3Dua, 2.8, 22, 10);

var s3Oval = s3.layers.add(gOvalOrange);
EC.set3DPlane(s3Oval, 146, 738, -22);
s3Oval.property("Transform").property("Scale").setValue([38, 60, 100]);
EC.animRadialReveal(s3Oval, 1.72, 2.08, 245);
EC.addLineBoil(s3Oval, 3.4, 20, 10);

var s3UL = s3.layers.add(gUnderline);
EC.set3DPlane(s3UL, 676, 818, -22, 68);
EC.animLinearReveal(s3UL, 2.10, 2.42, 270);
EC.addLineBoil(s3UL, 3.0, 18, 10);

// Official Bank Indonesia note pill on "QRIS" (2.10s)
var s3BiP = addLabelPill(s3, "BiNotePill", C_CARD_DARK, 496, 916, 824, 72, -12, 2.10, -48, 3.18);
s3BiP.property("Transform").property("Z Rotation").setValue(-0.6);
var s3BiT = make3DTxt(s3, "KEDUANYA STANDAR RESMI BANK INDONESIA", {
  x: 496, y: 928, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s3BiT, 2.10, 0.16, -48, 0, 108);

// Props: Wooden WARUNG hanging sign (left) <-> QRIS sticker paper (right) bridged by compare arrows
var s3Sign = s3.layers.add(pShopSign);
EC.addRostrumDrop3D(s3Sign, 0.06, 0.36, [-60, 1380, -300], [310, 1355, -110], 50, 40, -14, -3.5, false, -24);

var s3Qris = s3.layers.add(pQrisPaper);
EC.addRostrumDrop3D(s3Qris, 0.26, 0.56, [1120, 1390, -300], [772, 1375, -104], 50, 40, 14, 3.0, false, -24);
addTapePin(s3, 772, 1232, -118, 62, 12, 0.60);

var s3Arr = s3.layers.add(gArrows);
EC.set3DPlane(s3Arr, 540, 1625, -40, 64);
EC.animLinearReveal(s3Arr, 1.72, 2.10, 270);
EC.addLineBoil(s3Arr, 2.6, 20, 10);

EC.addForegroundScrap(s3, gScrapCream, 88, 1810, -18, 20);
EC.add3DCamera(s3, 3.18, [505, 945, -1490], [572, 970, -1355], 1.72);

// =========================================================================
// SCENE 4 (8.90 - 12.08s | active 8.90 - 11.82s): QRIS Dinamis — Kasir Masukin Total Belanja
// Whisper: QRIS 8.90 (0.00), dinamis 9.14 (0.24), kasir 10.06 (1.16),
//          masukin 10.34 (1.44), total 10.74 (1.84), belanja 10.92 (2.02)
// Local time = main - 8.90
// =========================================================================
var s4 = app.project.items.addComp("S4_DinamisKasir", EC.W, EC.H, 1, 3.24, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperDark);

var s4Pill = addLabelPill(s4, "DynTagPill", C_TEAL, 286, 238, 408, 58, 0, 0.00, -36, 3.24);
s4Pill.property("Transform").property("Z Rotation").setValue(-0.8);
var s4PillT = make3DTxt(s4, "01 · JENIS PERTAMA", {
  x: 286, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -6);
EC.animSnap(s4PillT, 0.00, 0.14, -36, 0, 100);

var s4Q = make3DTxt(s4, "QRIS", {
  x: 82, y: 388, size: 110, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s4Q, 0.00, 0.16, 0, 16, 110);
EC.addLineBoil(s4Q, 2.6, 22, 10);

var s4Dyn = make3DTxt(s4, "DINAMIS", {
  x: 82, y: 538, size: 140, style: "Bold", tracking: -52, color: C_TEAL_LIGHT, rot: -1.0
}, -16);
EC.animSnap(s4Dyn, 0.24, 0.18, 0, 0, 122);
EC.addGlow(s4Dyn, 60, 44, 0.68);
EC.addLineBoil(s4Dyn, 3.0, 22, 10);

var s4UL = s4.layers.add(gUnderline);
EC.set3DPlane(s4UL, 398, 578, -22, 112);
EC.animLinearReveal(s4UL, 0.28, 0.64, 270);
EC.addLineBoil(s4UL, 3.0, 18, 10);

var s4Kas = make3DTxt(s4, "KASIR MASUKIN", {
  x: 84, y: 706, size: 84, style: "Bold", tracking: -36, color: EC.COLOR.CREAM, rot: -0.4
}, -10);
EC.animSnap(s4Kas, 1.16, 0.16, -28, 0, 108);
EC.addLineBoil(s4Kas, 2.6, 22, 10);

var s4Tot = make3DTxt(s4, "TOTAL BELANJA", {
  x: 82, y: 834, size: 96, style: "Bold", tracking: -42, color: EC.COLOR.ORANGE, rot: -0.8
}, -14);
EC.animSnap(s4Tot, 1.84, 0.18, 0, 0, 118);
EC.addGlow(s4Tot, 58, 44, 0.66);
EC.addLineBoil(s4Tot, 2.8, 22, 10);

var s4Card = addLabelPill(s4, "KasirInputCard", EC.COLOR.CREAM, 376, 954, 584, 88, -14, 2.02, -52, 3.24);
s4Card.property("Transform").property("Z Rotation").setValue(-1.0);
var s4CardT = make3DTxt(s4, "INPUT KASIR · Rp25.000", {
  x: 376, y: 968, size: 38, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: -1.0, center: true
}, -20);
EC.animSnap(s4CardT, 2.02, 0.16, -52, 0, 108);

// Props: Warung storefront counter (left) + keypad on merchant side (right, lands on "kasir")
var s4War = s4.layers.add(pWarung);
EC.addRostrumDrop3D(s4War, 0.04, 0.34, [-80, 1440, -320], [318, 1415, -114], 62, 50, -14, -3.0, true, -24);

var s4Key = s4.layers.add(pKeypad);
EC.addRostrumDrop3D(s4Key, 1.16, 1.46, [1120, 1520, -300], [770, 1500, -98], 58, 46, 16, 4.5, true, -24);

EC.addForegroundScrap(s4, gScrapOrg, 985, 1795, -20, 22);
EC.add3DCamera(s4, 3.24, [575, 950, -1485], [500, 975, -1355], 0.24);

// =========================================================================
// SCENE 5 (11.82 - 14.08s | active 11.82 - 14.08s): Mesin Bikin Kode Baru Transaksi Itu Doang
// Whisper: mesin 11.82 (0.00), bikin 12.06 (0.24), kode 12.36 (0.54), baru 12.50 (0.68),
//          transaksi 12.90 (1.08), itu 13.22 (1.40), doang 13.46 (1.64)
// Local time = main - 11.82
// =========================================================================
var s5 = app.project.items.addComp("S5_KodeBaru", EC.W, EC.H, 1, 2.32, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

var s5TopP = addLabelPill(s5, "OncePill", C_CARD_DARK, 346, 238, 524, 58, 0, 0.00, -36, 2.32);
s5TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s5TopT = make3DTxt(s5, "QRIS DINAMIS · SEKALI PAKAI", {
  x: 346, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s5TopT, 0.00, 0.14, -36, 0, 100);

var s5Mes = make3DTxt(s5, "MESIN BIKIN", {
  x: 84, y: 386, size: 104, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s5Mes, 0.00, 0.16, 0, 16, 110);
EC.addLineBoil(s5Mes, 2.6, 22, 10);

var s5HL = s5.layers.add(gHighlight);
EC.set3DPlane(s5HL, 424, 506, 6, 144);
EC.animLinearReveal(s5HL, 0.54, 0.86, 270);
EC.addLineBoil(s5HL, 2.8, 20, 10);

var s5Kod = make3DTxt(s5, "KODE BARU", {
  x: 82, y: 542, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -1.0
}, -14);
EC.animSnap(s5Kod, 0.54, 0.18, 0, 0, 122);
EC.addLineBoil(s5Kod, 3.0, 22, 10);

var s5Trx = make3DTxt(s5, "buat transaksi", {
  x: 86, y: 678, size: 70, style: "SemiBold", tracking: -24, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s5Trx, 1.08, 0.16, -24, 0, 100);

var s5Itu = make3DTxt(s5, "itu doang.", {
  x: 86, y: 794, size: 88, font: "URW Bookman", style: "Light Italic", color: C_TEAL
}, -10);
EC.animSnap(s5Itu, 1.40, 0.16, -24, 0, 108);

// Tactile single-use transaction ticket card
var s5Card = addLabelPill(s5, "TxTicketCard", C_CARD_DARK, 540, 964, 880, 156, -12, 1.08, -56, 2.32);
s5Card.property("Transform").property("Z Rotation").setValue(-0.8);
var s5C1 = make3DTxt(s5, "KODE #TX-042 · KHUSUS 1 TRANSAKSI", {
  x: 540, y: 936, size: 34, style: "Bold", tracking: -6, color: C_TEAL_LIGHT, rot: -0.8, center: true
}, -18);
EC.animSnap(s5C1, 1.08, 0.14, -56, 0, 100);
var s5C2 = make3DTxt(s5, "Rp25.000 · OTOMATIS EXPIRED", {
  x: 540, y: 1008, size: 46, style: "Bold", tracking: -14, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -18);
EC.animSnap(s5C2, 1.64, 0.16, 0, 0, 114);

// Props: Wooden WARUNG hanging sign (left) + green checkmark badge (right, lands on "baru")
var s5Sign = s5.layers.add(pShopSign);
EC.addRostrumDrop3D(s5Sign, 0.04, 0.34, [-80, 1430, -300], [326, 1410, -110], 60, 50, -14, -3.5, false, -24);

var s5Chk = s5.layers.add(pCheck);
EC.addRostrumDrop3D(s5Chk, 0.68, 0.96, [1120, 1470, -300], [790, 1445, -102], 50, 40, 18, 5.5, false, -24);

EC.addForegroundScrap(s5, gScrapCream, 90, 1800, 18, 20);
EC.addForegroundScrap(s5, gScrapOrg, 985, 1785, -22, 18);
EC.add3DCamera(s5, 2.32, [505, 945, -1485], [578, 975, -1355], 0.54);

// =========================================================================
// SCENE 6 (14.08 - 17.52s | active 14.08 - 17.24s): Nominalnya Udah Keisi, Scan + Konfirmasi
// Whisper: nominalnya 14.08 (0.00), udah 14.48 (0.40), keisi 14.62 (0.54),
//          tinggal 15.38 (1.30), scan 15.54 (1.46), dan 15.78 (1.70), konfirmasi 16.06 (1.98)
// Local time = main - 14.08
// =========================================================================
var s6 = app.project.items.addComp("S6_UdahKeisi", EC.W, EC.H, 1, 3.50, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

var s6Pill = addLabelPill(s6, "DynPill2", C_TEAL, 286, 238, 408, 58, 0, 0.00, -36, 3.50);
s6Pill.property("Transform").property("Z Rotation").setValue(-0.8);
var s6PillT = make3DTxt(s6, "01 · QRIS DINAMIS", {
  x: 286, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -6);
EC.animSnap(s6PillT, 0.00, 0.14, -36, 0, 100);

var s6Nom = make3DTxt(s6, "NOMINALNYA", {
  x: 82, y: 386, size: 104, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s6Nom, 0.00, 0.16, 0, 16, 110);
EC.addLineBoil(s6Nom, 2.6, 22, 10);

var s6Kei = make3DTxt(s6, "UDAH KEISI", {
  x: 82, y: 534, size: 126, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s6Kei, 0.40, 0.18, 0, 0, 122);
EC.addGlow(s6Kei, 58, 46, 0.70);
EC.addLineBoil(s6Kei, 3.0, 22, 10);

var s6Oval = s6.layers.add(gOvalOrange);
EC.set3DPlane(s6Oval, 616, 488, -22);
s6Oval.property("Transform").property("Scale").setValue([72, 64, 100]);
EC.animRadialReveal(s6Oval, 0.54, 0.90, 245);
EC.addLineBoil(s6Oval, 3.4, 20, 10);

// Pre-filled nominal readout card on "keisi" (0.54s)
var s6Card = addLabelPill(s6, "PrefillCard", EC.COLOR.CREAM, 468, 678, 768, 114, -14, 0.54, -56, 3.50);
s6Card.property("Transform").property("Z Rotation").setValue(-0.8);
var s6CardT = make3DTxt(s6, "Rp25.000  ·  TERISI OTOMATIS", {
  x: 468, y: 695, size: 44, style: "Bold", tracking: -12, color: EC.COLOR.INK, rot: -0.8, center: true
}, -20);
EC.animSnap(s6CardT, 0.54, 0.16, -56, 0, 108);

var s6Scan = make3DTxt(s6, "TINGGAL SCAN", {
  x: 84, y: 860, size: 92, style: "Bold", tracking: -40, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s6Scan, 1.30, 0.16, -24, 0, 108);
EC.addLineBoil(s6Scan, 2.6, 22, 10);

var s6Konf = make3DTxt(s6, "& KONFIRMASI.", {
  x: 84, y: 988, size: 98, style: "Bold", tracking: -44, color: C_GREEN_LIGHT, rot: -0.8
}, -16);
EC.animSnap(s6Konf, 1.98, 0.18, 0, 0, 120);
EC.addGlow(s6Konf, 60, 42, 0.65);
EC.addLineBoil(s6Konf, 3.0, 22, 10);

// Props: Warung storefront (left) + BIG glossy green checkmark badge landing on "konfirmasi" (1.70->1.98)
var s6War = s6.layers.add(pWarung);
EC.addRostrumDrop3D(s6War, 0.06, 0.36, [-80, 1480, -280], [296, 1475, -94], 56, 46, -14, -3.5, true, -24);

var s6Chk = s6.layers.add(pCheck);
EC.addRostrumDrop3D(s6Chk, 1.70, 1.98, [1040, 1430, -340], [748, 1425, -124], 68, 54, 18, 4.0, true, -26);

EC.addForegroundScrap(s6, gScrapOrg, 86, 1800, 20, 22);
EC.add3DCamera(s6, 3.50, [575, 955, -1485], [500, 975, -1350], 1.98);

// =========================================================================
// SCENE 7 (17.24 - 21.56s | active 17.24 - 21.30s): QRIS Statis — Stiker di Meja, Satu Kode Semua Transaksi
// Whisper: QRIS 17.24 (0.00), statis 17.46 (0.22), stiker 18.46 (1.22), meja 18.74 (1.50),
//          satu 19.48 (2.24), kode 19.64 (2.40), buat 19.84 (2.60), semua 20.04 (2.80), transaksi 20.28 (3.04)
// Local time = main - 17.24
// =========================================================================
var s7 = app.project.items.addComp("S7_StatisStiker", EC.W, EC.H, 1, 4.38, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7Pill = addLabelPill(s7, "StatTagPill", C_CARD_DARK, 294, 238, 424, 58, 0, 0.00, -36, 4.38);
s7Pill.property("Transform").property("Z Rotation").setValue(-0.8);
var s7PillT = make3DTxt(s7, "02 · JENIS KEDUA", {
  x: 294, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -6);
EC.animSnap(s7PillT, 0.00, 0.14, -36, 0, 100);

var s7Stat = make3DTxt(s7, "QRIS STATIS", {
  x: 82, y: 396, size: 126, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.0
}, -14);
EC.animSnap(s7Stat, 0.00, 0.18, 0, 0, 120);
EC.addLineBoil(s7Stat, 3.0, 22, 10);

var s7UL = s7.layers.add(gUnderline);
EC.set3DPlane(s7UL, 558, 436, -22, 84);
EC.animLinearReveal(s7UL, 0.22, 0.56, 270);
EC.addLineBoil(s7UL, 3.2, 18, 10);

var s7Stik = make3DTxt(s7, "STIKER DI MEJA", {
  x: 84, y: 548, size: 96, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s7Stik, 1.22, 0.16, -24, 0, 112);
EC.addLineBoil(s7Stik, 2.8, 22, 10);

var s7Satu = make3DTxt(s7, "SATU KODE", {
  x: 84, y: 684, size: 94, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s7Satu, 2.24, 0.16, 0, 16, 110);
EC.addLineBoil(s7Satu, 2.6, 22, 10);

var s7Sem = make3DTxt(s7, "buat semua transaksi.", {
  x: 88, y: 788, size: 60, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s7Sem, 2.60, 0.16, -24, 0, 100);

// Repeated-transaction badge strip on "transaksi" (3.04s)
var s7Strip = addLabelPill(s7, "SameCodeStrip", C_CARD_DARK, 502, 898, 836, 78, -12, 3.04, -56, 4.38);
s7Strip.property("Transform").property("Z Rotation").setValue(-0.6);
var s7StripT = make3DTxt(s7, "#1 · #2 · #3 · #100  →  KODE TETAP SAMA", {
  x: 502, y: 911, size: 35, style: "Bold", tracking: -8, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s7StripT, 3.04, 0.16, -56, 0, 108);

// Props: Hero flat printed QRIS sticker on wooden desk taped down on "stiker" (1.22->1.50) + shop sign on "satu kode"
var s7Qris = s7.layers.add(pQrisPaper);
EC.addRostrumDrop3D(s7Qris, 0.04, 0.34, [540, 1390, -320], [588, 1345, -118], 76, 65, -8.0, -1.8, false, -26);
addTapePin(s7, 326, 1118, -132, 74, -22, 1.24);
addTapePin(s7, 846, 1102, -132, 74, 18, 1.38);

var s7Sign = s7.layers.add(pShopSign);
EC.addRostrumDrop3D(s7Sign, 2.24, 2.52, [-80, 1700, -260], [336, 1665, -88], 46, 37, -14, -4.5, false, -22);

EC.addForegroundScrap(s7, gScrapCream, 985, 1810, 20, 20);
EC.add3DCamera(s7, 4.38, [500, 950, -1485], [575, 970, -1355], 1.22);

// =========================================================================
// SCENE 8 (21.30 - 23.86s | active 21.30 - 23.86s): SPLIT SCREEN COMPARISON (per review.md!)
// Left: HP scan stiker cetak (kolom nominal kosong + keypad ketik)
// Right: HP scan layar kasir (nominal Rp25.000 sudah terisi otomatis + checkmark)
// Whisper: nominalnya 21.30 (0.00), kosong 21.70 (0.40), jadi 22.40 (1.10),
//          lu 22.58 (1.28), yang 22.98 (1.68), ketik 23.10 (1.80)
// Local time = main - 21.30
// =========================================================================
var s8 = app.project.items.addComp("S8_SplitScreen", EC.W, EC.H, 1, 2.62, EC.FPS);
s8.motionBlur = true;
make3DBG(s8, fPaperDark);

var s8H1 = make3DTxt(s8, "NOMINALNYA KOSONG", {
  x: 82, y: 330, size: 78, style: "Bold", tracking: -38, color: EC.COLOR.ORANGE, rot: -0.6
}, -14);
EC.animSnap(s8H1, 0.00, 0.16, 0, 14, 112);
EC.addGlow(s8H1, 58, 42, 0.66);
EC.addLineBoil(s8H1, 2.8, 22, 10);

var s8H2 = make3DTxt(s8, "JADI LU YANG KETIK.", {
  x: 82, y: 446, size: 82, style: "Bold", tracking: -38, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s8H2, 1.10, 0.16, -24, 0, 110);
EC.addLineBoil(s8H2, 2.6, 22, 10);

// Center Split Screen Divider Line
var s8Div = s8.layers.addSolid(EC.COLOR.ORANGE, "SplitDivider", 6, 1220, 1, 2.62);
EC.set3DPlane(s8Div, 540, 1135, -30, 100);

// --- LEFT HALF: STATIS (HP scan stiker cetak -> nominal kosong -> ketik) ---
var s8LPill = addLabelPill(s8, "SplitLeftPill", EC.COLOR.ORANGE, 278, 558, 424, 62, -10, 0.00, -32, 2.62);
var s8LPillT = make3DTxt(s8, "STATIS · STIKER", {
  x: 278, y: 570, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.INK, center: true
}, -16);
EC.animSnap(s8LPillT, 0.00, 0.14, -32, 0, 100);

var s8LPhone = addLabelPill(s8, "PhoneStatis", EC.COLOR.CREAM, 278, 804, 424, 368, -10, 0.00, -36, 2.62);
s8LPhone.property("Transform").property("Z Rotation").setValue(-0.8);

var s8LSub = make3DTxt(s8, "HP SAMA · SCAN STIKER", {
  x: 278, y: 668, size: 24, style: "Bold", tracking: -2, color: EC.COLOR.MUTED, rot: -0.8, center: true
}, -16);
EC.animSnap(s8LSub, 0.00, 0.14, -36, 0, 100);

var s8LStore = make3DTxt(s8, "WARUNG MAKMUR", {
  x: 278, y: 716, size: 30, style: "Bold", tracking: -6, color: EC.COLOR.INK, rot: -0.8, center: true
}, -16);
EC.animSnap(s8LStore, 0.00, 0.14, -36, 0, 100);

var s8LBox = addLabelPill(s8, "EmptyAmtBox", C_CARD_WARM, 278, 808, 368, 96, -14, 0.40, 0, 2.62);
s8LBox.property("Transform").property("Z Rotation").setValue(-0.8);
var s8LAmt = make3DTxt(s8, "Rp _______", {
  x: 278, y: 826, size: 48, style: "Bold", tracking: -16, color: EC.COLOR.ORANGE, rot: -0.8, center: true
}, -20);
EC.animSnap(s8LAmt, 0.40, 0.16, 0, 0, 118);

var s8LCap = make3DTxt(s8, "KOSONG → KETIK SENDIRI", {
  x: 278, y: 924, size: 27, style: "Bold", tracking: -6, color: EC.COLOR.ORANGE, rot: -0.8, center: true
}, -18);
EC.animSnap(s8LCap, 1.80, 0.16, 0, 10, 114);

// Left Split Props: QRIS flat sticker + numeric keypad slapping on "ketik" (1.50->1.80)
var s8Qris = s8.layers.add(pQrisPaper);
EC.addRostrumDrop3D(s8Qris, 0.04, 0.30, [-60, 1210, -260], [278, 1200, -96], 48, 39, -10, -2.5, true, -22);
addTapePin(s8, 278, 1062, -110, 58, -8, 0.34);

var s8Key = s8.layers.add(pKeypad);
EC.addRostrumDrop3D(s8Key, 1.50, 1.80, [-60, 1600, -320], [278, 1555, -120], 54, 42, -14, -3.5, true, -26);

// --- RIGHT HALF: DINAMIS (HP scan layar kasir -> nominal Rp25.000 sudah terisi) ---
var s8RPill = addLabelPill(s8, "SplitRightPill", C_TEAL, 802, 558, 424, 62, -10, 0.00, 32, 2.62);
var s8RPillT = make3DTxt(s8, "DINAMIS · KASIR", {
  x: 802, y: 570, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, center: true
}, -16);
EC.animSnap(s8RPillT, 0.00, 0.14, 32, 0, 100);

var s8RPhone = addLabelPill(s8, "PhoneDinamis", C_CARD_SLATE, 802, 804, 424, 368, -10, 0.00, 36, 2.62);
s8RPhone.property("Transform").property("Z Rotation").setValue(0.8);

var s8RSub = make3DTxt(s8, "HP SAMA · LAYAR KASIR", {
  x: 802, y: 668, size: 24, style: "Bold", tracking: -2, color: C_MUTED_LIGHT, rot: 0.8, center: true
}, -16);
EC.animSnap(s8RSub, 0.00, 0.14, 36, 0, 100);

var s8RStore = make3DTxt(s8, "WARUNG MAKMUR", {
  x: 802, y: 716, size: 30, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, rot: 0.8, center: true
}, -16);
EC.animSnap(s8RStore, 0.00, 0.14, 36, 0, 100);

var s8RBox = addLabelPill(s8, "FilledAmtBox", C_CARD_DARK, 802, 808, 368, 96, -14, 0.00, 36, 2.62);
s8RBox.property("Transform").property("Z Rotation").setValue(0.8);
var s8RAmt = make3DTxt(s8, "Rp25.000", {
  x: 802, y: 826, size: 54, style: "Bold", tracking: -22, color: C_TEAL_LIGHT, rot: 0.8, center: true
}, -20);
EC.animSnap(s8RAmt, 0.00, 0.16, 36, 0, 108);

var s8RCap = make3DTxt(s8, "SUDAH TERISI OTOMATIS", {
  x: 802, y: 924, size: 26, style: "Bold", tracking: -6, color: C_GREEN_LIGHT, rot: 0.8, center: true
}, -18);
EC.animSnap(s8RCap, 0.00, 0.14, 36, 0, 100);

// Right Split Props: Warung counter + green checkmark badge
var s8War = s8.layers.add(pWarung);
EC.addRostrumDrop3D(s8War, 0.08, 0.34, [1140, 1210, -260], [802, 1200, -96], 48, 39, 10, 2.5, true, -22);

var s8Chk = s8.layers.add(pCheck);
EC.addRostrumDrop3D(s8Chk, 0.40, 0.68, [1140, 1590, -280], [802, 1555, -108], 44, 34, 14, 4.0, true, -22);

EC.addForegroundScrap(s8, gScrapOrg, 985, 1815, -20, 20);
EC.addForegroundScrap(s8, gScrapCream, 85, 1825, 16, 20);
EC.add3DCamera(s8, 2.62, [565, 955, -1485], [515, 965, -1385], 1.80);

// =========================================================================
// SCENE 9 (23.86 - 26.86s | active 23.86 - 26.60s): Makanya di Statis — Cek Nama Toko + Jumlah
// Whisper: makanya 23.86 (0.00), di 24.28 (0.42), statis 24.60 (0.74),
//          cek 25.34 (1.48), dulu 25.44 (1.58), nama 25.58 (1.72),
//          toko 25.80 (1.94), dan 26.04 (2.18), jumlahnya 26.20 (2.34)
// Local time = main - 23.86
// =========================================================================
var s9 = app.project.items.addComp("S9_CekDulu", EC.W, EC.H, 1, 3.06, EC.FPS);
s9.motionBlur = true;
make3DBG(s9, fPaperCream);

var s9TopP = addLabelPill(s9, "TipsPill", C_CARD_DARK, 344, 238, 520, 58, 0, 0.00, -36, 3.06);
s9TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s9TopT = make3DTxt(s9, "TIPS AMAN · QRIS STATIS", {
  x: 344, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s9TopT, 0.00, 0.14, -36, 0, 100);

var s9Mak = make3DTxt(s9, "MAKANYA", {
  x: 84, y: 382, size: 102, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s9Mak, 0.00, 0.16, 0, 16, 110);
EC.addLineBoil(s9Mak, 2.6, 22, 10);

var s9Stat = make3DTxt(s9, "DI STATIS:", {
  x: 82, y: 514, size: 114, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -0.8
}, -14);
EC.animSnap(s9Stat, 0.42, 0.18, -24, 0, 116);
EC.addLineBoil(s9Stat, 2.8, 22, 10);

var s9UL = s9.layers.add(gUnderline);
EC.set3DPlane(s9UL, 356, 552, -20, 88);
EC.animLinearReveal(s9UL, 0.74, 1.10, 270);
EC.addLineBoil(s9UL, 3.0, 18, 10);

var s9HL = s9.layers.add(gHighlight);
EC.set3DPlane(s9HL, 466, 650, 6, 148);
EC.animLinearReveal(s9HL, 1.48, 1.94, 270);
EC.addLineBoil(s9HL, 2.8, 20, 10);

var s9Cek = make3DTxt(s9, "CEK NAMA TOKO", {
  x: 84, y: 682, size: 88, style: "Bold", tracking: -40, color: EC.COLOR.INK, rot: -0.6
}, -12);
EC.animSnap(s9Cek, 1.48, 0.16, 0, 14, 114);
EC.addLineBoil(s9Cek, 2.8, 22, 10);

var s9Jum = make3DTxt(s9, "& JUMLAHNYA.", {
  x: 84, y: 814, size: 98, style: "Bold", tracking: -44, color: C_TEAL, rot: -0.8
}, -14);
EC.animSnap(s9Jum, 2.18, 0.18, 0, 0, 118);
EC.addLineBoil(s9Jum, 3.0, 22, 10);

// Props: Hero Yellow Sticky Note ("CEK NAMA TOKO + JUMLAH") + wooden WARUNG shop sign (unobstructed!)
var s9Sticky = s9.layers.add(pStickyNote);
EC.addRostrumDrop3D(s9Sticky, 0.06, 0.36, [280, 1340, -340], [344, 1295, -122], 62, 50, -12, -3.5, false, -26);
addTapePin(s9, 344, 1028, -136, 68, -8, 0.40);

var s9Sign = s9.layers.add(pShopSign);
EC.addRostrumDrop3D(s9Sign, 1.72, 2.00, [1120, 1620, -280], [744, 1595, -96], 50, 40, 16, 4.0, false, -22);

EC.addForegroundScrap(s9, gScrapCream, 90, 1810, -18, 20);
EC.add3DCamera(s9, 3.06, [505, 945, -1485], [575, 970, -1355], 1.48);

// =========================================================================
// SCENE 10 (26.60 - 28.70s | active 26.60 - 28.44s): Sebelum Konfirmasi, Biar Nggak Salah Ketik
// Whisper: sebelum 26.60 (0.00), konfirmasi 26.84 (0.24), biar 27.72 (1.12),
//          nggak 27.80 (1.20), salah 27.92 (1.32), ketik 28.04 (1.44)
// Local time = main - 26.60
// =========================================================================
var s10 = app.project.items.addComp("S10_SebelumKonf", EC.W, EC.H, 1, 2.16, EC.FPS);
s10.motionBlur = true;
make3DBG(s10, fPaperDark);

var s10Seb = make3DTxt(s10, "SEBELUM", {
  x: 84, y: 366, size: 108, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s10Seb, 0.00, 0.16, 0, 16, 110);
EC.addLineBoil(s10Seb, 2.6, 22, 10);

var s10Konf = make3DTxt(s10, "KONFIRMASI,", {
  x: 82, y: 508, size: 112, style: "Bold", tracking: -48, color: C_GREEN_LIGHT, rot: -1.0
}, -16);
EC.animSnap(s10Konf, 0.24, 0.18, 0, 0, 120);
EC.addGlow(s10Konf, 60, 42, 0.65);
EC.addLineBoil(s10Konf, 3.0, 22, 10);

var s10Biar = make3DTxt(s10, "biar nggak", {
  x: 88, y: 626, size: 62, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s10Biar, 1.12, 0.14, -24, 0, 100);

var s10Sal = make3DTxt(s10, "SALAH KETIK.", {
  x: 82, y: 778, size: 118, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s10Sal, 1.32, 0.18, 0, 0, 122);
EC.addGlow(s10Sal, 58, 46, 0.70);
EC.addLineBoil(s10Sal, 3.0, 22, 10);

// Clarification pill: Statis is official BI, just manual input
var s10NoteP = addLabelPill(s10, "ManualNotePill", C_CARD_SLATE, 476, 898, 784, 72, -12, 0.24, -48, 2.16);
s10NoteP.property("Transform").property("Z Rotation").setValue(-0.6);
var s10NoteT = make3DTxt(s10, "STATIS TETAP RESMI BI · HANYA MANUAL", {
  x: 476, y: 910, size: 33, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s10NoteT, 0.24, 0.14, -48, 0, 100);

// Props: Hero green checkmark badge (left) + numeric keypad (right, lands on "salah ketik")
var s10Chk = s10.layers.add(pCheck);
EC.addRostrumDrop3D(s10Chk, 0.04, 0.30, [-80, 1410, -320], [324, 1385, -120], 64, 52, -16, -5.0, true, -24);

var s10Key = s10.layers.add(pKeypad);
EC.addRostrumDrop3D(s10Key, 1.16, 1.44, [1120, 1490, -300], [768, 1470, -98], 58, 46, 16, 5.5, true, -24);

EC.addForegroundScrap(s10, gScrapOrg, 985, 1805, 22, 20);
EC.add3DCamera(s10, 2.16, [575, 955, -1485], [505, 970, -1365], 1.32);

// =========================================================================
// SCENE 11 (28.44 - 32.46s | active 28.44 - 32.18s): Recap 1 — Muncul Sendiri = Dinamis
// Whisper: Jadi 28.44 (0.00), kalau 29.46 (1.02), nominalnya 29.66 (1.22),
//          muncul 30.06 (1.62), sendiri 30.26 (1.82), itu 31.12 (2.68), dinamis 31.22 (2.78)
// Local time = main - 28.44
// =========================================================================
var s11 = app.project.items.addComp("S11_RecapDinamis", EC.W, EC.H, 1, 4.08, EC.FPS);
s11.motionBlur = true;
make3DBG(s11, fPaperCream);

var s11TopP = addLabelPill(s11, "RecapPill1", C_CARD_DARK, 304, 238, 444, 58, 0, 0.00, -36, 4.08);
s11TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s11TopT = make3DTxt(s11, "RANGKUMAN · 1 DARI 2", {
  x: 304, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s11TopT, 0.00, 0.14, -36, 0, 100);

var s11Jad = make3DTxt(s11, "JADI KALAU", {
  x: 84, y: 384, size: 92, style: "Bold", tracking: -40, color: EC.COLOR.MUTED, rot: -0.4
}, 0);
EC.animSnap(s11Jad, 0.00, 0.16, -24, 0, 100);

var s11Mun = make3DTxt(s11, "MUNCUL SENDIRI", {
  x: 82, y: 522, size: 102, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s11Mun, 1.62, 0.18, 0, 16, 114);
EC.addLineBoil(s11Mun, 2.8, 22, 10);

// Result Card on "itu dinamis" (2.68s)
var s11Card = addLabelPill(s11, "RecapDynCard", C_TEAL, 514, 710, 860, 168, -14, 2.68, -60, 4.08);
s11Card.property("Transform").property("Z Rotation").setValue(-1.0);
var s11CardT = make3DTxt(s11, "= QRIS DINAMIS", {
  x: 514, y: 746, size: 100, style: "Bold", tracking: -44, color: EC.COLOR.CREAM, rot: -1.0, center: true
}, -20);
EC.animSnap(s11CardT, 2.78, 0.18, 0, 0, 120);
EC.addLineBoil(s11CardT, 2.8, 22, 10);

var s11Sub = make3DTxt(s11, "Nominal terisi dari kasir · kode sekali pakai", {
  x: 88, y: 882, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s11Sub, 1.22, 0.16, -24, 0, 100);

// Props: Warung storefront (left) + green checkmark badge (right, lands on "dinamis")
var s11War = s11.layers.add(pWarung);
EC.addRostrumDrop3D(s11War, 0.06, 0.36, [-80, 1410, -300], [336, 1385, -112], 62, 52, -14, -3.0, false, -24);

var s11Chk = s11.layers.add(pCheck);
EC.addRostrumDrop3D(s11Chk, 2.68, 2.96, [1120, 1430, -320], [790, 1410, -108], 56, 44, 18, 5.0, false, -24);

EC.addForegroundScrap(s11, gScrapCream, 88, 1810, 18, 20);
EC.add3DCamera(s11, 4.08, [505, 945, -1485], [575, 970, -1355], 2.78);

// =========================================================================
// SCENE 12 (32.18 - 36.00s | active 32.18 - 36.00s): Recap 2 Side-by-Side + Closing Question CTA
// Whisper: kalau 32.18 (0.00), disuruh 32.36 (0.18), ketik 32.68 (0.50),
//          itu 33.22 (1.04), statis 33.26 (1.08),
//          lu 34.14 (1.96), biasa 34.34 (2.16), ketemu 34.54 (2.36), yang 34.82 (2.64), mana 34.92 (2.74)
// Local time = main - 32.18
// =========================================================================
var s12 = app.project.items.addComp("S12_RecapStatisCTA", EC.W, EC.H, 1, 3.88, EC.FPS);
s12.motionBlur = true;
make3DBG(s12, fPaperDark);

// Side-by-Side Final Summary Cards (Left: Dinamis, Right: Statis)
var s12CardL = addLabelPill(s12, "FinalCardDyn", C_CARD_SLATE, 294, 384, 428, 224, -10, 0.00, -44, 3.88);
s12CardL.property("Transform").property("Z Rotation").setValue(-1.2);
var s12L1 = make3DTxt(s12, "MUNCUL SENDIRI", {
  x: 294, y: 318, size: 34, style: "Bold", tracking: -6, color: C_MUTED_LIGHT, rot: -1.2, center: true
}, -16);
EC.animSnap(s12L1, 0.00, 0.14, -44, 0, 100);
var s12L2 = make3DTxt(s12, "= DINAMIS", {
  x: 294, y: 402, size: 62, style: "Bold", tracking: -28, color: C_TEAL_LIGHT, rot: -1.2, center: true
}, -18);
EC.animSnap(s12L2, 0.00, 0.16, -44, 0, 108);
var s12L3 = make3DTxt(s12, "otomatis dari kasir", {
  x: 294, y: 460, size: 28, style: "SemiBold", tracking: -4, color: EC.COLOR.CREAM, rot: -1.2, center: true
}, -16);
EC.animSnap(s12L3, 0.00, 0.14, -44, 0, 100);

var s12CardR = addLabelPill(s12, "FinalCardStat", EC.COLOR.CREAM, 786, 390, 428, 224, -10, 0.18, 44, 3.88);
s12CardR.property("Transform").property("Z Rotation").setValue(1.2);
var s12R1 = make3DTxt(s12, "DISURUH KETIK", {
  x: 786, y: 324, size: 34, style: "Bold", tracking: -6, color: EC.COLOR.MUTED, rot: 1.2, center: true
}, -16);
EC.animSnap(s12R1, 0.18, 0.14, 44, 0, 100);
var s12R2 = make3DTxt(s12, "= STATIS", {
  x: 786, y: 408, size: 66, style: "Bold", tracking: -30, color: EC.COLOR.ORANGE, rot: 1.2, center: true
}, -18);
EC.animSnap(s12R2, 1.08, 0.18, 0, 0, 120);
EC.addLineBoil(s12R2, 2.8, 22, 10);
var s12R3 = make3DTxt(s12, "stiker meja · manual", {
  x: 786, y: 466, size: 28, style: "SemiBold", tracking: -4, color: EC.COLOR.INK, rot: 1.2, center: true
}, -16);
EC.animSnap(s12R3, 1.08, 0.14, 44, 0, 100);

// Official BI reminder line
var s12Bi = make3DTxt(s12, "Keduanya standar resmi Bank Indonesia", {
  x: 540, y: 574, size: 34, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER, center: true
}, 0);
EC.animSnap(s12Bi, 1.08, 0.16, 0, 14, 100);

// Closing Question CTA on "lu biasa ketemu yang mana" (1.96s / 2.36s)
var s12Q1 = make3DTxt(s12, "LU BIASA KETEMU", {
  x: 540, y: 726, size: 84, style: "Bold", tracking: -38, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -14);
EC.animSnap(s12Q1, 1.96, 0.16, 0, 18, 112);
EC.addLineBoil(s12Q1, 2.6, 22, 10);

var s12QPill = addLabelPill(s12, "CtaPill", EC.COLOR.ORANGE, 540, 846, 684, 118, -14, 2.36, 0, 3.88);
s12QPill.property("Transform").property("Z Rotation").setValue(-1.0);
var s12Q2 = make3DTxt(s12, "YANG MANA?", {
  x: 540, y: 880, size: 92, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -1.0, center: true
}, -20);
EC.animSnap(s12Q2, 2.36, 0.18, 0, 0, 120);
EC.addLineBoil(s12Q2, 3.0, 22, 10);

var s12Arr = s12.layers.add(gArrows);
EC.set3DPlane(s12Arr, 540, 1042, -40, 62);
EC.animLinearReveal(s12Arr, 1.08, 1.44, 270);
EC.addGlow(s12Arr, 52, 26, 0.72);

// Bookend Comparison Props (4 bespoke props cleanly balanced in bottom half)
var s12War = s12.layers.add(pWarung);
EC.addRostrumDrop3D(s12War, 0.06, 0.34, [-100, 1340, -300], [296, 1320, -104], 50, 42, -14, -3.0, true, -22);

var s12Qris = s12.layers.add(pQrisPaper);
EC.addRostrumDrop3D(s12Qris, 0.18, 0.46, [1140, 1340, -300], [784, 1315, -108], 50, 42, 14, 3.0, true, -24);
addTapePin(s12, 784, 1168, -122, 62, 10, 0.50);

var s12Sticky = s12.layers.add(pStickyNote);
EC.addRostrumDrop3D(s12Sticky, 1.96, 2.24, [-80, 1700, -260], [296, 1658, -88], 36, 28, -14, -4.5, true, -22);

var s12Key = s12.layers.add(pKeypad);
EC.addRostrumDrop3D(s12Key, 0.50, 0.78, [1120, 1700, -260], [784, 1655, -88], 44, 36, 16, 4.5, true, -22);

EC.addForegroundScrap(s12, gScrapOrg, 985, 1815, -20, 20);
EC.addForegroundScrap(s12, gScrapCream, 85, 1825, 16, 20);
EC.add3DCamera(s12, 3.88, [570, 955, -1485], [505, 970, -1370], 1.08);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 36.00s) — 12 Scenes, 11 Varied Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Verified bottom -> top stacking order (last added = top of stack) for every overlap pair:
// Overlaps: l1>l2, l3>l4, l5>l4, l6>l7, l8>l7, l9>l10, l11>l10, l11>l12
var l12 = main.layers.add(s12); l12.startTime = 32.18; l12.inPoint = 32.18; l12.outPoint = 36.00;
var l10 = main.layers.add(s10); l10.startTime = 26.60; l10.inPoint = 26.60; l10.outPoint = 28.70;
var l11 = main.layers.add(s11); l11.startTime = 28.44; l11.inPoint = 28.44; l11.outPoint = 32.46;
var l9  = main.layers.add(s9);  l9.startTime  = 23.86; l9.inPoint  = 23.86; l9.outPoint  = 26.86;
var l7  = main.layers.add(s7);  l7.startTime  = 17.24; l7.inPoint  = 17.24; l7.outPoint  = 21.56;
var l8  = main.layers.add(s8);  l8.startTime  = 21.30; l8.inPoint  = 21.30; l8.outPoint  = 23.86;
var l6  = main.layers.add(s6);  l6.startTime  = 14.08; l6.inPoint  = 14.08; l6.outPoint  = 17.52;
var l4  = main.layers.add(s4);  l4.startTime  = 8.90;  l4.inPoint  = 8.90;  l4.outPoint  = 12.08;
var l5  = main.layers.add(s5);  l5.startTime  = 11.82; l5.inPoint  = 11.82; l5.outPoint  = 14.08;
var l3  = main.layers.add(s3);  l3.startTime  = 6.04;  l3.inPoint  = 6.04;  l3.outPoint  = 9.16;
var l2  = main.layers.add(s2);  l2.startTime  = 3.24;  l2.inPoint  = 3.24;  l2.outPoint  = 6.04;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 3.52;

// 11 Varied Physical Transitions (zero consecutive repeats, 100% CPU-safe):
// 1. S1 -> S2: 3D Page Curl (315 deg)
EC.addPageCurl(l1, 3.24, 3.52, 130);

// 2. S2 -> S3: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l2, 5.88, 6.04, 78);

// 3. S3 -> S4: Analog Darkroom Film Burn
EC.addFilmBurnOut(l3, 8.90, 9.16, 37);

// 4. S4 -> S5: Serrated Paper Tear In (S5 tears OVER S4)
EC.addPaperTearIn(l5, 11.82, 12.08);

// 5. S5 -> S6: Horizontal Directional Whip Out (90 deg)
EC.addWhipOut(l5, 13.92, 14.08, 90, 95);

// 6. S6 -> S7: Reverse-Angle 3D Page Curl (225 deg, dark paper back)
var curlRev = l6.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(120);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(17.24, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(17.52, [-950, 2360]);

// 7. S7 -> S8: Diagonal Editorial Paper Wipe In (45 deg, S8 wipes OVER S7)
var diagWipe = l8.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(21.30, 100);
diagWipe.property("Transition Completion").setValueAtTime(21.56, 0);

// 8. S8 -> S9: Vertical Directional Whip Out (0 deg)
EC.addWhipOut(l8, 23.70, 23.86, 0, 95);

// 9. S9 -> S10: Analog Darkroom Film Burn (seed 73)
EC.addFilmBurnOut(l9, 26.60, 26.86, 73);

// 10. S10 -> S11: Serrated Paper Tear In (S11 tears OVER S10)
EC.addPaperTearIn(l11, 28.44, 28.70);

// 11. S11 -> S12: 3D Page Curl (315 deg, cream paper back)
EC.addPageCurl(l11, 32.18, 32.46, 125);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,  0.00,  3.38);
EC.addHeaderSpan(main, gHeadLight, 3.38,  6.04);
EC.addHeaderSpan(main, gHeadDark,  6.04,  9.03);
EC.addHeaderSpan(main, gHeadLight, 9.03,  11.95);
EC.addHeaderSpan(main, gHeadDark,  11.95, 14.08);
EC.addHeaderSpan(main, gHeadLight, 14.08, 17.38);
EC.addHeaderSpan(main, gHeadDark,  17.38, 21.43);
EC.addHeaderSpan(main, gHeadLight, 21.43, 23.86);
EC.addHeaderSpan(main, gHeadDark,  23.86, 26.73);
EC.addHeaderSpan(main, gHeadLight, 26.73, 28.57);
EC.addHeaderSpan(main, gHeadDark,  28.57, 32.32);
EC.addHeaderSpan(main, gHeadLight, 32.32, 36.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_FINANCE_014 EffectCraft v5 3D Cinema Stop-Motion project.");
