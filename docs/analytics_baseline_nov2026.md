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

### Prompt Siap Pakai di Laptop Pribadi (Hari Minggu)
1. Jalankan `git pull` di folder repo `FACT`.
2. Export `yt shorts.zip` + `tiktok.zip` terbaru ke folder repo, dan siapkan screenshot IG Reels Insights terbaru.
3. Kirim prompt ini:
   ```text
   Baca docs/analytics_baseline_nov2026.md, lalu evaluasi data terbaru di yt shorts.zip, tiktok.zip, dan screenshot IG Reels ini.
   Bandingkan langsung performa batch v8.2.1 (mulai FACT_FINANCE_027, FACT_AI_021, dst.) terhadap baseline 18–30 Nov 2026: apakah fix 0,50s berhasil menaikkan Stayed to watch, APV, TikTok AWT, dan IG skip rate/shares, serta apa langkah paling tajam untuk minggu ke-2?
   ```
