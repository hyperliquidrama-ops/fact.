# agy brief — FACT_FINANCE_016 (Danantara, laporan keuangan perdana)

## Episode
- Slug: `FACT_FINANCE_016`, pilar Finance, slot 11:00 WIB Rabu 2026-11-25
- **Duration lock: 35.0s** (VO 34.52s, kata terakhir berakhir 34.30s). JANGAN ubah durasi.
- Script: `FACT_FINANCE_016/script.md` (final, sudah direview — baca `review.md` untuk batas klaim)
- VO: `FACT_FINANCE_016/assets/vo.wav` (24 kHz mono, 34.52s)
- BGM: `FACT_FINANCE_016/assets/bgm.mp3` (the_gentle_reveal, reuse yang sudah disetujui)
- Props (6 tipe BARU, sudah di-cutout + tactile kit, di `assets/props/`): ledger-book, balance-scale, stock-chart-down, banknotes-stack, office-tower, briefcase — semua `*-sticker.png` tersedia. JANGAN pakai prop episode lain.

## Whisper base anchors (detik, kata -> onset)
Danantara 0.00 · akhirnya 0.64 · buka-bukaan 1.28 · laporan 1.92 · keuangan 2.64 · pertamanya 2.88 · rilis 3.40 · hari ini 3.98 · Laporan 4.80 · gabungan 5.28 · seluruh 5.62 · BUMN 5.88 · Maret 6.76 · Desember 7.56 · 2025 7.90 · Sempat 9.30 · mundur 9.52 · dua hari 9.78 · nunggu 10.52 · audit 10.60 · BPK 10.84 · Sehari 11.76 · sebelumnya 12.18 · unit 12.84 · investasinya 12.94 · ngaku 13.62 · duluan 13.84 · Laba 14.56 · 2026 14.82 · cuma 15.50 · 800 15.94 · miliar 16.44 · Jauh 17.42 · target 17.92 · 3,4 18.18 · triliun 18.88 · Katanya 19.70 · pasar modal 20.24 · jeblok 21.14 · Tapi 22.16 · asetnya 22.48 · ditargetin 22.88 · 248 23.32 · triliun 24.42 · tahun ini 24.86 · Naik 25.86 · 421 26.48 · triliun 27.28 · tahun depan 27.80 · Laba meleset 28.26 · aset tetap naik 30.08 · Menurut lu 31.62 · cuma pasar yang lagi jelek 33.00–34.00

## Struktur naskah (4 blok)
1. Hook (0–~4.3s): "Danantara akhirnya buka-bukaan. Laporan keuangan pertamanya rilis hari ini."
2. Konteks (4.8–~11.2s): laporan gabungan seluruh BUMN, Mar–Des 2025, mundur 2 hari nunggu audit BPK.
3. Angka inti (11.8–~21.5s): unit investasi ngaku duluan — laba 2026 cuma Rp800 miliar vs target Rp3,4 triliun, pasar modal jeblok.
4. Penutup (22.2–34.3s): aset ditargetin Rp248 T tahun ini → Rp421 T tahun depan; laba meleset, aset tetap naik — menurut lu, ini cuma pasar yang lagi jelek?

## Teks layar (angka persis, jangan dibulatkan lain)
- "LAPORAN PERDANA / MAR–DES 2025"
- "LABA DIM 2026 / Rp800 M vs TARGET Rp3,4 T"
- "ASET DIM / Rp248 T → Rp421 T (2027)"
- Judul YouTube: "Danantara Buka-Bukaan, Laba Cuma Rp800 Miliar?"

## Hard rules
- **JANGAN samakan Rp800 miliar dengan hasil laporan konsolidasi FY2025.** Rp800 M adalah PROYEKSI laba 2026 unit investasi (DIM) — label selalu "LABA DIM 2026". Angka konsolidasi FY2025 belum publik saat episode ini dibuat.
- Jangan sebut laporan ini "larangan" atau tuduh penyelewengan — penutup berupa pertanyaan ke penonton.
- Scene cuts + prop drops + word snaps HARUS terkunci ke timestamp Whisper di atas, bukan interval bulat. Perhatikan transisi ke scene penutup: headline + prop harus SUDAH mendarat sebelum onset "Tapi" (22.16s) — jangan ada transisi yang menutup layar saat kata pertama scene penutup diucapkan (pelajaran AI 016).
- 8–12 scene untuk 35 detik, tiap scene 1.5–3.5 detik, jangan hold >4.5 detik. Frame 0 (t=0.05s) sudah menampilkan headline tebal + prop.
- EC.addTxt `y` adalah BASELINE — beri jarak baseline antar baris ≥ ~1.9× tinggi huruf font yang lebih kecil. Jangan ada teks tumpang tindih.
- JANGAN pakai `ec.blur.cameralens`. Gunakan `ec.blur.gaussian` untuk foreground blur.
- Cover: frame hero paling tajam, komposisi center-safe (headline + prop utama di pita tengah vertikal ~60%) karena grid IG/TikTok memotong 9:16 jadi 3:4.
- Minimal header plate (`FACT ·` + tag) saja. Tanpa subtitle box bawah, tanpa footer/progress bar.
- Transisi bervariasi per potongan (jangan pakai satu transisi yang sama di semua cut).

## Deliverables (di dalam folder episode SAJA)
1. `episode.jsx` (≥7 addComp, 0 cameralens)
2. `sfx_cues.json` (episode-specific, sinkron ke transisi scene)
3. `assets/master-audio.wav` via `make_audio.py` (VO loudnorm I=-16 + BGM sidechain + foley) — durasi HARUS tepat 35.000000s
4. `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png` via `render_episode.py --qa --duration 35.0 --slug FACT_FINANCE_016`
5. `output/publish_kit.md` (X, IG, TikTok, YouTube — judul pakai yang di atas)
6. `verify_episode.py --ep FACT_FINANCE_016 --stage pre-render` HARUS exit 0 (jalankan dari repo root `~/workspace/fact`)

## DILARANG
- NO full render (`--render`). NO commit. NO push.
- Jangan sentuh file di luar folder `FACT_FINANCE_016/`.
