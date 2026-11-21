/**
 * FACT_CRYPTO_009 — Alamat Bitcoin publik (Crypto A, hook A)
 * v5 EffectCraft 3D Cinema Stop-Motion. DUR 32.0s (VO 31.48s, untrimmed).
 * Word timings from Whisper (vo_words_009.json). Pure CPU, zero cameralens.
 * v2 re-time 2026-11-21: every scene cut + text snap locked to Whisper word
 * starts. v1 timed cuts to round intervals and snaps to scene starts, so the
 * visuals ran 0.5-1.5s off the VO (e.g. S5 "BUKU KAS" still on screen while
 * the VO had moved to "Alamatnya bukan nama lu"). Scene comp durations
 * include the outgoing transition tail (cut + transition length).
 * Scenes: S1 Hook 0.00-3.16 / S2 Question 3.16-5.28 / S3 Explorer 5.28-8.66 /
 * S4 Visible 8.66-14.00 / S5 BukuKas 14.00-16.24 / S6 BukanNama 16.24-19.66 /
 * S7 Ketahuan 19.66-26.10 / S8A Samaran 26.10-28.70 / S8B CekSendiri 28.70-32.00
 */

var EC_A = EP_DIR + "/assets";
var DUR = 32.0;

var fPaperCream = EC.imp(EC_A + "/paper-cream.png");
var fPaperDark  = EC.imp(EC_A + "/paper-dark.png");
var fAudio      = EC.imp(EC_A + "/master-audio.wav");

var pCoin       = EC.imp(EC_A + "/props/bitcoin-coin-sticker.png");
var pPhone      = EC.imp(EC_A + "/props/phone-explorer-sticker.png");
var pLedger     = EC.imp(EC_A + "/props/ledger-sticker.png");
var pMagnifier  = EC.imp(EC_A + "/props/magnifier-sticker.png");
var pCard       = EC.imp(EC_A + "/props/bank-card-sticker.png");
var pCoins      = EC.imp(EC_A + "/props/coins-stack-sticker.png");

var gOvalOrange = EC.imp(EC_A + "/fx-oval-orange.png");
var gOvalBlack  = EC.imp(EC_A + "/fx-oval-black.png");
var gTape       = EC.imp(EC_A + "/fx-tape.png");
var gUnderline  = EC.imp(EC_A + "/fx-underline.png");
var gHighlight  = EC.imp(EC_A + "/fx-highlighter.png");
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

// =========================================================================
// SCENE 1 (0.00 - 3.16s): 3D Multi-Plane Hook — "Alamat Bitcoin"
// Words: "Alamat" 0.00 / "Bitcoin" 0.58 / "cuma deretan huruf dan angka." 1.32-2.92
// =========================================================================
var s1 = app.project.items.addComp("S1_Hook", EC.W, EC.H, 1, 3.45, EC.FPS);
s1.motionBlur = true;
make3DBG(s1, fPaperCream);

var s1Alamat = make3DTxt(s1, "Alamat", { x: 88, y: 330, size: 64, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED }, 0);
EC.animSnap(s1Alamat, 0.0, 0.16, -40, 0, 100);
EC.addLineBoil(s1Alamat, 2.8, 22, 10);

var s1Btc = make3DTxt(s1, "BITCOIN", { x: 86, y: 520, size: 200, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -1.2 }, 0);
EC.animSnap(s1Btc, 0.55, 0.22, 0, -10, 118);
EC.addLineBoil(s1Btc, 2.8, 22, 10);

var s1Oval = s1.layers.add(gOvalOrange);
EC.set3DPlane(s1Oval, 480, 430, -20, 98);
EC.animRadialReveal(s1Oval, 0.28, 0.66, 245);
EC.addLineBoil(s1Oval, 4.0, 20, 10);

var s1L1 = make3DTxt(s1, "cuma deretan", { x: 88, y: 730, size: 88, font: "URW Bookman", style: "Light Italic", color: [0.08, 0.07, 0.10] }, 0);
EC.animSnap(s1L1, 0.95, 0.20, 0, 40, 100);
EC.addLineBoil(s1L1, 2.4, 24, 10);

var s1L2 = make3DTxt(s1, "huruf dan angka.", { x: 88, y: 820, size: 88, font: "URW Bookman", style: "Light Italic", color: [0.08, 0.07, 0.10] }, 0);
EC.animSnap(s1L2, 1.55, 0.20, 0, 40, 100);
EC.addLineBoil(s1L2, 2.4, 24, 10);

// Hero coin drops in 3D (RotationX -32 -> 0) — visible from frame 0
var s1Prop = s1.layers.add(pCoin);
EC.addRostrumDrop3D(s1Prop, 0.0, 0.30, [700, 1150, -340], [640, 1330, -115], 106, 72, 12, -3, false, -32);

var s1Tape = s1.layers.add(gTape);
EC.set3DPlane(s1Tape, 825, 910, -130, 95);
s1Tape.property("Transform").property("Z Rotation").setValue(18);
EC.animSnap(s1Tape, 0.26, 0.14, 24, -24, 125);

EC.addForegroundScrap(s1, gScrapOrg, 990, 1740, -24, 18);
EC.addForegroundScrap(s1, gScrapCream, 70, 1780, 18, 22);
EC.add3DCamera(s1, 3.45, [500, 940, -1480], [575, 975, -1355]);

// =========================================================================
// SCENE 2 (3.16 - 5.28s): 3D Darkroom — "Kok semua orang bisa lihat transaksinya?"
// Words: "Kok" 3.16 / "semua orang bisa lihat" 3.24-4.06 / "transaksinya?" 4.06-5.04
// =========================================================================
var s2 = app.project.items.addComp("S2_Question", EC.W, EC.H, 1, 2.40, EC.FPS);
s2.motionBlur = true;
make3DBG(s2, fPaperDark);

var s2Kok = make3DTxt(s2, "Kok", { x: 88, y: 300, size: 120, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.CREAM }, 20);
EC.animSnap(s2Kok, 0.0, 0.16, 0, 28, 92);
EC.addGlow(s2Kok, 52, 40, 0.75);

var s2Semua = make3DTxt(s2, "semua orang", { x: 88, y: 440, size: 58, style: "SemiBold", tracking: -20, color: [0.90, 0.87, 0.82] }, 0);
EC.animSnap(s2Semua, 0.10, 0.16, -40, 0, 100);

var s2Bisa = make3DTxt(s2, "BISA", { x: 88, y: 590, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.5 }, -15);
EC.animSnap(s2Bisa, 0.55, 0.20, 0, 0, 124);
EC.addLineBoil(s2Bisa, 3.0, 22, 10);

var s2Lihat = make3DTxt(s2, "LIHAT?", { x: 88, y: 740, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.5 }, -15);
EC.animSnap(s2Lihat, 0.70, 0.20, 0, 0, 124);
EC.addGlow(s2Lihat, 58, 48, 0.78);
EC.addLineBoil(s2Lihat, 3.0, 22, 10);

var s2Trx = make3DTxt(s2, "transaksinya?", { x: 88, y: 900, size: 80, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER }, 0);
EC.animSnap(s2Trx, 0.95, 0.20, 0, 28, 100);

var s2Mag = s2.layers.add(pMagnifier);
EC.addRostrumDrop3D(s2Mag, 0.10, 0.44, [1180, 1650, -380], [875, 1340, -145], 70, 52, 30, -6, true, -24);

EC.addForegroundScrap(s2, gScrapCream, 90, 1790, -16, 20);
EC.add3DCamera(s2, 2.40, [575, 955, -1490], [500, 970, -1360], 0.44);

// =========================================================================
// SCENE 3 (5.28 - 8.66s): 3D Collage — "Tempel alamat itu di block explorer, tanpa login,"
// Words: "Tempel alamat itu di block explorer," 5.28-7.00 / "tanpa login," 7.46-8.28
// =========================================================================
var s3 = app.project.items.addComp("S3_Explorer", EC.W, EC.H, 1, 3.66, EC.FPS);
s3.motionBlur = true;
make3DBG(s3, fPaperCream);

var s3Tempel = make3DTxt(s3, "Tempel alamat itu", { x: 88, y: 280, size: 92, style: "Bold", tracking: -45, color: [0.07, 0.07, 0.09], rot: -1.4 }, -12);
EC.animSnap(s3Tempel, 0.08, 0.18, -32, 0, 100);

var s3Block = make3DTxt(s3, "di block", { x: 88, y: 410, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -1.4 }, -12);
EC.animSnap(s3Block, 0.95, 0.18, 0, 20, 100);
EC.addLineBoil(s3Block, 2.8, 22, 10);

var s3Expl = make3DTxt(s3, "explorer,", { x: 88, y: 540, size: 132, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.4 }, -20);
EC.animSnap(s3Expl, 1.20, 0.18, 0, 0, 122);
EC.addGlow(s3Expl, 56, 52, 0.85);
EC.addLineBoil(s3Expl, 3.0, 22, 10);

var s3Login = make3DTxt(s3, "tanpa login,", { x: 88, y: 700, size: 84, font: "URW Bookman", style: "Light Italic", color: [0.14, 0.12, 0.11] }, 0);
EC.animSnap(s3Login, 2.18, 0.20, 0, 24, 100);

var s3Phone = s3.layers.add(pPhone);
EC.addRostrumDrop3D(s3Phone, 0.04, 0.36, [-140, 1240, -340], [288, 1220, -110], 98, 78, -24, -6.5, false, -26);

EC.addForegroundScrap(s3, gScrapOrg, 985, 1790, 24, 22);
EC.add3DCamera(s3, 3.66, [505, 945, -1495], [575, 980, -1365]);

// =========================================================================
// SCENE 4 (8.66 - 14.00s): 3D Darkroom List — "Kelihatan semua: kirim, terima, dari siapa, saldo."
// Words: "Kelihatan semua," 8.66-9.56 / "kirim berapa," 9.86-10.60 / "terima berapa," 10.84-11.62 /
// "dari siapa," 11.80-12.46 / "saldonya berapa." 12.70-13.82
// =========================================================================
var s4 = app.project.items.addComp("S4_Visible", EC.W, EC.H, 1, 5.64, EC.FPS);
s4.motionBlur = true;
make3DBG(s4, fPaperDark);

var s4Kel = make3DTxt(s4, "Kelihatan", { x: 88, y: 274, size: 58, style: "SemiBold", tracking: -20, color: [0.81, 0.78, 0.74] }, 20);
EC.animSnap(s4Kel, 0.10, 0.18, 0, 24, 100);

var s4Semua = make3DTxt(s4, "SEMUA", { x: 88, y: 410, size: 170, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE }, -20);
EC.animSnap(s4Semua, 0.35, 0.20, 0, 0, 124);
EC.addGlow(s4Semua, 58, 48, 0.78);
EC.addLineBoil(s4Semua, 3.0, 22, 10);

var s4Kirim = make3DTxt(s4, "kirim berapa,", { x: 88, y: 660, size: 72, style: "Bold", tracking: -35, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s4Kirim, 1.20, 0.18, -48, 0, 100);

var s4Terima = make3DTxt(s4, "terima berapa,", { x: 88, y: 760, size: 72, style: "Bold", tracking: -35, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s4Terima, 2.18, 0.18, -48, 0, 100);

var s4Dari = make3DTxt(s4, "dari siapa,", { x: 88, y: 860, size: 72, style: "Bold", tracking: -35, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s4Dari, 3.14, 0.18, -48, 0, 100);

var s4Saldo = make3DTxt(s4, "saldonya berapa.", { x: 88, y: 960, size: 72, style: "Bold", tracking: -35, color: EC.COLOR.ORANGE }, 0);
EC.animSnap(s4Saldo, 4.04, 0.20, 0, 0, 120);
EC.addLineBoil(s4Saldo, 3.0, 22, 10);

var s4Coins = s4.layers.add(pCoins);
EC.addRostrumDrop3D(s4Coins, 0.10, 0.44, [1180, 1340, -390], [800, 1500, -135], 106, 60, 22, -3.5, true, -30);

EC.addForegroundScrap(s4, gScrapCream, 985, 1790, 24, 22);
EC.add3DCamera(s4, 5.64, [495, 960, -1490], [585, 950, -1355]);

// =========================================================================
// SCENE 5 (14.00 - 16.24s): 3D Editorial Dossier — "Soalnya Bitcoin itu buku kas publik."
// Words: "Soalnya Bitcoin itu buku kas publik." 14.14-15.98
// =========================================================================
var s5 = app.project.items.addComp("S5_Ledger", EC.W, EC.H, 1, 2.42, EC.FPS);
s5.motionBlur = true;
make3DBG(s5, fPaperCream);

var s5Soalnya = make3DTxt(s5, "Soalnya Bitcoin itu", { x: 88, y: 300, size: 58, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED }, 0);
EC.animSnap(s5Soalnya, 0.14, 0.18, -32, 0, 100);

var s5Buku = make3DTxt(s5, "BUKU KAS", { x: 88, y: 440, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -1.4 }, -12);
EC.animSnap(s5Buku, 1.10, 0.18, 0, 20, 100);
EC.addLineBoil(s5Buku, 2.8, 22, 10);

var s5Publik = make3DTxt(s5, "publik.", { x: 88, y: 580, size: 120, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.ORANGE, rot: -1.4 }, -12);
EC.animSnap(s5Publik, 1.58, 0.20, 0, 0, 122);
EC.addGlow(s5Publik, 56, 52, 0.85);

var s5UL = s5.layers.add(gUnderline);
EC.set3DPlane(s5UL, 540, 690, -70, 100);
EC.animLinearReveal(s5UL, 1.64, 1.98, 270);
EC.addLineBoil(s5UL, 3.6, 18, 10);

var s5Ledger = s5.layers.add(pLedger);
EC.addRostrumDrop3D(s5Ledger, 0.04, 0.36, [960, 1740, -340], [748, 1345, -105], 96, 78, 20, 5.5, false, -26);
EC.addLineBoil(s5Ledger, 2.0, 32, 10);

var s5Tape = s5.layers.add(gTape);
EC.set3DPlane(s5Tape, 188, 245, -18, 76);
s5Tape.property("Transform").property("Z Rotation").setValue(-9);
EC.animSnap(s5Tape, 0.28, 0.12, -16, -24, 120);

EC.addForegroundScrap(s5, gScrapOrg, 95, 1740, -18, 20);
EC.add3DCamera(s5, 2.42, [580, 940, -1485], [505, 975, -1365]);

// =========================================================================
// SCENE 6 (16.24 - 19.66s): 3D Darkroom Contrast — "Alamatnya bukan nama lu..."
// Words: "Alamatnya bukan nama lu," 16.24-17.26 / "jadi identitas lu nggak tertulis di sana," 17.52-19.48
// =========================================================================
var s6 = app.project.items.addComp("S6_NotName", EC.W, EC.H, 1, 3.71, EC.FPS);
s6.motionBlur = true;
make3DBG(s6, fPaperDark);

var s6Alamat = make3DTxt(s6, "Alamatnya", { x: 88, y: 274, size: 58, style: "SemiBold", tracking: -20, color: [0.81, 0.78, 0.74] }, 20);
EC.animSnap(s6Alamat, 0.08, 0.18, 0, 24, 100);

var s6Bukan = make3DTxt(s6, "BUKAN", { x: 88, y: 410, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.CREAM }, 0);
EC.animSnap(s6Bukan, 0.35, 0.18, 0, 32, 100);

var s6Nama = make3DTxt(s6, "NAMA", { x: 88, y: 560, size: 170, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE }, -20);
EC.animSnap(s6Nama, 0.55, 0.20, 0, 0, 122);
EC.addGlow(s6Nama, 58, 48, 0.78);
EC.addLineBoil(s6Nama, 3.0, 22, 10);

var s6Oval = s6.layers.add(gOvalOrange);
EC.set3DPlane(s6Oval, 355, 565, -26, 94);
EC.animRadialReveal(s6Oval, 0.60, 0.96, 240);
EC.addLineBoil(s6Oval, 3.5, 20, 10);

var s6Id1 = make3DTxt(s6, "identitas lu nggak", { x: 88, y: 760, size: 80, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER }, 0);
EC.animSnap(s6Id1, 1.40, 0.20, 0, 24, 100);

var s6Id2 = make3DTxt(s6, "tertulis di sana,", { x: 88, y: 860, size: 80, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER }, 0);
EC.animSnap(s6Id2, 2.24, 0.20, 0, 24, 100);

// Named bank card drops as the identity contrast: card HAS a name, the address doesn't
var s6Card = s6.layers.add(pCard);
EC.addRostrumDrop3D(s6Card, 0.06, 0.40, [1180, 1650, -380], [875, 1340, -145], 70, 52, 30, -6, true, -24);

EC.addForegroundScrap(s6, gScrapOrg, 980, 1790, 22, 22);
EC.add3DCamera(s6, 3.71, [505, 945, -1495], [575, 980, -1365]);

// =========================================================================
// SCENE 7 (19.66 - 26.10s): 3D Editorial — "tapi begitu alamat itu ketahuan punya lu..."
// Words: "tapi begitu alamat itu ketahuan punya lu" 19.66-21.76 / "misalnya lu pajang di bio" 21.94-23.34 /
// "semua riwayatnya ikut ketahuan." 23.56-25.58
// =========================================================================
var s7 = app.project.items.addComp("S7_Exposed", EC.W, EC.H, 1, 6.72, EC.FPS);
s7.motionBlur = true;
make3DBG(s7, fPaperCream);

var s7Tapi = make3DTxt(s7, "tapi begitu alamat itu", { x: 88, y: 274, size: 54, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED }, 0);
EC.animSnap(s7Tapi, 0.08, 0.18, -32, 0, 100);

var s7Semua = make3DTxt(s7, "SEMUA", { x: 88, y: 410, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, rot: -1.4 }, -12);
EC.animSnap(s7Semua, 3.98, 0.18, 0, 20, 100);
EC.addLineBoil(s7Semua, 2.8, 22, 10);

var s7Riwayat = make3DTxt(s7, "RIWAYATNYA", { x: 88, y: 540, size: 120, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -1.4 }, -12);
EC.animSnap(s7Riwayat, 4.20, 0.20, 0, 0, 122);
EC.addLineBoil(s7Riwayat, 3.0, 22, 10);

var s7Ikut = make3DTxt(s7, "ikut ketahuan.", { x: 88, y: 680, size: 84, font: "URW Bookman", style: "Light Italic", color: [0.14, 0.12, 0.11] }, 0);
EC.animSnap(s7Ikut, 4.90, 0.20, 0, 24, 100);

var s7Ledger = s7.layers.add(pLedger);
EC.addRostrumDrop3D(s7Ledger, 0.04, 0.38, [580, 1520, -340], [540, 1135, -110], 116, 98, 16, -4.5, false, -28);

var s7Bio = make3DTxt(s7, "misalnya lu pajang di bio", { x: 88, y: 1620, size: 44, style: "SemiBold", tracking: -10, color: EC.COLOR.MUTED }, 0);
EC.animSnap(s7Bio, 2.36, 0.20, 0, 12, 100);

EC.addForegroundScrap(s7, gScrapCream, 90, 1790, -16, 20);
EC.add3DCamera(s7, 6.72, [565, 955, -1480], [515, 965, -1385]);

// =========================================================================
// SCENE 8A (26.10 - 28.70s): 3D Optical Punch Beat — "Jadi Bitcoin itu bukan anonim, cuma samaran."
// Words: "Jadi Bitcoin itu bukan anonim, cuma samaran." 26.10-28.74
// =========================================================================
var s8a = app.project.items.addComp("S8A_Pseudonym", EC.W, EC.H, 1, 2.70, EC.FPS);
s8a.motionBlur = true;
var s8aBg = s8a.layers.addSolid(EC.COLOR.BLACK, "PureBlack", EC.W, EC.H, 1, 2.70);
EC.set3DPlane(s8aBg, EC.W / 2, EC.H / 2, 260, 135);

var s8aJadi = make3DTxt(s8a, "Jadi", { x: 540, y: 700, size: 120, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.CREAM, center: true }, 40);
EC.animSnap(s8aJadi, 0.0, 0.16, 0, 28, 92);
EC.addGlow(s8aJadi, 52, 40, 0.75);

var s8aBukan = make3DTxt(s8a, "BUKAN", { x: 540, y: 840, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.CREAM, center: true, rot: -1.5 }, -40);
EC.animSnap(s8aBukan, 1.02, 0.20, 0, 0, 120);

var s8aAnonim = make3DTxt(s8a, "ANONIM", { x: 540, y: 990, size: 170, style: "Bold", tracking: -55, color: EC.COLOR.ORANGE, center: true, rot: -1.5 }, -60);
EC.animSnap(s8aAnonim, 1.22, 0.20, 0, 0, 144);
EC.addGlow(s8aAnonim, 62, 54, 0.68);
EC.addLineBoil(s8aAnonim, 4.2, 20, 10);

var s8aUL = s8a.layers.add(gUnderline);
EC.set3DPlane(s8aUL, 540, 1100, -70, 100);
EC.animLinearReveal(s8aUL, 1.28, 1.62, 270);
EC.addLineBoil(s8aUL, 3.6, 18, 10);

var s8aSamaran = make3DTxt(s8a, "cuma samaran.", { x: 540, y: 1180, size: 96, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.LAVENDER, center: true }, 0);
EC.animSnap(s8aSamaran, 1.94, 0.20, 0, 28, 100);

var s8aStrobe = s8a.layers.addSolid(EC.COLOR.ORANGE, "Strobe", EC.W, EC.H, 1, 0.10);
s8aStrobe.property("Transform").property("Opacity").setValueAtTime(0, 75);
s8aStrobe.property("Transform").property("Opacity").setValueAtTime(0.08, 0);

// Fast 3D camera push-in through Z!
EC.add3DCamera(s8a, 2.70, [540, 960, -1520], [540, 960, -1260]);

// =========================================================================
// SCENE 8B (28.70 - 32.00s): 3D Finale — "Pernah cek alamat lu sendiri di explorer?"
// Words: "Pernah cek alamat lu sendiri di explorer?" 28.74-31.14
// =========================================================================
var s8b = app.project.items.addComp("S8B_CheckYours", EC.W, EC.H, 1, 3.30, EC.FPS);
s8b.motionBlur = true;
make3DBG(s8b, fPaperCream);

var s8bPernah = make3DTxt(s8b, "Pernah cek", { x: 88, y: 270, size: 58, style: "SemiBold", tracking: -20, color: EC.COLOR.MUTED }, 0);
EC.animSnap(s8bPernah, 0.04, 0.18, -32, 0, 100);

var s8bAlamat = make3DTxt(s8b, "ALAMAT LU?", { x: 88, y: 430, size: 150, style: "Bold", tracking: -55, color: EC.COLOR.INK, rot: -1.4 }, -12);
EC.animSnap(s8bAlamat, 1.14, 0.20, 0, 0, 122);
EC.addLineBoil(s8bAlamat, 3.0, 22, 10);

var s8bSendiri = make3DTxt(s8b, "sendiri di explorer?", { x: 88, y: 550, size: 88, font: "URW Bookman", style: "Light Italic", color: EC.COLOR.ORANGE, rot: -1.4 }, -12);
EC.animSnap(s8bSendiri, 1.56, 0.20, 0, 24, 100);
EC.addGlow(s8bSendiri, 56, 52, 0.85);

var s8bPhone = s8b.layers.add(pPhone);
EC.addRostrumDrop3D(s8bPhone, 0.04, 0.36, [580, 1520, -340], [540, 1135, -110], 116, 98, 16, -4.5, false, -28);

var s8bFoot = make3DTxt(s8b, "FACT · CRYPTO / 009", { x: 86, y: 1625, size: 28, style: "SemiBold", tracking: 110, color: [0.74, 0.72, 0.68] }, 0);
EC.animSnap(s8bFoot, 1.80, 0.20, 0, 12, 100);

EC.addForegroundScrap(s8b, gScrapOrg, 90, 1790, 19, 22);
EC.add3DCamera(s8b, 3.30, [505, 950, -1485], [565, 975, -1370], 0.36);

// =========================================================================
// MASTER COMP (1080x1920 @ 30fps, 32.00s) — 8 Varied Physical Transitions
// =========================================================================
var main = app.project.items.addComp("Main", EC.W, EC.H, 1, DUR, EC.FPS);
main.motionBlur = true;

var aLayer = main.layers.add(fAudio);
aLayer.startTime = 0;

var l8b = main.layers.add(s8b); l8b.startTime = 28.70; l8b.inPoint = 28.70; l8b.outPoint = 32.00;
var l8a = main.layers.add(s8a); l8a.startTime = 26.10; l8a.inPoint = 26.10; l8a.outPoint = 28.70;
var l7  = main.layers.add(s7);  l7.startTime  = 19.66; l7.inPoint  = 19.66; l7.outPoint  = 26.38;
var l6  = main.layers.add(s6);  l6.startTime  = 16.24; l6.inPoint  = 16.24; l6.outPoint  = 19.95;
var l5  = main.layers.add(s5);  l5.startTime  = 14.00; l5.inPoint  = 14.00; l5.outPoint  = 16.42;
var l4  = main.layers.add(s4);  l4.startTime  = 8.66;  l4.inPoint  = 8.66;  l4.outPoint  = 14.30;
var l3  = main.layers.add(s3);  l3.startTime  = 5.28;  l3.inPoint  = 5.28;  l3.outPoint  = 8.94;
var l2  = main.layers.add(s2);  l2.startTime  = 3.16;  l2.inPoint  = 3.16;  l2.outPoint  = 5.56;
var l1  = main.layers.add(s1);  l1.startTime  = 0.00;  l1.inPoint  = 0.00;  l1.outPoint  = 3.45;

// 1. 3D Page Curl (Scene 1 -> Scene 2)
EC.addPageCurl(l1, 3.16, 3.45, 128);
// 2. Analog Darkroom Film Burn (Scene 2 -> Scene 3)
EC.addFilmBurnOut(l2, 5.28, 5.56, 23);
// 3. Fast Radial Zoom Blur Punch (Scene 3 -> Scene 4)
EC.addRadialBlurOut(l3, 8.66, 8.94, 74);
// 4. Serrated Paper-Tear Reveal (Scene 5 opens) + Directional Whip (Scene 5 -> Scene 6)
EC.addPaperTearIn(l5, 14.00, 14.31);
EC.addWhipOut(l5, 16.24, 16.42, 0, 95);
l5.outPoint = 16.42;
// 5. 3D Page Curl (Scene 6 -> Scene 7)
EC.addPageCurl(l6, 19.66, 19.95, 132);
// 6. Fast Radial Zoom Blur Punch (Scene 7 -> Scene 8A)
EC.addRadialBlurOut(l7, 26.10, 26.38, 78);
// 7. Directional Whip (Scene 8A -> Scene 8B)
EC.addWhipOut(l8a, 28.70, 28.98, 90, 90);
l8a.outPoint = 28.98;

// Auto-contrasting FACT· Top Header Plates
EC.addHeaderSpan(main, gHeadDark,  0.00, 3.16);
EC.addHeaderSpan(main, gHeadLight, 3.16, 5.28);
EC.addHeaderSpan(main, gHeadDark,  5.28, 8.66);
EC.addHeaderSpan(main, gHeadLight, 8.66, 14.00);
EC.addHeaderSpan(main, gHeadDark,  14.00, 16.24);
EC.addHeaderSpan(main, gHeadLight, 16.24, 19.66);
EC.addHeaderSpan(main, gHeadDark,  19.66, 26.10);
EC.addHeaderSpan(main, gHeadLight, 26.10, 28.70);
EC.addHeaderSpan(main, gHeadDark,  28.70, 32.00);

// Global Master Film Look (Monochrome Film Grain + Rostrum Vignette)
EC.addFilmLook(main, DUR, 4.2, 0.24);

writeLn("SUCCESS: Built FACT_CRYPTO_009 EffectCraft 3D Cinema Stop-Motion project.");
