# Review naskah — FACT_AI_012 (Cek angka kecil di struk)

## Pertanyaan penonton
Struk yang kelihatan asli — gimana cara ngeceknya beneran atau buatan AI?

## Jawaban satu kalimat
AI bisa bikin struk palsu yang kelihatan rapi dalam hitungan detik, jadi
sebelum percaya, cek angka kecilnya: subtotal ditambah pajak harus sama
dengan total.

## Bukti (dicek live 2026-11-22 ~11:15 WIB)
- AppZen, via Financial Times (Okt 2025) — dilaporkan Computerworld
  (https://www.computerworld.com/article/4079701/new-ai-scam-fake-expense-receipts.html),
  SumSub (https://SumSub.com/media/news/workers-increasingly-defrauding-employers-with-ai-generated-expense-receipts/)
  dan ICAEW: struk palsu buatan AI mencapai **~14% dari dokumen penipuan
  yang ketangkep pada September 2025, dibanding nol persen tahun sebelumnya
  (2024)**. Ramp melaporkan software-nya menandai **lebih dari $1 juta**
  tagihan palsu dalam 90 hari.
- AppZen (https://www.appzen.com/learn/receipt-fraud-the-four-types-and-how-finance-teams-detect-them):
  model generatif sekarang bisa menghasilkan struk restoran yang meyakinkan
  — merchant, baris pajak, format lokal — "dalam waktu yang dibutuhkan
  untuk mengetik permintaannya".
- Mekanisme "AI nebak angka": Pelgrom dkk., Springer 2025
  (https://link.springer.com/chapter/10.1007/978-3-031-90341-0_5) — GPT-4-vision
  dan GPT-4o akurat 100% sampai 75 digit per gambar saat menyalin deretan
  angka, tapi deretan yang lebih panjang dibaca tidak akurat, dan kesalahan
  yang sama berulang saat gambar yang sama diuji lagi. FINpulse/dev.to
  (https://dev.to/cosmin_iaru/why-single-pass-llms-fail-at-receipt-ocr-and-how-we-built-a-deterministic-consensus-engine-211m):
  model vision mengoptimalkan "masuk akal", bukan akurasi — kalau satu
  angka kabur, model bisa "memperbaiki" barisnya atau menciptakan harga yang
  membuat struk terlihat rapi, sambil melaporkan keyakinan 100%.
- Cek hitungannya sendiri: subtotal + pajak = total. Contoh nyata dari
  marisstella.app (https://marisstella.app/writing/receipt-ocr-rows-one-off/):
  struk asli subtotal 86,65 + pajak 6,93 = total 93,58 — pembaca OCR sempat
  memasangkan barisnya salah (86,65 kebaca sebagai pajak), dan yang
  menangkapnya justru hitungan subtotal + pajak = total.

## Batas kesimpulan
- Angka 14% itu dari sampel dokumen penipuan yang ditandai di data AppZen
  (expense perusahaan), September 2025 — BUKAN 14% dari semua struk di dunia.
  Jangan klaim "14% struk itu palsu".
- "Tahun sebelumnya, nol persen" = 0% di 2024 pada data yang sama.
- "AI nebak angka" adalah perilaku model vision saat mengekstrak angka dari
  gambar — bukan klaim semua pembaca struk AI selalu salah.
- Jangan klaim ada kasus struk palsu AI spesifik di Indonesia kalau belum
  ada sumbernya — episode ini umum, bukan kasus lokal.
- Ramp $1 juta adalah tagihan (invoice) palsu dalam 90 hari — bukti
  pendukung saja, tidak masuk VO.

## Pembuka + penutup dibaca berurutan
Hook tanya struk palsu yang kelihatan asli → penutup jawab dengan satu
langkah yang bisa dicoba penonton (cek angka kecil: subtotal + pajak =
total).

## Adegan kunci
Satu struk yang angka kecilnya tidak cocok (subtotal + pajak beda dari total,
lingkari yang meleset) dibanding struk asli yang hitungannya pas. Adegan ini
yang bikin jawaban gampang dipahami: yang dicek itu hitungannya, bukan
tampilannya.

## Kemasan (ikut pola publish kit episode lain)
- TikTok: `AI bisa bikin struk palsu dalam hitungan detik. Cek angka kecilnya dulu.` + #ai #teknologi #struk
- YouTube Shorts judul: `Struk Palsu Buatan AI, Cek Angka Kecilnya`
- IG Reels cover: `STRUK PALSU DARI AI?`
