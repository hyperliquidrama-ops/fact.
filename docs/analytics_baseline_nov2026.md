# FACT Analytics Baseline & Evaluasi Batch v8.2.1 (18 Nov – 2 Des 2026)

Dokumen ini menyimpan ringkasan angka baseline dari ekspor `yt shorts.zip` dan `tiktok.zip` (18–30 Nov 2026) serta temuan awal `FACT_FINANCE_028`, supaya evaluasi di laptop lain (Minggu, 6 Des 2026+) langsung punya pembanding lengkap hanya dengan `git pull`.

---

## 1. Baseline Pra-v8.2 (18–30 Nov 2026)

### YouTube Shorts (29 video aktif `>= 100 views`)
- **Total views:** `28.351` · **Engaged views:** `9.845` · **Subscribers:** `10` (`0,035%`) · **Regular viewers:** `0`
- **Overall Stayed to watch:** `37,12%` (**median `32,5%`**, mean `35,0%`, min `17,7%`, max `60,3%`)
- **Overall Average % Viewed (APV):** `75,02%` (**median `67,0%`**, mean `75,0%`, min `47,2%`, max `148,15%`)

**Pemenang Data (`Stayed` tertinggi — semua topik uang publik, saham, kebijakan & tech berdampak RI):**
| Video | Stayed to watch | APV | Views |
| --- | ---: | ---: | ---: |
| `Rp386 Triliun Bocor? Ini Hitungan 'Kalau'` | **60,3%** | 59,0% | 1.154 (3 subs) |
| `AS Batasi Chip AI, Indonesia Masuk Daftar` | **59,7%** | **125,7%** | 1.517 |
| `Saham DSSA Digoreng, Untung Diduga Rp10 Triliun?` | **56,5%** | 69,1% | 1.162 |
| `83% Nurut Saran AI Soal Duit?` | **49,6%** | 47,2% | 1.274 |
| `MSCI Coret 8 Saham RI, IHSG Malah Naik?` | **49,1%** | 66,8% | 1.045 |
| `Danantara Laba Rp203 Triliun, Beneran Untung?` | **48,2%** | **111,1%** | 1.151 |
| `BI Rate Naik 6%, Rupiah Kok Masih Lemah?` *(v8 Frame-0 gelap)* | 27,4% | **148,2%** | 1.011 |

**Pecundang Data (topik harian/tips & berita korporat asing tanpa dampak RI — dijeda 30 hari):**
- `Cashback 50% vs Diskon Rp15 Ribu` (`17,7%`), `QRIS Kasir` (`18,6%`), `Wi-Fi Penuh/Kamar` (`19,8%–20,4%`), `Anthropic IPO` (`20,6%`, `169 views`), `Jurnal ChatGPT` (`23,7%`).

### TikTok (18–29 Nov 2026)
- **Total views:** `9.912` · **Likes:** `201` (`2,03%`) · **Comments:** `14` · **Shares:** `6` · **Profile views:** `15`
- Sempat naik ke `2.596` (25 Nov) & `1.867` (26 Nov), lalu turun ke `491–555` (28–29 Nov) bertepatan dengan peringatan/warning TikTok (banding diterima & warning bersih per akhir Nov / awal Des).

---

## 2. Titik Transisi: `FACT_FINANCE_028` (Deflasi BPS, v8.2 pra-fix, 1 Des `19.00 WIB`)
- **Hasil 13 jam pertama:**
  - **IG Reels:** Skip rate **`45,7%`** (`54,3%` bertahan lewat 3 detik) · **AWT `10s`** (dari durasi `21,6s`). *(Sehat untuk akun baru pasca-appeal!)*
  - **YouTube Shorts:** `Stayed to watch` **`21,7%`** ❌
  - **TikTok:** `Average watch time` **`4,83s`** ⚠️
- **Akar masalah yang ditemukan & langsung diperbaiki di commit `68420ea` (`v8.2.1`):**
  1. Di `cinema_hook` v8.2 awal, baris kedua (`KOK TETAP MAHAL?`) masih menunggu kata VO di detik ke-3 (`2.8s`), sehingga selama 2,5 detik pertama layar cuma menampilkan `"HARGA TURUN 0,04%,"` (koma menggantung tanpa konflik + angka mini datar).
  2. **Perbaikan `v8.2.1` (`68420ea`):** Baris konflik `hero` otomatis *snap-cascade* selesai dalam **`<= 0,50s`**, sehingga **seluruh paradoks 2 baris utuh langsung terbaca di setengah detik pertama**; `storyboard.py` kini memotret `F0 STOP-SCROLL (0.50s)`.

---

## 3. Batch Uji `v8.2.1` (Mulai 2 Des 2026)

Standar aktif di seluruh batch ini:
- **Engine:** `68420ea` (`0.50s` instant 2-line paradox hook, `0/1` plain-text slide, seamless loop).
- **Narasi & VO:** Beachhead `80% Finance / 20% AI-Tech RI` (wajib kaitan Indonesia), 4-Beat Anti-Spoiler, TTS `Orus` `165–175 WPM`.
- **Ritme Upload & Keamanan Akun:**
  - **IG Reels:** Maks `1 video/hari` (upload native/manual dari HP atau Meta Business Suite + nyalakan `AI label`; nonaktifkan Buffer IG).
  - **TikTok:** `1–2 video/hari` (jarak `>= 6 jam`, schedule native TikTok + WAJIB nyalakan `AI-generated content`).
  - **YouTube Shorts:** `1–2 video/hari` (jarak `>= 6 jam`).
- **Episode pertama batch `v8.2.1`:**
  1. `FACT_FINANCE_027` — *600 Anak BUMN Mau Dipangkas. Kenapa?* (`24,6s`, `9,8/10`)
  2. `FACT_AI_021` — *Nvidia Bawa Rp80T, Padahal Chip Dibatasi?* (setelah fix audio tail `"Washington."`)
  3. Episode lanjutan tanggal `3–6 Des 2026`.

---

## 4. Kriteria Evaluasi Hari Minggu & Garis Keputusan 14 Hari

Saat evaluasi (6 Des 2026 dan 15 Des 2026), bandingkan metrik batch `v8.2.1` vs baseline 18–30 Nov:
- **Sinyal Lanjut Gas:**
  - Median `Stayed to watch` YT Shorts naik dari `32,5%` → **`>= 50–65%+`** dan `APV` stabil **`>= 85–100%+`**.
  - IG `Skip rate` bertahan **`<= 45–50%`** dan mulai muncul *Shares* / *Followers* baru.
  - TikTok `AWT` naik ke **`>= 8–12s+`**, like rate **`>= 3–4%+`**, ada dorongan keluar dari pool awal (`> 1k` views).
- **Sinyal Pivot Terukur (jika masih mentok setelah 10–15 episode `v8.2.1`):**
  - Jika `Stayed` YT Shorts tetap `< 35%` meski hook `0,50s` sudah bersih dan topik sudah 80/20 RI → **plafon ada di format *faceless + TTS***; langsung A/B test **2 episode pakai suara asli manusia** (dan/atau upgrade visual `v9` memakai B-roll bergerak / variasi layout S02–S06 berdasarkan referensi video pemenang yang disimpan user).

---

## 5. Update 2 Des 2026 (Sore) — Hasil Awal `v8.2.1`, Tes Penentu `FACT_AI_021`, & Hipotesis `v8.3`

### Data YT Shorts Manual Upload (Per `2 Des 14:49 WIB`)
- **`FACT_FINANCE_027`** (*600 Anak BUMN Danantara*, `v8.2.1` `0,50s` hook, `Orus`, upload manual pagi `10.00–11.00 WIB`): **`476 views`**, **`24,5% stayed`**, **`80% APV`**.
- **`FACT_FINANCE_028`** (*Deflasi BPS*, `v8.2` pra-fix, upload manual `1 Des 19.00 WIB`): **`14 views`** *(seed feed test belum didorong)*, `44,4% stayed`, `146% APV` (sementara di IG Reels: `45,7% skip` / `54,3%` bertahan >3s, `10s AWT`; di TikTok: `4,83s AWT`).

### Pola Kritis yang Terbaca (Perbandingan Langsung `v6/v7` vs `v8/v8.2.1`)
Membandingkan pemenang `v6/v7` (`FACT_FINANCE_025` `60,3%`, `FACT_AI_016` `59,7%`, `FACT_FINANCE_024` `56,5%`, `FACT_FINANCE_017` `49,1%`, `FACT_FINANCE_018` `48,2%`) vs seluruh episode pembuka gelap `v8/v8.2.1` (`026` `27,4%`, `022` `32,5%`, `027` `24,5%`):
1. **Layar Terang / Kontras Grafis Ekstrem (`48–60,3%`) vs Foto Malam Gelap-Redup (`24–32%`):** Semua episode v8/v8.2.1 memakai foto malam gelap di 50% atas layar (`cinema_hook`), sedangkan pemenang `v6/v7` dibuka dengan latar krem terang (`016`, `017`) atau *split-screen* angka kontras ekstrem (`018`) / headline raksasa + elemen bergerak aktif (`025`).
2. **Kecepatan Beat Visual `0–4 detik`:** Di `FACT_FINANCE_027`, setelah `0,50s` selesai, layar diam statis tanpa elemen baru dari **`0,50s` sampai `5,50s`** (`5 detik` penuh), sedangkan `FACT_FINANCE_025` (`60,3%`) menyuntikkan elemen visual baru di `2,50s`, `3,28s`, dan `4,72s`.

### Tes Penentu (`Litmus Test`): `FACT_AI_021` (Nvidia Batam Rp80T — `2 Des 19.00 WIB`)
*(Catatan: di `FACT_AI_021.mp4` versi pertama `09:48 WIB`, kata terakhir `"Washington."` terpotong di `26,30s` dan S05 tertulis `"diminta"` → sudah diminta ke Muse untuk diperbaiki sebelum upload `19.00 WIB`.)*

**Keputusan Langsung di Session Baru (Setelah Cek Angka `FACT_AI_021` & `027`):**
- **Skenario A — Jika `FACT_AI_021` di YT Shorts juga mentok `20–30% stayed`:**
  - **Terbukti 100%** bahwa `cinema_hook` foto malam gelap kalah di YT Shorts (karena topik Nvidia Batam `021` hampir identik dengan video #1 `FACT_AI_016` yang mencetak `59,7%`).
  - **Aksi langsung (`v8.3`):** Tambahkan varian **S01 Bright Editorial Cover / Split-Screen** di `FACT_hf_kit/engine/` (terinspirasi `FACT_AI_016` `59,7%` & `FACT_FINANCE_018` `48,2%`: latar kertas terang atau split kontras tinggi + cutout/objek fokus + wajib ada beat visual baru di `< 2,5–3,0 detik` pertama), sambil tetap mempertahankan Cinema-Collage `S02–S06`.
- **Skenario B — Jika `FACT_AI_021` melonjak ke `50%+ stayed`:**
  - Masalah `027` hanya di diamnya S01 `5,5s` dan kalimat pembuka yang terlalu formal → cukup batasi S01 `<= 3,5–4,0s` atau wajibkan beat visual `< 2,5s` di S01 tanpa harus membuang foto gelap.

### Status Platform & Demografi Saat Ini (Per `2 Des 2026`)
- **Demografi audiens (semua platform):** mayoritas **laki-laki usia 24–35 tahun** (segmen bernilai sponsor tertinggi untuk Finance/Tech RI — pertahankan, jangan dilebarkan lagi).
- **Instagram Reels:** Sudah pulih dari appeal; jadwal **1 video/hari** manual/Meta Business Suite (TIDAK pakai Buffer IG), off-niche lama sudah dirapikan pakai `Remove from profile grid`. *(Hari ini 2 Des sudah pakai slot pagi, jadi `FACT_AI_021` masuk IG besok.)*
- **TikTok:** Warning sudah lewat 3–4 hari; boleh **1–2 video/hari** (jarak `>= 6 jam`, mis. `10.00–11.00` & `18.00–19.00 WIB`), schedule native TikTok + nyalakan toggle **`AI-generated content`**.
- **YouTube Shorts:** **1–2 video/hari** (jarak `>= 6 jam`, manual upload OK).

---

## 6. Evaluasi `3 Des 2026` & Keputusan Resmi Skenario A → Upgrade `v8.3`

### Data Terbaru (`yt-shorts-terbaru.zip`, `tiktok-terbaru.zip`, & IG Reels per `3 Des 2026`)
- **YouTube Shorts:**
  - **`FACT_FINANCE_028`** (*Harga Turun 0,04%, Kok Belanjaan Tetap Mahal?*, `v8.2` pra-fix): dari `14 views` seed (`44,4% stayed`) kini masuk dorongan feed menjadi **`490 views`**, **`25,21% stayed`**, **`77,75% APV`** (`119 engaged views`).
  - **`FACT_FINANCE_027`** (*600 Anak BUMN Mau Dipangkas*, `v8.2.1` `0,50s` dark hook, data realtime 2 Des): **`476 views`**, **`24,5% stayed`**, **`80% APV`**.
  - **`FACT_AI_021`** (*Nvidia Mau Tanam Rp80T di Batam, Padahal Chip Dibatasi?*, `v8.2.1` `0,50s` dark hook): masih berada di fase seed awal **`14 views`** (`4 engaged views`), **`40,0% stayed`**, **`146,94% APV`** — pola pre-push yang persis sama dengan `028` sebelum jatuh ke `25,21%` saat didorong ke audiens luas.
  - **Kesimpulan YT Shorts (4/4 Sampel Pembuka Gelap `>= 450 views`):** `026` (`27,74%`), `019` (`24,71%`), `027` (`24,5%`), dan `028` (`25,21%`) semuanya mentok di **`24–28% stayed`**, sedangkan pemenang berlatar kertas terang / *split* / *fast-beat* (`016` `62,0%`, `025` `61,17%`, `024` `55,92%`, `016-B` `55,48%`, `017` `49,15%`, `018` `48,35%` & `110,58% APV`) mencetak **`48–62% stayed`**.
- **Instagram Reels (per `3 Des 2026`):**
  - `FACT_FINANCE_027`: `105 viewers`, `10s AWT`, `45,7% skip rate`.
  - `FACT_FINANCE_028`: `51 viewers`, `8s AWT`, `44,4% skip rate`.
  - `FACT_AI_021`: `107 viewers`, `11s AWT`, `44,9% skip rate`.
  - *(Ketiganya stabil di `~55%` lolos 3 detik pertama di IG Reels.)*
- **TikTok (`tiktok-terbaru.zip`):** `Nov 30`: `706 views` (`14 likes`, `1 share`, `3 profile views`); `Dec 1`: `212 views` (`6 likes`).

### Keputusan Resmi: Masuk Skenario A → Eksekusi Engine `v8.3`
Karena `FACT_AI_021` belum menembus `50%+ stayed` dan seluruh sampel `v8/v8.2.1` dengan S01 gelap mentok di `24–28% stayed` di YT Shorts, **Skenario A resmi dieksekusi (`v8.3`)**:
1. **Default S01 beralih ke `bright_cover` atau `split_cover`** di `FACT_hf_kit/engine/cinema_kinds.py` (memakai kertas kapas terang `paper-cream.jpg` / belah kontras tinggi + bingkai foto 35mm atau dua slip angka kontras, tetap 100% dunia fisik Cinema-Collage tanpa CSS card `v6`).
2. **Wajib Fast-Beat S01 `< 2,5s`**: Beat visual pasca-hero pertama (`beat_text` / slip kanan `split_cover` / `beat_badge`) dipaksa mendarat `<= 2,35s`, dan `storyboard.py` kini menampilkan **`F0 STOP-SCROLL (0.50s)`** + **`F1 BEAT CHECK (<= 2.35s)`**.
3. **Episode Uji Siap Produksi:** `FACT_FINANCE_029` (*86% Dana Investasi Danantara di Luar Negeri*) disiapkan dengan `split_cover` untuk langsung menguji apakah `v8.3` mengangkat `Stayed to watch` kembali ke `>= 50%+`.
