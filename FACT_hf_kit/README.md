# FACT HyperFrames Kit (`FACT_hf_kit` — v7 Print-Cinema Editorial)

Toolkit produksi video vertikal (`1080×1920 @ 30fps`) untuk FACT menggunakan **HyperFrames (HTML + SVG + GSAP → MP4)** dengan arah artistik **Smooth 30fps + Tactile 12fps Accent**.

---

## 1. Filosofi Visual v7 ("Mulus + Sedikit Aksen Tactile")

| Elemen | Gaya Gerak | Contoh |
| --- | --- | --- |
| **Foto Editorial 35mm** (Nano Banana) | **Mulus (`30fps`, `power1.out`)** | *Push-out* lembut `scale 1.07 → 1.00`, full-bleed atau strip terbingkai + scrim gelap |
| **Grafik Data, Matriks & UI HP** | **Mulus (`30fps`, `expo.out`)** | Bar proporsional, matriks 100 titik `88 → 4`, gelombang suara, simulasi klik Android |
| **Kliping Kertas, Struk, Voucher** | **Aksen Tactile (`steps(5)` ~12fps)** | Mendarat ke meja dengan bayangan kontak halus & tekstur kertas arsip |
| **Stempel, Stabilo, Coretan Garis** | **Aksen Tactile (`steps(4..6)` ~12fps)** | Stempel `DIBLOKIR`, stabilo menyapu kutipan, garis bawah/coret merah `strokeDashoffset` |

### Daftar BANNED (Anti-Slop Wajib)
- **DILARANG** memakai `splitcard` kotak hitam berborder merah/oranye ala dashboard.
- **DILARANG** menempel prop 3D AI generik mengambang di pojok (robot plastik, kardus polos, tanda tanya 3D, celengan, koin anonim).
- **DILARANG** menumpuk >2 blok teks yang mengulang kata sama di satu layar (pill + headline + subhead + kartu + footer).
- **DILARANG** memakai kartu ending bot `TIM A vs TIM B / Drop prediksi lu di bawah!`. Tutup dengan 1 punchline atau 1 kalimat tanya natural yang bersih (`data-hold`, minimal `2,2s` diam).
- **DILARANG** animasi *idle floating/breathing* pada judul atau UI yang sudah mendarat (judul yang sudah mendarat harus **diam sempurna**).

---

## 2. Token Desain & Zona Aman HP (`1080×1920`)

- **Palette**:
  - Cream Archival: `#F4EFE4` (ink `#121319`, muted `#4E4B46`, accent `#C4380B`, crimson `#C81E1E`)
  - Obsidian Darkroom: `#0A0B0F` (ivory `#F4EFE4`, silver `#C7CAD4`, accent `#FF6B35`, teal `#149E92`)
- **Tipografi (Bundled HyperFrames — 0 font error)**:
  - Display & Angka: `Inter` (700 / 900, tracking `-0.04em`)
  - Aksen Editorial: `EB Garamond` (italic)
  - Struk / Label / Metadata: `Space Mono` (400 / 700)
- **Ukuran Font Minimum**: **`>= 30px`** untuk semua teks yang dibaca penonton (aman dari `text_below_floor` walau di-scale `0.9x`).
- **Zona Aman Vertikal (Shorts / Reels / TikTok)**:
  - Header `FACT.` + tag episode di `y = 184px` (di bawah bar status `168px`).
  - Semua headline, visual hero, dan penutup **wajib di dalam `y = 184px – 1310px`**, `x = 88px – 968px` (aman dari caption bawah dan tombol kanan HP).

---

## 3. Alur Produksi Cepat (Muse Workflow)

```bash
# 1. Scaffold folder episode baru
python3 FACT_hf_kit/tools/scaffold_episode.py --ep FACT_FINANCE_021 --tag "FINANCE / 021"

# 2. Pangkas jeda mati VO (>0.38s -> 0.26s), normalisasi -16 LUFS, BGM, & micro-SFX foley
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo FACT_FINANCE_021/assets/vo.wav \
  --bgm FACT_FINANCE_021/assets/bgm.mp3 \
  --sfx-spec FACT_FINANCE_021/sfx_cues.json \
  --out FACT_FINANCE_021/assets/audio

# 3. Tulis 4-5 scene di FACT_FINANCE_021/compositions/ (sinkron dengan audio_map.json)
#    Lalu validasi & snapshot visual SEBELUM render:
cd FACT_FINANCE_021
npx hyperframes check --json
npx hyperframes snapshot --review --json
cd ..
python3 FACT_hf_kit/tools/verify_hf_episode.py --ep FACT_FINANCE_021 --stage pre-render

# 4. Inspeksi visual review-beats.jpg, review-phone.jpg, & review-seam-*.jpg!
#    Perbaiki semua P0/P1, lalu render MP4 delivery:
cd FACT_FINANCE_021
npx hyperframes render --quality delivery -o output/FACT_FINANCE_021.mp4
cd ..

# 5. Ekstrak cover thumbnail + preview grid 360px, tulis REVIEW.md & output/publish_kit.md, lalu final check:
python3 FACT_hf_kit/tools/make_thumbnail.py --video FACT_FINANCE_021/output/FACT_FINANCE_021.mp4 --at 0.5 --out FACT_FINANCE_021/output
python3 FACT_hf_kit/tools/verify_hf_episode.py --ep FACT_FINANCE_021 --stage final
```

---

## 4. Pola Referensi Episode v7
- **Hybrid Mini-Doc (Foto 35mm + Matriks + Waveform + Jaringan)**: gunakan 1–2 foto editorial 35mm (`assets/images/*.jpg`) + data/diagram hidup di HTML/SVG (lihat pola di `lib/tactile_patterns.md`).
- **Kalkulasi / Struk / Fine-Print (0 Gambar AI)**: bangun 100% di HTML/SVG presisi (voucher berlubang, struk thermal vektor, zoom tulisan kecil, bar proporsional).
