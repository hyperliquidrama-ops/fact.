# FACT_TECH_016 — REVIEW (Production Notes)

**Episode:** "Cek Bansos Lewat WA Kok Sibuk Terus?" (Lapor Minsos) · Tech / 016
**Tanggal tayang:** Sabtu 28 Nov 2026, slot 11:00 WIB · **Durasi video:** 30,47 dtk (VO trim 28,67 dtk + tail hold ~1,8 dtk)
**Status:** Render selesai, publish kit siap, menunggu penjadwalan Buffer.

## Durasi (--allow-long)
VO mentah 30,94 dtk → trim jeda 28,67 dtk → video 30,47 dtk. Melebihi target v7 (22–26 dtk) dan batas keras ≤28 dtk. **User menyetujui lanjut 30 detik (28 Nov ~10:07).** Catatan evaluasi batch v7: episode ini pengecualian durasi, catat sebagai outlier saat bandingkan APV. Jeda sunyi audio setelah kata terakhir 2,01 dtk; hold visual penutup 3,35 dtk (≥2,2 dtk ✓).

## Produksi (produksi v7 PERTAMA — HyperFrames)
- **agy build:** ~15,4 mnt (4 scene + sfx_cues.json 18 cue + QA pass + Whisper small word timestamps → `words_trimmed.json`). Onset blok: B1 0–6,82 · B2 6,82–16,20 · B3 16,20–22,88 · B4 22,88–30,47. Cross-check Whisper tiny independen (Muse): onset sama dalam ~0,2 dtk.
- **Render:** 2 mnt 20 dtk (klaim v7 ~2–3 mnt TERKONFIRMASI; v6 13–37 mnt). 915 frame, 1080×1920 @30fps, h264 + aac, 10,9 MB.
  - **Gagal percobaan 1:** HyperFrames menolak render — `/tmp` cuma 512 MB tmpfs (0,5 GB free, hampir kosong tapi di bawah ambang). Perbaikan: `TMPDIR=~/workspace/tmp/hf-tmp` (home disk 123 GB free). **Pelajaran v7: selalu render dengan TMPDIR di home disk.**
  - **Check gagal percobaan 1:** `check_runtime_failure` — `/home/hatch/.cache` group-writable ditolak HyperFrames. Perbaikan: `HYPERFRAMES_CACHE_DIR=/root/.cache/hyperframes` (sudah berisi Chrome Headless Shell + font). Berlaku untuk check, snapshot, dan render.
- **BGM:** repo-root `BG Music.mp3` (= `FACT_AI_003/assets/bgm.mp3`, md5 d6910a3f…) dinormalisasi ke `assets/audio/bgm.mp3`.

## QA Gate (Muse, independen)
- `hyperframes check --json`: **ok: true** — lint/runtime/layout/motion/contrast/craft/audio 0 error. 28 layout warning `outside_safe_zone` dari preset TikTok/Reels/Shorts yang lebih sempit; semua elemen aman di zona AGENTS.md (y 184–1310 / x 88–968), 0 clipping, 0 overlap.
- `verify_hf_episode.py --stage pre-render --allow-long`: **PASS (exit 0)**.
- **Inspeksi visual:** 8 beat + 3 key frame snapshot (0,05 / 15,5 / 29 dtk) + 3 frame render (0,05 / 15,5 / 29 dtk). Frame 0 langsung hidup (foto + headline 2 baris, terbaca 1 dtk saat mute). Nomor 0887-7171-171 tajam. Bar 10:1 proporsional (880 vs 88 px). Final hold diam (29 = 30,22 dtk). Terbaca di lebar HP 360 px.
- **Catatan minor (bukan blocker):** reveal scene 2 bertahap (0,7 dtk pertama cuma baris italic — sinkron dengan kata yang diucap); bubble demo NIK "3201••••4821" redup saat mid-reveal (NIK demo tersensor, bukan NIK asli); tengah scene 3 kosong sebelum bar mendarat (koreografi reveal).
- **Frame-check lawan kata VO:** onset kata (Whisper small, agy) vs frame render cocok — "sibuk terus?" 5,90 · "0887" 12,06 · "100 ribu" 18,60 · "10 ribu" 21,50 · "NIK" 26,78.

## Cover
`output/thumbnail.png` (1080×1920) dari frame 0,2 dtk — foto wa-chat + headline "CEK BANSOS LEWAT WA KOK SIBUK TERUS?", terbaca di grid 360 px (cek `thumbnail-preview.png`).

## Penjadwalan
- Buffer IG/TT/YT jam 11:00, thumbnailOffset 2500 ms (IG/TT). **Post ID (28 Nov 2026, dueAt 04:00Z = 11:00 WIB): YT `6b0a4b7970e80ae8f1cbfd16` · IG `6b0a4b7a2a2e4f66caf74e14` · TT `6b0a4b7ceada83daa6c02b51`** — ketiganya `PostActionSuccess`, status `scheduled`. Video URL (berlaku s.d. 30 Nov 10:33 WIB): https://muse.ai/files/1275804012293700/1443837541247870/sqsliolkl6k2bltijm2vqcw3/FACT_TECH_016.mp4
- **Hasil tayang 11:00 (dicek 11:02): IG TERKIRIM 11:00:58 https://www.instagram.com/reel/DgRWK39BN5A/ · TT TERKIRIM 11:00:58 https://tiktok.com/@fact1709/video/7713067198163701000 · YT GAGAL saat kirim — Buffer: "The daily posting limit for this channel has been reached!" (2 kiriman YT sudah ada dalam 24 jam terakhir: Bank AI 27 Nov 15:00 + Nvidia 27 Nov 19:00).** Manual kit YT diserahkan ke user (video + judul + deskripsi + hashtag dari publish_kit.md). Pelajaran: YT lolos penjadwalan ≠ lolos kirim; cap dihitung dari kiriman sukses dalam 24 jam bergulir.
- X manual (caption di publish_kit.md).
- **Cek hasil tayang segera setelah 11:00** (get_post per channel) dan laporkan.
