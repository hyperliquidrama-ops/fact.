/**
 * FACT_FINANCE_013 — Cashback 50% atau Diskon Rp15 Ribu, Mana Menang?
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/ — all new for 013):
 *   - cashback-voucher-sticker.png   (S1, S5, S6, S8)
 *   - discount-voucher-sticker.png   (S1, S3, S7, S8)
 *   - receipt-80k-sticker.png        (S1, S4, S7)
 *   - coins-stack-sticker.png        (S2, S3, S5, S7, S8)
 *   - price-tag-sticker.png          (S2, S4)
 *   - piggy-bank-sticker.png         (S6, S8)
 *
 * Locked duration: 22.00s @ 30fps, 1080x1920, 8 scenes + Main (9 comps),
 * 7 varied physical transitions, alternating Cream / Dark backgrounds.
 * Every scene cut & text snap locked strictly to Whisper base word timestamps.
 * Consistent nominals across all scenes: Rp80.000, Rp40.000, Rp15.000, Rp10.000, Rp5.000.
 * Mandatory "CONTOH HITUNGAN" disclaimer badge on math & comparison scenes (S4, S5, S6, S8).
 * Pure-CPU safe (Gaussian DOF only; zero cameralens).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 22.0;

// Tactile paper stocks & mixed master audio
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props
var pCashback = EC.imp(EC_A + "/props/cashback-voucher-sticker.png");
var pDiscount = EC.imp(EC_A + "/props/discount-voucher-sticker.png");
var pReceipt  = EC.imp(EC_A + "/props/receipt-80k-sticker.png");
var pCoins    = EC.imp(EC_A + "/props/coins-stack-sticker.png");
var pTag      = EC.imp(EC_A + "/props/price-tag-sticker.png");
var pPiggy    = EC.imp(EC_A + "/props/piggy-bank-sticker.png");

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
var C_TEAL_LIGHT  = [0.40, 0.88, 0.84];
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
  EC.animSnap(tp, tSnap, 0.14, 14, -18, 120);
  return tp;
}

function addLabelPill(comp, name, colorRGB, x, y, w, h, z, tSnap, dx, dur) {
  var pill = comp.layers.addSolid(colorRGB, name, w, h, 1, dur);
  EC.set3DPlane(pill, x, y, z, 100);
  EC.animSnap(pill, tSnap, 0.16, dx || -45, 0, 100);
  return pill;
}

function addContohBadge(comp, isDark, dur) {
  var bgCol = isDark ? C_CARD_SLATE : C_CARD_DARK;
  var fgCol = isDark ? C_MUTED_LIGHT : EC.COLOR.CREAM;
  var pill = addLabelPill(comp, "ContohBadge", bgCol, 248, 232, 326, 52, 0, 0.00, -24, dur);
  pill.property("Transform").property("Z Rotation").setValue(-0.6);
  var txt = make3DTxt(comp, "CONTOH HITUNGAN", {
    x: 248, y: 242, size: 26, style: "Bold", tracking: 12, color: fgCol, rot: -0.6, center: true
  }, -6);
  EC.animSnap(txt, 0.00, 0.14, -24, 0, 100);
  return pill;
}

// =========================================================================
// SCENE 1 (0.00 - 3.96s | active 0.00 - 3.68s): Hook — Cashback 50% atau Potongan Rp15.000?
// Whisper: Cashback 0.00, 50 0.52, % 0.86, atau 1.32, potongan 1.92, 15 2.32, ribu 2.64
// Pause beat: 3.00 - 3.68s (viewer guesses between both visible vouchers!)
// =========================================================================
var s1 = app.project.items.addComp("S1_HookPilihan", EC.W, EC.H, 1, 4.02, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

// Frame 0 (t=0.05s) ALREADY shows bold headline + BOTH vouchers ("maks. Rp10.000" legible!) + receipt Rp80.000!
var s1Kick = make3DTxt(s1, "BELANJA Rp80.000 · PILIH MANA?", {
  x: 84, y: 246, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1Kick, 0.00, 0.14, -20, 0, 100);

var s1Cash = make3DTxt(s1, "CASHBACK", {
  x: 82, y: 392, size: 100, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s1Cash, 0.00, 0.16, 0, -10, 108);
EC.addLineBoil(s1Cash, 2.8, 22, 10);

var s1Pct = make3DTxt(s1, "50%", {
  x: 704, y: 392, size: 112, style: "Bold", tracking: -46, color: C_TEAL, rot: -1.0
}, -14);
EC.animSnap(s1Pct, 0.00, 0.18, 0, -12, 114);
EC.addLineBoil(s1Pct, 3.0, 22, 10);

// Hand-drawn underline sweeps under "50%" right on "50" (0.52s)
var s1UL1 = s1.layers.add(gUnderline);
EC.set3DPlane(s1UL1, 822, 434, -20, 60);
EC.animLinearReveal(s1UL1, 0.52, 0.88, 270);
EC.addLineBoil(s1UL1, 3.0, 18, 10);

// "atau" at 1.32s
var s1Atau = make3DTxt(s1, "atau", {
  x: 88, y: 522, size: 68, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1Atau, 1.32, 0.16, -24, 0, 100);

// Pause-beat nudge pill at 3.00s (right during the 3.00-3.68s guessing pause)
var s1TebakP = addLabelPill(s1, "TebakPill", C_CARD_DARK, 760, 502, 344, 68, -10, 3.00, 44, 4.02);
s1TebakP.property("Transform").property("Z Rotation").setValue(1.6);
var s1TebakT = make3DTxt(s1, "TEBAK DULU...", {
  x: 760, y: 516, size: 36, style: "Bold", tracking: 4, color: EC.COLOR.CREAM, rot: 1.6, center: true
}, -16);
EC.animSnap(s1TebakT, 3.00, 0.16, 44, 0, 108);

// "potongan" at 1.92s
var s1Pot = make3DTxt(s1, "POTONGAN", {
  x: 82, y: 668, size: 112, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s1Pot, 1.92, 0.18, 0, 20, 112);
EC.addLineBoil(s1Pot, 2.6, 22, 10);

// "15 ribu" at 2.32s
var s1Nom = make3DTxt(s1, "Rp15.000?", {
  x: 82, y: 830, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -16);
EC.animSnap(s1Nom, 2.32, 0.18, 0, 0, 122);
EC.addLineBoil(s1Nom, 3.0, 22, 10);

var s1UL2 = s1.layers.add(gUnderline);
EC.set3DPlane(s1UL2, 386, 878, -22, 114);
EC.animLinearReveal(s1UL2, 2.34, 2.70, 270);
EC.addLineBoil(s1UL2, 3.2, 18, 10);

// Props: ALL THREE visible from Frame 0 (t=0.05s)!
// Receipt Rp80.000 anchored cleanly below both vouchers so "TOTAL Rp80.000" is completely unobstructed
var s1Rec = s1.layers.add(pReceipt);
EC.addRostrumDrop3D(s1Rec, 0.00, 0.26, [540, 1600, -110], [540, 1580, -55], 54, 49, -5.0, -1.5, false, -14);
addTapePin(s1, 725, 1742, -72, 66, -24, 0.30);

// Cashback 50% (maks. Rp10.000) voucher — left side, crisp & readable from Frame 0
var s1Cb = s1.layers.add(pCashback);
EC.addRostrumDrop3D(s1Cb, 0.00, 0.22, [292, 1108, -160], [292, 1142, -108], 43, 40, -6.0, -2.5, false, -14);

// Discount Rp15.000 voucher — right side, paired cleanly with cashback voucher
var s1Dc = s1.layers.add(pDiscount);
EC.addRostrumDrop3D(s1Dc, 0.00, 0.24, [788, 1138, -165], [788, 1172, -104], 43, 40, 6.0, 2.5, false, -14);

EC.addForegroundScrap(s1, gScrapOrg, 995, 1835, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 78, 1840, 16, 20);
EC.add3DCamera(s1, 4.02, [515, 950, -1485], [568, 970, -1375], 2.32);

// =========================================================================
// SCENE 2 (3.68 - 5.18s | active 3.68 - 5.18s): "Di belanjaan ini,"
// Whisper: Di 3.68 (0.00), belanjaan 4.06 (0.38), ini 4.46 (0.78)
// Local time = main - 3.68
// =========================================================================
var s2 = app.project.items.addComp("S2_BelanjaIni", EC.W, EC.H, 1, 1.56, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Kick = make3DTxt(s2, "UNTUK TOTAL BELANJA:", {
  x: 86, y: 248, size: 42, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s2Kick, 0.00, 0.14, -24, 0, 100);

var s2Di = make3DTxt(s2, "DI", {
  x: 84, y: 406, size: 136, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s2Di, 0.00, 0.16, 0, 18, 112);
EC.addLineBoil(s2Di, 2.6, 22, 10);

var s2Bel = make3DTxt(s2, "BELANJAAN", {
  x: 82, y: 558, size: 122, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s2Bel, 0.38, 0.18, 0, 0, 122);
EC.addGlow(s2Bel, 58, 48, 0.72);
EC.addLineBoil(s2Bel, 3.0, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 442, 588, -22, 116);
EC.animLinearReveal(s2UL, 0.42, 0.74, 270);
EC.addLineBoil(s2UL, 3.2, 18, 10);

var s2Ini = make3DTxt(s2, "INI,", {
  x: 84, y: 748, size: 136, style: "Bold", tracking: -52, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s2Ini, 0.78, 0.16, 0, 20, 114);
EC.addLineBoil(s2Ini, 2.6, 22, 10);

var s2Cue = make3DTxt(s2, "siapa yang menang?", {
  x: 342, y: 732, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s2Cue, 0.84, 0.16, 28, 0, 100);

// Props: Giant Hanging Price Tag "Rp80.000" (hero) + Gold Coins Stack (value context)
var s2Coins = s2.layers.add(pCoins);
EC.addRostrumDrop3D(s2Coins, 0.16, 0.44, [-80, 1660, -280], [282, 1615, -72], 50, 40, -14, 3.0, true, -24);

var s2Tag = s2.layers.add(pTag);
EC.addRostrumDrop3D(s2Tag, 0.02, 0.32, [680, 1460, -340], [588, 1300, -115], 76, 62, 14, -3.5, true, -26);

EC.addForegroundScrap(s2, gScrapOrg, 985, 1805, 22, 20);
EC.add3DCamera(s2, 1.56, [570, 955, -1485], [505, 975, -1355], 0.38);

// =========================================================================
// SCENE 3 (5.18 - 7.50s | active 5.18 - 7.24s): Winner Reveal — "Diskon langsung menang 5 ribu."
// HERO THUMBNAIL FRAME AT t = 6.45s (local 1.27s)!
// Whisper: Diskon 5.18 (0.00), langsung 5.46 (0.28), menang 5.76 (0.58), 5 6.00 (0.82), ribu 6.18 (1.00)
// Local time = main - 5.18
// =========================================================================
var s3 = app.project.items.addComp("S3_DiskonMenang", EC.W, EC.H, 1, 2.38, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperCream);

var s3TopP = addLabelPill(s3, "WinPill", C_CARD_DARK, 368, 240, 568, 62, 0, 0.00, -40, 2.38);
s3TopP.property("Transform").property("Z Rotation").setValue(-0.8);
var s3TopT = make3DTxt(s3, "PEMENANG · BELANJA Rp80.000", {
  x: 368, y: 252, size: 32, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -6);
EC.animSnap(s3TopT, 0.00, 0.14, -40, 0, 100);

var s3Disk = make3DTxt(s3, "DISKON", {
  x: 82, y: 414, size: 146, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.2
}, -14);
EC.animSnap(s3Disk, 0.00, 0.16, 0, 0, 124);
EC.addLineBoil(s3Disk, 3.2, 22, 10);

// Dark ink on warm highlighter = crisp readability!
var s3HL = s3.layers.add(gHighlight);
EC.set3DPlane(s3HL, 434, 534, 6, 140);
EC.animLinearReveal(s3HL, 0.28, 0.58, 270);
EC.addLineBoil(s3HL, 2.8, 20, 10);

var s3Lang = make3DTxt(s3, "LANGSUNG", {
  x: 84, y: 566, size: 122, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s3Lang, 0.28, 0.16, 0, 18, 112);
EC.addLineBoil(s3Lang, 2.8, 22, 10);

var s3Men = make3DTxt(s3, "MENANG", {
  x: 84, y: 710, size: 112, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s3Men, 0.58, 0.16, -28, 0, 110);
EC.addLineBoil(s3Men, 2.6, 22, 10);

var s3Nom = make3DTxt(s3, "Rp5.000", {
  x: 126, y: 884, size: 146, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.4
}, -18);
EC.animSnap(s3Nom, 0.82, 0.18, 0, 0, 124);
EC.addLineBoil(s3Nom, 3.2, 22, 10);

var s3Oval = s3.layers.add(gOvalOrange);
EC.set3DPlane(s3Oval, 404, 832, -24);
s3Oval.property("Transform").property("Scale").setValue([124, 74, 100]);
EC.animRadialReveal(s3Oval, 0.84, 1.18, 245);
EC.addLineBoil(s3Oval, 3.6, 20, 10);

// Placed cleanly to the right of "MENANG" in open desk breathing room (zero overlap with oval!)
var s3SelP = addLabelPill(s3, "SelisihPill", C_CARD_DARK, 774, 672, 344, 72, -12, 1.00, 44, 2.38);
s3SelP.property("Transform").property("Z Rotation").setValue(2.0);
var s3SelT = make3DTxt(s3, "SELISIH Rp5.000", {
  x: 774, y: 686, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, rot: 2.0, center: true
}, -18);
EC.animSnap(s3SelT, 1.00, 0.16, 44, 0, 108);

// Props: Hero Orange Discount Voucher (centerpiece!) + Gold Coins Stack (extra Rp5.000 saved!)
var s3Coins = s3.layers.add(pCoins);
EC.addRostrumDrop3D(s3Coins, 0.62, 0.90, [1040, 1680, -300], [728, 1635, -80], 58, 46, 16, 2.5, false, -22);

var s3Dc = s3.layers.add(pDiscount);
EC.addRostrumDrop3D(s3Dc, 0.00, 0.28, [540, 1340, -340], [512, 1265, -120], 84, 72, -10, -2.5, false, -26);
addTapePin(s3, 822, 1068, -136, 78, 20, 0.32);

EC.addForegroundScrap(s3, gScrapCream, 88, 1810, -18, 20);
EC.add3DCamera(s3, 2.38, [505, 945, -1490], [572, 970, -1355], 0.82);

// =========================================================================
// SCENE 4 (7.24 - 10.22s | active 7.24 - 9.96s): "Nih, lihat struknya. Totalnya 80 ribu."
// Whisper: Nih 7.24 (0.00), lihat 7.60 (0.36), struknya 7.76 (0.52),
//          Totalnya 8.62 (1.38), 80 8.98 (1.74), ribu 9.18 (1.94)
// Local time = main - 7.24
// =========================================================================
var s4 = app.project.items.addComp("S4_LihatStruk", EC.W, EC.H, 1, 3.04, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperDark);

addContohBadge(s4, true, 3.04);

var s4Nih = make3DTxt(s4, "NIH, LIHAT", {
  x: 84, y: 386, size: 112, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s4Nih, 0.00, 0.16, 0, 18, 110);
EC.addLineBoil(s4Nih, 2.6, 22, 10);

var s4Str = make3DTxt(s4, "STRUKNYA.", {
  x: 82, y: 534, size: 130, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s4Str, 0.52, 0.18, 0, 0, 122);
EC.addGlow(s4Str, 58, 48, 0.72);
EC.addLineBoil(s4Str, 3.0, 22, 10);

var s4UL = s4.layers.add(gUnderline);
EC.set3DPlane(s4UL, 412, 570, -22, 114);
EC.animLinearReveal(s4UL, 0.56, 0.88, 270);
EC.addLineBoil(s4UL, 3.2, 18, 10);

var s4Tot = make3DTxt(s4, "total belanja:", {
  x: 88, y: 676, size: 66, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s4Tot, 1.38, 0.16, -24, 0, 100);

var s4Card = addLabelPill(s4, "TotalCard", EC.COLOR.CREAM, 456, 804, 744, 142, -14, 1.74, -64, 3.04);
s4Card.property("Transform").property("Z Rotation").setValue(-1.2);
var s4Nom = make3DTxt(s4, "Rp80.000", {
  x: 456, y: 844, size: 118, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -1.2, center: true
}, -20);
EC.animSnap(s4Nom, 1.74, 0.18, 0, 0, 120);
EC.addLineBoil(s4Nom, 2.8, 22, 10);

// Props: Flat Receipt "TOTAL Rp80.000" (hero left) + Price Tag "Rp80.000" (companion right, 100% inside frame)
var s4Tag = s4.layers.add(pTag);
EC.addRostrumDrop3D(s4Tag, 1.38, 1.72, [1120, 1520, -300], [762, 1495, -82], 54, 44, 18, 4.5, true, -24);

var s4Rec = s4.layers.add(pReceipt);
EC.addRostrumDrop3D(s4Rec, 0.04, 0.36, [-80, 1460, -340], [300, 1412, -118], 68, 56, -14, -3.0, true, -26);
addTapePin(s4, 448, 1156, -130, 70, 22, 0.40);

EC.addForegroundScrap(s4, gScrapOrg, 985, 1795, -20, 22);
EC.add3DCamera(s4, 3.04, [575, 950, -1485], [500, 975, -1355], 1.74);

// =========================================================================
// SCENE 5 (9.96 - 12.10s | active 9.96 - 12.10s): "Separuhnya memang 40 ribu, tapi..."
// Whisper: Separuhnya 9.96 (0.00), memang 10.36 (0.40), 40 10.52 (0.56),
//          ribu 10.98 (1.02), tapi 11.94 (1.98)
// Local time = main - 9.96
// =========================================================================
var s5 = app.project.items.addComp("S5_Separuh40k", EC.W, EC.H, 1, 2.18, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

addContohBadge(s5, false, 2.18);

var s5Eq = make3DTxt(s5, "50% × Rp80.000 =", {
  x: 86, y: 344, size: 52, style: "SemiBold", tracking: -14, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s5Eq, 0.00, 0.14, -24, 0, 100);

var s5Sep = make3DTxt(s5, "SEPARUHNYA", {
  x: 82, y: 486, size: 114, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s5Sep, 0.00, 0.16, 0, 18, 110);
EC.addLineBoil(s5Sep, 2.6, 22, 10);

var s5Mem = make3DTxt(s5, "memang", {
  x: 88, y: 590, size: 64, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s5Mem, 0.40, 0.14, -24, 0, 100);

var s5HL = s5.layers.add(gHighlight);
EC.set3DPlane(s5HL, 424, 720, 6, 144);
EC.animLinearReveal(s5HL, 0.56, 0.90, 270);
EC.addLineBoil(s5HL, 2.8, 20, 10);

var s5Nom = make3DTxt(s5, "Rp40.000", {
  x: 82, y: 760, size: 148, style: "Bold", tracking: -54, color: EC.COLOR.INK, rot: -1.0
}, -14);
EC.animSnap(s5Nom, 0.56, 0.18, 0, 0, 122);
EC.addLineBoil(s5Nom, 3.0, 22, 10);

// Pivot pill on "tapi" (11.94 -> local 1.98)
var s5TapiP = addLabelPill(s5, "TapiPill", EC.COLOR.ORANGE, 858, 720, 250, 84, -16, 1.98, 46, 2.18);
s5TapiP.property("Transform").property("Z Rotation").setValue(2.4);
var s5TapiT = make3DTxt(s5, "TAPI...", {
  x: 858, y: 738, size: 48, style: "Bold", tracking: -16, color: EC.COLOR.INK, rot: 2.4, center: true
}, -22);
EC.animSnap(s5TapiT, 1.98, 0.14, 46, 0, 114);

// Props: Teal Cashback Voucher (upper-left desk) + Gold Coins Stack (lower-right representing theoretical 40k)
var s5Coins = s5.layers.add(pCoins);
EC.addRostrumDrop3D(s5Coins, 0.56, 0.86, [1040, 1660, -300], [696, 1585, -80], 64, 52, 16, 2.0, false, -24);

var s5Cb = s5.layers.add(pCashback);
EC.addRostrumDrop3D(s5Cb, 0.04, 0.34, [180, 1180, -320], [412, 1170, -112], 68, 56, -12, -3.0, false, -26);
addTapePin(s5, 198, 990, -126, 74, -22, 0.38);

EC.addForegroundScrap(s5, gScrapCream, 90, 1800, 18, 20);
EC.addForegroundScrap(s5, gScrapOrg, 985, 1785, -22, 18);
EC.add3DCamera(s5, 2.18, [505, 945, -1485], [578, 975, -1355], 0.56);

// =========================================================================
// SCENE 6 (12.10 - 15.16s | active 12.10 - 14.88s): "cashback-nya maksimal 10 ribu."
// Whisper: cashback-nya 12.10 (0.00), maksimal 12.66 (0.56), 10 13.32 (1.22), ribu 13.72 (1.62)
// Local time = main - 12.10
// =========================================================================
var s6 = app.project.items.addComp("S6_Maks10k", EC.W, EC.H, 1, 3.12, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

addContohBadge(s6, true, 3.12);

var s6CbTxt = make3DTxt(s6, "CASHBACK-NYA", {
  x: 84, y: 378, size: 96, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s6CbTxt, 0.00, 0.16, 0, 18, 110);
EC.addLineBoil(s6CbTxt, 2.6, 22, 10);

var s6Maks = make3DTxt(s6, "MAKSIMAL", {
  x: 82, y: 520, size: 126, style: "Bold", tracking: -52, color: C_TEAL_LIGHT, rot: -1.0
}, -14);
EC.animSnap(s6Maks, 0.56, 0.18, -28, 0, 116);
EC.addLineBoil(s6Maks, 2.8, 22, 10);

var s6Nom = make3DTxt(s6, "Rp10.000", {
  x: 132, y: 696, size: 138, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s6Nom, 1.22, 0.18, 0, 0, 124);
EC.addGlow(s6Nom, 58, 48, 0.72);
EC.addLineBoil(s6Nom, 3.2, 22, 10);

var s6Oval = s6.layers.add(gOvalOrange);
EC.set3DPlane(s6Oval, 444, 646, -24);
s6Oval.property("Transform").property("Scale").setValue([128, 74, 100]);
EC.animRadialReveal(s6Oval, 1.24, 1.60, 245);
EC.addLineBoil(s6Oval, 3.6, 20, 10);

// Cap-reduction clarity strip on "ribu" (13.72 -> local 1.62)
var s6Strip = addLabelPill(s6, "CapStrip", C_CARD_SLATE, 496, 826, 824, 86, -12, 1.62, -60, 3.12);
s6Strip.property("Transform").property("Z Rotation").setValue(-0.8);
var s6StripT = make3DTxt(s6, "Rp40.000  →  MENTOK Rp10.000", {
  x: 496, y: 840, size: 40, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -18);
EC.animSnap(s6StripT, 1.62, 0.16, -60, 0, 108);

// Props: Zoomed-in Macro Cashback Voucher ("maks. Rp10.000" HUGE!) + Ceramic Piggy Bank (actual return!)
var s6Piggy = s6.layers.add(pPiggy);
EC.addRostrumDrop3D(s6Piggy, 1.22, 1.54, [1150, 1650, -300], [818, 1605, -85], 54, 43, 16, 3.5, true, -24);

var s6Cb = s6.layers.add(pCashback);
EC.addRostrumDrop3D(s6Cb, 0.02, 0.34, [420, 1280, -340], [456, 1245, -120], 80, 66, -10, -2.5, true, -28);

EC.addForegroundScrap(s6, gScrapOrg, 86, 1800, 20, 22);
EC.add3DCamera(s6, 3.12, [575, 955, -1485], [500, 975, -1350], 1.22);

// =========================================================================
// SCENE 7 (14.88 - 18.74s | active 14.88 - 18.48s): "Kalau ambil diskon, 15 ribu langsung dipotong di kasir."
// Whisper: Kalau 14.88 (0.00), ambil 15.18 (0.30), diskon 15.46 (0.58),
//          15 16.16 (1.28), ribu 16.54 (1.66), langsung 16.90 (2.02),
//          dipotong 17.26 (2.38), di kasir 17.62 (2.74)
// Local time = main - 14.88
// =========================================================================
var s7 = app.project.items.addComp("S7_AmbilDiskon", EC.W, EC.H, 1, 3.92, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7Pill = addLabelPill(s7, "Opt1Pill", C_CARD_DARK, 344, 238, 520, 58, 0, 0.00, -40, 3.92);
s7Pill.property("Transform").property("Z Rotation").setValue(-0.8);
var s7PillT = make3DTxt(s7, "PILIHAN 1 · DISKON LANGSUNG", {
  x: 344, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -6);
EC.animSnap(s7PillT, 0.00, 0.14, -40, 0, 100);

var s7Kal = make3DTxt(s7, "KALAU AMBIL", {
  x: 84, y: 374, size: 78, style: "Bold", tracking: -32, color: EC.COLOR.MUTED, rot: -0.4
}, 0);
EC.animSnap(s7Kal, 0.00, 0.16, -24, 0, 100);

var s7Disk = make3DTxt(s7, "DISKON,", {
  x: 82, y: 516, size: 130, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s7Disk, 0.58, 0.16, 0, 18, 114);
EC.addLineBoil(s7Disk, 2.8, 22, 10);

var s7Nom = make3DTxt(s7, "Rp15.000", {
  x: 132, y: 690, size: 138, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s7Nom, 1.28, 0.18, 0, 0, 124);
EC.addLineBoil(s7Nom, 3.2, 22, 10);

var s7Oval = s7.layers.add(gOvalOrange);
EC.set3DPlane(s7Oval, 440, 640, -24);
s7Oval.property("Transform").property("Scale").setValue([128, 74, 100]);
EC.animRadialReveal(s7Oval, 1.30, 1.66, 245);
EC.addLineBoil(s7Oval, 3.6, 20, 10);

var s7HL = s7.layers.add(gHighlight);
EC.set3DPlane(s7HL, 466, 804, 6, 148);
EC.animLinearReveal(s7HL, 2.02, 2.36, 270);
EC.addLineBoil(s7HL, 2.8, 20, 10);

var s7Lang = make3DTxt(s7, "LANGSUNG DIPOTONG", {
  x: 84, y: 832, size: 76, style: "Bold", tracking: -36, color: EC.COLOR.INK, rot: -0.6
}, -10);
EC.animSnap(s7Lang, 2.02, 0.18, -28, 0, 110);
EC.addLineBoil(s7Lang, 2.6, 22, 10);

var s7KasirP = addLabelPill(s7, "KasirCard", C_CARD_DARK, 368, 944, 568, 84, -14, 2.74, -56, 3.92);
s7KasirP.property("Transform").property("Z Rotation").setValue(-1.0);
var s7KasirT = make3DTxt(s7, "DI KASIR · TOTAL Rp80.000", {
  x: 368, y: 958, size: 36, style: "Bold", tracking: -8, color: EC.COLOR.CREAM, rot: -1.0, center: true
}, -20);
EC.animSnap(s7KasirT, 2.74, 0.16, -56, 0, 108);

// Props: Receipt Rp80.000 (left) + Orange Discount Voucher slapping onto it (right hero) + Coins accent
var s7Rec = s7.layers.add(pReceipt);
EC.addRostrumDrop3D(s7Rec, 0.16, 0.48, [-100, 1520, -280], [262, 1502, -70], 58, 46, -16, -4.5, false, -24);

var s7Coins = s7.layers.add(pCoins);
EC.addRostrumDrop3D(s7Coins, 1.32, 1.64, [1120, 1740, -260], [804, 1690, -82], 48, 38, 14, 2.0, false, -22);

var s7Dc = s7.layers.add(pDiscount);
EC.addRostrumDrop3D(s7Dc, 0.58, 0.90, [980, 1340, -340], [676, 1358, -118], 72, 58, 16, 2.5, false, -26);
addTapePin(s7, 898, 1182, -134, 74, 20, 0.94);

EC.addForegroundScrap(s7, gScrapCream, 985, 1810, 20, 20);
EC.add3DCamera(s7, 3.92, [500, 950, -1485], [575, 970, -1355], 1.28);

// =========================================================================
// SCENE 8 (18.48 - 22.00s | active 18.48 - 22.00s): "Kalau ambil cashback, yang balik cuma 10 ribu."
// + Side-by-Side Final Comparison Hold (Diskon Rp15.000 vs Cashback Rp10.000 -> Menang Rp5.000)
// Whisper: Kalau 18.48 (0.00), ambil 18.70 (0.22), cashback 18.92 (0.44),
//          yang 19.60 (1.12), balik 19.72 (1.24), cuma 20.02 (1.54),
//          10 20.24 (1.76), ribu 20.54 (2.06)
// Local time = main - 18.48
// =========================================================================
var s8 = app.project.items.addComp("S8_AmbilCashback", EC.W, EC.H, 1, 3.58, EC.FPS);
s8.motionBlur = true;
make3DBG(s8, fPaperDark);

var s8Kick = make3DTxt(s8, "KALAU AMBIL CASHBACK:", {
  x: 86, y: 252, size: 46, style: "SemiBold", tracking: -10, color: C_TEAL_LIGHT
}, 10);
EC.animSnap(s8Kick, 0.00, 0.14, -24, 0, 100);

var s8Bal = make3DTxt(s8, "YANG BALIK", {
  x: 84, y: 394, size: 108, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s8Bal, 1.12, 0.16, 0, 18, 110);
EC.addLineBoil(s8Bal, 2.6, 22, 10);

var s8Cuma = make3DTxt(s8, "cuma", {
  x: 88, y: 526, size: 70, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s8Cuma, 1.54, 0.14, -24, 0, 100);

var s8Nom = make3DTxt(s8, "Rp10.000", {
  x: 312, y: 540, size: 134, style: "Bold", tracking: -52, color: C_TEAL_LIGHT, rot: -1.0
}, -16);
EC.animSnap(s8Nom, 1.76, 0.18, 0, 0, 122);
EC.addGlow(s8Nom, 60, 44, 0.68);
EC.addLineBoil(s8Nom, 3.0, 22, 10);

// Side-by-Side Final Scoreboard Cards: Left (DISKON Rp15.000) vs Right (CASHBACK Rp10.000)
var s8CardL = addLabelPill(s8, "CardDiskon", EC.COLOR.CREAM, 294, 742, 428, 204, -10, 0.44, -50, 3.58);
s8CardL.property("Transform").property("Z Rotation").setValue(-1.4);
var s8L1 = make3DTxt(s8, "DISKON · MENANG", {
  x: 294, y: 682, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.ORANGE, rot: -1.4, center: true
}, -16);
EC.animSnap(s8L1, 0.44, 0.14, -50, 0, 100);
var s8L2 = make3DTxt(s8, "Rp15.000", {
  x: 294, y: 766, size: 76, style: "Bold", tracking: -34, color: EC.COLOR.INK, rot: -1.4, center: true
}, -18);
EC.animSnap(s8L2, 0.44, 0.16, -50, 0, 112);
var s8L3 = make3DTxt(s8, "dipotong di kasir", {
  x: 294, y: 818, size: 30, style: "SemiBold", tracking: -6, color: EC.COLOR.MUTED, rot: -1.4, center: true
}, -16);
EC.animSnap(s8L3, 0.44, 0.14, -50, 0, 100);

var s8CardR = addLabelPill(s8, "CardCashback", C_CARD_SLATE, 786, 742, 428, 204, -10, 1.76, 50, 3.58);
s8CardR.property("Transform").property("Z Rotation").setValue(1.4);
var s8R1 = make3DTxt(s8, "CASHBACK 50%", {
  x: 786, y: 682, size: 32, style: "Bold", tracking: -6, color: C_TEAL_LIGHT, rot: 1.4, center: true
}, -16);
EC.animSnap(s8R1, 1.76, 0.14, 50, 0, 100);
var s8R2 = make3DTxt(s8, "Rp10.000", {
  x: 786, y: 766, size: 76, style: "Bold", tracking: -34, color: EC.COLOR.CREAM, rot: 1.4, center: true
}, -18);
EC.animSnap(s8R2, 1.76, 0.16, 50, 0, 116);
var s8R3 = make3DTxt(s8, "maks. Rp10.000", {
  x: 786, y: 818, size: 30, style: "SemiBold", tracking: -6, color: C_MUTED_LIGHT, rot: 1.4, center: true
}, -16);
EC.animSnap(s8R3, 1.76, 0.14, 50, 0, 100);

// Final Verdict Pill with mandatory "CONTOH HITUNGAN" label (snaps on "ribu" at 2.06s)
var s8VerdP = addLabelPill(s8, "VerdictPill", EC.COLOR.ORANGE, 540, 926, 804, 74, -14, 2.06, 0, 3.58);
s8VerdP.property("Transform").property("Z Rotation").setValue(-0.6);
var s8VerdT = make3DTxt(s8, "DISKON MENANG Rp5.000 · CONTOH HITUNGAN", {
  x: 540, y: 939, size: 32, style: "Bold", tracking: -8, color: EC.COLOR.INK, rot: -0.6, center: true
}, -20);
EC.animSnap(s8VerdT, 2.06, 0.16, 0, 14, 110);

// Compare Arrows bridging left (Discount) vs right (Cashback)
var s8Arr = s8.layers.add(gArrows);
EC.set3DPlane(s8Arr, 540, 1190, -40, 62);
EC.animLinearReveal(s8Arr, 1.78, 2.12, 270);
EC.addGlow(s8Arr, 52, 26, 0.72);

// Bookend Comparison Props:
// Left: Discount Voucher + Gold Coins Stack (winner!)
var s8Coins = s8.layers.add(pCoins);
EC.addRostrumDrop3D(s8Coins, 1.76, 2.06, [-100, 1720, -280], [296, 1668, -86], 48, 39, -14, 2.5, true, -22);

var s8Dc = s8.layers.add(pDiscount);
EC.addRostrumDrop3D(s8Dc, 0.10, 0.40, [-100, 1400, -320], [302, 1348, -112], 52, 42, -16, -3.5, true, -24);

// Right: Cashback Voucher + Ceramic Piggy Bank ("yang balik cuma 10 ribu")
var s8Piggy = s8.layers.add(pPiggy);
EC.addRostrumDrop3D(s8Piggy, 1.24, 1.56, [1060, 1740, -280], [776, 1658, -88], 46, 37, 16, -2.5, true, -24);

var s8Cb = s8.layers.add(pCashback);
EC.addRostrumDrop3D(s8Cb, 0.24, 0.54, [1160, 1360, -320], [780, 1322, -104], 50, 40, 16, 3.0, true, -26);

EC.addForegroundScrap(s8, gScrapOrg, 985, 1815, -20, 20);
EC.addForegroundScrap(s8, gScrapCream, 85, 1825, 16, 20);
EC.add3DCamera(s8, 3.58, [570, 955, -1485], [505, 970, -1370], 1.76);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 22.00s) — 8 Scenes, 7 Varied Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Stacking order (bottom -> top) verified for every outgoing & incoming transition overlap:
var l7 = main.layers.add(s7); l7.startTime = 14.88; l7.inPoint = 14.88; l7.outPoint = 18.74;
var l8 = main.layers.add(s8); l8.startTime = 18.48; l8.inPoint = 18.48; l8.outPoint = 22.00;
var l6 = main.layers.add(s6); l6.startTime = 12.10; l6.inPoint = 12.10; l6.outPoint = 15.16;
var l4 = main.layers.add(s4); l4.startTime = 7.24;  l4.inPoint = 7.24;  l4.outPoint = 10.22;
var l5 = main.layers.add(s5); l5.startTime = 9.96;  l5.inPoint = 9.96;  l5.outPoint = 12.10;
var l3 = main.layers.add(s3); l3.startTime = 5.18;  l3.inPoint = 5.18;  l3.outPoint = 7.50;
var l2 = main.layers.add(s2); l2.startTime = 3.68;  l2.inPoint = 3.68;  l2.outPoint = 5.18;
var l1 = main.layers.add(s1); l1.startTime = 0.00;  l1.inPoint = 0.00;  l1.outPoint = 3.96;

// 7 Varied Physical Transitions (zero consecutive repeats, 100% CPU-safe):
// 1. S1 -> S2: 3D Page Curl (bottom-right -> top-left, 315 deg)
EC.addPageCurl(l1, 3.68, 3.96, 130);

// 2. S2 -> S3: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l2, 5.02, 5.18, 78);

// 3. S3 -> S4: Analog Darkroom Film Burn
EC.addFilmBurnOut(l3, 7.24, 7.50, 31);

// 4. S4 -> S5: Serrated Paper Tear In — Horizontal Jaws (S5 tears OVER S4)
EC.addPaperTearIn(l5, 9.96, 10.22);

// 5. S5 -> S6: Directional Whip Out — Horizontal (90 deg)
EC.addWhipOut(l5, 11.94, 12.10, 90, 95);

// 6. S6 -> S7: Reverse-Angle 3D Page Curl (top-right -> bottom-left, 225 deg)
var curlRev = l6.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(120);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(14.88, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(15.16, [-950, 2360]);

// 7. S7 -> S8: Diagonal Editorial Paper Wipe In (45 deg, S8 wipes OVER S7)
var diagWipe = l8.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(18.48, 100);
diagWipe.property("Transition Completion").setValueAtTime(18.74, 0);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,  0.00,  3.82);
EC.addHeaderSpan(main, gHeadLight, 3.82,  5.18);
EC.addHeaderSpan(main, gHeadDark,  5.18,  7.37);
EC.addHeaderSpan(main, gHeadLight, 7.37,  10.09);
EC.addHeaderSpan(main, gHeadDark,  10.09, 12.10);
EC.addHeaderSpan(main, gHeadLight, 12.10, 15.02);
EC.addHeaderSpan(main, gHeadDark,  15.02, 18.61);
EC.addHeaderSpan(main, gHeadLight, 18.61, 22.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_FINANCE_013 EffectCraft v5 3D Cinema Stop-Motion project.");
