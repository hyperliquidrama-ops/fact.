# FACT_FINANCE_030 — EP 01: Gaji Naik 6%, Kenapa Hidup Lu Tetap Makin Berat?

- **Seri:** `JEBAKAN DUIT KELAS MENENGAH RI` · **Episode:** `01` (Pilar Finance — 60% slot Serial)
- **Format:** Serial `35–45 detik` (`120 kata` · target `~41–44 dtk` @ `165–175 WPM`, batas keras `<= 48s`, seamless loop)
- **Engine:** v8.3.1 Split Cover + Cinema-Collage (`shots.py` → HyperFrames MP4, Zero-AI Visual)
- **Angka Kunci di VO:** `6,17%` (UMP Jakarta 2026 / `+Rp333 ribu`) · `3%` (inflasi nasional BPS Nov 2026 `3,01%` dari `847` komoditas) · `4,5%` (inflasi kelompok makanan, minuman, dan tembakau `4,52%`) · `~10%` (penguatan kurs USD ke `Rp18.431` sepanjang 2026) · `9,48 juta` (penurunan kelas menengah BPS 2019–2024)
- **Speaker Target:** ElevenLabs Custom/Clone (`generate_vo_elevenlabs.py`, `eleven_multilingual_v2`, `stability=0.40`, `style=0.20`) atau Google AI Studio TTS (`Orus`, Temperature `0.8`)

## Naskah Final Siap VO (4-Beat Serial Anti-Spoiler)

| Blok | Target Waktu | Teks VO |
| --- | --- | --- |
| B1 (Hook Paradoks + Tag Serial) | `0–4s` | Jebakan duit kelas menengah episode satu: gaji naik 6 persen, tapi kenapa hidup lu tetap makin berat? |
| B2 (Kontras Resmi vs Dompet) | `4–12s` | Di atas kertas, UMP Jakarta 2026 naik 6,17 persen, sementara inflasi resmi BPS November cuma 3 persen. Harusnya sisa gaji lu nambah, kan? |
| B3 (Re-Hook + Mekanisme & Cheat-Sheet) | `12–28s` | Masalahnya, angka 3 persen itu rata-rata 847 barang, termasuk yang jarang lu beli. Padahal kelompok makanan, minuman, dan tembakau naik 4,5 persen, dan sepanjang 2026 dolar naik sekitar 10 persen ke Rp18.400, ikut mendorong harga barang berbasis impor. |
| B4 (Jawaban + Save CTA + Cliffhanger EP 02) | `28–42s` | Artinya, tambahan Rp333 ribu dari UMP Jakarta itu cuma numpang lewat sebelum digerus biaya riil. Di data BPS 2019 sampai 2024, tercatat 9,48 juta kelas menengah RI turun kelas. Simpan ringkasan hitungannya, episode dua kita bedah potongan tersembunyi dari gaji 8 juta. |

## Rencana Shot v8.3.1 + Cheat-Sheet Perbandingan (7 Shot · `0/1` Slide Teks Polos)

1. **S01 `split_cover` (v8.3 Default Kontras Tinggi — `beat_at <= 2.30s`)**
   - `kicker="JEBAKAN DUIT KELAS MENENGAH · EP 01"`
   - `anchor="GAJI NAIK 6%,"`
   - `hero="HIDUP MAKIN BERAT?"`
   - `left=("UMP JAKARTA 2026", "+6,17%", "+Rp333 rb/bln")`
   - `right=("INFLASI RESMI BPS", "3,01%", "YoY Nov 2026")`
   - `divider_label="VS"`, `beat_at="2.0"`, `beat_note="Kenapa akhir bulan tetap tipis?"`
2. **S02 `headline_evidence` (Kontras Di Atas Kertas)**
   - Dokumen Pemprov DKI & rilis IHK BPS Nov 2026: `"UMP DKI 2026: Rp5,73 Juta (+6,17%)"` vs `"Inflasi Nasional Nov 2026: 3,01% YoY"`
   - Highlight: `"Harusnya sisa gaji nambah"`, stamp `"DI ATAS KERTAS: SURPLUS"`
3. **S03 `diagram_board` (Kenapa Angka 3% Terasa Bohong)**
   - `"KENAPA 3,01% TERASA BEDA DI DOMPET?"`
   - 3 node alur: `847 Paket Komoditas BPS` → `Campur Barang Jarang Dibeli` → `38% Belanja RT = Pangan (BPS)`
4. **S04 `cutting_mat_compare` (CHEAT-SHEET #1 — Layak Save & Share)**
   - Judul: `"CHEAT-SHEET: INFLASI RESMI VS TEKANAN RIIL (2026)"`
   - 3 bar proporsional berlabel:
     - `Inflasi Umum BPS (Nov '26)`: `3,01%` (`ink`)
     - `Makan, Minuman & Tembakau`: `4,52%` (`red` — `1,5x inflasi umum`)
     - `Penguatan Kurs USD (Jan–Des '26)`: `+10,2%` (`red` — `Rp16.725 -> Rp18.431`)
   - Stamp: `"BIAYA RIIL > INFLASI RESMI"`
5. **S05 `cutting_mat_dossier` (CHEAT-SHEET #2 — Bedah +Rp333 Ribu)**
   - Judul: `"KENAIKAN BRUTO UMP JAKARTA 2026"`
   - Hero: `"+Rp333.115 / BLN"` (`Rp5,40 jt -> Rp5,73 jt`), sweep asetat merah membedah pos penggerus (`Pangan +4,52% · Barang Impor +10,2% USD`), stamp `"NUMPANG LEWAT DI SLIP"`
6. **S06 `photo_subtitle` (Dampak Nyata Kelas Menengah)**
   - Foto nyata non-AI: `assets/images/jakarta-commuter-crowd.jpg` *(Unsplash — Iqro Rinaldi)*
   - Subtitle: `"BPS 2019–2024: 9,48 juta kelas menengah RI turun kelas."`
7. **S07 `spotlight_finale` + `diagram="bar_compare"` (Save CTA + Cliffhanger EP 02, `0/1` Plain-Text)**
   - `lead="SIMPAN HITUNGANNYA · SHARE KE TEMAN KANTOR"`
   - `lines=["EP 02: Gaji Rp8 Juta,", "Uang Bersihnya Cuma Segini?"]`
   - `sub="JEBAKAN DUIT KELAS MENENGAH RI · FACT."`
