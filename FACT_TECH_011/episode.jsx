/**
 * FACT_TECH_011 — 19 Ribu Kanal YouTube Dihapus Google
 * EffectCraft v5 3D Cinema Stop-Motion (Revisi Prop Baru)
 *
 * Props (6 verified studio cutouts in assets/props/):
 *   - clipboard-channel-list-sticker.png  (S1A, S7)
 *   - paper-shredder-sticker.png          (S1B, S4)
 *   - corkboard-network-sticker.png       (S2, S3, S6A)
 *   - komdigi-letter-sticker.png          (S5, S6B)
 *   - email-envelope-sticker.png          (S8A)
 *   - youtube-studio-phone-sticker.png    (S8B)
 *
 * Locked duration: 34.00s @ 30fps, 1080x1920, 11 scenes, 5 varied physical transitions.
 * Pure-CPU safe (Gaussian DOF only; no slow bokeh lens blur).
 */

var EC_A = EP_DIR + "/assets";
var DUR = 34.0;

// Tactile paper stocks & mixed master audio
var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

// 6 Verified Bespoke Studio Cutout Props
var pClipboard  = EC.imp(EC_A + "/props/clipboard-channel-list-sticker.png");
var pShredder   = EC.imp(EC_A + "/props/paper-shredder-sticker.png");
var pCorkboard  = EC.imp(EC_A + "/props/corkboard-network-sticker.png");
var pKomdigi    = EC.imp(EC_A + "/props/komdigi-letter-sticker.png");
var pEnvelope   = EC.imp(EC_A + "/props/email-envelope-sticker.png");
var pStudio     = EC.imp(EC_A + "/props/youtube-studio-phone-sticker.png");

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
// SCENE 1A (0.00 - 3.44s | active 0.00 - 3.16s): Hook — Clipboard + "19 RIBU KANAL DIHAPUS?"
// Whisper: Google 0.00, hapus 0.36, "19 ribu" ~0.82-2.12, YouTube 2.12, Indonesia 2.30
// =========================================================================
var s1a = app.project.items.addComp("S1A_Hook", EC.W, EC.H, 1, 3.50, EC.FPS);
s1a.motionBlur = true;
make3DBG(s1a, fPaperCream);

// Frame 0 (t=0.05s) MUST already show bold headline + prop cleanly!
var s1aKick = make3DTxt(s1a, "GOOGLE HAPUS", {
  x: 86, y: 244, size: 44, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1aKick, 0.00, 0.14, -20, 0, 100);

var s1aHero = make3DTxt(s1a, "19 RIBU", {
  x: 82, y: 434, size: 162, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -10);
EC.animSnap(s1aHero, 0.00, 0.18, 0, -10, 114);
EC.addLineBoil(s1aHero, 3.0, 22, 10);

var s1aSub = make3DTxt(s1a, "KANAL DIHAPUS?", {
  x: 86, y: 584, size: 90, style: "Bold", tracking: -45, color: EC.COLOR.INK, rot: -0.6
}, 0);
EC.animSnap(s1aSub, 0.00, 0.20, 0, 16, 100);
EC.addLineBoil(s1aSub, 2.4, 24, 10);

// Hand-drawn orange oval circles "19 RIBU" tightly without touching lines above/below
var s1aOval = s1a.layers.add(gOvalOrange);
EC.set3DPlane(s1aOval, 392, 376, -22);
s1aOval.property("Transform").property("Scale").setValue([114, 76, 100]);
EC.animRadialReveal(s1aOval, 0.90, 1.24, 245);
EC.addLineBoil(s1aOval, 3.6, 20, 10);

// "YouTube Indonesia" italic editorial accent snaps at 2.12 ("YouTube")
var s1aIndo = make3DTxt(s1a, "YouTube Indonesia", {
  x: 88, y: 678, size: 64, font: "URW Bookman", style: "Light Italic", tracking: -15, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1aIndo, 2.12, 0.18, -32, 0, 100);

// Hero cutout: wooden clipboard with channel list — visible from Frame 0, snaps onto desk at 0.28s
var s1aProp = s1a.layers.add(pClipboard);
EC.addRostrumDrop3D(s1aProp, 0.00, 0.28, [640, 1380, -320], [575, 1320, -115], 96, 76, 10, -2.5, false, -28);
addTapePin(s1a, 785, 935, -132, 82, 22, 0.30);

// Exact count badge "19.372" tucked in front at Z=-140, snaps at 0.90s (crisp on 1.45s hero cover!)
var s1aCard = addLabelPill(s1a, "CountCard", C_CARD_DARK, 286, 812, 408, 118, -135, 0.88, -60, 3.50);
s1aCard.property("Transform").property("Z Rotation").setValue(-2.2);
var s1aExact = make3DTxt(s1a, "19.372", {
  x: 286, y: 844, size: 90, style: "Bold", tracking: -40, color: EC.COLOR.CREAM, rot: -2.2, center: true
}, -142);
EC.animSnap(s1aExact, 0.90, 0.16, 0, 0, 126);
EC.addLineBoil(s1aExact, 2.6, 22, 10);

EC.addForegroundScrap(s1a, gScrapOrg, 985, 1765, -22, 18);
EC.addForegroundScrap(s1a, gScrapCream, 78, 1795, 16, 20);
EC.add3DCamera(s1a, 3.50, [505, 945, -1485], [575, 975, -1360]);

// =========================================================================
// SCENE 1B (3.12 - 5.90s | active 3.16 - 5.82s): "TIGA BULAN." + Jul/Agu/Sep + "Kok bisa?"
// Whisper: cuma 3.16, dalam 3.36, 3 3.60, bulan 3.86, Kok 4.66, bisa? 4.88-5.08
// Local time = main - 3.12
// =========================================================================
var s1b = app.project.items.addComp("S1B_TigaBulan", EC.W, EC.H, 1, 2.84, EC.FPS);
s1b.motionBlur = true;
make3DBG(s1b, fPaperDark);

var s1bLead = make3DTxt(s1b, "CUMA DALAM", {
  x: 86, y: 264, size: 48, style: "SemiBold", tracking: -10, color: C_MUTED_LIGHT
}, 10);
EC.animSnap(s1bLead, 0.04, 0.16, -34, 0, 100);

var s1bTitle = make3DTxt(s1b, "TIGA BULAN.", {
  x: 82, y: 416, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s1bTitle, 0.48, 0.18, 0, 0, 122);
EC.addGlow(s1bTitle, 58, 48, 0.72);
EC.addLineBoil(s1bTitle, 3.0, 22, 10);

// Monthly breakdown (Q3 2026: Jul 6.888 / Agu 10.134 / Sep 2.350)
var s1bJulL = make3DTxt(s1b, "JULI", { x: 88, y: 518, size: 34, style: "SemiBold", tracking: 30, color: C_MUTED_LIGHT }, 0);
var s1bJulN = make3DTxt(s1b, "6.888", { x: 86, y: 594, size: 70, style: "Bold", tracking: -35, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s1bJulL, 0.52, 0.14, 0, 18, 100);
EC.animSnap(s1bJulN, 0.56, 0.16, 0, 22, 108);

var s1bAguL = make3DTxt(s1b, "AGUSTUS", { x: 388, y: 518, size: 34, style: "SemiBold", tracking: 30, color: EC.COLOR.ORANGE }, 0);
var s1bAguN = make3DTxt(s1b, "10.134", { x: 384, y: 594, size: 70, style: "Bold", tracking: -35, color: EC.COLOR.ORANGE }, -10);
EC.animSnap(s1bAguL, 0.70, 0.14, 0, 18, 100);
EC.animSnap(s1bAguN, 0.74, 0.16, 0, 22, 114);
EC.addGlow(s1bAguN, 60, 36, 0.65);

var s1bSepL = make3DTxt(s1b, "SEPTEMBER", { x: 726, y: 518, size: 34, style: "SemiBold", tracking: 30, color: C_MUTED_LIGHT }, 0);
var s1bSepN = make3DTxt(s1b, "2.350", { x: 724, y: 594, size: 70, style: "Bold", tracking: -35, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s1bSepL, 0.88, 0.14, 0, 18, 100);
EC.animSnap(s1bSepN, 0.92, 0.16, 0, 22, 108);

// "Kok bisa?" punch beat at 4.66 / 4.88 (local 1.54 / 1.76)
var s1bKok = make3DTxt(s1b, "Kok bisa?", {
  x: 540, y: 760, size: 112, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER, center: true, rot: -1.4
}, -20);
EC.animSnap(s1bKok, 1.54, 0.18, 0, 24, 118);
EC.addGlow(s1bKok, 54, 42, 0.70);
EC.addLineBoil(s1bKok, 2.8, 22, 10);

var s1bUL = s1b.layers.add(gUnderline);
EC.set3DPlane(s1bUL, 540, 818, -25, 86);
EC.animLinearReveal(s1bUL, 1.76, 2.08, 270);
EC.addLineBoil(s1bUL, 3.2, 18, 10);

// Paper shredder drops in 3D with desk shake at landing (local 0.34)
var s1bProp = s1b.layers.add(pShredder);
EC.addRostrumDrop3D(s1bProp, 0.06, 0.34, [540, 1520, -360], [540, 1320, -115], 94, 72, -14, -2.0, true, -30);

EC.addForegroundScrap(s1b, gScrapOrg, 990, 1790, 24, 20);
EC.add3DCamera(s1b, 2.84, [570, 955, -1485], [505, 970, -1360], 0.34);

// =========================================================================
// SCENE 2 (5.68 - 8.48s | active 5.82 - 8.46s): "BERGERAK BARENG" + Corkboard
// Whisper: Soalnya 5.82, Google 6.12, bilang 6.32, ribuan 6.66, kanal 7.04, bergerak 7.50, bareng 7.84
// Local time = main - 5.68
// =========================================================================
var s2 = app.project.items.addComp("S2_BergerakBareng", EC.W, EC.H, 1, 2.86, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperCream);

var s2Lead = make3DTxt(s2, "GOOGLE BILANG:", {
  x: 86, y: 268, size: 46, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s2Lead, 0.14, 0.16, -34, 0, 100);

var s2Ribuan = make3DTxt(s2, "RIBUAN KANAL", {
  x: 84, y: 400, size: 108, style: "Bold", tracking: -50, color: EC.COLOR.INK
}, 0);
EC.animSnap(s2Ribuan, 0.98, 0.18, -36, 0, 100);

var s2HL = s2.layers.add(gHighlight);
EC.set3DPlane(s2HL, 420, 526, 6, 128);
EC.animLinearReveal(s2HL, 1.82, 2.14, 270);
EC.addLineBoil(s2HL, 2.8, 20, 10);

var s2Bergerak = make3DTxt(s2, "BERGERAK", {
  x: 82, y: 572, size: 146, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -15);
EC.animSnap(s2Bergerak, 1.82, 0.18, 0, 0, 122);
EC.addLineBoil(s2Bergerak, 3.0, 22, 10);

var s2Bareng = make3DTxt(s2, "BARENG.", {
  x: 84, y: 734, size: 146, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -0.8
}, -10);
EC.animSnap(s2Bareng, 2.16, 0.18, 0, 28, 108);
EC.addLineBoil(s2Bareng, 2.8, 22, 10);

// Corkboard network prop with brass pins & red yarn
var s2Prop = s2.layers.add(pCorkboard);
EC.addRostrumDrop3D(s2Prop, 0.14, 0.46, [1040, 1420, -340], [540, 1300, -115], 102, 84, 16, -2.5, false, -26);
addTapePin(s2, 210, 955, -132, 76, -14, 0.48);
addTapePin(s2, 870, 940, -132, 76, 15, 0.54);

EC.addForegroundScrap(s2, gScrapCream, 88, 1790, -18, 20);
EC.add3DCamera(s2, 2.86, [500, 950, -1490], [575, 970, -1365]);

// =========================================================================
// SCENE 3 (8.46 - 12.12s | active 8.46 - 11.82s): "MUJI PEMERINTAH" / "NYERANG PENGKRITIK"
// Whisper: isinya 8.46, muji 8.70, pemerintah 9.04, terus 9.74, nyerang 9.84, mengkritik 10.40, pemerintah 10.82
// Local time = main - 8.46
// =========================================================================
var s3 = app.project.items.addComp("S3_MujiNyerang", EC.W, EC.H, 1, 3.70, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperDark);

var s3Lead = make3DTxt(s3, "Isinya:", {
  x: 86, y: 266, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 10);
EC.animSnap(s3Lead, 0.00, 0.14, -26, 0, 100);

var s3Muji = make3DTxt(s3, "MUJI", {
  x: 84, y: 398, size: 124, style: "Bold", tracking: -55, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s3Muji, 0.24, 0.16, 0, 22, 108);

var s3Pem1 = make3DTxt(s3, "PEMERINTAH", {
  x: 86, y: 508, size: 96, style: "Bold", tracking: -45, color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s3Pem1, 0.58, 0.18, -36, 0, 100);

// Compare arrows separator between "MUJI PEMERINTAH" and "NYERANG PENGKRITIK"
var s3Arr = s3.layers.add(gArrows);
EC.set3DPlane(s3Arr, 540, 594, -20, 74);
EC.animLinearReveal(s3Arr, 1.28, 1.56, 270);
EC.addGlow(s3Arr, 52, 26, 0.72);

var s3Nyerang = make3DTxt(s3, "NYERANG", {
  x: 84, y: 764, size: 124, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s3Nyerang, 1.38, 0.18, 0, 0, 122);
EC.addGlow(s3Nyerang, 58, 46, 0.74);
EC.addLineBoil(s3Nyerang, 3.0, 22, 10);

var s3Kritik = make3DTxt(s3, "PENGKRITIK.", {
  x: 86, y: 878, size: 96, style: "Bold", tracking: -45, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s3Kritik, 1.94, 0.18, -36, 0, 100);

// Corkboard macro framing (tilted +2.8 deg, closer inspection)
var s3Prop = s3.layers.add(pCorkboard);
EC.addRostrumDrop3D(s3Prop, 0.00, 0.30, [480, 1470, -320], [545, 1365, -120], 98, 82, -10, 2.8, true, -24);

EC.addForegroundScrap(s3, gScrapOrg, 985, 1785, -20, 22);
EC.add3DCamera(s3, 3.70, [575, 950, -1485], [500, 975, -1355]);

// =========================================================================
// SCENE 4 (11.82 - 15.58s): Paper Shredder Drop + "BUKAN PENDAPATNYA" / "GERAKANNYA YANG TERKOORDINASI"
// Whisper: Yang 11.82, ditindak 12.06, bukan 12.50, pendapatnya 12.70, tapi 13.58, gerakannya 13.76, terkoordinasi 14.46
// Local time = main - 11.82
// =========================================================================
var s4 = app.project.items.addComp("S4_Ditindak", EC.W, EC.H, 1, 3.80, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperCream);

var s4Lead = make3DTxt(s4, "YANG DITINDAK:", {
  x: 86, y: 252, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4Lead, 0.24, 0.16, -28, 0, 100);

var s4Bukan = make3DTxt(s4, "BUKAN PENDAPATNYA", {
  x: 86, y: 356, size: 72, style: "Bold", tracking: -40, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4Bukan, 0.68, 0.16, 0, 20, 100);

// Hand-drawn orange strike slash through "BUKAN PENDAPATNYA" on "pendapatnya" (local 0.88)
var s4Strike = s4.layers.add(gUnderline);
EC.set3DPlane(s4Strike, 505, 330, -18);
s4Strike.property("Transform").property("Scale").setValue([134, 110, 100]);
s4Strike.property("Transform").property("Z Rotation").setValue(-1.8);
EC.animLinearReveal(s4Strike, 0.88, 1.22, 270);
EC.addLineBoil(s4Strike, 3.4, 18, 10);

var s4Tapi = make3DTxt(s4, "tapi", {
  x: 88, y: 454, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4Tapi, 1.76, 0.14, -22, 0, 100);

var s4Gerak = make3DTxt(s4, "GERAKANNYA", {
  x: 84, y: 588, size: 114, style: "Bold", tracking: -50, color: EC.COLOR.INK, rot: -1.0
}, -10);
EC.animSnap(s4Gerak, 1.94, 0.18, 0, 24, 110);
EC.addLineBoil(s4Gerak, 2.8, 22, 10);

var s4Koord = make3DTxt(s4, "TERKOORDINASI.", {
  x: 84, y: 724, size: 102, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.0
}, -18);
EC.animSnap(s4Koord, 2.64, 0.18, 0, 0, 124);
EC.addLineBoil(s4Koord, 3.2, 20, 10);

// Paper shredder drops heavily on "ditindak" (local 0.24..0.52) with camera shake on "terkoordinasi" (local 2.64)!
var s4Prop = s4.layers.add(pShredder);
EC.addRostrumDrop3D(s4Prop, 0.24, 0.52, [580, 1020, -420], [545, 1340, -115], 100, 74, 14, 1.8, false, -34);

EC.addForegroundScrap(s4, gScrapCream, 90, 1790, 18, 20);
EC.addForegroundScrap(s4, gScrapOrg, 985, 1760, -24, 18);
EC.add3DCamera(s4, 3.80, [505, 945, -1490], [580, 975, -1355], 2.64);

// =========================================================================
// SCENE 5 (15.52 - 18.50s | active 15.58 - 18.22s): "KOMDIGI MANGGIL GOOGLE" / "19 NOVEMBER"
// Whisper: Tapi 15.58, Komdigi 15.94, manggil 16.18, Google 16.52, 19 17.06, November 17.32
// Local time = main - 15.52
// =========================================================================
var s5 = app.project.items.addComp("S5_Komdigi", EC.W, EC.H, 1, 3.04, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperDark);

var s5Tapi = make3DTxt(s5, "Tapi,", {
  x: 88, y: 262, size: 54, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 10);
EC.animSnap(s5Tapi, 0.06, 0.14, -24, 0, 100);

var s5Kom = make3DTxt(s5, "KOMDIGI", {
  x: 82, y: 404, size: 138, style: "Bold", tracking: -55, color: EC.COLOR.CREAM, rot: -1.0
}, 0);
EC.animSnap(s5Kom, 0.42, 0.16, 0, 20, 110);
EC.addLineBoil(s5Kom, 2.6, 24, 10);

var s5Mang = make3DTxt(s5, "MANGGIL GOOGLE", {
  x: 84, y: 522, size: 92, style: "Bold", tracking: -45, color: EC.COLOR.ORANGE
}, -10);
EC.animSnap(s5Mang, 0.66, 0.18, -36, 0, 100);
EC.addGlow(s5Mang, 58, 42, 0.72);

// Official date stamp "19 NOVEMBER" on "19" (local 1.54) + underline on "November" (local 1.80)
var s5Date = make3DTxt(s5, "19 NOVEMBER", {
  x: 84, y: 702, size: 108, style: "Bold", tracking: -45, color: EC.COLOR.CREAM, rot: -1.2
}, -15);
EC.animSnap(s5Date, 1.54, 0.18, 0, 0, 122);
EC.addLineBoil(s5Date, 2.8, 22, 10);

var s5UL = s5.layers.add(gUnderline);
EC.set3DPlane(s5UL, 445, 760, -22, 114);
EC.animLinearReveal(s5UL, 1.80, 2.12, 270);
EC.addLineBoil(s5UL, 3.2, 18, 10);

// Komdigi official letter + wax seal
var s5Prop = s5.layers.add(pKomdigi);
EC.addRostrumDrop3D(s5Prop, 0.06, 0.38, [1020, 1460, -350], [560, 1320, -115], 96, 76, 18, -3.5, true, -28);

EC.addForegroundScrap(s5, gScrapOrg, 86, 1790, 20, 22);
EC.add3DCamera(s5, 3.04, [575, 955, -1485], [500, 970, -1360], 0.38);

// =========================================================================
// SCENE 6A (18.18 - 21.28s | active 18.22 - 21.26s): "GIMANA CARA DETEKSINYA?"
// Whisper: minta 18.22, dibuka 18.54, metode 18.84, Gimana 19.76, cara 20.06, deteksinya 20.32
// Local time = main - 18.18
// =========================================================================
var s6a = app.project.items.addComp("S6A_Metode", EC.W, EC.H, 1, 3.16, EC.FPS);
s6a.motionBlur = true;
make3DBG(s6a, fPaperCream);

var s6aLead = make3DTxt(s6a, "MINTA DIBUKA METODENYA:", {
  x: 86, y: 262, size: 42, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s6aLead, 0.04, 0.16, -28, 0, 100);

// Editorial tag pill (no stray digits)
addLabelPill(s6a, "TagMetode", C_CARD_DARK, 294, 358, 420, 72, -8, 0.66, -50, 3.16);
var s6aTag = make3DTxt(s6a, "TANYA KOMDIGI", {
  x: 294, y: 373, size: 38, style: "Bold", tracking: 20, color: EC.COLOR.CREAM, center: true
}, -14);
EC.animSnap(s6aTag, 0.66, 0.16, -50, 0, 100);

var s6aGimana = make3DTxt(s6a, "GIMANA CARA", {
  x: 84, y: 556, size: 112, style: "Bold", tracking: -50, color: EC.COLOR.INK
}, 0);
EC.animSnap(s6aGimana, 1.58, 0.18, 0, 24, 108);

var s6aDeteksi = make3DTxt(s6a, "DETEKSINYA?", {
  x: 112, y: 716, size: 102, style: "Bold", tracking: -48, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s6aDeteksi, 2.14, 0.18, 0, 0, 122);
EC.addLineBoil(s6aDeteksi, 3.0, 22, 10);

var s6aOval = s6a.layers.add(gOvalBlack);
EC.set3DPlane(s6aOval, 466, 682, -22);
s6aOval.property("Transform").property("Scale").setValue([156, 84, 100]);
EC.animRadialReveal(s6aOval, 2.22, 2.54, 240);
EC.addLineBoil(s6aOval, 3.4, 20, 10);

// Corkboard network (pinned cards + red string)
var s6aProp = s6a.layers.add(pCorkboard);
EC.addRostrumDrop3D(s6aProp, 0.08, 0.40, [-140, 1400, -340], [540, 1340, -115], 100, 84, -18, -2.0, false, -26);
addTapePin(s6a, 540, 968, -132, 82, 3, 0.44);

EC.addForegroundScrap(s6a, gScrapCream, 985, 1780, 20, 20);
EC.add3DCamera(s6a, 3.16, [500, 950, -1485], [575, 970, -1365]);

// =========================================================================
// SCENE 6B (21.26 - 24.64s | active 21.26 - 24.52s): "SEBERAPA AKURAT?" / "MESIN ATAU MANUSIA"
// Whisper: Seberapa 21.26, akurat 21.56, Mesin 22.50, atau 22.78, manusia 23.02, mutusin 23.52
// Local time = main - 21.26
// =========================================================================
var s6b = app.project.items.addComp("S6B_Akurasi", EC.W, EC.H, 1, 3.44, EC.FPS);
s6b.motionBlur = true;
make3DBG(s6b, fPaperDark);

addLabelPill(s6b, "TagAkurasi", EC.COLOR.ORANGE, 266, 266, 364, 68, 0, 0.00, -40, 3.44);
var s6bTag = make3DTxt(s6b, "CEK AKURASI", {
  x: 266, y: 280, size: 38, style: "Bold", tracking: 20, color: EC.COLOR.INK, center: true
}, -6);
EC.animSnap(s6bTag, 0.00, 0.14, -40, 0, 100);

var s6bSeb = make3DTxt(s6b, "SEBERAPA", {
  x: 84, y: 422, size: 108, style: "Bold", tracking: -50, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s6bSeb, 0.00, 0.16, 0, 22, 106);

var s6bAku = make3DTxt(s6b, "AKURAT?", {
  x: 82, y: 566, size: 134, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s6bAku, 0.30, 0.18, 0, 0, 122);
EC.addGlow(s6bAku, 58, 46, 0.72);
EC.addLineBoil(s6bAku, 3.0, 22, 10);

var s6bMesin = make3DTxt(s6b, "MESIN", {
  x: 86, y: 718, size: 92, style: "Bold", tracking: -40, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s6bMesin, 1.24, 0.16, -32, 0, 100);

var s6bAtau = make3DTxt(s6b, "atau", {
  x: 398, y: 718, size: 64, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s6bAtau, 1.52, 0.14, 0, 18, 100);

var s6bManusia = make3DTxt(s6b, "MANUSIA", {
  x: 84, y: 836, size: 96, style: "Bold", tracking: -45, color: EC.COLOR.LAVENDER, rot: -0.8
}, -10);
EC.animSnap(s6bManusia, 1.76, 0.18, 0, 24, 112);
EC.addLineBoil(s6bManusia, 2.6, 22, 10);

var s6bMutus = make3DTxt(s6b, "yang mutusin?", {
  x: 88, y: 916, size: 50, font: "URW Bookman", style: "Light Italic", color: C_MUTED_LIGHT
}, 0);
EC.animSnap(s6bMutus, 2.26, 0.16, -24, 0, 100);

// Komdigi official letter at opposite tilt (+4.5 deg) framing the written clarification request
var s6bProp = s6b.layers.add(pKomdigi);
EC.addRostrumDrop3D(s6bProp, 0.08, 0.40, [480, 1560, -350], [560, 1410, -115], 94, 74, -14, 4.5, true, -28);

EC.addForegroundScrap(s6b, gScrapOrg, 985, 1795, -22, 22);
EC.add3DCamera(s6b, 3.44, [575, 950, -1485], [500, 975, -1360]);

// =========================================================================
// SCENE 7 (24.46 - 28.20s | active 24.52 - 28.18s): "NGGAK NYEBUT OPERATORNYA" / "BELUM JAWAB"
// Whisper: Google 24.52, sendiri 24.66, nggak nyebut 24.96, siapa 25.40, operatornya 25.72, belum 26.68, sampai 27.18
// Local time = main - 24.46
// =========================================================================
var s7 = app.project.items.addComp("S7_GoogleSendiri", EC.W, EC.H, 1, 3.78, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7Lead = make3DTxt(s7, "GOOGLE SENDIRI:", {
  x: 86, y: 258, size: 46, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s7Lead, 0.06, 0.16, -28, 0, 100);

var s7Nggak = make3DTxt(s7, "NGGAK NYEBUT", {
  x: 84, y: 396, size: 104, style: "Bold", tracking: -50, color: EC.COLOR.INK
}, 0);
EC.animSnap(s7Nggak, 0.50, 0.18, 0, 22, 106);

var s7Oper = make3DTxt(s7, "OPERATORNYA.", {
  x: 84, y: 526, size: 108, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s7Oper, 1.26, 0.18, 0, 0, 120);
EC.addLineBoil(s7Oper, 3.0, 22, 10);

// Dark ink dossier callout box for "BELUM JAWAB sampai sekarang."
var s7Card = addLabelPill(s7, "BelumCard", C_CARD_DARK, 474, 742, 780, 192, -10, 2.22, -70, 3.78);
s7Card.property("Transform").property("Z Rotation").setValue(-1.2);

var s7Belum = make3DTxt(s7, "BELUM JAWAB", {
  x: 114, y: 742, size: 88, style: "Bold", tracking: -40, color: EC.COLOR.CREAM, rot: -1.2
}, -18);
EC.animSnap(s7Belum, 2.22, 0.18, -40, 0, 108);

var s7Sampai = make3DTxt(s7, "sampai sekarang.", {
  x: 116, y: 808, size: 44, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER, rot: -1.2
}, -18);
EC.animSnap(s7Sampai, 2.72, 0.16, 0, 18, 100);

// Clipboard channel list prop at +3.2 deg
var s7Prop = s7.layers.add(pClipboard);
EC.addRostrumDrop3D(s7Prop, 0.06, 0.38, [1040, 1440, -350], [560, 1345, -115], 96, 74, 18, 3.2, false, -28);
addTapePin(s7, 290, 960, -132, 80, -16, 0.42);

EC.addForegroundScrap(s7, gScrapCream, 88, 1790, -18, 20);
EC.add3DCamera(s7, 3.78, [500, 950, -1485], [580, 975, -1355]);

// =========================================================================
// SCENE 8A (28.18 - 31.72s | active 28.18 - 31.42s): "CEK EMAIL DARI YOUTUBE."
// Whisper: Jadi 28.18, kalau 28.82, kanal 28.92, tiba-tiba 29.24, hilang 29.64, cek 30.30, email 30.42, dari 30.64, YouTube 30.84
// Local time = main - 28.18
// =========================================================================
var s8a = app.project.items.addComp("S8A_CekEmail", EC.W, EC.H, 1, 3.60, EC.FPS);
s8a.motionBlur = true;
make3DBG(s8a, fPaperDark);

var s8aTag = make3DTxt(s8a, "LANGKAH PERTAMA", {
  x: 86, y: 252, size: 38, style: "SemiBold", tracking: 35, color: EC.COLOR.ORANGE
}, 10);
EC.animSnap(s8aTag, 0.00, 0.14, -24, 0, 100);

var s8aKalau = make3DTxt(s8a, "KALAU KANAL", {
  x: 84, y: 372, size: 94, style: "Bold", tracking: -45, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s8aKalau, 0.64, 0.16, 0, 22, 106);

var s8aHilang = make3DTxt(s8a, "tiba-tiba hilang?", {
  x: 86, y: 464, size: 64, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s8aHilang, 1.06, 0.16, -24, 0, 100);

var s8aCek = make3DTxt(s8a, "CEK EMAIL", {
  x: 82, y: 656, size: 136, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s8aCek, 2.12, 0.18, 0, 0, 124);
EC.addGlow(s8aCek, 58, 48, 0.74);
EC.addLineBoil(s8aCek, 3.0, 22, 10);

var s8aUL = s8a.layers.add(gUnderline);
EC.set3DPlane(s8aUL, 405, 706, -20, 100);
EC.animLinearReveal(s8aUL, 2.24, 2.56, 270);
EC.addLineBoil(s8aUL, 3.2, 18, 10);

var s8aDari = make3DTxt(s8a, "DARI YOUTUBE.", {
  x: 86, y: 804, size: 92, style: "Bold", tracking: -45, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s8aDari, 2.46, 0.18, -32, 0, 100);

// Open envelope + red wax seal drops immediately so scene is alive on "Jadi"
var s8aProp = s8a.layers.add(pEnvelope);
EC.addRostrumDrop3D(s8aProp, 0.06, 0.38, [-140, 1440, -350], [540, 1320, -115], 104, 86, -18, -3.2, true, -28);

EC.addForegroundScrap(s8a, gScrapOrg, 985, 1785, 22, 22);
EC.add3DCamera(s8a, 3.60, [575, 955, -1485], [500, 970, -1360], 2.14);

// =========================================================================
// SCENE 8B (31.38 - 34.00s | active 31.42 - 34.00s): "BANDING LEWAT YOUTUBE STUDIO."
// Whisper: Terus 31.42, ajukan 31.64, banding 31.98, lewat 32.40, YouTube 32.60, Studio 32.76-33.10
// Local time = main - 31.38
// =========================================================================
var s8b = app.project.items.addComp("S8B_Banding", EC.W, EC.H, 1, 2.66, EC.FPS);
s8b.motionBlur = true;
make3DBG(s8b, fPaperCream);

var s8bTag = make3DTxt(s8b, "LANGKAH KEDUA", {
  x: 86, y: 252, size: 38, style: "SemiBold", tracking: 35, color: EC.COLOR.ORANGE
}, 0);
EC.animSnap(s8bTag, 0.04, 0.14, -24, 0, 100);

var s8bAjukan = make3DTxt(s8b, "AJUKAN", {
  x: 84, y: 386, size: 106, style: "Bold", tracking: -50, color: EC.COLOR.INK
}, 0);
EC.animSnap(s8bAjukan, 0.26, 0.16, 0, 20, 106);

var s8bHL = s8b.layers.add(gHighlight);
EC.set3DPlane(s8bHL, 385, 498, 6, 114);
EC.animLinearReveal(s8bHL, 0.62, 0.96, 270);
EC.addLineBoil(s8bHL, 2.8, 20, 10);

var s8bBand = make3DTxt(s8b, "BANDING", {
  x: 82, y: 542, size: 142, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.0
}, -15);
EC.animSnap(s8bBand, 0.60, 0.18, 0, 0, 122);
EC.addLineBoil(s8bBand, 3.0, 22, 10);

var s8bLewat = make3DTxt(s8b, "LEWAT YOUTUBE", {
  x: 86, y: 668, size: 84, style: "Bold", tracking: -45, color: EC.COLOR.INK
}, 0);
EC.animSnap(s8bLewat, 1.02, 0.16, -28, 0, 100);

var s8bStudio = make3DTxt(s8b, "Studio.", {
  x: 86, y: 792, size: 104, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s8bStudio, 1.38, 0.18, 0, 22, 108);
EC.addLineBoil(s8bStudio, 2.4, 24, 10);

// YouTube Studio smartphone cutout with red alert banner
var s8bProp = s8b.layers.add(pStudio);
EC.addRostrumDrop3D(s8bProp, 0.08, 0.40, [560, 1580, -380], [560, 1320, -120], 98, 76, 12, -2.2, false, -30);

var s8bFoot = make3DTxt(s8b, "FACT · TECH", {
  x: 86, y: 1796, size: 28, style: "SemiBold", tracking: 110, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s8bFoot, 1.68, 0.18, 0, 12, 100);

EC.addForegroundScrap(s8b, gScrapOrg, 985, 1785, -20, 20);
EC.addForegroundScrap(s8b, gScrapCream, 85, 1810, 16, 20);
EC.add3DCamera(s8b, 2.66, [505, 950, -1485], [565, 970, -1370], 0.40);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 34.00s) — 11 Scenes, 5 Varied Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Stacking order (bottom -> top) carefully arranged for outgoing & incoming physical transitions:
var l8b = main.layers.add(s8b); l8b.startTime = 31.38; l8b.inPoint = 31.38; l8b.outPoint = 34.00;
var l8a = main.layers.add(s8a); l8a.startTime = 28.18; l8a.inPoint = 28.18; l8a.outPoint = 31.72;
var l7  = main.layers.add(s7);  l7.startTime  = 24.46; l7.inPoint  = 24.46; l7.outPoint  = 28.20;
var l6b = main.layers.add(s6b); l6b.startTime = 21.26; l6b.inPoint = 21.26; l6b.outPoint = 24.64;
var l6a = main.layers.add(s6a); l6a.startTime = 18.18; l6a.inPoint = 18.18; l6a.outPoint = 21.28;
var l5  = main.layers.add(s5);  l5.startTime  = 15.52; l5.inPoint  = 15.52; l5.outPoint  = 18.50;
// S3 added BEFORE S4 so S4 tears open directly OVER S3 via Paper Tear In!
var l3  = main.layers.add(s3);  l3.startTime  = 8.46;  l3.inPoint  = 8.46;  l3.outPoint  = 12.12;
var l4  = main.layers.add(s4);  l4.startTime  = 11.82; l4.inPoint  = 11.82; l4.outPoint  = 15.58;
var l2  = main.layers.add(s2);  l2.startTime  = 5.68;  l2.inPoint  = 5.68;  l2.outPoint  = 8.48;
var l1b = main.layers.add(s1b); l1b.startTime = 3.12;  l1b.inPoint = 3.12;  l1b.outPoint = 5.90;
var l1a = main.layers.add(s1a); l1a.startTime = 0.00;  l1a.inPoint = 0.00;  l1a.outPoint = 3.44;

// 10 Varied Physical Transitions (zero consecutive repeats):
// 1. S1A -> S1B: 3D Page Curl
EC.addPageCurl(l1a, 3.12, 3.44, 130);
// 2. S1B -> S2: Analog Darkroom Film Burn
EC.addFilmBurnOut(l1b, 5.66, 5.90, 29);
// 3. S2 -> S3: Fast Radial Zoom Blur
EC.addRadialBlurOut(l2, 8.30, 8.48, 72);
// 4. S3 -> S4: Serrated Paper Tear In (S4 tears open directly over S3!)
EC.addPaperTearIn(l4, 11.82, 12.10);
// 5. S4 -> S5: Directional Whip Out (horizontal 90 deg)
EC.addWhipOut(l4, 15.40, 15.58, 90, 95);
// 6. S5 -> S6A: 3D Page Curl
EC.addPageCurl(l5, 18.18, 18.50, 134);
// 7. S6A -> S6B: Directional Whip Out (vertical 0 deg)
EC.addWhipOut(l6a, 21.10, 21.28, 0, 92);
// 8. S6B -> S7: Analog Darkroom Film Burn
EC.addFilmBurnOut(l6b, 24.42, 24.64, 73);
// 9. S7 -> S8A: Fast Radial Zoom Blur
EC.addRadialBlurOut(l7, 28.00, 28.18, 76);
// 10. S8A -> S8B: Bookend 3D Page Curl Finale
EC.addPageCurl(l8a, 31.38, 31.72, 130);

// Auto-contrasting FACT· Top Header Plates
EC.addHeaderSpan(main, gHeadDark,  0.00,  3.28);
EC.addHeaderSpan(main, gHeadLight, 3.28,  5.78);
EC.addHeaderSpan(main, gHeadDark,  5.78,  8.46);
EC.addHeaderSpan(main, gHeadLight, 8.46,  11.96);
EC.addHeaderSpan(main, gHeadDark,  11.96, 15.55);
EC.addHeaderSpan(main, gHeadLight, 15.55, 18.34);
EC.addHeaderSpan(main, gHeadDark,  18.34, 21.26);
EC.addHeaderSpan(main, gHeadLight, 21.26, 24.53);
EC.addHeaderSpan(main, gHeadDark,  24.53, 28.18);
EC.addHeaderSpan(main, gHeadLight, 28.18, 31.55);
EC.addHeaderSpan(main, gHeadDark,  31.55, 34.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.0, 0.22);

writeLn("SUCCESS: Built FACT_TECH_011 (v2 revised props) EffectCraft 3D Cinema Stop-Motion project.");
