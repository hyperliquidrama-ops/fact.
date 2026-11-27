# FACT Video Production — Project Rules & Pipeline (v7 Print-Cinema Editorial)

> **v7 Upgrade (effective 27 Nov 2026+)**: Migrasi engine utama dari EffectCraft + PIL `splitcard` ke **HyperFrames (`FACT_hf_kit` — HTML/SVG/GSAP → MP4)** dengan arah artistik **"Mulus 30fps + Aksen Tactile 12fps"**. Baseline data & 3-episode validation plan tetap merujuk [docs/v6_growth_upgrade.md](docs/v6_growth_upgrade.md). Legacy `FACT_ec_kit/` disimpan sebagai arsip saja — jangan dipakai untuk episode baru kecuali diminta eksplisit.

Untuk episode berikutnya, Muse mengikuti [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Catatan episode Finance 012–013 ada di [pilot QRIS dan cashback](docs/pilot_finance_qris_dan_cashback.md).

## 1. Brand & Anti-Plagiarism Identity
- **Channel Pillars**: Finance · AI · Crypto · Technology (`FACT.`).
- **Palette**: Cream Archival (`#F4EFE4`, ink `#121319`, muted `#4E4B46`, accent `#C4380B`) ↔ Obsidian Darkroom (`#0A0B0F`, ivory `#F4EFE4`, silver `#C7CAD4`, accent `#FF6B35`, teal `#149E92`).
- **Typography (Bundled HyperFrames — 0 font error)**:
  - Display & Angka: `Inter` (700/900, tight tracking `-0.04em`)
  - Editorial Italic Accent: `EB Garamond` (italic)
  - Struk / Label / Metadata: `Space Mono` (400/700)
- **Originality Rule**: Take only *motion grammar & art direction* from references. **NEVER** reuse reference assets, scripts, or competitor color palettes.

## 2. Visual Standard — v7 Print-Cinema Editorial (`FACT_hf_kit`)
Primary engine is **HyperFrames CLI (`npx hyperframes`)** via [FACT_hf_kit](FACT_hf_kit/README.md) (renders in ~2–3 min at 1080×1920 @ 30fps, razor-sharp typography & vector motion, 0% AI typos).

**Core v7 Shift (Anti-Slop + Tactile Craft)**:
- **Smooth `30fps` + Tactile `12fps` Accent** (lihat pola lengkap di [FACT_hf_kit/lib/tactile_patterns.md](FACT_hf_kit/lib/tactile_patterns.md)):
  - **Mulus (`30fps`)**: Foto editorial 35mm (*push-out* lembut), grafik/bar proporsional, matriks 100 titik, gelombang suara, jaringan node, dan simulasi layar HP Android.
  - **Aksen Tactile (`steps(4..6)` ~12fps + tekstur kertas halus)**: Kliping dokumen/struk/voucher mendarat ke meja, stempel (`DIBLOKIR`, `VERIFIED`), sapuan stabilo, dan coretan garis bawah/merah tangan.
- **Peran Baru Nano Banana (0–2 Foto Editorial 35mm, BUKAN Cutout Stiker)**:
  - Gunakan Nano Banana **hanya** untuk 1–2 **foto dokumenter 35mm** (`9:16` full-bleed untuk Hook 0–3s, atau `16:9` framed strip untuk beat bukti) dengan pencahayaan hangat dan ruang negatif gelap untuk tipografi.
  - Untuk topik hitungan/UI murni (mis. struk, voucher, diskon, simulasi HP), **0 gambar AI** pun diperbolehkan — bangun 100% di HTML/SVG presisi!
- **Visual Demonstrasi Hidup (1 Layar = 1 Fokus Visual + Maks 4–6 Kata Utama)**:
  - Bangun visual yang **benar-benar bekerja di layar**: matriks 100 titik yang padam dari `88 → 4`, kliping riset berstabilo hidup, struk thermal vektor + zoom *tulisan kecil*, layar HP Android yang diklik & berubah state, bar perbandingan proporsional nyata.
  - Seluruh copy dan visual utama **wajib berada di dalam zona aman vertikal HP (`y = 184px – 1310px`, `x = 88px – 968px`)** dengan ukuran teks **`>= 30px`** (aman dari UI Shorts/Reels/TikTok).

### Hard Guardrails & Anti-Slop Ban List (NEVER Violate)
1. **Sweet-Spot Duration `22–26s` (Hard Target `<= 28s`)**: Pangkas jeda mati VO (`>0.38s → 0.24s`) lewat `prepare_audio.py`. Hanya lewati `28s` dengan `--allow-long` bila cerita multi-langkah benar-benar menuntutnya.
2. **BANNED by Default (Auto-Fail di `verify_hf_episode.py`)**:
   - **DILARANG** memakai `splitcard` kotak hitam berborder merah/oranye (`make_ui_card.py` dipensiunkan).
   - **DILARANG** membuat cutout prop 3D AI generik melayang di pojok (robot plastik, kardus polos, tanda tanya 3D, celengan, koin anonim).
   - **DILARANG** menumpuk >2 blok teks yang mengulang kata sama di satu layar (pill + headline + subhead + kartu + footer).
   - **DILARANG** memakai kartu ending bot `TIM A vs TIM B` / `TULIS DI KOMENTAR` / `Drop prediksi lu di bawah!`. Tutup dengan 1 punchline tajam atau 1 kalimat tanya natural (`data-hold`, diam minimal `2,2s`).
   - **DILARANG** efek `ccburnfilm`, glow neon berlebihan, dan animasi *idle floating/breathing* pada teks atau UI yang sudah mendarat.
3. **Frame 0 Conflict/Curiosity & Anti-Ad Check (`t = 0.05s`)**:
   - Frame `t = 0.05s` harus langsung hidup (bukan layar kosong/fade-in dari hitam) dan terbaca dalam **1 detik saat HP dibisukan**.
   - **Anti-Ad Guardrail**: Jangan pernah membuka dengan visual yang menyerupai iklan promo/e-wallet tanpa konflik atau pertanyaan jelas.
4. **Minimum Scene Structure & Zero-Error Gate**: Minimal `>= 3` scene sub-composition di `compositions/`, lulus `npx hyperframes check --json` (**0 lint/layout/contrast error**), dan wajib inspeksi visual `npx hyperframes snapshot --review` sebelum render final.
5. **Poster-Grade Cover (`output/thumbnail.png`)**: Diekstrak dari frame hero terkuat via `make_thumbnail.py` dan diverifikasi keterbacaannya pada ukuran grid HP di `output/thumbnail-preview.png`.

## Review naskah sebelum VO (semua pilar, termasuk berita)

Muse memilih satu cerita dan mengerjakan satu versi episode sesuai [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Buka pada kejadian yang penonton kenal, ikuti prosesnya di layar sampai ke titik yang mengubah hasil, lalu tunjukkan akibatnya. Di catatan naskah episode, rangkum pertanyaan penonton, jawaban satu kalimat, bukti (tautan sumber asli atau hasil pengamatan), dan batas kesimpulannya.

- **Pilih sudut cerita sebelum menulis VO.** Baca sumber sampai menemukan detail yang mengubah jawaban untuk satu situasi nyata. Di catatan naskah yang sudah ada, tulis pertanyaan spesifik penonton dan jawab dengan detail itu. Misalnya, dari pengumuman diskon Nataru, ambil satu tanggal pulang lalu cek moda mana yang masih masuk periode insentif pada tanggal itu. Bedakan tanggal perjalanan dan tanggal pembelian. Untuk cerita penjelasan, cari detail yang menerangkan kenapa hasil yang terlihat bisa berbeda.
- **Uji apakah isi VO menjawab hook (semua pilar).** Ambil kalimat persis dari VO yang menurut Muse menjawab hook. Tutup pembuka, lalu baca kalimat jawaban itu sendiri. Pertanyaan apa yang betul-betul terjawab? Bandingkan dengan pertanyaan pembuka dan bukti di catatan review. Misalnya, jawaban “jadwal PHK belum diputuskan” menjelaskan kapan, sementara “pekerjaannya diambil alih AI?” menanyakan siapa yang mengerjakan tugasnya. Jika sumber hanya membahas rencana perusahaan, jelaskan di VO sejauh mana peran AI sudah diketahui atau persempit hook ke hal yang bisa ditunjukkan. Lakukan revisi yang sama saat pertanyaan tentang penyebab malah dijawab dengan prosedur atau syarat. Jawaban boleh muncul sebelum ending.
- Berikan petunjuk yang mengarah ke jawaban sejak bagian awal. Jika jawabannya hanya ada di catatan sumber, masukkan ke cerita. Jaga agar kesimpulan sesuai cakupan bukti (misalnya status program secara umum atau status satu penerima). Revisi sendiri sebelum menyalin ke blok Text/Style. Simpan catatan review terpisah dari VO.
- Mulai dari situasi yang gampang dibayangkan. Kalau hook bertanya “kenapa X terjadi?”, cek dulu apakah bukti menunjukkan X memang terjadi. Kalau buktinya belum cukup, persempit pertanyaan atau pilih sudut lain.
- **Cek apa yang akan dipercaya penonton.** Sebelum mengirim draf pertama, baca VO saja, tanpa catatan sumber. Ambil klaim yang paling mudah disalahartikan, termasuk kesan dari hook dan ending. Di catatan review yang sudah ada, pasangkan kata-kata persis dari VO dengan bagian sumber yang mendukungnya. Periksa tahap yang sudah tercapai, apa yang benar-benar diukur, dan hasil yang sudah diamati. Misalnya, alarm yang dirancang untuk memanggil petugas mendukung klaim tentang fungsi alarm. Kedatangan petugas memerlukan bukti tersendiri. Klaim privasi cukup menyebut data yang benar-benar ditangkap atau dikirim sesuai sumber. Untuk promo atau bantuan, cek siapa yang memenuhi syarat dan tahap penyalurannya pada tanggal sumber.
- Jika kesan dari VO lebih luas dari bukti, revisi sendiri frasa yang menimbulkannya. Baca kalimat pertama sendiri. Untuk berita yang masih berupa laporan, sebut siapa yang melaporkan dan tahap sebenarnya saat klaim pertama muncul. Misalnya, “katanya” belum memberi tahu penonton siapa sumbernya, dan tanda tanya di akhir hook tetap meninggalkan kesan bahwa kejadian di awal sudah pasti. Pakai pembatas seperti “sedang mempertimbangkan”, “prototipe”, atau “dalam uji” sesuai bukti. Baca juga kalimat jawaban sendiri. Jika suatu detail belum dijelaskan, sebut laporan, pengujian, atau pengumuman mana yang belum merincinya. Sebelum memakai kata seluas “nggak ada yang bilang”, periksa apakah sumber benar-benar mendukung kesimpulan seluas itu. Pertahankan hook dan contoh konkret yang sudah akurat, lalu baca ulang untuk memastikan jawabannya tetap enak didengar. Bawa batas yang sama ke teks layar, cover, judul, dan caption.
- **Jaga arti angka saat meringkas sumber (semua pilar).** Untuk angka yang menentukan cerita, ambil satu kalimat sumber yang memuat angka beserta konteksnya. Catat apa yang dihitung, periodenya jika relevan, dan bagaimana sumber menyebut angka itu, misalnya contoh, perkiraan, kisaran, target, hasil pengukuran, atau ketentuan resmi. Baca hook dan kesimpulan secara terpisah. Apakah pendengar akan memberi arti yang sama pada angka itu? Kalau sumber memberi contoh pecahan Rp10 ribu, kata “belum” di ending bisa memberi kesan minimum pembelian sudah diputuskan. Pertahankan makna “contohnya” sejak angka disebut, dan periksa kesan yang sama pada teks layar, cover, judul, serta caption. Jika konteks angka belum bisa ditelusuri, hilangkan angka itu atau persempit klaim sebelum mengirim draf. Tandai simulasi yang bisa terbaca sebagai pengukuran nyata.
- Sebelum menyerahkan VO, baca pembuka dan penutup berurutan. Pastikan penonton mendapat jawaban untuk pertanyaan awal. Pilih penutup yang cocok dengan topik: ajak mencoba satu langkah, jelaskan arti satu angka, atau tunjukkan bagian berita yang sudah terkonfirmasi. Pangkas kalimat yang sekadar mengulang atau terdengar seperti slogan.
- Di brief episode, sebut apa yang berubah di layar pada saat jawaban terlihat. Perlihatkan hubungan sebab dan hasil dengan gerakan atau perubahan keadaan. Kalau ceritanya memakai perbandingan, tunjukkan bagian yang berbeda. Untuk data dan berita, tampilkan label, periode, atau potongan sumber yang diperlukan untuk membaca bukti.
- Contoh Tech B: bar lebih rendah di kamar menunjukkan HP menerima sinyal lebih lemah di titik itu. Ajak penonton mencoba posisi router lain lalu mengetes ulang video. Tes bar saja belum menjawab apakah jalur internet juga bermasalah.
- Baca VO keras-keras sekali tanpa lihat layar. Kalau pendengar harus mengingat tiga angka untuk memahami satu kalimat, pilih perbandingan yang menjawab pertanyaan dan taruh rincian pendukung di visual dengan labelnya. Contoh episode survei AI: setelah angka penggunaan dan kepercayaan, beri contoh konkret seperti membandingkan produk bank. Jangan menebak alasan responden dari dua persentase itu.
- Sesudah jawaban pertama, dengarkan apa yang ditambahkan kalimat berikutnya. Di episode cashback, selisih lima ribu menjawab pilihan hari ini. Cara membandingkan batas cashback dengan diskon langsung membantu penonton memilih besok. Kalau kalimat terakhir cuma membacakan dua nominal tadi sekali lagi, ganti dengan keputusan seperti ini atau akhiri satu kalimat lebih cepat.
- Muse langsung memperbaiki klaim yang terlalu luas lalu menyerahkan satu naskah final siap VO. Simpan catatan review di luar teks VO. Bahas dengan pemilik hanya jika penyelesaiannya mengubah topik yang sudah dipesan atau membutuhkan informasi yang hanya dia punya.

### Uji fokus cerita untuk lima episode pertama v7

Uji apakah satu pertanyaan yang dijawab sampai tuntas membantu penonton bertahan. Sasaran rata-rata waktu tonton untuk batch ini 15–20 detik.

- **Pemilihan topik.** Pilih empat situasi sehari-hari dari pilar FACT dan satu berita korporat atau makro. Untuk berita, tentukan satu kejadian atau keputusan yang bisa dijelaskan lewat bukti. Contohnya, pilih satu selisih antara realisasi dan target yang definisi serta periodenya sebanding.
- **Hook.** Buka dengan kejadian yang memunculkan pertanyaan penonton. Di episode QRIS, nominal langsung muncul di satu warung dan harus diketik di warung lain. Perbedaan itu sudah memberi alasan untuk mencari tahu cara kerjanya.
- **Isi.** Saat review sebelum VO, cocokkan tiap bagian dengan pertanyaan pembuka. Pertahankan detail yang memberi petunjuk, menjelaskan proses, atau menunjukkan akibatnya. Di episode pemerasan lewat foto, cara pelaku memakai foto masih satu cerita. Kasus CS palsu bisa jadi episode tersendiri. Beri petunjuk sejak awal dan buka jawaban begitu penonton punya konteks untuk memahaminya.
- **Batas Kognitif Maks 2–3 Angka Sederhana di VO**: Dilarang menjejali >3 angka besar/triliunan atau istilah pasar modal/akuntansi dalam video 25 detik. Pilih 1 perbandingan paling tajam untuk VO, dan taruh detail pendukung di visual berlabel.
- **Ending.** Akhiri saat pertanyaan awal terjawab dan akibatnya jelas. Tambahkan ajakan komentar hanya jika penonton bisa menjawab dari pengalamannya sendiri.
- **Evaluasi.** Sesudah lima episode tayang, bandingkan dengan episode terdahulu yang durasinya mirip pada platform dan umur posting yang sama. Utamakan rata-rata waktu tonton jika tersedia. Catat views secara terpisah. Untuk menilai dugaan penonton pergi pada kalimat tertentu, cocokkan waktunya dengan grafik retensi bila tersedia.

## 3. Mandatory Production Workflow (VO-First · v7 HyperFrames)
Untuk episode baru yang masuk tahap VO, Muse menyerahkan `vo-studio.md` **dan** `image-prompts.md` bersama `script.md` setelah review naskah. Isi [template Text dan Style](FACT_template_v3/vo-studio.md) dari naskah final (cocokkan teks semua blok secara berurutan dengan `script.md` setiap kali direvisi), dan isi [template Prompt Foto Editorial Nano Banana v7](FACT_template_v3/image-prompts.md) berisi **0–2 prompt foto editorial 35mm** siap copy-paste (atau tulis eksplisit `0 gambar AI` bila topik murni visual HTML/SVG/UI).

1. **VO + Editorial Photo(s) (+ Optional BGM) First**: User supplies `assets/vo.wav` (Google AI Studio), 0–2 editorial 35mm photos from `image-prompts.md` (`assets/images/*.jpg` via Nano Banana), and optional `assets/bgm.mp3`.
2. **Scaffold & Audio Prep (Auto-Trim Pacing + Tactile Micro-SFX)**:
   - Run `python3 FACT_hf_kit/tools/scaffold_episode.py --ep <EP> --tag "<PILLAR> / <NUM>"`.
   - Author episode-specific `<EP>/sfx_cues.json` synced 1 frame (`+0.03s`) after key visual accents (`thud`, `stamp`, `whoosh`, `paper_land`, `brush`, `click`).
   - Run `python3 FACT_hf_kit/tools/prepare_audio.py --vo <EP>/assets/vo.wav --bgm <EP>/assets/bgm.mp3 --sfx-spec <EP>/sfx_cues.json --out <EP>/assets/audio` → produces `vo_trimmed.wav` (`-16 LUFS`), `bgm.mp3`, `sfx_layer.wav`, and `audio_map.json`.
3. **Author 4–5 HyperFrames Scenes (`<EP>/compositions/*.html` + `<EP>/index.html`)**:
   - Lock every cut and reveal to actual timestamps from `audio_map.json`.
   - Mix **Smooth 30fps** (photos, charts, matrices, UI) with **Tactile 12fps accents** (`steps(4..6)` on stamps, paper landings, highlighters, strokes). Follow all HyperFrames contract rules (`gsap.set` outside timeline, `>=30px` reading text, `y = 184–1310px` safe zone).
4. **Automated Check & Visual Snapshot Review Before Render**:
   - Inside `<EP>/`, run `npx hyperframes check --json` (fix all lint/layout/contrast errors; weigh craft warnings) and `npx hyperframes snapshot --review --json`.
   - Run `python3 FACT_hf_kit/tools/verify_hf_episode.py --ep <EP> --stage pre-render` (MUST exit `0`).
   - **Visually inspect `review-beats.jpg`, `review-phone.jpg`, and `review-seam-*.jpg`** (confirm Frame 0 is alive, zero clipping/overlap, crisp contrast, readable at 360px phone width). Fix any P0/P1 defect and re-snapshot changed frames before full render.
5. **Delivery Render, Cover Extraction & Final Verification**:
   - Inside `<EP>/`, run `npx hyperframes render --quality delivery -o output/<EP>.mp4` (~2–3 min on CPU/software GPU).
   - Run `python3 FACT_hf_kit/tools/make_thumbnail.py --video <EP>/output/<EP>.mp4 --at <hero_sec> --out <EP>/output` and visually check `output/thumbnail-preview.png`.
   - Write `<EP>/REVIEW.md` and `<EP>/output/publish_kit.md`, then run `python3 FACT_hf_kit/tools/verify_hf_episode.py --ep <EP> --stage final` (MUST exit `0`).
6. **Mandatory Multi-Platform Publish Kit (Every Episode)**:
   - Always generate `output/publish_kit.md` containing ready-to-paste copy for all 4 upload targets:
     - **X (Twitter)**: Clean organic copy with natural keywords / cashtags (`$TICKER`) + engagement question (**0–1 hashtag max**, never spam hashtags).
     - **Instagram Reels**: 1-line scroll-stopping hook before `...more`, short body, CTA question, and 4–5 targeted Indonesian hashtags.
     - **TikTok**: Ultra-short 1–2 line curiosity caption (never blocks visuals) + 3–4 searchable hashtags.
     - **YouTube Shorts**: Clickable **Title** (`<= 60` characters) + concise **Description** + 3 hashtags (`#shorts` + 2 topic tags).
   - Always deliver `output/thumbnail.png` (`1080×1920`) and verify `output/thumbnail-preview.png` (`360px` feed width).
