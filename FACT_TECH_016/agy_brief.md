# BRIEF agy — FACT_TECH_016 "Cek Bansos Lewat WA Kok Sibuk Terus?" (v7 HyperFrames)

Kamu adalah sub-agent build untuk episode FACT v7. Kerjakan HANYA di folder `FACT_TECH_016/` (baca `FACT_hf_kit/` bila perlu). Jangan sentuh episode lain, jangan commit/push, jangan ubah `script.md` / `vo-studio.md` / `image-prompts.md` / `review.md`. Kualitas di atas kecepatan.

## Durasi (SUDAH DIPUTUSKAN USER)
Video **30,47 detik** — VO trim 28,67 dtk + tail hold ~1,8 dtk. User menyetujui `--allow-long` (28 Nov ~10:07). Set `data-duration="30.47"` di root `index.html` dan `"duration": 30.47` di `sfx_cues.json`. Scaffold saat ini masih 31.0 — perbaiki.

## File yang sudah ada
- `assets/vo.wav` — VO mentah user (30,94 dtk)
- `assets/audio/vo_trimmed.wav` — VO hasil trim jeda (28,67 dtk, -16 LUFS) — INI yang dipakai video
- `assets/audio/bgm.mp3` — BGM sudah dinormalisasi
- `assets/audio/audio_map.json` — segmen hasil trim (timeline BARU, pakai kolom newStart/newEnd):
  - seg0: 0.00–1.17 | seg1: 1.15–6.84 | seg2: 6.82–11.35 | seg3: 11.33–16.31 | seg4: 16.29–22.90 | seg5: 22.88–26.73 | seg6: 26.71–28.67
- `assets/wa-chat.jpg` — foto hook (tangan pegang HP, layar chat kosong, gelap hangat)
- `assets/queue-crowd.jpg` — foto antrean (antrean panjang di depan kantor layanan, spanduk blur)
- `compositions/scene1_hook.html` — starter scaffold (BOLEH ditulis ulang total)
- `index.html`, `hyperframes.json`, `package.json`, `sfx_cues.json` (starter, 1 cue) — sudah ada

## Naskah (4 blok, 68 kata — JANGAN ubah kata-katanya)
1. "Cek bansos lewat WhatsApp katanya gampang — kirim 'Halo', masukin NIK, beres. Tapi kok banyak yang bilang sibuk terus?"
2. "Yang jawab sekarang AI Lapor Minsos, diluncurin Kemensos 26 November, nomor resminya 0887-7171-171."
3. "Pas masa penyaluran, kanal ini nerima lebih dari 100 ribu pertanyaan sehari — dibanding sekitar 10 ribu di hari biasa."
4. "Jadi kalau sibuk, antreannya yang membludak. Coba lagi di luar jam sibuk — NIK cuma ke nomor resmi itu."

## LANGKAH WAJIB 1 — Ukur onset kata dengan Whisper (JANGAN pakai interval bulat)
Jalankan faster-whisper pada `assets/audio/vo_trimmed.wav` (venv `~/workspace/whisper-venv`, `source ~/workspace/whisper-venv/bin/activate`, `HF_HUB_ENDPOINT=https://hf-mirror.com`, model tiny atau small, word_timestamps=True). Catat onset tiap blok dan kata kunci ("sibuk terus", "0887-7171-171", "100 ribu", "10 ribu", "antreannya yang membludak", "NIK cuma ke nomor resmi itu"). Kunci SEMUA cut dan reveal ke onset kata itu, bukan ke segmen audio_map saja. Simpan hasil word timestamps ke `FACT_TECH_016/words_trimmed.json` (opsional tapi disarankan).

## LANGKAH 2 — 4 scene di `compositions/` + `index.html`
Perkiraan batas blok (konfirmasi dengan Whisper): blok 1 ≈ 0–6,8 dtk; blok 2 ≈ 6,8–11,3 dtk; blok 3 ≈ 11,3–22,9 dtk; blok 4 ≈ 22,9–28,7 dtk + hold sampai 30,47 dtk.
- **scene1_hook** (blok 1): `wa-chat.jpg` full-bleed 9:16, push-out lembut 30fps. Headline besar: "CEK BANSOS LEWAT WA KOK SIBUK TERUS?" Frame 0 (t=0,05 dtk) HARUS langsung hidup — foto + headline sudah terlihat, tanpa fade-in dari hitam.
- **scene2_nomor** (blok 2): latar Obsidian Darkroom. "AI LAPOR MINSOS" + nomor "0887-7171-171" besar (Space Mono) + label "DILUNCURIN KEMENSOS · 26 NOVEMBER 2026". Nomor muncul tepat saat diucapkan.
- **scene3_angka** (blok 3): bar perbandingan proporsional nyata — bar "100 RIBU" (masa penyaluran) vs bar "10 RIBU" (hari biasa), bar kedua muncul saat kata "dibanding" diucapkan. Label jelas mana yang mana. Scene terpanjang — jaga tetap hidup dengan perubahan state di tengah (bar pertama mendarat dengan aksen tactile, bar kedua menyusul).
- **scene4_antrean** (blok 4): `queue-crowd.jpg` framed strip + kalimat "COBA LAGI DI LUAR JAM SIBUK" + pengingat "NIK CUMA KE NOMOR RESMI". Ending: tahan (data-hold) minimal 2,2 dtk setelah kata terakhir, sampai 30,47 dtk.

Aturan v7 (baca `AGENTS.md` bila ragu — ini ringkasnya):
- Zona aman: y = 184–1310 px, x = 88–968 px. Teks baca ≥ 30 px.
- Palet: Cream `#F4EFE4` (ink `#121319`, aksen `#C4380B`) ↔ Obsidian `#0A0B0F` (ivory `#F4EFE4`, aksen `#FF6B35`, teal `#149E92`). Font: Inter (display/angka), EB Garamond italic (aksen editorial), Space Mono (label/nomor).
- Mulus 30fps + aksen Tactile 12fps (`steps(4..6)`) untuk stempel/mendarat/stabilo. `gsap.set` di luar timeline.
- DILARANG: splitcard kotak hitam border merah/oranye; prop 3D AI generik melayang; >2 blok teks mengulang kata sama di satu layar; ending bot "TIM A vs TIM B / TULIS DI KOMENTAR"; efek `ccburnfilm`; glow neon berlebihan; idle floating/breathing pada teks/UI yang sudah mendarat.
- Cover headline (untuk thumbnail nanti): "CEK BANSOS LEWAT WA KOK SIBUK TERUS?"

## LANGKAH 3 — `sfx_cues.json` + audio mix
Tulis `sfx_cues.json` episode ini: `"duration": 30.47`, cues sinkron +0,03 dtk SETELAH aksen visual (contoh: `stamp` saat nomor mendarat, `paper_land` saat bar pertama mendarat, `whoosh` saat ganti scene, `click` saat layar HP berubah). Lalu jalankan:
`python3 FACT_hf_kit/tools/prepare_audio.py --vo FACT_TECH_016/assets/vo.wav --bgm "BG Music.mp3" --sfx-spec FACT_TECH_016/sfx_cues.json --out FACT_TECH_016/assets/audio`
Pastikan `assets/audio/sfx_layer.wav` terbentuk (check sebelumnya gagal karena file ini belum ada).

## LANGKAH 4 — QA pass (WAJIB sebelum serah terima, JANGAN render)
Di dalam `FACT_TECH_016/`:
1. `npx hyperframes check --json` — harus 0 lint/layout/contrast error.
2. `npx hyperframes snapshot --review` — periksa `review-beats.jpg`, `review-phone.jpg`, `review-seam-*.jpg`: Frame 0 hidup, tidak ada clipping/overlap, kontras tajam, terbaca di lebar HP 360 px.
3. `python3 FACT_hf_kit/tools/verify_hf_episode.py --ep FACT_TECH_016 --stage pre-render` — HARUS exit 0.
Perbaiki semua P0/P1 sampai lolos. JANGAN jalankan render — render dilakukan Muse setelah QA gate independen.

## Serah terima (tulis di balasanmu)
- Durasi video final + onset tiap blok (dari Whisper).
- Hasil check / snapshot / verify pre-render (lolos atau apa yang masih gagal).
- Daftar file yang kamu tulis/ubah.
- Hal yang masih ragu atau butuh keputusan Muse.
