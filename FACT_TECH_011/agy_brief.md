# Brief agy — FACT_TECH_011 (19 ribu kanal YouTube dihapus Google)

## REVISI (2026-11-22 ~11:27, atas permintaan user — episode v1 sudah jadi,
## verify pre-render PASS, tapi user minta ganti 3 prop yang jenis bendanya
## mirip episode 010)
- JANGAN pakai: stamp-dihapus, magnifier-network, laptop-search (file mentah
  + stikernya SUDAH DIHAPUS dari assets/).
- Prop BARU (sudah di-cutout + terverifikasi di cutouts_verify.png):
  paper-shredder (mesin penghancur kertas, ganti stempel "DIHAPUS"),
  corkboard-network (papan gabus + kartu putih + benang merah, ganti kaca
  pembesar), clipboard-channel-list (papan klip kayu + lembar daftar kanal,
  ganti laptop).
- Prop LAMA yang tetap dipakai: komdigi-letter, email-envelope,
  youtube-studio-phone.
- Tulis ULANG episode.jsx + sfx_cues.json + master-audio.wav + episode.ecproj
  + output QA dari nol (file lama masih ada tapi referensi stiker lamanya
  sudah tidak valid). Cue SFX stempel ("stamp slam") diganti cue shredder.
- Scene plan baru (anchor kata TETAP sama seperti di bawah):
  S1A Hook 0,00–5,08: clipboard-channel-list, "19 RIBU KANAL DIHAPUS?" +
  snap "19.372" di ~0,90.
  S1B TigaBulan 3,16–5,82: paper-shredder, "TIGA BULAN." + Jul 6.888 /
  Agu 10.134 / Sep 2.350 + "Kok bisa?".
  S2 BergerakBareng 5,82–8,46: corkboard-network, "BERGERAK BARENG".
  S3 MujiNyerang 8,40–11,82: corkboard-network, "MUJI PEMERINTAH" /
  "NYERANG PENGKRITIK".
  S4 Ditindak 11,82–15,58: paper-shredder (drop + shred), "BUKAN
  PENDAPATNYA" / "GERAKANNYA YANG TERKOORDINASI".
  S5 Komdigi 15,52–18,22: komdigi-letter, "KOMDIGI MANGGIL GOOGLE" /
  "19 NOVEMBER".
  S6A Metode 18,22–21,26: corkboard-network, "GIMANA CARA DETEKSINYA?".
  S6B Akurasi 21,26–24,52: paper-shredder atau komdigi-letter, "SEBERAPA
  AKURAT?" / "MESIN ATAU MANUSIA".
  S7 GoogleSendiri 24,46–28,18: clipboard-channel-list, "NGGAK NYEBUT
  OPERATORNYA" / "BELUM JAWAB".
  S8A CekEmail 28,18–31,42: email-envelope, "CEK EMAIL DARI YOUTUBE.".
  S8B Banding 31,42–34,00: youtube-studio-phone, "BANDING LEWAT YOUTUBE
  STUDIO."
  Jangan ada satu prop yang muncul di >3 scene berturut-turut.

Buat episode v5 EffectCraft lengkap di `FACT_TECH_011/` (repo `~/workspace/fact`).
JANGAN sentuh file di luar `FACT_TECH_011/`. JANGAN full render, JANGAN commit.

## Sumber
- Naskah final: `FACT_TECH_011/script.md` (84 kata, 5 beat) + review fakta:
  `FACT_TECH_011/review.md`. Baca keduanya dulu.
- VO: `FACT_TECH_011/assets/vo.wav` — 33,28 dtk, TANPA trim (6 jeda >0,40 dtk,
  semuanya jeda antar-kalimat yang alami). BGM: `FACT_TECH_011/assets/bgm.mp3`
  (the_gentle_reveal, reuse yang sudah disetujui user).
- Word timestamps Whisper (tiny + base): `FACT_TECH_011/vo_words_011.json` dan
  `vo_words_011_base.json`. Pakai model **base** sebagai acuan utama.
- Durasi episode di-lock **34,0 dtk**.

## Aturan keras (AGENTS.md v5)
- 8–12 scene, 1,5–3,5 dtk/scene, jangan ada hold statis >4,5 dtk.
- SEMUA potongan scene + snap teks HARUS di awal kata Whisper (bukan interval
  bulat, bukan tebakan tempo). Daftar anchor di bawah.
- Transisi BERVARIASI antar scene (Page Curl, Film Burn, Paper Tear, Radial
  Blur, Whip — jangan pakai pola yang sama berulang).
- JANGAN pakai `ec.blur.cameralens` (lambat di CPU). Gaussian DOF saja.
- `EC.addTxt` `y` itu BASELINE: glyph menjulur ke atas ~0,75x fontSize. Jaga
  jarak baseline >= ~1,9x cap height font yang lebih kecil. ParagraphJustification
  lewat helper EC (sudah di-set di ec_lib.jsx).
- Frame 0 (t=0,05 dtk) HARUS sudah ada headline tebal + prop. Cover =
  frame hero paling tajam, bukan teks polos.
- Angka di layar HANYA: 19.372, 19 RIBU, 6.888, 10.134, 2.350, 19 November.
  JANGAN klaim pemerintah mengoperasikan/membiayai kanal itu. JANGAN klaim
  semua kanal pro-pemerintah dihapus. JANGAN klaim angka penonton.
- Props (sudah jadi, di `assets/props/`, semua `*-sticker.png` terverifikasi
  — lihat REVISI di atas): paper-shredder, corkboard-network,
  clipboard-channel-list, komdigi-letter (surat resmi + segel lilin),
  youtube-studio-phone (HP dashboard + banner merah), email-envelope
  (amplop + segel lilin).
  Tactile kit sudah jadi (`assets/paper-cream.png`, `paper-dark.png`, `fx-*.png`).

## Anchor kata (model base, detik)
- Hook 0,00–5,08: Google 0,00, hapus 0,36, "19 ribu" ~0,82–2,12 (frasa angka;
  Whisper salah dengar jadi "11.2"/"9.10.000" — itu noise ASR, TTS membaca
  naskah "19 ribu" apa adanya; teks layar pakai "19.372" / "19 RIBU"),
  cuma 3,16, dalam 3,36, 3 (bulan) 3,60, Kok bisa? 4,66–5,08.
- Penjelasan 5,82–15,08: Soalnya 5,82, Google 6,12, bilang 6,32, ribuan 6,66,
  kanal 7,04, itu 7,32, bergerak 7,50, bareng 7,84, isinya 8,46, muji 8,70,
  pemerintah 9,04, terus 9,74, nyerang 9,84, yang 10,22, mengkritik 10,40,
  pemerintah 10,82, Yang 11,82, ditindak 12,06, bukan 12,50, pendapatnya
  12,70, tapi 13,58, gerakannya 13,76, yang 14,30, terkoordinasi 14,46.
- Komdigi 15,58–24,08: Tapi 15,58, Komdigi 15,94, manggil 16,18, Google
  16,52, tanggal 16,76, 19 17,06, November 17,32, minta 18,22, dibuka 18,54,
  metode 18,84, Gimana 19,76, cara 20,06, deteksinya 20,32, Seberapa 21,26,
  akurat 21,56, Mesin 22,50, atau 22,78, manusia 23,02, mutusin 23,52.
- Google sendiri 24,52–27,68: Google 24,52, sendiri 24,66, nggak nyebut
  24,96, siapa 25,40, operatornya 25,72, dan 26,60, belum 26,68, jawab
  26,86, sampai 27,18, sekarang 27,42.
- Penutup 28,18–33,18: Jadi 28,18, kalau 28,82, kanal 28,92, tiba-tiba
  29,24, hilang 29,64, cek 30,30, email 30,42, dari 30,64, YouTube 30,84,
  Terus 31,42, ajukan 31,64, banding 31,98, lewat 32,40, YouTube 32,60,
  Studio 32,76–33,10.

## Rencana scene — lihat "Scene plan baru" di bagian REVISI di atas (yang
## lama sudah tidak berlaku: stempel, kaca pembesar, dan laptop sudah diganti).

## Deliverable (semua di dalam FACT_TECH_011/)
1. `episode.jsx` (DUR 34,0) — 8–12 scene sesuai anchor di atas.
2. `sfx_cues.json` — cue foley khusus episode ini, sinkron ke transisi &
   stamp (jangan reuse timestamp episode lain).
3. `assets/master-audio.wav` — via `FACT_ec_kit/tools/make_audio.py --vo
   assets/vo.wav --bgm assets/bgm.mp3 --cues sfx_cues.json --duration 34.0
   --out assets/master-audio.wav` (VO loudnorm I=-16, BGM sidechain, foley).
4. `episode.ecproj` + `output/qa_sheet.jpg` + `output/thumbnail.png` +
   `output/thumbnail-preview.png` — via `FACT_ec_kit/tools/render_episode.py
   --script episode.jsx --project episode.ecproj --out-dir output --qa
   --duration 34.0` (tanpa --gpu; cover-time default 1,45).
5. `python3 FACT_ec_kit/tools/verify_episode.py --ep FACT_TECH_011 --stage
   pre-render` HARUS exit 0. Kalau gagal, perbaiki sampai lolos.
6. Cek sendiri QA sheet: tiap frame harus cocok dengan kata yang diucapkan
   di timestamp itu; tidak ada teks bertabrakan. Laporkan hasil akhirnya
   (jumlah scene, daftar transisi, hasil verify, masalah yang ketemu).
