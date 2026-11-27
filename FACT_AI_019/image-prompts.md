# Lembar Prompt Gambar untuk Nano Banana (Gemini Pro) — FACT_AI_019

Generator utama: **Nano Banana (Gemini App di browser)**. Simpan hasil gambar sesuai kolom **File Target** agar Muse langsung bisa memproses `cutout_props.py` dan `episode.jsx` tanpa rename manual.

## Aturan Wajib

1. **Generate di Nano Banana (4 gambar/episode):** Prop benda fisik nyata (miniatur gedung bank, figur robot, clipboard aturan) dan foto adegan editorial (tangan pegang HP di cabang bank).
2. **JANGAN generate di Nano Banana:** Layar HP, grafik angka, price tag, dan kartu konflik — semuanya dibuat Muse lokal dengan `FACT_ec_kit/tools/make_ui_card.py` agar 100% tajam dan 0% typo.
3. **Background wajib untuk `cutout_props.py`:**
   - **Objek berwarna / gelap** (miniatur gedung bank, figur robot gelap) → wajib **flat solid pure white `#FFFFFF`**, *zero cast shadow*, *generous empty margin*.
   - **Objek putih / terang** (clipboard berisi kertas biru muda) → wajib **flat solid bright chroma key green `#00FF00`**, *zero cast shadow*, *generous empty margin*.
   - Foto adegan → latar lokal Asia Tenggara, pencahayaan hangat, tanpa teks/logo.
4. **Anti-False-Positive Filter Gemini:** DILARANG memakai kata pemicu `candid`, `natural skin texture`, `journalistic`, atau nama merek/sistem pembayaran resmi. Pakai padanan aman: `editorial lifestyle photo`, `sleek black smartphone`. Selalu tambahkan `blank generic screen, no legible text, no logos, no watermark`. **Pelajaran 27 Nov 2026: Gemini MENOLAK prompt tumpukan uang kertas (filter mata uang) — jangan pakai prompt banknote; pakai koin atau benda lain.**

---

## Daftar Prompt Episode (Siap Copy-Paste)

| # | File Target | Tipe & Rasio | Scene / Beat | Prompt (Copy-Paste ke Nano Banana) |
| --- | --- | --- | --- | --- |
| 1 | `assets/raw_props/bank-model.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Hook 0–3 dtk | `Studio macro product photography of a small architectural model of a modern bank building with tall columns, realistic texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 2 | `assets/raw_props/robot-dark.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Beat AI | `Studio macro product photography of a small sleek dark grey robot figure with a rounded head, realistic matte plastic texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 3 | `assets/raw_props/clipboard-rule.png` | Cutout Prop (`#00FF00`) · `1:1` | Beat aturan | `Studio product photography of a dark clipboard holding a sheet of light-blue paper with blank checkboxes, realistic texture, sharp crisp edges, clean neutral studio lighting with no color bounce. Isolated centered on a completely flat, solid bright chroma key green (#00FF00) background with generous empty margin around the object. Zero shadow on the green background, zero gradient, no legible text, no logos. Aspect ratio 1:1.` |
| 4 | `assets/scenes/hand-phone-bank.png` | Foto Adegan · `4:5` | Hook 0–3 dtk | `Editorial lifestyle close-up photo inside a Southeast Asian bank branch, a hand holding a sleek black smartphone with a blank generic screen, warm indoor lighting, shallow depth of field, crisp 35mm photography look. Blank generic screen, no legible text, no brand logos, no watermark. Aspect ratio 4:5.` |

---

## Aset UI yang Dibuat Otomatis oleh Muse (Tidak Perlu Digenerate)

- `assets/ui/card-tried.png` — splitcard: "BANK DI INDONESIA · 88% · sudah mencoba AI" via make_ui_card.py
- `assets/ui/card-governed.png` — splitcard: "TATA KELOLA RESMI · 4% · AI terintegrasi ke tata kelola" via make_ui_card.py
- `assets/ui/card-risks.png` — splitcard: "PERINGATAN BANK INDONESIA · 2 RISIKO · suara & wajah palsu" via make_ui_card.py
- `assets/ui/card-blocked.png` — splitcard: "KEMARIN · AGEN AI DIBLOKIR · bank blokir agen AI nasabah" via make_ui_card.py

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` sudah disimpan di folder episode
- [ ] Semua gambar `assets/raw_props/*.png` (untuk cutout) sudah disimpan sesuai nama target
- [ ] Semua gambar `assets/scenes/*.png` (jika ada adegan foto) sudah disimpan sesuai nama target
