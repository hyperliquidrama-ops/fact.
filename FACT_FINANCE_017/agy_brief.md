# Brief untuk agy — FACT_FINANCE_017 (MSCI vs IHSG)

Bangun episode FACT v5 EffectCraft di direktori `FACT_FINANCE_017/` (repo root `~/workspace/fact`). JANGAN sentuh apa pun di luar direktori ini. JANGAN full render, JANGAN commit.

## Sumber

- Naskah final: `FACT_FINANCE_017/script.md` (4 blok, 85 kata)
- Catatan review (batas klaim): `FACT_FINANCE_017/review.md` — BACA DULU sebelum menulis teks layar
- VO: `FACT_FINANCE_017/assets/vo.wav` (33.72 detik, 24 kHz mono)
- BGM: `FACT_FINANCE_017/assets/bgm.mp3` (the_gentle_reveal, dipakai ulang atas izin user)
- Props (6 tipe BARU, sudah di-cutout, bersih): `FACT_FINANCE_017/assets/props/` — index-clipboard, red-x-stamp, scissors-cut, red-arrow-down, green-arrow-up, hourglass-deadline (masing-masing `*-sticker.png`)
- Tactile kit: `FACT_FINANCE_017/assets/` (tag "FINANCE / 017", paper-cream.png + paper-dark.png)

## Kunci durasi — LOCK 34.0 detik

Whisper base (90 kata, kata terakhir berakhir 33.44 dtk). Jeda >0.40 dtk semuanya struktural (batas blok) — JANGAN trim VO.

Anchor kata (detik, Whisper base):
- MSCI 0.00 · nyoret 0.96 · 8 1.26 · tapi 2.30 · IHSG 2.58 · naik 3.36 · kok bisa 3.94–4.16
- BRPT 5.30 · dicopot 5.86 · BRMS 7.38 · turun 7.68 · Small Cap 7.96–8.18 · 7 8.74 · dicoret 9.58 · sisa 10.44 · 7 10.78 · efektif 11.68 · 1 Desember 12.06–12.22
- Yang dicoret 13.24–13.58 · 8 13.98 · bukan 14.64 · seluruh pasar 14.92–15.26 · IHSG 16.06 · sempat 16.44 · jatuh 16.74 · 5.000 17.22–17.42 · awal November 17.68–17.90 · mantul 18.70 · 2.66 19.06–19.30 · pengumuman 20.52
- Tapi 21.66 · ancaman 22.08 · MSCI 23.52 · konsultasi 24.16 · Indonesia 24.98 · Standalone 25.48–25.64 · putusannya 25.94 · Juni 26.80 · 2027 27.04 · Kalau jadi 28.32–28.60 · dana pasif 29.26–29.36 · 4.5 29.84–30.12 · miliar dolar 30.50–30.76 · bisa keluar 31.04–31.28 · Menurut lu 32.08 · IHSG 32.74 · bertahan 33.06

## Aturan keras

- 12 scene (+ Main = 13 addComp), 1.5–3.5 dtk/scene, jangan ada hold >4.5 dtk.
- Frame 0 (t=0.05) sudah menampilkan headline tebal + prop.
- Semua potongan scene + snap teks di AWAL kata Whisper (bukan interval bulat).
- **Transisi ke scene penutup HARUS selesai SEBELUM kata "Tapi" di 21.66 dtk** — headline + prop scene penutup sudah nongol penuh di 21.66 dtk. (Pelajaran AI 016: transisi yang nutup layar pas kata penutup diucapin = cacat.)
- Teks layar (dari script.md): `MSCI REVIEW NOV 2026 / 8 SAHAM DICORET` · `BRPT OUT · BRMS → SMALL CAP` · `SISA 7 SAHAM · EFEKTIF 1 DES 2026` · `IHSG 4.904 (3 NOV) → +2,66% (12 NOV)` · `STANDALONE? PUTUSAN JUN 2027` · `DANA PASIF ~US$4,5 M`
- **BATAS KLAIM (jangan dilanggar):** BRMS PINDAH ke Small Cap, BUKAN dicoret total — teks layar harus membedakan "BRPT OUT" vs "BRMS → SMALL CAP". Standalone = KONSULTASI yang sedang berjalan, keputusan Juni 2027 — JANGAN tulis "Indonesia diturunkan" atau "sudah Standalone". US$4,5 miliar = perkiraan bank investasi, bukan angka MSCI. Jangan klaim MSCI menyebabkan rebound 12 Nov — naskah hanya menyebut waktunya.
- JANGAN pakai `ec.blur.cameralens` (0 panggilan). Jaga jarak baseline antar baris teks ≥ ~1.9× tinggi huruf yang lebih kecil (y di EC.addTxt = baseline).
- Cover: frame hero t≈1.5–1.7 dtk, headline + prop di pita tengah vertikal (aman dari crop 3:4 grid IG/TikTok).
- Transisi fisik bervariasi (page curl / paper tear / whip / film burn), jangan pakai pola yang sama di semua cut.

## Deliverables (di dalam FACT_FINANCE_017/ saja)

1. `episode.jsx` (12 scene + Main)
2. `sfx_cues.json` (episode-specific, sinkron ke transisi & stamp)
3. `assets/master-audio.wav` via `make_audio.py` (VO loudnorm I=-16 + BGM sidechain + foley) — HARUS tepat 34.000000 detik
4. `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png` via `render_episode.py --qa --duration 34.0 --slug FACT_FINANCE_017`
5. `output/publish_kit.md` (X, IG, TikTok, YouTube Shorts — judul: "MSCI Coret 8 Saham RI, IHSG Malah Naik?")
6. `verify_episode.py --ep FACT_FINANCE_017 --stage pre-render` HARUS exit 0 (jalankan dari repo root)

Ikuti AGENTS.md v5 EffectCraft. Kerja hanya di dalam FACT_FINANCE_017/.
