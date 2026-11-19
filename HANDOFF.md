# FACT Project Handoff — 17 Nov 2026

## Status Terakhir
- **Episode 001 (`FACT · TECH 001`)**: *"Incognito: jejak apa yang sebenarnya hilang?"* (`34.0s`, `1080×1920 @ 30fps`, sinkron ke `Voice Over Incognito.wav`, fakta sesuai Google Chrome Help) **sudah selesai dan sudah di-upload user.**
- **Starter Template Aktif**: `FACT_TECH_episode01_v2/` (Three.js 3D + procedural 2D halftone/grid + word-by-word kinetic typography, tanpa kartu & tanpa subtitle bawah).

## Struktur Folder Utama
- `FACT_TECH_episode01_v2/` — **Template utama** (`scene3d.mjs`, `halftone.mjs`, `motion.mjs`, `tools/render-motion.mjs`, `tools/make-sound.py`, `output/FACT_TECH_episode01_v2_final.mp4`).
- `FACT_TECH_episode01/` — Versi v1 (editorial collage + subtitle bawah, arsip perbandingan).
- `ideas_growth_recon/` — Studi rekonstruksi 5 detik (`reconstruction_5s.mp4`, `comparison_5s.mp4`, `source.zip`, `breakdown.md`).
- `Voice Over Incognito.wav` — Audio VO Episode 001 (`31.80s`).

## Rencana Kerja Berikutnya (Besok)
1. **Cek Analitik Episode 001**: Review 3-second retention & drop-off point sebelum bikin Episode 002.
2. **Upgrade Template ke `FACT_template_v3`** (5 peningkatan utama):
   - Tambah `RoomEnvironment` + `PMREMGenerator` di Three.js supaya material kaca/metal memantulkan studio highlight (tidak polos seperti plastik).
   - Tambah *continuous camera drift* / partikel bokeh halus agar komposisi tidak statis di jeda VO.
   - Tambah *film grain* halus & *optical bloom* menyatu di seluruh frame.
   - Integrasikan teks kinetic menimpa/berinteraksi langsung di tepi objek 3D (depth layering).
   - Upgrade `make-sound.py` dengan *whoosh* transisi kamera, *sub-bass thud* di strobe cut, dan *micro-click* per kata kunci.
3. **Brainstorm Batch 1 (Finance · AI · Crypto · Tech)**: Susun 4–5 hook 2 detik + naskah pendek ~30–35 detik.

## Cara Lanjut di Sesi Baru / PC Baru
1. Copy folder `FACT` ke disk lokal (jangan render langsung di atas flashdisk `FAT32`).
2. Di folder episode/template, jalankan `npm ci` (dan `npx playwright install chromium` bila belum ada browser).
3. Di chat baru, arahkan ke folder `FACT` lalu bilang: *"Baca `HANDOFF.md` & `AGENTS.md`, yuk lanjut kerjain rencana berikutnya."*
