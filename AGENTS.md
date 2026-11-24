# FACT Video Production — Project Rules & Pipeline (v5 EffectCraft Stop-Motion)

Untuk episode berikutnya, Muse mengikuti [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Catatan episode Finance 012–013 ada di [pilot QRIS dan cashback](docs/pilot_finance_qris_dan_cashback.md).

## 1. Brand & Anti-Plagiarism Identity
- **Channel Pillars**: Finance · AI · Crypto · Technology (`FACT ·`).
- **Palette**: Warm Cream textured paper (`#F6F1E7`) ↔ Deep Darkroom Black (`#040407`) contrast, FACT Orange (`#FF632B` / `#FF8551`), FACT Violet (`#A579E3`).
- **Typography**: `Inter` (Bold/SemiBold, tight negative tracking `-0.05em`) + `URW Bookman Light Italic` (`BookItalic`) for editorial accents.
- **Originality Rule**: Take only *motion grammar & art direction* from references (asymmetric macro crop, zoom-in hook, word-by-word kinetic beats, overshoot bounce, blur-to-sharp, strobe/1-frame dips, clean pure-black optical bloom). **NEVER** reuse reference cutouts, scripts, or competitor color palettes.

## 2. Visual Standard — v5 3D Cinema Stop-Motion (`FACT_ec_kit`)
Primary engine for all new episodes is **EffectCraft CLI (`effectcraft-cli`, Rust standalone — runs fast on pure-CPU Muse VM and GPU laptops)** using the reusable toolkit in [FACT_ec_kit](FACT_ec_kit/README.md) (golden reference implementation: [FACT_AI_008_effectcraft/build_fact008_v3.jsx](FACT_AI_008_effectcraft/build_fact008_v3.jsx)).

- **Primary Mode (Daily — EffectCraft 3D Cinema Stop-Motion)**:
  - **4–6 original photorealistic studio macro cutouts per episode** (generated on clean flat `#FFFFFF` background → auto-cutout + irregular scissor-cut ivory paper sticker border via `FACT_ec_kit/tools/cutout_props.py`).
  - **True 3D Multi-Plane Parallax (`EC.add3DCamera` + `EC.set3DPlane`)**: Background cotton paper desk (`z = +260`) → Midground typography & dossiers (`z = 0`) → Hero studio cutout props (`z = -115` with 3D `RotationX` slap via `EC.addRostrumDrop3D`) → Out-of-focus blurred torn paper scraps (`z = -290` via `EC.addForegroundScrap`).
  - **Real Cotton Paper & Film Look**: Procedural cotton paper stocks (`paper-cream.png` / `paper-dark.png`) + global monochrome film grain + rostrum vignette (`EC.addFilmLook`).
  - **Physical Stop-Motion Craft**: Dynamic rostrum contact shadows (far/blurry while lifted → tight/sharp on desk landing), 10fps stop-motion jitter & turbulent line boil (`EC.addLineBoil`), 12fps stepped text/stamp snaps (`EC.animSnap`), hand-drawn marker reveals (`EC.animRadialReveal` / `EC.animLinearReveal`), multi-pose frame sequences (`EC.addStopMotionSeq`), and **varied physical transitions** (**3D Page Curl** `EC.addPageCurl`, **Analog Darkroom Film Burn** `EC.addFilmBurnOut`, **Serrated Paper Tear** `EC.addPaperTearIn`, **Fast Radial Zoom Blur** `EC.addRadialBlurOut`, **Directional Whip** `EC.addWhipOut`).
  - **CPU-Safe Rule for Muse VM**: Avoid `ec.blur.cameralens` (slow bokeh on CPU); use `ec.blur.gaussian` for foreground blur (`EC.addForegroundScrap`). All other `FACT_ec_kit` v3 3D effects render smoothly on pure CPU (~3–6 min per 30s episode).
- **Fallback Mode (HTML/HyperFrames)**: Only use `FACT_template_v3` or HyperFrames if an episode explicitly requires interactive web DOM/3D WebGL.

### Hard Guardrails (NEVER Violate)
1. **No Flat CSS / Zero-Asset Regression (Anti-007/008 Rule)**: NEVER produce an episode with `0` photographic cutouts or rely on flat CSS UI boxes/bullet-point slides. Every episode MUST have **at least 4–6 newly generated studio macro cutout props** verified via `cutouts_verify.png` (never recycle props from a previous episode as the main visuals).
2. **No Static 8–10 Second Holds**: Build at least **8–12 distinct visual scenes/beats for a 30–35s video** (target **1.5–3.5 seconds per scene**; NEVER hold one static layout >4.5 seconds).
3. **Frame 0 Must Hook Immediately**: Frame `t = 0.05s` MUST already show a bold hero number/headline AND a studio cutout prop in frame — **NEVER start on a blank cream or empty dark screen**.
4. **No Plain-Text Thumbnails**: `output/thumbnail.png` MUST be a high-contrast visual cover featuring a real studio cutout prop + bold readable headline (rendered from the sharpest hero frame via `render_episode.py --qa`, never plain black text on empty cream).
5. **No Cloning One Formula**: Keep the FACT palette, tactile paper DNA, and fonts, but vary transitions and framing per story (don't repeat the exact same transition on every cut). Choose framing, camera moves, and transitions that make the cause/comparison immediately obvious.
6. **Clean Editorial Breathing Room**: Minimal top header plate (`FACT ·` + topic tag) only. **No bottom subtitle box, no footer progress bars, no dense multi-paragraph cards.** Always explicitly set `ParagraphJustification.LEFT_JUSTIFY` or `CENTER_JUSTIFY` in EffectCraft text layers (`EC.addTxt`).

## Review naskah sebelum VO (semua pilar, termasuk berita)

Muse memilih satu cerita dan mengerjakan satu versi episode sesuai [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Buka pada kejadian yang penonton kenal, ikuti prosesnya di layar sampai ke titik yang mengubah hasil, lalu tunjukkan akibatnya. Di catatan naskah episode, rangkum pertanyaan penonton, jawaban satu kalimat, bukti (tautan sumber asli atau hasil pengamatan), dan batas kesimpulannya.

- Mulai dari situasi yang gampang dibayangkan. Kalau hook bertanya “kenapa X terjadi?”, cek dulu apakah bukti menunjukkan X memang terjadi. Kalau buktinya belum cukup, persempit pertanyaan atau pilih sudut lain.
- Cocokkan hook, ending, dan saat dibuat nanti, teks layar, cover, judul, dan caption dengan bukti yang sama. Sebutkan apa yang dihitung dan periodenya untuk angka. Bedakan pengamatan, dugaan penyebab, dan hasil tes. Tandai hasil simulasi sebagai ilustrasi bila bisa terbaca sebagai pengukuran nyata.
- Sebelum menyerahkan VO, baca pembuka dan penutup berurutan. Pastikan penonton mendapat jawaban untuk pertanyaan awal. Pilih penutup yang cocok dengan topik: ajak mencoba satu langkah, jelaskan arti satu angka, atau tunjukkan bagian berita yang sudah terkonfirmasi. Pangkas kalimat yang sekadar mengulang atau terdengar seperti slogan.
- Di brief episode, sebut apa yang berubah di layar pada saat jawaban terlihat. Perlihatkan hubungan sebab dan hasil dengan gerakan atau perubahan keadaan. Kalau ceritanya memakai perbandingan, tunjukkan bagian yang berbeda. Untuk data dan berita, tampilkan label, periode, atau potongan sumber yang diperlukan untuk membaca bukti.
- Contoh Tech B: bar lebih rendah di kamar menunjukkan HP menerima sinyal lebih lemah di titik itu. Ajak penonton mencoba posisi router lain lalu mengetes ulang video. Tes bar saja belum menjawab apakah jalur internet juga bermasalah.
- Baca VO keras-keras sekali tanpa lihat layar. Kalau pendengar harus mengingat tiga angka untuk memahami satu kalimat, pilih perbandingan yang menjawab pertanyaan dan taruh rincian pendukung di visual dengan labelnya. Contoh episode survei AI: setelah angka penggunaan dan kepercayaan, beri contoh konkret seperti membandingkan produk bank. Jangan menebak alasan responden dari dua persentase itu.
- Sesudah jawaban pertama, dengarkan apa yang ditambahkan kalimat berikutnya. Di episode cashback, selisih lima ribu menjawab pilihan hari ini. Cara membandingkan batas cashback dengan diskon langsung membantu penonton memilih besok. Kalau kalimat terakhir cuma membacakan dua nominal tadi sekali lagi, ganti dengan keputusan seperti ini atau akhiri satu kalimat lebih cepat.
- Muse langsung memperbaiki klaim yang terlalu luas lalu menyerahkan satu naskah final siap VO. Simpan catatan review di luar teks VO. Bahas dengan pemilik hanya jika penyelesaiannya mengubah topik yang sudah dipesan atau membutuhkan informasi yang hanya dia punya.

## 3. Mandatory Production Workflow (VO-First)
Untuk episode baru yang masuk tahap VO, Muse menyerahkan `vo-studio.md` bersama `script.md` setelah review naskah. Isi [template Text dan Style](FACT_template_v3/vo-studio.md) dari naskah final, lalu cocokkan teks semua blok secara berurutan dengan `script.md` setiap kali naskah direvisi sebelum rekaman.

1. **VO (+ Optional BGM) First**: User supplies `assets/vo.wav` (Google AI Studio) and optional `assets/bgm.mp3` (instrumental, e.g., Gemini/Lyria).
2. **Auto-Trim Pacing & Timestamp Extraction**: Measure speech/silence boundaries from `assets/vo.wav`. If pauses exceed `0.40s`, tighten dead silence so pacing feels crisp and rapid-fire (target ~24–34s). Lock every scene cut, prop drop, and word snap to actual speech timestamps.
3. **Studio Props & Tactile Kit Preparation**:
   - Generate 4–6 bespoke studio macro props on pure flat `#FFFFFF` white background → run `FACT_ec_kit/tools/cutout_props.py` → inspect `cutouts_verify.png`.
   - Run `FACT_ec_kit/tools/make_tactile_kit.py --out <EP>/assets --tag "<PILLAR> / <NUM>"`.
4. **3-Layer Stop-Motion Audio Mix**:
   - Author episode-specific `<EP>/sfx_cues.json` synced to actual scene transitions & stamps (NEVER reuse old episode timestamps!).
   - Run `FACT_ec_kit/tools/make_audio.py` to synthesize tactile foley (`paper_slap`, `shutter_snap`, `stamp_thud`, `marker_scratch`, `paper_whip`, `flip_tick`) and mix `vo.wav` (`loudnorm I=-16`) + `bgm.mp3` (EQ vocal pocket + `sidechaincompress`) + SFX with `alimiter`.
5. **Visual QA & Automated Guardrail Gate Before Full Render (~4s on CPU)**:
   - Run `FACT_ec_kit/tools/render_episode.py --qa` to build `<EP>/episode.ecproj`, 12-frame `output/qa_sheet.jpg`, `output/thumbnail.png`, and `output/thumbnail-preview.png`.
   - Run `python3 FACT_ec_kit/tools/verify_episode.py --ep <EP> --stage pre-render` (MUST exit `0` — enforces min. 4 cutout stickers, min. 6 scene pre-comps, zero `cameralens`, tactile paper textures, and QA/cover outputs).
   - **Visually inspect `output/qa_sheet.jpg` and `output/thumbnail-preview.png`** (verify Frame 0 is alive, zero text overlap/clipping, clean 3D transitions, high contrast, readable cover at grid size). Fix any defect before full render.
6. **Full Render, Social-Ready Encode & Final Check**:
   - Run `FACT_ec_kit/tools/render_episode.py --render --slug <EP>` (omit `--gpu` on CPU-only Muse VM; add `--gpu` when GPU is present).
   - Outputs master MP4 + upload-ready `libx264 -crf 20 -maxrate 6M -bufsize 12M -pix_fmt yuv420p` (`1080×1920 @ 30fps`, ~14–28 MB) verified with `ffprobe`.
   - After writing `output/publish_kit.md`, run `python3 FACT_ec_kit/tools/verify_episode.py --ep <EP> --stage final` (MUST exit `0`).
7. **Mandatory Multi-Platform Publish Kit (Every Episode)**:
   - Always generate `output/publish_kit.md` containing ready-to-paste copy for all 4 upload targets:
     - **X (Twitter)**: Clean organic copy with natural keywords / cashtags (`$TICKER`) + engagement question (**0–1 hashtag max**, never spam hashtags).
     - **Instagram Reels**: 1-line scroll-stopping hook before `...more`, short body, CTA question, and 4–5 targeted Indonesian hashtags.
     - **TikTok**: Ultra-short 1–2 line curiosity caption (never blocks visuals) + 3–4 searchable hashtags.
     - **YouTube Shorts**: Clickable **Title** (`<= 60` characters) + concise **Description** + 3 hashtags (`#shorts` + 2 topic tags).
   - Always deliver `output/thumbnail.png` (`1080×1920` vertical hero cover with cutout prop + bold readable hook) and verify `output/thumbnail-preview.png` at grid size.
