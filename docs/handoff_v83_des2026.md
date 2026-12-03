# FACT Handoff Sesi 3 Des 2026 — Upgrade v8.3.1, ElevenLabs, & Pivot Serial 35–45s

Dokumen ini menyimpan seluruh konteks, temuan data, dan keputusan produk dari sesi 3 Des 2026 supaya bisa langsung dilanjutkan dari **GitHub Codespaces (lewat Termux Android `gh codespace ssh`)** atau perangkat lain tanpa kehilangan konteks.

---

## 1. Apa yang Sudah Selesai di Repo (`main`)
1. **Commit `0cee023` — Engine `v8.3` (`bright_cover` & `split_cover` + Fast-Beat `< 2,5s`):**
   - Menambahkan `bright_cover` dan `split_cover` ke [FACT_hf_kit/engine/cinema_kinds.py](../FACT_hf_kit/engine/cinema_kinds.py) (plus dukungan `beat_badge` di `cinema_hook`), dengan beat visual S01 pasca-hero wajib mendarat `< 2,50s` (`<= 2.20s` start).
   - [FACT_hf_kit/engine/storyboard.py](../FACT_hf_kit/engine/storyboard.py) kini otomatis memotret **`F0 STOP-SCROLL (0.50s)`** dan **`F1 BEAT CHECK (2.45s)`**.
   - Terverifikasi lolos `hyperframes check` (0 error), `verify_hf_episode.py`, dan inspeksi visual di [FACT_FINANCE_026_v83/](../FACT_FINANCE_026_v83/) dan [FACT_FINANCE_026_v83_split/](../FACT_FINANCE_026_v83_split/).
2. **Commit `2de0a6d` — `v8.3.1` Zero-AI Visual + `FACT_FINANCE_029`:**
   - Menghentikan generate foto berita AI (Nano Banana) karena menurunkan *reach* non-follower di IG Reels/TikTok meski label AI dinyalakan.
   - Menambahkan [FACT_hf_kit/tools/fetch_stock_photo.py](../FACT_hf_kit/tools/fetch_stock_photo.py) (Unsplash API via `UNSPLASH_ACCESS_KEY` + fallback otomatis Wikimedia Commons 0-key, auto-crop `9:16` + catat kredit ke `photo_credits.md`).
   - Menyiapkan paket pra-VO [FACT_FINANCE_029/](../FACT_FINANCE_029/) (*86% Dana Investasi Danantara di Luar Negeri*) lengkap dengan 2 foto nyata non-AI (`jakarta-financial-dusk.jpg` & `jakarta-scbd-real.jpg`) dan lulus `check_script_v82.py`.
3. **ElevenLabs CLI Onboard (Lokal Laptop Kantor):**
   - Sudah terhubung ke `.env` lokal di laptop kantor (`ELEVENLABS_API_KEY`, ter-ignore git). **Belum** membuat script generator ElevenLabs di repo dan **belum** memilih `Voice ID` / *Instant Voice Clone*.

---

## 2. Temuan Evaluasi Jujur (3 Des 2026) & Alasan Pivot

- **Data Batch `v8.2.1`:**
  - YT Shorts: `FACT_FINANCE_028` (`490 views`, `25,21% stayed`, `77,75% APV`), `FACT_FINANCE_027` (`476 views`, `24,5% stayed`, `80% APV`), `FACT_AI_021` (seed `14 views`, `40,0% stayed`, `146,94% APV`). Seluruh 4/4 pembuka gelap `>= 450 views` mentok `24–28% stayed` → resmi masuk Skenario A (`v8.3`).
  - IG Reels: `027` (`105 views`, `45,7% skip`, `10s AWT`), `028` (`51 views`, `44,4% skip`, `8s AWT`), `021` (`107 views`, `44,9% skip`, `11s AWT`) — hook lolos 3s (~55%), tapi berhenti di ~100 views karena **nyaris 0 Shares/Saves**.
  - Akar masalah terbesar: **28.351 views YT → hanya 10 subs (`0,035%`)** & **9.912 views TikTok → hanya 6 shares (`0,06%`)**. Naskah 22 detik masih terasa seperti "rangkuman headline berita" yang rapi tapi tidak memicu orang untuk *Save*, *Share*, atau *Follow*.

---

## 3. Keputusan Strategi Baru (Siap Dieksekusi di Sesi Berikutnya)

### A. Pivot Isi ke **Opsi B: Format Serial `35–45 Detik` (`95–125 Kata`)**
Menggabungkan pelajaran dari akun viral RI (*Kacaurus* `54M views/30 hari` lewat serial bernomor & tensi, serta *Ngomongin Uang / Big Alpha / Raymond Chin* lewat dampak nyata ke dompet & mekanisme sistem):

1. **Seri 1 (60% slot) — `"JEBAKAN DUIT KELAS MENENGAH RI"`** *(magnet Share & Save di IG/TikTok/YT)*:
   - `EP 01`: *Gaji UMR Naik 6%, Kenapa Hidup Lu Tetap Makin Berat?* (inflasi resmi vs harga belanjaan riil + pelemahan rupiah).
   - `EP 02`: *Gaji Rp8 Juta, Tapi Uang Bersih yang Lu Nikmati Cuma Segini?* (bedah potongan & biaya tak terlihat — magnet Save).
   - `EP 03`: *Jebakan "Cicilan 0%" & PayLater — Gimana Mereka Tetap Cuan dari Lu?*
   - `EP 04`: *Kenapa Harga Rumah Nggak Pernah Turun Padahal Banyak yang Nggak Kebeli?*
   - `EP 05`: *Simpan Rp50 Juta di Tabungan Biasa 5 Tahun — Daya Belinya Hilang Berapa?*
2. **Seri 2 (40% slot) — `"CARA KERJA PERMAINAN DUIT BESAR"`**:
   - Bongkar mekanisme kasus besar RI langkah demi langkah (`EP 01` Trik Saham Gorengan, `EP 02` Cucu Perusahaan Lolos Audit, `EP 03` 86% Dana Investasi Offshore — atau teruskan `FACT_FINANCE_029`).

### B. Suara & Visual
- **Visual:** 100% Zero-AI (`v8.3.1` `bright_cover` / `split_cover` + `fetch_stock_photo.py` / Mode 0-Foto) + BGM Non-AI di `"BG Music.mp3"`.
- **Voice Over:** **ElevenLabs API** (`Multilingual v2` / `v3`, `Stability 35–45%`, `Style 15–25%`) — sangat disarankan memakai **1 *Instant Voice Clone* suara asli user** (rekam 90 detik dengan energi cepat-tegas ala FACT) agar aksen Indonesia 100% natural dan eksklusif.

---

## 4. Checklist Setup GitHub Codespaces + Termux Android

1. **Di GitHub (sekali saja lewat browser):**
   - Buka `github.com/settings/codespaces` → bagian **Codespaces Secrets** → klik **New secret** dan tambahkan untuk repo `fact.`:
     - `ELEVENLABS_API_KEY` *(buat/copy dari dashboard ElevenLabs → Developers → API Keys)*
     - `UNSPLASH_ACCESS_KEY` *(Access Key Unsplash Anda)*
   - *(Opsional setelah bikin Voice Clone)*: tambahkan `ELEVENLABS_VOICE_ID`.
2. **Di Android (Termux):**
   ```bash
   pkg update && pkg install gh openssh
   gh auth login
   gh codespace create -r hyperliquidrama-ops/fact. -b main
   gh codespace ssh
   ```
   *(Di dalam Codespace, cek `python3 --version`, `ffmpeg -version`, `node -v`, dan `pip install elevenlabs pillow` jika belum terpasang.)*

---

## 5. Prompt Siap Copy-Paste untuk Melanjutkan di Sesi Baru

```text
Baca docs/handoff_v83_des2026.md dan AGENTS.md terlebih dahulu.
Lanjutkan setup tahap berikutnya:
1. Buat script `FACT_hf_kit/tools/generate_vo_elevenlabs.py` (memakai `ELEVENLABS_API_KEY` dari env / `.env`) untuk:
   - list/cek voice (`--list-voices`) termasuk Voice ID custom/clone saya
   - generate `assets/vo.wav` langsung dari `<EP>/vo_copypaste.txt` (plus cek `words_trimmed.json`).
2. Longgarkan batas durasi & kata di `AGENTS.md`, `FACT_hf_kit/tools/check_script_v82.py`, dan `FACT_hf_kit/tools/verify_hf_episode.py` untuk mendukung Format Serial `35–45 detik` (`90–130 kata`, batas keras `<= 48s`).
3. Buatkan paket Gate 1 lengkap `EP 01` Seri `"JEBAKAN DUIT KELAS MENENGAH RI"` (*Gaji Naik 6%, Kenapa Hidup Lu Tetap Makin Berat?*) lengkap dengan visual cheat-sheet/perbandingan agar memicu Save & Share, lalu verifikasi `check_script_v82.py`.
```
