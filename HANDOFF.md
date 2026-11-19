# FACT Project Handoff — 19 Nov 2026

## Status Episode
- **Episode 001 (`FACT · TECH / 001`)**: *"Incognito: jejak apa yang sebenarnya hilang?"* (`34s`) — Selesai & sudah di-upload (`FACT_TECH_episode01_v2/`).
- **Episode 002 (`FACT · FINANCE / 002`)**: *"Diskon bertingkat 50% + 20%"* (`23s`) — Selesai (`FACT_FINANCE_002/`), tapi **jadi pelajaran anti-regresi**: animasi terlalu minimalis/kaku karena code-golf 1 file tanpa GSAP/kinetic beats.
- **Episode 003 (`FACT · AI · CRYPTO / 003`)**: *"Anthropic IPO: ANT vs ANTX (Tokenized Stock)"* (`43s`) — Selesai (`FACT_AI_003/`), sudah pakai 3-layer studio audio (`VO + BGM sidechain auto-duck + SFX`) & GPU D3D11 render (~8 menit di Intel HD 520, output social `24,12 MB`).
- **GitHub Backup**: `https://github.com/hyperliquidrama-ops/fact.` (branch `main`, `.gitignore` aktif — bebas `node_modules`, `frames/`, dan `.mp4` besar).

## Pelajaran Utama Menuju Day 4 (Upgrade ke `v4 Hybrid`)
1. **Jangan kloning cetakan Day 1 / Day 3**: Day 3 sudah jauh lebih bagus dari Day 2, tapi komposisi & urutan transisinya masih terlalu mirip Day 1 (objek 3D primitif di tengah, 3-tier pull-back, laser slash, outro dual torus ring).
2. **Kenapa referensi Pinterest kerasa lebih "mahal"**:
   - Aset **fotorealistis studio cutout PNG** (bukan semata primitif kubus/torus Three.js).
   - **Komposisi asimetris** (objek makro di-crop di tepi frame, tipografi editorial rapat & intim, pure-black typographic beats tanpa hiasan berlebih).
   - **Pacing cepat** (1,5–3 detik per scene, bukan jeda VO panjang 0,75 detik).
3. **Strategi `v4 Hybrid` (Muse VM Linux + Opsional Colab T4)**:
   - **Harian (Utama)**: Generate 3–5 objek studio fotorealistis original → potong background (`rembg` di Linux) → animasikan 2.5D parallax + GSAP + halftone + auto-trim jeda VO. Cepat di CPU Muse VM (~1–2 menit render) & kualitas paling dekat ke referensi Pinterest.
   - **Hero Shot Spesial (Opsional)**: Render 1–2 shot 3D kaca/metal asli pakai **Blender Cycles** headless di Google Colab GPU T4 (`.glb` CC0 atau shader kaca/metal) lalu composite bersama tipografi di Muse VM.

## Cara Lanjut Day 4 di Muse VM (Linux) / PC Baru
1. Clone / pull repo terbaru:
   ```bash
   git clone https://github.com/hyperliquidrama-ops/fact..git FACT
   cd FACT
   ```
2. Install dependencies di template / folder episode baru:
   ```bash
   cd FACT_template_v3 && npm ci && npx playwright install chromium
   ```
3. Prompt pembuka untuk agent di sesi baru:
   > *"Baca `AGENTS.md` dan `HANDOFF.md` sampai tuntas. Kita mau bikin Day 4 pakai standar **v4 Hybrid (Editorial Cutout + 2.5D GSAP, opsional Blender Cycles hero shot)**. Jangan ulang cetakan Day 1/Day 3 dan jangan sampai kaku kayak Day 2. Diskusi topik + naskah dulu, wajib `npm run inspect` + QA `qa_sheet.png` sebelum render."*
