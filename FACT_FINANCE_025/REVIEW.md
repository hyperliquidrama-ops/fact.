# FACT_FINANCE_025 — Production Notes (v7 HyperFrames)

**Topik:** Prabowo: Rp386 Triliun Bocor, Beneran Hilang? (Finance / 025)
**Durasi video:** 27,49 dtk (VO trim 25,69 dtk; kata terakhir berakhir 25,52 dtk; hold 1,97 dtk) — sedikit di atas sweet spot 22–26 dtk, di bawah cap 28 dtk, TIDAK perlu --allow-long.
**VO:** 27,59 dtk mentah → 25,69 dtk (hemat 1,90 dtk). 54 kata naskah; Whisper small 57 kata (termasuk "rupiah" terpisah dari "Rp386" dan "triliun").
**BGM:** repo-root `BG Music.mp3` (sama seperti TECH_016), dinormalisasi via prepare_audio.

## Build (agy, 15,7 mnt, exit 0)
- 4 scene (`scene1_hook` 0,00–7,68 · `scene2_kalau` 7,68–14,28 · `scene3_harga` 14,28–20,28 · `scene4_tutup` 20,28–27,49) + `index.html` + `sfx_cues.json` (16 cue, +0,03 dtk) + `sfx_layer.wav` (27,49 dtk).
- Onset kata (Whisper small, timeline trim): B1 0,00–7,58 · B2 7,80–14,14 · B3 14,34–20,12 · B4 20,42–25,52. Cut dikunci ke onset terukur (bukan interval bulat). Kata kunci: "386," 0,60–2,20 · "30" 9,36–9,72 · "15" 16,52–16,76 · "dulu?" 25,40–25,52.
- QA agy: check 0 error (contrast 58/58), snapshot review, verify pre-render PASS; 3 warning craft + 3 polesan minor diperbaiki di pass kedua.

## QA gate independen (Muse) — PASS
- `hyperframes check --json`: ok true, 0 error di semua seksi; 27 layout warning = `outside_safe_zone` dari preset TikTok/Reels/Shorts yang lebih sempit (semua elemen di dalam zona AGENTS.md, 0 clipping/overlap).
- `verify_hf_episode.py --stage pre-render`: PASS, exit 0 (hanya WARN durasi 27,49 dtk).
- Inspeksi visual review-beats.jpg + review-phone.jpg: Frame 0 hidup, bar 30% proporsional (3 dari 10 kolom), 15 label harga teal→putih→oranye, teks ≥30px di zona aman, tidak ada overlap.
- Spot-check mp4 render di onset kata: f1.40 ("386," — headline crisp) ✓ · f9.50 ("30" — bar sedang terisi, label "30%" + "← ASUMSI BOCOR" mendarat ~10,88 dtk, koreografi reveal) ✓ · f16.60 ("15" — "15 HARGA" masih gelap, mid-reveal) · f17.50 (final state: "15 HARGA" oranye terang + 15 label harga lengkap) ✓ · f26.50 (final hold: kedua kartu rangkuman + "APANYA YANG HARUS DIBENERIN DULU?") ✓.

## Render
- 2m28s, `output/FACT_FINANCE_025.mp4`, 7,5 MB (7.835.521 byte), 27,50 dtk, 1080×1920 @30fps, h264 + aac, 825 frame. Env: `TMPDIR=~/workspace/tmp/hf-tmp` + `HYPERFRAMES_CACHE_DIR=/root/.cache/hyperframes`.
- Thumbnail: `make_thumbnail.py --at 0.2` → `output/thumbnail.png` + `output/thumbnail-preview.png` (headline terbaca, center-safe).

## Verify final
- `verify_hf_episode.py --stage final`: PASS, exit 0 (setelah REVIEW.md + publish_kit.md ditulis).

## Penjadwalan
- Buffer IG/TT/YT jam 15:00, thumbnailOffset 2500 ms (IG/TT). **Post ID: (diisi setelah penjadwalan).**
- **YT 15:00 berisiko:** Bank AI YT terkirim 27 Nov 15:00 (tepat 24 jam sebelum slot ini) + Nvidia YT terkirim 27 Nov 19:00 (20 jam sebelum) masih di dalam jendela bergulir 24 jam — YT bisa ditolak saat penjadwalan (LimitReachedError) atau gagal saat kirim seperti TECH_016 jam 11:00. Coba Buffer dulu; kalau ditolak/gagal, serahkan manual kit ke user.
