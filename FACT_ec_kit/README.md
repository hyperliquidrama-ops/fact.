# FACT EffectCraft Stop-Motion Kit (`FACT_ec_kit`)

Reusable production toolkit for **FACT v5 Editorial Stop-Motion** (`1080×1920 @ 30fps`). Runs identically on **pure-CPU Muse VM** (~3–6 min per 30s episode) and GPU laptops.

## 1. One-Time Install (Linux / Muse VM — No `sudo`)
```bash
bash FACT_ec_kit/install_effectcraft_linux.sh
```

## 2. Standard Episode Workflow
1. **Generate 4–6 photorealistic studio macro props** on pure flat `#FFFFFF` white background → save in `<EP>/assets/raw_props/`.
2. **Auto-cutout + scissor-cut stop-motion stickers**:
   ```bash
   python3 FACT_ec_kit/tools/cutout_props.py --in <EP>/assets/raw_props --out <EP>/assets/props
   ```
   Visually inspect `<EP>/assets/props/cutouts_verify.png` (lower `--luma 214` if any image has an off-white sweep).
3. **Generate tactile paper stock & hand-drawn overlays**:
   ```bash
   python3 FACT_ec_kit/tools/make_tactile_kit.py --out <EP>/assets --tag "TECH / 009"
   ```
4. **Mix 3-layer stop-motion audio** (`VO loudnorm -16` + sidechain BGM + stop-motion foley):
   ```bash
   python3 FACT_ec_kit/tools/make_audio.py --vo <EP>/assets/vo.wav --bgm <EP>/assets/bgm.mp3 --cues <EP>/sfx_cues.json --out <EP>/assets/master-audio.wav
   ```
5. **Write `<EP>/episode.jsx`** — `EC.*` helpers (`FACT_ec_kit/ec_lib.jsx`) and portable `EP_DIR` (absolute path to the episode folder) are **automatically injected** by `render_episode.py` (no `$.evalFile` or hardcoded `/home/...` paths needed! Always use `EP_DIR + "/assets/..."`. See `FACT_AI_008_effectcraft/build_fact008_v3.jsx` for the complete 8-scene **v3 3D Cinema Stop-Motion** reference).
   - Minimum **6–8 pre-comp scenes** per 30s episode (~2–3.5s per visual beat).
   - Frame `t = 0` must ALREADY show headline + hero prop (never blank cream).
   - Use **v3 3D Cinema depth** (`EC.add3DCamera`, `EC.set3DPlane`, `EC.addRostrumDrop3D` for 3D `RotationX` drops + dynamic shadows, `EC.addForegroundScrap` for blurred foreground torn scraps, `EC.addLineBoil` for 10fps boil, `EC.addStopMotionSeq` for multi-pose sequences) and **varied transitions** (`EC.addPageCurl`, `EC.addFilmBurnOut`, `EC.addPaperTearIn`, `EC.addRadialBlurOut`, `EC.addWhipOut`).
   - Avoid `ec.blur.cameralens` on pure-CPU VM (use lightweight `ec.blur.gaussian` for depth blur instead).
6. **Mandatory Visual QA & Guardrail Gate (~4 seconds on CPU)**:
   ```bash
   python3 FACT_ec_kit/tools/render_episode.py --script <EP>/episode.jsx --project <EP>/episode.ecproj --out-dir <EP>/output --qa --duration 30.0 --cover-time 1.45
   python3 FACT_ec_kit/tools/verify_episode.py --ep <EP> --stage pre-render
   ```
   Visually inspect `<EP>/output/qa_sheet.jpg` and `<EP>/output/thumbnail-preview.png` before full render!
7. **Full Render, Social Encode & Final Verification**:
   ```bash
   python3 FACT_ec_kit/tools/render_episode.py --script <EP>/episode.jsx --project <EP>/episode.ecproj --out-dir <EP>/output --render --slug FACT_TECH_009
   python3 FACT_ec_kit/tools/verify_episode.py --ep <EP> --stage final
   ```
   *(Add `--gpu` on machines with hardware GPU.)*
