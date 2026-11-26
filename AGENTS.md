# FACT Video Production — Project Rules & Pipeline (v6 Growth-First Hybrid Editorial)

> **v6 Upgrade (effective on merge to `main` — 26 Nov 2026+)**: Built from real YouTube Shorts (`10.897` views, `32,57%` Stayed to watch, `95,1%` Android) & TikTok (`2.440` views, `0` comments, `1` share) data. Full baseline & 3-episode validation plan: [docs/v6_growth_upgrade.md](docs/v6_growth_upgrade.md).

Untuk episode berikutnya, Muse mengikuti [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Catatan episode Finance 012–013 ada di [pilot QRIS dan cashback](docs/pilot_finance_qris_dan_cashback.md).

## 1. Brand & Anti-Plagiarism Identity
- **Channel Pillars**: Finance · AI · Crypto · Technology (`FACT ·`).
- **Palette**: Warm Cream textured paper (`#F6F1E7`) ↔ Deep Darkroom Black (`#040407`) contrast, FACT Orange (`#FF632B` / `#FF8551`), FACT Violet (`#A579E3`).
- **Typography**: `Inter` (Bold/SemiBold, tight negative tracking `-0.05em`) + `URW Bookman Light Italic` (`BookItalic`) for editorial accents.
- **Originality Rule**: Take only *motion grammar & art direction* from references. **NEVER** reuse reference cutouts, scripts, or competitor color palettes.

## 2. Visual Standard — v6 Growth-First Hybrid Editorial (`FACT_ec_kit`)
Primary engine remains **EffectCraft CLI (`effectcraft-cli`, Rust standalone — fast on pure-CPU Muse VM)** via [FACT_ec_kit](FACT_ec_kit/README.md).

**Core v6 Shift (Data-Driven)**: Channel analytics proved that literal, high-clarity visuals (real Rupiah photos, animated price tags, clean UI) beat decorative "text-top / sticker-bottom" slides on `Stayed to watch` (`41–49%` vs `11–29%`). Keep FACT's tactile paper identity as the *world*, while making the hero visuals **literal, immediate, and action-driven**:

- **Mix the Right Asset Type per Story** (minimum **4 distinct bespoke assets** total across `assets/props/` and `assets/ui/`):
  - **Pixel-Sharp Indonesian UI / Price Tags / Receipts / Conflict Cards** (`FACT_ec_kit/tools/make_ui_card.py` → `assets/ui/*.png`): ALWAYS use Python/PIL UI rendering instead of AI image generation for phone screens, Android menus, receipts, and price tags (zero AI typos, razor sharp on 95% Android screens). Generate 2–3 states (e.g., `before → tap → result`) and switch with `EC.addStateSwitch`.
  - **Clean Photorealistic Props & Real Local Objects** (`FACT_ec_kit/tools/cutout_props.py` → `assets/props/<stem>.png` & `<stem>-sticker.png`):
    - For **white/light props** (letters, receipts, envelopes, paper docs), generate on flat `#00FF00` green chroma background — `cutout_props.py` auto-detects chroma & despills so edges NEVER get eaten.
    - On **Dark Mode (`paper-dark.png`)**, prefer **clean transparent cutouts (`<stem>.png`)** instead of thick white `-sticker.png` borders. Reserve `-sticker.png` for warm cream paper scenes where a paper-craft cutout genuinely fits.
- **Break the "50% Top Text / 50% Bottom Sticker" Monotony** — use the **4 v6 Hero Archetypes**:
  1. **Split-Screen Conflict (`EC.addSplitScreen`)**: Instant visual clash at Frame 0 (e.g., Phone green `"BERHASIL"` vs Cashier red `"BELUM MASUK!"`).
  2. **Centered Transforming Hero (`EC.addStateSwitch` / `EC.addHeroFocus`)**: One large hero object in the middle changing state in real time (e.g., `Rp100.000 → Rp50.000 → Rp40.000` price tag, zero dead space).
  3. **Close-Up Android UI Action**: Large legible phone UI showing the exact button press & consequence (95% of viewers watch on Android phones).
  4. **Editorial Data / Real Object Punch**: Giant number + real local object / growing bar chart with clean editorial contrast.
- **Crisp Editorial Look (No Cheap Blur/Repetition)**:
  - Keep dark-mode glow subtle or off (`intensity <= 0.45`, prefer crisp solid blocks/highlights over blurry neon text).
  - Vary marker accents across scenes (`fx-underline-single.png`, `fx-cross-red.png`, `fx-box-highlight.png`, `fx-arrow-down.png`, `fx-highlighter.png`) — NEVER slap the same orange oval onto every episode.
  - **CPU-Safe Rule for Muse VM**: Avoid `ec.blur.cameralens`; use `ec.blur.gaussian` only.

### Hard Guardrails (NEVER Violate)
1. **Sweet-Spot Duration `22–26s` (Hard Target `<= 28s`)**: Channel data shows viewers average `18–24s` watch time (`23–26s` episodes hit **88.6–93.1% APV** vs `47–59%` at `34s+`). Keep scripts tight and punchy (`55–75` Indonesian words). Only exceed `28s` with `--allow-long` when a multi-step story truly demands it.
2. **Frame 0 Conflict/Curiosity Rule & Anti-Ad Check (`t = 0.05s`)**:
   - Frame `t = 0.05s` MUST immediately communicate **conflict, a paradox, or a quiz challenge** — readable within `1 second` on a **muted phone screen**.
   - **Anti-Ad Guardrail**: NEVER open with visuals that look like an e-wallet/discount ad (`Rp38.000 Berhasil`, `Cashback 50%` without visible clash/question — those caused `11–14%` Stayed to watch).
3. **Mandatory Comment/Share Trigger Ending (Last 3s)**: Every episode MUST close with one specific engagement hook directly tied to the story (quiz check *"Tadi nebak bener atau kejebak?"*, polarized choice *"Tim cash atau tim QRIS?"*, or share prompt *"Kirim ke temen/ortu lu yang..."*).
4. **No Zero-Asset Slides & No Static >4s Holds**: Minimum **4 distinct bespoke visual assets** (`props` + `ui`) and **>= 5 scene pre-comps** (`1.8–3.5s` per visual beat, visible state change on every beat).
5. **Poster-Grade Thumbnail (`output/thumbnail.png`)**: One dominant hero focal visual + max 3–5 punchy hook words, verified at grid size in `output/thumbnail-preview.png`. Never a cluttered or half-empty random frame.
6. **Clean Editorial Breathing Room**: Minimal top header plate (`FACT ·` + topic tag) only. No bottom subtitle box, no footer progress bars, no dense multi-paragraph cards. Always explicitly set `ParagraphJustification.LEFT_JUSTIFY` or `CENTER_JUSTIFY` in `EC.addTxt`.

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
Untuk episode baru yang masuk tahap VO, Muse menyerahkan `vo-studio.md` **dan** `image-prompts.md` bersama `script.md` setelah review naskah. Isi [template Text dan Style](FACT_template_v3/vo-studio.md) dari naskah final (cocokkan teks semua blok secara berurutan dengan `script.md` setiap kali direvisi), dan isi [template Prompt Gambar Nano Banana](FACT_template_v3/image-prompts.md) berisi 3–5 prompt siap copy-paste (lengkap dengan nama file target, background `#00FF00`/`#FFFFFF`, aturan anti-*false positive* Gemini, serta daftar aset UI yang tetap dibuat lokal via `make_ui_card.py`).

1. **VO + Raw Images (+ Optional BGM) First**: User supplies `assets/vo.wav` (Google AI Studio), generated images from `image-prompts.md` (`assets/raw_props/*.png` & optional `assets/scenes/*.png` via Nano Banana / Gemini Pro), and optional `assets/bgm.mp3` (instrumental, e.g., Gemini/Lyria).
2. **Auto-Trim Pacing & Timestamp Extraction**: Measure speech/silence boundaries from `assets/vo.wav`. If pauses exceed `0.40s`, tighten dead silence so pacing feels crisp and rapid-fire (target `22–26s`, hard cap `<= 28s` unless `--allow-long`). Lock every scene cut, prop drop, and word snap to actual speech timestamps.
3. **Hybrid Visual Assets & Tactile Kit Preparation**:
   - Run `FACT_ec_kit/tools/cutout_props.py` on user's `assets/raw_props/` (`#00FF00` chroma green for white/light objects; `#FFFFFF` pure white for dark/colored objects) → inspect `cutouts_verify.png`.
   - Render all crisp Indonesian phone screens, receipts, price tags, and conflict cards locally via `FACT_ec_kit/tools/make_ui_card.py` → `assets/ui/*.png` (0% AI typos).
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
