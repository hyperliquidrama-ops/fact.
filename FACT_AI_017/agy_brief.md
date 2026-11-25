# agy brief — FACT_AI_017 (Gmail bisa dibaca manusia)

## Episode
- Slug: `FACT_AI_017`, pilar AI, slot 15:00 WIB Rabu 2026-11-25
- **Duration lock: 32.0s** (VO 31.12s, kata terakhir berakhir 30.76s). JANGAN ubah durasi.
- Script: `FACT_AI_017/script.md` (final, sudah direview — baca `review.md` untuk batas klaim)
- VO: `FACT_AI_017/assets/vo.wav` (24 kHz mono, 31.12s)
- BGM: `FACT_AI_017/assets/bgm.mp3` (the_gentle_reveal, reuse yang sudah disetujui)
- Props (6 tipe BARU, sudah di-cutout + tactile kit, di `assets/props/`): gmail-envelope, smartphone-inbox, ai-eye, toggle-switch, reviewer-glasses, shield-lock — semua `*-sticker.png` tersedia. JANGAN pakai prop episode lain.

## Whisper base anchors (detik, kata -> onset)
Gmail 0.00 · lo 0.46 · bisa 0.62 · dibaca 0.80 · manusia 1.12 · tapi 1.92 · cuma 2.40 · kalau 2.88 · lu 3.08 · nyalain 3.24 · satu 3.52 · setelan 3.78 · ini 4.14 · Sejak 5.22 · Oktober 5.62 · lalu 5.90 · Google 6.28 · ngubah 6.62 · janji lamanya 6.86–7.14 · Kalau 8.00 · lo 8.22 · sambungin 8.38 · Gmail 8.74 · ke 8.96 · Gemini 9.10 · ringkasan 9.84 · email 10.20 · lo 10.42 · boleh 10.60 · dipakai 10.76 · buat 11.06 · melatih 11.40 · AI 11.72 · Katanya 12.80 · yang 13.30 · dilatih 13.44 · itu 13.66 · ringkasan 13.84 · bukan 14.52 · isi 14.66 · email utuhnya 14.92 · tapi 15.98 · buat 16.38 · email 16.78 · pendek 17.06 · ringkasannya 17.44 · ya 18.10 · isinya 18.24 · Dan 19.26 · dalam 19.50 · keadaan tertentu 19.92–20.18 · bisa 20.66 · dicek 20.96 · manusia 21.26 · juga 21.64 · Mau aman 22.60 · putusin 23.74 · sambungan 24.10 · Gmail 24.42 · di 24.66 · Connected 24.82 · Apps 25.24 · atau 25.44 · matiin 25.86 · Keep 26.26 · Activity 26.50 · tapi 27.46 · Gemini 27.68 · jadi 28.10 · nggak bisa 28.24–28.40 · baca 28.56 · email 28.74 · lo 28.92 · lagi 29.06 · Lu 30.00 · pilih 30.16 · yang 30.56 · mana 30.62

## Struktur naskah (4 blok)
1. Hook (0–~4.4s): "Gmail lu bisa dibaca manusia. Tapi cuma kalau lu nyalain satu setelan ini."
2. Perubahan (5.2–~12.0s): sejak Oktober lalu Google ngubah janji lamanya; kalau sambungin Gmail ke Gemini, ringkasan email boleh dipakai buat melatih AI.
3. Nuansa (12.8–~21.9s): yang dilatih itu ringkasan, bukan isi utuhnya — tapi buat email pendek, ringkasannya ya isinya; dalam keadaan tertentu bisa dicek manusia juga.
4. Penutup (22.6–30.8s): mau aman? Putusin sambungan Gmail di Connected Apps, atau matiin Keep Activity. Tapi Gemini jadi nggak bisa baca email lu lagi. Lu pilih yang mana?

## Teks layar (angka/istilah persis)
- "GMAIL + GEMINI / CONNECTED APPS"
- "DILATIH: RINGKASAN EMAIL"
- "EMAIL PENDEK = RINGKASAN = ISINYA"
- "HUMAN REVIEW: DALAM KEADAAN TERBATAS"
- Judul YouTube: "Gmail Lu Bisa Dibaca Manusia?"

## Hard rules
- **HANYA berlaku kalau pengguna sendiri mengaktifkan Connected Apps** (sambungin Gmail ke Gemini) di **akun pribadi**. Bukan semua pemakaian Gmail. Jangan klaim seluruh inbox dikirim ke reviewer — yang direview adalah subset data yang diproses Gemini (interaksi, ringkasan, kutipan, inferensi); untuk email pendek, ringkasannya bisa sama dengan isi emailnya.
- "Reviewer" termasuk trained service providers (bukan cuma karyawan Google) — sebut "manusia" secara umum, jangan klaim semuanya karyawan Google.
- Scene cuts + prop drops + word snaps HARUS terkunci ke timestamp Whisper di atas, bukan interval bulat. Perhatikan transisi ke scene penutup: headline + prop harus SUDAH mendarat sebelum onset "Mau aman" (22.60s) — jangan ada transisi yang menutup layar saat kata pertama scene penutup diucapkan (pelajaran AI 016).
- 8–12 scene untuk 32 detik, tiap scene 1.5–3.5 detik, jangan hold >4.5 detik. Frame 0 (t=0.05s) sudah menampilkan headline tebal + prop.
- EC.addTxt `y` adalah BASELINE — beri jarak baseline antar baris ≥ ~1.9× tinggi huruf font yang lebih kecil. Jangan ada teks tumpang tindih.
- JANGAN pakai `ec.blur.cameralens`. Gunakan `ec.blur.gaussian` untuk foreground blur.
- Cover: frame hero paling tajam, komposisi center-safe (headline + prop utama di pita tengah vertikal ~60%) karena grid IG/TikTok memotong 9:16 jadi 3:4.
- Minimal header plate (`FACT ·` + tag) saja. Tanpa subtitle box bawah, tanpa footer/progress bar.
- Transisi bervariasi per potongan (jangan pakai satu transisi yang sama di semua cut).

## Deliverables (di dalam folder episode SAJA)
1. `episode.jsx` (≥7 addComp, 0 cameralens)
2. `sfx_cues.json` (episode-specific, sinkron ke transisi scene)
3. `assets/master-audio.wav` via `make_audio.py` (VO loudnorm I=-16 + BGM sidechain + foley) — durasi HARUS tepat 32.000000s
4. `output/qa_sheet.jpg` + `output/thumbnail.png` + `output/thumbnail-preview.png` via `render_episode.py --qa --duration 32.0 --slug FACT_AI_017`
5. `output/publish_kit.md` (X, IG, TikTok, YouTube — judul pakai yang di atas)
6. `verify_episode.py --ep FACT_AI_017 --stage pre-render` HARUS exit 0 (jalankan dari repo root `~/workspace/fact`)

## DILARANG
- NO full render (`--render`). NO commit. NO push.
- Jangan sentuh file di luar folder `FACT_AI_017/`.
