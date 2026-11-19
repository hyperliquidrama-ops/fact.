# FACT Day 4 (video 1 dari 2) — Episode 005 (TECH, hook A): "Kenapa Wi-Fi penuh tapi internet lemot?"
Status: naskah pilot dari brief riset (`docs/riset_narasi_dan_distribusi.md`). Menunggu VO (user generate via Google TTS/AI Studio, kirim `assets/vo.wav`).
Batch tes 8 episode: ini pembuka batch (Tech, hook tipe A: kejadian janggal). Pasangan: Tech B "cek sinyal Wi-Fi di dua titik" (Day 5).

## Naskah VO pilot (bersih, copy-paste ke TTS — tanpa timestamp, tanpa em dash)

Wi-Fi full bar, tapi video masih muter-muter. Padahal lu duduk di sebelah router. Kok bisa? Bar itu nunjukin kuatnya sinyal Wi-Fi yang diterima HP lu. Buat streaming, router juga perlu koneksi ke internet. Kalau jalur itu lagi bermasalah, ikon Wi-Fi masih bisa penuh. Coba buka situs lain di HP kedua yang pakai Wi-Fi yang sama. Kalau ikut lemot, mulai cek router dan koneksi internet rumah.

- ~70 kata, target 30-40 detik (brief minta 30-45 dtk). Durasi final dikunci dari hasil ukur VO.
- Humor familiar: karakter duduk di sebelah router tapi video tetap buffering.

## Tabel shot (dari brief)

| Bagian | Tugas narasi | Contoh shot |
|---|---|---|
| 0-3 dtk | Tunjukkan kejadian yang memicu pertanyaan. | Ikon Wi-Fi penuh di HP. Video masih buffering. Router terlihat di sebelah karakter. |
| 3-8 dtk | Beri detail yang membuat pertanyaannya lebih tajam. | Karakter mendekat ke router. Ikon tetap penuh dan video masih berhenti. |
| 8-25 dtk | Ungkap sebab, lalu perlihatkan mekanismenya. | Kamera mengikuti dua jalur dalam satu scene. Beri label `HP ↔ router` dan `router ↔ internet`. Dalam ilustrasi ini, jalur kedua melambat. |
| 25-40 dtk | Jawab pertanyaan dan beri konsekuensi atau tindakan. | HP kedua ikut membuka situs lain lewat Wi-Fi yang sama. Tunjukkan bahwa kedua perangkat memakai jalur yang sama dari router ke internet. |

## Fakta terverifikasi (dari brief)

1. Bar Wi-Fi nunjukin kekuatan sinyal Wi-Fi yang diterima HP, bukan kecepatan internet. (Android: level sinyal dari kekuatan sinyal Wi-Fi yang diterima.)
2. Buat streaming, router juga perlu koneksi ke internet. Kalau jalur router ke internet bermasalah, ikon Wi-Fi tetap bisa penuh.
3. Tes HP kedua mempersempit penyebab: kalau ikut lemot, masalahnya di router/jalur bersama, bukan di HP pertama. (Google + Microsoft: penelusuran masalah perangkat, router, dan jalur ke penyedia internet.)
- Sumber: developer.android.com (WifiInfo), support.google.com/googlehome (internet lambat), support.microsoft.com (fix Wi-Fi, uji perangkat lain).

## Produksi (v4 Hybrid + brief riset)

- Folder episode: `FACT_TECH_005/` (disalin dari `FACT_template_v3`, tanpa node_modules/output).
- Visual: satu adegan pembuka (HP + router) + satu aksi yang menjelaskan penyebab (dua jalur). Kamera gerak saat perhatian perlu pindah. Sorot jalur/objek/angka tepat saat narasi membahasnya.
- Wajib: `npm run inspect` + QA `output/qa_sheet.png` SEBELUM render penuh.
- Publish kit wajib: `output/publish_kit.md` (X, IG Reels, TikTok, YT Shorts) + `output/thumbnail.png`. Kemasan pilot dari brief: TikTok caption `Wi-Fi full bar, kok video masih buffering? Coba tes di HP kedua.` / YT Shorts judul `Kenapa Wi-Fi Penuh tapi Internet Lemot?` / IG Reels cover `WI-FI PENUH, VIDEO MACET`, caption `Kalau dua HP di rumah ikut lemot, cek jalur yang dipakai bareng.`
- Posting: Buffer akun FACT (TikTok @fact1709, YouTube FACT., Instagram @fact.1118). X manual (tidak connect di Buffer gratis).
- Catat untuk metrik batch: pilar TECH, hook tipe A, durasi, waktu tayang WIB. Snapshot 72 jam + 7 hari.
- Setelah ada perubahan: push ke `hyperliquidrama-ops/fact.` branch main.
