# Lembar VO untuk Google AI Studio

Salin lembar ini ke folder episode sebagai `vo-studio.md`. Pilih Gemini 3.8 Flash TTS dan satu speaker untuk narasi FACT. Gunakan suara FACT yang sudah dipakai jika namanya diketahui. Untuk episode tanpa pilihan sebelumnya, gunakan Achird dengan pembawaan ramah dan pitch sedang sebagai titik awal, Temperature 0.8. Tulis nama atau ID suara yang dipakai di lembar episode agar bisa dipilih lagi.

Sebelum mengisi atau mengirim tabel ini (termasuk draf di chat), jalankan [review naskah sebelum VO](../AGENTS.md#review-naskah-sebelum-vo-semua-pilar-termasuk-berita). Baca kolom Text dari awal sampai akhir seperti penonton. Pastikan jawaban atas hook terdengar di VO dan kata-kata yang menentukan batas klaim tetap ikut terbaca. Jika ada yang meleset, perbaiki naskahnya dulu lalu samakan kolom Text. Simpan pembuktian di catatan naskah.

**Suara episode** — Achird, Temperature 0.8

| Text | Style |
| --- | --- |
| [Salin bagian pembuka dari naskah final.] | [Satu arahan pendek sesuai maksud kalimat.] |
| [Lanjutkan dari kata berikutnya.] | [Misalnya, pelankan saat menyebut angka atau membandingkan dua hal.] |

Satu baris mewakili satu blok di Studio. Tambah baris saat pembawaan berubah. Kalimat yang dibaca dengan cara sama boleh digabung. Salin seluruh isi `script.md` berurutan ke kolom Text, termasuk kata pembatas seperti “bisa jadi”. Taruh arahan baca di Style. Setelah audio dibuat, simpan sebagai `assets/vo.wav` untuk sinkronisasi visual.
