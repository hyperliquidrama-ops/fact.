# agy brief — FACT_AI_015 (Polda Metro Jaya, video AI buat pemerasan)

## Episode

- Slug: FACT_AI_015, pilar AI, slot 11:00 WIB Selasa 2026-11-24
- Repo: ~/workspace/fact (cwd). Kerjakan HANYA di dalam `FACT_AI_015/`. Jangan sentuh episode lain, jangan commit, jangan render full (QA saja).
- Script: `FACT_AI_015/script.md`. Review: `FACT_AI_015/review.md`.
- VO: `FACT_AI_015/assets/vo.wav` (user, 24 kHz mono, 29,88 dtk). BGM: `FACT_AI_015/assets/bgm.mp3` (the_gentle_reveal, reuse dari 010 — boleh).
- **Durasi di-lock 30,5 dtk** (kata terakhir "metrojaya" berakhir 29,40 dtk).

## Whisper base anchors (kata yang diucapin — timing scene HARUS ikut ini, bukan interval bulat)

Foto 0.00 · video 1.98 · pemerasan AI 2.30–3.10 · Kemarin 3.56 · Polda Metro Jaya 4.20–4.84 · nangkap 9 orang 4.84–5.78 · Tiga tersangka 6.40–7.10 · ngedit foto korban 7.10–8.00 · video AI 8.16–8.78 · ngancam dan meras 9.74–10.80 · Modus lainnya 11.42–12.24 · love scam 12.50–12.82 · investasi kripto 13.12–14.10 · rugi 136 juta 14.70–16.24 · penipuan ngaku customer service Trip.com 16.72–18.60 · rugi [ANGKA] juta 18.60–20.44 · Total tujuh kasus 20.88–22.28 · di atas 1,2 miliar 22.40–23.56 · Kalau lu diancam 23.88–24.52 · jangan transfer 25.74–26.22 · simpan buktinya 26.66–27.24 · lapor ke layanan anti-scam Polda Metro Jaya 27.62–29.40.

## Angka di teks layar (pakai ini)

- "9 ORANG" (bukan 10 — Whisper base jelas bilang 9, cocok dengan berita)
- "Rp136 JT" (love scam), "Rp304 JT" (Trip.com — sesuai naskah + berita terverifikasi)
- "7 KASUS", "Rp1,2 M+"
- **CATATAN TERBUKA:** Whisper base dengar VO bilang "344" di 19.08–20.04 (prob 0,942), sementara naskah + berita bilang 304. User belum jawab. Pakai **304** dulu sesuai naskah — kalau user konfirmasi 344, teks layer itu di-patch belakangan (satu baris, jangan rebuild semua).

## Props (6, semua baru — sudah di-cutout, cek `assets/props/cutouts_verify.png`)

Semuanya `*-sticker.png` di `FACT_AI_015/assets/props/`: phone-photo-gallery, ai-video-frame, threat-chat-bubble, heart-coins, headset-ticket, report-folder. Tactile kit sudah dibuat (`assets/paper-cream.png`, `paper-dark.png`, fx-*.png).

## Aturan keras

- 8–12 scene (1,5–3,5 dtk/scene, jangan hold >4,5 dtk). Frame 0 (t=0,05 dtk) harus sudah ada headline tebal + prop.
- `EC.addTxt` y = BASELINE — glyph naik ke atas dari y ~0,75× fontSize. Jarak baseline antar-baris ≥ ~1,9× cap height font yang lebih kecil.
- JANGAN pakai `ec.blur.cameralens` (pakai gaussian kalau perlu blur).
- Minimal header plate `FACT ·` + tag topik saja. Tanpa subtitle box bawah, tanpa footer/progress bar.
- SFX: tulis `sfx_cues.json` episode-spesifik, sinkron ke transisi scene (jangan reuse timestamp episode lain). Jalankan `make_audio.py` (VO loudnorm I=-16 + BGM sidechain + foley) → `assets/master-audio.wav` tepat 30,50 dtk.
- Jangan daur ulang prop episode lain sebagai visual utama.

## Deliverables (sebelum selesai)

1. `episode.jsx` (≥7 addComp) + `episode.ecproj`
2. `sfx_cues.json` + `assets/master-audio.wav` (30,50 dtk)
3. `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png` (via `render_episode.py --qa`)
4. `output/publish_kit.md` — X / IG Reels / TikTok / YouTube Shorts. Judul YT: "Foto Lu Bisa Jadi Video Pemerasan AI? Polda Tangkap 9 Orang" (≤60 karakter, cek hitungannya). Caption IG/TikTok sebut portal anti-scam ascmetro.siberpolri.id di deskripsi (bukan VO). X: 0–1 hashtag max.
5. `verify_episode.py --ep FACT_AI_015 --stage pre-render` HARUS exit 0 (jalankan dari repo root `~/workspace/fact`).
6. JANGAN full render, JANGAN commit, JANGAN sentuh file di luar `FACT_AI_015/`.
