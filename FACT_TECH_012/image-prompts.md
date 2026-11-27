# Lembar Prompt Gambar untuk Nano Banana (Gemini Pro) — FACT_TECH_012

Generator utama: **Nano Banana (Gemini App di browser)**. Simpan hasil gambar sesuai kolom **File Target** agar Muse langsung bisa memproses `cutout_props.py` dan `episode.jsx` tanpa rename manual.

## Aturan Wajib

1. **Generate di Nano Banana (4 gambar/episode):** Prop benda fisik nyata (rak server, chip GPU, kardus pengiriman) dan foto adegan editorial (koridor data center).
2. **JANGAN generate di Nano Banana:** Layar HP, grafik angka, price tag, dan kartu konflik — semuanya dibuat Muse lokal dengan `FACT_ec_kit/tools/make_ui_card.py` agar 100% tajam dan 0% typo.
3. **Background wajib untuk `cutout_props.py`:**
   - **Objek berwarna / gelap** (rak server hitam, chip GPU hitam) → wajib **flat solid pure white `#FFFFFF`**, *zero cast shadow*, *generous empty margin*.
   - **Objek putih / terang** (kardus cokelat muda) → wajib **flat solid bright chroma key green `#00FF00`**, *zero cast shadow*, *generous empty margin*.
   - Foto adegan → latar lokal Asia Tenggara, pencahayaan hangat, tanpa teks/logo.
4. **Anti-False-Positive Filter Gemini:** DILARANG memakai kata pemicu `candid`, `natural skin texture`, `journalistic`, atau nama merek/sistem pembayaran resmi. Pakai padanan aman: `editorial lifestyle photo`, `sleek black smartphone`. Selalu tambahkan `blank generic screen, no legible text, no logos, no watermark`. **Pelajaran 27 Nov 2026: Gemini MENOLAK prompt tumpukan uang kertas (filter mata uang) — jangan pakai prompt banknote; pakai koin atau benda lain.**

---

## Daftar Prompt Episode (Siap Copy-Paste)

| # | File Target | Tipe & Rasio | Scene / Beat | Prompt (Copy-Paste ke Nano Banana) |
| --- | --- | --- | --- | --- |
| 1 | `assets/raw_props/server-rack.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Hook 0–3 dtk | `Studio product photography of a tall black server rack unit with small glowing green indicator lights, realistic matte metal texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 2 | `assets/raw_props/gpu-chip.png` | Cutout Prop (`#FFFFFF`) · `1:1` | Beat chip | `Studio macro product photography of a single large black graphics processing unit chip with a square metal heat spreader and gold contact pins, realistic texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 3 | `assets/raw_props/box-stop.png` | Cutout Prop (`#00FF00`) · `1:1` | Beat penghentian | `Studio product photography of a sealed light-brown cardboard shipping box with a large plain red octagonal stop sign sticker on its side, realistic texture, sharp crisp edges, clean neutral studio lighting with no color bounce. Isolated centered on a completely flat, solid bright chroma key green (#00FF00) background with generous empty margin around the object. Zero shadow on the green background, zero gradient, no legible text, no logos. Aspect ratio 1:1.` |
| 4 | `assets/scenes/datacenter.png` | Foto Adegan · `4:5` | Hook 0–3 dtk | `Editorial lifestyle photo inside a modern data center corridor in Southeast Asia, rows of black server racks with blinking green lights, a technician in dark clothing walking in the distance, cool indoor lighting, shallow depth of field, crisp 35mm photography look. No legible text, no brand logos, no watermark. Aspect ratio 4:5.` |

---

## Aset UI yang Dibuat Otomatis oleh Muse (Tidak Perlu Digenerate)

- `assets/ui/card-halt.png` — splitcard: "LAPORAN FT · 26 NOV 2026 · SERVER DISTOP · Dell & Supermicro nahan pengiriman" via make_ui_card.py
- `assets/ui/card-countries.png` — splitcard: "NEGARA TERDAMPAK · 4 NEGARA · Indonesia · Malaysia · Singapura · Thailand" via make_ui_card.py
- `assets/ui/card-rule.png` — splitcard: "ATURAN BIS · BERLAKU 19 NOV · WAJIB LISENSI · chip canggih ke 5 negara" via make_ui_card.py
- `assets/ui/card-airlangga.png` — splitcard: "MENKO AIRLANGGA · RELATIF AMAN · chip buat data center dalam negeri" via make_ui_card.py

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` sudah disimpan di folder episode
- [ ] Semua gambar `assets/raw_props/*.png` (untuk cutout) sudah disimpan sesuai nama target
- [ ] Semua gambar `assets/scenes/*.png` (jika ada adegan foto) sudah disimpan sesuai nama target
