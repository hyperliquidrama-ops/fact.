# ideas/growth — 5s Visual Reconstruction Source

Deterministic HTML/CSS/SVG/GSAP + Playwright/Chromium renderer (adapted from `FACT_AI_episode01`) for the first 5.00 seconds (`720x1280`, `25 fps`, `125 frames`) of the reference video.

## Requirements (Muse VM / CPU, no GPU required)

- Node.js 20+ (tested on v24.15.0)
- FFmpeg & FFprobe
- Chromium (either system `/usr/bin/chromium`, `CHROME_PATH`, or `npx playwright install chromium`)

## Render Commands

```bash
npm ci
# If no system Chromium/Chrome is installed:
# npx playwright install chromium

# Deterministic checkpoint & seek verification:
npm run inspect

# Full 125-frame render -> output/reconstruction_5s.mp4:
npm run render

# Interactive browser preview with timeline scrubber:
npm run preview
```

Optional environment variables:
- `CHROME_PATH=/path/to/chromium` — override browser executable path.
- `OUTPUT=output/reconstruction_5s.mp4` — override output video path.
- `PORT=8126` — override local preview HTTP port.
