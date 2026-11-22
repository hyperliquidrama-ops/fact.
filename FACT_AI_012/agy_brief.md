# Brief agy — FACT_AI_012 (struk palsu buatan AI)

Buat episode v5 EffectCraft lengkap di `FACT_AI_012/` (repo `~/workspace/fact`).
JANGAN sentuh file di luar `FACT_AI_012/`. JANGAN full render, JANGAN commit.

## Naskah (81 kata, `script.md` — pakai persis, jangan ubah kata)
AI sekarang bisa bikin struk palsu, cuma dalam hitungan detik. Kelihatan asli
banget. Soalnya AI tuh nebak angka yang paling masuk akal, bukan baca beneran,
struk yang dia bikin bisa rapi semua. Nama toko, tanggal, pajak, padahal nggak
pernah ada transaksinya. Data AppZen, dari struk palsu yang ketangkap
September 2025, 14 persen itu buatan AI. Tahun sebelumnya, 0 persen. Jadi
sebelum lo percaya sama satu struk, cek angka kecilnya: subtotal ditambah
pajak harus sama dengan total. Kalau nggak cocok, jangan dipakai.

## Fakta + batas klaim (dari `review.md`)
- AppZen via FT Okt 2025: struk palsu buatan AI ~14% dari dokumen penipuan
  yang ketangkep Sep 2025, vs 0% di 2024. 14% = sampel enterprise AppZen
  yang ke-flag, BUKAN 14% dari semua struk.
- Ramp: >$1 jt tagihan palsu dalam 90 hari (bukti pendukung, tidak di VO).
- Jangan klaim semua AI reader nebak angka; "AI nebak angka" = perilaku
  model vision saat mengekstrak angka (optimasi plausibilitas, bukan akurasi).
- Teks layar: "14%", "0%", "2025", "AppZen", "SUBTOTAL".

## VO + anchor kata (Whisper BASE, `vo_words_012_base.json`)
- `assets/vo.wav` (user, 33,16 dtk, tanpa trim) + `assets/bgm.mp3`
  (`the_gentle_reveal.mp3`, reuse). **Durasi di-lock 33,5 dtk.**
- Anchor: AI 0,00 / bikin 0,98 / struk 1,28 / palsu 1,50 / cuma 2,44 /
  hitungan 2,76 / detik 3,12 / Kelihatan 4,10 / asli 4,56 / banget 5,18 /
  Soalnya 6,08 / AI 6,58 / nebak 7,16 / angka 7,54 / paling 7,94 / masuk
  8,14 / akal 8,36 / bukan 9,02 / baca 9,14 / beneran 9,36 / struk 10,38 /
  bikin 10,96 / rapi 11,48 / semua 11,74 / nama 12,30 / Toko 12,38 /
  Tanggal 13,14 / Pajak 13,80 / Padahal 14,58 / transaksinya 15,62 / Data
  17,00 / AppZen ~17,30 / dari 17,84 / struk 18,32 / palsu 18,60 /
  ketangkap 19,12 / September 19,42 / 2025 19,78 / 14 20,98 / persen
  21,34 / buatan 21,96 / AI 22,24 / tahun 23,02 / sebelumnya 23,18 / 0
  23,60 / persen 23,82 / Jadi 24,76 / sebelum 25,08 / percaya 25,70 /
  struk 26,60 / cek 27,26 / angka 27,32 / kecilnya 27,56 / Subtotal 28,00 /
  ditambah 28,94 / Pajak 29,30 / harus 29,64 / sama 29,94 / total 30,44 /
  Kalau 31,20 / cocok 31,56 / jangan 32,22 / dipakai 32,56.
- **SEMUA potongan scene + snap teks di awal kata Whisper di atas — jangan
  pakai interval bulat atau estimasi tempo.**

## Props (6, BARU — di `assets/props/`, semua `*-sticker.png`)
- receipt-roll (struk kertas panjang menggulung), receipt-printer (printer
  termal mengeluarkan struk), calculator (kalkulator), pos-terminal
  (mesin kasir / terminal kartu), wallet-cash (dompet + uang kertas),
  percent-14-card (kartu kertas "14%").
- **PENTING — jangan pakai benda yang sudah dipakai episode 010/011:**
  stempel, kaca pembesar, laptop, HP, shredder, papan gabus benang merah,
  papan klip. Prop di atas semuanya beda jenis benda dari 010 dan 011.
- Tactile kit: `python3 ../FACT_ec_kit/tools/make_tactile_kit.py --out
  FACT_AI_012/assets --tag "AI / 012"` (sudah jadi? cek dulu; kalau belum,
  jalankan).

## Aturan keras
- 8–12 scene untuk 33,5 dtk (1,5–3,5 dtk/scene, jangan tahan >4,5 dtk).
- Frame 0 (t=0,05 dtk) sudah tampil headline tebal + prop. Jangan ada
  subtitle box bawah / footer. Header plate minimal saja.
- Angka di layar HANYA: "14%", "0%", "2025", "SUBTOTAL", "AppZen".
- `EC.addTxt` y = BASELINE (glyph naik ~0,75× fontSize dari y); jaga jarak
  baseline ≥ ~1,9× tinggi huruf font yang lebih kecil. Jangan tulis
  `ParagraphJustification` manual (sudah di-set internal oleh `EC.addTxt`).
- JANGAN pakai `ec.blur.cameralens` (lambat di CPU). Gaussian DOF saja.
- Transisi bervariasi (≥8 pola berbeda), latar cream/dark bergantian,
  jangan ada satu prop di >3 scene berturut-turut.

## Rencana scene (saran, 8 scene — boleh sesuaikan asal anchor tetap)
- S1_Hook 0,00–5,48: receipt-printer, "STRUK PALSU DARI AI?" + snap
  "HITUNGAN DETIK" di ~2,76.
- S2_NebakAngka 6,08–9,80: calculator, "AI NEBAK ANGKA" / "BUKAN BACA
  BENERAN".
- S3_RapiSemua 10,38–16,18: receipt-roll, "RAPI SEMUA" / "NAMA TOKO,
  TANGGAL, PAJAK" / "NGGAK PERNAH ADA TRANSAKSINYA".
- S4_DataAppZen 17,00–22,46: percent-14-card, "DATA APPZEN" / "14%" /
  "SEPTEMBER 2025".
- S5_NolPersen 23,02–24,28: percent-14-card, "TAHUN SEBELUMNYA: 0%".
- S6_CekAngka 24,76–28,00: calculator, "CEK ANGKA KECILNYA".
- S7_Subtotal 28,00–30,72: receipt-roll, "SUBTOTAL + PAJAK = TOTAL".
- S8_Penutup 31,20–33,50: wallet-cash, "KALAU NGGAK COCOK, JANGAN DIPAKAI."

## Deliverable (cek ulang sebelum selesai)
1. `episode.jsx` (≥7 `addComp()`, 8–12 scene + `Main`, 3D multi-plane
   parallax, line boil 10fps, stepped snap 12fps, film look global,
   CPU-safe), `episode.ecproj`, `sfx_cues.json` (cue foley khusus episode
   ini, sinkron ke transisi & snap — jangan reuse timestamp episode lain),
   `assets/master-audio.wav` (VO loudnorm I=-16 tanpa trim + BGM sidechain
   duck + foley dari sfx_cues.json, durasi 33,5 dtk).
2. `output/qa_sheet.jpg` + `output/thumbnail.png` +
   `output/thumbnail-preview.png` via:
   `python3 ../FACT_ec_kit/tools/render_episode.py --script episode.jsx
   --project episode.ecproj --out-dir output --qa --duration 33.5 --slug
   FACT_AI_012` (dari dalam `FACT_AI_012/`, tanpa --gpu).
3. `python3 ../FACT_ec_kit/tools/verify_episode.py --ep FACT_AI_012 --stage
   pre-render` harus exit 0. Perbaiki sampai lolos.
4. Inspeksi visual QA sheet + thumbnail-preview sendiri: cek tiap frame
   lawan kata Whisper di timestamp-nya, cek teks tidak bertabrakan,
   thumbnail kebaca di ukuran grid. Perbaiki cacat yang ketemu, rebuild QA,
   verify ulang.
5. JANGAN full render. JANGAN commit. Laporan singkat: scene, prop,
   transisi, hasil verify, dan apa yang diperbaiki saat QA.
