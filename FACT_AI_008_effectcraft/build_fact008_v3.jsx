/**
 * FACT_AI_008 Stop-Motion v3 — Full EffectCraft 3D Cinema Architecture
 * Uses FACT_ec_kit/ec_lib.jsx (auto-injected by render_episode.py):
 *  - True 3D Camera + 4-Plane Z-Depth Parallax (Desk z=+260, Type z=0, Cutout z=-110, Blurred Scraps z=-290)
 *  - 3D Perspective Prop Slap (cutouts physically pitch RotationX -30deg -> 0deg while landing!)
 *  - Text-Behind-Object Depth Sandwiches (giant type tucked cleanly behind hero studio props)
 *  - 5 Distinct Tactile Transitions (3D Page Curl, Analog Film Burn, Radial Zoom Punch, Serrated Paper Tear, Directional Whip)
 *  - 100% Pure-CPU Safe (zero slow Camera Lens Blur — uses crisp Gaussian foreground DOF)
 */

var EC_A = EP_DIR + "/assets";
var DUR = 18.1;

var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

var pRupiah     = EC.imp(EC_A + "/props/rupiah-chip-sticker.png");
var pPhone      = EC.imp(EC_A + "/props/phone-sticker.png");
var pMagnifier  = EC.imp(EC_A + "/props/magnifier.png");
var pCards      = EC.imp(EC_A + "/props/cards-sticker.png");
var pReport     = EC.imp(EC_A + "/props/report.png");
var pCalc       = EC.imp(EC_A + "/props/calculator-sticker.png");

var gOvalOrange = EC.imp(EC_A + "/fx-oval-orange.png");
var gOvalBlack  = EC.imp(EC_A + "/fx-oval-black.png");
var gTape       = EC.imp(EC_A + "/fx-tape.png");
var gStamp      = EC.imp(EC_A + "/fx-stamp-diikutin.png");
var gSlip1      = EC.imp(EC_A + "/fx-slip1.png");
var gSlip2      = EC.imp(EC_A + "/fx-slip2.png");
var gDossier    = EC.imp(EC_A + "/fx-dossier.png");
var gDots = [
  EC.imp(EC_A + "/fx-dots-0.png"),
  EC.imp(EC_A + "/fx-dots-1.png"),
  EC.imp(EC_A + "/fx-dots-2.png"),
  EC.imp(EC_A + "/fx-dots-3.png"),
  EC.imp(EC_A + "/fx-dots-4.png"),
  EC.imp(EC_A + "/fx-dots-5.png")
];
var gUnderline  = EC.imp(EC_A + "/fx-underline.png");
var gHighlight  = EC.imp(EC_A + "/fx-highlighter.png");
var gArrows     = EC.imp(EC_A + "/fx-compare-arrows.png");
var gScrapCream = EC.imp(EC_A + "/fx-scrap-cream.png");
var gScrapOrg   = EC.imp(EC_A + "/fx-scrap-orange.png");
var gHeadDark   = EC.imp(EC_A + "/fx-header-dark-ink.png");
var gHeadLight  = EC.imp(EC_A + "/fx-header-light-ink.png");
var gStripOrang = EC.imp(EC_A + "/fx-strip-orang.png");
var gBadge01    = EC.imp(EC_A + "/fx-badge-01.png");
var gBadge02    = EC.imp(EC_A + "/fx-badge-02.png");
var gBadge03    = EC.imp(EC_A + "/fx-badge-03.png");
var gNoteS1     = EC.imp(EC_A + "/fx-note-s1.png");
var gMetaS5     = EC.imp(EC_A + "/fx-meta-s5.png");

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

// =========================================================================
// SCENE 1 (0.00 - 2.48s): 3D Multi-Plane Hook — "83% orang Indonesia"
// =========================================================================
var s1 = app.project.items.addComp("S1_Hook", EC.W, EC.H, 1, 2.55, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

// Midground Z=0 typography (tucked cleanly BEHIND the Z=-115 Rupiah/Chip stack!)
var s1Num = make3DTxt(s1, "83%", { x: 86, y: 492, size: 252, style: "Bold", tracking: -60, color: EC.COLOR.INK, rot: -1.2 }, 0);
EC.animSnap(s1Num, 0.0, 0.22, 0, -10, 118);
EC.addLineBoil(s1Num, 2.8, 22, 10);

var s1Oval = s1.layers.add(gOvalOrange);
EC.set3DPlane(s1Oval, 354, 396, -20, 98);
EC.animRadialReveal(s1Oval, 0.28, 0.66, 245);
EC.addLineBoil(s1Oval, 4.0, 20, 10);

var s1Orang = s1.layers.add(gStripOrang);
EC.set3DPlane(s1Orang, 244, 628, -10, 100);
s1Orang.property("Transform").property("Z Rotation").setValue(-1.8);
EC.animSnap(s1Orang, 0.62, 0.18, -80, 0, 92);
EC.addLineBoil(s1Orang, 2.5, 26, 10);

var s1Indo = make3DTxt(s1, "Indonesia", { x: 88, y: 792, size: 126, font: "URW Bookman", style: "Light Italic", tracking: -20, color: [0.08, 0.07, 0.10], rot: -0.6 }, 0);
EC.animSnap(s1Indo, 1.02, 0.20, 0, 40, 100);
EC.addLineBoil(s1Indo, 2.4, 24, 10);

var s1Note = s1.layers.add(gNoteS1);
EC.set3DPlane(s1Note, 300, 1545, 20, 100);
EC.animSnap(s1Note, 1.30, 0.18, -36, 0, 100);

// Hero Cutout at Z = -115 (pitches down in 3D RotationX -32 -> 0 as it slaps the desk!)
var s1Prop = s1.layers.add(pRupiah);
EC.addRostrumDrop3D(s1Prop, 0.0, 0.30, [660, 1270, -340], [565, 1165, -115], 106, 84, 12, -3, false, -32);

var s1Tape = s1.layers.add(gTape);
EC.set3DPlane(s1Tape, 825, 910, -130, 95);
s1Tape.property("Transform").property("Z Rotation").setValue(18);
EC.animSnap(s1Tape, 0.26, 0.14, 24, -24, 125);

// Extreme Foreground Blurred Torn Paper Scraps at Z = -290 for cinema parallax!
EC.addForegroundScrap(s1, gScrapOrg, 990, 1740, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 70, 1780, 18, 22);
EC.add3DCamera(s1, 2.55, [500, 940, -1480], [575, 975, -1355]);

// =========================================================================
// SCENE 2 (2.12 - 5.10s): 3D Collage — "pernah nurut saran AI soal duit."
// =========================================================================
var s2 = app.project.items.addComp("S2_Nurut", EC.W, EC.H, 1, 3.05, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperCream);

var s2Band = s2.layers.addSolid([0.07, 0.07, 0.095], "DarkBand", 1320, 460, 1, 3.05);
EC.set3DPlane(s2Band, 540, 1405, 80, 105);
EC.animSnap(s2Band, 0.08, 0.24, -1200, 0, 100);

var s2W1 = make3DTxt(s2, "pernah", { x: 86, y: 286, size: 58, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED }, 0);
EC.animSnap(s2W1, 0.08, 0.16, -40, 0, 100);

var s2W2 = make3DTxt(s2, "NURUT", { x: 84, y: 416, size: 138, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.5 }, -15);
EC.animSnap(s2W2, 0.32, 0.20, 0, 0, 124);
EC.addLineBoil(s2W2, 3.0, 22, 10);

var s2W3 = make3DTxt(s2, "saran AI", { x: 86, y: 508, size: 88, style: "Bold", tracking: -40, color: EC.COLOR.INK }, 0);
EC.animSnap(s2W3, 0.66, 0.18, 0, 32, 100);

var s2Phone = s2.layers.add(pPhone);
EC.addRostrumDrop3D(s2Phone, 0.10, 0.38, [-140, 1140, -340], [288, 1070, -110], 98, 78, -24, -6.5, false, -26);

var s2Slip1 = s2.layers.add(gSlip1);
EC.addRostrumDrop3D(s2Slip1, 0.44, 0.68, [1220, 845, -240], [760, 865, -45], 106, 88, 14, 2.5, false, -20);
EC.addLineBoil(s2Slip1, 2.4, 28, 10);

var s2Tape1 = s2.layers.add(gTape);
EC.set3DPlane(s2Tape1, 860, 760, -65, 65);
s2Tape1.property("Transform").property("Z Rotation").setValue(11);
EC.animSnap(s2Tape1, 0.62, 0.12, 16, -20, 120);

var s2Slip2 = s2.layers.add(gSlip2);
EC.addRostrumDrop3D(s2Slip2, 0.84, 1.08, [1240, 1105, -260], [770, 1105, -65], 106, 88, -12, -2.0, true, -22);
EC.addLineBoil(s2Slip2, 2.4, 28, 10);

var s2Stamp = s2.layers.add(gStamp);
EC.addRostrumDrop3D(s2Stamp, 1.18, 1.34, [785, 1190, -480], [780, 1240, -135], 195, 88, -24, -7.5, true, -35);
EC.addLineBoil(s2Stamp, 3.4, 18, 10);

var s2W4 = make3DTxt(s2, "soal duit.", { x: 565, y: 1475, size: 96, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.CREAM, rot: -1.0 }, -15);
EC.animSnap(s2W4, 1.66, 0.22, 0, 36, 100);
EC.addLineBoil(s2W4, 2.5, 24, 10);

EC.addForegroundScrap(s2, gScrapCream, 90, 1790, -16, 20);
// 3D Camera glide + physical desk shake at stamp impact (1.32s)!
EC.add3DCamera(s2, 3.05, [575, 955, -1490], [500, 970, -1360], 1.32);

// =========================================================================
// SCENE 3 (4.92 - 8.32s): 3D Darkroom Depth — "Tapi cuma 21% percaya penuh"
// =========================================================================
var s3 = app.project.items.addComp("S3_Drop21", EC.W, EC.H, 1, 3.45, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperDark);

var s3Lead = make3DTxt(s3, "Tapi cuma", { x: 88, y: 274, size: 58, style: "SemiBold", tracking: -20, color: [0.90, 0.87, 0.82] }, 20);
EC.animSnap(s3Lead, 0.08, 0.16, 0, 24, 100);

// 6-stage stepped punch-card matrix at Z = +20
EC.addStopMotionSeq(s3, gDots, [0.06, 0.56, 0.68, 0.80, 0.92, 1.04], 3.45, [540, 620, 20], 45, 0.95);

var s3Num = make3DTxt(s3, "21%", { x: 84, y: 1170, size: 234, style: "Bold", tracking: -60, color: EC.COLOR.ORANGE }, -20);
EC.animSnap(s3Num, 0.56, 0.22, 0, 24, 132);
EC.addGlow(s3Num, 56, 56, 0.85);
EC.addLineBoil(s3Num, 3.0, 22, 10);

var s3C1 = make3DTxt(s3, "percaya penuh", { x: 88, y: 1280, size: 74, style: "Bold", tracking: -35, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s3C1, 1.28, 0.20, -48, 0, 100);

var s3C2 = make3DTxt(s3, "sama AI.", { x: 88, y: 1384, size: 86, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER }, 0);
EC.animSnap(s3C2, 2.15, 0.20, 0, 28, 100);

// Magnifying glass swoops in closer to the lens (Z = -155) for real parallax over the background!
var s3Mag = s3.layers.add(pMagnifier);
EC.addRostrumDrop3D(s3Mag, 1.22, 1.56, [1180, 1650, -380], [875, 1340, -145], 70, 52, 30, -6, true, -24);

EC.addForegroundScrap(s3, gScrapOrg, 980, 1790, 22, 22);
EC.add3DCamera(s3, 3.45, [505, 945, -1495], [575, 980, -1365]);

// =========================================================================
// SCENE 4 (8.20 - 9.80s): 3D Optical Punch Beat — "Kok bisa?"
// =========================================================================
var s4 = app.project.items.addComp("S4_KokBisa", EC.W, EC.H, 1, 1.65, EC.FPS);
s4.motionBlur = true;
var s4bg = s4.layers.addSolid(EC.COLOR.BLACK, "PureBlack", EC.W, EC.H, 1, 1.65);
EC.set3DPlane(s4bg, EC.W / 2, EC.H / 2, 260, 135);

var s4Kok = make3DTxt(s4, "Kok", { x: 540, y: 840, size: 136, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.CREAM, center: true }, 40);
EC.animSnap(s4Kok, 0.04, 0.16, 0, 28, 92);
EC.addGlow(s4Kok, 52, 40, 0.75);

var s4Bisa = make3DTxt(s4, "bisa?", { x: 540, y: 1030, size: 228, style: "Bold", tracking: -60, color: EC.COLOR.ORANGE, center: true, rot: -1.5 }, -60);
EC.animSnap(s4Bisa, 0.22, 0.20, 0, 0, 144);
EC.addGlow(s4Bisa, 62, 54, 0.68);
EC.addLineBoil(s4Bisa, 4.2, 20, 10);

var s4UL = s4.layers.add(gUnderline);
EC.set3DPlane(s4UL, 540, 1100, -70, 100);
EC.animLinearReveal(s4UL, 0.38, 0.72, 270);
EC.addLineBoil(s4UL, 3.6, 18, 10);

var s4Strobe = s4.layers.addSolid(EC.COLOR.ORANGE, "Strobe", EC.W, EC.H, 1, 0.10);
s4Strobe.property("Transform").property("Opacity").setValueAtTime(0, 75);
s4Strobe.property("Transform").property("Opacity").setValueAtTime(0.08, 0);

// Fast 3D camera push-in through Z!
EC.add3DCamera(s4, 1.65, [540, 960, -1520], [540, 960, -1260]);

// =========================================================================
// SCENE 5 (9.55 - 12.90s): 3D Editorial Dossier — "Ini survei UOB 1.000"
// =========================================================================
var s5 = app.project.items.addComp("S5_Survei", EC.W, EC.H, 1, 3.40, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

var s5Dossier = s5.layers.add(gDossier);
EC.addRostrumDrop3D(s5Dossier, 0.04, 0.32, [540, 680, -240], [540, 520, 0], 112, 99, -8, -1.4, false, -22);
EC.addLineBoil(s5Dossier, 2.0, 32, 10);

var s5TapeL = s5.layers.add(gTape);
EC.set3DPlane(s5TapeL, 188, 245, -18, 76);
s5TapeL.property("Transform").property("Z Rotation").setValue(-9);
EC.animSnap(s5TapeL, 0.28, 0.12, -16, -24, 120);

var s5TapeR = s5.layers.add(gTape);
EC.set3DPlane(s5TapeR, 892, 232, -18, 76);
s5TapeR.property("Transform").property("Z Rotation").setValue(10);
EC.animSnap(s5TapeR, 0.32, 0.12, 16, -24, 120);

var s5Title = make3DTxt(s5, "Ini survei UOB", { x: 118, y: 452, size: 92, style: "Bold", tracking: -45, color: [0.07, 0.07, 0.09], rot: -1.4 }, -12);
EC.animSnap(s5Title, 0.16, 0.18, -32, 0, 100);

var s5Cnt = make3DTxt(s5, "1.000", { x: 116, y: 632, size: 178, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.4 }, -20);
s5Cnt.property("Source Text").expression =
  "var stops = ['000','250','540','820','1.000']; " +
  "var idx = Math.floor(Math.max(0, Math.min(4, (time - 0.72) / 0.19))); " +
  "stops[idx];";
EC.animSnap(s5Cnt, 0.32, 0.18, 0, 20, 100);
EC.addLineBoil(s5Cnt, 2.8, 22, 10);

var s5Oval = s5.layers.add(gOvalBlack);
EC.set3DPlane(s5Oval, 355, 565, -26, 94);
EC.animRadialReveal(s5Oval, 1.50, 1.86, 240);
EC.addLineBoil(s5Oval, 3.5, 20, 10);

var s5Sub = make3DTxt(s5, "orang di Indonesia.", { x: 120, y: 726, size: 64, font: "URW Bookman", style: "Light Italic", color: [0.14, 0.12, 0.11], rot: -1.4 }, -12);
EC.animSnap(s5Sub, 1.54, 0.20, 0, 24, 100);

var s5Rep = s5.layers.add(pReport);
EC.addRostrumDrop3D(s5Rep, 0.34, 0.68, [960, 1740, -340], [748, 1345, -105], 96, 78, 20, 5.5, false, -26);

var s5Meta = s5.layers.add(gMetaS5);
EC.set3DPlane(s5Meta, 330, 995, -125, 96);
s5Meta.property("Transform").property("Z Rotation").setValue(-2.2);
EC.animSnap(s5Meta, 1.82, 0.20, -60, 0, 100);

EC.addForegroundScrap(s5, gScrapOrg, 95, 1740, -18, 20);
EC.add3DCamera(s5, 3.40, [580, 940, -1485], [505, 975, -1365]);

// =========================================================================
// SCENE 6 (12.55 - 15.55s): Depth Sandwich — "Bandingin produk bank."
// =========================================================================
var s6 = app.project.items.addComp("S6_Cards", EC.W, EC.H, 1, 3.05, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

var s6Kick = make3DTxt(s6, "AI paling sering dipakai buat:", { x: 84, y: 274, size: 46, style: "SemiBold", tracking: -20, color: [0.81, 0.78, 0.74] }, 20);
EC.animSnap(s6Kick, 0.08, 0.18, 0, 24, 100);

var s6B1 = s6.layers.add(gBadge01);
EC.set3DPlane(s6B1, 238, 358, 10, 100);
EC.animSnap(s6B1, 1.02, 0.16, -54, 0, 100);

// Giant text at Z = 0 -> Metallic cards sit IN FRONT at Z = -135 casting real depth parallax!
var s6H1 = make3DTxt(s6, "Bandingin", { x: 84, y: 535, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s6H1, 1.12, 0.18, 0, 32, 100);

var s6H2 = make3DTxt(s6, "produk bank.", { x: 84, y: 672, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE }, 0);
EC.animSnap(s6H2, 1.38, 0.20, 0, 0, 120);
EC.addGlow(s6H2, 58, 48, 0.78);
EC.addLineBoil(s6H2, 3.0, 22, 10);

var s6Arr = s6.layers.add(gArrows);
EC.set3DPlane(s6Arr, 540, 770, -40, 100);
EC.animLinearReveal(s6Arr, 1.48, 1.80, 270);
EC.addGlow(s6Arr, 50, 28, 0.85);

var s6Cards = s6.layers.add(pCards);
EC.addRostrumDrop3D(s6Cards, 0.24, 0.62, [1180, 1340, -390], [540, 1175, -135], 106, 86, 22, -3.5, true, -30);

EC.addForegroundScrap(s6, gScrapCream, 985, 1790, 24, 22);
EC.add3DCamera(s6, 3.05, [495, 960, -1490], [585, 950, -1355]);

// =========================================================================
// SCENE 7A (15.28 - 16.82s): 3D Report Drop — "Baca dokumen keuangan,"
// =========================================================================
var s7a = app.project.items.addComp("S7A_Docs", EC.W, EC.H, 1, 1.60, EC.FPS);
s7a.motionBlur = true;
make3DBG(s7a, fPaperCream);

var s7aB = s7a.layers.add(gBadge02);
EC.set3DPlane(s7aB, 222, 276, 10, 100);
EC.animSnap(s7aB, 0.04, 0.14, -44, 0, 100);

var s7aHL = s7a.layers.add(gHighlight);
EC.set3DPlane(s7aHL, 375, 514, 5, 100);
EC.animLinearReveal(s7aHL, 0.28, 0.62, 270);
EC.addLineBoil(s7aHL, 3.0, 20, 10);

var s7aH1 = make3DTxt(s7a, "Baca dokumen", { x: 84, y: 444, size: 114, style: "Bold", tracking: -55, color: [0.08, 0.075, 0.10] }, 0);
EC.animSnap(s7aH1, 0.08, 0.16, 0, 28, 100);
EC.addLineBoil(s7aH1, 2.4, 24, 10);

var s7aH2 = make3DTxt(s7a, "keuangan,", { x: 84, y: 556, size: 118, font: "URW Bookman", style: "Light Italic", color: [0.08, 0.075, 0.10] }, 0);
EC.animSnap(s7aH2, 0.24, 0.16, 0, 24, 100);

var s7aRep = s7a.layers.add(pReport);
EC.addRostrumDrop3D(s7aRep, 0.06, 0.36, [580, 1520, -340], [540, 1135, -110], 116, 98, 16, -4.5, false, -28);

EC.add3DCamera(s7a, 1.60, [565, 955, -1480], [515, 965, -1385]);

// =========================================================================
// SCENE 7B (16.52 - 18.10s): 3D Finale Drop — "Ngatur anggaran."
// =========================================================================
var s7b = app.project.items.addComp("S7B_Budget", EC.W, EC.H, 1, 1.62, EC.FPS);
s7b.motionBlur = true;
make3DBG(s7b, fPaperDark);

var s7bB = s7b.layers.add(gBadge03);
EC.set3DPlane(s7bB, 240, 276, 15, 100);
EC.animSnap(s7bB, 0.06, 0.14, -44, 0, 100);

var s7bH1 = make3DTxt(s7b, "Ngatur", { x: 84, y: 454, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s7bH1, 0.10, 0.18, 0, 28, 100);

var s7bH2 = make3DTxt(s7b, "anggaran.", { x: 84, y: 586, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE }, 0);
EC.animSnap(s7bH2, 0.28, 0.20, 0, 0, 122);
EC.addGlow(s7bH2, 56, 52, 0.85);
EC.addLineBoil(s7bH2, 3.0, 22, 10);

// Braun calculator & coins drop in 3D right in front of the headline!
var s7bCalc = s7b.layers.add(pCalc);
EC.addRostrumDrop3D(s7bCalc, 0.08, 0.38, [540, 820, -420], [540, 1135, -130], 108, 88, -10, -1.5, true, -34);

var s7bFoot = make3DTxt(s7b, "FACT · EFFECTCRAFT 3D STOP-MOTION V3", { x: 86, y: 1625, size: 28, style: "SemiBold", tracking: 110, color: [0.74, 0.72, 0.68] }, 0);
EC.animSnap(s7bFoot, 0.85, 0.20, 0, 12, 100);

EC.addForegroundScrap(s7b, gScrapOrg, 90, 1790, 19, 22);
EC.add3DCamera(s7b, 1.62, [505, 950, -1485], [565, 975, -1370], 0.36);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 18.10s) — 5 Varied Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

var l7b = main.layers.add(s7b); l7b.startTime = 16.52; l7b.inPoint = 16.52; l7b.outPoint = 18.10;
var l7a = main.layers.add(s7a); l7a.startTime = 15.28; l7a.inPoint = 15.28; l7a.outPoint = 16.84;
var l6  = main.layers.add(s6);  l6.startTime  = 12.55; l6.inPoint  = 12.55; l6.outPoint  = 15.30;
var l5  = main.layers.add(s5);  l5.startTime  = 9.55;  l5.inPoint  = 9.55;  l5.outPoint  = 12.90;
var l4  = main.layers.add(s4);  l4.startTime  = 8.20;  l4.inPoint  = 8.20;  l4.outPoint  = 9.58;
var l3  = main.layers.add(s3);  l3.startTime  = 4.92;  l3.inPoint  = 4.92;  l3.outPoint  = 8.22;
var l2  = main.layers.add(s2);  l2.startTime  = 2.12;  l2.inPoint  = 2.12;  l2.outPoint  = 5.14;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 2.48;

// 1. 3D Page Curl (Scene 1 -> Scene 2)
EC.addPageCurl(l1, 2.12, 2.47, 128);
// 2. Analog Darkroom Film Burn (Scene 2 -> Scene 3)
EC.addFilmBurnOut(l2, 4.86, 5.14, 17);
// 3. Fast Radial Zoom Blur Punch (Scene 3 -> Scene 4 -> Scene 5)
EC.addRadialBlurOut(l3, 8.02, 8.21, 74);
EC.addRadialBlurOut(l4, 9.36, 9.57, 78);
// 4. Serrated Paper-Tear Reveal (Scene 5 opens) + Directional Whip (Scene 5 -> Scene 6)
EC.addPaperTearIn(l5, 9.55, 9.86);
EC.addWhipOut(l5, 12.42, 12.60, 0, 95);
l5.outPoint = 12.60;
// 5. Directional Whip (Scene 6 -> Scene 7A) + Bookend 3D Page Curl Finale (Scene 7A -> Scene 7B)
EC.addWhipOut(l6, 15.14, 15.29, 90, 90);
EC.addPageCurl(l7a, 16.52, 16.83, 132);

// Auto-contrasting FACT· Top Header Plates
EC.addHeaderSpan(main, gHeadDark,  0.00, 4.95);
EC.addHeaderSpan(main, gHeadLight, 4.95, 9.55);
EC.addHeaderSpan(main, gHeadDark,  9.55, 12.56);
EC.addHeaderSpan(main, gHeadLight, 12.56, 15.28);
EC.addHeaderSpan(main, gHeadDark,  15.28, 16.66);
EC.addHeaderSpan(main, gHeadLight, 16.66, 18.10);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.2, 0.24);

writeLn("SUCCESS: Built FACT_AI_008_v3 EffectCraft 3D Cinema Stop-Motion project.");
