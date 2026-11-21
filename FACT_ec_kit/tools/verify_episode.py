#!/usr/bin/env python3
"""Automated Anti-Regression Guardrail Verifier for FACT v5 EffectCraft Episodes.

Run before final render to ensure Muse / any agent strictly obeys AGENTS.md rules:
  python3 FACT_ec_kit/tools/verify_episode.py --ep <EP_DIR> [--stage pre-render|final]
"""
import argparse
import json
import re
import sys
from pathlib import Path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ep', required=True, help='Episode directory, e.g. FACT_TECH_009')
    ap.add_argument('--stage', choices=['pre-render', 'final'], default='pre-render')
    args = ap.parse_args()

    ep = Path(args.ep)
    errors = []
    warnings = []

    # 1. Check studio macro cutout props (min 4 bespoke stickers)
    props_dir = ep / 'assets' / 'props'
    stickers = sorted(props_dir.glob('*-sticker.png')) if props_dir.exists() else []
    if len(stickers) < 4:
        errors.append(f'Anti-007/008 violation: found {len(stickers)} cutout stickers in {props_dir} (minimum 4 required).')
    if not (props_dir / 'cutouts_verify.png').exists():
        warnings.append(f'Missing {props_dir / "cutouts_verify.png"} visual cutout verification sheet.')

    # 2. Check tactile paper backgrounds
    for tex in ['paper-cream.png', 'paper-dark.png']:
        if not (ep / 'assets' / tex).exists():
            errors.append(f'Missing tactile paper texture: {ep / "assets" / tex} (run make_tactile_kit.py).')

    # 3. Check EffectCraft episode script (min 6 pre-comps, no cameralens on CPU, uses 3D/boil/shadows)
    jsx_files = sorted(ep.glob('*.jsx'))
    if not jsx_files:
        errors.append(f'No EffectCraft .jsx script found in {ep}.')
    else:
        src = jsx_files[-1].read_text(encoding='utf-8')
        comps = re.findall(r'addComp\s*\(', src)
        if len(comps) < 7:  # at least 6 scene pre-comps + 1 Main comp
            errors.append(f'Pacing violation: only {len(comps)} addComp() calls in {jsx_files[-1].name} (need >= 6 scenes + Main).')
        if 'ec.blur.cameralens' in src:
            errors.append('CPU-safety violation: ec.blur.cameralens found (slow on Muse VM CPU; use ec.blur.gaussian instead).')
        if 'addRostrumDrop' not in src:
            warnings.append('No EC.addRostrumDrop / EC.addRostrumDrop3D found — cutouts may lack stop-motion drop shadow physics.')
        if 'add3DCamera' not in src:
            warnings.append('No EC.add3DCamera found — consider using v3 3D multi-plane parallax for stronger depth.')
        if 'addLineBoil' not in src:
            warnings.append('No EC.addLineBoil found — headlines/graphics may look too flat/digital.')
        if 'addFilmLook' not in src:
            warnings.append('No EC.addFilmLook found — missing global film grain & rostrum vignette.')

    # 4. Check episode-specific SFX cues
    cues_file = ep / 'sfx_cues.json'
    if cues_file.exists():
        cues = json.loads(cues_file.read_text(encoding='utf-8')).get('cues', [])
        if len(cues) < 8:
            warnings.append(f'sfx_cues.json only has {len(cues)} cues (recommended >= 10 synced to scene cuts & stamps).')
    else:
        warnings.append('Missing sfx_cues.json (author episode-specific stop-motion foley cues).')

    # 5. Check QA visual artifacts
    out = ep / 'output'
    for req in ['qa_sheet.jpg', 'thumbnail.png', 'thumbnail-preview.png']:
        if not (out / req).exists():
            errors.append(f'Missing QA/cover artifact: {out / req} (run render_episode.py --qa).')

    # 6. Final stage checks: social MP4 + 4-platform publish_kit.md
    if args.stage == 'final':
        mp4s = list(out.glob('*_social.mp4'))
        if not mp4s:
            errors.append(f'Missing social-ready *_social.mp4 in {out}.')
        pk = out / 'publish_kit.md'
        if not pk.exists():
            errors.append(f'Missing {pk}.')
        else:
            txt = pk.read_text(encoding='utf-8').lower()
            for plat in ['twitter', 'instagram', 'tiktok', 'youtube']:
                if plat not in txt:
                    errors.append(f'publish_kit.md missing required platform section: {plat}')

    print(f'=== FACT v5 Guardrail Check ({ep}, stage={args.stage}) ===')
    for w in warnings:
        print(f'  [WARN]  {w}')
    for e in errors:
        print(f'  [ERROR] {e}')
    if not errors:
        print('  [PASS]  All hard guardrails satisfied!')
        sys.exit(0)
    else:
        print(f'  [FAIL]  {len(errors)} guardrail violation(s) must be fixed before proceeding.')
        sys.exit(1)


if __name__ == '__main__':
    main()
