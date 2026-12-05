# Roadmap Upgrade Motion v10 (Setelah 3 Episode Seri 1 Tayang)

## Milestone Trigger (Wajib Diingatkan Otomatis oleh AI / Muse)
- **Tahan dulu** implementasi kode v10 selama produksi & tayang **3 episode awal Seri 1 (`FACT_FINANCE_030` EP 01, `FACT_FINANCE_031` EP 02, `FACT_FINANCE_032` EP 03)** supaya ritme publikasi konsisten dan data retensi terkumpul lebih dulu.
- **Trigger:** Segera setelah **`FACT_FINANCE_032` (EP 03)** selesai diproduksi / tayang, **AI (Antigravity / Muse) wajib langsung mengingatkan user** untuk mengeksekusi upgrade motion v10 berikut ke dalam `FACT_hf_kit/engine/cinema_kinds.py`.

---

## 4 Upgrade Motion Utama (Port dari `BubbleBrainBB/BB-Video` · Lisensi MIT → `FACT_hf_kit`)

1. **Rolling Odometer Digits (Strip `0–9` Vertikal):**
   - Angka hero (`+6,17%`, `3,01%`, `847`, `-9,48 JUTA`) tidak lagi hanya memakai teks *count-up* standar, tapi tiap digit bergulir vertikal dalam *overflow clip* layaknya odometer mekanis (referensi: `X.stat` di `skills/bb-video/promo/runtime/swiss.js`).
   - Target shot: `swiss_polarity_numbers`, `swiss_drop_dark`, `swiss_dot_field`, dan `swiss_slash_drain`.

2. **Baseline Mask-Reveal Typography:**
   - Kata/baris judul (`swiss_hook`, label punchline, teaser akhir) muncul naik keluar dari garis *baseline* (`clip-path: inset(...)` + `translateY`) alih-alih sekadar *fade opacity* sederhana.

3. **3-Polarity Ground System (+ Accent Red Solid Full-Bleed):**
   - Tambah mode kanvas ke-3: **Accent Red Solid (`#E5381F` / `#CC1A21`)** dengan tipografi hitam `#111111` kontras tinggi (selain Cream `#F1F0EB` / `#FAF7F2` dan Obsidian `#060607`) khusus untuk momen *shock stat* atau *plot twist* di tengah video.

4. **Kinetic Wipe Transitions (`whip`, `dot`, `bands`) + Damped Spring + Dead-Air Check:**
   - Tambahkan opsi transisi v10 ke `build.py` / `cinema_kinds.py`:
     - `whip`: sapuan balok diagonal miring antar-polaritas.
     - `dot`: lingkaran merah mengembang menutup layar lalu menyusut membuka scene baru.
     - `bands`: 4 bilah vertikal jatuh berurutan menyapu pergantian scene.
   - Tambahkan kurva *damped spring* (~4% *overshoot* natural) untuk hentakan UI/stat dan **dead-air pacing check** (`<= 0.6s` layar statis tanpa gerak baru).

---

## Opsi Ekspansi Lanjutan (Setelah Seri 1 v10 Stabil)
- **Seri 2 (Permainan Duit Besar):** Adaptasi gaya `dossier` (`BB-Video/skills/bb-video/styles/dossier/STYLE.md`) — re-typeset dokumen resmi/surat keputusan, kamera *push-in* dari halaman penuh ke 1 kalimat kunci lalu disapu stabilo/bar merah + foto halftone B&W non-AI.
- **20% AI / Tech RI:** Adaptasi gaya `blueprint` (`styles/blueprint/STYLE.md`) — kanvas biru *cyanotype* + garis teknik tergambar progresif + lingkaran koreksi pensil merah.

---

## Prinsip yang Tetap Dipertahankan (Jangan Diubah)
- **Engine Render:** Tetap **HyperFrames (`FACT_hf_kit`)** tanpa mengaktifkan 6-subframe motion blur penuh agar waktu render episode 42 detik tetap cepat (~3–4 menit).
- **Audio & Voiceover:** Tetap **ElevenLabs `eleven_v4` (Liam `TX3LPaxmHKxFdv7VOQHJ`, `language_code="id"`, `apply_text_normalization="on"`, `tempo 1.14`, `target-pause 0.18`)** (dikalibrasi dari evaluasi EP 01 agar ritme natural di `34–38s`) dan `--remap-words`.
- **Guardrails:** Zero-AI visual untuk berita, 4-Beat Anti-Spoiler, `check_script_v82.py`, `verify_hf_episode.py`, dan `publish_kit.md` / `captions.txt`.

## Referensi Hasil Uji Lokal
- Repo referensi: `https://github.com/BubbleBrainBB/BB-Video` (`skills/bb-video/promo/runtime/swiss.js`, `styles/swiss/STYLE.md`, `styles/dossier/STYLE.md`)
- Hasil uji lokal `9:16`: `bb_swiss_test_9x16.mp4` (23 detik @ 30fps, 3,82 MB, `l1–l4` sinkron dengan VO Liam `FACT_FINANCE_030`).

---

## Log Evaluasi Seri 1 (Pra-v10)

| Episode | Jadwal Tayang | Tempo / Durasi | YT Shorts | TikTok | IG Reels | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `FACT_FINANCE_030` (EP 01) | Jumat, 4 Des 2026 `19.00 WIB` | `tempo 1.28` / `~33s` | `1.3K` views · `42,5%` stayed · `39%` APV | `207` views · `23,9s` avg · `57%` retention | `132` views · `9s` avg · `51,7%` skip rate | VO terasa agak ngebut; hook terlalu teknis/makro buat IG. |
| `FACT_FINANCE_031` (EP 02) | Sabtu, 5 Des 2026 `19.00 WIB` | `tempo 1.14` / `38,23s` | Pending | Pending | Pending | Tes tempo natural + topik relasional gaji Rp8 jt. |
| `FACT_FINANCE_032` (EP 03) | Minggu, 6 Des 2026 `19.00 WIB` | Pending | Pending | Pending | Pending | Selesai tayang/produksi → trigger upgrade v10 hari Senin. |
