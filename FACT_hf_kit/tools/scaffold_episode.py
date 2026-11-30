#!/usr/bin/env python3
"""Scaffold a new FACT v7 HyperFrames episode pre-wired with Smooth 30fps + Tactile 12fps helpers."""
import argparse
import json
from pathlib import Path


HYPERFRAMES_JSON = {
    "$schema": "https://hyperframes.heygen.com/schema/hyperframes.json",
    "registry": "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry",
    "paths": {
        "blocks": "compositions",
        "components": "compositions/components",
        "assets": "assets",
    },
    "media": {"autoProxy": True},
    "authoringSkill": "hyperframes",
}


INDEX_TEMPLATE = """<!doctype html>
<html
  lang="id"
  data-composition-variables='[
    {{"id":"brand","type":"string","label":"Brand","default":"FACT"}},
    {{"id":"episodeTag","type":"string","label":"Episode Tag","default":"{tag}"}},
    {{"id":"creamBg","type":"color","label":"Cream Paper","default":"#F4EFE4"}},
    {{"id":"darkBg","type":"color","label":"Darkroom","default":"#0A0B0F"}},
    {{"id":"accentOrange","type":"color","label":"FACT Orange","default":"#FF6B35"}}
  ]'
>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>{slug} — FACT v7</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      :root {{
        --creamBg: #F4EFE4;
        --darkBg: #0A0B0F;
        --accentOrange: #FF6B35;
      }}
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{
        width: 1080px;
        height: 1920px;
        overflow: hidden;
        background: var(--darkBg);
        font-family: "Inter", sans-serif;
        -webkit-font-smoothing: antialiased;
      }}
      #root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; }}
      .scene-host {{ position: absolute; inset: 0; width: 1080px; height: 1920px; }}
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="{duration}"
      data-width="1080"
      data-height="1920"
      data-fps="30"
    >
      <div
        id="scene1-hook"
        class="clip scene-host"
        style="z-index: 1"
        data-composition-id="scene1-hook"
        data-composition-src="compositions/scene1_hook.html"
        data-start="0"
        data-duration="5.0"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="1080"
        data-height="1920"
      ></div>

      <!-- Add scene2, scene3, scene4 hosts synced to assets/audio/audio_map.json -->

      <audio
        id="vo-track"
        class="clip"
        src="assets/audio/vo_trimmed.wav"
        data-start="0"
        data-duration="{duration}"
        data-volume="1"
        data-track-index="4"
      ></audio>

      <audio
        id="bgm-track"
        class="clip"
        src="assets/audio/bgm.mp3"
        data-start="0"
        data-duration="{duration}"
        data-volume="0.13"
        data-fade-in="0.12"
        data-fade-out="0.12"
        data-track-index="5"
      ></audio>

      <audio
        id="sfx-track"
        class="clip"
        src="assets/audio/sfx_layer.wav"
        data-start="0"
        data-duration="{duration}"
        data-volume="0.9"
        data-track-index="6"
      ></audio>
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
"""


SCENE1_TEMPLATE = """<template>
  <style>
    #root {{
      position: absolute;
      inset: 0;
      overflow: hidden;
      font-family: "Inter", sans-serif;
    }}
    /* Subtle archival dot-paper grain (Cream or Obsidian) */
    .bg-cream {{
      position: absolute;
      inset: 0;
      background-color: #F4EFE4;
      background-image: radial-gradient(rgba(18, 19, 25, 0.055) 1px, transparent 1px);
      background-size: 28px 28px;
    }}
    .header {{
      position: absolute;
      top: 184px;
      left: 88px;
      right: 112px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 18px;
      border-bottom: 1.5px solid rgba(18, 19, 25, 0.14);
    }}
    .brand {{
      font-weight: 900;
      font-size: 32px;
      letter-spacing: -0.04em;
      color: #121319;
    }}
    .brand-dot {{ color: #C4380B; }}
    .tag {{
      font-family: "Space Mono", monospace;
      font-size: 30px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #4E4B46;
    }}
    .hero {{
      position: absolute;
      top: 290px;
      left: 88px;
      width: 880px;
    }}
    .kicker {{
      font-family: "EB Garamond", serif;
      font-style: italic;
      font-size: 52px;
      color: #4E4B46;
      margin-bottom: 14px;
    }}
    .headline {{
      font-weight: 900;
      font-size: 88px;
      line-height: 1.04;
      letter-spacing: -0.045em;
      color: #121319;
    }}
    .stamp {{
      display: inline-block;
      margin-top: 28px;
      padding: 10px 24px;
      border-radius: 10px;
      background: #C4380B;
      color: #FFFFFF;
      font-family: "Space Mono", monospace;
      font-size: 32px;
      font-weight: 700;
      letter-spacing: 0.05em;
    }}
  </style>

  <div id="root" data-composition-id="scene1-hook" data-width="1080" data-height="1920">
    <div id="s1-bg" class="bg-cream" data-hook-progressive="true" data-layout-ignore></div>
    <div class="header">
      <div class="brand">FACT<span class="brand-dot">.</span></div>
      <div class="tag">{tag}</div>
    </div>
    <div class="hero">
      <div id="s1-kicker" class="kicker">Judul pembuka konflik</div>
      <div id="s1-headline" class="headline">Ganti dengan hook tajam 4–6 kata.</div>
      <div id="s1-stamp" class="stamp">AKSEN TACTILE 12FPS</div>
    </div>
  </div>

  <script>
    // Opening 0-3s: slow zoom on visual + progressive VO-synced text reveal (never full static text at t=0)
    gsap.set("#s1-bg", {{ scale: 1.0 }});
    gsap.set("#s1-kicker", {{ opacity: 0, y: 16 }});
    gsap.set("#s1-headline", {{ opacity: 0, y: 24 }});
    gsap.set("#s1-stamp", {{ opacity: 0, scale: 1.2, rotation: -3 }});

    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#s1-bg", {{ scale: 1.0 }}, {{ scale: 1.12, duration: 5.0, ease: "none" }}, 0.0);
    tl.fromTo("#s1-kicker", {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, 0.12);
    tl.fromTo("#s1-headline", {{ opacity: 0, y: 24 }}, {{ opacity: 1, y: 0, duration: 0.34, ease: "power2.out" }}, 0.65);
    // Example tactile stamp snap (steps(4) = crisp 12fps feel over 0.30s)
    tl.to("#s1-stamp", {{ opacity: 1, scale: 1, rotation: -1.2, duration: 0.30, ease: "steps(4)" }}, 1.45);

    window.__timelines["scene1-hook"] = tl;
    tl.seek(0);
  </script>
</template>
"""


def main():
    ap = argparse.ArgumentParser(description="Scaffold a FACT v7 HyperFrames episode.")
    ap.add_argument("--ep", required=True, help="Target episode folder, e.g. FACT_FINANCE_021")
    ap.add_argument("--tag", required=True, help='Header tag, e.g. "FINANCE / 021"')
    ap.add_argument("--duration", type=float, default=24.0, help="Initial root data-duration in seconds")
    args = ap.parse_args()

    ep = Path(args.ep)
    (ep / "compositions").mkdir(parents=True, exist_ok=True)
    (ep / "assets" / "audio").mkdir(parents=True, exist_ok=True)
    (ep / "assets" / "images").mkdir(parents=True, exist_ok=True)
    (ep / "output").mkdir(parents=True, exist_ok=True)

    (ep / "hyperframes.json").write_text(json.dumps(HYPERFRAMES_JSON, indent=2) + "\n", encoding="utf-8")
    pkg = {
        "name": ep.name.lower(),
        "private": True,
        "type": "module",
        "scripts": {
            "dev": "npx --yes hyperframes preview",
            "check": "npx --yes hyperframes check",
            "render": f"npx --yes hyperframes render --quality delivery -o output/{ep.name}.mp4",
        },
    }
    (ep / "package.json").write_text(json.dumps(pkg, indent=2) + "\n", encoding="utf-8")
    (ep / "index.html").write_text(
        INDEX_TEMPLATE.format(slug=ep.name, tag=args.tag, duration=args.duration),
        encoding="utf-8",
    )
    (ep / "compositions" / "scene1_hook.html").write_text(
        SCENE1_TEMPLATE.format(tag=args.tag),
        encoding="utf-8",
    )
    sfx_template = {
        "duration": args.duration,
        "cues": [
            {"time": 0.83, "kind": "stamp", "amp": 0.22, "note": "1 frame after tactile stamp lands"},
        ],
    }
    (ep / "sfx_cues.json").write_text(json.dumps(sfx_template, indent=2) + "\n", encoding="utf-8")
    print(f"Scaffolded FACT v7 episode -> {ep}/")


if __name__ == "__main__":
    main()
