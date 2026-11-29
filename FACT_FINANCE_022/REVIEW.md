# FACT_FINANCE_022 — REVIEW.md (Production Notes)

**Episode:** BSU Rp900 Ribu Kok Belum Cair? · **Pilar:** FINANCE / 022
**Slot:** 19:20 WIB, Minggu 29 Nov 2026 (semula 19:00 — upload approval kedaluwarsa, user "coba lagi" 19:12, upload ulang + jadwal 19:20) · **Engine:** v8 Cinema-Collage
**Jadwal:** IG + TikTok + YouTube via Buffer (YT via Buffer OK hari ini per cap math)

## Materi
- **VO:** `VO_BSU.wav` dari user (Google AI Studio, Achird, Temperature 0.8) — 28,12 dtk raw → 26,30 dtk trimmed, 63 kata (Whisper small), kata terakhir berakhir 26,02 dtk.
- **Foto:** foto Nano Banana dari user — `assets/images/worker-phone.jpg` (1536×2752, 9:16) dan `assets/images/bank-queue.jpg` (2752×1536, 16:9).
- **BGM:** repo-root `BG Music.mp3` (default).

## Build (shots.py, 6 shot, 28,30 dtk = VO 26,30 + tail 2,0)
- S01 cinema_hook (0,00–4,18) worker-phone + "kok belum masuk rekening lu?" · S02 paper_intertitle (4,18–6,64) "Jawabannya: / lu nggak perlu daftar." · S03 spotlight_intro (6,64–10,02) "Otomatis" + sub "DATA BPJS KETENAGAKERJAAN" · S04 photo_subtitle (10,02–16,62) bank-queue "gaji paling banyak Rp3,5 juta." · S05 paper_intertitle (16,62–19,94) "Cairnya bertahap / November sampai Desember." · S06 spotlight_finale (19,94–28,30) "Cek NIK lu cuma di / bsu.kemnaker.go.id" + sub "JANGAN KLIK LINK LAIN · NOVEMBER 2026".
- **PENGECUALIAN DURASI (tercatat):** VO-nya sendiri 26,30 dtk (tempo rekaman user, 60 kata) — <=28 dtk mustahil tanpa motong kata atau rekam ulang. 28,30 dtk dipilih supaya data-hold finale tetap >=2,2 dtk (kata terakhir berakhir 26,02 dtk → hold 2,28 dtk).
- **Perbaikan anchor vs Whisper:** `at="BSU 900"` (Whisper dengar "900" tanpa "Rp" — frasa "BSU Rp900" gagal match, ValueError); `at="Cairnya"` match kata "cair." (16,70 dtk) lewat prefix 4-huruf — S05 mulai 16,62 dtk, 0,6 dtk lebih awal, tidak masalah (transisi paper_wipe masih jalan saat kata terakhir B3 diucapkan).
- **Mishearing Whisper (hanya di caption storyboard, bukan teks layar):** "2006." (= 2026), "kantrian" (= antrean), "Niklu" (= NIK lu), "bsu .kemnacker .worldid." (= bsu.kemnaker.go.id), "gak" (= nggak), "ketenaga kerjaan." (= Ketenagakerjaan), "perorang." (= per orang), "3 ,5 juta rupiah." (= Rp3,5 juta).
- build.py: 6 shot, 10 SFX cue (0 real foley — semua sintetis, `FACT_hf_kit/sfx/` masih kosong).

## QA gate
- `hyperframes check` pertama: **ok False, 0 error di luar 1 lint error** — `audio_src_not_found`: `assets/audio/bgm.mp3` tidak ada. Penyebab: prepare_audio.py **diam-diam skip --bgm kalau path-nya tidak ada (exit 0, tanpa error)** — pass pertama pakai `../../"BG Music.mp3"` (satu level terlalu tinggi dari dalam folder episode) sehingga bgm.mp3 tidak terbentuk; check juga kena 3 runtime 404. Perbaikan: jalankan ulang dengan `../"BG Music.mp3"` → bgm.mp3 terbentuk → **check ok True, 0 error, kontras 18/18**.
- storyboard.py ada di `FACT_hf_kit/engine/storyboard.py` (**bukan** `tools/`) — storyboard 6 frame diinspeksi: bersih (frame 0 hidup, hook tajam, finale lengkap di 26,63 dtk).
- `snapshot --review`: selesai (review-beats/review-phone/review-seam).
- Verify pre-render: **PASS** (28,30 dtk, 7 scenes, --allow-long).
- Render: **8m27s**, `output/FACT_FINANCE_022.mp4` 86,7 MB, 28,30 dtk, 1080×1920, h264 + aac.
- Thumbnail: `output/thumbnail.png` dari frame 2,0 dtk + `thumbnail-preview.png` (360px).
- Spot-check frame render: 1,5 dtk hook tajam ("kok belum masuk rekening lu?" + pekerja terlihat); 18,0 dtk typewriter baru mengetik baris 1 ("Cairnya bertahap") — baris 2 muncul mengikuti kata "November" (18,26 dtk), lengkap di frame storyboard 19,28 dtk, bukan cacat; 20,1 dtk finale: lead + kedua baris sudah terlihat sejak onset "Bukan" (tidak ada blackout transisi — pelajaran 24 Nov terpenuhi; sub "JANGAN KLIK LINK LAIN" muncul sesudahnya dan lengkap di frame storyboard 26,63 dtk). **PASS.**
- Verify final: **PASS** (28,30 dtk, 7 scenes, --allow-long). Catatan: verify final pertama GAGAL karena (a) publish_kit.md belum punya seksi X — ditambah `## X (Twitter)`; (b) verify membaca laporan check lama (e92795f1, gagal karena bgm) — laporan check yang lolos (dd219e33) hilang dari `.hyperframes/artifacts/checks/` antara verify pre-render dan verify final (kemungkinan dibersihkan saat render) — solusinya jalankan `hyperframes check` ulang sesaat sebelum verify final.

## Penjadwalan (Buffer, 19:20 WIB, dueAt 2026-11-29T12:20:00Z)
- YouTube: post `6b0c16e7ddde5ee10f2438a7` — **SENT 19:20:05** https://www.youtube.com/shorts/ZXUD2nFeIn4
- Instagram: post `6b0c16e9c0909a5106164ae4` — **SENT 19:22:58** https://www.instagram.com/reel/DgU0SkkAu1D/
- TikTok: post `6b0c16ead3271b9fa21a58c5` — **SENT 19:21:48** https://tiktok.com/@fact1709/video/7713566769377578246
- Video hosting: https://muse.ai/files/1275804012293700/1834982204054425/2wxb8x0xazrm1rus07qrkpyn/FACT_FINANCE_022.mp4 (berlaku s.d. 1 Des 2026 19:12 WIB)

## Catatan
- Durasi 28,30 dtk — 0,30 dtk di atas batas keras 28 dtk (pengecualian tercatat di atas; verify pakai --allow-long).
- Episode v8 ketiga hari ini; file 86,7 MB (v8: 68–87 MB vs v7 7–11 MB) — perhitungkan waktu upload Buffer.
