# Narasi Indonesia

Naskah utama: NASKAH_VO.txt. Bahasa Indonesia natural, satu narator, santai dan jelas, tanpa gaya iklan atau pembaca berita. Jangan membacakan judul file, label adegan, atau instruksi.

Target keseluruhan 34 detik. Untuk sinkronisasi yang bisa dipasang langsung, hasilkan tiap bagian sesuai voice-plan.json menjadi 01.wav hingga 15.wav. Gunakan suara yang sama untuk seluruh bagian. Durasi maksimal setiap bagian mengikuti end dikurangi start; jangan menambah pembuka atau penutup. Bagian pendek “penulis” dan “tanggal” memang sengaja diberi jeda agar checklist bisa dibaca.

Belum ada audio narasi. Soundtrack yang disertakan hanya ambience dan aksen UI orisinal. Jalur Google AI Studio saat produksi meminta API key berbayar, sehingga audio tidak dihasilkan lewat akses tersebut.

Pasang lewat VO_DIR dan npm run mux setelah semua audio tersedia. Lihat README.md. Mode ini menempatkan tiap klip pada waktu yang telah ditentukan dan memeriksa durasinya tanpa mempercepat atau memotong suara.
