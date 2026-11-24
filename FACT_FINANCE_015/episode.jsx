/**
 * FACT_FINANCE_015 — UMP 2027: Gaji Naik 42% di Bali
 * EffectCraft v5 3D Cinema Stop-Motion
 *
 * Props (6 verified bespoke studio cutouts in assets/props/ — all new for 015):
 *   - salary-envelope-sticker.png  (S1, S3, S4, S6, S10)
 *   - bar-chart-blocks-sticker.png (S1, S4, S5, S8)
 *   - indonesia-map-sticker.png    (S1, S2, S9, S11)
 *   - payslip-sticker.png          (S2, S3, S6, S7, S9)
 *   - calculator-sticker.png       (S5, S7, S11)
 *   - calendar-page-sticker.png    (S3, S10)
 *
 * Locked duration: 26.00s @ 30fps, 1080x1920, 11 scenes + Main (12 comps),
 * 10 varied physical transitions, alternating Cream / Dark cotton paper stocks.
 * Every scene cut & text snap locked strictly to Whisper base word anchors.
 * Exact verified figures shown on screen; zero speculation on cause of Bali increase.
 * Pure-CPU safe (Gaussian blur only, zero cameralens).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 26.0;

// Tactile paper stocks & mixed master audio (exact 26.00s)
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props (strictly new for F015)
var pEnvelope = EC.imp(EC_A + "/props/salary-envelope-sticker.png");
var pBars     = EC.imp(EC_A + "/props/bar-chart-blocks-sticker.png");
var pMap      = EC.imp(EC_A + "/props/indonesia-map-sticker.png");
var pPayslip  = EC.imp(EC_A + "/props/payslip-sticker.png");
var pCalc     = EC.imp(EC_A + "/props/calculator-sticker.png");
var pCalendar = EC.imp(EC_A + "/props/calendar-page-sticker.png");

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
// SCENE 1 (0.00 - 2.62s | active 0.00 - 2.36s): Hook — "Gaji naik 42% di Bali,"
// Frame 0 (t=0.05s) ALREADY shows bold headline + props! Cover frame at t=2.22s!
// Whisper: Gaji 0.00, naik 0.54, 42% 0.74-1.94, di 1.94, Bali 2.10-2.28
// =========================================================================
var s1 = app.project.items.addComp("S1_HookBali42", EC.W, EC.H, 1, 2.68, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

var s1TopP = addLabelPill(s1, "HookPill", C_CARD_DARK, 300, 236, 436, 56, 0, 0.00, -24, 2.68);
s1TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s1TopT = make3DTxt(s1, "UMP 2027 · RESMI", {
  x: 300, y: 247, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s1TopT, 0.00, 0.14, -24, 0, 100);

// Frame 0 (t=0.05s) bold hero headline
var s1H1 = make3DTxt(s1, "GAJI NAIK", {
  x: 82, y: 400, size: 128, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s1H1, 0.00, 0.16, 0, -10, 110);
EC.addLineBoil(s1H1, 2.8, 22, 10);

var s1Pct = make3DTxt(s1, "+42,15%", {
  x: 78, y: 592, size: 168, style: "Bold", tracking: -56, color: EC.COLOR.ORANGE, rot: -1.2
}, -16);
EC.animSnap(s1Pct, 0.00, 0.18, 0, -8, 114);
EC.addLineBoil(s1Pct, 3.2, 22, 10);

// Hand-drawn orange oval sweeps around +42,15% on "42%" (0.74s)
var s1Oval = s1.layers.add(gOvalOrange);
EC.set3DPlane(s1Oval, 444, 528, -22);
s1Oval.property("Transform").property("Scale").setValue([130, 82, 100]);
EC.animRadialReveal(s1Oval, 0.74, 1.12, 245);
EC.addLineBoil(s1Oval, 3.6, 20, 10);

// "DI BALI" + exact nominal "Rp4.559.287" lock in on "di Bali" (1.94s / 2.08s)
var s1BaliP = addLabelPill(s1, "BaliPill", C_CARD_DARK, 276, 736, 392, 108, -10, 1.88, -40, 2.68);
s1BaliP.property("Transform").property("Z Rotation").setValue(-1.2);
var s1BaliT = make3DTxt(s1, "DI BALI", {
  x: 276, y: 766, size: 84, style: "Bold", tracking: -36, color: EC.COLOR.CREAM, rot: -1.2, center: true
}, -16);
EC.animSnap(s1BaliT, 1.94, 0.16, -28, 0, 116);
EC.addLineBoil(s1BaliT, 2.6, 22, 10);

var s1NomP = addLabelPill(s1, "BaliNomCard", C_CARD_WARM, 742, 742, 464, 108, -10, 2.02, 40, 2.68);
s1NomP.property("Transform").property("Z Rotation").setValue(1.0);
var s1NomT = make3DTxt(s1, "Rp4.559.287", {
  x: 742, y: 764, size: 60, style: "Bold", tracking: -24, color: EC.COLOR.INK, rot: 1.0, center: true
}, -16);
EC.animSnap(s1NomT, 2.04, 0.16, 28, 0, 112);

var s1Sub = make3DTxt(s1, "Kenaikan persentase terbesar · 33 provinsi", {
  x: 84, y: 866, size: 38, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1Sub, 1.12, 0.18, -24, 0, 100);

// Props: Salary envelope & bar blocks visible from Frame 0 (t=0.05s) + Indonesia map lands on "42%"
var s1Env = s1.layers.add(pEnvelope);
EC.addRostrumDrop3D(s1Env, 0.00, 0.22, [270, 1295, -180], [322, 1255, -112], 50, 44, -7.0, -3.5, false, -14);

var s1Bars = s1.layers.add(pBars);
EC.addRostrumDrop3D(s1Bars, 0.00, 0.26, [815, 1300, -175], [764, 1265, -104], 50, 44, 7.0, 3.0, false, -14);

var s1Map = s1.layers.add(pMap);
EC.addRostrumDrop3D(s1Map, 0.74, 1.02, [540, 1740, -240], [540, 1618, -88], 58, 50, -8.0, -1.2, false, -20);

EC.addForegroundScrap(s1, gScrapOrg, 995, 1835, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 78, 1840, 16, 20);
EC.add3DCamera(s1, 2.68, [515, 950, -1485], [568, 970, -1375], 0.74);

// =========================================================================
// SCENE 2 (2.36 - 3.86s | active 1.50s): Punch Question — "di provinsi lu berapa?"
// Whisper (local = main - 2.36): di 2.64 (0.28), provinsi lu 2.76 (0.40), berapa? 3.28 (0.92)
// =========================================================================
var s2 = app.project.items.addComp("S2_ProvinsiLu", EC.W, EC.H, 1, 1.56, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Lead = make3DTxt(s2, "DI PROVINSI LU", {
  x: 540, y: 424, size: 102, style: "Bold", tracking: -42, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -10);
EC.animSnap(s2Lead, 0.28, 0.16, 0, 20, 110);
EC.addLineBoil(s2Lead, 2.6, 22, 10);

var s2Ber = make3DTxt(s2, "BERAPA?", {
  x: 540, y: 642, size: 184, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.4, center: true
}, -18);
EC.animSnap(s2Ber, 0.92, 0.18, 0, 0, 128);
EC.addGlow(s2Ber, 58, 48, 0.72);
EC.addLineBoil(s2Ber, 3.4, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 540, 712, -22, 114);
EC.animLinearReveal(s2UL, 0.84, 1.12, 270);
EC.addLineBoil(s2UL, 3.2, 18, 10);

// Props: Hero Indonesia map center + payslip corner
var s2Map = s2.layers.add(pMap);
EC.addRostrumDrop3D(s2Map, 0.04, 0.28, [540, 1210, -340], [540, 1148, -118], 84, 74, -8.0, -1.5, true, -24);
addTapePin(s2, 540, 910, -132, 74, -4, 0.30);

var s2Slip = s2.layers.add(pPayslip);
EC.addRostrumDrop3D(s2Slip, 0.40, 0.66, [1040, 1620, -280], [776, 1565, -94], 46, 36, 16, 6.0, true, -22);

EC.addForegroundScrap(s2, gScrapOrg, 90, 1805, 18, 22);
EC.add3DCamera(s2, 1.56, [540, 955, -1505], [540, 965, -1330], 0.92);

// =========================================================================
// SCENE 3 (3.86 - 6.58s | active 2.46s): "UMP 2027 udah diumumin."
// Whisper (local = main - 3.86): UMP 3.86 (0.00), 2027 4.14 (0.28),
//                                udah 4.90 (1.04), diumumin 5.36-5.94 (1.50)
// =========================================================================
var s3 = app.project.items.addComp("S3_UMP2027", EC.W, EC.H, 1, 2.78, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperCream);

var s3TopP = addLabelPill(s3, "AnnouncePill", C_CARD_DARK, 330, 236, 496, 56, 0, 0.00, -32, 2.78);
s3TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s3TopT = make3DTxt(s3, "RESMI · NOVEMBER 2026", {
  x: 330, y: 247, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s3TopT, 0.00, 0.14, -32, 0, 100);

var s3UMP = make3DTxt(s3, "UMP 2027", {
  x: 82, y: 432, size: 152, style: "Bold", tracking: -54, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s3UMP, 0.00, 0.18, 0, 14, 116);
EC.addLineBoil(s3UMP, 2.8, 22, 10);

var s3Udah = make3DTxt(s3, "UDAH", {
  x: 82, y: 612, size: 122, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -1.0
}, -14);
EC.animSnap(s3Udah, 1.04, 0.16, -28, 0, 118);
EC.addLineBoil(s3Udah, 3.0, 22, 10);

var s3HL = s3.layers.add(gHighlight);
EC.set3DPlane(s3HL, 466, 732, 6);
s3HL.property("Transform").property("Scale").setValue([146, 118, 100]);
EC.animLinearReveal(s3HL, 1.50, 1.84, 270);
EC.addLineBoil(s3HL, 2.8, 20, 10);

var s3Diu = make3DTxt(s3, "DIUMUMIN.", {
  x: 82, y: 768, size: 120, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -0.8
}, -14);
EC.animSnap(s3Diu, 1.50, 0.18, 0, 0, 118);
EC.addLineBoil(s3Diu, 2.8, 22, 10);

var s3NoteP = addLabelPill(s3, "ResmiNote", C_CARD_DARK, 496, 888, 832, 70, -12, 1.62, -48, 2.78);
s3NoteP.property("Transform").property("Z Rotation").setValue(-0.6);
var s3NoteT = make3DTxt(s3, "ANGKA RESMI PEMERINTAH PROVINSI", {
  x: 496, y: 899, size: 31, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -18);
EC.animSnap(s3NoteT, 1.62, 0.16, -48, 0, 106);

// Props: Payslip taped left + salary envelope right + calendar corner
var s3Slip = s3.layers.add(pPayslip);
EC.addRostrumDrop3D(s3Slip, 0.04, 0.32, [-80, 1370, -300], [316, 1345, -112], 54, 44, -14, -3.5, false, -24);
addTapePin(s3, 316, 1106, -126, 68, -14, 0.36);

var s3Env = s3.layers.add(pEnvelope);
EC.addRostrumDrop3D(s3Env, 0.28, 0.56, [1100, 1350, -300], [748, 1318, -104], 52, 43, 14, 4.0, false, -24);

var s3Cal = s3.layers.add(pCalendar);
EC.addRostrumDrop3D(s3Cal, 1.50, 1.76, [1040, 1700, -240], [750, 1648, -88], 42, 34, 14, -4.0, false, -20);

EC.addForegroundScrap(s3, gScrapCream, 90, 1810, -18, 20);
EC.add3DCamera(s3, 2.78, [505, 945, -1485], [575, 970, -1355], 0.02);

// =========================================================================
// SCENE 4 (6.32 - 9.76s | active 3.18s): "Tertinggi tetap Jakarta, 6,1 juta per bulan."
// Whisper (local = main - 6.32): Tertinggi 6.48 (0.16), tetap 6.98 (0.66),
//                                Jakarta 7.16 (0.84), 6,1 juta 7.88-8.84 (1.56), per bulan 8.84 (2.52)
// =========================================================================
var s4 = app.project.items.addComp("S4_Jakarta", EC.W, EC.H, 1, 3.50, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperDark);

var s4Pill = addLabelPill(s4, "JktPill", C_TEAL, 312, 238, 456, 58, 0, 0.16, -36, 3.50);
s4Pill.property("Transform").property("Z Rotation").setValue(-0.8);
var s4PillT = make3DTxt(s4, "#1 · UMP TERTINGGI", {
  x: 312, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.8, center: true
}, -6);
EC.animSnap(s4PillT, 0.16, 0.14, -36, 0, 100);

var s4Lead = make3DTxt(s4, "TERTINGGI TETAP", {
  x: 84, y: 384, size: 74, style: "Bold", tracking: -32, color: C_MUTED_LIGHT, rot: -0.4
}, 0);
EC.animSnap(s4Lead, 0.16, 0.16, -24, 0, 104);

var s4Jkt = make3DTxt(s4, "JAKARTA", {
  x: 80, y: 564, size: 152, style: "Bold", tracking: -54, color: EC.COLOR.CREAM, rot: -1.0
}, -14);
EC.animSnap(s4Jkt, 0.84, 0.18, 0, 0, 122);
EC.addGlow(s4Jkt, 62, 42, 0.58);
EC.addLineBoil(s4Jkt, 2.8, 22, 10);

// Exact Nominal Hero Card ("Rp6.136.941" + "+7,10% · PER BULAN")
var s4Card = addLabelPill(s4, "JktAmtCard", EC.COLOR.CREAM, 540, 774, 908, 218, -12, 1.56, -56, 3.50);
s4Card.property("Transform").property("Z Rotation").setValue(-0.8);

var s4Amt = make3DTxt(s4, "Rp6.136.941", {
  x: 540, y: 786, size: 106, style: "Bold", tracking: -42, color: EC.COLOR.INK, rot: -0.8, center: true
}, -18);
EC.animSnap(s4Amt, 1.56, 0.18, 0, 0, 118);
EC.addLineBoil(s4Amt, 2.6, 22, 10);

var s4Pct = make3DTxt(s4, "+7,10%  ·  PER BULAN", {
  x: 540, y: 856, size: 36, style: "Bold", tracking: -6, color: EC.COLOR.ORANGE, rot: -0.8, center: true
}, -18);
EC.animSnap(s4Pct, 2.32, 0.16, 0, 12, 110);

// Baseline 100% comparison bar for DKI Jakarta
var s4BarLbl = make3DTxt(s4, "DKI JAKARTA  ·  #1 NASIONAL", {
  x: 86, y: 974, size: 30, style: "Bold", tracking: -4, color: C_TEAL_LIGHT
}, -10);
EC.animSnap(s4BarLbl, 1.84, 0.14, -24, 0, 100);

var s4Bar = addLabelPill(s4, "BarDKI", C_TEAL, 496, 1020, 820, 42, -10, 1.84, -420, 3.50);

// Props: Salary envelope left + bar chart blocks right
var s4Env = s4.layers.add(pEnvelope);
EC.addRostrumDrop3D(s4Env, 0.08, 0.36, [-60, 1445, -320], [326, 1418, -114], 54, 44, -14, -3.5, true, -24);

var s4Bars = s4.layers.add(pBars);
EC.addRostrumDrop3D(s4Bars, 1.84, 2.12, [1100, 1475, -300], [754, 1442, -104], 54, 44, 16, 3.5, true, -24);

EC.addForegroundScrap(s4, gScrapOrg, 985, 1800, -20, 22);
EC.add3DCamera(s4, 3.50, [575, 950, -1485], [500, 975, -1355], 0.84);

// =========================================================================
// SCENE 5 (9.50 - 11.86s | active 2.36s): "Bali naik paling gede, 42%"
// Whisper (local = main - 9.50): Bali 9.66 (0.16), naik paling gede 9.94 (0.44), 42% 10.84 (1.34)
// =========================================================================
var s5 = app.project.items.addComp("S5_BaliNaik42", EC.W, EC.H, 1, 2.42, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

var s5Pill = addLabelPill(s5, "BaliTopPill", EC.COLOR.ORANGE, 326, 238, 488, 58, 0, 0.16, -36, 2.42);
s5Pill.property("Transform").property("Z Rotation").setValue(-0.8);
var s5PillT = make3DTxt(s5, "KENAIKAN TERBESAR", {
  x: 326, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.INK, rot: -0.8, center: true
}, -6);
EC.animSnap(s5PillT, 0.16, 0.14, -36, 0, 100);

var s5Bali = make3DTxt(s5, "BALI", {
  x: 82, y: 424, size: 152, style: "Bold", tracking: -54, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s5Bali, 0.16, 0.16, 0, 16, 114);
EC.addLineBoil(s5Bali, 2.8, 22, 10);

var s5Sub = make3DTxt(s5, "NAIK PALING GEDE", {
  x: 84, y: 552, size: 76, style: "Bold", tracking: -32, color: EC.COLOR.MUTED, rot: -0.4
}, 0);
EC.animSnap(s5Sub, 0.44, 0.16, -24, 0, 106);

var s5Pct = make3DTxt(s5, "+42,15%", {
  x: 78, y: 794, size: 186, style: "Bold", tracking: -58, color: EC.COLOR.ORANGE, rot: -1.4
}, -18);
EC.animSnap(s5Pct, 1.34, 0.18, 0, 0, 130);
EC.addLineBoil(s5Pct, 3.4, 22, 10);

var s5Oval = s5.layers.add(gOvalOrange);
EC.set3DPlane(s5Oval, 482, 724, -24);
s5Oval.property("Transform").property("Scale").setValue([144, 92, 100]);
EC.animRadialReveal(s5Oval, 1.34, 1.72, 245);
EC.addLineBoil(s5Oval, 3.6, 20, 10);

// Props: Bar chart blocks left + calculator right
var s5Bars = s5.layers.add(pBars);
EC.addRostrumDrop3D(s5Bars, 0.10, 0.36, [-60, 1375, -300], [322, 1348, -114], 56, 46, -14, -3.0, false, -24);

var s5Calc = s5.layers.add(pCalc);
EC.addRostrumDrop3D(s5Calc, 1.34, 1.62, [1100, 1410, -320], [756, 1372, -108], 48, 40, 16, 4.5, false, -26);

EC.addForegroundScrap(s5, gScrapCream, 90, 1805, 18, 20);
EC.add3DCamera(s5, 2.42, [505, 945, -1485], [578, 975, -1355], 1.34);

// =========================================================================
// SCENE 6 (11.86 - 14.20s | active 2.08s): "jadi 4,5 juta." + Jakarta vs Bali Bar
// Whisper (local = main - 11.86): jadi 11.90 (0.04), 4,5 juta 12.28-13.34 (0.42)
// =========================================================================
var s6 = app.project.items.addComp("S6_BaliNominal", EC.W, EC.H, 1, 2.40, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

var s6Tag = make3DTxt(s6, "BALI  ·  NAIK +42,15%", {
  x: 84, y: 266, size: 40, style: "Bold", tracking: -8, color: EC.COLOR.ORANGE
}, 0);
EC.animSnap(s6Tag, 0.00, 0.14, -24, 0, 100);

var s6Jadi = make3DTxt(s6, "jadi", {
  x: 86, y: 378, size: 74, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s6Jadi, 0.04, 0.14, -20, 0, 100);

var s6Amt = make3DTxt(s6, "Rp4.559.287", {
  x: 80, y: 548, size: 128, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -0.8
}, -14);
EC.animSnap(s6Amt, 0.42, 0.18, 0, 0, 122);
EC.addGlow(s6Amt, 58, 44, 0.65);
EC.addLineBoil(s6Amt, 2.8, 22, 10);

var s6UL = s6.layers.add(gUnderline);
EC.set3DPlane(s6UL, 496, 592, -22, 114);
EC.animLinearReveal(s6UL, 0.46, 0.80, 270);
EC.addLineBoil(s6UL, 3.0, 18, 10);

// Live 2-Province Proportional Bar Comparison Card (Jakarta vs Bali)
var s6Card = addLabelPill(s6, "CompareCard2", C_CARD_SLATE, 540, 824, 916, 276, -12, 0.78, -56, 2.40);
s6Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s6R1L = make3DTxt(s6, "DKI JAKARTA", {
  x: 118, y: 742, size: 30, style: "Bold", tracking: -4, color: C_MUTED_LIGHT, rot: -0.6
}, -18);
EC.animSnap(s6R1L, 0.78, 0.14, -32, 0, 100);

var s6R1V = make3DTxt(s6, "Rp6.136.941  (+7,10%)", {
  x: 492, y: 742, size: 30, style: "Bold", tracking: -6, color: C_TEAL_LIGHT, rot: -0.6
}, -18);
EC.animSnap(s6R1V, 0.78, 0.14, -32, 0, 100);

var s6Bar1 = addLabelPill(s6, "BarS6DKI", C_TEAL, 536, 776, 836, 28, -16, 0.80, -320, 2.40);
s6Bar1.property("Transform").property("Z Rotation").setValue(-0.6);

var s6R2L = make3DTxt(s6, "BALI", {
  x: 118, y: 862, size: 32, style: "Bold", tracking: -4, color: EC.COLOR.ORANGE, rot: -0.6
}, -18);
EC.animSnap(s6R2L, 0.92, 0.14, -32, 0, 100);

var s6R2V = make3DTxt(s6, "Rp4.559.287  (+42,15%)", {
  x: 492, y: 862, size: 30, style: "Bold", tracking: -6, color: EC.COLOR.CREAM, rot: -0.6
}, -18);
EC.animSnap(s6R2V, 0.92, 0.14, -32, 0, 100);

// Proportional width: 4.559 / 6.137 * 836 = 621px (left edge 118 -> cx = 428)
var s6Bar2 = addLabelPill(s6, "BarS6Bali", EC.COLOR.ORANGE, 428, 896, 621, 32, -16, 0.94, -280, 2.40);
s6Bar2.property("Transform").property("Z Rotation").setValue(-0.6);

// Props: Payslip left + salary envelope right
var s6Slip = s6.layers.add(pPayslip);
EC.addRostrumDrop3D(s6Slip, 0.08, 0.36, [-80, 1445, -300], [316, 1418, -112], 54, 44, -14, -3.5, true, -24);

var s6Env = s6.layers.add(pEnvelope);
EC.addRostrumDrop3D(s6Env, 0.90, 1.20, [1120, 1460, -300], [770, 1428, -104], 56, 46, 16, 3.5, true, -24);

EC.addForegroundScrap(s6, gScrapOrg, 86, 1805, 20, 22);
EC.add3DCamera(s6, 2.40, [575, 955, -1485], [500, 975, -1350], 0.42);

// =========================================================================
// SCENE 7 (13.94 - 17.36s | active 3.16s): "Jawa Barat naik 29%, jadi 3 juta pas."
// Whisper (local = main - 13.94): Jawa Barat 14.10 (0.16), naik 14.64 (0.70),
//                                 29% 14.82 (0.88), jadi 15.84 (1.90), 3 juta 16.12 (2.18), pas 16.62 (2.68)
// =========================================================================
var s7 = app.project.items.addComp("S7_Jabar", EC.W, EC.H, 1, 3.48, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7Pill = addLabelPill(s7, "JavaPill", C_CARD_DARK, 344, 238, 520, 58, 0, 0.00, -36, 3.48);
s7Pill.property("Transform").property("Z Rotation").setValue(-0.6);
var s7PillT = make3DTxt(s7, "PULAU JAWA · UMP 2027", {
  x: 344, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s7PillT, 0.00, 0.14, -36, 0, 100);

var s7Prov = make3DTxt(s7, "JAWA BARAT", {
  x: 82, y: 418, size: 122, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -0.8
}, -12);
EC.animSnap(s7Prov, 0.16, 0.16, 0, 16, 114);
EC.addLineBoil(s7Prov, 2.8, 22, 10);

var s7Pct = make3DTxt(s7, "NAIK  +29,44%", {
  x: 82, y: 574, size: 102, style: "Bold", tracking: -42, color: EC.COLOR.ORANGE, rot: -1.0
}, -14);
EC.animSnap(s7Pct, 0.88, 0.18, -28, 0, 120);
EC.addLineBoil(s7Pct, 3.0, 22, 10);

var s7HL = s7.layers.add(gHighlight);
EC.set3DPlane(s7HL, 472, 738, 6);
s7HL.property("Transform").property("Scale").setValue([146, 126, 100]);
EC.animLinearReveal(s7HL, 2.18, 2.54, 270);
EC.addLineBoil(s7HL, 2.8, 20, 10);

var s7Amt = make3DTxt(s7, "Rp3.000.000", {
  x: 82, y: 774, size: 122, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.8
}, -14);
EC.animSnap(s7Amt, 2.18, 0.18, 0, 0, 122);
EC.addLineBoil(s7Amt, 2.8, 22, 10);

var s7PasP = addLabelPill(s7, "PasPill", EC.COLOR.ORANGE, 292, 894, 416, 78, -12, 2.68, -40, 3.48);
s7PasP.property("Transform").property("Z Rotation").setValue(-1.2);
var s7PasT = make3DTxt(s7, "3 JUTA PAS!", {
  x: 292, y: 909, size: 44, style: "Bold", tracking: -10, color: EC.COLOR.INK, rot: -1.2, center: true
}, -18);
EC.animSnap(s7PasT, 2.68, 0.16, 0, 0, 118);

// Props: Calculator left + payslip right
var s7Calc = s7.layers.add(pCalc);
EC.addRostrumDrop3D(s7Calc, 0.12, 0.38, [-80, 1420, -320], [316, 1392, -116], 54, 44, -14, -4.0, false, -26);

var s7Slip = s7.layers.add(pPayslip);
EC.addRostrumDrop3D(s7Slip, 2.18, 2.48, [1120, 1440, -300], [770, 1412, -104], 52, 42, 16, 4.0, false, -24);
addTapePin(s7, 770, 1182, -118, 64, 14, 2.52);

EC.addForegroundScrap(s7, gScrapCream, 985, 1810, 20, 20);
EC.add3DCamera(s7, 3.48, [500, 950, -1485], [575, 970, -1355], 2.18);

// =========================================================================
// SCENE 8 (17.10 - 19.04s | active 1.94s): "Jawa Timur 2,7 juta." + 4-Province Bars
// Whisper (local = main - 17.10): Jawa Timur 17.28 (0.18), 2,7 juta 17.82-18.62 (0.72)
// Exact SK Gubernur Jatim: Rp2.730.000 (+11,57%)
// =========================================================================
var s8 = app.project.items.addComp("S8_JatimCompare", EC.W, EC.H, 1, 2.00, EC.FPS);
s8.motionBlur = true;
make3DBG(s8, fPaperDark);

var s8Prov = make3DTxt(s8, "JAWA TIMUR", {
  x: 82, y: 366, size: 116, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -0.6
}, -10);
EC.animSnap(s8Prov, 0.18, 0.16, 0, 14, 112);
EC.addLineBoil(s8Prov, 2.6, 22, 10);

var s8Amt = make3DTxt(s8, "Rp2.730.000", {
  x: 80, y: 528, size: 120, style: "Bold", tracking: -46, color: EC.COLOR.ORANGE, rot: -0.8
}, -16);
EC.animSnap(s8Amt, 0.72, 0.18, 0, 0, 120);
EC.addGlow(s8Amt, 58, 44, 0.68);
EC.addLineBoil(s8Amt, 3.0, 22, 10);

var s8PctP = addLabelPill(s8, "JatimPctPill", C_TEAL, 226, 628, 284, 64, -10, 0.78, -32, 2.00);
s8PctP.property("Transform").property("Z Rotation").setValue(-0.6);
var s8PctT = make3DTxt(s8, "+11,57%", {
  x: 226, y: 642, size: 40, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -16);
EC.animSnap(s8PctT, 0.78, 0.14, -32, 0, 108);

// 4-Province Proportional Bar Comparison Card (Jakarta / Bali / Jabar / Jatim)
var s8Card = addLabelPill(s8, "Chart4Card", C_CARD_SLATE, 540, 972, 916, 464, -12, 0.72, -56, 2.00);
s8Card.property("Transform").property("Z Rotation").setValue(-0.5);

// Row 1: DKI Jakarta (780px max bar, left=122 -> cx=512)
var s8R1 = make3DTxt(s8, "DKI JAKARTA  ·  Rp6.136.941 (+7,10%)", {
  x: 122, y: 798, size: 29, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -0.5
}, -18);
EC.animSnap(s8R1, 0.72, 0.14, -24, 0, 100);
var s8B1 = addLabelPill(s8, "B8DKI", C_TEAL, 512, 826, 780, 24, -16, 0.74, -280, 2.00);
s8B1.property("Transform").property("Z Rotation").setValue(-0.5);

// Row 2: Bali (579px, cx=412)
var s8R2 = make3DTxt(s8, "BALI  ·  Rp4.559.287 (+42,15%)", {
  x: 122, y: 900, size: 29, style: "Bold", tracking: -4, color: EC.COLOR.ORANGE, rot: -0.5
}, -18);
EC.animSnap(s8R2, 0.82, 0.14, -24, 0, 100);
var s8B2 = addLabelPill(s8, "B8Bali", EC.COLOR.ORANGE, 412, 928, 579, 24, -16, 0.84, -240, 2.00);
s8B2.property("Transform").property("Z Rotation").setValue(-0.5);

// Row 3: Jawa Barat (381px, cx=313)
var s8R3 = make3DTxt(s8, "JAWA BARAT  ·  Rp3.000.000 (+29,44%)", {
  x: 122, y: 1002, size: 29, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.5
}, -18);
EC.animSnap(s8R3, 0.92, 0.14, -24, 0, 100);
var s8B3 = addLabelPill(s8, "B8Jabar", EC.COLOR.CREAM, 313, 1030, 381, 24, -16, 0.94, -200, 2.00);
s8B3.property("Transform").property("Z Rotation").setValue(-0.5);

// Row 4: Jawa Timur (347px, cx=296)
var s8R4 = make3DTxt(s8, "JAWA TIMUR  ·  Rp2.730.000 (+11,57%)", {
  x: 122, y: 1104, size: 29, style: "Bold", tracking: -4, color: EC.COLOR.LAVENDER, rot: -0.5
}, -18);
EC.animSnap(s8R4, 1.02, 0.14, -24, 0, 100);
var s8B4 = addLabelPill(s8, "B8Jatim", EC.COLOR.VIOLET, 296, 1132, 347, 24, -16, 1.04, -180, 2.00);
s8B4.property("Transform").property("Z Rotation").setValue(-0.5);

// Prop: Bar chart blocks hero bottom
var s8Bars = s8.layers.add(pBars);
EC.addRostrumDrop3D(s8Bars, 0.12, 0.40, [540, 1620, -320], [540, 1545, -112], 68, 56, -8.0, -1.8, true, -24);

EC.addForegroundScrap(s8, gScrapOrg, 985, 1815, -20, 20);
EC.add3DCamera(s8, 2.00, [565, 955, -1485], [515, 965, -1380], 0.72);

// =========================================================================
// SCENE 9 (19.04 - 21.92s | active 2.62s): "33 provinsi udah umumin, 5 belum."
// Whisper (local = main - 19.04): 33 provinsi 19.18 (0.14), udah umumin 20.26 (1.22), 5 belum 21.04 (2.00)
// =========================================================================
var s9 = app.project.items.addComp("S9_33Provinsi", EC.W, EC.H, 1, 2.94, EC.FPS);
s9.motionBlur = true;
make3DBG(s9, fPaperCream);

var s9TopP = addLabelPill(s9, "UpdPill", C_CARD_DARK, 330, 238, 496, 58, 0, 0.00, -32, 2.94);
s9TopP.property("Transform").property("Z Rotation").setValue(-0.6);
var s9TopT = make3DTxt(s9, "UPDATE PER 23 NOV 2026", {
  x: 330, y: 249, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.CREAM, rot: -0.6, center: true
}, -6);
EC.animSnap(s9TopT, 0.00, 0.14, -32, 0, 100);

// Left Card: 33 PROVINSI SUDAH UMUMKAN
var s9CardL = addLabelPill(s9, "Card33", C_CARD_DARK, 314, 540, 464, 360, -10, 0.14, -44, 2.94);
s9CardL.property("Transform").property("Z Rotation").setValue(-1.2);

var s9Num33 = make3DTxt(s9, "33", {
  x: 314, y: 506, size: 184, style: "Bold", tracking: -56, color: EC.COLOR.ORANGE, rot: -1.2, center: true
}, -16);
EC.animSnap(s9Num33, 0.14, 0.18, 0, 0, 126);
EC.addLineBoil(s9Num33, 3.0, 22, 10);

var s9Oval = s9.layers.add(gOvalOrange);
EC.set3DPlane(s9Oval, 314, 452, -22);
s9Oval.property("Transform").property("Scale").setValue([68, 72, 100]);
EC.animRadialReveal(s9Oval, 0.68, 1.04, 245);
EC.addLineBoil(s9Oval, 3.4, 20, 10);

var s9ProvL = make3DTxt(s9, "PROVINSI", {
  x: 314, y: 602, size: 54, style: "Bold", tracking: -16, color: EC.COLOR.CREAM, rot: -1.2, center: true
}, -16);
EC.animSnap(s9ProvL, 0.42, 0.16, 0, 14, 108);

var s9SubL = make3DTxt(s9, "SUDAH UMUMKAN", {
  x: 314, y: 672, size: 32, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -1.2, center: true
}, -16);
EC.animSnap(s9SubL, 1.22, 0.16, 0, 12, 112);

// Right Card: 5 BELUM
var s9CardR = addLabelPill(s9, "Card5", C_CARD_WARM, 796, 548, 388, 360, -10, 2.00, 44, 2.94);
s9CardR.property("Transform").property("Z Rotation").setValue(1.2);

var s9Num5 = make3DTxt(s9, "5", {
  x: 796, y: 514, size: 184, style: "Bold", tracking: -56, color: EC.COLOR.INK, rot: 1.2, center: true
}, -16);
EC.animSnap(s9Num5, 2.00, 0.18, 0, 0, 126);
EC.addLineBoil(s9Num5, 3.0, 22, 10);

var s9Bel = make3DTxt(s9, "BELUM", {
  x: 796, y: 610, size: 54, style: "Bold", tracking: -16, color: EC.COLOR.ORANGE, rot: 1.2, center: true
}, -16);
EC.animSnap(s9Bel, 2.10, 0.16, 0, 14, 112);

var s9SubR = make3DTxt(s9, "DARI 38 TOTAL", {
  x: 796, y: 680, size: 30, style: "Bold", tracking: -4, color: EC.COLOR.MUTED, rot: 1.2, center: true
}, -16);
EC.animSnap(s9SubR, 2.14, 0.14, 0, 10, 100);

// 33 / 38 ratio strip
var s9Track = addLabelPill(s9, "Track38", C_CARD_WARM, 540, 822, 908, 46, -8, 1.20, -40, 2.94);
var s9Fill  = addLabelPill(s9, "Fill33", C_TEAL, 480, 822, 788, 46, -12, 1.22, -320, 2.94);
var s9BarT  = make3DTxt(s9, "33 / 38 PROVINSI SUDAH RILIS", {
  x: 480, y: 832, size: 26, style: "Bold", tracking: -2, color: EC.COLOR.CREAM, center: true
}, -18);
EC.animSnap(s9BarT, 1.26, 0.14, -40, 0, 100);

// Props: HUGE HERO Indonesia map taped center + payslip bottom-right
var s9Map = s9.layers.add(pMap);
EC.addRostrumDrop3D(s9Map, 0.12, 0.40, [540, 1360, -340], [540, 1295, -120], 86, 76, -8.0, -1.2, false, -26);
addTapePin(s9, 492, 1098, -134, 72, -8, 0.44);

var s9Slip = s9.layers.add(pPayslip);
EC.addRostrumDrop3D(s9Slip, 1.22, 1.50, [1080, 1700, -240], [818, 1650, -90], 38, 30, 16, 7.0, false, -22);

EC.addForegroundScrap(s9, gScrapCream, 90, 1810, -18, 20);
EC.add3DCamera(s9, 2.94, [505, 945, -1485], [575, 970, -1355], 0.14);

// =========================================================================
// SCENE 10 (21.66 - 24.12s | active 2.20s): "Berlaku 1 Januari 2027 —"
// Whisper (local = main - 21.66): berlaku 21.80 (0.14), 1 Januari 2027 22.12-23.56 (0.46)
// =========================================================================
var s10 = app.project.items.addComp("S10_Berlaku1Jan", EC.W, EC.H, 1, 2.52, EC.FPS);
s10.motionBlur = true;
make3DBG(s10, fPaperDark);

var s10Lead = make3DTxt(s10, "BERLAKU MULAI", {
  x: 84, y: 354, size: 62, style: "Bold", tracking: -22, color: C_MUTED_LIGHT, rot: -0.4
}, 0);
EC.animSnap(s10Lead, 0.14, 0.16, -24, 0, 104);

var s10Date = make3DTxt(s10, "1 JAN 2027", {
  x: 80, y: 544, size: 148, style: "Bold", tracking: -54, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s10Date, 0.46, 0.18, 0, 0, 126);
EC.addGlow(s10Date, 58, 48, 0.72);
EC.addLineBoil(s10Date, 3.2, 22, 10);

var s10UL = s10.layers.add(gUnderline);
EC.set3DPlane(s10UL, 486, 592, -22, 118);
EC.animLinearReveal(s10UL, 0.70, 1.06, 270);
EC.addLineBoil(s10UL, 3.2, 18, 10);

var s10NoteP = addLabelPill(s10, "EffPill", EC.COLOR.CREAM, 364, 706, 564, 70, -12, 0.90, -44, 2.52);
s10NoteP.property("Transform").property("Z Rotation").setValue(-0.6);
var s10NoteT = make3DTxt(s10, "RESMI BERLAKU NASIONAL", {
  x: 364, y: 718, size: 32, style: "Bold", tracking: -6, color: EC.COLOR.INK, rot: -0.6, center: true
}, -18);
EC.animSnap(s10NoteT, 0.90, 0.16, -44, 0, 106);

// Props: HUGE HERO calendar page (red circle on 1!) + salary envelope bottom-right
var s10Cal = s10.layers.add(pCalendar);
EC.addRostrumDrop3D(s10Cal, 0.22, 0.50, [540, 1320, -360], [540, 1245, -122], 78, 66, -10.0, -2.0, true, -28);
addTapePin(s10, 290, 962, -136, 72, -18, 0.54);
addTapePin(s10, 790, 948, -136, 72, 16, 0.60);

var s10Env = s10.layers.add(pEnvelope);
EC.addRostrumDrop3D(s10Env, 0.96, 1.24, [1100, 1690, -260], [786, 1645, -94], 44, 36, 16, 5.5, true, -22);

EC.addForegroundScrap(s10, gScrapOrg, 90, 1805, 22, 20);
EC.add3DCamera(s10, 2.52, [575, 955, -1485], [505, 970, -1360], 0.46);

// =========================================================================
// SCENE 11 (23.86 - 26.00s | active 2.14s): Closing Recap + CTA — "provinsi lu naik berapa?"
// Whisper (local = main - 23.86): provinsi lu 24.02 (0.16), naik 24.58 (0.72), berapa? 24.72-24.96 (0.86)
// =========================================================================
var s11 = app.project.items.addComp("S11_ProvinsiLuCTA", EC.W, EC.H, 1, 2.20, EC.FPS);
s11.motionBlur = true;
make3DBG(s11, fPaperCream);

// Final Summary Comparison Card (DKI / Bali / Jabar / Jatim)
var s11Card = addLabelPill(s11, "FinalRecapCard", C_CARD_DARK, 540, 434, 916, 356, -10, 0.00, -40, 2.20);
s11Card.property("Transform").property("Z Rotation").setValue(-0.6);

var s11Head = make3DTxt(s11, "RINGKASAN UMP 2027  ·  33 PROVINSI", {
  x: 540, y: 310, size: 30, style: "Bold", tracking: -4, color: C_TEAL_LIGHT, rot: -0.6, center: true
}, -16);
EC.animSnap(s11Head, 0.00, 0.14, -36, 0, 100);

var s11R1a = make3DTxt(s11, "DKI JAKARTA", { x: 118, y: 382, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.6 }, -16);
var s11R1b = make3DTxt(s11, "Rp6.136.941", { x: 452, y: 382, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.6 }, -16);
var s11R1c = make3DTxt(s11, "+7,10%",      { x: 794, y: 382, size: 36, style: "Bold", tracking: -10, color: C_TEAL_LIGHT, rot: -0.6 }, -16);
EC.animSnap(s11R1a, 0.00, 0.14, -24, 0, 100);
EC.animSnap(s11R1b, 0.00, 0.14, -24, 0, 100);
EC.animSnap(s11R1c, 0.00, 0.14, -24, 0, 100);

var s11R2a = make3DTxt(s11, "BALI",        { x: 118, y: 448, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.ORANGE, rot: -0.6 }, -16);
var s11R2b = make3DTxt(s11, "Rp4.559.287", { x: 452, y: 448, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.ORANGE, rot: -0.6 }, -16);
var s11R2c = make3DTxt(s11, "+42,15%",     { x: 794, y: 448, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.ORANGE, rot: -0.6 }, -16);
EC.animSnap(s11R2a, 0.04, 0.14, -24, 0, 100);
EC.animSnap(s11R2b, 0.04, 0.14, -24, 0, 100);
EC.animSnap(s11R2c, 0.04, 0.14, -24, 0, 100);

var s11R3a = make3DTxt(s11, "JAWA BARAT",  { x: 118, y: 514, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.6 }, -16);
var s11R3b = make3DTxt(s11, "Rp3.000.000", { x: 452, y: 514, size: 36, style: "Bold", tracking: -10, color: EC.COLOR.CREAM, rot: -0.6 }, -16);
var s11R3c = make3DTxt(s11, "+29,44%",     { x: 794, y: 514, size: 36, style: "Bold", tracking: -10, color: C_MUTED_LIGHT, rot: -0.6 }, -16);
EC.animSnap(s11R3a, 0.08, 0.14, -24, 0, 100);
EC.animSnap(s11R3b, 0.08, 0.14, -24, 0, 100);
EC.animSnap(s11R3c, 0.08, 0.14, -24, 0, 100);

var s11R4a = make3DTxt(s11, "JAWA TIMUR",  { x: 118, y: 576, size: 36, style: "Bold", tracking: -10, color: C_MUTED_LIGHT, rot: -0.6 }, -16);
var s11R4b = make3DTxt(s11, "Rp2.730.000", { x: 452, y: 576, size: 36, style: "Bold", tracking: -10, color: C_MUTED_LIGHT, rot: -0.6 }, -16);
var s11R4c = make3DTxt(s11, "+11,57%",     { x: 794, y: 576, size: 36, style: "Bold", tracking: -10, color: C_MUTED_LIGHT, rot: -0.6 }, -16);
EC.animSnap(s11R4a, 0.12, 0.14, -24, 0, 100);
EC.animSnap(s11R4b, 0.12, 0.14, -24, 0, 100);
EC.animSnap(s11R4c, 0.12, 0.14, -24, 0, 100);

// Closing Question CTA
var s11Q1 = make3DTxt(s11, "PROVINSI LU", {
  x: 540, y: 774, size: 112, style: "Bold", tracking: -46, color: EC.COLOR.INK, rot: -0.8, center: true
}, -12);
EC.animSnap(s11Q1, 0.16, 0.16, 0, 18, 114);
EC.addLineBoil(s11Q1, 2.8, 22, 10);

var s11QPill = addLabelPill(s11, "CtaPill", EC.COLOR.ORANGE, 540, 916, 804, 134, -14, 0.72, 0, 2.20);
s11QPill.property("Transform").property("Z Rotation").setValue(-1.2);
var s11Q2 = make3DTxt(s11, "NAIK BERAPA?", {
  x: 540, y: 954, size: 104, style: "Bold", tracking: -44, color: EC.COLOR.INK, rot: -1.2, center: true
}, -20);
EC.animSnap(s11Q2, 0.86, 0.18, 0, 0, 122);
EC.addLineBoil(s11Q2, 3.0, 22, 10);

// Bookend Props: Indonesia map left + calculator right
var s11Map = s11.layers.add(pMap);
EC.addRostrumDrop3D(s11Map, 0.08, 0.34, [-80, 1410, -300], [332, 1388, -110], 52, 44, -14, -3.5, false, -24);

var s11Calc = s11.layers.add(pCalc);
EC.addRostrumDrop3D(s11Calc, 0.22, 0.48, [1100, 1440, -300], [766, 1412, -104], 46, 38, 16, 4.5, false, -24);

EC.addForegroundScrap(s11, gScrapOrg, 985, 1815, -20, 20);
EC.addForegroundScrap(s11, gScrapCream, 85, 1825, 16, 20);
EC.add3DCamera(s11, 2.20, [505, 950, -1485], [570, 970, -1370], 0.86);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 26.00s) — 11 Scenes, 10 Varied Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Verified bottom -> top stacking order (last added = top of stack) for every overlap pair:
// Overlaps: l1>l2, l3>l4, l5>l4, l6>l7, l8>l7, l9>l10, l11>l10
var l10 = main.layers.add(s10); l10.startTime = 21.66; l10.inPoint = 21.66; l10.outPoint = 24.12;
var l11 = main.layers.add(s11); l11.startTime = 23.86; l11.inPoint = 23.86; l11.outPoint = 26.00;
var l9  = main.layers.add(s9);  l9.startTime  = 19.04; l9.inPoint  = 19.04; l9.outPoint  = 21.92;
var l7  = main.layers.add(s7);  l7.startTime  = 13.94; l7.inPoint  = 13.94; l7.outPoint  = 17.36;
var l8  = main.layers.add(s8);  l8.startTime  = 17.10; l8.inPoint  = 17.10; l8.outPoint  = 19.04;
var l6  = main.layers.add(s6);  l6.startTime  = 11.86; l6.inPoint  = 11.86; l6.outPoint  = 14.20;
var l4  = main.layers.add(s4);  l4.startTime  = 6.32;  l4.inPoint  = 6.32;  l4.outPoint  = 9.76;
var l5  = main.layers.add(s5);  l5.startTime  = 9.50;  l5.inPoint  = 9.50;  l5.outPoint  = 11.86;
var l3  = main.layers.add(s3);  l3.startTime  = 3.86;  l3.inPoint  = 3.86;  l3.outPoint  = 6.58;
var l2  = main.layers.add(s2);  l2.startTime  = 2.36;  l2.inPoint  = 2.36;  l2.outPoint  = 3.86;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 2.62;

// 10 Varied Physical Transitions (zero consecutive repeats, 100% CPU-safe):
// 1. S1 -> S2: 3D Page Curl (315 deg, cream back)
EC.addPageCurl(l1, 2.36, 2.62, 130);

// 2. S2 -> S3: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l2, 3.70, 3.86, 78);

// 3. S3 -> S4: Analog Darkroom Film Burn (seed 29)
EC.addFilmBurnOut(l3, 6.32, 6.58, 29);

// 4. S4 -> S5: Serrated Paper Tear In (S5 tears OVER S4)
EC.addPaperTearIn(l5, 9.50, 9.76);

// 5. S5 -> S6: Horizontal Directional Whip Out (90 deg)
EC.addWhipOut(l5, 11.70, 11.86, 90, 95);

// 6. S6 -> S7: Reverse-Angle 3D Page Curl (225 deg, dark paper back)
var curlRev = l6.property("Effects").addProperty("ec.distort.ccpageturn");
curlRev.property("Fold Direction").setValue(225);
curlRev.property("Fold Radius").setValue(120);
curlRev.property("Back Opacity").setValue(95);
curlRev.property("Paper Color").setValue([0.14, 0.14, 0.17, 1]);
curlRev.property("Fold Position").setValueAtTime(13.94, [1480, -380]);
curlRev.property("Fold Position").setValueAtTime(14.20, [-950, 2360]);

// 7. S7 -> S8: Diagonal Editorial Paper Wipe In (45 deg, S8 wipes OVER S7)
var diagWipe = l8.property("Effects").addProperty("ec.transition.linearwipe");
diagWipe.property("Wipe Angle").setValue(45);
diagWipe.property("Feather").setValue(18);
diagWipe.property("Transition Completion").setValueAtTime(17.10, 100);
diagWipe.property("Transition Completion").setValueAtTime(17.36, 0);

// 8. S8 -> S9: Vertical Directional Whip Out (0 deg)
EC.addWhipOut(l8, 18.88, 19.04, 0, 95);

// 9. S9 -> S10: Analog Darkroom Film Burn (seed 67)
EC.addFilmBurnOut(l9, 21.66, 21.92, 67);

// 10. S10 -> S11: Serrated Paper Tear In (S11 tears OVER S10)
EC.addPaperTearIn(l11, 23.86, 24.12);

// Auto-contrasting FACT· Top Header Plates (Cream = dark ink, Dark = light ink)
EC.addHeaderSpan(main, gHeadDark,  0.00,  2.49);
EC.addHeaderSpan(main, gHeadLight, 2.49,  3.86);
EC.addHeaderSpan(main, gHeadDark,  3.86,  6.45);
EC.addHeaderSpan(main, gHeadLight, 6.45,  9.63);
EC.addHeaderSpan(main, gHeadDark,  9.63,  11.86);
EC.addHeaderSpan(main, gHeadLight, 11.86, 14.07);
EC.addHeaderSpan(main, gHeadDark,  14.07, 17.23);
EC.addHeaderSpan(main, gHeadLight, 17.23, 19.04);
EC.addHeaderSpan(main, gHeadDark,  19.04, 21.79);
EC.addHeaderSpan(main, gHeadLight, 21.79, 23.99);
EC.addHeaderSpan(main, gHeadDark,  23.99, 26.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_FINANCE_015 EffectCraft v5 3D Cinema Stop-Motion project.");
