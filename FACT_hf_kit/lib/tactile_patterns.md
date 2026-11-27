# FACT v7 Tactile Motion Patterns — Smooth 30fps + Tactile 12fps Accent

Panduan cepat GSAP + CSS untuk Muse saat menulis scene di `<EP>/compositions/*.html`.

---

## 1. Aturan Emas Pembagian Gerak

- **Mulus (`30fps`)** — gunakan `expo.out`, `power3.out`, `power1.out`:
  - Foto editorial 35mm (`scale: 1.07 → 1.00`, `power1.out`)
  - Bar data proporsional (`scaleX: 0 → 1`, `expo.out`)
  - Gelombang suara / jaringan node / matriks 100 titik
  - Simulasi layar HP Android (tap, scroll, perubahan status)
- **Aksen Tactile (`~10–12fps`)** — gunakan `ease: "steps(4)"` atau `"steps(5)"` / `"steps(6)"` secara terukur HANYA pada 4 elemen berikut:
  1. **Stempel** (`DIBLOKIR`, `VERIFIED`, `LUNAS`):
     ```js
     gsap.set("#stamp", { opacity: 0, scale: 1.24, rotation: -3.5 });
     tl.to("#stamp", { opacity: 1, scale: 1, rotation: -1.4, duration: 0.28, ease: "steps(4)" }, tHit);
     ```
  2. **Kliping Dokumen / Struk / Voucher Mendarat ke Meja**:
     ```js
     tl.fromTo(
       "#paper-card",
       { y: 54, rotation: 1.2, opacity: 0.85 },
       { y: 0, rotation: 0, opacity: 1, duration: 0.36, ease: "steps(5)" },
       0.0
     );
     ```
  3. **Sapuan Stabilo (Highlighter Sweep)**:
     ```js
     gsap.set("#hl-bar", { scaleX: 0, transformOrigin: "left center" });
     tl.to("#hl-bar", { scaleX: 1, duration: 0.42, ease: "steps(6)" }, tHighlight);
     ```
  4. **Garis Bawah / Coretan Merah Tangan (Hand-Drawn Stroke)**:
     ```js
     tl.to("#red-strike", { strokeDashoffset: 0, duration: 0.34, ease: "steps(5)" }, tStrike);
     ```

---

## 2. Kontrak Wajib HyperFrames (Zero Errors)

1. Semua state tersembunyi awal **wajib** memakai `gsap.set(...)` **di luar** `const tl = gsap.timeline({ paused: true })` (jangan `tl.set(..., 0)` agar frame 0 tidak berkedip).
2. Semua teks yang dibaca penonton **wajib `>= 30px`** (aman dari `text_below_floor` walau parent di-scale `0.9x`).
3. Seluruh konten utama & penutup berada di zona vertikal **`y = 184px – 1310px`**, `x = 88px – 968px`.
4. Kontras teks minimal WCAG AA (`>= 4.5:1`):
   - Di atas Cream `#F4EFE4`: pakai Ink `#121319`, Muted `#4E4B46`, Terracotta `#C4380B`, Crimson `#C81E1E`.
   - Di atas Obsidian `#0A0B0F`: pakai Ivory `#F4EFE4`, Silver `#C7CAD4`, FACT Orange `#FF6B35`, Teal `#5EEAD4`.
5. Baris penutup terakhir wajib diam (*dead-still*) **`>= 2,2 detik`** sebelum akhir video (`data-hold` di container finale).
6. Jangan pernah menaruh `transform` CSS pada elemen yang dianimasikan GSAP; atur posisi awal lewat `gsap.set` atau `tl.fromTo`.
