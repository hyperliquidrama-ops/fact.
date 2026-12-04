# FACT_FINANCE_030 — Review Editorial (Gate 1) & QA Render (Gate 2)

## 1. Filter 3 Syarat Topik (Beachhead + Seri 1: Jebakan Duit Kelas Menengah RI)
1. **Paradoks / Kontradiksi Nyata:** Lulus — Di atas kertas gaji minimum naik `6,17%` dan inflasi resmi BPS terlihat jinak di `3,01%`, tetapi di lapangan daya beli pekerja dan kelas menengah justru terasa makin sempit hingga `9,48 juta` orang turun kelas pada periode 2019–2024.
2. **Entitas / Angka High-Stakes (Kebaca 0,3 Detik):** Lulus — `UMP JAKARTA +6,17%`, `+Rp333 RIBU`, `INFLASI BPS 3,01%`, `MAKANAN 4,52%`, `DOLAR Rp18.431`, `9,48 JUTA KELAS MENENGAH`.
3. **Tes DM-able & Save-able:** Lulus — Pekerja kantoran dan kelas menengah punya alasan langsung menyimpan (*Save*) cheat-sheet perbandingan inflasi `3,01%` vs pangan `4,52%` vs kurs USD `+10,2%` dan mengirimkannya (*Share*) ke grup kerja/keluarga.

## 2. Pertanyaan Penonton & Jawaban Satu Kalimat
- **Pertanyaan penonton:** "Gaji UMP sudah naik sekitar 6% dan inflasi resmi cuma ~3%, kenapa akhir bulan uang tetap terasa makin habis?"
- **Jawaban satu kalimat:** Karena inflasi umum `3,01%` adalah rata-rata dari 847 paket komoditas nasional, sedangkan porsi belanja terbesar rumah tangga (makanan, minuman, dan tembakau) naik `4,52%` ditambah kurs dolar AS yang menguat ~`10,2%` ke `Rp18.431` sepanjang 2026 sehingga menggerus kenaikan nominal gaji seperti `+Rp333 ribu` di UMP Jakarta.

## 3. Bukti & Tautan Sumber
- **UMP DKI Jakarta 2026 (Pemprov DKI / PP No. 49 Tahun 2025 tentang Pengupahan):**
  - UMP DKI Jakarta 2026 naik **6,17%** (`+Rp333.115/bulan`) dari Rp5.396.761 menjadi **Rp5.729.876/bulan**. Secara nasional, kenaikan UMP 2026 di 38 provinsi berkisar **5%–8%**.
- **Inflasi BPS November 2026 & SBH 2022:**
  - Inflasi tahunan (*YoY*) November 2026 tercatat **3,01%** (IHK 112,51), mencakup **847 paket komoditas** di **150 kabupaten/kota**.
  - Kelompok **Makanan, Minuman, dan Tembakau** mencatat inflasi tahunan **4,52%** (andil **1,32%**); porsi pengeluaran makanan rumah tangga nasional ~**38,04%**.
- **Kurs Rupiah JISDOR Bank Indonesia (Januari–Desember 2026):**
  - 2 Jan 2026: **Rp16.725/USD** → 3 Des 2026: **Rp18.431/USD** (penguatan USD ~**+10,2%** sepanjang 2026).
- **Data Kelas Menengah BPS (2019–2024):**
  - Jumlah kelas menengah menyusut **9,48 juta orang**, dari **57,33 juta jiwa** (2019) menjadi **47,85 juta jiwa** (2024).

## 4. Batas Kesimpulan
- **`6,17%` (`+Rp333 ribu`):** Spesifik **UMP DKI Jakarta 2026** (`+Rp333.115`).
- **`3,01%` & `4,52%`:** Inflasi tahunan (*YoY*) BPS periode **November 2026**.
- **`~10%` ke `Rp18.400` (`Rp18.431`):** Kurs JISDOR BI `2 Jan – 3 Des 2026`.
- **`9,48 juta`:** Rentang resmi BPS **2019–2024**.

---

## 5. Gate 2 QA — Borderless Swiss Kinetic + ElevenLabs v4 Instant Hook
- **Master Video:** `FACT_FINANCE_030/output/FACT_FINANCE_030.mp4` (`1080×1920 @ 30fps`, `42,24s`, seamless loop) & salinan ringan siap upload `FACT_FINANCE_030/output/FACT_FINANCE_030_upload.mp4`.
- **Voice Over:** ElevenLabs `eleven_v4` (Liam `TX3LPaxmHKxFdv7VOQHJ`, `language_code="id"`, `apply_text_normalization="on"`, `stability=0.50`), dipangkas intro serinya supaya langsung tembak hook `"Gaji naik 6 persen..."` di `t = 0.00s`, lalu diproses `prepare_audio.py --pause-threshold 0.24 --target-pause 0.13 --tempo 1.28` (`42,24s` @ ~162 WPM).
- **Visual Direction:** 8 shot `swiss_*` tanpa kotak/border 4px (`swiss_hook` → `swiss_polarity_numbers` → `swiss_dot_field` → `swiss_bars` → `swiss_line_dark` → `swiss_slash_drain` → `swiss_drop_dark` → `swiss_finale_clean`), kontras polaritas `#FAF7F2` ↔ `#060607`, lolos `hyperframes check` (`0` errors, `0` craft warnings, `38/38` contrast pass) & `verify_hf_episode.py --stage final --require-threads`.
