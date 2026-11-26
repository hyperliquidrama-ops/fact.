# Lembar Prompt Gambar untuk Nano Banana (Gemini Pro)

Salin lembar ini ke folder episode sebagai `image-prompts.md` bersama `script.md` dan `vo-studio.md` sebelum tahap produksi visual.

Generator utama: **Nano Banana (Gemini App di browser)** — prompt di bawah juga kompatibel dengan generator gambar lain. Simpan hasil gambar sesuai kolom **File Target** agar Muse langsung bisa memproses `cutout_props.py` dan `episode.jsx` tanpa rename manual.

## Aturan Wajib Saat Muse Menyusun Prompt

1. **Pisahkan Aset Foto vs UI Kode:**
   - **Generate di Nano Banana (3–5 gambar/episode):** Prop benda fisik nyata (uang Rupiah, dompet, router, struk kosong, kartu) dan foto adegan editorial manusia (terutama Hook 0–3 detik + Pose 2 untuk *state-switch*).
   - **JANGAN generate di Nano Banana:** Layar HP Android, struk bernominal, *price tag*, grafik angka, dan kartu konflik — semuanya dibuat Muse lokal dengan `FACT_ec_kit/tools/make_ui_card.py` agar 100% tajam dan 0% typo.
2. **Background Wajib untuk `cutout_props.py`:**
   - **Objek putih / terang** (kertas, struk, surat, amplop) → wajib **flat solid bright chroma key green `#00FF00`**, *zero cast shadow*, *generous empty margin*.
   - **Objek berwarna / gelap** (uang Rupiah, HP, router, dompet, gembok) → wajib **flat solid pure white `#FFFFFF`**, *zero cast shadow*, *generous empty margin*.
3. **Anti-False-Positive Filter Gemini:**
   - **DILARANG** memakai kata pemicu filter keamanan: `candid`, `natural skin texture`, `journalistic`, atau nama merek/sistem pembayaran resmi (`QRIS`, `Android`, `iPhone`, `BCA`, `BRI`, `GoPay`, `OVO`, `Indomaret`, `Alfamart`).
   - Pakai padanan aman: `editorial lifestyle photo`, `sleek black smartphone`, `small white acrylic tabletop QR code stand`, `local convenience store counter in Southeast Asia`, `Indonesian Rupiah banknotes` (tanpa nomor seri tajam).
   - Selalu tambahkan `blank generic screen, no legible text, no logos, no watermark` agar tidak muncul teks halusinasi.
4. **Trik 2 Pose Konsisten (State-Switch):**
   - Jika adegan butuh perubahan reaksi (*sebelum → kaget/ditolak*), tulis **Pose 1** sebagai prompt utama dan **Pose 2** sebagai *follow-up prompt* di **chat Nano Banana yang sama** (`Keep the exact same...`).

---

## Daftar Prompt Episode (Siap Copy-Paste)

| # | File Target | Tipe & Rasio | Scene / Beat | Prompt (Copy-Paste ke Nano Banana) |
| --- | --- | --- | --- | --- |
| 1 | `assets/raw_props/[nama_prop_gelap].png` | Cutout Prop (`#FFFFFF`) · `1:1` | [Beat / Detik] | `Studio macro product photography of [OBJEK WARNA/GELAP], realistic texture, sharp focus, soft even studio lighting. Isolated centered on a completely flat, solid pure white (#FFFFFF) background with generous empty margin around the object. Zero cast shadow, zero floor shadow, zero gradient, no legible text, no logos, no watermark. Aspect ratio 1:1.` |
| 2 | `assets/raw_props/[nama_prop_terang].png` | Cutout Prop (`#00FF00`) · `1:1` | [Beat / Detik] | `Studio product photography of [OBJEK PUTIH/KERTAS], realistic paper grain, sharp crisp edges, clean neutral studio lighting with no color bounce. Isolated centered on a completely flat, solid bright chroma key green (#00FF00) background with generous empty margin around the object. Zero shadow on the green background, zero gradient, no legible text, no logos. Aspect ratio 1:1.` |
| 3 | `assets/scenes/[adegan_pose1].png` | Foto Adegan (Pose 1) · `4:5` | [Hook 0–3s] | `Editorial lifestyle close-up photo in [LATAR LOKAL ASIA TENGGARA], [AKSI/POSISI TANGAN ATAU OBJEK], warm indoor lighting, shallow depth of field, crisp 35mm photography look. Blank generic screens, no legible text, no brand logos, no watermark. Aspect ratio 4:5.` |
| 4 | `assets/scenes/[adegan_pose2].png` | Follow-up Pose 2 (chat sama) · `4:5` | [Beat Reaksi] | `Keep the exact same person, clothing, lighting, and background from the previous image, but change the action so [PERUBAHAN REAKSI/KEADAAN]. Blank generic screens, no legible text or logos.` |

---

## Aset UI yang Dibuat Otomatis oleh Muse (Tidak Perlu Digenerate)

- `assets/ui/[contoh_ui_1].png` — `[Deskripsi singkat: misal layar HP state 1 & state 2 via make_ui_card.py]`
- `assets/ui/[contoh_ui_2].png` — `[Deskripsi singkat: misal price tag / struk bernominal via make_ui_card.py]`

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` sudah disimpan di folder episode
- [ ] Semua gambar `assets/raw_props/*.png` (untuk cutout) sudah disimpan sesuai nama target
- [ ] Semua gambar `assets/scenes/*.png` (jika ada adegan foto) sudah disimpan sesuai nama target
