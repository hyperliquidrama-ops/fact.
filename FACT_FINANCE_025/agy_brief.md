# Brief agy — FACT_FINANCE_025: Prabowo: Rp386 Triliun Bocor, Beneran Hilang?

Finance / 025 · v7 HyperFrames · durasi video 27,49 dtk (VO trim 25,69 dtk; TIDAK perlu --allow-long — di bawah cap 28 dtk).

## Naskah VO (54 kata, 4 blok — sudah direkam, assets/vo.wav)
- B1 (0,00–8,12): "Prabowo bilang Rp386 triliun bocor dari pengadaan. Itu duit yang beneran hilang, atau cuma hitungan?"
- B2 (8,50–15,10): "Itu hitungan 'kalau': kalau 30 persen anggaran pengadaan bocor, nilainya Rp386 triliun."
- B3 (15,52–21,34): "Contohnya: satu jenis obat bisa punya 15 harga berbeda, karena tiap rumah sakit beli sendiri-sendiri."
- B4 (22,10–27,48): "Jadi angkanya ilustrasi, contohnya konkret. Menurut lu, apanya yang harus dibenerin dulu?"

Onset kata kunci (Whisper tiny, WAKTU MENTAH — ukur ulang dengan Whisper small dan kunci semua cut/reveal ke `assets/audio/audio_map.json`, bukan interval bulat):
- "Rp386 triliun" (B1) ~0,90–3,34 · "hitungan?" 7,52–8,12 · "30 persen" ~10,30–11,02 · "Rp386 triliun" (B2) 13,08–15,10 · "lima belas harga" 17,72–18,36 · "sendiri." 20,86–21,34 · "ilustrasi" 23,14–23,54 · "dulu." 27,30–27,48.
- Audio sudah di-trim: `prepare_audio.py` menghasilkan `assets/audio/vo_trimmed.wav` (25,69 dtk), `bgm.mp3` (dari repo-root `BG Music.mp3`, sudah dinormalisasi), `audio_map.json` (recommendedVideoDuration 27,49 dtk). Kata terakhir berakhir ~25,5 dtk (trim); visual hold sampai 27,49 dtk (≥2,2 dtk ✓).

## Fakta + batas klaim (WAJIB dipatuhi di teks layar, cover, judul, caption)
- Pidato PTBI 2026, Gedung BI Jakarta, Jumat 27 Nov 2026. Sumber: cwibc.co.id via Liputan6.
- Rp386,1 T adalah HITUNGAN ILUSTRATIF presiden ("Kalau 30 persen bocor dari US$ 70 miliar, itu US$ 21 miliar bocor"), BUKAN hasil audit atau kerugian terukur. Status "hitungan 'kalau'" harus hidup di hook DAN kesimpulan. Jangan pernah menulis "Rp386 triliun hilang" sebagai fakta.
- Dasar hitungan US$70 miliar (≈ Rp1.287 T, kurs 18.390) TIDAK masuk VO — tampil di visual berlabel ("Anggaran pengadaan ±US$70 miliar").
- Angka Rp480 T yang beredar di sosmed berasal dari pidato NasDem 11 Nov (LKPP) — JANGAN dicampur.
- Contoh 15 harga adalah contoh yang Prabowo berikan (RS daerah beli sendiri-sendiri) — bukan bukti audit atas kebocoran. Kata "Bukti konkretnya" DILARANG; pakai "Contohnya:".
- VO memuat 3 angka (386 triliun, 30 persen, 15 harga) — jangan tambah angka lain di layar selain label dasar US$70 miliar.
- "Mark-up adalah korupsi" adalah pernyataan Prabowo, bukan vonis hukum — tidak masuk VO.

## Aset
- `assets/vo.wav` (mentah 27,59 dtk), `assets/audio/` (vo_trimmed.wav, bgm.mp3, audio_map.json).
- `assets/images/gov-building.jpg` (2528×1696, landscape — crop tengah untuk 9:16 full-bleed hook, gedung di tengah frame).
- `assets/images/pharmacy-shelf.jpg` (2752×1536, landscape — strip bukti 16:9 di beat 3).
- Kedua foto editorial 35mm, tanpa teks terbaca/logo. Angka + perbandingan dibangun 100% HTML/SVG, bukan gambar AI.

## Struktur visual (4 scene, compositions/*.html + index.html, data-duration 27,49)
1. **scene1_hook**: gov-building.jpg full-bleed + headline "Rp386 TRILIUN BOCOR?" + sub kecil "KATA PRABOWO · PTBI, 27 NOV 2026". Frame 0 (t=0,05 dtk) langsung hidup, terbaca 1 dtk saat HP dibisukan.
2. **scene2_kalau**: hitungan "kalau" — "30%" × "Anggaran pengadaan ±US$70 miliar" → "Rp386 TRILIUN", label kecil "HITUNGAN 'KALAU', BUKAN HASIL AUDIT".
3. **scene3_harga**: pharmacy-shelf.jpg strip + "1 OBAT, 15 HARGA" + strip label harga (HTML/SVG) + "TIAP RS BELI SENDIRI-SENDIRI".
4. **scene4_tutup**: penutup "ANGKANYA ILUSTRASI, CONTOHNYA KONKRET" + "APANYA YANG HARUS DIBENERIN DULU?" — hold ≥2,2 dtk sampai 27,49 dtk.

## Aturan v7 (jangan dilanggar)
- Palet Cream Archival (#F4EFE4, ink #121319, aksen #C4380B) ↔ Obsidian Darkroom (#0A0B0F, ivory #F4EFE4, aksen #FF6B35, teal #149E92). Font: Inter (display/angka), EB Garamond italic (aksen editorial), Space Mono (label/struk).
- Teks ≥30px; konten utama di zona aman HP y 184–1310px, x 88–968px.
- DILARANG: splitcard kotak hitam border merah/oranye; prop 3D AI generik melayang; >2 blok teks mengulang kata sama di satu layar; ending bot "TIM A vs TIM B / TULIS DI KOMENTAR"; efek ccburnfilm; glow neon berlebihan; idle floating/breathing pada teks/UI yang sudah mendarat.
- Minimal 3 scene sub-composition; ≥1 aksi visual per jawaban (bar/perbandingan yang berubah, bukan teks statis).

## Yang dikerjakan
1. Tulis 4 scene di `compositions/` + `index.html` (data-duration 27,49), kunci cut/reveal ke timestamp `audio_map.json` (ukur ulang kata dengan Whisper small; simpan `words_trimmed.json`).
2. Tulis `sfx_cues.json` (cue +0,03 dtk setelah aksen visual: thud/stamp/whoosh/paper_land/brush/click).
3. Jalankan `python3 FACT_hf_kit/tools/prepare_audio.py --vo FACT_FINANCE_025/assets/vo.wav --bgm "BG Music.mp3" --sfx-spec FACT_FINANCE_025/sfx_cues.json --out FACT_FINANCE_025/assets/audio` untuk `sfx_layer.wav` (27,49 dtk).
4. QA sendiri: `npx hyperframes check --json` (0 error) + `npx hyperframes snapshot --review` (cek review-beats.jpg, review-phone.jpg) + `python3 FACT_hf_kit/tools/verify_hf_episode.py --ep FACT_FINANCE_025 --stage pre-render` (harus exit 0). Perbaiki sampai lolos.
5. PENTING — env var wajib di semua perintah hyperframes: `HYPERFRAMES_CACHE_DIR=/root/.cache/hyperframes` (default ~/.cache ditolak karena group-writable) dan render nanti pakai `TMPDIR=~/workspace/tmp/hf-tmp` (/tmp cuma 512 MB, render menolak). JANGAN render dulu — render dikerjakan Muse setelah QA lolos.
6. Jangan ubah script.md / vo-studio.md / review.md / image-prompts.md. Jangan sentuh episode lain.

## Cover
Headline cover: "Rp386 TRILIUN: HITUNGAN 'KALAU', BUKAN AUDIT" (frame hero terkuat, diekstrak nanti via make_thumbnail.py — bukan tugas agy).
