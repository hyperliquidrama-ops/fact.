# Lembar VO untuk Google AI Studio (v8.2 Investigative-Sharp)

Salin lembar ini ke folder episode sebagai `vo-studio.md`. Pilih **Gemini TTS di Google AI Studio** dan satu speaker untuk narasi FACT (`Temperature 0.8`).

- **Pilihan Speaker (A/B Test):** Gunakan **`Orus`** (paling terbukti cepat & tegas di uji TTS Indonesia) atau uji pembanding **`Charon`** / **`Fenrir`** dibandingkan `Achird` yang terlalu lembut. Jika tetap memakai `Achird`, wajib gunakan arahan *Style* yang tajam, rapat, dan agak skeptis. **DILARANG** memakai arahan *"ramah"*, *"santai"*, *"kalem"*, *"pelankan lembut"*, atau nada pembawa berita TV.
- **Anti-Salah Ucap Singkatan di TTS Indonesia:** Hindari singkatan Inggris yang rawan salah baca di Google AI Studio TTS (mis. `"COO"` sering terbaca `"CEO"`/`si-i-o`). Ganti di teks VO dengan kata Indonesia yang alami & akurat (mis. `"petinggi"`, `"bos"`, `"direksi"`), sementara istilah lengkap tetap dicatat di `review.md` atau label visual.
- **Wajib Serah Terima 1 Blok (`vo_copypaste.txt` — OPSI A saja):** `vo-studio.md` hanya disimpan di repo sebagai dokumentasi ritme 4-Beat. Untuk `<EP>/vo_copypaste.txt` **dan kiriman chat ke user**, gunakan **HANYA 1 blok tunggal (`[STYLE INSTRUCTION]` + `[TEXT]`)** agar suara, volume, dan tempo `Orus` tetap menyambung mulus dalam 1x generate Google AI Studio (JANGAN kirim 4 blok terpisah ke user).
- **Target Tempo (WPM):** **`165–175 WPM`** (`55–70 kata` selesai bersih dalam **`20–24 detik`** setelah trim — seperti `FACT_FINANCE_026` 18,99s yang mencetak `148% APV`, bukan tempo lambat `~128 WPM`). Tulis nama speaker + temperature yang dipakai di lembar episode agar konsisten dicatat di hasil tayang.

Susun tabel dari naskah yang sudah menjalani [review sebelum VO](../AGENTS.md#review-naskah-sebelum-vo-semua-pilar-termasuk-berita). Setelah teks dipadatkan, lakukan pemeriksaan berikut pada versi yang akan dikirim, termasuk draf di chat.

0. **Cek Struktur 4-Beat Pacing, Retensi & Seamless Loop (Wajib):**
   - **Blok 1 (`0–3s` Hook Paradoks):** Kalimat pembuka langsung menembak **kontradiksi, anomali, atau rasa rugi** (bukan pembuka datar bergaya berita TV / press release).
   - **Blok 2 (`3–10s` Bukti / Contoh Menggelitik):** Buka detail konkret atau angka yang bikin penasaran **tanpa** membocorkan jawaban final (**DILARANG** membuka Blok 2 dengan `"Jawabannya: ..."` atau langsung menyimpulkan di detik 4–6).
   - **Blok 3 (`10–18s` Re-Hook + Mekanisme):** Gunakan jembatan penasaran (*"Masalahnya..."*, *"Tapi di sinilah akalnya jalan..."*) lalu tunjukkan mekanisme sebab-akibat langkah demi langkah dengan bahasa obrolan yang tajam (bukan istilah birokratis kaku).
   - **Blok 4 (`18–24s` Jawaban Final + Mic-Drop Seamless Loop):** Baru buka **kesimpulan inti / plot twist / dampak ke dompet** di rentang detik 18–20, lalu tutup tegas (*mic-drop*) tanpa nada menggantung/basa-basi tambahan agar audio/video dapat dipangkas tepat di akhir VO menjadi **seamless loop**.
1. Ambil klaim utama dari kolom **Text** dan salin persis ke catatan review episode, berdampingan dengan kalimat sumbernya. Sertakan kalimat sebelumnya bila diperlukan untuk mengenali subjek. Dari sisi VO saja, sebut siapa atau apa yang dimaksud dan apa yang bisa disimpulkan pendengar. Untuk angka, cocokkan juga cakupan (per orang atau total kelompok), satuan, serta arti penandanya, seperti *hingga*, *sekitar*, *target*, atau *contoh*. Misalnya, hasil uji “hingga 12 jam pada mode hemat” kehilangan dua informasi jika VO menyebut “baterainya tahan 12 jam”.
2. Baca kalimat yang menjawab hook dan kesimpulan akhir. Periksa dukungan sumber untuk setiap hubungan sebab-akibat di situ, termasuk jika VO menyingkirkan penyebab lain. Jika bukti hanya menjelaskan satu faktor, ceritakan faktor yang didukung itu. Pertahankan jawaban yang sudah jelas dan contoh yang enak didengar.
3. Jika ada perbedaan makna, Muse langsung membetulkan frasa terkait di `script.md` dan kolom **Text**, lalu membandingkan ulang kalimat hasil edit dengan sumber sebelum mengirim. Setelah pemangkasan durasi, ulangi pemeriksaan pada baris yang berubah. Catatan perbandingan tetap di luar VO.

**Suara episode** — Orus (alternatif uji: Charon / Fenrir), Temperature 0.8

| Text | Style |
| --- | --- |
| [Blok 1 (0–3s) — Hook paradoks / angka besar tanpa pembuka berita TV.] | Cepat, tajam, agak heran/skeptis seperti teman pintar membongkar kejanggalan; naikkan intonasi di kata konflik terakhir, tanpa jeda pembuka. |
| [Blok 2 (3–10s) — Bukti / contoh konkret paling bikin geleng kepala, TANPA bocorin jawaban.] | Tempo rapat dan mantap, tekan 1 angka atau fakta kunci, jeda mikro 0,15 detik sebelum detail kontras. |
| [Blok 3 (10–18s) — Re-hook tengah ("Masalahnya..." / "Tapi...") + mekanisme sebab-akibat.] | Tegas dan investigatif, pelankan sedikit di kata jembatan ("Masalahnya..."), lalu percepat lagi di alur mekanisme. |
| [Blok 4 (18–24s) — Jawaban final / twist + mic-drop langsung ke dampak atau ironi.] | Tegas, menohok, selesai bersih di kata terakhir tanpa mengayun panjang (siap seamless loop). |

Satu baris mewakili satu blok di Studio. Tambah baris hanya jika pembawaan berubah drastis. Salin seluruh isi `script.md` berurutan ke kolom **Text**, termasuk kata pembatas yang menjaga akurasi (cukup 1 atribusi natural, hindari mengulang kata legalistik kaku berkali-kali). Setelah audio dibuat, simpan sebagai `assets/vo.wav` untuk sinkronisasi visual.
