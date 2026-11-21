# FACT Video Production — Project Rules & Pipeline (v4 Hybrid)

## 1. Brand & Anti-Plagiarism Identity
- **Channel Pillars**: Finance · AI · Crypto · Technology (`FACT ·`).
- **Palette**: Warm Cream (`#F6F1E7`) ↔ Deep Black (`#040407`) contrast, FACT Orange (`#FF632B` / `#FF8551`), FACT Violet (`#A579E3`).
- **Typography**: `Inter` (`@fontsource/inter`, tight negative tracking `-0.05em`) + `URW Bookman Light Italic` (`BookItalic`) for editorial accents.
- **Originality Rule**: Take only *motion grammar & art direction* from references (asymmetric macro crop, zoom-in hook, word-by-word kinetic beats, overshoot bounce, blur-to-sharp, strobe/1-frame dips, clean pure-black optical bloom). **NEVER** reuse reference cutouts, scripts, or competitor color palettes.

## 2. Visual Standard — v4 Hybrid (Anti-Day-2 & Anti-Cloning)
Choose per episode based on topic so the feed stays visually fresh while keeping brand DNA:
- **Primary Mode (Daily — Editorial Cutout + 2.5D GSAP)**: Photorealistic studio macro cutouts (original AI-generated images on clean background → `rembg` / alpha cutout PNG) + variable-dot halftone / Swiss micro-accents + asymmetric cropping + 2.5D parallax & camera zoom + pure-black typographic punch beats. Fast to render on CPU/Muse VM (~1–2 min) and closest to high-end editorial reels.
- **Hero 3D Mode (Special Shots — Blender Cycles on Colab T4 or Three.js PBR)**: Use Blender Cycles (`bpy` headless with CC0 `.glb` or studio glass/metal shaders) for true refraction/motion-blur hero shots, or Three.js PBR (`RoomEnvironment` + `PMREMGenerator`). Composite cleanly with kinetic typography.

### Hard Guardrails (NEVER Violate)
1. **No Code-Golf / No Day-2 Regression**: Always use modular architecture (`index.html`, `style.css`, `motion.mjs`, `halftone.mjs`, optional `scene3d.mjs`, GSAP). NEVER collapse an episode into a minimal 1-file script with static `<h1>` text swaps or flat CSS `<div>` UI cards.
2. **No Static Slides**: Change visual composition or major beat every **1.5–3.5 seconds** (never hold one static object >5 seconds). Prefer asymmetric editorial framing and intimate tight typography over generic top-text / center-object / bottom-text symmetry.
3. **No Cloning Day 1 / Day 3 Formula**: Keep the FACT palette & fonts, but **DO NOT** blindly repeat the exact Day 1/Day 3 sequence (*strobe cut → 3-tier vertical pull-back → SVG laser slash → dual torus ring outro*). In the storyboard, use the opening shot to show the situation the hook describes. Choose framing, camera moves, and transitions that help viewers notice a change, compare two things, or understand the answer. Hold a simple shot when the action already makes the point.
4. **Clean Negative Space**: ~70–75% negative space. Minimal top header badge (`FACT ·` + topic tag) only. **No bottom subtitle box, no footer progress bars, no multi-paragraph cards.**

## Review naskah sebelum VO (semua pilar, termasuk berita)

Muse bertindak sebagai editor untuk setiap episode. Ikuti [brief riset FACT](docs/riset_narasi_dan_distribusi.md). Di catatan naskah episode yang sama, rangkum pertanyaan penonton, jawaban satu kalimat, bukti (tautan sumber asli atau hasil pengamatan), dan batas kesimpulannya.

- Mulai dari situasi yang gampang dibayangkan. Kalau hook bertanya “kenapa X terjadi?”, cek dulu apakah bukti menunjukkan X memang terjadi. Kalau buktinya belum cukup, persempit pertanyaan atau pilih sudut lain.
- Cocokkan hook, ending, dan saat dibuat nanti, teks layar, cover, judul, dan caption dengan bukti yang sama. Sebutkan apa yang dihitung dan periodenya untuk angka. Bedakan pengamatan, dugaan penyebab, dan hasil tes. Tandai hasil simulasi sebagai ilustrasi bila bisa terbaca sebagai pengukuran nyata.
- Sebelum menyerahkan VO, baca pembuka dan penutup berurutan. Pastikan penonton mendapat jawaban untuk pertanyaan awal. Pilih penutup yang cocok dengan topik: ajak mencoba satu langkah, jelaskan arti satu angka, atau tunjukkan bagian berita yang sudah terkonfirmasi. Pangkas kalimat yang sekadar mengulang atau terdengar seperti slogan.
- Di catatan episode, tulis satu adegan yang membuat jawaban mudah dipahami. Untuk tes, perlihatkan apa yang dibandingkan dan apa yang dibuat sama. Untuk data, tunjukkan label, satuan, dan periode yang relevan. Untuk berita, sorot bagian sumber yang mendukung klaim. Pilih yang sesuai dengan cerita, lalu selaraskan adegannya dengan VO.
- Contoh Tech B: bar lebih rendah di kamar menunjukkan HP menerima sinyal lebih lemah di titik itu. Ajak penonton mencoba posisi router lain lalu mengetes ulang video. Tes bar saja belum menjawab apakah jalur internet juga bermasalah.
- Muse langsung memperbaiki klaim yang terlalu luas lalu menyerahkan satu naskah final siap VO. Simpan catatan review di luar teks VO. Bahas dengan pemilik hanya jika penyelesaiannya mengubah topik yang sudah dipesan atau membutuhkan informasi yang hanya dia punya.

## 3. Mandatory Production Workflow (VO-First)
Setelah review naskah, Muse menyerahkan `vo-studio.md` bersama `script.md` untuk setiap episode. Isi [template Text dan Style](FACT_template_v3/vo-studio.md) dari naskah final, lalu cocokkan teks semua blok secara berurutan dengan `script.md` setiap kali naskah direvisi. [Contoh Day 5](FACT_TECH_006/vo-studio.md).

1. **VO (+ Optional BGM) First**: User supplies `assets/vo.wav` (Google AI Studio) and optional `assets/bgm.mp3` (instrumental, e.g., Gemini/Lyria).
2. **Auto-Trim Pacing & Timestamp Extraction**: Measure RMS/silence boundaries from `assets/vo.wav`. If pauses exceed `0.45s`, offer/apply tight silence trimming so pacing feels crisp and rapid-fire (target ~22–32s). Lock every scene cut and word reveal to actual speech timestamps.
3. **Visual QA Gate Before Full Render**: Run `npm run inspect` (must pass deterministic `renderSeek(t)` check with `0` errors) and **visually inspect & critique `output/qa_sheet.png`** (check text contrast, collisions, framing, and variety). Fix issues and get user confirmation before full `npm run render`.
4. **3-Layer Audio Mix & Social-Ready Encode**:
   - `tools/make-sound.py` generates original tactile SFX (`assets/sfx-bed.wav` — whooshes, thuds, foley, micro-clicks; skip drone if `bgm.mp3` is present).
   - FFmpeg mixes `vo.wav` (`loudnorm I=-16`), `bgm.mp3` (EQ vocal pocket + `sidechaincompress` auto-ducking under VO), and `sfx-bed.wav` with `alimiter`.
   - Default video encode: `libx264 -crf 20 -maxrate 6M -bufsize 12M -pix_fmt yuv420p` (crisp `1080×1920 @ 30fps`, ~15–28 MB upload-ready).
   - Auto-detect renderer in `tools/render-motion.mjs`: `--use-angle=d3d11 --ignore-gpu-blocklist` on Windows with GPU; `--use-angle=swiftshader --enable-unsafe-swiftshader` on Linux / Muse VM CPU-only.
5. **Mandatory Multi-Platform Publish Kit (Every Episode)**:
   - Always generate `output/publish_kit.md` containing ready-to-paste copy for all 4 upload targets:
     - **X (Twitter)**: Clean organic copy with natural keywords / cashtags (`$TICKER`) + engagement question (**0–1 hashtag max**, never spam hashtags).
     - **Instagram Reels**: 1-line scroll-stopping hook before `...more`, short body, CTA question, and 4–5 targeted Indonesian hashtags.
     - **TikTok**: Ultra-short 1–2 line curiosity caption (never blocks visuals) + 3–4 searchable hashtags.
     - **YouTube Shorts**: Clickable **Title** (`<= 60` characters) + concise **Description** + 3 hashtags (`#shorts` + 2 topic tags).
   - With `FACT_template_v3`, set `coverTitle` in `episode.json` to a short, complete headline. Run `npm run inspect` and view `output/thumbnail-preview.png` at grid size before using the full cover. Shorten the title and inspect again if it is hard to read.
   - Always generate `output/thumbnail.png` (`1080×1920` vertical cover with clean safe center crop for IG/TikTok/YT Shorts profile grid — either the sharpest hero frame or a dedicated high-contrast cover render with bold readable hook title).
