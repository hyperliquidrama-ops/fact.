# FACT_FINANCE_026 — REVIEW.md (Production Notes)

**Episode:** BI Rate 6%, Rupiah Kok Masih Lemah? · **Pilar:** Finance / 026
**Slot:** 11:00 WIB, Minggu 29 Nov 2026 · **Engine:** v8 Cinema-Collage (produksi v8 pertama setelah trial)
**Jadwal:** IG + TikTok via Buffer, YouTube manual (sesuai rencana 29 Nov)

## Materi
- **VO:** `VO_bi_rate.wav` dari user (Google AI Studio, Achird, Temperature 0.8) — 22,42 dtk raw → 18,99 dtk trimmed, 52 kata (Whisper small), kata terakhir berakhir 18,8 dtk.
- **Foto:** foto asli user (bukan AI) — `exchange.jpeg` → `assets/images/rate-board.jpg` (1536×2752, 9:16, 3,0 MB) dan `stock_exchange.jpeg` → `assets/images/trading-screen.jpg` (2752×1536, 16:9). Catatan: rate-board.jpg 3,0 MB melewati batas inline HyperFrames 2 MB (warning saja — snapshot + render jalan normal).
- **BGM:** repo-root `BG Music.mp3` (default).

## Build (shots.py, 6 shot, 21,34 dtk = VO 18,99 + tail 2,35)
- S01 cinema_hook (0,00–4,62) papan kurs + "rupiah masih melemah?" · S02 paper_intertitle (4,62–6,92) "Duitnya masuk, kok. / Rp23 triliun." · S03 spotlight_intro (6,92–10,36) "Surat Utang BI" · S04 photo_subtitle (10,36–14,40) layar bursa "Di pasar saham, asing masih jualan." · S05 paper_intertitle (14,40–17,12) "Jadi duitnya ada, / cuma nggak ke saham." · S06 spotlight_finale (17,12–21,34) "Makanya rupiahnya belum ketolong."
- **Perbaikan anchor vs Whisper:** `at="Duitnya masuk"` (bukan "Duitnya" — prefix "duit" tabrakan dengan "duit asinnya" di B1); subtitle cue "kemana" (Whisper: "kemana?", bukan "ke mana"); accent "triliun" (Whisper: "23 triliun", bukan "Rp23"); accent "nggak"; `at="Jadi duitnya"` (frasa 2 kata — "Jadi" saja tabrakan dengan "jadi 6%").
- **Mishearing Whisper (hanya di caption storyboard, bukan teks layar):** "duit asinnya", "23 triliun", "jangan pendek", "kesaham,".
- build.py: 6 shot, 11 SFX cue (0 real foley — semua sintetis, `FACT_hf_kit/sfx/` masih kosong).

## QA gate
- `hyperframes check`: 0 error, 0 warning.
- Storyboard (6 frame) diinspeksi: bersih — Frame 0 hidup, zona aman, tidak ada overlap/clipping; S04 subtitle terbaca di atas foto bursa.
- `snapshot --review`: selesai (review-beats/review-phone/review-seam).
- Verify pre-render: **PASS** (21,34 dtk, 7 scenes).
- Render: **6m40s**, `output/FACT_FINANCE_026.mp4` 68,8 MB, 21,37 dtk, 1080×1920, h264 + aac.
- Thumbnail: `output/thumbnail.png` dari frame 2,0 dtk + `thumbnail-preview.png` (360px).
- Spot-check frame render: 1,5 dtk hook tajam ("rupiah masih melemah?" + papan kurs); 5,5 dtk typewriter masih mengetik baris 1 — selesai sebelum 6,46 dtk per storyboard, bukan cacat; 17,3 dtk finale lengkap sejak onset "Makanya" (tidak ada blackout transisi — pelajaran 24 Nov terpenuhi). **PASS.**
- Verify final: **PASS** (21,34 dtk, 7 scenes).

## Penjadwalan (Buffer)
- Instagram: post `6b0b98f01a50ad40508c4c9e`, scheduled 11:00 WIB (dueAt 2026-11-29T04:00:00Z), thumbnailOffset 2500ms
- TikTok: post `6b0b98f11a50ad40508c4da5`, scheduled 11:00 WIB (dueAt 2026-11-29T04:00:00Z), thumbnailOffset 2500ms
- YouTube: manual oleh user (pakai `output/publish_kit.md`) — video: https://muse.ai/files/1275804012293700/1627915145774866/q6d5sr1mzbmmpzixyd9fnz5o/FACT_FINANCE_026.mp4 (berlaku s.d. 1 Des 2026 10:15 WIB) — **user konfirmasi sudah di-upload manual, 29 Nov 10:21 WIB**

## Catatan
- Durasi 21,34 dtk — di dalam sweet spot 22–26 dtk (sedikit di bawah, VO dipangkas 3,43 dtk dari jeda mati).
- Episode v8 pertama yang tayang; bandingkan ukuran file (68,8 MB vs v7 7–11 MB) saat upload.
