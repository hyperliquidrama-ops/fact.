# FACT · AI 001 — Editorial collage revision

**Jawaban AI rapi. Pasti benar?** — 34 detik, 1080 × 1920, 30 fps.

Versi ini mengganti komposisi panel UI dengan kolase editorial: jawaban yang dirakit dari beberapa lapisan, persamaan tipografis, sitasi yang ditarik keluar, pemeriksaan dokumen asli, potongan kertas yang tidak cocok, simbol jeda, dan kaca pembesar.

Warna ungu–oranye, Plus Jakarta Sans, logo FACT, dan tempo gerak tetap menjadi identitas. Kertas gading dan huruf serif memberi kontras editorial. Semua bentuk, tekstur, kertas, cap, klip, dan kaca pembesar dibuat lewat kode SVG/CSS. Tekstur vektor dan latar pencahayaan di-cache menjadi PNG sekali melalui `npm run assets` agar tidak digambar ulang di setiap tile dan frame. Tidak menggunakan image generation atau cuplikan referensi.

## Status

`output/FACT_AI_episode01_visual.mp4` berisi revisi lengkap, subtitle tertanam, ambience orisinal, bunyi kertas, dan aksen gerak. **Belum berisi voice-over.** Akses Google AI TTS belum tersedia dalam sesi ini. Tidak ada API berbayar yang dipakai. Naskah dan slot waktu VO dari episode sebelumnya disertakan.

## Jalankan di Muse / Linux CPU

Butuh Node.js 22+, Python 3.10+, NumPy, FFmpeg, dan FFprobe. Chromium disediakan dependensi npm; GPU tidak diperlukan.

```bash
npm ci
python3 -m pip install -r requirements.txt
npm run assets
npm run sound
npm run preview
```

Buka `http://127.0.0.1:8123`. Preview mempunyai putar, suara, dan scrub. Setelah pemasangan dependensi, render dapat berjalan tanpa internet.

```bash
npm run inspect
npm run render
```

`inspect` mengambil checkpoint dan membandingkan gambar setelah seek tidak berurutan. Perbedaan pembulatan kompositor maksimum 1/255 pada paling banyak 0,05% piksel diizinkan; perbedaan di atas batas tersebut menggagalkan render. Detail aktual terdapat di `docs/benchmark.json`.

`render` menangkap 1.020 frame kemudian mengodekan MP4 H.264/AAC. Untuk pratinjau resolusi lebih kecil, jalankan `WIDTH=540 npm run render`. Video akhir berisi frame yang sama dengan waktu komposisinya; setiap properti gerak dihitung dari waktu, tanpa simulasi acak per frame.

## Pasang narasi tanpa render ulang gambar

Untuk klip narasi per bagian, sediakan `01.wav` sampai `15.wav` sesuai `voice-plan.json`. Semua bagian harus muat pada slot masing-masing.

```bash
VO_DIR=/absolute/path/to/google-voice-clips npm run mux
```

Alternatif satu file yang sudah diselaraskan dengan urutan video, maksimum 33,9 detik:

```bash
VO_PATH=/absolute/path/to/google-narration.wav npm run mux
```

Mode satu file hanya mencampur audio; ucapan dan adegan perlu diselaraskan terlebih dahulu. Tidak ada pemotongan atau percepatan narasi secara diam-diam. Hasil baru adalah `output/FACT_AI_episode01_narrated.mp4`. Gambar disalin tanpa dikodekan ulang. Lihat `docs/VO_DIRECTION.md` dan `docs/NASKAH_VO.txt`.

## Isi source

- `index.html`, `style.css`, `motion.mjs`: adegan dan animasi lengkap.
- `episode.json`: durasi, output, caption, checkpoint.
- `voice-plan.json` dan `captions.srt`: slot narasi dan subtitle.
- `assets`: font berlisensi terbuka, tekstur SVG, dan audio orisinal.
- `tools`: server lokal, renderer, pembuat audio, dan pencampur VO.
- `docs/ART_DIRECTION.md`: aturan visual untuk episode berikutnya.
- `docs/REFERENCE_BREAKDOWN.md`: penerapan pelajaran dari acuan pengguna.
- `docs/PUBLIKASI.md`: caption X/Threads dan sumber fakta.
- `docs/RENDER_REPORT.md`: validasi dan batas hasil.
- `output/FACT_AI_episode01_visual.mp4`: hasil render agar pemasangan VO tidak memerlukan render ulang.

Source ini merupakan episode yang dapat diedit. Episode lain memerlukan susunan objek dan timing sesuai naskah baru; mempertahankan identitas visual tidak berarti mengulang seluruh susunan adegan.
