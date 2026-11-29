# Review naskah — FACT_TECH_014 (Toilet dijaga AI tanpa kamera)

**Pertanyaan penonton (spesifik):** Toilet dijaga AI tapi nggak ada kameranya — terus dia ngawasin apa?

**Jawaban satu kalimat:** Dia tidak melihat — dia mendengar (analisis suara) dan mengukur gerakan (sensor jarak Time-of-Flight di 64 zona), lalu menyalakan sirene dan lampu strobo kalau polanya mengarah ke bahaya.

**Uji hook vs jawaban VO (aturan 7d52adc) — pasangan pertanyaan + kalimat VO + bukti:**
- Pertanyaan hook: "Terus dia ngawasin apa?"
  - Kalimat VO yang menjawab: *"Mahasiswa UI bikin AiMAN-To — dia dengar, bukan lihat. Sensor suara plus sensor jarak."*
  - Bukti: UI (akun resmi, 20 Nov 2026) — AiMAN-To menggabungkan analisis suara dengan sensor jarak Time-of-Flight untuk membedakan aktivitas normal dari potensi kekerasan tanpa merekam wajah atau percakapan; lensahukum/bsinews (mengutip Detikcom) — sensor ToF mengukur jarak pada 64 bagian area pemantauan dan menghasilkan data jarak tanpa menangkap gambar wajah maupun warna pakaian.
- Pertanyaan lanjutan yang muncul: "Kenapa harus dua sensor — suara keras aja nggak cukup?"
  - Kalimat VO yang menjawab: *"Soalnya suara keras doang nggak cukup — pintu kebanting juga keras. Makanya dia cek gerakan di 64 zona."*
  - Bukti: suaraguru.id — "suara keras tidak selalu menjadi tanda bahaya. Misalnya, pintu toilet yang terbanting dapat menimbulkan suara keras meskipun tidak terjadi tindakan agresif"; karena itu Neal menggabungkan informasi suara dengan perubahan jarak dari sensor ToF.
- Pertanyaan penutup: "Terus kalau bahaya, apa yang terjadi — dan privasi gua gimana?"
  - Kalimat VO yang menjawab: *"Kalau polanya bahaya, sirene sama lampu strobo nyala, manggil petugas. Privasi aman, tanpa rekaman wajah."*
  - Bukti: bsinews/lensahukum — saat memenuhi kriteria peringatan, AiMAN-To dirancang mengaktifkan sirene dan lampu strobo supaya petugas lekas memeriksa lokasi; dalam penggunaan normal, rekaman suara asli tidak dikirim ke server dan percakapan tidak diubah menjadi teks.
  - Revisi 28 Nov 2026 (aturan 4f2aa99): "petugas datang" diganti "manggil petugas" — alarm yang dirancang memanggil petugas mendukung klaim fungsi alarm; kedatangan petugas butuh bukti tersendiri.

**Detail dari sumber yang mengubah jawaban:** Contoh pintu kebanting — detail inilah yang menerangkan kenapa hasil yang terlihat bisa berbeda (suara keras ≠ bahaya) dan kenapa alat ini butuh dua sensor, bukan satu. Tanpa detail itu, naskah cuma jadi daftar spesifikasi.

**Bukti (sumber utama):**
- Universitas Indonesia (akun resmi, Instagram, 20 Nov 2026) — https://www.instagram.com/p/Df898PfmMGu/ — pengumuman resmi UI: Neal Guarddin (Fasilkom UI), AiMAN-To, medali perunggu GEMASTIK XIX 2026, pencatatan hak cipta DJKI.
- https://lensahukum.co.id/mahasiswa-ui-ai-keamanan-toilet — mengutip Detikcom; 7 bulan pengembangan, sensor ToF 64 zona, pemrosesan langsung tanpa kirim rekaman suara ke server.
- https://suaraguru.id/mahasiswa-ui-ciptakan-ai-pemantau-keamanan-toilet-tanpa-kamera-raih-medali-gemastik-dan-hak-cipta-djki/ — contoh pintu kebanting, 1.000 rekaman latihan, sirene + strobo.

**Batas kesimpulan:**
- Ini purwarupa mahasiswa pemenang lomba (perunggu GEMASTIK XIX 2026, Divisi Piranti Cerdas, Sistem Benam, dan IoT), BUKAN produk yang sudah dipasang massal di toilet umum — naskah tidak mengklaim sudah terpasang di mana-mana.
- Angka akurasi TIDAK masuk VO: sumber berbeda — model awal di komputer 229/300 benar (suaraguru/bolresearch), sedangkan carousel resmi UI menyebut 299/300 pada pengujian internal tahap lanjut. Tanpa kejelasan tahap tes yang sama, angka itu tidak dipakai.
- VO mengandung 1 angka (64 zona) — lolos batas kognitif v7. Fakta pendukung (7 bulan, 1.000 rekaman, perunggu GEMASTIK, hak cipta DJKI) disimpan di catatan ini dan caption, bukan di VO.
- "Petugas datang" = perangkat menyalakan sirene + strobo supaya petugas lekas memeriksa lokasi (bukan klaim petugas selalu tiba dalam sekian detik).

**Frame 0 (t=0.05s):** Pintu toilet + sensor di atasnya + headline "TOILET DIJAGA AI — TANPA KAMERA" — teka-teki langsung terbaca dalam 1 detik saat HP dibisukan.

**Ending v7 (uji penonton 98a8163):** Setelah hook, penonton ingin tahu "gimana dia tahu ada bahaya kalau nggak lihat?" — ending menjawab tanpa lihat catatan: dia dengar + ukur gerakan di 64 zona, sirene dan strobo nyala kalau polanya bahaya, privasi aman tanpa rekaman wajah. Bukan daftar prestasi atau judul berita.

**Adegan yang bikin jawaban gampang dipahami:** Simulasi layar sensor (HTML/SVG): grid 64 zona yang berubah saat ada gerakan + gelombang suara — tunjukkan pintu kebanting (suara keras, zona tenang → tidak nyala) vs gerakan agresif (suara + zona bergerak → sirene nyala).
