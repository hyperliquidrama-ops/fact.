# Visual & Technical QA Review — FACT_FINANCE_012_test (v8.1 Visual Pacing Test)

- **Topik**: QRIS berhasil di HP pembeli, kasir bilang belum masuk — scan lagi? (EDC BCA)
- **Format**: 1080×1920 @ 30fps · Cinema-Collage Editorial (v8.1)
- **Durasi**: `23.21s` (VO trimmed: `23.21s`, tail silence: `0.00s` — seamless loop)
- **Scene**: 5 sub-compositions (`plain_text = 0/1`)

## Verifikasi 4 Perbaikan HyperFrames v8.1

1. **Detik 0–3 (`shot_01_cinema_hook.html`)**:
   - Foto 35mm kasir kopi melakukan **slow zoom-in kontinu** (`scale 1.0 → 1.12`) sepanjang hook.
   - Teks pembuka (`HP lu bilang pembayaran berhasil.` → `Kasir bilang belum masuk?` → `Lu scan lagi?`) muncul **bertahap per kata mengikuti ritme VO** (terverifikasi pada filmstrip `0.0s, 0.6s, 1.6s, 2.9s, 3.9s` — tidak tampil utuh di detik ke-0).
2. **Anti-Aset Kembar di Scene Kolase/Polaroid (`shot_04_newspaper_collage.html`)**:
   - 4 slot Polaroid menggunakan 4 aset visual berbeda:
     - Slot 1 (`1. BUKA EDC`): `photo:assets/images/edc-terminal.jpg`
     - Slot 2 (`2. LIST TERTUNDA`): `diagram:status_check`
     - Slot 3 (`3. STATUS LUNAS`): `icon:check`
     - Slot 4 (`4. CETAK STRUK`): `photo:assets/images/printed-receipt.jpg`
   - Lolos validasi compile-time (path + SHA-256) dan gate `verify_hf_episode.py`.
3. **Batas Slide Teks Polos Maksimal 1 Scene**:
   - Episode ini memakai `0/1` slide teks polos: setiap shot membawa foto 35mm, potongan dokumen resmi Panduan Merchant BCA (`headline_evidence`), diagram mekanisme sebab-akibat (`diagram_board`), kolase 4 Polaroid (`newspaper_collage`), dan prop cetak struk (`spotlight_finale`).
4. **Seamless Loop Akhir Render**:
   - Jeda hening akhir VO dipangkas oleh `prepare_audio.py` (`--tail-hold 0.0`) dan `build.py` (`seamless_loop=True`), sehingga video selesai tepat di `23.21s` tanpa ruang hening di penutup.

## Verifikasi Panduan Naskah

- **Hook detik ke-0**: Langsung menembak konflik & rasa rugi (*"HP lu bilang pembayaran berhasil. Kasirnya bilang, 'Belum masuk, Kak.' Lu scan lagi?"*) — tanpa pembuka bergaya berita TV.
- **Kesimpulan utama ditahan sampai detik 18–20**: Aksi konkret (*"Jadi sebelum scan lagi, coba bilang, 'Kak, boleh cek dulu transaksi yang tadi?'"*) baru masuk di detik **`19.27s`** setelah bukti & mekanisme EDC BCA dijelaskan di detik 5.16–19.27s.
- **Sumber & batas kesimpulan**: Panduan merchant BCA *"Cek Status Transaksi QRIS Kamu di EDC BCA"* (8 Nov 2024); cakupan dibatasi jelas pada mesin **EDC BCA**.

## Hasil Gate Otomatis

- `npx --yes hyperframes check FACT_FINANCE_012_test --json`: **0 lint error, 0 runtime error, 0 layout error, 0 contrast error (26/26 pass), 0 craft error/warning, audio OK**.
- Inspeksi visual `storyboard/storyboard.jpg` & `storyboard/hook_0_3s/contact-sheet.jpg`: kontras tajam, zero overlap, seluruh teks dalam zona aman.
