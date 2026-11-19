# FACT Day 4 — Episode 004 (FINANCE): "Kenapa orang balik ke uang tunai?"
Status: naskah v2 DISETUJUI user 2026-11-19 ~16:07 WIB. Menunggu VO (user generate via Google TTS/AI Studio, kirim `assets/vo.wav`).

## Naskah v2 (bersih, copy-paste ke TTS — tanpa timestamp, tanpa em dash)

Orang Indonesia udah gak mau transfer lagi?

Belum sampai segitunya. Tapi minggu ini "uang tunai" tiba-tiba jadi pencarian teratas.

Pemicu dua. Pertama, viral katanya transfer bank kena pajak. Itu hoaks, Menkeu udah bantah.

Kedua, yang ini beneran: penipuan digital. 737 ribu laporan masuk ke OJK.

Kata BI, begitu kepercayaan hilang, cashback nggak ada artinya. Orang balik ke tunai bukan karena teknologinya jelek. Karena takut.

- 64 kata, target ~25-26 detik. Durasi final dikunci dari hasil ukur VO (auto-trim jeda >0,45 dtk). `episode.json` masih pakai durasi placeholder template (34 dtk) sampai VO datang.
- Hook: pertanyaan provokatif ("udah gak mau transfer lagi?") langsung dijawab/diluruskan kalimat berikutnya, biar clickbait tapi tidak bohong. Transfer belum berhenti, QRIS masih tumbuh.
- Preferensi user: kurangi pemakaian em dash di naskah.

## Fakta terverifikasi (cek 2026-11-19)

1. "Uang tunai" trending: kata kunci ramai dicari Senin 16 Nov 2026, setelah BI mengingatkan masyarakat bisa kembali ke uang tunai bila kepercayaan terhadap pembayaran digital terkikis. Masuk pencarian teratas Google Trends Indonesia. (rival.co.id, afu.id)
2. Hoaks pajak transfer: klaim transfer antarbank + top-up e-wallet kena PPN mulai 9 Nov 2026 TIDAK BENAR. Menkeu Suahasil Nazara membantah 3 Nov 2026. Yang benar: SPP-TDLN (PMK 49/2026) memungut PPN atas transaksi digital luar negeri (streaming, game, aplikasi), bukan atas nominal transfer. PPN layanan fintech (PMK 69/2022, berlaku sejak 1 Mei 2022) hanya atas biaya jasa/admin, bukan nominal. (lapor.co.id, bats-consulting.com, klinikhoaks.jatimprov.go.id)
3. Penipuan digital nyata: IASC OJK menerima 737.686 laporan sampai 28 Okt 2026 (dari ~18 ribu saat dibentuk 22 Nov 2024), 1.471.112 rekening dilaporkan, 743.589 rekening diblokir, total dana korban diblokir Rp967,5 miliar. (rival.co.id)
4. Kutipan BI: "Begitu kepercayaan hilang mereka mengatakan tidak, balik lagi aja ke uang tunai ya, tidak pakai digital-digitalan ya." — Deputi Gubernur BI Filianingsih Hendarta, 16 Nov 2026. (afu.id)
5. Konteks penyeimbang (jangan klaim transfer mati): QRIS dipakai 70 juta+ pengguna dan 49 juta merchant sampai triwulan III 2026; serangan siber 2026 hanya ~0,001% dari total transaksi digital. (afu.id)
6. Angka varian lama (JANGAN pakai): 702.342 laporan + Rp811,1 miliar diblokir = data per 30 Sep 2026, sudah disusul angka 28 Okt di atas.

## Produksi (v4 Hybrid, sesuai AGENTS.md)

- Folder episode: `FACT_FINANCE_004/` (disalin dari `FACT_template_v3`, tanpa node_modules/output).
- Visual: 1 objek cutout studio fotorealistis kuat (tumpukan uang tunai / dompet + HP, macro crop asimetris) + 2 pola layout/transisi segar, jangan kloning cetakan Day 1/Day 3.
- Wajib: `npm run inspect` + QA `output/qa_sheet.png` SEBELUM render penuh.
- Publish kit wajib: `output/publish_kit.md` (X, IG Reels, TikTok, YT Shorts) + `output/thumbnail.png`.
- Posting: Buffer akun FACT (TikTok @fact1709, YouTube FACT., Instagram @fact.1118). X manual (tidak connect di Buffer gratis).
- Setelah ada perubahan: push ke `hyperliquidrama-ops/fact.` branch main.
