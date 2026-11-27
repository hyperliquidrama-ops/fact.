# Lembar Prompt Foto Editorial untuk Nano Banana (Gemini Pro) — v7

Salin lembar ini ke folder episode sebagai `image-prompts.md` bersama `script.md` dan `vo-studio.md` sebelum tahap produksi visual.

Generator utama: **Nano Banana (Gemini App di browser)**. Simpan hasil foto di `assets/images/` sesuai kolom **File Target** agar Muse langsung bisa memasangnya ke scene HyperFrames tanpa rename manual.

## Aturan Wajib v7 (Anti-Slop — 0 Cutout Stiker!)

1. **Peran Nano Banana = Foto Dokumenter 35mm (0–2 gambar/episode):**
   - Generate **hanya 1–2 foto suasana/dunia nyata** dengan estetika fotografi editorial 35mm (*Bloomberg Businessweek / NYT mini-doc look*) — ditampilkan **full-bleed** (`9:16`) di Hook 0–3 detik atau sebagai **strip foto terbingkai** (`16:9`) di beat bukti.
   - **Boleh `0` gambar AI**: Jika episode murni simulasi kalkulasi, struk, voucher, atau layar HP Android (seperti perbandingan diskon vs cashback), tulis `"Episode ini 100% visual HTML/SVG — tidak perlu generate gambar di Nano Banana."`
2. **JANGAN Generate di Nano Banana:**
   - **DILARANG** generate cutout prop 3D di background putih `#FFFFFF` atau hijau `#00FF00` (robot abu-abu, kardus polos, tanda tanya 3D, koin anonim, celengan).
   - **DILARANG** generate layar HP bertulis, struk belanja, voucher, grafik angka, atau kartu teks — semuanya dibuat 100% tajam & animatif oleh Muse di HyperFrames (HTML/SVG/GSAP).
3. **Komposisi Ramah Tipografi (Negative Space):**
   - Untuk foto **Hook `9:16`**, wajib minta bayangan dalam (*rich deep shadows / dark negative space*) di 2/3 bagian bawah agar headline dan matriks/grafik HyperFrames di atasnya langsung kontras dan terbaca.
4. **Anti-False-Positive Filter Gemini:**
   - **DILARANG** memakai kata pemicu filter keamanan: `candid`, `natural skin texture`, `journalistic`, mata uang/uang kertas asli (`banknotes`), atau nama merek/bank/pembayaran resmi (`QRIS`, `Android`, `iPhone`, `BCA`, `BRI`, `GoPay`, `OVO`, `Indomaret`, `Alfamart`).
   - Pakai padanan aman: `35mm editorial documentary photograph`, `modern Southeast Asian corporate interior / desk / convenience counter`, `unbranded matte black smartphone with completely blank off screen`.
   - Selalu tutup prompt dengan: `Strictly NO legible text, NO brand logos, NO icons on screen, NO watermarks.`

---

## Daftar Prompt Episode (Siap Copy-Paste)

| # | File Target | Tipe & Rasio | Scene / Beat | Prompt (Copy-Paste ke Nano Banana) |
| --- | --- | --- | --- | --- |
| 1 | `assets/images/[hook-editorial].jpg` | Foto Full-Bleed · `9:16` | Hook 0–5 dtk | `Atmospheric 35mm editorial documentary photograph inside [LATAR LOKAL ASIA TENGGARA YANG SESUAI TOPIK] at dusk, warm amber architectural lighting, subtle blurred background silhouettes, rich deep shadows and clean dark negative space across the lower two-thirds for typography, shot on Leica 35mm f/2, subtle natural film grain, Bloomberg Businessweek editorial photography aesthetic. Strictly NO legible text, NO brand logos, NO screens with words, NO watermarks. Aspect ratio 9:16.` |
| 2 | `assets/images/[evidence-strip].jpg` *(opsional)* | Strip Terbingkai · `16:9` | Beat Bukti / Risiko | `Moody 35mm editorial close-up photograph in a dim modern Southeast Asian office or cafe, [SUBJEK NYATA, MISAL: a person's hand holding an unbranded matte black smartphone with a completely blank off screen near a warm tungsten desk lamp], dark obsidian ambient background, shallow depth of field, subtle natural film grain, documentary magazine photography aesthetic. Strictly NO legible text, NO icons on screen, NO brand logos, NO watermarks. Aspect ratio 16:9.` |

---

## Elemen Visual yang Dibuat Langsung oleh Muse di HyperFrames (HTML/SVG/GSAP)

- `compositions/scene1_hook.html` — `[Contoh: Foto 35mm full-bleed + matriks 100 titik animasi]`
- `compositions/scene2_*.html` — `[Contoh: Kliping studi/dokumen dengan stabilo tactile 12fps + bar proporsional]`
- `compositions/scene3_*.html` — `[Contoh: Strip foto 35mm + waveform / simulasi UI HP / diagram mekanisme]`
- `compositions/scene4_*.html` — `[Contoh: Perbandingan ringkas + stempel tactile 12fps + kalimat penutup bersih]`

---

## Checklist Serah Terima ke Muse

- [ ] `assets/vo.wav` sudah disimpan di folder episode
- [ ] Foto editorial `assets/images/*.jpg` (0–2 file sesuai tabel di atas) sudah disimpan sesuai nama target
- [ ] *(Opsional)* `assets/bgm.mp3` jika ingin mengganti BGM default
