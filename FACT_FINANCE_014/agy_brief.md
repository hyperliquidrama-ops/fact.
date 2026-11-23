# Brief agy — FACT_FINANCE_014 (QRIS statis vs dinamis)

## Episode
- Slug: FACT_FINANCE_014 · Pillar: FINANCE · Durasi LOCK: **36.0 detik** (VO 35.36 dtk, kata terakhir berakhir 35.06 dtk)
- Script: `FACT_FINANCE_014/script.md` (~95 kata, 4 blok). Review: `FACT_FINANCE_014/review.md` — fakta dicek ke GoPay, Diskominfo Jabar, Xendit (ketiganya sepakat). Statis BUKAN penipuan — hanya manual, risiko salah ketik.
- VO: `FACT_FINANCE_014/assets/vo.wav` (24 kHz mono, 35.36 dtk, TANPA trim)
- BGM: `FACT_FINANCE_014/assets/bgm.mp3` (the_gentle_reveal.mp3, dipakai ulang atas izin user)
- Props mentah: `FACT_FINANCE_014/assets/raw_props/` (6 prop, sudah di-cutout + terverifikasi di cutouts_verify.png)
- Kit: jalankan `../FACT_ec_kit/tools/make_tactile_kit.py --out FACT_FINANCE_014/assets --tag "FINANCE / 014"` bila belum ada

## Jangkar kata Whisper (model base — PAKAI INI, bukan tiny)
- Scan 0.00 · warung 0.82 · nominalnya langsung muncul 1.26–2.26 · scan 3.24 · toko sebelah 3.48–3.76 · disuruh ketik sendiri 4.70–5.14 · kok bisa beda 6.04–6.30
- soalnya 7.18 · ada 2 jenis 7.58–7.90 · dinamis 8.90–9.22 · kasir masukin total belanja 10.06–10.92 · mesin bikin kode baru 11.82–12.50 · transaksi itu doang 12.90–13.46 · nominalnya udah keisi 14.08–14.62 · tinggal scan dan konfirmasi 15.38–16.06
- statis 17.24–17.46 · stiker di meja 18.46–18.74 · satu kode buat semua transaksi 19.48–20.28 · nominalnya kosong 21.30–21.70 · jadi lu yang ketik 22.40–23.10
- makanya 23.86 · di statis 24.28–24.60 · cek dulu nama toko dan jumlahnya 25.34–26.20 · sebelum konfirmasi 26.60–26.84 · biar nggak salah ketik 27.72–28.04
- Jadi 28.44 · kalau nominalnya muncul sendiri 29.46–30.26 · itu dinamis 31.12–31.36 · kalau disuruh ketik 32.18–32.68 · itu statis 33.22–33.26 · lu biasa ketemu yang mana 34.14–34.92
- **ATURAN KERAS: semua potongan scene dan snap teks HARUS di awal kata Whisper di atas — jangan interval bulat, jangan tebakan tempo.** Teks di layar muncul tepat saat kata itu diucapkan.

## Props (6 — semua tipe BARU, tidak ada yang dipakai di 010/011/012-AI/F012/F013)
Banned (sudah dipakai): stempel, kaca pembesar, laptop, HP polos, shredder, corkboard, clipboard, receipt-roll, printer, kalkulator, terminal POS, dompet, kartu persen, HP Berhasil, stand QRIS, mesin kasir, bel meja, tumpukan uang kertas, keranjang belanja, voucher cashback, voucher diskon, struk Rp80.000, tumpukan koin, label harga, celengan.
1. qris-sticker-paper — stiker QRIS cetak DATAR di atas meja kayu (lembaran kertas, BUKAN stand akrilik seperti F012)
2. warung-storefront — etalase warung kecil
3. keypad-keys — keypad numerik (tombol angka buat ketik nominal)
4. checkmark-badge — lencana centang hijau besar (untuk adegan "cek dulu")
5. shop-sign — papan nama toko kayu gantung bertuliskan "WARUNG"
6. sticky-note-check — sticky note kuning bertuliskan "CEK NAMA TOKO + JUMLAH"

## Adegan (10–11 scene untuk 36.0 dtk, 1.5–3.5 dtk/scene, jangan tahan >4.5 dtk)
- Scene 1 (hook, frame 0 sudah ada headline tebal + prop): dua toko berdampingan — warung (nominal langsung muncul) vs toko sebelah (disuruh ketik). Headline: "NOMINAL MUNCUL SENDIRI vs KETIK SENDIRI?"
- Scene 2 (dinamis, 8.90–16.06): kasir masukin total, mesin bikin kode baru per transaksi, nominal udah keisi — tinggal scan + konfirmasi. Label: "QRIS DINAMIS".
- Scene 3 (statis, 17.24–23.10): stiker di meja, satu kode buat semua transaksi, nominal kosong — lu yang ketik. Label: "QRIS STATIS".
- Scene 4 (split screen, per review): HP yang sama — kiri scan stiker cetak (kolom nominal kosong, jari mengetik di keypad), kanan layar kasir (nominal sudah terisi).
- Scene 5 (cek dulu, 23.86–28.04): sticky note "CEK NAMA TOKO + JUMLAH" + checkmark-badge. Tekankan: cek sebelum konfirmasi, biar nggak salah ketik.
- Scene 6 (penutup, 28.44–36.00): rangkuman dua jenis berdampingan — "MUNCUL SENDIRI = DINAMIS / DISURUH KETIK = STATIS" + pertanyaan "LU BIASA KETEMU YANG MANA?"
- Jangan pernah menyiratkan statis itu penipuan/tidak resmi — keduanya standar resmi Bank Indonesia.

## Aturan keras
- `EC.addTxt` y = BASELINE — huruf menjulur ke atas dari y sekitar 0.75× fontSize. Jarak antar baseline ≥ ~1.9× tinggi huruf font yang lebih kecil. Jangan ada teks bertabrakan.
- JANGAN pakai `ec.blur.cameralens`. Jangan ada subtitle box / footer di bawah. Header plate minimal saja.
- Frame 0 (t=0.05 dtk) sudah menampilkan headline tebal + prop.
- SFX: buat `sfx_cues.json` KHUSUS episode ini (jangan daur ulang cue episode lain) — bunyi scan, ketukan keypad, stiker ditempel, centang.
- Audio: jalankan `make_audio.py --vo assets/vo.wav --bgm assets/bgm.mp3 --cues sfx_cues.json --duration 36.0 --out assets/master-audio.wav` (VO loudnorm I=-16, BGM sidechain di bawah VO).

## Deliverables (di dalam FACT_FINANCE_014 SAJA — jangan sentuh file lain)
1. `episode.jsx` (≥7 addComp)
2. `sfx_cues.json`
3. `assets/master-audio.wav` (36.00 dtk)
4. QA: `render_episode.py --qa` + `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png`
5. `verify_episode.py --ep FACT_FINANCE_014 --stage pre-render` HARUS exit 0
6. Tulis `output/publish_kit.md` (judul YT: "QRIS Dinamis vs Statis, Kenapa Nominalnya Beda?", cover IG: "NOMINAL MUNCUL vs KETIK SENDIRI?", caption TikTok + X)

## JANGAN
- JANGAN full render. JANGAN commit. JANGAN ubah file di luar FACT_FINANCE_014. JANGAN pakai prop dari episode lain.
