# Brief agy — FACT_FINANCE_012 (QRIS berhasil, kasir bilang belum masuk)

## Episode
- Slug: FACT_FINANCE_012 · Pillar: FINANCE · Durasi LOCK: **25.5 detik** (VO 24.84 dtk, kata terakhir berakhir 24.48 dtk)
- Script: `FACT_FINANCE_012/script.md` (60 kata, 4 beat). Review: `FACT_FINANCE_012/review.md` — klaim sudah diverifikasi ke panduan merchant BCA (EDC BCA, transaksi tertunda/gantung).
- VO: `FACT_FINANCE_012/assets/vo.wav` (24 kHz mono, 24.84 dtk, TANPA trim)
- BGM: `FACT_FINANCE_012/assets/bgm.mp3` (the_gentle_reveal.mp3, dipakai ulang atas izin user)
- Props mentah: `FACT_FINANCE_012/assets/raw_props/` (6 prop, sudah di-cutout + terverifikasi di cutouts_verify.png)
- Kit: jalankan `../FACT_ec_kit/tools/make_tactile_kit.py --out FACT_FINANCE_012/assets --tag "FINANCE / 012"` bila belum ada

## Jangkar kata Whisper (model base — PAKAI INI, bukan tiny)
- HP 0.00 · berhasil 1.62 · kasirnya 2.54 · belum masuk 3.14–3.68 · scan lagi 4.62–5.00
- Tunggu dulu 5.70–5.90 · EDC BCA 7.86–8.26 · belum muncul di mesin 10.26–10.98 · HP berhasil 12.16–13.16
- Kasir bisa cek 14.28–14.96 · transaksi QRIS tadi 15.22–16.14 · statusnya berhasil 17.32–18.00 · bukti bayarnya bisa dicetak 18.78–19.48
- Jadi sebelum scan lagi 20.56–21.56 · boleh cek dulu transaksi yang tadi 22.92–24.28
- **ATURAN KERAS: semua potongan scene dan snap teks HARUS di awal kata Whisper di atas — jangan interval bulat, jangan tebakan tempo.** Teks di layar muncul tepat saat kata itu diucapkan.

## Props (6 — semua tipe BARU, tidak ada yang dipakai di 010/011/012-AI)
Banned (sudah dipakai): stempel, kaca pembesar, laptop, HP polos, shredder, corkboard, clipboard, receipt-roll, printer, kalkulator, terminal POS, dompet, kartu persen.
1. smartphone-success — tangan memegang HP, layar hijau centang "Berhasil · Rp38.000"
2. qris-stand — stand akrilik QRIS di atas meja kasir kayu
3. cash-register — mesin kasir model lama, laci terbuka berisi uang, ada struk tercetak menjulur dari atas mesin
4. service-bell — bel meja kuningan di atas meja kasir
5. banknote-stack — tumpukan uang kertas Rp rapi berikat kertas
6. shopping-basket — keranjang belanja kawat berisi roti, karton susu, bungkus snack

## Adegan (8–10 scene untuk 25.5 dtk, 1.5–3.5 dtk/scene, jangan tahan >4.5 dtk)
- Scene 1 (hook, frame 0 sudah ada headline tebal + prop): HP "Berhasil · Rp38.000" berhadapan dengan ucapan kasir "Belum masuk, Kak" — kontras dua sisi.
- Scene 2: "Tunggu dulu" — tangan menahan, jangan scan lagi.
- Scene 3: mesin kasir + EDC BCA — hasil belum muncul di mesin.
- Scene 4: HP vs mesin berdampingan — HP berhasil, mesin belum.
- Scene 5: kasir cek transaksi QRIS yang tadi di mesinnya.
- Scene 6: status berhasil — bukti bayar tercetak (struk keluar dari mesin kasir).
- Scene 7: closing — "Kak, boleh cek dulu transaksi yang tadi?" — ajakan sopan ke kasir.
- Pertahankan nominal Rp38.000 yang sama di semua scene yang menampilkan nominal.

## Aturan keras
- `EC.addTxt` y = BASELINE — huruf menjulur ke atas dari y sekitar 0.75× fontSize. Jarak antar baseline ≥ ~1.9× tinggi huruf font yang lebih kecil. Jangan ada teks bertabrakan.
- JANGAN pakai `ec.blur.cameralens`. Jangan ada subtitle box / footer di bawah. Header plate minimal saja.
- Frame 0 (t=0.05 dtk) sudah menampilkan headline tebal + prop.
- SFX: buat `sfx_cues.json` KHUSUS episode ini (jangan daur ulang cue episode lain) — bunyi scan, bel kasir, mesin kasir, kertas struk.
- Audio: jalankan `make_audio.py --vo assets/vo.wav --bgm assets/bgm.mp3 --cues sfx_cues.json --duration 25.5 --out assets/master-audio.wav` (VO loudnorm I=-16, BGM sidechain di bawah VO).

## Deliverables (di dalam FACT_FINANCE_012 SAJA — jangan sentuh file lain)
1. `episode.jsx` (≥7 addComp)
2. `sfx_cues.json`
3. `assets/master-audio.wav` (25.50 dtk)
4. QA: `render_episode.py --qa` + `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png`
5. `verify_episode.py --ep FACT_FINANCE_012 --stage pre-render` HARUS exit 0
6. Tulis `output/publish_kit.md` (judul YT: "QRIS Berhasil tapi Kasir Bilang Belum Masuk?", cover IG: "SUDAH BAYAR, KOK BELUM MASUK?", caption TikTok + X)

## JANGAN
- JANGAN full render. JANGAN commit. JANGAN ubah file di luar FACT_FINANCE_012. JANGAN pakai prop dari episode lain.
