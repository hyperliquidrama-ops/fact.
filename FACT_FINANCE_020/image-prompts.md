# Lembar Prompt Gambar untuk Nano Banana (Gemini Pro) — FACT_FINANCE_020

Generator utama: **Nano Banana (Gemini App di browser)**. Simpan hasil gambar sesuai kolom **File Target** agar Muse langsung bisa memproses `cutout_props.py` dan `episode.jsx` tanpa rename manual.

## Aturan Wajib

1. **Generate di Nano Banana (4 gambar/episode):** Prop benda fisik nyata (tumpukan uang Rupiah, tumpukan uang dolar, kardus barang impor) dan foto adegan editorial (tangan pegang HP di hook 0–3 detik).
2. **JANGAN generate di Nano Banana:** Layar HP, grafik angka, price tag, dan kartu konflik — semuanya dibuat Muse lokal dengan `FACT_ec_kit/tools/make_ui_card.py` agar 100% tajam dan 0% typo.
3. **Background wajib untuk `cutout_props.py`:**
   - **Objek berwarna / gelap** (uang Rupiah, uang dolar, kardus) → wajib **flat solid pure white `#FFFFFF`**, *zero cast shadow*, *generous empty margin*.
   - Foto adegan → latar lokal Asia Tenggara, pencahayaan hangat, tanpa teks/logo.
4. **Anti-False-Positive Filter Gemini:** DILARANG memakai kata pemicu `candid`, `natural skin texture`, `journalistic`, atau nama merek/sistem pembayaran resmi. Pakai padanan aman: `editorial lifestyle photo`, `Indonesian Rupiah banknotes` (tanpa nomor seri tajam). Selalu tambahkan `blank generic screen, no legible text, no logos, no watermark`.

---

## Daftar Prompt Episode (Siap Copy-Paste)

| # | File Target | Tipe & Rasio | Scene / Beat | Prompt (Copy-Paste ke Nano Banana) |
| --- | --- | --- | --- | --- |
| 1 | `assets/raw_props/coin-stack.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Hook 0–3 dtk | `Studio macro product photography of a neat tall stack of silver and gold coins, realistic metallic texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |

> **Catatan 27 Nov 2026:** prompt asli #1 (tumpukan uang kertas Rupiah) **DITOLAK Gemini/Nano Banana** (filter mata uang) — diganti tumpukan koin. Kalau mau tetap lembaran, coba prompt alternatif di bawah (prop money fiktif, tetap bisa ditolak): `Studio macro product photography of a neat stack of colorful fictional prop banknotes with abstract geometric patterns, clearly toy prop money, no real currency design, no portraits, no serial numbers, realistic paper texture, sharp focus. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin. Zero cast shadow, no legible text, no logos, no watermark. Aspect ratio 1:1.`
| 2 | `assets/raw_props/dollar-stack.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Beat penutupan | `Studio macro product photography of a neat stack of US dollar banknotes, realistic texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no sharp serial numbers, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 3 | `assets/raw_props/cargo-boxes.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Beat barang impor | `Studio product photography of a stack of plain brown cardboard shipping boxes, realistic cardboard texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 4 | `assets/scenes/hand-phone.png` | Foto Adegan · `4:5` | Hook 0–3 dtk | `Editorial lifestyle close-up photo in a Southeast Asian home interior, a hand holding a sleek black smartphone with a blank generic screen, warm indoor lighting, shallow depth of field, crisp 35mm photography look. Blank generic screen, no legible text, no brand logos, no watermark. Aspect ratio 4:5.` |

---

## Aset UI yang Dibuat Otomatis oleh Muse (Tidak Perlu Digenerate)

- `assets/ui/card-close.png` — splitcard: "PENUTUPAN KAMIS · Rp18.364 · -32 POIN" via make_ui_card.py
- `assets/ui/card-prev.png` — splitcard: "RABU · Rp18.332" via make_ui_card.py
- `assets/ui/tag-intraday.png` — pricetag: kicker "INTRADAY KAMIS", harga "TEMBUS Rp18.400" via make_ui_card.py
- `assets/ui/card-drivers.png` — splitcard: tiga pemicu "INFLASI AS 3,8% · TARIF BARU · MSCI" via make_ui_card.py

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` sudah disimpan di folder episode
- [ ] Semua gambar `assets/raw_props/*.png` (untuk cutout) sudah disimpan sesuai nama target
- [ ] Semua gambar `assets/scenes/*.png` (jika ada adegan foto) sudah disimpan sesuai nama target
