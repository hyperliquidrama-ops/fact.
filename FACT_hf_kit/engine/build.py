#!/usr/bin/env python3
"""FACT v8 Vertical Shot-Engine Compiler (shots.py + words_trimmed.json -> HyperFrames project).

Supports BOTH:
  - style="cinema" (DEFAULT recommended — Cinema-Collage Editorial with real physical textures,
    global 12fps 35mm film grain overlay, physical transitions, and quiet EB Garamond serif)
  - style="editorial" (legacy graphic kinds in kinds.py)

Usage:
  python3 FACT_hf_kit/engine/build.py <EPISODE_DIR>
"""
import argparse
import importlib.util
import json
import re
import shutil
import sys
from pathlib import Path

ENGINE_DIR = Path(__file__).resolve().parent
KIT_DIR = ENGINE_DIR.parent
TEXTURES_DIR = KIT_DIR / "textures"
if str(ENGINE_DIR) not in sys.path:
    sys.path.insert(0, str(ENGINE_DIR))

from cinema_kinds import CINEMA_REGISTRY, render_cinema_shot_html, render_grain_overlay_html  # noqa: E402
from kinds import render_shot_html  # noqa: E402
from theme import CANVAS_H, CANVAS_W, FPS  # noqa: E402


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


def norm_word(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def load_words(path: Path) -> list:
    """Supports flat word list, whisper segment list, OR {duration, segments, words} dict."""
    if not path.exists():
        return []
    raw = json.loads(path.read_text(encoding="utf-8"))
    if isinstance(raw, dict):
        if isinstance(raw.get("words"), list):
            raw = raw["words"]
        elif isinstance(raw.get("segments"), list):
            raw = raw["segments"]
        else:
            return []
    words = []
    if isinstance(raw, list):
        for item in raw:
            if "words" in item and isinstance(item["words"], list):
                for w in item["words"]:
                    txt = w.get("w") or w.get("word", "")
                    words.append({
                        "word": txt,
                        "norm": norm_word(txt),
                        "start": float(w.get("s", w.get("start", 0.0))),
                        "end": float(w.get("e", w.get("end", 0.0))),
                    })
            else:
                txt = item.get("word") or item.get("w", "")
                words.append({
                    "word": txt,
                    "norm": norm_word(txt),
                    "start": float(item.get("start", item.get("s", 0.0))),
                    "end": float(item.get("end", item.get("e", 0.0))),
                })
    return words


def find_phrase_index(words: list, phrase: str, start_idx: int = 0) -> int:
    tokens = [norm_word(t) for t in phrase.split() if norm_word(t)]
    if not tokens or not words:
        return -1
    n = len(words)
    k = len(tokens)
    for i in range(start_idx, n - k + 1):
        ok = True
        for j, tok in enumerate(tokens):
            wn = words[i + j]["norm"]
            if wn == tok or (len(tok) >= 4 and (wn.startswith(tok[:4]) or tok in wn)):
                continue
            ok = False
            break
        if ok:
            return i
    for i in range(0, min(start_idx, n - k + 1)):
        if all(words[i + j]["norm"] == tokens[j] for j in range(k)):
            return i
    return -1


def load_shots_module(path: Path):
    spec = importlib.util.spec_from_file_location("ep_shots", str(path))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def sync_textures(ep: Path):
    """Copy permanent physical textures + 35mm grain frames from FACT_hf_kit/textures/ into <EP>/assets/textures/."""
    if not TEXTURES_DIR.exists():
        return
    dst = ep / "assets" / "textures"
    dst.mkdir(parents=True, exist_ok=True)
    for item in TEXTURES_DIR.iterdir():
        target = dst / item.name
        if item.is_dir():
            if target.exists():
                shutil.rmtree(target)
            shutil.copytree(item, target)
        else:
            shutil.copy2(item, target)


def resolve_timeline(shots: list, words: list, meta: dict) -> tuple:
    resolved = []
    cursor_idx = 0
    for idx, s in enumerate(shots):
        if "at_t" in s:
            t_start = float(s["at_t"])
            w_idx = next((i for i, w in enumerate(words) if w["start"] >= t_start - 0.05), cursor_idx)
        elif idx == 0 and not s.get("at"):
            t_start = 0.0
            w_idx = 0
        else:
            phrase = s.get("at", "")
            found = find_phrase_index(words, phrase, cursor_idx)
            if found >= 0:
                t_start = 0.0 if idx == 0 else max(0.0, words[found]["start"] - float(s.get("lead_s", 0.08)))
                w_idx = found
                cursor_idx = found + 1
            else:
                raise ValueError(f"Shot #{idx + 1} ({s.get('kind')}): phrase {phrase!r} not found in words_trimmed.json (tip: pass at_t=seconds)")
        resolved.append({"idx": idx, "shot": s, "t": round(t_start, 3), "w_idx": w_idx})

    vo_dur = float(meta.get("vo_duration", 0.0))
    if not vo_dur and words:
        vo_dur = words[-1]["end"] + 0.15
    tail_hold = float(meta.get("tail_hold", 2.35))
    total_dur = round(float(meta.get("duration", vo_dur + tail_hold)), 2)

    for i, item in enumerate(resolved):
        t_end = resolved[i + 1]["t"] if i < len(resolved) - 1 else total_dur
        item["e"] = round(t_end, 3)
        item["d"] = round(max(t_end - item["t"], 0.4), 3)
        shot_words = [w for w in words if item["t"] - 0.08 <= w["start"] < item["e"] - 0.02]
        item["words"] = shot_words
        item["spoken"] = " ".join(w["word"].strip() for w in shot_words).strip()

    return resolved, round(vo_dur, 2), total_dur


def make_word_lookup(shot_words: list, shot_t: float, shot_d: float):
    def W(cue, default_local: float) -> float:
        if cue is None:
            return round(max(0.0, min(default_local, shot_d - 0.15)), 3)
        if isinstance(cue, (int, float)):
            return round(max(0.0, min(float(cue), shot_d - 0.15)), 3)
        idx = find_phrase_index(shot_words, str(cue), 0)
        if idx >= 0:
            local_t = shot_words[idx]["start"] - shot_t
            return round(max(0.0, min(local_t, shot_d - 0.18)), 3)
        return round(max(0.0, min(default_local, shot_d - 0.15)), 3)
    return W


def space_sfx(raw_cues: list, min_gap: float = 0.35) -> list:
    out = []
    last_t = -99.0
    for t, kind, amp, note in sorted(raw_cues, key=lambda x: x[0]):
        t = round(max(0.03, t), 3)
        if t - last_t >= min_gap:
            out.append({"time": t, "kind": kind, "amp": round(amp, 3), "note": note})
            last_t = t
    return out


def build_index_html(ep_name: str, meta: dict, scene_entries: list, vo_dur: float, total_dur: float, has_grain: bool) -> str:
    tag = meta.get("tag", "FACT / 001")
    title = meta.get("title", ep_name)
    bgm_vol = meta.get("bgm_volume", 0.14)
    sfx_vol = meta.get("sfx_volume", 0.90)

    hosts = []
    for entry in scene_entries:
        hosts.append(f"""      <!-- Shot {entry['k']}: {entry['kind']} ({entry['t']:.2f} - {entry['e']:.2f}s) -->
      <div
        id="{entry['comp_id']}"
        class="clip scene-host"
        style="z-index: {entry['z']}"
        data-composition-id="{entry['comp_id']}"
        data-composition-src="compositions/{entry['filename']}"
        data-start="{entry['t']:.3f}"
        data-duration="{entry['d']:.3f}"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="{CANVAS_W}"
        data-height="{CANVAS_H}"
      ></div>""")

    grain_host = ""
    if has_grain:
        grain_host = f"""
      <!-- Global 12fps 35mm analog film grain & dust overlay -->
      <div
        id="film-grain"
        class="clip scene-host"
        style="z-index: 99; pointer-events: none"
        data-composition-id="film-grain"
        data-composition-src="compositions/film_grain.html"
        data-start="0"
        data-duration="{total_dur:.2f}"
        data-track-index="2"
        data-track-kind="graphics"
        data-width="{CANVAS_W}"
        data-height="{CANVAS_H}"
        data-layout-ignore
      ></div>"""

    return f"""<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width={CANVAS_W}, height={CANVAS_H}" />
    <title>{title}</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{
        width: {CANVAS_W}px;
        height: {CANVAS_H}px;
        overflow: hidden;
        background: #0D0C0B;
        font-family: "EB Garamond", serif;
        -webkit-font-smoothing: antialiased;
      }}
      #root {{ position: relative; width: {CANVAS_W}px; height: {CANVAS_H}px; overflow: hidden; }}
      .scene-host {{ position: absolute; inset: 0; width: {CANVAS_W}px; height: {CANVAS_H}px; }}
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="{total_dur:.2f}"
      data-width="{CANVAS_W}"
      data-height="{CANVAS_H}"
      data-fps="{FPS}"
    >
{chr(10).join(hosts)}{grain_host}

      <audio id="vo-track" class="clip" src="assets/audio/vo_trimmed.wav" data-start="0" data-duration="{vo_dur:.2f}" data-volume="1" data-track-index="4"></audio>
      <audio id="bgm-track" class="clip" src="assets/audio/bgm.mp3" data-start="0" data-duration="{total_dur:.2f}" data-volume="{bgm_vol}" data-fade-in="0.3" data-fade-out="1.6" data-track-index="5"></audio>
      <audio id="sfx-track" class="clip" src="assets/audio/sfx_layer.wav" data-start="0" data-duration="{total_dur:.2f}" data-volume="{sfx_vol}" data-track-index="6"></audio>
    </div>
    <script>
      const tl = gsap.timeline({{ paused: true }});
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
"""


def main():
    ap = argparse.ArgumentParser(description="Compile FACT v8 shots.py into a HyperFrames project.")
    ap.add_argument("ep", help="Episode directory containing shots.py and words_trimmed.json")
    args = ap.parse_args()

    ep = Path(args.ep).resolve()
    shots_path = ep / "shots.py"
    if not shots_path.exists():
        print(f"FAIL: Missing {shots_path}")
        sys.exit(1)

    mod = load_shots_module(shots_path)
    meta = getattr(mod, "META", {})
    shots = getattr(mod, "SHOTS", [])
    if not shots:
        print("FAIL: shots.py must define non-empty SHOTS list")
        sys.exit(1)

    style = meta.get("style", "cinema")
    enable_grain = bool(meta.get("film_grain", style == "cinema"))
    if style == "cinema":
        sync_textures(ep)

    words_path = ep / meta.get("words_file", "words_trimmed.json")
    words = load_words(words_path)
    resolved, vo_dur, total_dur = resolve_timeline(shots, words, meta)

    comp_dir = ep / "compositions"
    comp_dir.mkdir(parents=True, exist_ok=True)
    for old in comp_dir.glob("shot_*.html"):
        old.unlink()

    tag = meta.get("tag", "FACT / 001")
    scene_entries = []
    shot_times = []
    all_sfx = []
    warnings = []

    for item in resolved:
        k = item["idx"] + 1
        s = item["shot"]
        kind = s["kind"]
        comp_id = f"shot-{k:02d}-{kind.replace('_', '-')}"
        filename = f"shot_{k:02d}_{kind}.html"
        W = make_word_lookup(item["words"], item["t"], item["d"])

        if kind in CINEMA_REGISTRY:
            html_doc, local_sfx = render_cinema_shot_html(s, comp_id, item["d"], W, item["idx"])
        else:
            html_doc, local_sfx = render_shot_html(s, comp_id, item["d"], W, tag, item["idx"])

        (comp_dir / filename).write_text(html_doc, encoding="utf-8")

        for lt, skind, amp, note in local_sfx:
            all_sfx.append((item["t"] + lt + 0.03, skind, amp, f"S{k:02d}: {note}"))

        scene_entries.append({
            "k": f"{k:02d}",
            "kind": kind,
            "comp_id": comp_id,
            "filename": filename,
            "t": item["t"],
            "e": item["e"],
            "d": item["d"],
            "z": k,
        })
        shot_times.append({
            "k": f"{k:02d}",
            "kind": kind,
            "t": item["t"],
            "e": item["e"],
            "d": item["d"],
            "at": s.get("at", ""),
            "spoken": item["spoken"],
        })

    if enable_grain:
        (comp_dir / "film_grain.html").write_text(render_grain_overlay_html(total_dur, fps_grain=12), encoding="utf-8")

    (ep / "index.html").write_text(build_index_html(ep.name, meta, scene_entries, vo_dur, total_dur, enable_grain), encoding="utf-8")
    (ep / "hyperframes.json").write_text(json.dumps(HYPERFRAMES_JSON, indent=2) + "\n", encoding="utf-8")
    pkg = {"name": ep.name.lower(), "private": True, "type": "module"}
    (ep / "package.json").write_text(json.dumps(pkg, indent=2) + "\n", encoding="utf-8")
    (ep / "shot_times.json").write_text(json.dumps(shot_times, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    sfx_payload = {"duration": total_dur, "cues": space_sfx(all_sfx, min_gap=0.35)}
    (ep / "sfx_cues.json").write_text(json.dumps(sfx_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"Built {len(scene_entries)} shots ({style}, grain={'on' if enable_grain else 'off'}) -> {ep.name}/ ({total_dur:.2f}s, {len(sfx_payload['cues'])} SFX cues)")
    for st in shot_times:
        print(f"  [{st['k']}] {st['t']:5.2f}s - {st['e']:5.2f}s ({st['d']:4.2f}s)  {st['kind']:20s} | {st['spoken'][:56]}")
    if warnings:
        print("\nWarnings:")
        for w in warnings:
            print(f"  ! {w}")


if __name__ == "__main__":
    main()
