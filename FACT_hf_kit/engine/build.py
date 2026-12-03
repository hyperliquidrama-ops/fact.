#!/usr/bin/env python3
"""FACT v8 Vertical Shot-Engine Compiler (shots.py + words_trimmed.json -> HyperFrames project).

Supports BOTH:
  - style="cinema" (DEFAULT recommended — Cinema-Collage Editorial with real physical textures,
    global 12fps 35mm film grain overlay, physical transitions, and quiet EB Garamond serif)
  - style="editorial" (legacy graphic kinds in kinds.py)

Compile-time Visual Pacing Guardrails (v8.1):
  1. Opening 0-3s slow zoom-in + progressive VO-rhythmic text reveal (never full static text at t=0)
  2. Anti-duplicate asset validation on collage/Polaroid scenes (every slot must use unique photo/icon/diagram)
  3. Max 1 plain-text slide per episode; remaining scenes must show visual object, chart/diagram, photo, or evidence clipping
  4. Seamless loop end trimming: total render duration stops tightly at VO completion (default tail_hold=0.0s)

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

from cinema_kinds import (  # noqa: E402
    CINEMA_REGISTRY,
    is_plain_text_shot,
    normalize_collage_slots,
    render_cinema_shot_html,
    render_grain_overlay_html,
    validate_unique_collage_slots,
)
from kinds import render_shot_html  # noqa: E402
from theme import CANVAS_H, CANVAS_W, FPS  # noqa: E402


MAX_PLAIN_TEXT_SLIDES = 1
MAX_SEAMLESS_TAIL_S = 0.20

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


def infer_vo_duration(ep: Path, words: list, meta: dict) -> float:
    if meta.get("vo_duration"):
        return float(meta["vo_duration"])
    audio_map_path = ep / "assets" / "audio" / "audio_map.json"
    if audio_map_path.exists():
        try:
            am = json.loads(audio_map_path.read_text(encoding="utf-8"))
            if am.get("trimmedDuration"):
                return float(am["trimmedDuration"])
        except Exception:
            pass
    if words:
        return float(words[-1]["end"]) + 0.04
    return 0.0


def validate_shots_spec(shots: list, meta: dict, ep: Path, vo_dur: float, total_dur: float) -> dict:
    """Enforce v8.2 visual pacing & anti-slop guardrails at compile time.

    Returns dict mapping shot idx -> list of collage slot asset keys (if collage shot).
    Raises ValueError on any guardrail violation.
    """
    errors = []
    collage_assets = {}
    plain_text_shots = []

    for idx, s in enumerate(shots):
        k = idx + 1
        kind = s.get("kind", "")

        # 0. v8.3 Frame-0 stop-scroll & <2.5s opening beat validation
        if idx == 0 and kind == "cinema_hook" and s.get("cover_style", "editorial_cover") != "whisper_serif":
            if not str(s.get("anchor", "")).strip():
                errors.append(
                    "Shot #01 (cinema_hook): missing Frame-0 stop-scroll `anchor` (e.g. 'BI RATE NAIK 6%,'). "
                    "Add `anchor` (2-4 bold Inter words) + `kicker` for 0.3s muted legibility, "
                    "or explicitly set `cover_style='whisper_serif'`."
                )
        elif idx == 0 and kind == "bright_cover":
            if not str(s.get("anchor", "")).strip() or not str(s.get("hero", "")).strip():
                errors.append(
                    "Shot #01 (bright_cover): requires non-empty `anchor` and `hero` for Frame-0 stop-scroll legibility."
                )
            if not any(s.get(k_opt) for k_opt in ("photo", "icon", "diagram")):
                errors.append(
                    "Shot #01 (bright_cover): requires one primary visual (`photo`, `icon`, or `diagram`)."
                )
        elif idx == 0 and kind == "split_cover":
            if not str(s.get("anchor", "")).strip() or not str(s.get("hero", "")).strip():
                errors.append(
                    "Shot #01 (split_cover): requires non-empty `anchor` and `hero`."
                )
            for side in ("left", "right"):
                spec_side = s.get(side)
                if not isinstance(spec_side, (tuple, list)) or len(spec_side) < 2 or not str(spec_side[0]).strip() or not str(spec_side[1]).strip():
                    errors.append(
                        f"Shot #01 (split_cover): `{side}` must be a 2-3 item tuple/list `(label, value, sub)`."
                    )

        if idx == 0 and kind in ("bright_cover", "split_cover", "cinema_hook"):
            raw_beat_at = s.get("beat_at")
            if isinstance(raw_beat_at, (int, float)) and float(raw_beat_at) > 2.50:
                errors.append(
                    f"Shot #01 ({kind}): `beat_at` ({float(raw_beat_at):.2f}s) exceeds 2.50s v8.3 fast-beat limit."
                )

        # 1. Anti-aset kembar validation for collage / Polaroid scenes (including SHA-256 content check)
        if kind in ("newspaper_collage", "gallery_strip"):
            try:
                slots = normalize_collage_slots(s, kind, expected_count=4 if kind == "newspaper_collage" else None)
                keys = validate_unique_collage_slots(slots, kind, ep_dir=ep)
                collage_assets[idx] = keys
            except ValueError as exc:
                errors.append(f"Shot #{k:02d} ({kind}): {exc}")

        # 2. Max 1 plain-text slide per episode
        if is_plain_text_shot(s):
            plain_text_shots.append(f"S{k:02d}:{kind}")

    if len(plain_text_shots) > MAX_PLAIN_TEXT_SLIDES:
        errors.append(
            f"Plain-text slide cap exceeded: found {len(plain_text_shots)} plain-text scenes ({', '.join(plain_text_shots)}), "
            f"max allowed is {MAX_PLAIN_TEXT_SLIDES}. Replace extras with a visual object (`phone_desk`, `hands_metaphor`), "
            f"chart/diagram (`cutting_mat_compare`, `diagram_board`), photo (`photo_subtitle`, `newspaper_collage`), "
            f"or headline/document clipping (`headline_evidence`, `cutting_mat_dossier`), or add a visual prop to `spotlight_finale`."
        )

    # 3. Seamless loop check: no dead silent tail after VO finishes
    seamless_loop = bool(meta.get("seamless_loop", True))
    if seamless_loop and vo_dur > 0 and (total_dur - vo_dur) > MAX_SEAMLESS_TAIL_S:
        errors.append(
            f"Seamless-loop violation: duration ({total_dur:.2f}s) exceeds vo_duration ({vo_dur:.2f}s) by "
            f"{total_dur - vo_dur:.2f}s (max allowed tail is {MAX_SEAMLESS_TAIL_S:.2f}s). "
            f"Omit `duration` (or set `duration = vo_duration`) so render ends cleanly when VO finishes."
        )

    if errors:
        raise ValueError("FACT v8.2 build guardrail failure:\n  - " + "\n  - ".join(errors))

    return collage_assets


def resolve_timeline(shots: list, words: list, meta: dict, ep: Path) -> tuple:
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

    vo_dur = infer_vo_duration(ep, words, meta)
    # Seamless loop default: trim dead tail right at VO finish (tail_hold = 0.0s)
    tail_hold = float(meta.get("tail_hold", 0.0))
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
    title = meta.get("title", ep_name)
    bgm_vol = meta.get("bgm_volume", 0.14)
    sfx_vol = meta.get("sfx_volume", 0.90)
    seamless_loop = bool(meta.get("seamless_loop", True))
    bgm_fade_in = 0.12 if seamless_loop else 0.30
    bgm_fade_out = 0.12 if seamless_loop else 1.20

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

      <audio id="vo-track" class="clip" src="assets/audio/vo_trimmed.wav" data-start="0" data-duration="{min(vo_dur, total_dur):.2f}" data-volume="1" data-track-index="4"></audio>
      <audio id="bgm-track" class="clip" src="assets/audio/bgm.mp3" data-start="0" data-duration="{total_dur:.2f}" data-volume="{bgm_vol}" data-fade-in="{bgm_fade_in:.2f}" data-fade-out="{bgm_fade_out:.2f}" data-track-index="5"></audio>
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
    resolved, vo_dur, total_dur = resolve_timeline(shots, words, meta, ep)

    # Enforce v8.1 compile-time guardrails (anti-duplicate collage, max 1 plain-text slide, seamless loop)
    try:
        collage_assets = validate_shots_spec(shots, meta, ep, vo_dur, total_dur)
    except ValueError as exc:
        print(f"FAIL: {exc}")
        sys.exit(1)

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
            t_abs = item["t"] + lt + 0.03
            if t_abs < total_dur - 0.08:
                all_sfx.append((t_abs, skind, amp, f"S{k:02d}: {note}"))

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
        st_entry = {
            "k": f"{k:02d}",
            "kind": kind,
            "t": item["t"],
            "e": item["e"],
            "d": item["d"],
            "at": s.get("at", ""),
            "spoken": item["spoken"],
            "plain_text": is_plain_text_shot(s),
        }
        if item["idx"] == 0:
            m_beat = re.search(r'data-s01-beat-at="([0-9.]+)"', html_doc)
            if m_beat:
                st_entry["s01_beat_at"] = float(m_beat.group(1))
            if item["d"] > 4.8:
                warnings.append(
                    f"Shot #01 ({kind}) lasts {item['d']:.2f}s (> 4.8s) — consider moving Shot #02 earlier or adding a second visual beat."
                )
        if item["idx"] in collage_assets:
            st_entry["slot_assets"] = collage_assets[item["idx"]]
        shot_times.append(st_entry)

    if enable_grain:
        (comp_dir / "film_grain.html").write_text(render_grain_overlay_html(total_dur, fps_grain=12), encoding="utf-8")

    (ep / "index.html").write_text(build_index_html(ep.name, meta, scene_entries, vo_dur, total_dur, enable_grain), encoding="utf-8")
    (ep / "hyperframes.json").write_text(json.dumps(HYPERFRAMES_JSON, indent=2) + "\n", encoding="utf-8")
    pkg = {"name": ep.name.lower(), "private": True, "type": "module"}
    (ep / "package.json").write_text(json.dumps(pkg, indent=2) + "\n", encoding="utf-8")
    (ep / "shot_times.json").write_text(json.dumps(shot_times, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    sfx_payload = {"duration": total_dur, "cues": space_sfx(all_sfx, min_gap=0.35)}
    (ep / "sfx_cues.json").write_text(json.dumps(sfx_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    plain_cnt = sum(1 for st in shot_times if st["plain_text"])
    print(
        f"Built {len(scene_entries)} shots (v8.3 {style}, grain={'on' if enable_grain else 'off'}, "
        f"plain_text={plain_cnt}/{MAX_PLAIN_TEXT_SLIDES}, vo={vo_dur:.2f}s, loop_dur={total_dur:.2f}s) "
        f"-> {ep.name}/ ({len(sfx_payload['cues'])} SFX cues)"
    )
    for st in shot_times:
        pt_tag = " [PLAIN]" if st["plain_text"] else ""
        print(f"  [{st['k']}] {st['t']:5.2f}s - {st['e']:5.2f}s ({st['d']:4.2f}s)  {st['kind']:20s}{pt_tag} | {st['spoken'][:56]}")
    if warnings:
        print("\nWarnings:")
        for w in warnings:
            print(f"  ! {w}")


if __name__ == "__main__":
    main()
