# FACT EffectCraft Hybrid Editorial Kit (`FACT_ec_kit` v6)

Reusable production toolkit for **FACT v6 Growth-First Hybrid Editorial** (`1080×1920 @ 30fps`, sweet-spot `22–26s`). Runs identically on **pure-CPU Muse VM** (~3–5 min per episode) and GPU laptops.

## 1. One-Time Install (Linux / Muse VM — No `sudo`)
```bash
bash FACT_ec_kit/install_effectcraft_linux.sh
```

## 2. Standard v6 Episode Workflow
1. **Prepare Literal Hero Assets (min. 4 distinct assets across `props/` + `ui/`)**:
   - **UI / Phone Mockups / Price Tags / Receipts / Conflict Cards (0% typo)**:
     ```bash
     python3 FACT_ec_kit/tools/make_ui_card.py --spec <EP>/ui_spec.json --out <EP>/assets/ui
     ```
     Supports `phone`, `pricetag`, `receipt`, and `splitcard` JSON specs — generate 2–3 states (`before → tap → after`) for `EC.addStateSwitch`.
   - **Photorealistic Props & Local Objects** → save raw images in `<EP>/assets/raw_props/` (use flat `#00FF00` green chroma bg for white/paper objects so edges never erode; `#FFFFFF` works for dark/colored props), then run:
     ```bash
     python3 FACT_ec_kit/tools/cutout_props.py --in <EP>/assets/raw_props --out <EP>/assets/props
     ```
     Auto-detects chroma vs white bg, despills edges, outputs `<stem>.png` (**clean cutout — use on dark mode & real objects**) + `<stem>-sticker.png` (optional paper border), and saves side-by-side `cutouts_verify.png`.
2. **Generate tactile paper stock & varied marker overlays**:
   ```bash
   python3 FACT_ec_kit/tools/make_tactile_kit.py --out <EP>/assets --tag "TECH / 012"
   ```
   Generates `paper-cream.png`, `paper-dark.png`, `fx-underline-single.png`, `fx-cross-red.png`, `fx-box-highlight.png`, `fx-arrow-down.png`, `fx-split-divider.png`, `fx-highlighter.png`, `fx-tape.png`, and headers.
3. **Mix 3-layer audio** (`VO loudnorm -16` + sidechain BGM + foley):
   ```bash
   python3 FACT_ec_kit/tools/make_audio.py --vo <EP>/assets/vo.wav --bgm <EP>/assets/bgm.mp3 --cues <EP>/sfx_cues.json --out <EP>/assets/master-audio.wav
   ```
4. **Write `<EP>/episode.jsx`** — `EC.*` (`FACT_ec_kit/ec_lib.jsx`) and portable `EP_DIR` are auto-injected by `render_episode.py`:
   - Target **`22–26s`** (`>= 5` scene pre-comps, ~2–3.5s/beat).
   - **Frame 0 (`t = 0.05s`)**: immediate visual conflict/quiz (Anti-Ad check!).
   - Use v6 layout helpers: `EC.addSplitScreen` (Frame 0 conflict), `EC.addHeroFocus` (clean centered hero drop), `EC.addStateSwitch` (multi-state UI/price-tag demo), plus 3D camera (`EC.add3DCamera`) & varied transitions (`EC.addPageCurl`, `EC.addFilmBurnOut`, `EC.addPaperTearIn`, `EC.addRadialBlurOut`, `EC.addWhipOut`).
   - Avoid `ec.blur.cameralens` on pure-CPU VM (use `ec.blur.gaussian`).
5. **Mandatory Visual QA & Guardrail Gate (~4 seconds on CPU)**:
   ```bash
   python3 FACT_ec_kit/tools/render_episode.py --script <EP>/episode.jsx --project <EP>/episode.ecproj --out-dir <EP>/output --qa --duration 25.0 --cover-time 0.80
   python3 FACT_ec_kit/tools/verify_episode.py --ep <EP> --stage pre-render
   ```
   Visually inspect `<EP>/output/qa_sheet.jpg` (1-second mute test on Frame 0!) and `<EP>/output/thumbnail-preview.png` before full render.
6. **Full Render, Social Encode & Final Verification**:
   ```bash
   python3 FACT_ec_kit/tools/render_episode.py --script <EP>/episode.jsx --project <EP>/episode.ecproj --out-dir <EP>/output --render --slug FACT_TECH_012
   python3 FACT_ec_kit/tools/verify_episode.py --ep <EP> --stage final
   ```
   *(Add `--gpu` on machines with hardware GPU.)*
