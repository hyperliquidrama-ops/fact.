/**
 * FACT_AI_012 — Struk Palsu Buatan AI (Cek Angka Kecilnya)
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/):
 *   - receipt-printer-sticker.png  (S1A, S4A)
 *   - pos-terminal-sticker.png     (S1B, S3B)
 *   - calculator-sticker.png       (S2, S6)
 *   - receipt-roll-sticker.png     (S3A, S7)
 *   - percent-14-card-sticker.png  (S4B, S5)
 *   - wallet-cash-sticker.png      (S8)
 *
 * Locked duration: 33.50s @ 30fps, 1080x1920, 11 scenes + Main (12 comps),
 * 10 distinct physical transition patterns, alternating Cream / Dark backgrounds.
 * On-screen digits strictly limited to: 14%, 0%, 2025 (+ AppZen, SUBTOTAL).
 * Pure-CPU safe (Gaussian DOF only; zero cameralens).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 33.5;

// Tactile paper stocks & mixed master audio
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props
var pPrinter    = EC.imp(EC_A + "/props/receipt-printer-sticker.png");
var pPos        = EC.imp(EC_A + "/props/pos-terminal-sticker.png");
var pCalc       = EC.imp(EC_A + "/props/calculator-sticker.png");
var pRoll       = EC.imp(EC_A + "/props/receipt-roll-sticker.png");
var pCard14     = EC.imp(EC_A + "/props/percent-14-card-sticker.png");
var pWallet     = EC.imp(EC_A + "/props/wallet-cash-sticker.png");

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
  EC.animSnap(pill, tSnap, 0.16, dx || -45, 0, 100);
  return pill;
}

// =========================================================================
// SCENE 1A (0.00 - 2.74s | active 0.00 - 2.44s): Hook — Thermal Printer + "STRUK PALSU DARI AI?"
// Whisper: AI 0.00, sekarang 0.26, bisa 0.68, bikin 0.98, struk 1.28, palsu 1.50
// =========================================================================
var s1a = app.project.items.addComp("S1A_Hook", EC.W, EC.H, 1, 2.78, EC.FPS);
s1a.motionBlur = true;
make3DBG(s1a, fPaperCream);

// Frame 0 (t=0.05s) ALREADY shows bold hero headline + thermal receipt printer!
var s1aKick = make3DTxt(s1a, "AI SEKARANG BISA BIKIN", {
  x: 86, y: 248, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1aKick, 0.00, 0.14, -20, 0, 100);

var s1aHero = make3DTxt(s1a, "STRUK PALSU", {
  x: 96, y: 416, size: 116, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.2
}, -12);
EC.animSnap(s1aHero, 0.00, 0.18, 0, -10, 114);
EC.addLineBoil(s1aHero, 3.0, 22, 10);

var s1aSub = make3DTxt(s1a, "DARI AI?", {
  x: 96, y: 564, size: 112, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -0.6
}, 0);
EC.animSnap(s1aSub, 0.00, 0.20, 0, 16, 100);
EC.addLineBoil(s1aSub, 2.4, 24, 10);

// Hand-drawn orange oval circles "STRUK PALSU" on "bikin" (0.98) -> completes 1.32 (crisp on 1.45s cover!)
var s1aOval = s1a.layers.add(gOvalOrange);
EC.set3DPlane(s1aOval, 514, 374, -22);
s1aOval.property("Transform").property("Scale").setValue([146, 72, 100]);
EC.animRadialReveal(s1aOval, 0.98, 1.32, 245);
EC.addLineBoil(s1aOval, 3.6, 20, 10);

// Editorial dark tag pill snaps on "struk" (1.28) — clean visual anchor above printer
var s1aPill = addLabelPill(s1a, "HookBadge", C_CARD_DARK, 286, 728, 376, 94, -135, 1.28, -56, 2.78);
s1aPill.property("Transform").property("Z Rotation").setValue(-1.8);
var s1aTag = make3DTxt(s1a, "BUATAN AI", {
  x: 286, y: 749, size: 58, style: "Bold", tracking: -25, color: EC.COLOR.CREAM, rot: -1.8, center: true
}, -142);
EC.animSnap(s1aTag, 1.28, 0.16, 0, 0, 120);
EC.addLineBoil(s1aTag, 2.4, 22, 10);

// Hero studio prop: thermal receipt printer — clearly centered from Frame 0, lands at 0.28s
var s1aProp = s1a.layers.add(pPrinter);
EC.addRostrumDrop3D(s1aProp, 0.00, 0.28, [600, 1380, -250], [565, 1340, -115], 88, 74, 8, -2.5, false, -24);
addTapePin(s1a, 780, 970, -132, 82, 22, 0.30);

EC.addForegroundScrap(s1a, gScrapOrg, 985, 1770, -22, 18);
EC.addForegroundScrap(s1a, gScrapCream, 78, 1800, 16, 20);
EC.add3DCamera(s1a, 2.78, [505, 945, -1485], [575, 975, -1360]);

// =========================================================================
// SCENE 1B (2.44 - 6.08s | active 2.44 - 5.84s): "HITUNGAN DETIK." + "Kelihatan asli banget."
// Whisper: cuma 2.44, dalam 2.58, hitungan 2.76, detik 3.12, Kelihatan 4.10, asli 4.56, banget 5.18
// Local time = main - 2.44
// =========================================================================
var s1b = app.project.items.addComp("S1B_HitunganDetik", EC.W, EC.H, 1, 3.68, EC.FPS);
s1b.motionBlur = true;
make3DBG(s1b, fPaperDark);

var s1bLead = make3DTxt(s1b, "CUMA DALAM", {
  x: 86, y: 264, size: 58, style: "Bold", tracking: -20, color: EC.COLOR.CREAM
}, 10);
EC.animSnap(s1bLead, 0.00, 0.14, -30, 0, 100);

var s1bHit = make3DTxt(s1b, "HITUNGAN", {
  x: 82, y: 404, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s1bHit, 0.32, 0.18, 0, 0, 122);
EC.addGlow(s1bHit, 58, 48, 0.72);
EC.addLineBoil(s1bHit, 3.0, 22, 10);

var s1bDet = make3DTxt(s1b, "DETIK.", {
  x: 84, y: 552, size: 136, style: "Bold", tracking: -55, color: EC.COLOR.CREAM, rot: -0.8
}, -10);
EC.animSnap(s1bDet, 0.68, 0.18, 0, 24, 114);
EC.addLineBoil(s1bDet, 2.8, 22, 10);

// "Kelihatan asli banget." anchored at 4.10 / 4.56 / 5.18 (local 1.66 / 2.12 / 2.74)
var s1bKel = make3DTxt(s1b, "Kelihatan", {
  x: 88, y: 676, size: 70, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s1bKel, 1.66, 0.16, -26, 0, 100);

var s1bAsli = make3DTxt(s1b, "ASLI", {
  x: 84, y: 804, size: 106, style: "Bold", tracking: -48, color: EC.COLOR.CREAM
}, -10);
EC.animSnap(s1bAsli, 2.12, 0.16, 0, 22, 108);

var s1bBanget = make3DTxt(s1b, "BANGET.", {
  x: 344, y: 804, size: 106, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -0.8
}, -15);
EC.animSnap(s1bBanget, 2.74, 0.18, 0, 0, 122);
EC.addGlow(s1bBanget, 58, 44, 0.72);
EC.addLineBoil(s1bBanget, 2.8, 22, 10);

var s1bUL = s1b.layers.add(gUnderline);
EC.set3DPlane(s1bUL, 440, 858, -22, 118);
EC.animLinearReveal(s1bUL, 2.14, 2.52, 270);
EC.addLineBoil(s1bUL, 3.2, 18, 10);

// POS card terminal drops in 3D with desk shake at landing (local 0.32)
var s1bProp = s1b.layers.add(pPos);
EC.addRostrumDrop3D(s1bProp, 0.02, 0.32, [580, 1520, -350], [540, 1365, -115], 84, 65, -14, -2.5, true, -30);

EC.addForegroundScrap(s1b, gScrapOrg, 990, 1790, 24, 20);
EC.add3DCamera(s1b, 3.68, [570, 955, -1485], [505, 970, -1360], 0.32);

// =========================================================================
// SCENE 2 (5.84 - 10.38s | active 6.08 - 10.38s): Calculator + "AI NEBAK ANGKA" / "BUKAN BACA BENERAN"
// Whisper: Soalnya 6.08, AI 6.58, nebak 7.16, angka 7.54, masuk 8.14, akal 8.36, bukan 9.02, baca 9.14, beneran 9.36
// Local time = main - 5.84
// =========================================================================
var s2 = app.project.items.addComp("S2_NebakAngka", EC.W, EC.H, 1, 4.58, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperCream);

var s2Lead = make3DTxt(s2, "SOALNYA AI TUH:", {
  x: 86, y: 256, size: 46, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s2Lead, 0.24, 0.16, -32, 0, 100);

var s2HL = s2.layers.add(gHighlight);
EC.set3DPlane(s2HL, 445, 386, 6, 134);
EC.animLinearReveal(s2HL, 1.32, 1.66, 270);
EC.addLineBoil(s2HL, 2.8, 20, 10);

var s2Nebak = make3DTxt(s2, "NEBAK ANGKA", {
  x: 82, y: 422, size: 120, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -15);
EC.animSnap(s2Nebak, 1.32, 0.18, 0, 0, 122);
EC.addLineBoil(s2Nebak, 3.0, 22, 10);

var s2Akal = make3DTxt(s2, "yang paling masuk akal,", {
  x: 88, y: 534, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s2Akal, 2.30, 0.18, -28, 0, 100);

// Dark ink dossier box snaps on "bukan" (9.02 -> local 3.18) / "beneran" (9.36 -> local 3.52)
var s2Card = addLabelPill(s2, "BukanCard", C_CARD_DARK, 496, 744, 824, 236, -10, 3.18, -70, 4.58);
s2Card.property("Transform").property("Z Rotation").setValue(-1.2);

var s2Bukan = make3DTxt(s2, "BUKAN BACA", {
  x: 118, y: 712, size: 78, style: "Bold", tracking: -42, color: EC.COLOR.CREAM, rot: -1.2
}, -18);
EC.animSnap(s2Bukan, 3.18, 0.16, -36, 0, 106);

var s2Ben = make3DTxt(s2, "BENERAN.", {
  x: 118, y: 804, size: 82, style: "Bold", tracking: -45, color: EC.COLOR.ORANGE, rot: -1.2
}, -20);
EC.animSnap(s2Ben, 3.52, 0.18, 0, 18, 114);
EC.addLineBoil(s2Ben, 2.8, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 306, 832, -24, 76);
EC.animLinearReveal(s2UL, 3.54, 3.86, 270);

// Matte black desk calculator drops 3D cleanly below cards
var s2Prop = s2.layers.add(pCalc);
EC.addRostrumDrop3D(s2Prop, 0.24, 0.56, [1040, 1440, -340], [545, 1365, -115], 96, 75, 16, -2.5, false, -26);
addTapePin(s2, 240, 1060, -132, 76, -16, 0.58);
addTapePin(s2, 855, 1045, -132, 76, 15, 0.64);

EC.addForegroundScrap(s2, gScrapCream, 88, 1795, -18, 20);
EC.add3DCamera(s2, 4.58, [500, 950, -1490], [575, 970, -1365]);

// =========================================================================
// SCENE 3A (10.38 - 14.86s | active 10.38 - 14.54s): Receipt Roll + "RAPI SEMUA" / Nama Toko / Tanggal / Pajak
// Whisper: struk 10.38, bikin 10.96, rapi 11.48, semua 11.74, nama 12.30, Toko 12.38, Tanggal 13.14, Pajak 13.80
// Local time = main - 10.38
// =========================================================================
var s3a = app.project.items.addComp("S3A_RapiSemua", EC.W, EC.H, 1, 4.52, EC.FPS);
s3a.motionBlur = true;
make3DBG(s3a, fPaperDark);

var s3aLead = make3DTxt(s3a, "STRUK YANG DIA BIKIN:", {
  x: 86, y: 256, size: 46, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s3aLead, 0.00, 0.16, -28, 0, 100);

var s3aBisa = make3DTxt(s3a, "bisa terlihat", {
  x: 88, y: 344, size: 54, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s3aBisa, 0.58, 0.16, -22, 0, 100);

var s3aRapi = make3DTxt(s3a, "RAPI", {
  x: 82, y: 496, size: 146, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s3aRapi, 1.10, 0.18, 0, 0, 122);
EC.addGlow(s3aRapi, 58, 48, 0.72);
EC.addLineBoil(s3aRapi, 3.0, 22, 10);

var s3aSemua = make3DTxt(s3a, "SEMUA.", {
  x: 416, y: 496, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s3aSemua, 1.36, 0.18, 0, 24, 110);
EC.addLineBoil(s3aSemua, 2.6, 22, 10);

// 3 rapid-fire editorial detail tags synced to "nama Toko" (12.30), "Tanggal" (13.14), "Pajak" (13.80)
var s3aP1 = addLabelPill(s3a, "TagToko", EC.COLOR.CREAM, 266, 654, 360, 84, -8, 1.92, -55, 4.52);
s3aP1.property("Transform").property("Z Rotation").setValue(-1.6);
var s3aT1 = make3DTxt(s3a, "NAMA TOKO", {
  x: 266, y: 672, size: 46, style: "Bold", tracking: -15, color: EC.COLOR.INK, rot: -1.6, center: true
}, -14);
EC.animSnap(s3aT1, 1.92, 0.16, -55, 0, 108);

var s3aP2 = addLabelPill(s3a, "TagTanggal", EC.COLOR.ORANGE, 668, 654, 320, 84, -10, 2.76, 55, 4.52);
s3aP2.property("Transform").property("Z Rotation").setValue(1.4);
var s3aT2 = make3DTxt(s3a, "TANGGAL", {
  x: 668, y: 672, size: 46, style: "Bold", tracking: -15, color: EC.COLOR.INK, rot: 1.4, center: true
}, -16);
EC.animSnap(s3aT2, 2.76, 0.16, 55, 0, 108);

var s3aP3 = addLabelPill(s3a, "TagPajak", EC.COLOR.VIOLET, 386, 782, 290, 84, -12, 3.42, -50, 4.52);
s3aP3.property("Transform").property("Z Rotation").setValue(-1.0);
var s3aT3 = make3DTxt(s3a, "PAJAK", {
  x: 386, y: 800, size: 48, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: -1.0, center: true
}, -18);
EC.animSnap(s3aT3, 3.42, 0.16, -50, 0, 114);

// Curled receipt roll drops 3D onto darkroom desk
var s3aProp = s3a.layers.add(pRoll);
EC.addRostrumDrop3D(s3aProp, 0.04, 0.36, [-160, 1460, -340], [540, 1345, -115], 102, 82, -16, -2.2, true, -26);

EC.addForegroundScrap(s3a, gScrapOrg, 985, 1785, -20, 22);
EC.add3DCamera(s3a, 4.52, [575, 950, -1485], [500, 975, -1355]);

// =========================================================================
// SCENE 3B (14.54 - 17.00s | active 14.58 - 17.00s): "PADAHAL NGGAK PERNAH ADA TRANSAKSINYA."
// Whisper: Padahal 14.58, nggak 14.96, pernah 15.12, ada 15.28, transaksinya 15.62
// Local time = main - 14.54
// =========================================================================
var s3b = app.project.items.addComp("S3B_TanpaTransaksi", EC.W, EC.H, 1, 2.50, EC.FPS);
s3b.motionBlur = true;
make3DBG(s3b, fPaperCream);

var s3bPad = make3DTxt(s3b, "Padahal...", {
  x: 88, y: 274, size: 62, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s3bPad, 0.04, 0.14, -24, 0, 100);

var s3bNggak = make3DTxt(s3b, "NGGAK PERNAH", {
  x: 84, y: 428, size: 106, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -1.0
}, 0);
EC.animSnap(s3bNggak, 0.42, 0.16, 0, 22, 108);
EC.addLineBoil(s3bNggak, 2.6, 22, 10);

var s3bAda = make3DTxt(s3b, "ADA", {
  x: 84, y: 554, size: 102, style: "Bold", tracking: -45, color: EC.COLOR.INK
}, 0);
EC.animSnap(s3bAda, 0.74, 0.16, -28, 0, 100);

var s3bTrans = make3DTxt(s3b, "TRANSAKSINYA.", {
  x: 84, y: 696, size: 96, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s3bTrans, 1.08, 0.18, 0, 0, 122);
EC.addLineBoil(s3bTrans, 3.2, 20, 10);

// Hand-drawn black strike slash across "TRANSAKSINYA." emphasizing zero real transaction
var s3bUL = s3b.layers.add(gUnderline);
EC.set3DPlane(s3bUL, 480, 748, -22, 134);
EC.animLinearReveal(s3bUL, 1.12, 1.46, 270);
EC.addLineBoil(s3bUL, 3.4, 18, 10);

// POS terminal macro framing at opposite tilt (+4.5 deg) with tape pin
var s3bProp = s3b.layers.add(pPos);
EC.addRostrumDrop3D(s3bProp, 0.06, 0.36, [620, 1560, -360], [560, 1355, -115], 84, 65, 16, 4.5, false, -28);
addTapePin(s3b, 310, 990, -132, 80, -18, 0.40);

EC.addForegroundScrap(s3b, gScrapCream, 90, 1790, 18, 20);
EC.addForegroundScrap(s3b, gScrapOrg, 985, 1765, -24, 18);
EC.add3DCamera(s3b, 2.50, [505, 945, -1490], [580, 975, -1355], 1.08);

// =========================================================================
// SCENE 4A (16.96 - 21.04s | active 17.00 - 20.98s): "DATA APPZEN" / "STRUK PALSU KETANGKAP" / "SEPTEMBER 2025"
// Whisper: Data 17.00, AppZen 17.30, struk 18.32, palsu 18.60, ketangkap 19.12, September 19.42, 2025 19.78
// Local time = main - 16.96
// =========================================================================
var s4a = app.project.items.addComp("S4A_DataAppZen", EC.W, EC.H, 1, 4.12, EC.FPS);
s4a.motionBlur = true;
make3DBG(s4a, fPaperDark);

var s4aPill = addLabelPill(s4a, "AppZenBadge", EC.COLOR.ORANGE, 200, 250, 228, 66, 0, 0.04, -40, 4.12);
var s4aTag = make3DTxt(s4a, "DATA", {
  x: 200, y: 265, size: 42, style: "Bold", tracking: 24, color: EC.COLOR.INK, center: true
}, -6);
EC.animSnap(s4aTag, 0.04, 0.14, -40, 0, 100);

var s4aAppZen = make3DTxt(s4a, "APPZEN", {
  x: 84, y: 400, size: 118, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -0.8
}, -10);
EC.animSnap(s4aAppZen, 0.04, 0.18, 0, 20, 112);
EC.addLineBoil(s4aAppZen, 2.6, 22, 10);

var s4aStruk = make3DTxt(s4a, "STRUK PALSU", {
  x: 84, y: 516, size: 88, style: "Bold", tracking: -45, color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s4aStruk, 1.36, 0.16, 0, 22, 108);

var s4aKet = make3DTxt(s4a, "YANG KETANGKAP", {
  x: 84, y: 608, size: 78, style: "Bold", tracking: -42, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s4aKet, 2.16, 0.18, -32, 0, 100);

var s4aSep = make3DTxt(s4a, "SEPTEMBER", {
  x: 84, y: 718, size: 74, style: "Bold", tracking: -40, color: C_MUTED_LIGHT
}, -10);
EC.animSnap(s4aSep, 2.46, 0.16, 0, 20, 106);

var s4a2025 = make3DTxt(s4a, "2025", {
  x: 84, y: 854, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -18);
EC.animSnap(s4a2025, 2.82, 0.18, 0, 0, 122);
EC.addGlow(s4a2025, 58, 48, 0.72);
EC.addLineBoil(s4a2025, 3.0, 22, 10);

var s4aUL = s4a.layers.add(gUnderline);
EC.set3DPlane(s4aUL, 276, 902, -24, 88);
EC.animLinearReveal(s4aUL, 2.84, 3.18, 270);
EC.addLineBoil(s4aUL, 3.2, 18, 10);

// Receipt printer macro framing on darkroom background (+3.8 deg) — lands cleanly by 0.28s
var s4aProp = s4a.layers.add(pPrinter);
EC.addRostrumDrop3D(s4aProp, 0.00, 0.28, [740, 1440, -280], [565, 1365, -115], 88, 72, 12, 3.8, true, -24);

EC.addForegroundScrap(s4a, gScrapOrg, 86, 1795, 20, 22);
EC.add3DCamera(s4a, 4.12, [575, 955, -1485], [500, 970, -1360], 0.36);

// =========================================================================
// SCENE 4B (20.74 - 23.02s | active 20.98 - 23.02s): "14%" + "BUATAN AI." + Percent-14 Card
// Whisper: 14 20.98, persen 21.34, itu 21.80, buatan 21.96, AI 22.24
// Local time = main - 20.74
// =========================================================================
var s4b = app.project.items.addComp("S4B_EmpatBelas", EC.W, EC.H, 1, 2.32, EC.FPS);
s4b.motionBlur = true;
make3DBG(s4b, fPaperCream);

var s4bKick = make3DTxt(s4b, "DARI STRUK PALSU KETANGKAP:", {
  x: 86, y: 248, size: 38, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4bKick, 0.04, 0.14, -24, 0, 100);

var s4bNum = make3DTxt(s4b, "14%", {
  x: 132, y: 486, size: 212, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.4
}, -18);
EC.animSnap(s4bNum, 0.24, 0.18, 0, 0, 128);
EC.addLineBoil(s4bNum, 3.2, 22, 10);

// Hand-drawn black oval circles "14%" cleanly inside left & right margins
var s4bOval = s4b.layers.add(gOvalBlack);
EC.set3DPlane(s4bOval, 366, 412, -24);
s4bOval.property("Transform").property("Scale").setValue([94, 86, 100]);
EC.animRadialReveal(s4bOval, 0.30, 0.64, 240);
EC.addLineBoil(s4bOval, 3.6, 20, 10);

var s4bBuatan = make3DTxt(s4b, "BUATAN AI.", {
  x: 84, y: 662, size: 118, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s4bBuatan, 1.22, 0.18, 0, 22, 110);
EC.addLineBoil(s4bBuatan, 2.6, 22, 10);

var s4bNote = make3DTxt(s4b, "sampel AppZen, September 2025", {
  x: 88, y: 746, size: 46, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4bNote, 1.50, 0.16, -24, 0, 100);

// Bespoke orange "14%" studio card drops 3D with masking tape
var s4bProp = s4b.layers.add(pCard14);
EC.addRostrumDrop3D(s4bProp, 0.08, 0.38, [-140, 1420, -340], [540, 1345, -115], 96, 76, -18, -3.0, false, -28);
addTapePin(s4b, 540, 1045, -132, 82, 4, 0.42);

EC.addForegroundScrap(s4b, gScrapCream, 985, 1785, 20, 20);
EC.add3DCamera(s4b, 2.32, [500, 950, -1485], [575, 970, -1360], 0.26);

// =========================================================================
// SCENE 5 (22.98 - 25.00s | active 23.02 - 24.76s): "TAHUN SEBELUMNYA: 0%" (0% -> 14% contrast)
// Whisper: tahun 23.02, sebelumnya 23.18, 0 23.60, persen 23.82
// Local time = main - 22.98
// =========================================================================
var s5 = app.project.items.addComp("S5_NolPersen", EC.W, EC.H, 1, 2.06, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperDark);

var s5Lead = make3DTxt(s5, "TAHUN SEBELUMNYA:", {
  x: 86, y: 268, size: 52, style: "SemiBold", tracking: -12, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s5Lead, 0.04, 0.16, -30, 0, 100);

var s5Zero = make3DTxt(s5, "0%", {
  x: 540, y: 556, size: 242, style: "Bold", tracking: -60, color: EC.COLOR.LAVENDER, center: true, rot: -1.0
}, -20);
EC.animSnap(s5Zero, 0.62, 0.18, 0, 0, 128);
EC.addGlow(s5Zero, 54, 52, 0.72);
EC.addLineBoil(s5Zero, 3.0, 22, 10);

var s5UL = s5.layers.add(gUnderline);
EC.set3DPlane(s5UL, 540, 622, -24, 90);
EC.animLinearReveal(s5UL, 0.84, 1.14, 270);
EC.addLineBoil(s5UL, 3.2, 18, 10);

// Compare arrows visually bridge 0% -> 14% card below
var s5Arr = s5.layers.add(gArrows);
EC.set3DPlane(s5Arr, 540, 774, -22, 82);
EC.animLinearReveal(s5Arr, 0.86, 1.18, 270);
EC.addGlow(s5Arr, 52, 26, 0.72);

// Percent-14 card at opposite tilt (+4.5 deg) anchors the stark jump from 0%
var s5Prop = s5.layers.add(pCard14);
EC.addRostrumDrop3D(s5Prop, 0.06, 0.36, [540, 1580, -360], [545, 1345, -115], 88, 70, 14, 4.2, true, -28);

EC.addForegroundScrap(s5, gScrapOrg, 985, 1790, -22, 22);
EC.add3DCamera(s5, 2.06, [575, 950, -1485], [500, 975, -1360]);

// =========================================================================
// SCENE 6 (24.72 - 28.22s | active 24.76 - 28.00s): Calculator + "SEBELUM PERCAYA" / "CEK ANGKA KECILNYA."
// Whisper: Jadi 24.76, sebelum 25.08, percaya 25.70, struk 26.60, cek 27.26, angka 27.32, kecilnya 27.56
// Local time = main - 24.72
// =========================================================================
var s6 = app.project.items.addComp("S6_CekAngka", EC.W, EC.H, 1, 3.54, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperCream);

var s6Lead = make3DTxt(s6, "JADI SEBELUM", {
  x: 86, y: 256, size: 46, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s6Lead, 0.04, 0.16, -28, 0, 100);

var s6Perc = make3DTxt(s6, "PERCAYA", {
  x: 84, y: 386, size: 112, style: "Bold", tracking: -50, color: EC.COLOR.INK
}, 0);
EC.animSnap(s6Perc, 0.98, 0.18, 0, 22, 108);

var s6Struk = make3DTxt(s6, "sama satu struk,", {
  x: 88, y: 480, size: 60, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s6Struk, 1.88, 0.16, -24, 0, 100);

var s6HL = s6.layers.add(gHighlight);
EC.set3DPlane(s6HL, 430, 620, 6, 132);
EC.animLinearReveal(s6HL, 2.54, 2.86, 270);
EC.addLineBoil(s6HL, 2.8, 20, 10);

var s6Cek = make3DTxt(s6, "CEK ANGKA", {
  x: 82, y: 660, size: 128, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s6Cek, 2.54, 0.18, 0, 0, 122);
EC.addLineBoil(s6Cek, 3.0, 22, 10);

var s6Kecil = make3DTxt(s6, "KECILNYA.", {
  x: 84, y: 804, size: 122, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s6Kecil, 2.84, 0.18, 0, 24, 110);
EC.addLineBoil(s6Kecil, 2.6, 22, 10);

// Calculator at opposite tilt (+3.5 deg) with tape pin
var s6Prop = s6.layers.add(pCalc);
EC.addRostrumDrop3D(s6Prop, 0.06, 0.38, [1040, 1460, -350], [545, 1365, -115], 96, 75, 18, 3.5, false, -28);
addTapePin(s6, 820, 1055, -132, 80, 18, 0.42);

EC.addForegroundScrap(s6, gScrapCream, 88, 1790, -18, 20);
EC.add3DCamera(s6, 3.54, [500, 950, -1485], [580, 975, -1355]);

// =========================================================================
// SCENE 7 (27.94 - 31.20s | active 28.00 - 31.20s): KEY SCENE — "SUBTOTAL + PAJAK = TOTAL"
// Whisper: Subtotal 28.00, ditambah 28.94, Pajak 29.30, harus 29.64, sama 29.94, total 30.44
// Local time = main - 27.94
// =========================================================================
var s7 = app.project.items.addComp("S7_Subtotal", EC.W, EC.H, 1, 3.30, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperDark);

var s7Tag = make3DTxt(s7, "CEK HITUNGANNYA:", {
  x: 86, y: 248, size: 40, style: "SemiBold", tracking: 25, color: EC.COLOR.ORANGE
}, 10);
EC.animSnap(s7Tag, 0.06, 0.14, -24, 0, 100);

var s7Sub = make3DTxt(s7, "SUBTOTAL", {
  x: 84, y: 406, size: 126, style: "Bold", tracking: -52, color: EC.COLOR.CREAM, rot: -0.8
}, 0);
EC.animSnap(s7Sub, 0.06, 0.18, 0, 22, 110);
EC.addLineBoil(s7Sub, 2.6, 22, 10);

var s7Paj = make3DTxt(s7, "+ PAJAK", {
  x: 84, y: 562, size: 126, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s7Paj, 1.00, 0.18, -32, 0, 118);
EC.addGlow(s7Paj, 58, 46, 0.72);
EC.addLineBoil(s7Paj, 3.0, 22, 10);

var s7Sama = make3DTxt(s7, "harus sama dengan", {
  x: 88, y: 658, size: 52, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s7Sama, 1.70, 0.16, -24, 0, 100);

var s7Tot = make3DTxt(s7, "= TOTAL", {
  x: 122, y: 856, size: 126, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -1.0
}, -18);
EC.animSnap(s7Tot, 2.50, 0.18, 0, 0, 124);
EC.addGlow(s7Tot, 56, 44, 0.70);
EC.addLineBoil(s7Tot, 3.0, 22, 10);

// Hand-drawn orange oval circles "= TOTAL" cleanly inside margins without touching line above
var s7Oval = s7.layers.add(gOvalOrange);
EC.set3DPlane(s7Oval, 396, 808, -24);
s7Oval.property("Transform").property("Scale").setValue([112, 72, 100]);
EC.animRadialReveal(s7Oval, 2.54, 2.88, 245);
EC.addLineBoil(s7Oval, 3.6, 20, 10);

// Receipt roll macro framing underneath the formula
var s7Prop = s7.layers.add(pRoll);
EC.addRostrumDrop3D(s7Prop, 0.08, 0.38, [1040, 1480, -350], [540, 1375, -115], 100, 82, 16, 2.8, true, -28);

EC.addForegroundScrap(s7, gScrapOrg, 985, 1790, 22, 22);
EC.add3DCamera(s7, 3.30, [575, 955, -1485], [500, 970, -1360], 2.50);

// =========================================================================
// SCENE 8 (31.16 - 33.50s | active 31.20 - 33.50s): Finale — Wallet + "KALAU NGGAK COCOK, JANGAN DIPAKAI."
// Whisper: Kalau 31.20, nggak 31.44, cocok 31.56, jangan 32.22, dipakai 32.56
// Local time = main - 31.16
// =========================================================================
var s8 = app.project.items.addComp("S8_Penutup", EC.W, EC.H, 1, 2.38, EC.FPS);
s8.motionBlur = true;
make3DBG(s8, fPaperCream);

var s8Kick = make3DTxt(s8, "ATURAN SIMPEL:", {
  x: 86, y: 252, size: 40, style: "SemiBold", tracking: 25, color: EC.COLOR.ORANGE
}, 0);
EC.animSnap(s8Kick, 0.04, 0.14, -24, 0, 100);

var s8Kalau = make3DTxt(s8, "KALAU NGGAK COCOK,", {
  x: 84, y: 378, size: 78, style: "Bold", tracking: -42, color: EC.COLOR.INK
}, 0);
EC.animSnap(s8Kalau, 0.04, 0.16, 0, 20, 106);

var s8UL = s8.layers.add(gUnderline);
EC.set3DPlane(s8UL, 460, 424, -14, 126);
EC.animLinearReveal(s8UL, 0.40, 0.72, 270);
EC.addLineBoil(s8UL, 3.2, 18, 10);

var s8HL = s8.layers.add(gHighlight);
EC.set3DPlane(s8HL, 390, 566, 6, 122);
EC.animLinearReveal(s8HL, 1.06, 1.38, 270);
EC.addLineBoil(s8HL, 2.8, 20, 10);

var s8Jangan = make3DTxt(s8, "JANGAN", {
  x: 82, y: 616, size: 146, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -15);
EC.animSnap(s8Jangan, 1.06, 0.18, 0, 0, 124);
EC.addLineBoil(s8Jangan, 3.2, 22, 10);

var s8Dipakai = make3DTxt(s8, "DIPAKAI.", {
  x: 84, y: 774, size: 140, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s8Dipakai, 1.40, 0.18, 0, 24, 114);
EC.addLineBoil(s8Dipakai, 2.8, 22, 10);

// Leather wallet with folded bills drops 3D cleanly on cream desk
var s8Prop = s8.layers.add(pWallet);
EC.addRostrumDrop3D(s8Prop, 0.06, 0.38, [560, 1580, -370], [540, 1345, -115], 98, 78, 14, -2.5, false, -30);
addTapePin(s8, 260, 1075, -132, 80, -16, 0.42);

EC.addForegroundScrap(s8, gScrapOrg, 985, 1785, -20, 20);
EC.addForegroundScrap(s8, gScrapCream, 85, 1810, 16, 20);
EC.add3DCamera(s8, 2.38, [505, 950, -1485], [565, 970, -1370], 1.08);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 33.50s) — 11 Scenes, 10 Distinct Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Stacking order (bottom -> top) verified for every outgoing & incoming transition overlap:
var l8  = main.layers.add(s8);  l8.startTime  = 31.16; l8.inPoint  = 31.16; l8.outPoint  = 33.50;
var l5  = main.layers.add(s5);  l5.startTime  = 22.98; l5.inPoint  = 22.98; l5.outPoint  = 25.00;
var l6  = main.layers.add(s6);  l6.startTime  = 24.72; l6.inPoint  = 24.72; l6.outPoint  = 28.22;
var l7  = main.layers.add(s7);  l7.startTime  = 27.94; l7.inPoint  = 27.94; l7.outPoint  = 31.20;
var l4b = main.layers.add(s4b); l4b.startTime = 20.74; l4b.inPoint = 20.74; l4b.outPoint = 23.02;
var l4a = main.layers.add(s4a); l4a.startTime = 16.96; l4a.inPoint = 16.96; l4a.outPoint = 21.04;
var l3a = main.layers.add(s3a); l3a.startTime = 10.38; l3a.inPoint = 10.38; l3a.outPoint = 14.86;
var l3b = main.layers.add(s3b); l3b.startTime = 14.54; l3b.inPoint = 14.54; l3b.outPoint = 17.00;
var l2  = main.layers.add(s2);  l2.startTime  = 5.84;  l2.inPoint  = 5.84;  l2.outPoint  = 10.38;
var l1b = main.layers.add(s1b); l1b.startTime = 2.44;  l1b.inPoint = 2.44;  l1b.outPoint = 6.08;
var l1a = main.layers.add(s1a); l1a.startTime = 0.00;  l1a.inPoint = 0.00;  l1a.outPoint = 2.74;

// 10 Distinct Physical Transition Patterns (zero consecutive repeats, all CPU-safe):
// 1. S1A -> S1B: 3D Page Curl (bottom-right -> top-left, 315 deg)
EC.addPageCurl(l1a, 2.44, 2.74, 130);

// 2. S1B -> S2: Analog Darkroom Film Burn
EC.addFilmBurnOut(l1b, 5.84, 6.08, 19);

// 3. S2 -> S3A: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l2, 10.20, 10.38, 76);

// 4. S3A -> S3B: Serrated Paper Tear In — Horizontal Jaws (90 deg, S3B tears OVER S3A)
EC.addPaperTearIn(l3b, 14.54, 14.84);

// 5. S3B -> S4A: Directional Whip Out — Horizontal (90 deg)
EC.addWhipOut(l3b, 16.82, 17.00, 90, 95);

// 6. S4A -> S4B: Reverse-Angle 3D Page Curl (top-right -> bottom-left, 225 deg)
var curlRev = l4a.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(118);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(20.74, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(21.04, [-950, 2360]);

// 7. S4B -> S5: Directional Whip Out — Vertical (0 deg)
EC.addWhipOut(l4b, 22.86, 23.02, 0, 95);

// 8. S5 -> S6: Diagonal Editorial Paper Wipe In (45 deg linear wipe, S6 wipes OVER S5)
var diagWipe = l6.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(24.72, 100);
diagWipe.property("Transition Completion").setValueAtTime(24.98, 0);

// 9. S6 -> S7: Serrated Paper Tear In — Vertical Jaws (0 deg, S7 tears OVER S6)
var vTear = l7.property("Effects").addProperty("ec.transition.ccjaws");
vTear.property("Direction").setValue(0);
vTear.property("Height").setValue(32);
vTear.property("Width").setValue(42);
vTear.property("Completion").setValueAtTime(27.94, 100);
vTear.property("Completion").setValueAtTime(28.20, 0);

// 10. S7 -> S8: Diagonal Whip (45 deg) + Radial Zoom Punch Combo
EC.addWhipOut(l7, 31.02, 31.20, 45, 72);
EC.addRadialBlurOut(l7, 31.04, 31.20, 68);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,  0.00,  2.59);
EC.addHeaderSpan(main, gHeadLight, 2.59,  5.96);
EC.addHeaderSpan(main, gHeadDark,  5.96,  10.38);
EC.addHeaderSpan(main, gHeadLight, 10.38, 14.69);
EC.addHeaderSpan(main, gHeadDark,  14.69, 16.96);
EC.addHeaderSpan(main, gHeadLight, 16.96, 20.89);
EC.addHeaderSpan(main, gHeadDark,  20.89, 22.98);
EC.addHeaderSpan(main, gHeadLight, 22.98, 24.85);
EC.addHeaderSpan(main, gHeadDark,  24.85, 28.07);
EC.addHeaderSpan(main, gHeadLight, 28.07, 31.16);
EC.addHeaderSpan(main, gHeadDark,  31.16, 33.50);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_AI_012 EffectCraft v5 3D Cinema Stop-Motion project.");
