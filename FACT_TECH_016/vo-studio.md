# Lembar VO untuk Google AI Studio

Salin lembar ini ke folder episode sebagai `vo-studio.md`. Pilih Gemini 3.8 Flash TTS dan satu speaker untuk narasi FACT. Gunakan suara FACT yang sudah dipakai jika namanya diketahui. Untuk episode tanpa pilihan sebelumnya, gunakan Achird dengan pembawaan ramah dan pitch sedang sebagai titik awal, Temperature 0.8. Tulis nama atau ID suara yang dipakai di lembar episode agar bisa dipilih lagi.

Susun tabel dari naskah yang sudah menjalani [review sebelum VO](../AGENTS.md#review-naskah-sebelum-vo-semua-pilar-termasuk-berita). Setelah teks dipadatkan, lakukan pemeriksaan berikut pada versi yang akan dikirim, termasuk draf di chat.

1. Ambil klaim utama dari kolom **Text** dan salin persis ke catatan review episode, berdampingan dengan kalimat sumbernya. Sertakan kalimat sebelumnya bila diperlukan untuk mengenali subjek. Dari sisi VO saja, sebut siapa atau apa yang dimaksud dan apa yang bisa disimpulkan pendengar. Untuk angka, cocokkan juga cakupan (per orang atau total kelompok), satuan, serta arti penandanya, seperti *hingga*, *sekitar*, *target*, atau *contoh*. Misalnya, hasil uji “hingga 12 jam pada mode hemat” kehilangan dua informasi jika VO menyebut “baterainya tahan 12 jam”.
2. Baca kalimat yang menjawab hook dan kesimpulan akhir. Periksa dukungan sumber untuk setiap hubungan sebab-akibat di situ, termasuk jika VO menyingkirkan penyebab lain. Jika bukti hanya menjelaskan satu faktor, ceritakan faktor yang didukung itu. Pertahankan jawaban yang sudah jelas dan contoh yang enak didengar.
3. Jika ada perbedaan makna, Muse langsung membetulkan frasa terkait di `script.md` dan kolom **Text**, lalu membandingkan ulang kalimat hasil edit dengan sumber sebelum mengirim. Setelah pemangkasan durasi, ulangi pemeriksaan pada baris yang berubah. Catatan perbandingan tetap di luar VO.

**Suara episode** — Achird, Temperature 0.8

| Text | Style |
| --- | --- |
| Cek bansos lewat WhatsApp katanya gampang — kirim 'Halo', masukin NIK, beres. Tapi kok banyak yang bilang sibuk terus? | Penasaran, tempo cepat, nada naik di "sibuk terus?" |
| Yang jawab sekarang AI Lapor Minsos, diluncurin Kemensos 26 November, nomor resminya 0887-7171-171. | Jelasin santai, tekan "AI Lapor Minsos" dan "26 November"; nomor dibaca per kelompok digit |
| Pas masa penyaluran, kanal ini nerima lebih dari 100 ribu pertanyaan sehari — dibanding sekitar 10 ribu di hari biasa. | Tegas dan runtut, tekan "100 ribu" vs "10 ribu" |
| Jadi kalau sibuk, antreannya yang membludak. Coba lagi di luar jam sibuk — NIK cuma ke nomor resmi itu. | Tenang lalu mantap di "antreannya yang membludak", ajakan tegas di akhir |

Satu baris mewakili satu blok di Studio. Tambah baris saat pembawaan berubah. Kalimat yang dibaca dengan cara sama boleh digabung. Salin seluruh isi `script.md` berurutan ke kolom Text, termasuk kata pembatas seperti “bisa jadi”. Taruh arahan baca di Style. Setelah audio dibuat, simpan sebagai `assets/vo.wav` untuk sinkronisasi visual.
