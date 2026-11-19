# Breakdown & Verification Report — "ideas/growth" (0:00–0:05)

## 1. Reference Metadata & Render Target

- **Reference file**: `From Klickpin.com- Soft mindset reminders and clever inspiration today for quiet confidence for everyday joy-pin-id-933230354043913635.mp4`
- **Resolution & Aspect**: `720 × 1280` (`9:16`)
- **Frame rate**: `25 fps` (`1 frame = 0.04s`)
- **5-second window**: `0.00s – 4.96s` (`125 frames`, indices `f000–f124`)
- **Color space**: `yuv420p`, `bt709`
- **Renderer**: Deterministic HTML/CSS/SVG + GSAP + Playwright/Chromium (`SwiftShader`, CPU-only, no GPU) + FFmpeg (`libx264`, `crf 16`), derived from the `FACT_AI_episode01` deterministic `renderSeek(t)` pipeline.

---

## 2. Scene Map, Coordinates & Motion Breakdown (`720 × 1280` space)

### Scene 1 — Lightbulb & "You've got the ideas and content" (`0.00s – 1.60s` / `f000 – f040`)
- **Background**: Warm cream ivory radial gradient (`#FCF7F1` → `#F7EFE7`).
- **Camera (`#s1-cam`)**: Zooms in exponentially around `(360, 640)` from `scale = 0.597` (`0.00s`) → `0.862` (`0.40s`) → `0.937` (`0.80s`) → `1.000` (`1.36s`) → `1.045` (`1.60s`).
- **Layer Order (back to front)**:
  1. **Grid (`#s1-grid`)**: Code-built SVG `72px` square grid (`x = 180..684`, `y = 277..925`) with `2.3px` intersection dots and radial fade mask centered at `(420, 580)`.
  2. **Lightbulb (`#s1-bulb`)**: Cutout (`382 × 601`) translated from world center `(190.8, 689.4)` (`scale 1.675`, `0°` relative to `f000` tilt) to `(44, 712)` (`scale 1.78`, rotated `+15.0°` upright) with `power4.out` easing (`0.00s – 1.36s`), CSS `drop-shadow(16px 20px 18px rgba(45,32,22,0.24))`.
  3. **Bottom Badge (`#s1-badge`)**: Code-built SVG at `(324, 1110)`, `220 × 36px` (4-quadrant registration mark + `HD` dark pill + micro-text box + `4K` circle).
  4. **Barcode (`#s1-barcode`)**: Code-built SVG of 21 vertical bars at `(440, 168)`, `160 × 70px` with `blur(0.55px)` and soft drop shadow.
  5. **Typography (`#s1-text`)**: `Inter` local font (`#161414` dark, `#EA2429` red), word-by-word fade + `blur(3.5px → 0)` + slight upward slide:
     - `"You’ve"` (`47px`, `500`): `0.08s – 0.36s` (`f002 – f009`)
     - `"got"` (`47px`, `500`): `0.20s – 0.44s` (`f005 – f011`)
     - `"the"` (`47px`, `500`): `0.40s – 0.64s` (`f010 – f016`)
     - `"ideas"` (`88px`, `700`, `#EA2429`): `0.62s – 0.88s` (`f016 – f022`)
     - `"and"` (`66px`, `500`): `0.86s – 1.08s` (`f022 – f027`)
     - `"content"` (`105px`, `700`, `#EA2429`): `1.10s – 1.32s` (`f028 – f033`)
  6. **Blue Butterfly (`#s1-butterfly-wrap`)**: Flies along keyframed curve from `(220, 725)` at `0.08s` to `(594, 608)` on top of `"nt"` in `"content"` at `1.36s`, oscillating wing scale (`cos(24t)`) and alternating glide/open wing poses.
  7. **Transition 1 — Strobe Flicker (`1.44s – 1.60s` / `f036 – f040`)**: Black overlay `#s1-strobe` pulses `0.52` (`f036`) → `1.0` black (`f037`) → `0.52` (`f038`) → `0.0` bright (`f039`) → `0.72` (`f040`), then hard cut to Scene 2 at `1.64s` (`f041`).

### Scene 2 — Suited Figure & "But your growth? / still stuck" (`1.64s – 3.16s` / `f041 – f079`)
- **Background**: Deep black `#030303`.
- **Camera (`#s2-cam`)**: Zooms in around `(360, 640)` from `scale = 0.567` (`1.64s`) → `0.900` (`2.00s`) → `1.000` (`3.16s`).
- **Layer Order (back to front)**:
  1. **Collar Grid (`#s2-grid`)**: Faint code-built SVG `72px` grid (`rgba(255,255,255,0.055)`) behind neck/shoulders.
  2. **Halftone Suit Torso (`#s2-suit`)**: Cutout (`606 × 558`) placed at `(39, 508)`, `641 × 590px`, masked at bottom with linear fade.
  3. **White Head Glow & Circle (`#s2-head-glow`, `#s2-head`)**: Code-built radial white glow + `412 × 412px` (`r = 206px`) `#FFFFFF` circle centered at `(360, 340)`.
  4. **Head Text (`#s2-head-text`)**:
     - `"But"` (`76px`, `500`, `#2B2B2B`): fades in `1.66s – 1.84s` (`f042 – f046`)
     - `"your"` (`76px`, `500`, `#2B2B2B`): fades in `1.86s – 2.04s` (`f047 – f051`)
     - `"growth?"` (`90px`, `700`, `#EB252B` + `?` `#2B2B2B`): fades in `2.06s – 2.34s` (`f052 – f059`)
  5. **Bottom Text (`#s2-bottom-text`)**: Fixed foreground at `y = 964px`, `#FFFFFF` `114px` `700` with white glow:
     - `"still"`: fades + slides up `2.44s – 2.64s` (`f061 – f066`)
     - `"stuck"`: fades + slides up `2.64s – 2.84s` (`f066 – f071`)

### Scene 3 — Black Typographic Beats (`3.20s – 4.84s` / `f080 – f121`)
- **3.20s (`f080`)**: 1-frame black transition dip.
- **Part 3A (`3.24s – 4.04s` / `f081 – f101`)**:
  - Subtle radial white & red ambient glows on `#030303`.
  - `"Because"` (`48px`, `500`, `#FFFFFF`, white text-shadow): appears `3.22s`, bounces up (`+30px → -17px → 0px`, `3.22s – 3.60s`).
  - `"content"` (`79px`, `700`, `#F01619`, red text-shadow): appears `3.30s`, bounces up (`+30px → -17px → 0px`, `3.30s – 3.68s`).
- **4.08s (`f102`)**: 1-frame black transition dip.
- **Part 3B (`4.12s – 4.84s` / `f103 – f121`)**:
  - `"without"` (`64px`, `500`, `#FFFFFF`): appears `4.10s`, bounces up (`4.10s – 4.48s`).
  - `"an"` (`58px`, `400`, `#FFFFFF`): appears `4.18s` slightly low, bounces up onto line 1 (`4.18s – 4.56s`).
  - `"audience"` (`100px`, `700`, `#F01619`, red text-shadow): appears `4.26s`, overshoots upward (`+34px → -26px` at `4.41s`), settles to `0px` (`4.64s`).
  - `4.74s – 4.86s`: subtle anticipation scale (`1.00 → 1.065`) before hard cut.

### Scene 4 Tail (`4.88s – 4.96s` / `f122 – f124`)
- Hard cut at `4.88s` (`f122`) to `#FCF9F4`.
- Center clown (`#s4-clown-center`) scales `0.78 → 1.01` at `(365, 650)`; faded corner clowns at top-right and bottom-left (`opacity ~0.24`); faint grey `"is"` (`38px`, `#C7C5C1`) fades in at `(192, 538)` around `4.96s` (`f124`).

---

## 3. Asset Provenance & Extraction Methods

All backgrounds, grids, barcode, metadata badge, glowing head circle, strobe transitions, glows, and typography are generated in code (`HTML / CSS / SVG / GSAP`) using open-source `Inter` (`@fontsource/inter`). Four non-geometric raster/photographic objects were extracted as transparent PNG cutouts:

| Asset | Source Frame | Extraction Method |
|---|---|---|
| `assets/cutouts/bulb.png` (`382×601`) | `f_0000.png` (`0.00s`) | Color/luminance segmentation separating glass & metal screw base from cream `#FDF6EF` background, flood-filling internal glass highlights, excluding nearby registration target, and eroding `1px` + Gaussian feathering (`0.8px`) on outer contour. |
| `assets/cutouts/butterfly.png` (`89×82`) | `f_0028.png` (`1.12s`) | Chromatic blue-minus-red (`B - R > 20`) mask dilated to preserve black wingtips & thorax, clipped on left to exclude letter `"d"`, soft alpha ramp on edge. |
| `assets/cutouts/butterfly_glide.png` (`64×56`) | `f_0016.png` (`0.64s`) | Same chromatic blue-minus-red + background distance keying from mid-flight gliding pose. |
| `assets/cutouts/suit.png` (`606×558`) | `f_0060.png` (`2.40s`) | Extracted prior to `"still stuck"` appearance (`f061`); luminance ramp above `#030303` black, clipped cleanly along shoulder slope & inside `r = 191px` head circle so code-drawn white head overlaps seamlessly, with soft bottom/side vignette fade. |
| `assets/cutouts/clown.png` (`234×222`) | `f_0124.png` (`4.96s`) | Isolated center emoji on `#FCF9F4` background using Euclidean color distance (`>14`), morphological close + interior flood-fill + `0.8px` Gaussian edge alpha. |

---

## 4. Similarity & Remaining Differences (Honest Audit)

- **Timing & Scene Cuts**:
  - Word appearance onset, strobe flicker frames (`f036–f040`), Scene 2 cut (`f041` / `1.64s`), Scene 3 black dips (`f080` / `3.20s`, `f102` / `4.08s`), and Scene 4 cut (`f122` / `4.88s`) are aligned within `±1 frame` (`0.04s`) of the reference.
- **Remaining Visual Differences**:
  1. **Font family**: Reference uses a commercial neo-grotesque (likely Helvetica Neue / SF Pro Display); reconstruction uses free open-source `Inter` (`@fontsource/inter`). Subtle glyph shape differences exist on characters like `'t'`, `'y'`, `'a'`, and `'?'`, and kerning widths differ by a few pixels on `"content"` and `"still stuck"`.
  2. **Butterfly 3D wing deformation**: Reference uses a full 3D/frame-animated morpho butterfly with continuous perspective foreshortening across all flap phases; reconstruction approximates wing beats in code by alternating `butterfly_glide.png` and `butterfly.png` with 2D `scaleX` compression and body rotation.
  3. **Scene 1 lightbulb drop shadow & glass transparency**: In the reference, the lightbulb glass is slightly semi-transparent over the faint background grid and has a wider soft directional shadow; in the reconstruction, the cutout is opaque with a uniform CSS `drop-shadow`.
  4. **Glow & motion-blur character**: Reference uses optical/After Effects directional motion blur and additive bloom on `"still stuck"`, `"Because content"`, and `"without an audience"`; reconstruction approximates this via CSS `filter: blur(...)` during transitions and layered `text-shadow` + radial gradients.
