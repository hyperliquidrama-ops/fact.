/**
 * FACT_AI_010 — Jurnal palsu ChatGPT (AI, hook A)
 * v5 EffectCraft 3D Cinema Stop-Motion. DUR 38.0s (VO 37.64s, untrimmed).
 * Word timings locked to Whisper timestamps (vo_words_010.json + waveform check).
 * Pure CPU-safe: Gaussian foreground DOF only (no slow bokeh blur).
 *
 * 12 Scenes (all required anchors exact):
 *  S1  0.00 -  3.46  Hook: "JURNALNYA NGGAK ADA?" (Cream)
 *  S2  3.46 -  6.18  No results found on Scholar (Dark)
 *  S3A 6.18 -  9.42  "NEBAK KATA paling masuk akal," (Cream)
 *  S3B 9.42 - 11.48  "BUKAN BUKA PERPUSTAKAAN." (Dark)
 *  S4 11.48 - 16.06  "kelihatan MEYAKINKAN, padahal KARANGAN." (Cream)
 *  S5A 16.06 - 18.58 "OpenAI sendiri bilang, ChatGPT bisa bikin..." (Dark)
 *  S5B 18.58 - 21.48 "SUMBER YANG NGGAK ADA." + Stamp slam (PureBlack)
 *  S6 21.48 - 26.20  "Penelitian 2023 · 636 REFERENSI." (Cream)
 *  S7A 26.20 - 29.50 "55% GPT-3.5 PALSU." (Dark)
 *  S7B 29.50 - 32.34 "55% GPT-3.5 vs 18% GPT-4" (Cream)
 *  S8A 32.34 - 35.70 "CEK DULU DI GOOGLE SCHOLAR." (Dark)
 *  S8B 35.70 - 38.00 "Kalau nggak ketemu, JANGAN DIPAKAI." (Cream)
 */

var EC_A = EP_DIR + "/assets";
var DUR = 38.0;

var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

var pPhone      = EC.imp(EC_A + "/props/chatgpt-journal-sticker.png");
var pScholar    = EC.imp(EC_A + "/props/scholar-empty-sticker.png");
var pMag        = EC.imp(EC_A + "/props/magnifier-journal-sticker.png");
var pCitations  = EC.imp(EC_A + "/props/fake-citation-stack-sticker.png");
var pStamp      = EC.imp(EC_A + "/props/stamp-not-found-sticker.png");
var pBook       = EC.imp(EC_A + "/props/library-book-sticker.png");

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

function fadeOut(layer, t0, t1) {
  var o = layer.property("Transform").property("Opacity");
  o.setValueAtTime(t0, 100);
  o.setValueAtTime(t1, 0);
}

// =========================================================================
// SCENE 1 (0.00 - 3.46s): 3D Multi-Plane Hook — "JURNALNYA NGGAK ADA?"
// Words: "ChatGPT" 0.00 / "ngasih" 0.88 / "judul" 1.16 / "jurnal" 1.42 /
//        "sama" 1.90 / "nama" 2.10 / "penulisnya." 2.30-3.14
// Frame 0 (t=0.05) + Cover (t=1.45): headline + oval + phone prop visible!
// =========================================================================
var s1 = app.project.items.addComp("S1_Hook", EC.W, EC.H, 1, 3.78, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

var s1Kick = make3DTxt(s1, "ChatGPT ngasih jurnal...", {
  x: 88, y: 268, size: 52, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1Kick, 0.0, 0.16, -36, 0, 100);

var s1H1 = make3DTxt(s1, "JURNALNYA", {
  x: 86, y: 424, size: 136, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -1.2
}, 0);
EC.animSnap(s1H1, 0.0, 0.20, 0, -12, 114);
EC.addLineBoil(s1H1, 2.8, 22, 10);

var s1H2 = make3DTxt(s1, "NGGAK ADA?", {
  x: 86, y: 576, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -10);
EC.animSnap(s1H2, 0.0, 0.22, 0, 8, 116);
EC.addLineBoil(s1H2, 3.0, 22, 10);

var s1Oval = s1.layers.add(gOvalOrange);
EC.set3DPlane(s1Oval, 472, 528, -20);
s1Oval.property("Transform").property("Scale").setValue([144, 72, 100]);
EC.animRadialReveal(s1Oval, 0.32, 0.70, 245);
EC.addLineBoil(s1Oval, 3.8, 20, 10);

var s1Sub1 = make3DTxt(s1, "judul jurnal", {
  x: 88, y: 716, size: 76, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s1Sub1, 1.16, 0.18, 0, 32, 100);
EC.addLineBoil(s1Sub1, 2.4, 24, 10);

var s1Sub2 = make3DTxt(s1, "+ nama penulisnya.", {
  x: 88, y: 822, size: 76, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s1Sub2, 2.10, 0.18, 0, 32, 100);
EC.addLineBoil(s1Sub2, 2.4, 24, 10);

// Hero phone cutout drops in 3D — visible from Frame 0!
var s1Phone = s1.layers.add(pPhone);
EC.addRostrumDrop3D(s1Phone, 0.0, 0.30, [740, 1200, -340], [655, 1365, -115], 102, 76, 14, -3.5, false, -30);

var s1Tape = s1.layers.add(gTape);
EC.set3DPlane(s1Tape, 785, 985, -130, 92);
s1Tape.property("Transform").property("Z Rotation").setValue(18);
EC.animSnap(s1Tape, 0.26, 0.14, 24, -24, 125);

EC.addForegroundScrap(s1, gScrapOrg, 985, 1745, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 75, 1785, 18, 22);
EC.add3DCamera(s1, 3.78, [500, 940, -1480], [575, 975, -1355]);

// =========================================================================
// SCENE 2 (3.46 - 6.18s): 3D Darkroom — "Pas lu cari, jurnalnya nggak ada?"
// Words: "Pas" 3.46 (0.00) / "lu cari," 3.58 (0.12) / "jurnalnya" 4.56 (1.10) /
//        "nggak" 4.94 (1.48) / "ada." 5.14 (1.68)
// =========================================================================
var s2 = app.project.items.addComp("S2_NoResults", EC.W, EC.H, 1, 3.02, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Kick = make3DTxt(s2, "Pas lu cari...", {
  x: 88, y: 274, size: 58, style: "SemiBold", tracking: -20, color: [0.88, 0.85, 0.80]
}, 20);
EC.animSnap(s2Kick, 0.0, 0.16, -36, 0, 100);

var s2H1 = make3DTxt(s2, "NO RESULTS", {
  x: 88, y: 440, size: 126, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -1.2
}, 0);
EC.animSnap(s2H1, 1.10, 0.18, 0, 24, 100);
EC.addLineBoil(s2H1, 2.8, 22, 10);

var s2H2 = make3DTxt(s2, "FOUND.", {
  x: 88, y: 610, size: 164, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s2H2, 1.48, 0.20, 0, 0, 126);
EC.addGlow(s2H2, 56, 48, 0.72);
EC.addLineBoil(s2H2, 3.0, 22, 10);

var s2UL = s2.layers.add(gUnderline);
EC.set3DPlane(s2UL, 385, 672, -28, 86);
EC.animLinearReveal(s2UL, 1.56, 1.90, 270);
EC.addLineBoil(s2UL, 3.6, 18, 10);

var s2Sub = make3DTxt(s2, "jurnalnya nggak ada.", {
  x: 88, y: 785, size: 76, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s2Sub, 1.48, 0.20, 0, 26, 100);

var s2Laptop = s2.layers.add(pScholar);
EC.addRostrumDrop3D(s2Laptop, 0.06, 0.40, [540, 1680, -380], [540, 1345, -115], 96, 74, 10, -2.2, true, -28);

EC.addForegroundScrap(s2, gScrapCream, 95, 1795, -16, 20);
EC.add3DCamera(s2, 3.02, [575, 955, -1490], [500, 970, -1360], 0.40);

// =========================================================================
// SCENE 3A (6.18 - 9.42s): 3D Editorial — "Soalnya ChatGPT itu nebak kata..."
// Words: "Soalnya," 6.18 (0.00) / "ChatGPT itu" 6.86 (0.68) /
//        "nebak kata" 7.52 (1.34) / "masuk akal," 8.44 (2.26)
// =========================================================================
var s3a = app.project.items.addComp("S3A_NebakKata", EC.W, EC.H, 1, 3.52, EC.FPS);
s3a.motionBlur = true;
make3DBG(s3a, fPaperCream);

var s3aKick = make3DTxt(s3a, "Soalnya ChatGPT itu", {
  x: 88, y: 274, size: 56, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s3aKick, 0.0, 0.18, -32, 0, 100);

var s3aH1 = make3DTxt(s3a, "NEBAK", {
  x: 86, y: 446, size: 158, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -1.2
}, 0);
EC.animSnap(s3aH1, 1.34, 0.18, 0, 24, 100);
EC.addLineBoil(s3aH1, 2.8, 22, 10);

var s3aH2 = make3DTxt(s3a, "KATA", {
  x: 86, y: 618, size: 158, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -14);
EC.animSnap(s3aH2, 1.54, 0.20, 0, 0, 122);
EC.addLineBoil(s3aH2, 3.0, 22, 10);

var s3aHL = s3a.layers.add(gHighlight);
EC.set3DPlane(s3aHL, 435, 742, 8);
s3aHL.property("Transform").property("Scale").setValue([116, 92, 100]);
EC.animLinearReveal(s3aHL, 2.26, 2.64, 270);
EC.addLineBoil(s3aHL, 3.0, 20, 10);

var s3aSub = make3DTxt(s3a, "paling masuk akal,", {
  x: 88, y: 768, size: 78, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s3aSub, 2.26, 0.18, 0, 24, 100);

var s3aMag = s3a.layers.add(pMag);
EC.addRostrumDrop3D(s3aMag, 0.06, 0.40, [1100, 1520, -340], [580, 1345, -115], 92, 70, 18, -3.0, false, -26);

var s3aTape = s3a.layers.add(gTape);
EC.set3DPlane(s3aTape, 785, 1065, -130, 86);
s3aTape.property("Transform").property("Z Rotation").setValue(22);
EC.animSnap(s3aTape, 0.36, 0.14, 20, -20, 120);

EC.addForegroundScrap(s3a, gScrapOrg, 985, 1790, 22, 20);
EC.add3DCamera(s3a, 3.52, [505, 945, -1495], [575, 980, -1365]);

// =========================================================================
// SCENE 3B (9.42 - 11.48s): 3D Darkroom Slam — "bukan buka perpustakaan."
// Words: "bukan" 9.42 (0.00) / "buka" 9.74 (0.32) / "perpustakaan." 10.02 (0.60)
// =========================================================================
var s3b = app.project.items.addComp("S3B_BukanPerpus", EC.W, EC.H, 1, 2.38, EC.FPS);
s3b.motionBlur = true;
make3DBG(s3b, fPaperDark);

var s3bW1 = make3DTxt(s3b, "BUKAN", {
  x: 86, y: 392, size: 158, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.4
}, -18);
EC.animSnap(s3bW1, 0.0, 0.18, 0, 0, 124);
EC.addGlow(s3bW1, 56, 46, 0.72);
EC.addLineBoil(s3bW1, 3.0, 22, 10);

var s3bW2 = make3DTxt(s3b, "BUKA", {
  x: 86, y: 548, size: 136, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -1.4
}, 0);
EC.animSnap(s3bW2, 0.32, 0.18, -36, 0, 100);

var s3bW3 = make3DTxt(s3b, "PERPUSTAKAAN.", {
  x: 88, y: 682, size: 92, style: "Bold", tracking: -44, color: EC.COLOR.CREAM, rot: -1.4
}, 0);
EC.animSnap(s3bW3, 0.60, 0.18, 0, 24, 100);
EC.addLineBoil(s3bW3, 2.8, 22, 10);

var s3bUL = s3b.layers.add(gUnderline);
EC.set3DPlane(s3bUL, 445, 742, -28, 108);
EC.animLinearReveal(s3bUL, 0.68, 1.04, 270);
EC.addLineBoil(s3bUL, 3.6, 18, 10);

var s3bBook = s3b.layers.add(pBook);
EC.addRostrumDrop3D(s3bBook, 0.04, 0.36, [540, 1740, -360], [540, 1320, -115], 98, 72, -18, 2.5, true, -30);

EC.addForegroundScrap(s3b, gScrapCream, 85, 1785, -18, 22);
EC.add3DCamera(s3b, 2.38, [570, 955, -1490], [510, 970, -1355], 0.36);

// =========================================================================
// SCENE 4 (11.48 - 16.06s): 3D Editorial — "Judul sama nama penulis... KARANGAN."
// Words: "Judul" 11.48 (0.00) / "bisa kelihatan" 13.00 (1.52) /
//        "meyakinkan" 13.42 (1.94) / "padahal" 14.22 (2.74) / "karangan." 14.80 (3.32)
// =========================================================================
var s4 = app.project.items.addComp("S4_Karangan", EC.W, EC.H, 1, 4.84, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperCream);

var s4Kick = make3DTxt(s4, "Judul & nama penulis", {
  x: 88, y: 270, size: 54, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4Kick, 0.0, 0.18, -32, 0, 100);

var s4L1 = make3DTxt(s4, "bisa kelihatan", {
  x: 88, y: 382, size: 78, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s4L1, 1.52, 0.18, 0, 26, 100);

var s4HL = s4.layers.add(gHighlight);
EC.set3DPlane(s4HL, 465, 480, 8);
s4HL.property("Transform").property("Scale").setValue([130, 108, 100]);
EC.animLinearReveal(s4HL, 1.98, 2.34, 270);
EC.addLineBoil(s4HL, 3.0, 20, 10);

var s4L2 = make3DTxt(s4, "MEYAKINKAN", {
  x: 86, y: 522, size: 112, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -1.0
}, 0);
EC.animSnap(s4L2, 1.94, 0.18, 0, 20, 100);
EC.addLineBoil(s4L2, 2.8, 22, 10);

var s4Padahal = make3DTxt(s4, "padahal...", {
  x: 88, y: 652, size: 74, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s4Padahal, 2.74, 0.18, -32, 0, 100);

var s4Karangan = make3DTxt(s4, "KARANGAN.", {
  x: 86, y: 816, size: 138, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.8
}, -18);
EC.animSnap(s4Karangan, 3.32, 0.20, 0, 0, 134);
EC.addLineBoil(s4Karangan, 3.4, 20, 10);

var s4Oval = s4.layers.add(gOvalBlack);
EC.set3DPlane(s4Oval, 472, 766, -24);
s4Oval.property("Transform").property("Scale").setValue([152, 84, 100]);
EC.animRadialReveal(s4Oval, 3.38, 3.74, 240);
EC.addLineBoil(s4Oval, 3.6, 20, 10);

var s4Stack = s4.layers.add(pCitations);
EC.addRostrumDrop3D(s4Stack, 0.06, 0.40, [-160, 1480, -340], [555, 1375, -115], 94, 68, -18, 3.5, false, -28);

var s4Tape = s4.layers.add(gTape);
EC.set3DPlane(s4Tape, 245, 1035, -130, 86);
s4Tape.property("Transform").property("Z Rotation").setValue(-14);
EC.animSnap(s4Tape, 0.38, 0.14, -20, -20, 120);

EC.addForegroundScrap(s4, gScrapOrg, 975, 1785, 20, 20);
EC.add3DCamera(s4, 4.84, [505, 950, -1485], [575, 975, -1360], 3.34);

// =========================================================================
// SCENE 5A (16.06 - 18.58s): 3D Darkroom — "OpenAI sendiri bilang, ChatGPT..."
// Words: "OpenAI" 16.06 (0.00) / "sendiri" 16.50 (0.44) / "bilang," 16.80 (0.74) /
//        "ChatGPT bisa bikin" 17.64 (1.58)
// =========================================================================
var s5a = app.project.items.addComp("S5A_OpenAI", EC.W, EC.H, 1, 2.78, EC.FPS);
s5a.motionBlur = true;
make3DBG(s5a, fPaperDark);

var s5aBrand = make3DTxt(s5a, "OpenAI", {
  x: 86, y: 392, size: 152, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.0
}, -16);
EC.animSnap(s5aBrand, 0.0, 0.18, 0, 0, 118);
EC.addGlow(s5aBrand, 56, 46, 0.72);
EC.addLineBoil(s5aBrand, 2.8, 22, 10);

var s5aBilang = make3DTxt(s5a, "sendiri bilang,", {
  x: 88, y: 528, size: 86, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s5aBilang, 0.44, 0.18, 0, 26, 100);

var s5aChat = make3DTxt(s5a, "ChatGPT bisa bikin", {
  x: 88, y: 668, size: 78, style: "Bold", tracking: -34, color: EC.COLOR.LAVENDER
}, 0);
EC.animSnap(s5aChat, 1.58, 0.18, -36, 0, 100);

var s5aUL = s5a.layers.add(gUnderline);
EC.set3DPlane(s5aUL, 385, 725, -24, 92);
EC.animLinearReveal(s5aUL, 1.64, 1.98, 270);
EC.addLineBoil(s5aUL, 3.4, 18, 10);

var s5aPhone = s5a.layers.add(pPhone);
EC.addRostrumDrop3D(s5aPhone, 0.06, 0.40, [980, 1520, -340], [610, 1345, -115], 102, 76, 22, -5.0, true, -28);

EC.addForegroundScrap(s5a, gScrapCream, 88, 1785, -18, 22);
EC.add3DCamera(s5a, 2.78, [570, 950, -1490], [510, 965, -1355]);

// =========================================================================
// SCENE 5B (18.58 - 21.48s): 3D Optical Punch — "SUMBER YANG NGGAK ADA."
// Words: "kutipan" 18.58 (0.00) / "dan referensi" 19.12 (0.54) /
//        "ke sumber" 19.74 (1.16) / "yang nggak ada." 20.20 (1.62)
// =========================================================================
var s5b = app.project.items.addComp("S5B_SumberNggakAda", EC.W, EC.H, 1, 3.22, EC.FPS);
s5b.motionBlur = true;
var s5bBg = s5b.layers.addSolid(EC.COLOR.BLACK, "PureBlack", EC.W, EC.H, 1, 3.22);
EC.set3DPlane(s5bBg, EC.W / 2, EC.H / 2, 260, 135);

var s5bKick = make3DTxt(s5b, "kutipan & referensi ke", {
  x: 540, y: 318, size: 58, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER, center: true
}, 20);
EC.animSnap(s5bKick, 0.0, 0.16, 0, 24, 96);

var s5bH1 = make3DTxt(s5b, "SUMBER YANG", {
  x: 540, y: 472, size: 106, style: "Bold", tracking: -46, color: EC.COLOR.CREAM, center: true, rot: -1.2
}, -20);
EC.animSnap(s5bH1, 1.16, 0.18, 0, 0, 118);
EC.addLineBoil(s5bH1, 3.0, 22, 10);

var s5bH2 = make3DTxt(s5b, "NGGAK ADA.", {
  x: 540, y: 634, size: 132, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, center: true, rot: -1.2
}, -40);
EC.animSnap(s5bH2, 1.62, 0.20, 0, 0, 138);
EC.addGlow(s5bH2, 60, 52, 0.72);
EC.addLineBoil(s5bH2, 3.8, 20, 10);

// Wooden red rubber stamp ("TIDAK DITEMUKAN") slams in 3D!
var s5bStamp = s5b.layers.add(pStamp);
EC.addRostrumDrop3D(s5bStamp, 0.24, 0.52, [540, 1180, -480], [540, 1295, -125], 120, 74, -18, -4.0, true, -34);

var s5bStrobe = s5b.layers.addSolid(EC.COLOR.ORANGE, "Strobe", EC.W, EC.H, 1, 0.10);
s5bStrobe.property("Transform").property("Opacity").setValueAtTime(0, 72);
s5bStrobe.property("Transform").property("Opacity").setValueAtTime(0.08, 0);

EC.addForegroundScrap(s5b, gScrapOrg, 985, 1785, 20, 22);
EC.add3DCamera(s5b, 3.22, [540, 960, -1520], [540, 960, -1310], 0.52);

// =========================================================================
// SCENE 6 (21.48 - 26.20s): 3D Editorial Data — "Penelitian 2023 · 636 referensi."
// Words: "Penelitian" 21.48 (0.00) / "tahun 2023" 21.98 (0.50) /
//        "ngitung" 22.75 (1.27) / "636" 23.38 (1.90) / "referensi." 25.12 (3.64)
// =========================================================================
var s6 = app.project.items.addComp("S6_Data636", EC.W, EC.H, 1, 5.02, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperCream);

var s6Kick = make3DTxt(s6, "Penelitian tahun", {
  x: 88, y: 274, size: 54, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s6Kick, 0.0, 0.18, -32, 0, 100);

var s6Year = make3DTxt(s6, "2023", {
  x: 86, y: 406, size: 118, style: "Bold", tracking: -48, color: EC.COLOR.INK, rot: -1.2
}, 0);
EC.animSnap(s6Year, 0.50, 0.18, 0, 20, 114);
EC.addLineBoil(s6Year, 2.8, 22, 10);

var s6Ngitung = make3DTxt(s6, "ngitung", {
  x: 88, y: 506, size: 68, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s6Ngitung, 1.27, 0.18, -28, 0, 100);

var s6Num = make3DTxt(s6, "636", {
  x: 84, y: 742, size: 242, style: "Bold", tracking: -58, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
s6Num.property("Source Text").expression =
  "var stops = ['000','180','390','540','636']; " +
  "var idx = Math.floor(Math.max(0, Math.min(4, (time - 1.90) / 0.30))); " +
  "stops[idx];";
EC.animSnap(s6Num, 1.90, 0.22, 0, 20, 118);
EC.addLineBoil(s6Num, 3.0, 22, 10);

var s6Oval = s6.layers.add(gOvalBlack);
EC.set3DPlane(s6Oval, 315, 656, -24);
s6Oval.property("Transform").property("Scale").setValue([114, 118, 100]);
EC.animRadialReveal(s6Oval, 3.25, 3.62, 240);
EC.addLineBoil(s6Oval, 3.6, 20, 10);

var s6Ref = make3DTxt(s6, "REFERENSI.", {
  x: 88, y: 888, size: 102, style: "Bold", tracking: -45, color: EC.COLOR.INK
}, 0);
EC.animSnap(s6Ref, 3.64, 0.18, 0, 24, 100);
EC.addLineBoil(s6Ref, 2.6, 22, 10);

var s6Stack = s6.layers.add(pCitations);
EC.addRostrumDrop3D(s6Stack, 0.10, 0.44, [1120, 1520, -340], [615, 1410, -115], 94, 66, 18, -3.0, false, -26);

var s6Tape = s6.layers.add(gTape);
EC.set3DPlane(s6Tape, 325, 1085, -130, 86);
s6Tape.property("Transform").property("Z Rotation").setValue(-16);
EC.animSnap(s6Tape, 0.40, 0.14, -20, -20, 120);

EC.addForegroundScrap(s6, gScrapCream, 85, 1795, -16, 22);
EC.add3DCamera(s6, 5.02, [500, 945, -1485], [575, 975, -1360], 3.10);

// =========================================================================
// SCENE 7A (26.20 - 29.50s): 3D Darkroom Stat — "Lebih dari separuh GPT-3.5 palsu."
// Words: "Lebih dari" 26.20 (0.00) / "separuh" 26.70 (0.50) /
//        "GPT-3.5" 27.56 (1.36) / "itu palsu." 28.30 (2.10)
// =========================================================================
var s7a = app.project.items.addComp("S7A_GPT35", EC.W, EC.H, 1, 3.56, EC.FPS);
s7a.motionBlur = true;
make3DBG(s7a, fPaperDark);

var s7aKick = make3DTxt(s7a, "Studi 2023 · Lebih dari separuh", {
  x: 88, y: 274, size: 48, style: "SemiBold", tracking: -18, color: [0.85, 0.82, 0.78]
}, 20);
EC.animSnap(s7aKick, 0.0, 0.18, -32, 0, 100);

var s7aNum = make3DTxt(s7a, "55%", {
  x: 84, y: 506, size: 232, style: "Bold", tracking: -58, color: EC.COLOR.ORANGE, rot: -1.2
}, -20);
EC.animSnap(s7aNum, 0.50, 0.20, 0, 0, 132);
EC.addGlow(s7aNum, 58, 52, 0.72);
EC.addLineBoil(s7aNum, 3.0, 22, 10);

var s7aModel = make3DTxt(s7a, "GPT-3.5", {
  x: 88, y: 650, size: 112, style: "Bold", tracking: -46, color: EC.COLOR.CREAM
}, 0);
EC.animSnap(s7aModel, 1.36, 0.18, -36, 0, 100);

var s7aPalsu = make3DTxt(s7a, "PALSU.", {
  x: 88, y: 798, size: 126, style: "Bold", tracking: -50, color: EC.COLOR.ORANGE, rot: -1.4
}, -16);
EC.animSnap(s7aPalsu, 2.10, 0.20, 0, 0, 126);
EC.addGlow(s7aPalsu, 56, 46, 0.72);
EC.addLineBoil(s7aPalsu, 3.2, 22, 10);

var s7aUL = s7a.layers.add(gUnderline);
EC.set3DPlane(s7aUL, 355, 854, -26, 82);
EC.animLinearReveal(s7aUL, 2.16, 2.50, 270);
EC.addLineBoil(s7aUL, 3.6, 18, 10);

var s7aMag = s7a.layers.add(pMag);
EC.addRostrumDrop3D(s7aMag, 0.06, 0.40, [1100, 1580, -360], [595, 1370, -115], 92, 68, 22, -5.0, true, -28);

EC.addForegroundScrap(s7a, gScrapOrg, 985, 1790, 22, 20);
EC.add3DCamera(s7a, 3.56, [575, 955, -1490], [505, 970, -1355], 2.12);

// =========================================================================
// SCENE 7B (29.50 - 32.34s): 3D Comparison — "55% GPT-3.5 vs 18% GPT-4"
// Words: "GPT-4" 29.50 (0.00) / "lebih mending," 30.22 (0.72) / "18 persen." 30.90 (1.40)
// =========================================================================
var s7b = app.project.items.addComp("S7B_Compare", EC.W, EC.H, 1, 3.16, EC.FPS);
s7b.motionBlur = true;
make3DBG(s7b, fPaperCream);

var s7bKick = make3DTxt(s7b, "Perbandingan studi 2023", {
  x: 88, y: 274, size: 50, style: "SemiBold", tracking: -18, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s7bKick, 0.0, 0.16, -28, 0, 100);

// Left baseline: 55% GPT-3.5
var s7bLeftNum = make3DTxt(s7b, "55%", {
  x: 88, y: 486, size: 146, style: "Bold", tracking: -52, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s7bLeftNum, 0.0, 0.18, -24, 0, 100);

var s7bLeftLbl = make3DTxt(s7b, "GPT-3.5", {
  x: 88, y: 568, size: 56, style: "Bold", tracking: -24, color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s7bLeftLbl, 0.0, 0.18, -24, 0, 100);

// Right comparison: 18% GPT-4
var s7bRightLbl = make3DTxt(s7b, "GPT-4", {
  x: 562, y: 568, size: 64, style: "Bold", tracking: -28, color: EC.COLOR.INK
}, 0);
EC.animSnap(s7bRightLbl, 0.0, 0.18, 28, 0, 100);

var s7bRightNum = make3DTxt(s7b, "18%", {
  x: 556, y: 486, size: 184, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.4
}, -18);
EC.animSnap(s7bRightNum, 1.40, 0.20, 0, 0, 132);
EC.addLineBoil(s7bRightNum, 3.2, 22, 10);

var s7bArr = s7b.layers.add(gArrows);
EC.set3DPlane(s7bArr, 520, 680, -30, 96);
EC.animLinearReveal(s7bArr, 0.72, 1.15, 270);
EC.addLineBoil(s7bArr, 3.2, 20, 10);

var s7bSub = make3DTxt(s7b, "lebih mending.", {
  x: 88, y: 842, size: 80, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.INK
}, 0);
EC.animSnap(s7bSub, 0.72, 0.18, 0, 24, 100);

var s7bMag = s7b.layers.add(pMag);
EC.addRostrumDrop3D(s7bMag, 0.08, 0.42, [-140, 1520, -340], [540, 1385, -115], 90, 66, -14, 3.0, false, -26);

EC.addForegroundScrap(s7b, gScrapCream, 95, 1790, -16, 22);
EC.add3DCamera(s7b, 3.16, [505, 945, -1485], [575, 975, -1365], 1.42);

// =========================================================================
// SCENE 8A (32.34 - 35.70s): 3D Darkroom CTA — "CEK DULU DI GOOGLE SCHOLAR."
// Words: "Jadi sebelum lu kutip," 32.34 (0.00) / "cek dulu" 33.76 (1.42) /
//        "di Google" 34.48 (2.14) / "Scholar." 34.82 (2.48)
// =========================================================================
var s8a = app.project.items.addComp("S8A_Scholar", EC.W, EC.H, 1, 3.68, EC.FPS);
s8a.motionBlur = true;
make3DBG(s8a, fPaperDark);

var s8aKick = make3DTxt(s8a, "Jadi sebelum lu kutip,", {
  x: 88, y: 274, size: 54, style: "SemiBold", tracking: -20, color: [0.88, 0.85, 0.80]
}, 20);
EC.animSnap(s8aKick, 0.0, 0.18, -32, 0, 100);

var s8aH1 = make3DTxt(s8a, "CEK DULU", {
  x: 86, y: 440, size: 138, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.2
}, -18);
EC.animSnap(s8aH1, 1.42, 0.20, 0, 0, 120);
EC.addGlow(s8aH1, 56, 46, 0.72);
EC.addLineBoil(s8aH1, 3.0, 22, 10);

var s8aH2 = make3DTxt(s8a, "DI GOOGLE", {
  x: 86, y: 586, size: 118, style: "Bold", tracking: -48, color: EC.COLOR.CREAM, rot: -1.2
}, 0);
EC.animSnap(s8aH2, 2.14, 0.18, -36, 0, 100);

var s8aH3 = make3DTxt(s8a, "SCHOLAR.", {
  x: 86, y: 734, size: 126, style: "Bold", tracking: -50, color: EC.COLOR.CREAM, rot: -1.2
}, 0);
EC.animSnap(s8aH3, 2.48, 0.18, 0, 24, 100);
EC.addLineBoil(s8aH3, 2.8, 22, 10);

var s8aUL = s8a.layers.add(gUnderline);
EC.set3DPlane(s8aUL, 405, 792, -28, 96);
EC.animLinearReveal(s8aUL, 2.54, 2.90, 270);
EC.addLineBoil(s8aUL, 3.6, 18, 10);

var s8aLaptop = s8a.layers.add(pScholar);
EC.addRostrumDrop3D(s8aLaptop, 0.06, 0.40, [540, 1700, -360], [540, 1345, -115], 98, 74, -12, 2.0, true, -28);

EC.addForegroundScrap(s8a, gScrapOrg, 980, 1790, 20, 22);
EC.add3DCamera(s8a, 3.68, [575, 955, -1490], [505, 970, -1360]);

// =========================================================================
// SCENE 8B (35.70 - 38.00s): 3D Finale — "Kalau nggak ketemu, JANGAN DIPAKAI."
// Words: "Kalau nggak ketemu," 35.70 (0.00) / "jangan" 36.86 (1.16) / "dipakai." 36.98 (1.28)
// =========================================================================
var s8b = app.project.items.addComp("S8B_Finale", EC.W, EC.H, 1, 2.30, EC.FPS);
s8b.motionBlur = true;
make3DBG(s8b, fPaperCream);

var s8bKick = make3DTxt(s8b, "Kalau nggak ketemu,", {
  x: 88, y: 292, size: 68, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.MUTED
}, 0);
EC.animSnap(s8bKick, 0.0, 0.18, -32, 0, 100);

var s8bH1 = make3DTxt(s8b, "JANGAN", {
  x: 86, y: 468, size: 152, style: "Bold", tracking: -52, color: EC.COLOR.INK, rot: -1.4
}, 0);
EC.animSnap(s8bH1, 1.16, 0.18, 0, 0, 120);
EC.addLineBoil(s8bH1, 2.8, 22, 10);

var s8bH2 = make3DTxt(s8b, "DIPAKAI.", {
  x: 86, y: 632, size: 152, style: "Bold", tracking: -52, color: EC.COLOR.ORANGE, rot: -1.4
}, -18);
EC.animSnap(s8bH2, 1.28, 0.20, 0, 0, 128);
EC.addLineBoil(s8bH2, 3.2, 22, 10);

var s8bStamp = s8b.layers.add(pStamp);
EC.addRostrumDrop3D(s8bStamp, 0.06, 0.38, [620, 1180, -480], [560, 1275, -125], 118, 76, 18, -4.5, false, -34);

EC.addForegroundScrap(s8b, gScrapOrg, 90, 1790, -18, 22);
EC.add3DCamera(s8b, 2.30, [505, 950, -1485], [565, 975, -1365], 0.38);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 38.00s) — 11 Varied Physical Transitions
// Topological stack order (bottom -> top) so PaperTearIn layers sit ABOVE
// their outgoing neighbors while outgoing Curl/Burn/Radial/Whip layers sit
// ABOVE their incoming neighbors!
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

// Add bottom -> top: l3b, l7b, l8b, l8a, l7a, l6, l5b, l5a, l4, l3a, l2, l1
var l3b = main.layers.add(s3b); l3b.startTime = 9.42;  l3b.inPoint = 9.42;  l3b.outPoint = 11.78;
var l7b = main.layers.add(s7b); l7b.startTime = 29.50; l7b.inPoint = 29.50; l7b.outPoint = 32.64;
var l8b = main.layers.add(s8b); l8b.startTime = 35.70; l8b.inPoint = 35.70; l8b.outPoint = 38.00;
var l8a = main.layers.add(s8a); l8a.startTime = 32.34; l8a.inPoint = 32.34; l8a.outPoint = 36.02;
var l7a = main.layers.add(s7a); l7a.startTime = 26.20; l7a.inPoint = 26.20; l7a.outPoint = 29.74;
var l6  = main.layers.add(s6);  l6.startTime  = 21.48; l6.inPoint  = 21.48; l6.outPoint  = 26.48;
var l5b = main.layers.add(s5b); l5b.startTime = 18.58; l5b.inPoint = 18.58; l5b.outPoint = 21.78;
var l5a = main.layers.add(s5a); l5a.startTime = 16.06; l5a.inPoint = 16.06; l5a.outPoint = 18.82;
var l4  = main.layers.add(s4);  l4.startTime  = 11.48; l4.inPoint  = 11.48; l4.outPoint  = 16.30;
var l3a = main.layers.add(s3a); l3a.startTime = 6.18;  l3a.inPoint = 6.18;  l3a.outPoint = 9.66;
var l2  = main.layers.add(s2);  l2.startTime  = 3.46;  l2.inPoint  = 3.46;  l2.outPoint  = 6.46;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 3.76;

// 1. S1 -> S2: 3D Page Curl
EC.addPageCurl(l1, 3.46, 3.76, 128);
// 2. S2 -> S3A: Analog Darkroom Film Burn
EC.addFilmBurnOut(l2, 6.18, 6.46, 29);
// 3. S3A -> S3B: Fast Radial Zoom Blur Punch
EC.addRadialBlurOut(l3a, 9.42, 9.66, 76);
fadeOut(l3a, 9.50, 9.66);
// 4. S3B -> S4: Serrated Paper-Tear Reveal (l4 tears in OVER l3b)
EC.addPaperTearIn(l4, 11.48, 11.76);
// 5. S4 -> S5A: Directional Whip (vertical)
EC.addWhipOut(l4, 16.06, 16.30, 90, 92);
fadeOut(l4, 16.14, 16.30);
// 6. S5A -> S5B: Fast Radial Zoom Blur Punch into Strobe PureBlack
EC.addRadialBlurOut(l5a, 18.58, 18.82, 78);
fadeOut(l5a, 18.66, 18.82);
// 7. S5B -> S6: 3D Page Curl
EC.addPageCurl(l5b, 21.48, 21.78, 130);
// 8. S6 -> S7A: Analog Darkroom Film Burn
EC.addFilmBurnOut(l6, 26.20, 26.48, 47);
// 9. S7A -> S7B: Directional Whip (horizontal)
EC.addWhipOut(l7a, 29.50, 29.74, 0, 95);
fadeOut(l7a, 29.58, 29.74);
// 10. S7B -> S8A: Serrated Paper-Tear Reveal (l8a tears in OVER l7b)
EC.addPaperTearIn(l8a, 32.34, 32.62);
// 11. S8A -> S8B: Bookend 3D Page Curl Finale
EC.addPageCurl(l8a, 35.70, 36.00, 132);

// Auto-contrasting FACT· Top Header Plates
EC.addHeaderSpan(main, gHeadDark,  0.00, 3.46);
EC.addHeaderSpan(main, gHeadLight, 3.46, 6.18);
EC.addHeaderSpan(main, gHeadDark,  6.18, 9.42);
EC.addHeaderSpan(main, gHeadLight, 9.42, 11.48);
EC.addHeaderSpan(main, gHeadDark,  11.48, 16.06);
EC.addHeaderSpan(main, gHeadLight, 16.06, 21.48);
EC.addHeaderSpan(main, gHeadDark,  21.48, 26.20);
EC.addHeaderSpan(main, gHeadLight, 26.20, 29.50);
EC.addHeaderSpan(main, gHeadDark,  29.50, 32.34);
EC.addHeaderSpan(main, gHeadLight, 32.34, 35.70);
EC.addHeaderSpan(main, gHeadDark,  35.70, 38.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.2, 0.24);

writeLn("SUCCESS: Built FACT_AI_010 EffectCraft 3D Cinema Stop-Motion project.");
