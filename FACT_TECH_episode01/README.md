# FACT · TECH 001 — Incognito: jejak apa yang sebenarnya hilang?

Durasi **34,0 detik**, **1080 × 1920**, **30 fps**, disinkronkan penuh ke narasi `assets/vo.wav` (`Voice Over Incognito.wav`, 31,80 detik) dengan identitas visual editorial FACT.

## Referensi Fakta
Batas kemampuan mode Incognito mengikuti dokumentasi resmi **Google Chrome Help — Browse in Private**:
- Riwayat browsing dan cookies sesi tidak disimpan setelah semua jendela Incognito ditutup.
- File download dan bookmark tetap tersimpan di perangkat.
- Situs yang dikunjungi serta pengelola jaringan (Wi-Fi/ISP/kantor/sekolah) masih mungkin mengamati sebagian aktivitas.
- Berguna untuk membatasi jejak browser di perangkat yang dipakai bersama.

## Render & Preview (Muse VM / CPU, tanpa GPU)

```bash
npm ci
# Jika belum ada Chromium sistem:
# npx playwright install chromium

npm run inspect   # Verifikasi deterministic seek & checkpoint PNG
npm run render    # Render 1.020 frame + SFX + mux VO -> output/FACT_TECH_episode01_final.mp4
npm run preview   # Server interaktif http://127.0.0.1:8128
```
