# Lembar Sumber Foto Nyata Non-AI — v8.3.1 Zero-AI Visuals

Salin lembar ini ke folder episode sebagai `image-prompts.md` bersama `script.md` dan `vo-studio.md` sebelum tahap produksi visual.

**Aturan v8.3.1:** DILARANG generate foto berita AI (mengganggu *reach* IG Reels). Gunakan **Mode 0-Foto** (`split_cover` + `headline_evidence` + `cutting_mat_compare` + `cutting_mat_dossier` + `diagram_board` + `spotlight_finale`) atau ambil **foto nyata non-AI** via `FACT_hf_kit/tools/fetch_stock_photo.py`.

## Cara Ambil Foto Nyata (Unsplash API + Fallback Wikimedia Commons 0-Key)

```bash
# Otomatis memakai Unsplash jika UNSPLASH_ACCESS_KEY tersedia, atau fallback Wikimedia Commons (0 key):
python3 FACT_hf_kit/tools/fetch_stock_photo.py \
  --query "[KATA KUNCI INGGRIS SPESIFIK]" \
  --orientation portrait \
  --ratio 9:16 \
  --out <EP>/assets/images/[nama-file].jpg
```

- Gunakan `--source wikimedia` khusus untuk **lokasi/institusi Indonesia** (`Jakarta SCBD`, `Bank Indonesia`, `Gedung DPR RI`, `Batam industrial`).
- Kredit fotografer otomatis dicatat ke `<EP>/photo_credits.md`.
- Tekstur dasar (`paper-cream.jpg`, `cutting-mat.jpg`, `newspaper-bg.jpg`, `dark-spotlight.jpg`, `dossier-page.png`, `grain/`) sudah permanen di `FACT_hf_kit/textures/`.

---

## Daftar Foto Episode (Siap Tarik / Mode 0-Foto)

| # | File Target | Sumber (`unsplash`/`wikimedia`/`0-foto`) | Rasio | Shot di `shots.py` | Query / Catatan |
| --- | --- | --- | --- | --- | --- |
| 1 | `assets/images/[foto-1].jpg` | `unsplash` atau `wikimedia` | `9:16` | `bright_cover` / `photo_subtitle` | `[query bahasa Inggris, mis. "Jakarta financial district dusk"]` |
| 2 | `assets/images/[foto-2].jpg` *(opsional)* | `wikimedia` / `unsplash` | `4:3` | `newspaper_collage` / `gallery_strip` | `[query objek/tempat nyata]` |

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` + `words_trimmed.json` sudah tersedia di folder episode
- [ ] Foto nyata non-AI (0–2 file) sudah ditarik lewat `fetch_stock_photo.py` dan dicek visualnya (atau ditandai Mode 0-Foto)
- [ ] `"BG Music.mp3"` memakai BGM non-AI bebas royalti
- [ ] `<EP>/shots.py` ditulis memakai katalog [FACT_hf_kit/engine/KINDS.md](../../FACT_hf_kit/engine/KINDS.md) (`style="cinema"`, `film_grain=True`)
