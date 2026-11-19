# FACT · TECH 001 (v2 Kinetic 3D Edition)

**“Incognito: jejak apa yang sebenarnya hilang?”** — `34,0 detik`, `1080 × 1920`, `30 fps`, sinkron ke `assets/vo.wav` (`Voice Over Incognito.wav`).

Dibangun ulang tanpa kotak kartu atau subtitle bawah, memadukan:
- **Three.js 3D WebGL** (`scene3d.mjs`): topi & kacamata 3D reflektif, jendela browser kaca 3D yang menutup, objek 3D file & bookmark, dan *3D camera pull-back* pada topologi perangkat–jaringan–situs.
- **Procedural 2D Canvas** (`halftone.mjs`): grid titik teknis dan siluet halftone perangkat bersama.
- **Kinetic Typography** (`motion.mjs`): tipografi muncul per kata (*word-by-word*) dengan *blur-to-sharp*, *overshoot bounce*, *optical bloom*, serta kontras krem (`#F6F1E7`) ↔ hitam pekat (`#040407`) + *strobe flicker*.

## Perintah Render (CPU / Muse VM)

```bash
npm ci
npm run inspect   # Verifikasi deterministik & 16 checkpoint PNG
npm run render    # Render 1.020 frame + SFX + mux VO -> output/FACT_TECH_episode01_v2_final.mp4
```
