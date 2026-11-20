# Catatan review naskah — FACT_TECH_006 (Day 5, Tech B)

Aturan: AGENTS.md "Review naskah sebelum VO". Catatan ini di luar teks VO (`script.md`).

## Pertanyaan penonton
Wi-Fi lemot di kamar tapi ngebut di ruang tamu — kok bisa? (Hook B: manfaat langsung — tes sebelum beli router baru.)

## Jawaban satu kalimat
Sinyal Wi-Fi melemah karena kehalang tembok dan benda padat, bukan karena internetnya lemot — jadi pindahin router ke tempat terbuka.

## Bukti
- Halaman support Google (Google Home, answer 9276282): https://support.google.com/googlehome/answer/9276282 — material padat (beton, bata, metal) melemahkan/memblokir sinyal Wi-Fi; kayu dan kaca pengaruhnya kecil; geser router/perangkat sedikit bisa berdampak besar.
- Demonstrasi tes dua titik (observasi langsung, bisa diulang penonton di rumah): dua titik jarak sama dari router, satu di balik tembok, satu tanpa penghalang, bandingkan bar sinyal.
- Tidak ada angka/statistik di episode ini — tidak ada yang dihitung, tidak ada periode.

## Batas kesimpulan
- Bar sinyal itu ukuran kasar, bukan dBm — tes dua titik cuma nunjukin "lebih lemah di titik itu", bukan berapa persen penurunannya. Jangan tampilkan angka persen di visual.
- Tidak bisa simpulkan besar penurunan per rumah: tergantung ketebalan/material tembok, band 2.4 vs 5 GHz, dan interferensi sekitar.
- Pindah router tidak beresin kalau masalahnya memang dari ISP/paket — klaim di naskah dibuat bersyarat ("kalau ... lebih lemah, berarti ...").
- Tidak semua tembok sama efeknya (beton vs bata vs gypsum beda).

## Perbaikan dari draft v1 (2026-11-19)
- "Kalau yang di balik tembok lebih lemah, masalahnya bukan internet lu." → "Kalau yang di balik tembok lebih lemah, berarti temboknya yang melemahkan sinyal di titik itu." Alasan: tes bar saja belum menjawab apakah jalur internet juga bermasalah (contoh Tech B di AGENTS.md).
- Ending ditambah ajakan tes ulang video setelah pindah router ("terus tes lagi videonya").

## Status motion
Masih motion placeholder template (Incognito, 34 dtk) — inspect di langkah ini hanya memvalidasi pipeline baru (cover + grid preview) dan determinisme template. Motion Day 5 dibangun setelah VO asli masuk, di-timing ke timestamp kata-per-kata Whisper (aturan VO-first; pelajaran 005). Durasi 34.0 di `episode.json` akan di-lock ulang ke durasi VO asli.
