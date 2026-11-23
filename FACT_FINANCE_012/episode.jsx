/**
 * FACT_FINANCE_012 — QRIS Berhasil, Kasir Bilang Belum Masuk (Cek di EDC BCA)
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/ — all new for 012):
 *   - smartphone-success-sticker.png  (S1A, S1B, S5, S8B)
 *   - shopping-basket-sticker.png     (S1A, S8A)
 *   - service-bell-sticker.png        (S1B, S4, S8B)
 *   - qris-stand-sticker.png          (S2, S3, S6, S8A)
 *   - banknote-stack-sticker.png      (S2, S7)
 *   - cash-register-sticker.png       (S3, S4, S5, S6, S7)
 *
 * Locked duration: 25.50s @ 30fps, 1080x1920, 10 scenes + Main (11 comps),
 * 9 varied physical transitions, alternating Cream / Dark backgrounds.
 * Every scene cut & text snap locked strictly to Whisper base word timestamps.
 * Consistent nominal Rp38.000 across all scenes displaying amount.
 * Pure-CPU safe (Gaussian DOF only; zero cameralens).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 25.5;

// Tactile paper stocks & mixed master audio
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props
var pPhone    = EC.imp(EC_A + "/props/smartphone-success-sticker.png");
var pQris     = EC.imp(EC_A + "/props/qris-stand-sticker.png");
var pRegister = EC.imp(EC_A + "/props/cash-register-sticker.png");
var pBell     = EC.imp(EC_A + "/props/service-bell-sticker.png");
var pNotes    = EC.imp(EC_A + "/props/banknote-stack-sticker.png");
var pBasket   = EC.imp(EC_A + "/props/shopping-basket-sticker.png");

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
var C_CARD_SLATE  = [0.14, 0.14, 0.18];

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
  EC.animSnap(pill, tSnap, 0.16, dx || -45, 0, 100);
  return pill;
}

// =========================================================================
// SCENE 1A (0.00 - 2.84s | active 0.00 - 2.54s): Hook — HP "Berhasil · Rp38.000"
// Whisper: HP 0.00, bilang 0.68, pembayaran 1.04, berhasil 1.62
// =========================================================================
var s1a = app.project.items.addComp("S1A_Hook", EC.W, EC.H, 1, 2.90, EC.FPS);
s1a.motionBlur = true;
make3DBG(s1a, fPaperCream);

// Frame 0 (t=0.05s) ALREADY shows bold hero headline/nominal + studio macro prop!
var s1aKick = make3DTxt(s1a, "HP LU BILANG · QRIS", {
  x: 86, y: 248, size: 44, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1aKick, 0.00, 0.14, -20, 0, 100);

var s1aNom = make3DTxt(s1a, "Rp38.000", {
  x: 82, y: 404, size: 138, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -12);
EC.animSnap(s1aNom, 0.00, 0.18, 0, -10, 114);
EC.addLineBoil(s1aNom, 3.0, 22, 10);

// "pembayaran" at 1.04 -> dark editorial badge snaps cleanly below Rp38.000
var s1aPill = addLabelPill(s1a, "PayBadge", C_CARD_DARK, 316, 504, 464, 78, -14, 1.04, -52, 2.90);
s1aPill.property("Transform").property("Z Rotation").setValue(-1.4);
var s1aPay = make3DTxt(s1a, "PEMBAYARAN QRIS", {
  x: 316, y: 520, size: 44, style: "Bold", tracking: -12, color: EC.COLOR.CREAM, rot: -1.4, center: true
}, -20);
EC.animSnap(s1aPay, 1.04, 0.16, -52, 0, 110);

// "berhasil" at 1.62 -> bold ink headline + orange hand-drawn oval
var s1aBer = make3DTxt(s1a, "BERHASIL.", {
  x: 114, y: 710, size: 128, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s1aBer, 1.62, 0.18, 0, 18, 120);
EC.addLineBoil(s1aBer, 2.8, 22, 10);

var s1aOval = s1a.layers.add(gOvalOrange);
EC.set3DPlane(s1aOval, 422, 664, -22);
s1aOval.property("Transform").property("Scale").setValue([132, 68, 100]);
EC.animRadialReveal(s1aOval, 1.64, 1.98, 245);
EC.addLineBoil(s1aOval, 3.6, 20, 10);

// Props: Shopping basket (left counter context) + Hero Smartphone "Berhasil · Rp38.000" (right, visible from Frame 0)
var s1aBasket = s1a.layers.add(pBasket);
EC.addRostrumDrop3D(s1aBasket, 0.10, 0.42, [-140, 1520, -280], [292, 1450, -60], 62, 48, -18, 4.5, false, -22);

var s1aPhone = s1a.layers.add(pPhone);
EC.addRostrumDrop3D(s1aPhone, 0.00, 0.28, [790, 1380, -260], [748, 1320, -115], 82, 68, 10, -3.5, false, -26);
addTapePin(s1a, 868, 956, -132, 78, 20, 0.30);

EC.addForegroundScrap(s1a, gScrapOrg, 990, 1775, -22, 18);
EC.addForegroundScrap(s1a, gScrapCream, 78, 1805, 16, 20);
EC.add3DCamera(s1a, 2.90, [505, 945, -1485], [575, 975, -1360], 1.62);

// =========================================================================
// SCENE 1B (2.54 - 5.96s | active 2.54 - 5.70s): Two-Side Contrast — "Belum masuk, Kak." / "Lu scan lagi?"
// Whisper: kasirnya 2.54, belum 3.14, masuk 3.68, Kak 3.92, Lu 4.62, scan 4.74, lagi 5.00
// Local time = main - 2.54
// =========================================================================
var s1b = app.project.items.addComp("S1B_BelumMasuk", EC.W, EC.H, 1, 3.48, EC.FPS);
s1b.motionBlur = true;
make3DBG(s1b, fPaperDark);

var s1bKick = make3DTxt(s1b, "KASIRNYA BILANG:", {
  x: 86, y: 248, size: 46, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s1bKick, 0.00, 0.14, -28, 0, 100);

var s1bBel = make3DTxt(s1b, "\"BELUM", {
  x: 82, y: 406, size: 134, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s1bBel, 0.60, 0.18, 0, 0, 122);
EC.addGlow(s1bBel, 58, 48, 0.72);
EC.addLineBoil(s1bBel, 3.0, 22, 10);

var s1bMas = make3DTxt(s1b, "MASUK,", {
  x: 82, y: 556, size: 122, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s1bMas, 1.14, 0.18, 0, 22, 112);
EC.addLineBoil(s1bMas, 2.6, 22, 10);

var s1bKak = make3DTxt(s1b, "KAK.\"", {
  x: 590, y: 556, size: 122, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -0.6
}, -15);
EC.animSnap(s1bKak, 1.38, 0.18, 0, 0, 122);
EC.addGlow(s1bKak, 58, 46, 0.72);
EC.addLineBoil(s1bKak, 3.0, 22, 10);

var s1bUL = s1b.layers.add(gUnderline);
EC.set3DPlane(s1bUL, 482, 622, -22, 130);
EC.animLinearReveal(s1bUL, 1.38, 1.72, 270);
EC.addLineBoil(s1bUL, 3.2, 18, 10);

// "Lu scan lagi?" at 4.62 (local 2.08)
var s1bScanCard = addLabelPill(s1b, "ScanCard", EC.COLOR.CREAM, 434, 742, 696, 112, -16, 2.08, -64, 3.48);
s1bScanCard.property("Transform").property("Z Rotation").setValue(-1.4);
var s1bScanTxt = make3DTxt(s1b, "LU SCAN LAGI?", {
  x: 434, y: 769, size: 74, style: "Bold", tracking: -38, color: EC.COLOR.INK, rot: -1.4, center: true
}, -22);
EC.animSnap(s1bScanTxt, 2.08, 0.16, 0, 0, 116);
EC.addLineBoil(s1bScanTxt, 2.6, 22, 10);

// Two-side contrast tags right above the two opposing props
var s1bTagL = addLabelPill(s1b, "TagHP", EC.COLOR.CREAM, 272, 954, 376, 62, -10, 0.34, -40, 3.48);
s1bTagL.property("Transform").property("Z Rotation").setValue(-2.0);
var s1bTagLT = make3DTxt(s1b, "HP · Rp38.000", {
  x: 272, y: 966, size: 34, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: -2.0, center: true
}, -16);
EC.animSnap(s1bTagLT, 0.34, 0.14, -40, 0, 100);

var s1bTagR = addLabelPill(s1b, "TagKasir", EC.COLOR.ORANGE, 804, 954, 356, 62, -10, 0.60, 40, 3.48);
s1bTagR.property("Transform").property("Z Rotation").setValue(2.0);
var s1bTagRT = make3DTxt(s1b, "KASIR · BELUM", {
  x: 804, y: 966, size: 34, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: 2.0, center: true
}, -16);
EC.animSnap(s1bTagRT, 0.60, 0.14, 40, 0, 100);

// Compare arrows bridging smartphone (left) <-> brass service bell (right)
var s1bArr = s1b.layers.add(gArrows);
EC.set3DPlane(s1bArr, 540, 1140, -40, 56);
EC.animLinearReveal(s1bArr, 0.64, 1.00, 270);
EC.addGlow(s1bArr, 50, 28, 0.72);

// Opposing Props: Smartphone "Berhasil · Rp38.000" (left) vs Brass Counter Bell (right)
var s1bPhone = s1b.layers.add(pPhone);
EC.addRostrumDrop3D(s1bPhone, 0.04, 0.34, [-120, 1420, -320], [272, 1365, -110], 70, 56, -18, -5.0, true, -24);

var s1bBell = s1b.layers.add(pBell);
EC.addRostrumDrop3D(s1bBell, 0.18, 0.48, [1200, 1440, -340], [804, 1385, -115], 62, 48, 16, 4.0, true, -28);

EC.addForegroundScrap(s1b, gScrapOrg, 990, 1795, 22, 20);
EC.add3DCamera(s1b, 3.48, [570, 955, -1485], [505, 970, -1360], 2.20);

// =========================================================================
// SCENE 2 (5.70 - 7.54s | active 5.70 - 7.54s): "Tunggu dulu." — Hold, Don't Re-Scan
// Whisper: Tunggu 5.70, dulu 5.90, kalau 6.60, kasirnya 6.84, pakai 7.32
// Local time = main - 5.70
// =========================================================================
var s2 = app.project.items.addComp("S2_TungguDulu", EC.W, EC.H, 1, 1.92, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperCream);

var s2Tung = make3DTxt(s2, "TUNGGU", {
  x: 112, y: 398, size: 144, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.4
}, -15);
EC.animSnap(s2Tung, 0.00, 0.16, 0, 0, 126);
EC.addLineBoil(s2Tung, 3.2, 22, 10);

var s2Oval = s2.layers.add(gOvalOrange);
EC.set3DPlane(s2Oval, 424, 348, -22);
s2Oval.property("Transform").property("Scale").setValue([128, 72, 100]);
EC.animRadialReveal(s2Oval, 0.24, 0.56, 245);
EC.addLineBoil(s2Oval, 3.6, 20, 10);

var s2Dulu = make3DTxt(s2, "DULU.", {
  x: 84, y: 568, size: 152, style: "Bold", tracking: -56, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s2Dulu, 0.20, 0.16, 0, 22, 114);
EC.addLineBoil(s2Dulu, 2.8, 22, 10);

// Editorial stop strip on "kalau kasirnya" (6.60 -> local 0.90)
var s2Strip = addLabelPill(s2, "StopCard", C_CARD_DARK, 492, 742, 816, 108, -12, 0.90, -68, 1.92);
s2Strip.property("Transform").property("Z Rotation").setValue(-1.0);
var s2Stop = make3DTxt(s2, "JANGAN SCAN ULANG DULU", {
  x: 492, y: 762, size: 54, style: "Bold", tracking: -24, color: EC.COLOR.CREAM, rot: -1.0, center: true
}, -18);
EC.animSnap(s2Stop, 0.90, 0.16, 0, 0, 110);

// Props: QRIS acrylic stand held on desk + Banknote stack (real money at stake!)
var s2Notes = s2.layers.add(pNotes);
EC.addRostrumDrop3D(s2Notes, 0.14, 0.44, [-120, 1520, -280], [268, 1468, -55], 56, 44, -20, 11.0, false, -22);

var s2Qris = s2.layers.add(pQris);
EC.addRostrumDrop3D(s2Qris, 0.04, 0.34, [820, 1440, -340], [678, 1345, -115], 82, 66, 14, -5.5, false, -28);
addTapePin(s2, 804, 966, -132, 78, 18, 0.38);

EC.addForegroundScrap(s2, gScrapCream, 88, 1795, -18, 20);
EC.add3DCamera(s2, 1.92, [500, 950, -1490], [575, 970, -1365], 0.02);

// =========================================================================
// SCENE 3 (7.54 - 10.56s | active 7.54 - 10.26s): "mesin EDC BCA, hasil pembayaran bisa..."
// Whisper: mesin 7.54, EDC 7.86, BCA 8.26, hasil 9.32, pembayaran 9.40, bisa 9.92
// Local time = main - 7.54
// =========================================================================
var s3 = app.project.items.addComp("S3_EdcBca", EC.W, EC.H, 1, 3.08, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperDark);

var s3Kick = make3DTxt(s3, "KALAU KASIRNYA PAKAI MESIN:", {
  x: 86, y: 248, size: 40, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s3Kick, 0.00, 0.14, -24, 0, 100);

var s3Edc = make3DTxt(s3, "EDC", {
  x: 82, y: 432, size: 168, style: "Bold", tracking: -56, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s3Edc, 0.32, 0.18, 0, 0, 124);
EC.addGlow(s3Edc, 58, 48, 0.72);
EC.addLineBoil(s3Edc, 3.0, 22, 10);

var s3Bca = make3DTxt(s3, "BCA", {
  x: 458, y: 432, size: 168, style: "Bold", tracking: -56, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s3Bca, 0.72, 0.18, 0, 22, 114);
EC.addLineBoil(s3Bca, 2.8, 22, 10);

var s3UL = s3.layers.add(gUnderline);
EC.set3DPlane(s3UL, 444, 488, -22, 122);
EC.animLinearReveal(s3UL, 0.76, 1.12, 270);
EC.addLineBoil(s3UL, 3.2, 18, 10);

var s3Hasil = make3DTxt(s3, "hasil pembayaran", {
  x: 88, y: 632, size: 76, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s3Hasil, 1.78, 0.18, -28, 0, 100);

var s3BisaP = addLabelPill(s3, "BisaPill", EC.COLOR.CREAM, 252, 756, 336, 78, -10, 2.38, -45, 3.08);
s3BisaP.property("Transform").property("Z Rotation").setValue(-1.2);
var s3BisaT = make3DTxt(s3, "BISA JADI...", {
  x: 252, y: 773, size: 46, style: "Bold", tracking: -16, color: EC.COLOR.INK, rot: -1.2, center: true
}, -16);
EC.animSnap(s3BisaT, 2.38, 0.16, -45, 0, 108);

// Props: QRIS stand (tucked left-back) + Hero Cash Register (center-right)
var s3Qris = s3.layers.add(pQris);
EC.addRostrumDrop3D(s3Qris, 0.22, 0.54, [-120, 1460, -280], [216, 1412, -45], 56, 44, -18, -8.5, true, -24);

var s3Reg = s3.layers.add(pRegister);
EC.addRostrumDrop3D(s3Reg, 0.02, 0.34, [820, 1520, -350], [608, 1345, -115], 82, 66, 14, -2.5, true, -28);

EC.addForegroundScrap(s3, gScrapOrg, 985, 1790, -20, 22);
EC.add3DCamera(s3, 3.08, [575, 950, -1485], [500, 975, -1355], 0.32);

// =========================================================================
// SCENE 4 (10.26 - 12.16s | active 10.26 - 12.16s): "belum muncul di mesin. Padahal..."
// Whisper: belum 10.26, muncul 10.50, di 10.82, mesin 10.98, Padahal 11.66
// Local time = main - 10.26
// =========================================================================
var s4 = app.project.items.addComp("S4_BelumMuncul", EC.W, EC.H, 1, 1.98, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperCream);

var s4Kick = make3DTxt(s4, "STATUS DI EDC BCA:", {
  x: 86, y: 248, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4Kick, 0.00, 0.14, -24, 0, 100);

var s4Bel = make3DTxt(s4, "BELUM", {
  x: 82, y: 410, size: 144, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -1.0
}, 0);
EC.animSnap(s4Bel, 0.00, 0.16, 0, 20, 110);
EC.addLineBoil(s4Bel, 2.8, 22, 10);

var s4HL = s4.layers.add(gHighlight);
EC.set3DPlane(s4HL, 424, 528, 6, 132);
EC.animLinearReveal(s4HL, 0.24, 0.58, 270);
EC.addLineBoil(s4HL, 2.8, 20, 10);

var s4Mun = make3DTxt(s4, "MUNCUL", {
  x: 82, y: 568, size: 144, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -15);
EC.animSnap(s4Mun, 0.24, 0.18, 0, 0, 122);
EC.addLineBoil(s4Mun, 3.0, 22, 10);

var s4Mes = make3DTxt(s4, "DI MESIN.", {
  x: 84, y: 716, size: 118, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s4Mes, 0.72, 0.18, -28, 0, 108);
EC.addLineBoil(s4Mes, 2.6, 22, 10);

// "Padahal" at 11.66 (local 1.40) -> sets up the side-by-side reveal in S5
var s4PadP = addLabelPill(s4, "PadahalPill", C_CARD_DARK, 276, 836, 384, 78, -14, 1.40, -48, 1.98);
s4PadP.property("Transform").property("Z Rotation").setValue(-1.2);
var s4PadT = make3DTxt(s4, "PADAHAL...", {
  x: 276, y: 853, size: 46, style: "Bold", tracking: -14, color: EC.COLOR.CREAM, rot: -1.2, center: true
}, -20);
EC.animSnap(s4PadT, 1.40, 0.14, -48, 0, 108);

// Props: Cash register at opposite angle (+3.5 deg) + Service bell counter accent
var s4Bell = s4.layers.add(pBell);
EC.addRostrumDrop3D(s4Bell, 0.16, 0.46, [-100, 1560, -280], [220, 1485, -70], 52, 40, -14, -6.0, false, -24);

var s4Reg = s4.layers.add(pRegister);
EC.addRostrumDrop3D(s4Reg, 0.04, 0.34, [720, 1540, -340], [605, 1378, -115], 80, 64, 16, 3.5, false, -28);
addTapePin(s4, 345, 1075, -132, 78, -18, 0.38);

EC.addForegroundScrap(s4, gScrapCream, 90, 1795, 18, 20);
EC.addForegroundScrap(s4, gScrapOrg, 985, 1770, -22, 18);
EC.add3DCamera(s4, 1.98, [505, 945, -1490], [580, 975, -1355]);

// =========================================================================
// SCENE 5 (12.16 - 14.58s | active 12.16 - 14.28s): Side-by-Side — HP Berhasil vs Mesin Belum
// Whisper: HP 12.16, tertulis 12.76, berhasil 13.16
// Local time = main - 12.16
// =========================================================================
var s5 = app.project.items.addComp("S5_Kontras", EC.W, EC.H, 1, 2.48, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperDark);

var s5Kick = make3DTxt(s5, "DI HP LU SUDAH TERTULIS:", {
  x: 86, y: 248, size: 42, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s5Kick, 0.00, 0.14, -24, 0, 100);

var s5Ter = make3DTxt(s5, "tercatat", {
  x: 88, y: 348, size: 64, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s5Ter, 0.60, 0.16, -24, 0, 100);

var s5Ber = make3DTxt(s5, "BERHASIL.", {
  x: 112, y: 506, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -18);
EC.animSnap(s5Ber, 1.00, 0.18, 0, 0, 124);
EC.addGlow(s5Ber, 58, 48, 0.72);
EC.addLineBoil(s5Ber, 3.0, 22, 10);

var s5Oval = s5.layers.add(gOvalOrange);
EC.set3DPlane(s5Oval, 434, 458, -24);
s5Oval.property("Transform").property("Scale").setValue([136, 70, 100]);
EC.animRadialReveal(s5Oval, 1.02, 1.38, 245);
EC.addLineBoil(s5Oval, 3.6, 20, 10);

// Side-by-side status cards: Left (HP: Rp38.000 BERHASIL) vs Right (MESIN EDC: BELUM MUNCUL)
var s5CardL = addLabelPill(s5, "CardHP", EC.COLOR.CREAM, 294, 718, 424, 154, -10, 0.04, -50, 2.48);
s5CardL.property("Transform").property("Z Rotation").setValue(-1.2);
var s5L1 = make3DTxt(s5, "HP · Rp38.000", {
  x: 294, y: 696, size: 40, style: "Bold", tracking: -12, color: EC.COLOR.INK, rot: -1.2, center: true
}, -16);
EC.animSnap(s5L1, 0.04, 0.14, -50, 0, 100);
var s5L2 = make3DTxt(s5, "BERHASIL", {
  x: 294, y: 762, size: 52, style: "Bold", tracking: -20, color: EC.COLOR.ORANGE, rot: -1.2, center: true
}, -18);
EC.animSnap(s5L2, 1.00, 0.16, 0, 0, 118);

var s5CardR = addLabelPill(s5, "CardEDC", C_CARD_SLATE, 786, 718, 424, 154, -10, 0.34, 50, 2.48);
s5CardR.property("Transform").property("Z Rotation").setValue(1.2);
var s5R1 = make3DTxt(s5, "MESIN EDC", {
  x: 786, y: 696, size: 40, style: "Bold", tracking: -12, color: C_MUTED_LIGHT, rot: 1.2, center: true
}, -16);
EC.animSnap(s5R1, 0.34, 0.14, 50, 0, 100);
var s5R2 = make3DTxt(s5, "BELUM MUNCUL", {
  x: 786, y: 762, size: 42, style: "Bold", tracking: -18, color: EC.COLOR.CREAM, rot: 1.2, center: true
}, -18);
EC.animSnap(s5R2, 0.34, 0.14, 50, 0, 100);

var s5Arr = s5.layers.add(gArrows);
EC.set3DPlane(s5Arr, 540, 888, -22, 72);
EC.animLinearReveal(s5Arr, 1.02, 1.36, 270);
EC.addGlow(s5Arr, 52, 26, 0.72);

// Side-by-side Props: Smartphone (left) vs Cash Register (right)
var s5Phone = s5.layers.add(pPhone);
EC.addRostrumDrop3D(s5Phone, 0.04, 0.34, [-120, 1420, -320], [282, 1360, -115], 70, 56, -16, -4.5, true, -24);

var s5Reg = s5.layers.add(pRegister);
EC.addRostrumDrop3D(s5Reg, 0.14, 0.44, [1180, 1440, -340], [776, 1375, -105], 68, 54, 16, 3.5, true, -26);

EC.addForegroundScrap(s5, gScrapOrg, 86, 1795, 20, 22);
EC.add3DCamera(s5, 2.48, [575, 955, -1485], [500, 970, -1360], 1.00);

// =========================================================================
// SCENE 6 (14.28 - 17.32s | active 14.28 - 17.32s): "Kasir bisa cek transaksi QRIS yang tadi di mesinnya."
// Whisper: Kasir 14.28, bisa 14.74, cek 14.96, transaksi 15.22, QRIS 15.66, tadi 16.14, mesinnya 16.62
// Local time = main - 14.28
// =========================================================================
var s6 = app.project.items.addComp("S6_KasirCek", EC.W, EC.H, 1, 3.12, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperCream);

var s6Kick = make3DTxt(s6, "DI MESIN EDC BCA:", {
  x: 86, y: 248, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s6Kick, 0.00, 0.14, -24, 0, 100);

var s6Kasir = make3DTxt(s6, "KASIR BISA", {
  x: 84, y: 386, size: 112, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -0.6
}, 0);
EC.animSnap(s6Kasir, 0.00, 0.18, 0, 20, 108);
EC.addLineBoil(s6Kasir, 2.4, 22, 10);

var s6HL = s6.layers.add(gHighlight);
EC.set3DPlane(s6HL, 456, 492, 6, 138);
EC.animLinearReveal(s6HL, 0.68, 1.02, 270);
EC.addLineBoil(s6HL, 2.8, 20, 10);

var s6Cek = make3DTxt(s6, "CEK TRANSAKSI", {
  x: 82, y: 526, size: 108, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s6Cek, 0.68, 0.18, 0, 0, 120);
EC.addLineBoil(s6Cek, 3.0, 22, 10);

var s6Qris = make3DTxt(s6, "QRIS YANG TADI", {
  x: 84, y: 660, size: 96, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s6Qris, 1.38, 0.18, -28, 0, 108);
EC.addLineBoil(s6Qris, 2.6, 22, 10);

// Grounded BCA Merchant Guide menu reference + consistent Rp38.000 nominal on "mesinnya" (16.62 -> local 2.34)
var s6Badge = addLabelPill(s6, "MenuBCA", C_CARD_DARK, 494, 792, 824, 96, -14, 2.34, -60, 3.12);
s6Badge.property("Transform").property("Z Rotation").setValue(-1.0);
var s6BadgeT = make3DTxt(s6, "LIST TRANSAKSI TERTUNDA · Rp38.000", {
  x: 494, y: 806, size: 36, style: "Bold", tracking: -8, color: EC.COLOR.CREAM, rot: -1.0, center: true
}, -20);
EC.animSnap(s6BadgeT, 2.34, 0.16, -60, 0, 108);

// Props: QRIS stand (left) + Cash Register (right hero)
var s6QrisP = s6.layers.add(pQris);
EC.addRostrumDrop3D(s6QrisP, 0.20, 0.50, [-120, 1460, -280], [218, 1388, -75], 62, 50, -16, -6.5, false, -24);

var s6Reg = s6.layers.add(pRegister);
EC.addRostrumDrop3D(s6Reg, 0.04, 0.34, [820, 1520, -340], [648, 1348, -115], 80, 66, 16, 2.8, false, -26);
addTapePin(s6, 464, 1022, -132, 78, -14, 0.38);
addTapePin(s6, 848, 1044, -132, 78, 16, 0.44);

EC.addForegroundScrap(s6, gScrapCream, 985, 1785, 20, 20);
EC.add3DCamera(s6, 3.12, [500, 950, -1485], [580, 975, -1355]);

// =========================================================================
// SCENE 7 (17.32 - 20.84s | active 17.32 - 20.56s): "Kalau statusnya berhasil, bukti bayarnya bisa dicetak."
// Whisper: Kalau 17.32, statusnya 17.52, berhasil 18.00, bukti 18.78, bayarnya 18.96, bisa 19.24, dicetak 19.48
// Local time = main - 17.32
// =========================================================================
var s7 = app.project.items.addComp("S7_BuktiCetak", EC.W, EC.H, 1, 3.58, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperDark);

var s7Kick = make3DTxt(s7, "KALAU STATUSNYA:", {
  x: 86, y: 256, size: 52, style: "SemiBold", tracking: -12, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s7Kick, 0.00, 0.14, -24, 0, 100);

var s7Ber = make3DTxt(s7, "BERHASIL,", {
  x: 112, y: 422, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -18);
EC.animSnap(s7Ber, 0.68, 0.18, 0, 0, 124);
EC.addGlow(s7Ber, 58, 48, 0.72);
EC.addLineBoil(s7Ber, 3.0, 22, 10);

var s7Oval = s7.layers.add(gOvalOrange);
EC.set3DPlane(s7Oval, 434, 374, -24);
s7Oval.property("Transform").property("Scale").setValue([136, 70, 100]);
EC.animRadialReveal(s7Oval, 0.70, 1.06, 245);
EC.addLineBoil(s7Oval, 3.6, 20, 10);

var s7Buk = make3DTxt(s7, "BUKTI BAYARNYA", {
  x: 84, y: 568, size: 92, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s7Buk, 1.46, 0.18, -28, 0, 108);
EC.addLineBoil(s7Buk, 2.6, 22, 10);

// "dicetak" at 19.48 (local 2.16) -> bright cream impact card + receipt nominal tag
var s7CetakCard = addLabelPill(s7, "CetakCard", EC.COLOR.CREAM, 496, 718, 840, 120, -14, 2.16, -64, 3.58);
s7CetakCard.property("Transform").property("Z Rotation").setValue(-1.2);
var s7Cetak = make3DTxt(s7, "BISA DICETAK.", {
  x: 496, y: 746, size: 78, style: "Bold", tracking: -40, color: EC.COLOR.INK, rot: -1.2, center: true
}, -20);
EC.animSnap(s7Cetak, 2.16, 0.18, 0, 0, 120);
EC.addLineBoil(s7Cetak, 2.8, 22, 10);

var s7NomPill = addLabelPill(s7, "StrukNom", EC.COLOR.ORANGE, 276, 846, 384, 62, -16, 2.20, -40, 3.58);
s7NomPill.property("Transform").property("Z Rotation").setValue(-1.2);
var s7NomTxt = make3DTxt(s7, "STRUK · Rp38.000", {
  x: 276, y: 859, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: -1.2, center: true
}, -22);
EC.animSnap(s7NomTxt, 2.20, 0.14, -40, 0, 100);

// Props: Hero Cash Register (macro scale showing printed receipt sticking out of top!) + Banknote stack accent
var s7Notes = s7.layers.add(pNotes);
EC.addRostrumDrop3D(s7Notes, 0.34, 0.64, [1180, 1620, -280], [868, 1580, -55], 50, 40, 22, 12.0, true, -22);

var s7Reg = s7.layers.add(pRegister);
EC.addRostrumDrop3D(s7Reg, 0.04, 0.36, [580, 1560, -360], [545, 1370, -120], 90, 74, 12, -2.5, true, -30);

EC.addForegroundScrap(s7, gScrapOrg, 985, 1790, 22, 22);
EC.add3DCamera(s7, 3.58, [575, 955, -1485], [500, 970, -1360], 2.16);

// =========================================================================
// SCENE 8A (20.56 - 23.22s | active 20.56 - 22.92s): "Jadi sebelum scan lagi, coba bilang,"
// Whisper: Jadi 20.56, sebelum 20.92, scan 21.40, lagi 21.56, coba 22.04, bilang 22.20
// Local time = main - 20.56
// =========================================================================
var s8a = app.project.items.addComp("S8A_SebelumScan", EC.W, EC.H, 1, 2.72, EC.FPS);
s8a.motionBlur = true;
make3DBG(s8a, fPaperCream);

var s8aKick = make3DTxt(s8a, "JADI SEBELUM", {
  x: 86, y: 254, size: 48, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s8aKick, 0.00, 0.14, -24, 0, 100);

var s8aHL = s8a.layers.add(gHighlight);
EC.set3DPlane(s8aHL, 426, 388, 6, 132);
EC.animLinearReveal(s8aHL, 0.84, 1.18, 270);
EC.addLineBoil(s8aHL, 2.8, 20, 10);

var s8aScan = make3DTxt(s8a, "SCAN", {
  x: 82, y: 428, size: 144, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.2
}, -15);
EC.animSnap(s8aScan, 0.84, 0.18, 0, 0, 124);
EC.addLineBoil(s8aScan, 3.2, 22, 10);

var s8aLagi = make3DTxt(s8a, "LAGI,", {
  x: 524, y: 428, size: 144, style: "Bold", tracking: -54, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s8aLagi, 1.00, 0.18, 0, 22, 114);
EC.addLineBoil(s8aLagi, 2.8, 22, 10);

var s8aUL = s8a.layers.add(gUnderline);
EC.set3DPlane(s8aUL, 456, 486, -22, 126);
EC.animLinearReveal(s8aUL, 1.04, 1.38, 270);
EC.addLineBoil(s8aUL, 3.2, 18, 10);

var s8aBil = make3DTxt(s8a, "coba bilang ke kasir:", {
  x: 88, y: 634, size: 74, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s8aBil, 1.48, 0.18, -28, 0, 100);

// Props: QRIS stand (left) + Shopping basket (right — returning to checkout counter!)
var s8aBasket = s8a.layers.add(pBasket);
EC.addRostrumDrop3D(s8aBasket, 0.18, 0.48, [1180, 1490, -280], [742, 1418, -80], 66, 54, 18, 4.0, false, -24);

var s8aQris = s8a.layers.add(pQris);
EC.addRostrumDrop3D(s8aQris, 0.04, 0.34, [-120, 1420, -340], [312, 1345, -115], 76, 62, -16, -4.5, false, -26);
addTapePin(s8a, 312, 972, -132, 78, -12, 0.38);

EC.addForegroundScrap(s8a, gScrapCream, 88, 1795, -18, 20);
EC.add3DCamera(s8a, 2.72, [500, 950, -1485], [575, 970, -1360]);

// =========================================================================
// SCENE 8B (22.92 - 25.50s | active 22.92 - 25.50s): Closing — "Kak, boleh cek dulu transaksi yang tadi?"
// Whisper: Kak/boleh 22.92, cek 23.32, dulu 23.56, transaksi 23.74, yang 24.16, tadi 24.28
// Local time = main - 22.92
// =========================================================================
var s8b = app.project.items.addComp("S8B_Closing", EC.W, EC.H, 1, 2.64, EC.FPS);
s8b.motionBlur = true;
make3DBG(s8b, fPaperDark);

var s8bPill = addLabelPill(s8b, "SopanBadge", EC.COLOR.ORANGE, 282, 248, 396, 66, 0, 0.00, -40, 2.64);
s8bPill.property("Transform").property("Z Rotation").setValue(-0.8);
var s8bTag = make3DTxt(s8b, "BILANG KE KASIR:", {
  x: 282, y: 262, size: 36, style: "Bold", tracking: 10, color: EC.COLOR.INK, rot: -0.8, center: true
}, -6);
EC.animSnap(s8bTag, 0.00, 0.14, -40, 0, 100);

var s8bKak = make3DTxt(s8b, "\"KAK, BOLEH", {
  x: 84, y: 414, size: 112, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -0.8
}, -10);
EC.animSnap(s8bKak, 0.00, 0.18, 0, 20, 110);
EC.addLineBoil(s8bKak, 2.6, 22, 10);

var s8bCek = make3DTxt(s8b, "CEK DULU", {
  x: 82, y: 562, size: 132, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.0
}, -18);
EC.animSnap(s8bCek, 0.40, 0.18, 0, 0, 124);
EC.addGlow(s8bCek, 58, 48, 0.72);
EC.addLineBoil(s8bCek, 3.0, 22, 10);

var s8bUL = s8b.layers.add(gUnderline);
EC.set3DPlane(s8bUL, 404, 604, -24, 114);
EC.animLinearReveal(s8bUL, 0.44, 0.80, 270);
EC.addLineBoil(s8bUL, 3.2, 18, 10);

var s8bTrans = make3DTxt(s8b, "TRANSAKSI", {
  x: 84, y: 736, size: 110, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s8bTrans, 0.82, 0.18, -28, 0, 108);
EC.addLineBoil(s8bTrans, 2.6, 22, 10);

var s8bTadi = make3DTxt(s8b, "yang tadi?\"", {
  x: 88, y: 848, size: 84, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s8bTadi, 1.36, 0.18, -24, 0, 100);

// Consistent Rp38.000 · EDC BCA subtle dark pill cleanly to the right of "yang tadi?"
var s8bCtx = addLabelPill(s8b, "CtxBadge", C_CARD_SLATE, 778, 826, 356, 66, -10, 1.44, 44, 2.64);
s8bCtx.property("Transform").property("Z Rotation").setValue(1.0);
var s8bCtxT = make3DTxt(s8b, "Rp38.000 · EDC BCA", {
  x: 778, y: 838, size: 32, style: "Bold", tracking: -8, color: EC.COLOR.CREAM, rot: 1.0, center: true
}, -16);
EC.animSnap(s8bCtxT, 1.44, 0.16, 44, 0, 100);

// Bookend Props: Smartphone "Berhasil · Rp38.000" (left) + Brass Counter Bell (right)
var s8bPhone = s8b.layers.add(pPhone);
EC.addRostrumDrop3D(s8bPhone, 0.04, 0.34, [-120, 1440, -320], [282, 1368, -115], 70, 56, -16, -4.0, true, -24);

var s8bBell = s8b.layers.add(pBell);
EC.addRostrumDrop3D(s8bBell, 0.16, 0.46, [1180, 1460, -340], [792, 1388, -110], 62, 48, 16, 3.5, true, -28);

EC.addForegroundScrap(s8b, gScrapOrg, 985, 1785, -20, 20);
EC.addForegroundScrap(s8b, gScrapCream, 85, 1810, 16, 20);
EC.add3DCamera(s8b, 2.64, [570, 950, -1485], [505, 970, -1370], 0.40);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 25.50s) — 10 Scenes, 9 Varied Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Stacking order (bottom -> top) verified for every outgoing & incoming transition overlap:
var l8b = main.layers.add(s8b); l8b.startTime = 22.92; l8b.inPoint = 22.92; l8b.outPoint = 25.50;
var l7  = main.layers.add(s7);  l7.startTime  = 17.32; l7.inPoint  = 17.32; l7.outPoint  = 20.84;
var l8a = main.layers.add(s8a); l8a.startTime = 20.56; l8a.inPoint = 20.56; l8a.outPoint = 23.22;
var l6  = main.layers.add(s6);  l6.startTime  = 14.28; l6.inPoint  = 14.28; l6.outPoint  = 17.32;
var l5  = main.layers.add(s5);  l5.startTime  = 12.16; l5.inPoint  = 12.16; l5.outPoint  = 14.58;
var l3  = main.layers.add(s3);  l3.startTime  = 7.54;  l3.inPoint  = 7.54;  l3.outPoint  = 10.56;
var l4  = main.layers.add(s4);  l4.startTime  = 10.26; l4.inPoint  = 10.26; l4.outPoint  = 12.16;
var l2  = main.layers.add(s2);  l2.startTime  = 5.70;  l2.inPoint  = 5.70;  l2.outPoint  = 7.54;
var l1b = main.layers.add(s1b); l1b.startTime = 2.54;  l1b.inPoint = 2.54;  l1b.outPoint = 5.96;
var l1a = main.layers.add(s1a); l1a.startTime = 0.00;  l1a.inPoint = 0.00;  l1a.outPoint = 2.84;

// 9 Varied Physical Transitions (zero consecutive repeats, 100% CPU-safe):
// 1. S1A -> S1B: 3D Page Curl (bottom-right -> top-left, 315 deg)
EC.addPageCurl(l1a, 2.54, 2.84, 130);

// 2. S1B -> S2: Analog Darkroom Film Burn
EC.addFilmBurnOut(l1b, 5.70, 5.96, 23);

// 3. S2 -> S3: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l2, 7.36, 7.54, 76);

// 4. S3 -> S4: Serrated Paper Tear In — Horizontal Jaws (90 deg, S4 tears OVER S3)
EC.addPaperTearIn(l4, 10.26, 10.54);

// 5. S4 -> S5: Directional Whip Out — Horizontal (90 deg)
EC.addWhipOut(l4, 11.98, 12.16, 90, 95);

// 6. S5 -> S6: Reverse-Angle 3D Page Curl (top-right -> bottom-left, 225 deg)
var curlRev = l5.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(120);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(14.28, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(14.58, [-950, 2360]);

// 7. S6 -> S7: Directional Whip Out — Vertical (0 deg)
EC.addWhipOut(l6, 17.14, 17.32, 0, 95);

// 8. S7 -> S8A: Diagonal Editorial Paper Wipe In (45 deg, S8A wipes OVER S7)
var diagWipe = l8a.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(20.56, 100);
diagWipe.property("Transition Completion").setValueAtTime(20.82, 0);

// 9. S8A -> S8B: Bookend 3D Page Curl (bottom-right -> top-left, 315 deg)
EC.addPageCurl(l8a, 22.92, 23.22, 130);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,  0.00,  2.69);
EC.addHeaderSpan(main, gHeadLight, 2.69,  5.83);
EC.addHeaderSpan(main, gHeadDark,  5.83,  7.54);
EC.addHeaderSpan(main, gHeadLight, 7.54,  10.40);
EC.addHeaderSpan(main, gHeadDark,  10.40, 12.16);
EC.addHeaderSpan(main, gHeadLight, 12.16, 14.43);
EC.addHeaderSpan(main, gHeadDark,  14.43, 17.32);
EC.addHeaderSpan(main, gHeadLight, 17.32, 20.69);
EC.addHeaderSpan(main, gHeadDark,  20.69, 23.07);
EC.addHeaderSpan(main, gHeadLight, 23.07, 25.50);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_FINANCE_012 EffectCraft v5 3D Cinema Stop-Motion project.");
