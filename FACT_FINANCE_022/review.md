# Review naskah — FACT_FINANCE_022 (BSU Rp900 ribu kok belum cair?)

**Pertanyaan penonton (spesifik):** BSU Rp900 ribu udah diumumin — kok belum masuk rekening gua?

**Jawaban satu kalimat:** Karena tidak ada pendaftaran dan tidak ada tanggal cair pasti per orang — penerima diambil otomatis dari data BPJS Ketenagakerjaan, lalu dicairkan bertahap November–Desember 2026 setelah validasi.

**Detail dari sumber yang mengubah jawaban:** Mekanisme otomatis berbasis data BPJS inilah yang menerangkan kenapa hasil yang terlihat bisa berbeda antar pekerja — bukan soal siapa yang duluan daftar, tapi apakah datanya lolos filter (aktif sampai Agustus 2026, gaji ≤ Rp3,5 juta) dan sudah giliran gelombangnya. Detail ini juga yang bikin link "daftar BSU" yang beredar jadi penipuan.

**Bukti (sumber primer + pernyataan resmi):**
- **Permenaker Nomor 16 Tahun 2026** (JDIH Kemnaker — sumber primer): https://jdih.kemnaker.go.id/peraturan/detail/3117/peraturan-menteri-ketenagakerjaan-nomor-16-tahun-2026 — penerima = WNI ber-NIK, peserta aktif BPJS Ketenagakerjaan sampai Agustus 2026, gaji paling banyak Rp3.500.000/bulan (disesuaikan dengan UMP/UMK setempat yang lebih tinggi); bantuan Rp300.000/bulan selama 3 bulan, dibayar sekaligus, dengan mempertimbangkan jumlah pekerja yang memenuhi syarat dan ketersediaan pagu anggaran. Ditetapkan dan diundangkan 28 Oktober 2026 (BN 2026 No. 732).
- **Kanal resmi pengecekan:** bsu.kemnaker.go.id (cek NIK) — satu-satunya kanal resmi yang disebut Kemnaker; Kemnaker memperingatkan soal tautan palsu/phishing yang mengatasnamakan pendaftaran BSU.
- **Status penyaluran (pernyataan resmi):** Menaker Yassierli, 14 Nov 2026 — pencairan masih proses administrasi di Kementerian Keuangan ("BSU tunggu, kita masih proses administrasi di Kementerian Keuangan"); Menko Airlangga, 26 Nov 2026 — anggaran sudah tersedia, penyaluran menunggu finalisasi Kemenkeu dan validasi data calon penerima oleh Kemnaker; Dirjen Kemnaker Indah Anggoro Putri, 5 Nov 2026 — masih koordinasi dan pengajuan anggaran ke Kemenkeu. Rentang November–Desember 2026 adalah rencana penyaluran, bukan kepastian tanggal per penerima.

**Batas kesimpulan:**
- VO menyederhanakan batas gaji jadi "paling banyak Rp3,5 juta" — nuansa lengkapnya (di wilayah dengan UMP/UMK di atas Rp3,5 juta, batasnya menyesuaikan ke atas) ditulis di visual berlabel, bukan di VO.
- "Cairnya bertahap November sampai Desember" = rencana penyaluran bertahap per gelombang, bukan janji tanggal per orang.
- Naskah TIDAK mengklaim semua 13,3 juta pekerja pasti menerima — Permenaker sendiri menyebut pembayaran mempertimbangkan jumlah yang memenuhi syarat dan pagu anggaran.
- Angka di VO: Rp900 ribu dan Rp3,5 juta (2 angka besar) + nama bulan — lolos batas kognitif v7 (maks 2–3 angka sederhana).

**Frame 0 (t=0.05s):** Layar HP menampilkan rekening/cek status + headline "BSU Rp900 RIBU — KOK BELUM CAIR?" — pertanyaan penonton langsung terbaca dalam 1 detik saat HP dibisukan.

**Ending v7 (uji penonton 98a8163):** Setelah hook, penonton ingin tahu "kenapa belum cair ke gua dan apa yang harus gua lakuin?" — ending menjawab tanpa lihat catatan: tidak ada pendaftaran, datanya dari BPJS, cair bertahap Nov–Des, cek NIK hanya di situs resmi Kemnaker, jangan klik link lain. Bukan sekadar judul berita, daftar program, atau ajakan umum.

**Adegan yang bikin jawaban gampang dipahami:** Simulasi layar cek NIK di bsu.kemnaker.go.id (HTML/SVG) + diagram alur sederhana: data BPJS → filter (aktif Agu 2026, gaji ≤ Rp3,5 jt) → antrean cair bertahap Nov–Des.
