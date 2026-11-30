# FACT Video Production — Project Rules & Pipeline (v8 Cinema-Collage Editorial)

> **v8 Upgrade (effective 28 Nov 2026+)**: Upgrade visual utama dari HTML kartu manual v7 ke **Cinema-Collage Shot Engine (`FACT_hf_kit/engine/` — deklaratif `shots.py` → HyperFrames MP4)** dengan permukaan fisik nyata (kertas kapas, cutting mat hijau, koran vintage, dinding spotlight galeri), global **12fps 35mm film grain**, transisi kamera/kertas antar-scene, dan tipografi serif tenang (`EB Garamond`). Baseline data & 3-episode validation plan tetap merujuk [docs/v6_growth_upgrade.md](docs/v6_growth_upgrade.md). Legacy `FACT_ec_kit/` disimpan sebagai arsip saja — jangan dipakai untuk episode baru kecuali diminta eksplisit.

Untuk episode berikutnya, Muse mengikuti [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Catatan episode Finance 012–013 ada di [pilot QRIS dan cashback](docs/pilot_finance_qris_dan_cashback.md).

## 1. Brand & Anti-Plagiarism Identity
- **Channel Pillars**: Finance · AI · Crypto · Technology (`FACT.`).
- **Physical Palette & Surfaces (`FACT_hf_kit/textures/`)**:
  - **Archival Cotton Paper** (`paper-cream.jpg`, ink `#1A1816`, muted `#4A433B`, archival crimson `#A62B17`)
  - **Museum Spotlight Darkroom** (`dark-spotlight.jpg`, ivory `#FFFFFF`/`#F2ECE0`, warm coral `#FF8E5E`/`#E87A48`)
  - **Emerald Cutting Mat + Deckle Dossier** (`cutting-mat.jpg` + `dossier-page.png`, red acetate `#BA2414`)
  - **Vintage Newspaper Flat-Lay Desk** (`newspaper-bg.jpg`, physical smartphone / taped polaroid clippings)
- **Typography (Bundled HyperFrames — 0 font error)**:
  - Utama (Editorial Cinema & Subtitles): `EB Garamond` (regular/bold/italic — tenang, tajam, bukan teks sans raksasa yang teriak)
  - Metadata / Nomor / Stempel / Label: `Space Mono` (400/700)
  - Brand Mark Finale (`FACT.`): `Inter` (900)
- **Originality Rule**: Take only *motion grammar & art direction* from references. **NEVER** reuse reference assets, scripts, or competitor color palettes.

## 2. Visual Standard — v8 Cinema-Collage Editorial (`FACT_hf_kit/engine/`)
Primary engine is **Declarative Cinema-Collage Shot Engine (`FACT_hf_kit/engine/build.py`)** rendered via **HyperFrames CLI (`npx --yes hyperframes`)** — lihat [FACT_hf_kit/README.md](FACT_hf_kit/README.md) dan katalog 14 jenis shot di [FACT_hf_kit/engine/KINDS.md](FACT_hf_kit/engine/KINDS.md).

**Core v8.1 Shift (Anti-Slop + Visual Pacing — 0 Kartu CSS Manual)**:
- **WAJIB Pakai `shots.py` → `build.py` (DILARANG Mengarang HTML Kartu dari Nol)**:
  - Muse bertindak sebagai **sutradara**, menulis 1 file `<EP>/shots.py` (~80–120 baris, `META = {"style": "cinema", "film_grain": True, "seamless_loop": True, ...}`) yang menyusun **5–10 shot fisik pendek** terkunci langsung ke kata di `words_trimmed.json`.
  - `build.py` otomatis memasang **global 12fps 35mm film grain**, menyalin tekstur permanen dari `FACT_hf_kit/textures/`, menyusun **transisi fisik antar-scene** (`paper_wipe`, `zoom_in`, `veil`), menjalankan **validasi visual pacing** (anti-aset kembar kolase, batas maks 1 slide teks polos, seamless loop tanpa jeda hening akhir), dan menghasilkan `sfx_cues.json` (`>= 0.35s` anti-tabrakan).
- **Peran Nano Banana / Image Generator (2–4 Foto 35mm / Prop Fisik per Episode)**:
  - Tekstur dasar (`paper-cream.jpg`, `cutting-mat.jpg`, `newspaper-bg.jpg`, `dark-spotlight.jpg`, `dossier-page.png`, `grain/`) **sudah permanen** di `FACT_hf_kit/textures/` — tidak perlu generate ulang.
  - Generate **2–4 foto dokumenter 35mm / foto kolase fisik** spesifik topik episode (mis. foto hook suasana `9:16`, foto bukti/objek `1:1` atau `4:3`, kolase metafora fisik di atas kertas kapas) sesuai [FACT_template_v3/image-prompts.md](FACT_template_v3/image-prompts.md).
- **1 Layar = 1 Dunia Fisik + Tipografi Tenang**:
  - Biarkan **85% layar berupa dunia fisik bertekstur & fotografi**, dan **15% tipografi serif tenang** (`EB Garamond`, 2–5 kata per beat, *typewriter* di kertas kapas, atau subtitle miring halus di atas foto 35mm).
  - Seluruh teks terbaca **wajib berada di zona aman vertikal HP (`y = 184px – 1310px`, `x = 88px – 968px`)** dengan ukuran **`>= 30px`** dan kontras WCAG AA (`>= 4.5:1`).

### Hard Guardrails & Anti-Slop Ban List (NEVER Violate)
1. **Sweet-Spot Duration `22–26s` (Hard Target `<= 28s`) & Seamless Loop**:
   - Pangkas jeda mati VO (`>0.38s → 0.24s`) dan **pangkas jeda hening di akhir render tepat saat VO selesai** (`tail_hold = 0.0s`, `duration == vo_duration`, max toleransi `<= 0.20s`) lewat `prepare_audio.py` dan `build.py` agar video otomatis menjadi **seamless loop** tanpa ruang mati di penutup.
   - Hanya lewati `28s` dengan `--allow-long` bila cerita multi-langkah benar-benar menuntutnya.
2. **Visual Pacing Guardrails (Auto-Fail di `build.py` & `verify_hf_episode.py`)**:
   - **Detik 0–3 (Opening Pacing)**: Visual pembuka (`cinema_hook` / `photo_hook`) wajib memiliki animasi **slow zoom-in** kontinu (`scale 1.0 → 1.12`) dan teks pembuka **muncul bertahap mengikuti ritme VO** (dilarang menampilkan seluruh blok teks utuh secara statis di detik ke-0).
   - **Anti-Aset Kembar di Scene Kolase/Polaroid**: Di `newspaper_collage` maupun `gallery_strip`, **tiap slot wajib memakai foto, ikon, atau diagram yang berbeda** (dilarang mengulang satu file foto untuk beberapa slot — divalidasi sampai SHA-256 isi file).
   - **Batas Slide Teks Polos Maksimal 1 Scene per Episode**: Maksimal **1 scene** per episode boleh berupa slide teks polos (`paper_intertitle`, `spotlight_intro`, `spotlight_contrast`, atau `spotlight_finale` tanpa prop visual). Seluruh scene lainnya **wajib** membawa objek visual, foto 35mm, grafik/diagram (`cutting_mat_compare`, `diagram_board`), atau potongan headline/dokumen bukti (`headline_evidence`, `cutting_mat_dossier`).
3. **BANNED by Default (Auto-Fail / Reject)**:
   - **DILARANG** menulis HTML/CSS kartu rounded (`border-radius`) bertumpuk ala slide PowerPoint / dashboard web, atau memasang header `FACT. | PILLAR / NUM` statis di setiap scene (tanda `FACT.` cukup muncul tenang di `spotlight_finale`).
   - **DILARANG** memakai latar warna hex polos (`#0A0B0F` / `#F4EFE4` datar) tanpa tekstur fisik nyata (`FACT_hf_kit/textures/` atau foto 35mm).
   - **DILARANG** memakai `splitcard` kotak hitam berborder merah/oranye (`make_ui_card.py` dipensiunkan) atau membuat cutout prop 3D AI generik melayang di pojok (robot plastik, kardus polos, tanda tanya 3D, celengan, koin anonim).
   - **DILARANG** menumpuk >2 blok teks yang mengulang kata sama di satu layar.
   - **DILARANG** memakai kartu ending bot `TIM A vs TIM B` / `TULIS DI KOMENTAR` / `Drop prediksi lu di bawah!`. Tutup dengan `spotlight_finale` (idealnya dilengkapi prop visual/bukti agar tidak menghabiskan kuota slide teks polos) yang langsung selesai saat VO berakhir untuk seamless loop.
   - **DILARANG** efek `ccburnfilm`, glow neon berlebihan, dan animasi *idle floating/breathing* pada teks yang sudah mendarat.
4. **Opening Conflict/Curiosity & Anti-Ad Check (`0–3s`)**:
   - Frame `t = 0.0s` langsung membuka visual 35mm yang bergerak (slow zoom) dan kata-kata pembuka langsung masuk bertahap seiring VO mulai di `0.1s` sehingga konflik/anomali langsung terbaca bahkan saat HP dibisukan.
   - **Anti-Ad Guardrail**: Jangan pernah membuka dengan visual yang menyerupai iklan promo/e-wallet tanpa konflik atau pertanyaan jelas.
5. **Minimum Scene Structure, Zero-Error Gate & Storyboard Review**:
   - Minimal `>= 5` shot sub-composition di `compositions/`, lulus `npx --yes hyperframes check <EP> --json` (**0 lint/layout/contrast/craft/audio error**), dan wajib inspeksi visual `storyboard/storyboard.jpg` hasil `FACT_hf_kit/engine/storyboard.py` sebelum render final.
6. **Poster-Grade Cover (`output/thumbnail.png`)**: Diekstrak dari frame hero terkuat via `make_thumbnail.py` dan diverifikasi keterbacaannya pada ukuran grid HP di `output/thumbnail-preview.png`.

## Review naskah sebelum VO (semua pilar, termasuk berita)

Muse memilih satu cerita dan mengerjakan satu versi episode sesuai [arah produksi FACT](docs/riset_narasi_dan_distribusi.md#review-editorial-untuk-episode-baru). Buka pada kejadian yang penonton kenal, ikuti prosesnya di layar sampai ke titik yang mengubah hasil, lalu tunjukkan akibatnya. Di catatan naskah episode, rangkum pertanyaan penonton, jawaban satu kalimat, bukti (tautan sumber asli atau hasil pengamatan), dan batas kesimpulannya.

- **Hook detik ke-0 wajib menembak konflik, anomali, atau rasa rugi (anti-gaya berita TV).** Kalimat pertama (0–3 detik) harus langsung melempar gesekan, kejanggalan, atau risiko rugi yang langsung dirasakan penonton — misalnya *"HP lu bilang pembayaran berhasil. Kasirnya bilang belum masuk. Lu scan lagi?"* atau *"Wi-Fi full bar di sebelah router, tapi video tetap muter-muter?"*. **DILARANG** membuka dengan gaya pembawa berita TV/press release seperti *"Baru-baru ini Kementerian X meluncurkan..."*, *"Bareskrim resmi menangkap..."*, atau *"Perusahaan Y mengumumkan kebijakan baru..."*. Jika berita berasal dari laporan/instansi, taruh nama pelapor/sumbernya sesudah konflik utama memancing rasa ingin tahu (atau jadikan pembatas ringkas tanpa mengubah ritme hook menjadi pembacaan berita).
- **Tahan kesimpulan utama sampai detik 18–20.** Jangan membocorkan jawaban inti atau keputusan final di detik ke-5 sampai ke-12. Susun eskalasi retensi:
  - **0–3 detik**: Tembak konflik, anomali, atau rasa rugi.
  - **3–18 detik**: Kupas mekanisme, bukti dokumen/grafik, dan petunjuk sebab-akibat langkah demi langkah yang membangun ketegangan tanpa membunuh rasa penasaran.
  - **18–20+ detik**: Buka **kesimpulan utama / jawaban final / aksi konkret** tepat di detik 18–20, lalu tutup langsung saat VO selesai agar menyambung menjadi **seamless loop**.
- **Pilih sudut cerita sebelum menulis VO.** Baca sumber sampai menemukan detail yang mengubah jawaban untuk satu situasi nyata. Di catatan naskah yang sudah ada, tulis pertanyaan spesifik penonton dan jawab dengan detail itu. Misalnya, dari pengumuman diskon Nataru, ambil satu tanggal pulang lalu cek moda mana yang masih masuk periode insentif pada tanggal itu. Bedakan tanggal perjalanan dan tanggal pembelian. Untuk cerita penjelasan, cari detail yang menerangkan kenapa hasil yang terlihat bisa berbeda.
- **Uji apakah isi VO menjawab hook (semua pilar).** Ambil kalimat persis dari VO yang menurut Muse menjawab hook. Tutup pembuka, lalu baca kalimat jawaban itu sendiri. Pertanyaan apa yang betul-betul terjawab? Bandingkan dengan pertanyaan pembuka dan bukti di catatan review. Misalnya, jawaban “jadwal PHK belum diputuskan” menjelaskan kapan, sementara “pekerjaannya diambil alih AI?” menanyakan siapa yang mengerjakan tugasnya. Jika sumber hanya membahas rencana perusahaan, jelaskan di VO sejauh mana peran AI sudah diketahui atau persempit hook ke hal yang bisa ditunjukkan. Lakukan revisi yang sama saat pertanyaan tentang penyebab malah dijawab dengan prosedur atau syarat. Pastikan jawaban utama tetap ditahan hingga detik 18–20 setelah konteks dan bukti dibangun.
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
- **Hook.** Detik ke-0 wajib langsung menembak konflik, anomali, atau rasa rugi yang dialami penonton — hindari pembuka datar bergaya berita TV/siaran pers. Di episode QRIS, HP bilang berhasil tapi kasir bilang belum masuk langsung memicu takut bayar dua kali.
- **Isi.** Saat review sebelum VO, cocokkan tiap bagian dengan pertanyaan pembuka. Pertahankan detail yang memberi petunjuk, menjelaskan proses, atau menunjukkan akibatnya. Di episode pemerasan lewat foto, cara pelaku memakai foto masih satu cerita. Kasus CS palsu bisa jadi episode tersendiri. Beri petunjuk dan bukti secara bertahap di detik 3–18, lalu **tahan kesimpulan utama sampai detik 18–20** agar penonton bertahan sampai penutup.
- **Batas Kognitif Maks 2–3 Angka Sederhana di VO**: Dilarang menjejali >3 angka besar/triliunan atau istilah pasar modal/akuntansi dalam video 25 detik. Pilih 1 perbandingan paling tajam untuk VO, dan taruh detail pendukung di visual berlabel.
- **Ending.** Akhiri saat pertanyaan awal terjawab dan akibatnya jelas. Tambahkan ajakan komentar hanya jika penonton bisa menjawab dari pengalamannya sendiri.
- **Evaluasi.** Sesudah lima episode tayang, bandingkan dengan episode terdahulu yang durasinya mirip pada platform dan umur posting yang sama. Utamakan rata-rata waktu tonton jika tersedia. Catat views secara terpisah. Untuk menilai dugaan penonton pergi pada kalimat tertentu, cocokkan waktunya dengan grafik retensi bila tersedia.

## 3. Mandatory Production Workflow (VO-First · v8 Cinema-Collage Engine)
Untuk episode baru yang masuk tahap VO, Muse menyerahkan `vo-studio.md` **dan** `image-prompts.md` bersama `script.md` setelah review naskah. Isi [template Text dan Style](FACT_template_v3/vo-studio.md) dari naskah final (cocokkan teks semua blok secara berurutan dengan `script.md` setiap kali direvisi), dan isi [template Prompt Foto Editorial v8](FACT_template_v3/image-prompts.md) berisi **2–4 prompt foto 35mm / prop kolase fisik** (atau langsung generate lewat image-generator Antigravity bila dikerjakan oleh Muse).

1. **VO + Editorial Photos (+ Optional BGM) First**: Siapkan `assets/vo.wav` (Google AI Studio), 2–4 foto dokumenter/kolase di `assets/images/*.jpg`, `words_trimmed.json` (timestamp per kata dari `vo_trimmed.wav`), dan opsional `assets/bgm.mp3` (default pakai `"BG Music.mp3"` di root).
2. **Author Declarative `<EP>/shots.py` & Compile via `FACT_hf_kit/engine/build.py`**:
   - Tulis **1 file `<EP>/shots.py`** (~80–120 baris, `META = {"style": "cinema", "film_grain": True, ...}`) memakai 12 shot kinds Cinema-Collage di [FACT_hf_kit/engine/KINDS.md](FACT_hf_kit/engine/KINDS.md) (contoh referensi: [FACT_TECH_016_cinema/shots.py](FACT_TECH_016_cinema/shots.py)).
   - Jalankan `python3 FACT_hf_kit/engine/build.py <EP>` → otomatis menghasilkan `compositions/shot_*.html`, `compositions/film_grain.html` (12fps 35mm grain), `index.html`, `shot_times.json`, `sfx_cues.json`, dan menyalin `FACT_hf_kit/textures/`.
3. **Audio Prep (Auto-Trim Pacing + Real Foley / Tactile Micro-SFX)**:
   - Jalankan `python3 FACT_hf_kit/tools/prepare_audio.py --vo <EP>/assets/vo.wav --bgm "BG Music.mp3" --sfx-spec <EP>/sfx_cues.json --out <EP>/assets/audio` → menghasilkan `vo_trimmed.wav` (`-16 LUFS`), `bgm.mp3`, `sfx_layer.wav` (otomatis memakai foley asli di `FACT_hf_kit/sfx/` jika ada, fallback ke micro-SFX sintetis organik), dan `audio_map.json`.
4. **Automated Check & Storyboard Visual Inspection Before Render**:
   - Jalankan `npx --yes hyperframes check <EP> --json` (**0 lint/layout/contrast/craft/audio error**).
   - Jalankan `python3 FACT_hf_kit/engine/storyboard.py <EP>` → menghasilkan `<EP>/storyboard/storyboard.jpg` (1 frame per shot + teks VO-nya).
   - **Wajib inspeksi visual `storyboard/storyboard.jpg`**: pastikan Frame 0 langsung hidup, zero overlap/clipping, teks bersih dari objek/tangan, dan kontras tajam. Perbaiki di `shots.py` lalu rebuild jika ada defect.
5. **Delivery Render, Cover Extraction & Final Verification**:
   - Jalankan `HYPERFRAMES_BROWSER_PATH=/usr/bin/google-chrome npx --yes hyperframes render <EP> --quality delivery -o <EP>/output/<EP>.mp4` (~2–3 menit).
   - Jalankan `python3 FACT_hf_kit/tools/make_thumbnail.py --video <EP>/output/<EP>.mp4 --at <hero_sec> --out <EP>/output` dan cek visual `output/thumbnail-preview.png`.
   - Tulis `<EP>/REVIEW.md` dan `<EP>/output/publish_kit.md`, lalu jalankan `python3 FACT_hf_kit/tools/verify_hf_episode.py --ep <EP> --stage final --require-threads` (MUST exit `0`).
6. **Mandatory Multi-Platform Publish Kit (Every Episode)**:
   - Siapkan `output/publish_kit.md` dengan jalur MP4 final dan caption siap pakai untuk lima channel FACT. Pakai satu master vertikal yang sama dan ikuti [alur penjadwalan di Buffer](docs/riset_narasi_dan_distribusi.md#distribusi-lima-channel-lewat-buffer).
     - **X (Twitter)**: Caption ringkas yang menjelaskan manfaat atau temuan utama video. Pakai keyword alami dan maksimal satu hashtag kalau relevan.
     - **Threads**: Buat heading `## Threads` dan isi dengan caption satu atau dua kalimat. Beri konteks yang langsung kebaca sebelum penonton memutar MP4. Maksimal 500 byte UTF-8.
     - **Instagram Reels**: 1-line scroll-stopping hook before `...more`, short body, CTA question, and 4–5 targeted Indonesian hashtags.
     - **TikTok**: Ultra-short 1–2 line curiosity caption (never blocks visuals) + 3–4 searchable hashtags.
     - **YouTube Shorts**: Clickable **Title** (`<= 60` characters) + concise **Description** + 3 hashtags (`#shorts` + 2 topic tags).
   - Always deliver `output/thumbnail.png` (`1080×1920`) and verify `output/thumbnail-preview.png` (`360px` feed width).
