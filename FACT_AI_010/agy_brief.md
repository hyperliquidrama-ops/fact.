# Brief: tulis episode.jsx + sfx_cues.json untuk FACT_AI_010

Kamu adalah sub-agent animasi untuk channel FACT. Kerjakan di repo ini
(working dir ~/workspace/fact, sudah trusted). Episode: FACT_AI_010, topik
'Jurnal palsu ChatGPT', pilar AI, hook A. Durasi di-lock 38,0 detik,
1080x1920 @30fps.

## Yang harus dibaca dulu

1. `AGENTS.md` (aturan v5 EffectCraft — baca SEMUA, terutama Hard Guardrails
   + Mandatory Production Workflow).
2. `FACT_ec_kit/README.md` + `FACT_ec_kit/ec_lib.jsx` (helper EC.* yang tersedia).
3. `FACT_CRYPTO_009/episode.jsx` — contoh episode terbaru yang SUDAH benar
   timing-nya (v2 re-time). Tiru pola struktur scene + transisinya, jangan
   tiru isinya.
4. `FACT_AI_008_effectcraft/build_fact008_v3.jsx` — referensi v3 3D Cinema.
5. `FACT_AI_010/script.md`, `FACT_AI_010/review.md`,
   `FACT_AI_010/vo_words_010.json` (timestamp kata Whisper).

## Yang sudah siap

- `FACT_AI_010/assets/vo.wav` (37,64 dtk), `assets/bgm.mp3`
  (the_gentle_reveal.mp3).
- 6 prop sticker baru di `FACT_AI_010/assets/props/`:
  chatgpt-journal-sticker.png, scholar-empty-sticker.png,
  magnifier-journal-sticker.png, fake-citation-stack-sticker.png,
  stamp-not-found-sticker.png, library-book-sticker.png
  (cutouts_verify.png sudah dicek OK).
- Tactile kit di `FACT_AI_010/assets/`: paper-cream.png, paper-dark.png,
  fx-*.png.

## Tugas

1. Tulis `FACT_AI_010/episode.jsx` (EC.*, pakai `EP_DIR + "/assets/..."`,
   jangan hardcode path absolut).
2. Tulis `FACT_AI_010/sfx_cues.json` (cue SFX per transisi/stamp, sinkron ke
   timestamp di bawah — JANGAN pakai timestamp episode lain).
3. Jalankan `python3 FACT_ec_kit/tools/make_audio.py --vo
   FACT_AI_010/assets/vo.wav --bgm FACT_AI_010/assets/bgm.mp3 --cues
   FACT_AI_010/sfx_cues.json --duration 38.0 --out
   FACT_AI_010/assets/master-audio.wav` dan pastikan durasi master 38,0 dtk.
4. Jalankan QA: `python3 FACT_ec_kit/tools/render_episode.py --script
   FACT_AI_010/episode.jsx --project FACT_AI_010/episode.ecproj --out-dir
   FACT_AI_010/output --qa --duration 38.0` lalu `python3
   FACT_ec_kit/tools/verify_episode.py --ep FACT_AI_010 --stage pre-render`.
   Perbaiki sampai verify exit 0. Baca `FACT_AI_010/output/qa_sheet.jpg`
   dan perbaiki cacat visual (teks tabrakan/terpotong, frame 0 kosong, cover
   jelek).
5. JANGAN jalankan full render (--render). JANGAN commit. JANGAN ubah file di
   luar FACT_AI_010 kecuali membaca referensi.

## Aturan timing (PALING PENTING — dua episode sebelumnya rusak gara-gara ini)

- Semua potongan scene + snap teks HARUS di awal kata Whisper, BUKAN di
  interval bulat dan BUKAN dari perkiraan tempo. Pakai anchor ini (dari
  vo_words_010.json):
  - S1 hook: 0,00 'ChatGPT' -> 'Pas' 3,46
  - S2: 'Pas' 3,46 -> 'Soalnya' 6,18
  - S3: 'Soalnya' 6,18 -> 'Judul' 11,48
  - S4: 'Judul' 11,48 -> 'Open' 16,06
  - S5: 'Open' 16,06 -> 'Penelitian' 21,48
  - S6: 'Penelitian' 21,48 -> 'Lebih' 26,20
  - S7: 'Lebih' 26,20 -> 'Jadi' 32,34
  - S8: 'Jadi' 32,34 -> 'Kalau' 35,70 -> akhir 37,30 (comp 38,0 dtk)
- Durasi comp tiap scene SUDAH termasuk ekor transisi keluar.
- Teks layar ditempel ke timestamp kata yang diucapin, bukan ke awal scene.

## Peta scene yang disarankan (boleh disesuaikan, tapi potongan harus tetap di anchor di atas)

- S1 (0,00-3,46): phone chatgpt-journal + headline besar 'JURNALNYA NGGAK
  ADA?' — frame 0 (t=0,05) HARUS sudah ada headline + prop.
- S2 (3,46-6,18): laptop scholar-empty, 'No results found'.
- S3 (6,18-11,48): library-book, 'BUKAN BUKA PERPUSTAKAAN'.
- S4 (11,48-16,06): fake-citation-stack + pulpen merah, 'KARANGAN'.
- S5 (16,06-21,48): stamp-not-found, 'SUMBER YANG NGGAK ADA'.
- S6 (21,48-26,20): angka besar '636' + '2023'.
- S7 (26,20-32,34): magnifier-journal + perbandingan '55% GPT-3.5' vs '18%
  GPT-4'.
- S8 (32,34-38,0): 'CEK DULU DI GOOGLE SCHOLAR' + scholar-empty + stamp.

## Guardrail lain

- 8-12 scene, 1,5-3,5 dtk/scene, jangan ada hold >4,5 dtk.
- JANGAN pakai ec.blur.cameralens (pakai gaussian). Set ParagraphJustification
  eksplisit di tiap EC.addTxt. Ingat: y di EC.addTxt itu BASELINE (glyph
  menjulur ke atas ~0,75x fontSize) — jaga jarak baseline >= ~1,9x cap height
  font yang lebih kecil supaya teks nggak tabrakan.
- Tanpa subtitle box bawah, tanpa footer/progress bar. Header plate minimal
  ('FACT .' + tag AI) saja.
- Variasikan transisi tiap potongan (page curl, film burn, paper tear, radial
  blur, whip — jangan satu transisi yang sama di semua cut).
- Angka di teks layar: '2023', '636', '55%', '18%' — jangan invent angka lain.

## Selesai

Kalau QA + verify pre-render sudah PASS, berhenti dan laporkan ringkas: file
yang ditulis/diubah, jumlah scene, hasil verify, dan apa pun yang masih
meragukan. Jangan render, jangan commit.
