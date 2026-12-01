# Lembar Prompt Foto Editorial & Kolase Fisik — v8 Cinema-Collage

Salin lembar ini ke folder episode sebagai `image-prompts.md` bersama `script.md` dan `vo-studio.md` sebelum tahap produksi visual.

Generator: **Image-generator Antigravity (Muse)** atau **Nano Banana (Gemini Pro)**. Simpan hasil ke `<EP>/assets/images/` agar langsung dipakai di `<EP>/shots.py`.

## Aturan Wajib v8 (Cinema-Collage Editorial)

1. **Tekstur Permukaan Sudah Permanen (TIDAK Perlu Generate Ulang):**
   - Kertas kapas (`paper-cream.jpg`), cutting mat hijau (`cutting-mat.jpg`), meja koran vintage (`newspaper-bg.jpg`), dinding spotlight gelap (`dark-spotlight.jpg`), lembar dossier (`dossier-page.png`), dan 35mm film grain sudah ada di `FACT_hf_kit/textures/` dan otomatis disalin oleh `build.py`.
2. **Generate 2–4 Foto Dunia Nyata / Kolase Fisik Spesifik Topik Episode:**
   - **Foto Hook (`9:16`)** — Suasana dokumenter 35mm dengan **35% sepertiga atas gelap polos bebas objek** (clean dark negative space) agar `kicker` + `anchor` + `hero` tebal `Inter 900` (`editorial_cover` v8.2) langsung kontras terbaca dalam 0,3 detik (`cinema_hook`).
   - **Foto Bukti / Suasana Kedua (`9:16` atau `16:9`)** — Untuk `photo_subtitle` atau kliping polaroid di `newspaper_collage`.
   - ***(Opsional)* Foto Kolase Metafora Fisik (`9:16`)** — Mis. dua tangan monokrom & objek fisik di atas kertas kapas (`hands_metaphor`), atau 1 objek studio di latar bersih (`1:1`) untuk bingkai kayu berjalan (`gallery_strip`).
3. **JANGAN Generate:**
   - Cutout 3D plastik generik (robot abu-abu, tanda tanya 3D, koin anonim, celengan).
   - Teks, angka, grafik, atau layar HP bertulis di dalam gambar — semua tipografi & angka dipasang tajam oleh `FACT_hf_kit/engine/`.
4. **Anti-False-Positive Filter:**
   - Hindari kata pemicu filter (`candid`, `natural skin texture`, `journalistic`, `banknotes`, nama merek/bank resmi).
   - Selalu tutup prompt dengan: `Strictly NO legible text, NO brand logos, NO watermarks.`

---

## Daftar Prompt Episode (Siap Pakai)

| # | File Target | Tipe & Rasio | Shot di `shots.py` | Prompt |
| --- | --- | --- | --- | --- |
| 1 | `assets/images/[hook].jpg` | Foto 35mm · `9:16` | `cinema_hook` (`editorial_cover`) | `Atmospheric 35mm editorial documentary photograph of [SUBJEK/LATAR LOKAL ASIA TENGGARA] at dusk, warm amber architectural lighting across middle and lower frame, deep dark unobstructed twilight negative space across the upper 35% for bold white and coral editorial cover headline legibility, subtle 35mm film grain, Leica 35mm f/2 look. Strictly NO legible text, NO brand logos, NO watermarks. Aspect ratio 9:16.` |
| 2 | `assets/images/[evidence].jpg` | Foto 35mm · `4:3` / `9:16` | `photo_subtitle` / `newspaper_collage` | `Editorial 35mm documentary photograph of [SUASANA NYATA BUKTI TOPIK], muted warm archival film palette, natural afternoon light, subtle 35mm film grain. Strictly NO legible text, NO signs, NO brand logos, NO watermarks.` |
| 3 | `assets/images/[metaphor].jpg` *(opsional)* | Kolase Fisik · `9:16` atau `1:1` | `hands_metaphor` / `gallery_strip` | `Minimalist fine-art editorial studio photograph of [OBJEK FISIK NYATA] on warm textured off-white cotton paper, soft natural directional studio shadow, museum cinema aesthetic, subtle 35mm grain. Strictly NO text, NO logos, NO borders.` |

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` + `words_trimmed.json` sudah tersedia di folder episode
- [ ] Foto editorial `assets/images/*.jpg` (2–4 file) sudah tersimpan sesuai nama target
- [ ] `<EP>/shots.py` ditulis memakai katalog [FACT_hf_kit/engine/KINDS.md](../../FACT_hf_kit/engine/KINDS.md) (`style="cinema"`, `film_grain=True`)
