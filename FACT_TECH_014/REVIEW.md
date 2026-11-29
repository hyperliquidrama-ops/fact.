# FACT_TECH_014 — REVIEW.md (Production Notes)

**Episode:** Toilet Dijaga AI Tanpa Kamera · **Pilar:** TECH / 014
**Slot:** 15:00 WIB, Minggu 29 Nov 2026 · **Engine:** v8 Cinema-Collage
**Jadwal:** IG + TikTok + YouTube via Buffer (YT via Buffer OK hari ini per cap math)

## Materi
- **VO:** `toilet.wav` dari user (Google AI Studio, Achird, Temperature 0.8) — 26,93 dtk raw → 23,30 dtk trimmed, 58 kata (Whisper small), kata terakhir berakhir 23,14 dtk.
- **Foto:** foto asli user (bukan AI) — `Toilet.jpeg` → `assets/images/toilet-sensor.jpg` (1536×2752, 9:16, 2,7 MB) dan `Close_Sensor.jpeg` → `assets/images/sensor-closeup.jpg` (2752×1536, 16:9, 2,7 MB). Catatan: keduanya melewati batas inline HyperFrames 2 MB (warning saja — snapshot + render jalan normal).
- **BGM:** repo-root `BG Music.mp3` (default).

## Build (shots.py, 6 shot, 25,65 dtk = VO 23,30 + tail 2,35)
- S01 cinema_hook (0,00–4,68) koridor toilet + sensor + "tapi nggak ada kameranya?" · S02 paper_intertitle (4,68–8,96) "Mahasiswa UI bikin AiMAN-To — / dia dengar, bukan lihat." · S03 spotlight_intro (8,96–11,42) "Sensor Suara + Jarak" · S04 photo_subtitle (11,42–14,64) close-up sensor "pintu kebanting juga keras." · S05 paper_intertitle (14,64–17,12) "Makanya dia cek gerakan / di 64 zona." · S06 spotlight_finale (17,12–25,65) "sirene sama lampu strobo nyala, / manggil petugas." + sub "PRIVASI AMAN · TANPA REKAMAN WAJAH".
- **Perbaikan anchor vs Whisper:** `at="Masih suatu"` (Whisper salah dengar "Mahasiswa" → "Masih suatu"; frasa 2 kata, batas shot bersih di 4,68 dtk); `at="Sensor"` (9,04 dtk, kemunculan pertama); accent "64" (Whisper dengar "64", bukan "enam puluh empat"); `q_at="privasi"` (huruf kecil di words).
- **Mishearing Whisper (hanya di caption storyboard, bukan teks layar):** "Masih suatu UI, bikin AI mantu", "sirina" (= sirene).
- build.py: 6 shot, 11 SFX cue (0 real foley — semua sintetis, `FACT_hf_kit/sfx/` masih kosong).

## QA gate
- `hyperframes check`: ok True.
- Storyboard (6 frame) diinspeksi: bersih — Frame 0 hidup, zona aman, tidak ada overlap/clipping; subtitle hook "Terus dia ngawasin apa?" tertangkap sedang fade-in di frame sampel 3,74 dtk (muncul di 3,7 dtk, normal).
- `snapshot --review`: selesai (review-beats/review-phone/review-seam).
- Verify pre-render: **PASS** (25,65 dtk, 8 scenes).
- Render: **7m50s**, `output/FACT_TECH_014.mp4` 79,3 MB, 25,67 dtk, 1080×1920, h264 + aac.
- Thumbnail: `output/thumbnail.png` dari frame 2,0 dtk + `thumbnail-preview.png` (360px).
- Spot-check frame render: 1,5 dtk hook tajam ("tapi nggak ada kameranya?" + koridor + sensor terlihat); 7,5 dtk typewriter baru mengetik baris 1 — kedua baris lengkap sebelum 8,1 dtk per storyboard, bukan cacat; 17,3 dtk finale: lead "Kalau polanya bahaya," sudah terlihat sejak onset "Kalau" (tidak ada blackout transisi — pelajaran 24 Nov terpenuhi; baris-baris muncul mengikuti kata yang diucapkan, lengkap di frame storyboard 23,94 dtk). **PASS.**
- Verify final: **PASS** (25,65 dtk, 8 scenes).

## Penjadwalan (Buffer)
- YouTube: post `6b0b9c915e276ead9ff7ddc1`, scheduled 15:00 WIB (dueAt 2026-11-29T08:00:00Z)
- Instagram: post `6b0b9c935e276ead9ff7dfc1`, scheduled 15:00 WIB (dueAt 2026-11-29T08:00:00Z), thumbnailOffset 2500ms
- TikTok: post `6b0b9c956deb644351ffaaec`, scheduled 15:00 WIB (dueAt 2026-11-29T08:00:00Z), thumbnailOffset 2500ms
- Video: https://muse.ai/files/1275804012293700/2055976521617714/xvcdnr0n9ff0q4bt3mda3bf5/FACT_TECH_014.mp4 (berlaku s.d. 1 Des 2026 10:31 WIB)

## Catatan
- Durasi 25,65 dtk — di dalam sweet spot 22–26 dtk.
- Episode v8 kedua yang tayang hari ini; file 79,3 MB (v8: 68–79 MB vs v7 7–11 MB) — perhitungkan waktu upload Buffer.
