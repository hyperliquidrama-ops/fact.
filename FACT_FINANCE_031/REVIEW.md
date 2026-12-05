# FACT_FINANCE_031 — REVIEW.md (Production Notes)

**Episode:** Seri 1 EP 02 — Gaji Rp8 Juta, Uang Bersihnya Cuma Segini? · **Pilar:** Finance / 031 (`JEBAKAN DUIT KELAS MENENGAH RI`)
**Format:** Serial `34–38s` *Pocket-View* (`38.23s`, seamless loop) · **Engine:** v9 Borderless Swiss Kinetic (`film_grain: False`, `Zero-AI Visual`)

## Materi
- **VO:** ElevenLabs `eleven_v4` — **Liam** (`TX3LPaxmHKxFdv7VOQHJ`, `--language-code id`, `--apply-text-normalization on`, `--stability 0.50`). Raw `47.36s` (`93` kata), dipangkas jeda dan dipercepat halus oleh `prepare_audio.py` (`--pause-threshold 0.24 --target-pause 0.18 --tempo 1.14`) menjadi **`38.23s`** (`-16 LUFS`, `~146 WPM`, hemat `9.13s` jeda hening) dan tersinkron penuh lewat `--remap-words` ke `words_trimmed.json`.
- **Foto:** 100% Zero-AI Stock (`fetch_stock_photo.py` → Unsplash, kredit tercatat di `photo_credits.md`): `assets/images/jakarta-office-commute.jpg` (`1080×1920`, Fahrul Razi — Bus Listrik Jakarta malam) di S01 `swiss_hook`.
- **BGM & SFX:** `BG Music.mp3` (non-AI, `0.11` vol, `0.12s` seamless fade) + `16 SFX cues` (`sfx_layer.wav`).

## Build (`shots.py`, 7 shot v9 Borderless Swiss Kinetic, `0/1` slide teks polos)
- **S01 `swiss_hook` (`0.00–5.03s`, Cream):** `EP 02 · JEBAKAN DUIT KELAS MENENGAH` | `Gaji Rp8 juta,` / `BERSIHNYA SEGINI?` + `jakarta-office-commute.jpg` + `SLIP Rp7,56 JT · DOMPET Rp4,6 JT` (`beat_at=1.10s`).
- **S02 `swiss_polarity_numbers` (`5.03–12.15s`, Obsidian):** `Rp8,00 JT` bruto vs `-Rp440 RB` (`BPJS 4% + PPh 21 TER 1,5%`) → `"CUMA 5,5%."`
- **S03 `swiss_slash_drain` (`12.15–19.18s`, Cream):** `Rp7.560.000` masuk rekening dicoret → `Ongkos Berangkat Kerja` & `Makan & Kebutuhan` → `"BOCOR SAAT BERANGKAT KERJA."`
- **S04 `swiss_bars` (`19.18–25.16s`, Cream):** `LEWAT BATAS IDEAL 10%.` — `Rp800 Rb` (`Batas Ideal 10%`) vs `Rp1,80 Jt` (`Depok–Bekasi BPS`) → `"2,3x BATAS IDEAL"`.
- **S05 `swiss_dot_field` (`25.16–28.57s`, Cream):** `Rp8,0 JT` → `37%` (`37/100` dot merah) habis untuk transport `Rp1,8 Jt` + makan DKI `Rp1,15 Jt`.
- **S06 `swiss_drop_dark` (`28.57–34.25s`, Obsidian):** `Rp8 Jt` → `Rp4,6 Jt` (`-Rp3,4 JT` sebelum bayar kos & cicilan).
- **S07 `swiss_finale_clean` (`34.25–38.23s`, Cream):** Ringkasan 3 baris simpan + `EPISODE 03: Jebakan Cicilan 0% & PayLater.` + `FACT.`

## QA Gate & Render
- `check_script_v82.py --format serial`: **PASS** (`93 words`, 0 warning/error).
- `hyperframes check`: **PASS** (`ok=True`, `0` lint/layout/contrast/craft/audio error).
- `storyboard.py`: `9` tile (`F0` @ `0.50s`, `F1` @ `2.45s`, `S01–S07`) diinspeksi — setelah perbaikan wrapping 1-baris `S03` dan `S06` (`Rp8 Jt` / `Rp4,6 Jt`), seluruh teks berada bersih di zona aman `y = 260..1380px` tanpa overlap.
- `verify_hf_episode.py --stage pre-render`: **PASS** (`38.23s`, 7 scenes).
- **Render:** `output/FACT_FINANCE_031.mp4` — **15.2 MB** (`15.944.923 bytes`), **38.23s**, `1080×1920 @ 30fps`, `h264 + aac` (dirender dalam `3m 24.0s`).
- **Thumbnail:** `output/thumbnail.png` (`1080×1920`) diekstrak dari frame `1.6s` + `output/thumbnail-preview.png` (`360×640`) terverifikasi tajam di ukuran grid HP.
