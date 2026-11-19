# FACT Video Production — Project Rules & Pipeline

## Brand & Anti-Plagiarism Identity
- **Channel Pillars**: Finance · AI · Crypto · Technology (`FACT ·`).
- **Palette**: Warm Cream (`#F6F1E7`) ↔ Deep Black (`#040407`) contrast, FACT Orange (`#FF632B` / `#FF8551`), FACT Violet (`#A579E3`).
- **Typography**: `Inter` (`@fontsource/inter`, tight negative tracking `-0.05em`) + `URW Bookman Light Italic` (`BookItalic`) for editorial accents.
- **Originality Rule**: Take only *motion grammar* from references (zoom-in hook, word-by-word kinetic beats, overshoot bounce, blur-to-sharp, strobe/1-frame dips, 3D camera pull-back). NEVER reuse reference cutouts, scripts, or competitor color palettes.

## Visual Style Standard (v2+ Kinetic 3D)
- **Clean Kinetic Layout**: ~75% negative space. Minimal top header badge (`FACT ·` + topic tag) only. **No bottom subtitle box, no footer progress clutter, no multi-paragraph UI cards.**
- **3D & Procedural FX**: Use Three.js WebGL (`scene3d.mjs`) + HTML5 Canvas procedural halftone/grid (`halftone.mjs`), paired with optical CSS/Canvas bloom.
- **Environment**: Muse VM / CPU-only (Playwright + Chromium SwiftShader `--use-angle=swiftshader`, zero GPU, zero paid APIs). Deterministic `renderSeek(t)` check must pass before full render.

## Mandatory Production Workflow (VO-First)
1. **VO First**: User generates narration in Google AI Studio as a single `.wav` file (`assets/vo.wav`).
2. **Timestamp Extraction**: Measure RMS/silence boundaries from `assets/vo.wav` so scene cuts and word reveals lock to the actual speech cadence.
3. **Visual QA Before Full Render**: Run `npm run inspect` and inspect the 16-frame `qa_sheet` contact sheet before running the full `npm run render`.
4. **Audio Mix**: `tools/make-sound.py` generates original SFX/bed (`assets/sfx-bed.wav`), mixed softly underneath `assets/vo.wav` via FFmpeg (`loudnorm` + `alimiter`).
