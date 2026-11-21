# FACT · Template v3 (Kinetic 3D Studio Edition)

Template utama produksi video vertikal `1080 × 1920 @ 30 fps` untuk channel **FACT ·** (Finance · AI · Crypto · Technology), dibenchmark menggunakan Episode 001 (*“Incognito: jejak apa yang sebenarnya hilang?”*, `34,0 detik`).

## Upgrade v3 dibanding v2
1. **Studio Reflection PBR (`RoomEnvironment` + `PMREMGenerator`)**: Material kaca, frosted glass, dan metalik di `scene3d.mjs` memantulkan highlight studio nyata.
2. **Continuous Camera Drift & Partikel Bokeh**: Gerak kamera mikro yang kontinu + partikel bokeh 3D deterministik agar frame tetap hidup di jeda VO.
3. **Film Grain Halus & Optical Bloom Menyeluruh**: Layer `#fx-top-canvas` menyatukan kanvas 2D, WebGL 3D, dan tipografi lewat bloom optik & film grain deterministik.
4. **Depth Layering (Teks ↔ Objek 3D)**: Layer `.depth-back` (`z-index: 2`) dan `.depth-front` (`z-index: 5`) mengapit `#gl-canvas` (`z-index: 3`) sehingga teks bisa bersinggungan dan terselip di balik elemen 3D.
5. **Upgrade Audio Procedural (`tools/make-sound.py`)**: Penambahan *whoosh* transisi kamera, *sub-bass thud* di strobe/impact cut, dan *micro-click* per kata kunci.

## Perintah Produksi

```bash
npm run inspect   # Verifikasi deterministik + 16 checkpoint PNG + output/qa_sheet.png
npm run sound     # Generate assets/sfx-bed.wav secara terpisah
npm run render    # Render 1.020 frame + SFX + mux VO -> output/FACT_template_v3_final.mp4
```

Isi `coverTitle` di `episode.json` dengan judul pendek yang utuh, misalnya “Wi-Fi lemot cuma di kamar?”. Jika kolom ini kosong (`null`) atau belum ada, template memakai `title`. Saat `npm run inspect`, Muse membuka `output/thumbnail-preview.png` (crop tengah 240 × 240) untuk mengecek keterbacaan. File untuk publikasi adalah `output/thumbnail.png` (1080 × 1920). Jika judul perlu diringkas, ubah teksnya lalu jalankan inspect lagi.
