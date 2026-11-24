# agy brief — FACT_FINANCE_015 (UMP 2027: Gaji Naik 42% di Bali)

## Episode

- Slug: FACT_FINANCE_015, pilar Finance, slot 15:00 WIB Selasa 2026-11-24
- Repo: ~/workspace/fact (cwd). Kerjakan HANYA di dalam `FACT_FINANCE_015/`. Jangan sentuh episode lain, jangan commit, jangan render full (QA saja).
- Script: `FACT_FINANCE_015/script.md`. Review: `FACT_FINANCE_015/review.md`.
- VO: `FACT_FINANCE_015/assets/vo.wav` (user, 25,16 dtk). BGM: `FACT_FINANCE_015/assets/bgm.mp3` (the_gentle_reveal, reuse — boleh).
- **Durasi di-lock 26,0 dtk** (kata terakhir "berapa?" berakhir 24,96 dtk).

## Whisper base anchors (kata yang diucapin — timing scene HARUS ikut ini, bukan interval bulat)

Gaji 0.00 · 42% 0.74–1.94 · Bali 2.10–2.28 · di provinsi lu berapa? 2.64–3.50 · UMP 2027 3.86–4.90 · udah diumumin 4.90–5.94 · Tertinggi tetap Jakarta 6.48–7.52 · 6,1 juta per bulan 7.88–9.28 · Bali naik paling gede 9.66–10.60 · 42% 10.84–11.90 · jadi 4,5 juta 11.90–13.34 · Jawa Barat naik 29% 14.10–15.84 · jadi 3 juta pas 15.84–16.80 · Jawa Timur 2,7 juta 17.28–18.62 · 33 provinsi udah umumin 19.18–20.82 · 5 belum 21.04–21.48 · berlaku 1 Januari 2027 21.80–23.56 · provinsi lu naik berapa? 24.02–24.96.

## Angka di teks layar (pakai ini — VO nyebut bentuk bulat, eksak tampil di layar)

- Jakarta: "Rp6.136.941" + "+7,10%" (tertinggi)
- Bali: "Rp4.559.287" + "+42,15%" (naik terbesar)
- Jawa Barat: "Rp3.000.000" + "+29,44%"
- Jawa Timur: "Rp2.730.000" + "+11,57%" (JANGAN pakai Rp2.780.000/+13,61% — itu outlier Bloomberg, ditolak)
- "33 PROVINSI" sudah umumkan, "5 BELUM"
- "BERLAKU 1 JAN 2027"
- JANGAN jelaskan kenapa Bali naik — sumber cuma kasih angka.

## Props (6, semua baru — sudah di-generate, MASIH PERLU di-cutout dulu: jalankan `cutout_props.py --in assets/raw_props --out assets/props` dari dalam episode dir, lalu baca `assets/props/cutouts_verify.png` sebelum lanjut; kalau ada prop gagal cutout (putih di atas putih), ganti prop itu)

Semua `*-sticker.png` di `FACT_FINANCE_015/assets/props/`: payslip, calculator, calendar-page, bar-chart-blocks, salary-envelope, indonesia-map. Sesudah cutout, jalankan `make_tactile_kit.py --out assets --tag "FINANCE / 015"`.

## Aturan keras

- 8–12 scene (1,5–3,5 dtk/scene, jangan hold >4,5 dtk). Frame 0 (t=0,05 dtk) harus sudah ada headline tebal + prop.
- `EC.addTxt` y = BASELINE — glyph naik ke atas dari y ~0,75× fontSize. Jarak baseline antar-baris ≥ ~1,9× cap height font yang lebih kecil.
- JANGAN pakai `ec.blur.cameralens` (pakai gaussian kalau perlu blur).
- Minimal header plate `FACT ·` + tag topik saja. Tanpa subtitle box bawah, tanpa footer/progress bar.
- SFX: tulis `sfx_cues.json` episode-spesifik, sinkron ke transisi scene (jangan reuse timestamp episode lain). Jalankan `make_audio.py` (VO loudnorm I=-16 + BGM sidechain + foley) → `assets/master-audio.wav` tepat 26,00 dtk.
- Jangan daur ulang prop episode lain sebagai visual utama.

## Deliverables (sebelum selesai)

1. `episode.jsx` (≥7 addComp) + `episode.ecproj`
2. `sfx_cues.json` + `assets/master-audio.wav` (26,00 dtk)
3. `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png` (via `render_episode.py --qa`)
4. `output/publish_kit.md` — X / IG Reels / TikTok / YouTube Shorts. Judul YT: "UMP 2027 Naik 42% di Bali, Provinsi Lu Berapa?" (45 karakter). X: 0–1 hashtag max.
5. `verify_episode.py --ep FACT_FINANCE_015 --stage pre-render` HARUS exit 0 (jalankan dari repo root `~/workspace/fact`).
6. JANGAN full render, JANGAN commit, JANGAN sentuh file di luar `FACT_FINANCE_015/`.
