# Lembar VO untuk Google AI Studio

Salin lembar ini ke folder episode sebagai `vo-studio.md`. Pilih Gemini 3.8 Flash TTS dan satu speaker untuk narasi FACT. Gunakan suara FACT yang sudah dipakai jika namanya diketahui. Untuk episode tanpa pilihan sebelumnya, gunakan Achird dengan pembawaan ramah dan pitch sedang sebagai titik awal, Temperature 0.8. Tulis nama atau ID suara yang dipakai di lembar episode agar bisa dipilih lagi.

Susun tabel dari naskah yang sudah menjalani [review sebelum VO](../AGENTS.md#review-naskah-sebelum-vo-semua-pilar-termasuk-berita). Setelah teks dipadatkan, lakukan pemeriksaan berikut pada versi yang akan dikirim, termasuk draf di chat.

1. Ambil klaim utama dari kolom **Text** dan salin persis ke catatan review episode, berdampingan dengan kalimat sumbernya. Sertakan kalimat sebelumnya bila diperlukan untuk mengenali subjek. Dari sisi VO saja, sebut siapa atau apa yang dimaksud dan apa yang bisa disimpulkan pendengar. Untuk angka, cocokkan juga cakupan (per orang atau total kelompok), satuan, serta arti penandanya, seperti *hingga*, *sekitar*, *target*, atau *contoh*. Misalnya, hasil uji “hingga 12 jam pada mode hemat” kehilangan dua informasi jika VO menyebut “baterainya tahan 12 jam”.
2. Baca kalimat yang menjawab hook dan kesimpulan akhir. Periksa dukungan sumber untuk setiap hubungan sebab-akibat di situ, termasuk jika VO menyingkirkan penyebab lain. Jika bukti hanya menjelaskan satu faktor, ceritakan faktor yang didukung itu. Pertahankan jawaban yang sudah jelas dan contoh yang enak didengar.
3. Jika ada perbedaan makna, Muse langsung membetulkan frasa terkait di `script.md` dan kolom **Text**, lalu membandingkan ulang kalimat hasil edit dengan sumber sebelum mengirim. Setelah pemangkasan durasi, ulangi pemeriksaan pada baris yang berubah. Catatan perbandingan tetap di luar VO.

**Suara episode** — Achird, Temperature 0.8

| Text | Style |
| --- | --- |
| Prabowo bilang Rp386 triliun bocor dari pengadaan. Itu duit yang beneran hilang, atau cuma hitungan? | Tegas, penasaran, nada naik di "cuma hitungan?" |
| Itu hitungan 'kalau': kalau 30 persen anggaran pengadaan bocor, nilainya Rp386 triliun. | Jelasin santai, tekan "kalau" dan "30 persen" |
| Contohnya: satu jenis obat bisa punya 15 harga berbeda, karena tiap rumah sakit beli sendiri-sendiri. | Runtut, tekan "15 harga berbeda" |
| Jadi angkanya ilustrasi, contohnya konkret. Menurut lu, apanya yang harus dibenerin dulu? | Tenang lalu mantap, ajakan natural di akhir |

Satu baris mewakili satu blok di Studio. Tambah baris saat pembawaan berubah. Kalimat yang dibaca dengan cara sama boleh digabung. Salin seluruh isi `script.md` berurutan ke kolom Text, termasuk kata pembatas seperti “bisa jadi”. Taruh arahan baca di Style. Setelah audio dibuat, simpan sebagai `assets/vo.wav` untuk sinkronisasi visual.
