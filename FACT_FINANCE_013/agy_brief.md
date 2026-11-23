# Brief agy — FACT_FINANCE_013 (Cashback 50% atau diskon Rp15 ribu?)

## Episode
- Slug: FACT_FINANCE_013 · Pillar: FINANCE · Durasi LOCK: **22.0 detik** (VO 21.28 dtk, kata terakhir berakhir 20.94 dtk)
- Script: `FACT_FINANCE_013/script.md` (55 kata, 4 blok). Review: `FACT_FINANCE_013/review.md` — hitungan diperiksa aritmetika langsung, semua angka konsisten. Ini CONTOH HITUNGAN, bukan promo nyata.
- VO: `FACT_FINANCE_013/assets/vo.wav` (24 kHz mono, 21.28 dtk, TANPA trim)
- BGM: `FACT_FINANCE_013/assets/bgm.mp3` (the_gentle_reveal.mp3, dipakai ulang atas izin user)
- Props mentah: `FACT_FINANCE_013/assets/raw_props/` (6 prop, sudah di-cutout + terverifikasi di cutouts_verify.png)
- Kit: jalankan `../FACT_ec_kit/tools/make_tactile_kit.py --out FACT_FINANCE_013/assets --tag "FINANCE / 013"` bila belum ada

## Jangkar kata Whisper (model base — PAKAI INI, bukan tiny)
- Cashback 50% 0.00–0.86 · potongan 15 ribu 1.92–2.64
- Di belanjaan ini 3.68–4.46 · Diskon langsung menang 5 ribu 5.18–6.18
- Nih lihat struknya 7.24–7.76 · Totalnya 80 ribu 8.62–9.18 · Separuhnya 40 ribu 9.96–10.98 · cashback maksimal 10 ribu 12.10–13.72
- Kalau ambil diskon 15 ribu 14.88–16.54 · langsung dipotong di kasir 16.90–17.62
- Kalau ambil cashback 18.48–18.92 · yang balik cuma 10 ribu 19.60–20.54
- **ATURAN KERAS: semua potongan scene dan snap teks HARUS di awal kata Whisper di atas — jangan interval bulat, jangan tebakan tempo.** Teks di layar muncul tepat saat kata itu diucapkan.

## Props (6 — semua tipe BARU, tidak ada yang dipakai di 010/011/012-AI/F012)
Banned (sudah dipakai): stempel, kaca pembesar, laptop, HP polos, shredder, corkboard, clipboard, receipt-roll, printer, kalkulator, terminal POS, dompet, kartu persen, HP Berhasil, stand QRIS, mesin kasir, bel meja, tumpukan uang kertas, keranjang belanja.
1. cashback-voucher — kupon "50% CASHBACK" warna teal/hijau, tulisan kecil "maks. Rp10.000"
2. discount-voucher — kupon "DISKON Rp15.000" warna oranye
3. receipt-80k — struk tercetak DATAR (lembaran tunggal, bukan gulungan) dengan "TOTAL Rp80.000" terbaca
4. coins-stack — tumpukan koin emas
5. price-tag — label harga kertas besar bertuliskan "Rp80.000"
6. piggy-bank — celengan babi keramik

## Adegan (8–10 scene untuk 22.0 dtk, 1.5–3.5 dtk/scene, jangan tahan >4.5 dtk)
- Scene 1 (hook, frame 0 sudah ada headline tebal + prop): struk Rp80.000 + dua voucher berdampingan, tulisan "maks. Rp10.000" terbaca sejak frame pertama. VO menanyakan pilihan — beri satu ketukan supaya penonton sempat menebak.
- Scene 2 (jawaban, detik 5–9): saat VO menyebut pemenang, sorot voucher diskon dan selisih Rp5.000.
- Scene 3: cara menghitung cashback — 50% dari Rp80.000 = Rp40.000, tapi sorot batas "maks. Rp10.000". **WAJIB ada label kecil di layar: "contoh hitungan"** (ini contoh, bukan promo nyata).
- Scene 4: perbandingan akhir — diskon Rp15.000 langsung dipotong di kasir vs cashback yang balik cuma Rp10.000.
- Pertahankan nominal yang sama di semua scene: Rp80.000, Rp40.000, Rp15.000, Rp10.000, Rp5.000.

## Aturan keras
- `EC.addTxt` y = BASELINE — huruf menjulur ke atas dari y sekitar 0.75× fontSize. Jarak antar baseline ≥ ~1.9× tinggi huruf font yang lebih kecil. Jangan ada teks bertabrakan.
- JANGAN pakai `ec.blur.cameralens`. Jangan ada subtitle box / footer di bawah. Header plate minimal saja.
- Frame 0 (t=0.05 dtk) sudah menampilkan headline tebal + prop.
- SFX: buat `sfx_cues.json` KHUSUS episode ini (jangan daur ulang cue episode lain) — bunyi kertas voucher, koin, stempel diskon.
- Audio: jalankan `make_audio.py --vo assets/vo.wav --bgm assets/bgm.mp3 --cues sfx_cues.json --duration 22.0 --out assets/master-audio.wav` (VO loudnorm I=-16, BGM sidechain di bawah VO).

## Deliverables (di dalam FACT_FINANCE_013 SAJA — jangan sentuh file lain)
1. `episode.jsx` (≥7 addComp)
2. `sfx_cues.json`
3. `assets/master-audio.wav` (22.00 dtk)
4. QA: `render_episode.py --qa` + `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png`
5. `verify_episode.py --ep FACT_FINANCE_013 --stage pre-render` HARUS exit 0
6. Tulis `output/publish_kit.md` (judul YT: "Cashback 50% atau Diskon Rp15 Ribu, Mana Menang?", cover IG: "DISKON MENANG 5 RIBU", caption TikTok + X)

## JANGAN
- JANGAN full render. JANGAN commit. JANGAN ubah file di luar FACT_FINANCE_013. JANGAN pakai prop dari episode lain.
