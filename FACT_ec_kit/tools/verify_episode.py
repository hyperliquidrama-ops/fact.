#!/usr/bin/env python3
"""Automated Anti-Regression & Growth Guardrail Verifier for FACT v6 EffectCraft Episodes.

Run before final render to ensure Muse / any agent strictly obeys AGENTS.md rules:
  python3 FACT_ec_kit/tools/verify_episode.py --ep <EP_DIR> [--stage pre-render|final] [--allow-long]
"""
import argparse
import json
import re
import sys
from pathlib import Path


def _extract_jsx_duration(src: str):
    m = re.search(r'\bvar\s+DUR\s*=\s*([0-9]+(?:\.[0-9]+)?)', src)
    return float(m.group(1)) if m else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--ep', required=True, help='Episode directory, e.g. FACT_TECH_009')
    ap.add_argument('--stage', choices=['pre-render', 'final'], default='pre-render')
    ap.add_argument('--allow-long', action='store_true', help='Allow duration > 28s when topic explicitly requires it')
    args = ap.parse_args()

    ep = Path(args.ep)
    errors = []
    warnings = []

    # 1. Check bespoke visual assets (v6 Hybrid: clean cutouts, UI mockups, and/or stickers — min 4 distinct assets)
    props_dir = ep / 'assets' / 'props'
    ui_dir = ep / 'assets' / 'ui'
    clean_props = sorted(
        p for p in (props_dir.glob('*.png') if props_dir.exists() else [])
        if not p.name.endswith('-sticker.png') and p.name != 'cutouts_verify.png'
    )
    stickers = sorted(props_dir.glob('*-sticker.png')) if props_dir.exists() else []
    ui_cards = sorted(ui_dir.glob('*.png')) if ui_dir.exists() else []

    # Deduplicate prop stems so a prop having both <stem>.png and <stem>-sticker.png counts once
    prop_stems = {p.stem for p in clean_props} | {p.stem.removesuffix('-sticker') for p in stickers}
    total_visual_assets = len(prop_stems) + len(ui_cards)
    if total_visual_assets < 4:
        errors.append(
            f'Visual asset violation: found {total_visual_assets} distinct assets '
            f'({len(prop_stems)} props + {len(ui_cards)} UI cards; minimum 4 required).'
        )
    if prop_stems and not (props_dir / 'cutouts_verify.png').exists():
        warnings.append(f'Missing {props_dir / "cutouts_verify.png"} visual cutout verification sheet.')

    # 2. Check tactile paper backgrounds
    for tex in ['paper-cream.png', 'paper-dark.png']:
        if not (ep / 'assets' / tex).exists():
            errors.append(f'Missing tactile paper texture: {ep / "assets" / tex} (run make_tactile_kit.py).')

    # 3. Check EffectCraft episode script (pacing, duration sweet spot, CPU safety, v6/v5 craft)
    jsx_files = sorted(ep.glob('*.jsx'))
    if not jsx_files:
        errors.append(f'No EffectCraft .jsx script found in {ep}.')
    else:
        src = jsx_files[-1].read_text(encoding='utf-8')
        comps = re.findall(r'addComp\s*\(', src)
        if len(comps) < 6:  # at least 5 scene pre-comps + 1 Main comp (fits crisp 22-26s v6 pacing)
            errors.append(f'Pacing violation: only {len(comps)} addComp() calls in {jsx_files[-1].name} (need >= 5 scenes + Main).')
        if 'ec.blur.cameralens' in src:
            errors.append('CPU-safety violation: ec.blur.cameralens found (slow on Muse VM CPU; use ec.blur.gaussian instead).')

        dur = _extract_jsx_duration(src)
        if dur is not None and dur > 28.0 and not args.allow_long:
            warnings.append(
                f'v6 Growth Duration Warning: DUR={dur:.1f}s exceeds 22-26s sweet spot (data shows 23-26s hits 88-93% APV vs 47-59% at 34s+). '
                f'Trim dead air or pass --allow-long if justified.'
            )

        has_motion = any(fn in src for fn in ('addRostrumDrop', 'addHeroFocus', 'addStateSwitch', 'addStopMotionSeq'))
        if not has_motion:
            warnings.append('No EC.addRostrumDrop / addHeroFocus / addStateSwitch found — visuals may feel static.')
        if 'add3DCamera' not in src:
            warnings.append('No EC.add3DCamera found — consider using 3D camera push/parallax for depth.')
        if 'addFilmLook' not in src:
            warnings.append('No EC.addFilmLook found — missing global film grain & rostrum vignette.')

    # 4. Check episode-specific SFX cues
    cues_file = ep / 'sfx_cues.json'
    if cues_file.exists():
        cues = json.loads(cues_file.read_text(encoding='utf-8')).get('cues', [])
        if len(cues) < 6:
            warnings.append(f'sfx_cues.json only has {len(cues)} cues (recommended >= 8 synced to scene cuts & state switches).')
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

    print(f'=== FACT v6 Guardrail Check ({ep}, stage={args.stage}) ===')
    print(f'  Assets: {len(prop_stems)} props ({len(clean_props)} clean, {len(stickers)} sticker) + {len(ui_cards)} UI cards')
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
