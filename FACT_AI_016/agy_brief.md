# Brief agy — FACT_AI_016 (AS Batasi Cip AI, Indonesia Masuk Daftar)

- **Episode**: `FACT_AI_016`, pilar AI, slot 19:00 WIB Selasa 2026-11-24
- **Durasi LOCK: 43,5 dtk** @ 30fps (1305 frame), 1080×1920. VO `assets/vo.wav` 42,88 dtk (tidak di-trim — jeda antar blok + daftar 5 negara itu pacing natural, jangan dipercepat). Kata terakhir berakhir 42,58 dtk. BGM `assets/bgm.mp3` (reuse).
- **Naskah**: `script.md` (4 blok, ~93 kata). Review + sumber: `review.md`. VO-studio: `vo-studio.md`.
- **Props (6 tipe BARU, sudah di-cutout + tactile kit jadi)**: `assets/props/` — gpu-chip, license-stamp (stempel LISENSI + bantalan merah), shipping-crate (FRAGILE EXPORT), datacenter-rack, export-document (dokumen lisensi + segel merah), globe-pins (globe + 5 pin merah). Semua sticker `*-sticker.png` sudah ada; cutouts_verify.png bersih. JANGAN pakai prop episode lain.

## Whisper BASE word anchors (detik — potongan scene + snap teks HARUS di awal kata ini, bukan interval bulat)
Indonesia 0.00 · daftar 0.76 · Bukan 3.46 · kirim 4.88 · wajib 6.98 · izin 7.46 · Aturannya 8.96 · 16 9.64 · November 9.84 · berlaku 10.28 · 19 10.96 · November 11.30 · Lima 12.30 · negara 12.56 · Indonesia 13.70 · Malaysia 14.62 · Singapura 15.50 · Thailand 16.34 · Brazil 17.06 · Alasannya 17.92 · Amerika 18.54 · khawatir 18.84 · China 20.28 · Aturannya 21.54 · data 22.46 · center 22.60 · nyawain 23.22 · komputasi 23.58 · gede 24.06 · perusahaan 24.48 · China 24.84 · Analis 25.84 · mengaitkannya 26.20 · kasus 26.98 · Megaspeed 27.38–27.68 · Jakarta 28.36 · GPU 29.96 · Nvidia 30.20 · kasusnya 31.26 · belum 31.56 · tuntas 31.68 · Ini 33.02 · bukan 33.26 · larangan 33.48 · total 33.76 · izin 34.60 · masih 34.86 · diajukan 35.20 · pembeli 36.18 · Amerika 36.50 · dikecualikan 37.58 · Tapi 38.08 · jalan 38.32 · Indonesia 38.56 · hub 39.14 · data 39.32 · center 39.48 · Pemerintah 41.26 · lagi 41.64 · dampaknya 42.14

## Angka eksak di layar (JANGAN ubah)
- **5 NEGARA** wajib lisensi: Indonesia, Malaysia, Singapura, Thailand, Brasil
- **16 NOV 2026** diumumkan → **19 NOV 2026** berlaku (Federal Register, RIN 0694-AK50)
- **12 JT TPP** — batas komputasi jarak jauh ke perusahaan China / grup D:5
- **90 HARI** masa transisi data center yang sudah melayani
- **19 JAN 2027** batas komentar publik

## Aturan keras
- **JANGAN sebut ini larangan total / ban.** VO sudah tegas "bukan larangan total". Stempel visual harus "WAJIB LISENSI", bukan "DILARANG".
- **Kaitan Megaspeed = penilaian analis, kasus BELUM tuntas.** Teks layar: "ANALIS MENGKAITKAN" + "KASUS BELUM TUNTAS". Jangan tulis Indonesia "terbukti" mengalihkan chip.
- 12–14 scene (durasi 43,5 dtk — jangan tahan satu layout >4,5 dtk; daftar 5 negara 12,30–17,06 dtk perlu 2 scene / layout bertahap).
- Frame 0 (t=0,05 dtk) sudah ada headline tebal + prop. **Cover/thumbnail: headline + prop utama di pita tengah vertikal (~60% tengah) — grid profil IG/TikTok memotong 9:16 jadi 3:4, jadi jangan nempel atas/bawah.**
- Pure-CPU safe: tanpa `ec.blur.cameralens` (Gaussian blur saja). Baseline-gap teks ≥ ~1,9× cap height font kecil. `ParagraphJustification` sudah diatur internal oleh `EC.addTxt`.
- Satu adegan kunci: chip GPU dengan stempel "WAJIB LISENSI", lalu globe dengan 5 negara disorot + panah ke China dipalang.

## Deliverables (HANYA di dalam `FACT_AI_016/`, tanpa full render, tanpa commit)
1. `episode.jsx` + `episode.ecproj` (12–14 comp: 11–13 scene + Main, 0 cameralens)
2. `sfx_cues.json` (episode-spesifik, kunci ke transisi scene)
3. `assets/master-audio.wav` via `../FACT_ec_kit/tools/make_audio.py --vo assets/vo.wav --bgm assets/bgm.mp3 --cues sfx_cues.json --duration 43.5 --out assets/master-audio.wav` — HARUS tepat 43,50 dtk (cek ffprobe)
4. QA: `../FACT_ec_kit/tools/render_episode.py --script episode.jsx --project episode.ecproj --out-dir output --qa --duration 43.5 --slug FACT_AI_016` → `output/qa_sheet.jpg`, `output/thumbnail.png`, `output/thumbnail-preview.png`
5. `../FACT_ec_kit/tools/verify_episode.py --ep FACT_AI_016 --stage pre-render` (JALANKAN DARI REPO ROOT `~/workspace/fact`) — HARUS exit 0
6. `output/publish_kit.md` — X (0 hashtag), IG Reels, TikTok, YouTube Shorts. Judul YT: "AS Batasi Chip AI, Indonesia Masuk Daftar" (42 karakter). Deskripsi YT sebut 5 negara + 16/19 Nov + bukan larangan total.
