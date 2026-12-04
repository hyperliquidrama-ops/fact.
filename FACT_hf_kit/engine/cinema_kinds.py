"""FACT v8 Cinema-Collage Editorial Shot Kinds (14 declarative kinds -> HyperFrames).

Built from boutique After Effects cinema-collage grammar:
  - ZERO rounded CSS UI cards, ZERO persistent dashboard headers, ZERO flat hex slides
  - Real physical surfaces (cotton paper, emerald cutting mat, vintage newspaper, museum spotlight)
  - Quiet editorial serif typography (EB Garamond) + archival typewriter + word-locked subtitles
  - Opening 0-3s slow zoom-in + progressive VO-synced text reveal (never full static text at t=0)
  - Collage/Polaroid anti-duplicate asset validation (distinct photo, icon, or diagram per slot)
  - Max 1 plain-text slide per episode enforced at compile time; rich visual/evidence kinds included
  - Seamless loop ending synchronized directly to VO completion (no dead silent tail)
  - Physical transitions between scenes (paper_wipe, zoom_in, veil, cut)
  - Global 12fps 35mm film grain overlay mounted automatically by build.py
"""
import hashlib
import html as H
import json
import re
from pathlib import Path
from typing import Callable, Dict, List, Optional, Tuple


# Plain-text slide kinds (no primary photo, physical object, chart, diagram, or evidence clipping).
# Note: `spotlight_finale` counts as plain-text ONLY when it carries no visual prop (`photo`/`icon`/`diagram`/`evidence`).
PLAIN_TEXT_BASE_KINDS = {
    "paper_intertitle",
    "spotlight_intro",
    "spotlight_contrast",
    "words",
    "quote_hl",
    "verdict_split",
    "finale",
}


def is_plain_text_shot(shot: dict) -> bool:
    """Return True if this shot renders a plain-text slide without a visual object, chart, photo, or evidence document."""
    kind = shot.get("kind", "")
    if kind in PLAIN_TEXT_BASE_KINDS:
        return not any(shot.get(k) for k in ("photo", "icon", "diagram", "evidence"))
    if kind == "spotlight_finale":
        return not any(shot.get(k) for k in ("photo", "icon", "diagram", "evidence"))
    return False


def _esc(text: str) -> str:
    return H.escape(str(text))


def _accent_span(text: str, accent_word: str, cls: str) -> str:
    raw = str(text)
    if not accent_word:
        return _esc(raw)
    i0 = raw.lower().find(accent_word.lower())
    if i0 < 0:
        return _esc(raw)
    return f'{_esc(raw[:i0])}<span class="{cls}">{_esc(raw[i0:i0+len(accent_word)])}</span>{_esc(raw[i0+len(accent_word):])}'


def _split_words(text: str) -> List[str]:
    return [w for w in str(text).strip().split() if w]


def _word_clean(word: str) -> str:
    return re.sub(r"[^a-z0-9]", "", word.lower())


def _transition_js(transition: str, root_wrap: str = "#tr-wrap") -> Tuple[List[str], List[str], List[tuple]]:
    """Return (setup_js, tl_js, sfx) for physical entrance transition on the scene container."""
    if transition == "paper_wipe":
        return (
            [f'gsap.set("{root_wrap}", {{ y: 150, opacity: 0.01 }});'],
            [f'tl.fromTo("{root_wrap}", {{ y: 150, opacity: 0.01 }}, {{ y: 0, opacity: 1, duration: 0.34, ease: "expo.out" }}, 0.0);'],
            [(0.02, "paper_land", 0.22, "paper wipe transition")],
        )
    if transition == "zoom_in":
        return (
            [f'gsap.set("{root_wrap}", {{ scale: 1.09, opacity: 0.01 }});'],
            [f'tl.fromTo("{root_wrap}", {{ scale: 1.09, opacity: 0.01 }}, {{ scale: 1.0, opacity: 1, duration: 0.28, ease: "power2.out" }}, 0.0);'],
            [(0.02, "whoosh", 0.18, "camera zoom transition")],
        )
    if transition == "veil":
        return (
            [f'gsap.set("{root_wrap}", {{ opacity: 0.01 }});'],
            [f'tl.fromTo("{root_wrap}", {{ opacity: 0.01 }}, {{ opacity: 1, duration: 0.26, ease: "power1.out" }}, 0.0);'],
            [],
        )
    return [], [], []


def _base_cinema_css(bg: str = "#0D0C0B") -> str:
    return f"""
    #root {{
      position: absolute; inset: 0; overflow: hidden;
      background: {bg}; font-family: "EB Garamond", serif;
    }}
    .tr-wrap {{
      position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden;
    }}
    .full-img {{
      position: absolute; inset: 0; width: 1080px; height: 1920px;
      object-fit: cover; display: block;
    }}
    """


# ---------------------------------------------------------------------------
# Archival Editorial SVG Icons & Mini-Diagrams for Collage/Polaroid & Props
# ---------------------------------------------------------------------------

ARCHIVE_ICONS: Dict[str, str] = {
    "phone": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1E2421"/>'
        '<rect x="116" y="20" width="108" height="170" rx="14" fill="#F2ECE0" stroke="#A62B17" stroke-width="4"/>'
        '<rect x="128" y="38" width="84" height="122" fill="#1B3F36"/>'
        '<path d="M150 98 L164 112 L192 80" fill="none" stroke="#9AE6D4" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
        '<circle cx="170" cy="175" r="5" fill="#1A1816"/>'
        '</svg>'
    ),
    "edc": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#231F1C"/>'
        '<rect x="108" y="18" width="124" height="174" rx="10" fill="#D9D2C5" stroke="#1A1816" stroke-width="4"/>'
        '<rect x="124" y="34" width="92" height="58" fill="#1C2C26" stroke="#1A1816" stroke-width="2"/>'
        '<line x1="136" y1="54" x2="196" y2="54" stroke="#E87A48" stroke-width="4"/>'
        '<line x1="136" y1="72" x2="176" y2="72" stroke="#F2ECE0" stroke-width="3"/>'
        '<g fill="#3C352E">'
        '<rect x="128" y="106" width="22" height="14" rx="2"/><rect x="159" y="106" width="22" height="14" rx="2"/><rect x="190" y="106" width="22" height="14" rx="2"/>'
        '<rect x="128" y="128" width="22" height="14" rx="2"/><rect x="159" y="128" width="22" height="14" rx="2"/><rect x="190" y="128" width="22" height="14" rx="2"/>'
        '<rect x="128" y="150" width="22" height="16" rx="2" fill="#A62B17"/><rect x="159" y="150" width="53" height="16" rx="2" fill="#1B5E4B"/>'
        '</g></svg>'
    ),
    "qris": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#F4EFE4"/>'
        '<rect x="95" y="25" width="150" height="160" fill="#FFFFFF" stroke="#1A1816" stroke-width="4"/>'
        '<rect x="112" y="42" width="38" height="38" fill="none" stroke="#1A1816" stroke-width="7"/>'
        '<rect x="123" y="53" width="16" height="16" fill="#1A1816"/>'
        '<rect x="190" y="42" width="38" height="38" fill="none" stroke="#1A1816" stroke-width="7"/>'
        '<rect x="201" y="53" width="16" height="16" fill="#1A1816"/>'
        '<rect x="112" y="122" width="38" height="38" fill="none" stroke="#1A1816" stroke-width="7"/>'
        '<rect x="123" y="133" width="16" height="16" fill="#1A1816"/>'
        '<rect x="166" y="96" width="18" height="18" fill="#A62B17"/>'
        '<rect x="192" y="102" width="16" height="16" fill="#1A1816"/>'
        '<rect x="168" y="130" width="22" height="22" fill="#1A1816"/>'
        '<rect x="204" y="134" width="22" height="22" fill="#A62B17"/>'
        '</svg>'
    ),
    "receipt": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1C2E26"/>'
        '<path d="M106 20 H234 V188 L222 178 L210 188 L198 178 L186 188 L174 178 L162 188 L150 178 L138 188 L126 178 L114 188 L106 180 Z" fill="#F4EFE4" stroke="#1A1816" stroke-width="3"/>'
        '<line x1="126" y1="50" x2="214" y2="50" stroke="#1A1816" stroke-width="5"/>'
        '<line x1="126" y1="74" x2="196" y2="74" stroke="#5A5248" stroke-width="4"/>'
        '<line x1="126" y1="96" x2="214" y2="96" stroke="#5A5248" stroke-width="4" stroke-dasharray="6 5"/>'
        '<rect x="126" y="114" width="88" height="34" fill="none" stroke="#1B5E4B" stroke-width="4"/>'
        '<path d="M150 131 L164 142 L192 121" fill="none" stroke="#1B5E4B" stroke-width="5" stroke-linecap="round"/>'
        '</svg>'
    ),
    "wifi": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1A1D22"/>'
        '<path d="M88 84 Q170 22 252 84" fill="none" stroke="#E87A48" stroke-width="10" stroke-linecap="round"/>'
        '<path d="M114 114 Q170 68 226 114" fill="none" stroke="#F2ECE0" stroke-width="10" stroke-linecap="round"/>'
        '<path d="M140 144 Q170 116 200 144" fill="none" stroke="#F2ECE0" stroke-width="10" stroke-linecap="round"/>'
        '<circle cx="170" cy="168" r="11" fill="#E87A48"/>'
        '</svg>'
    ),
    "router": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#212520"/>'
        '<line x1="108" y1="42" x2="118" y2="116" stroke="#F2ECE0" stroke-width="8" stroke-linecap="round"/>'
        '<line x1="232" y1="42" x2="222" y2="116" stroke="#F2ECE0" stroke-width="8" stroke-linecap="round"/>'
        '<rect x="76" y="114" width="188" height="54" rx="8" fill="#F2ECE0" stroke="#1A1816" stroke-width="4"/>'
        '<circle cx="110" cy="141" r="7" fill="#1B5E4B"/>'
        '<circle cx="136" cy="141" r="7" fill="#1B5E4B"/>'
        '<circle cx="162" cy="141" r="7" fill="#A62B17"/>'
        '<rect x="200" y="134" width="44" height="14" rx="3" fill="#2B241E"/>'
        '</svg>'
    ),
    "alert": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#2A1612"/>'
        '<polygon points="170,26 258,176 82,176" fill="#F4EFE4" stroke="#A62B17" stroke-width="8" stroke-linejoin="round"/>'
        '<line x1="170" y1="74" x2="170" y2="128" stroke="#A62B17" stroke-width="12" stroke-linecap="round"/>'
        '<circle cx="170" cy="152" r="8" fill="#A62B17"/>'
        '</svg>'
    ),
    "check": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#152B23"/>'
        '<circle cx="170" cy="105" r="68" fill="#F4EFE4" stroke="#1B5E4B" stroke-width="8"/>'
        '<path d="M134 106 L160 132 L210 78" fill="none" stroke="#1B5E4B" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
        '</svg>'
    ),
    "clock": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#221E1A"/>'
        '<circle cx="170" cy="105" r="68" fill="#F4EFE4" stroke="#A62B17" stroke-width="7"/>'
        '<line x1="170" y1="105" x2="170" y2="58" stroke="#1A1816" stroke-width="8" stroke-linecap="round"/>'
        '<line x1="170" y1="105" x2="210" y2="122" stroke="#A62B17" stroke-width="7" stroke-linecap="round"/>'
        '<circle cx="170" cy="105" r="7" fill="#1A1816"/>'
        '</svg>'
    ),
    "document": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1D2220"/>'
        '<path d="M104 22 H204 L236 54 V188 H104 Z" fill="#F4EFE4" stroke="#1A1816" stroke-width="4"/>'
        '<path d="M204 22 V54 H236" fill="#DDD3BF" stroke="#1A1816" stroke-width="3"/>'
        '<rect x="122" y="72" width="96" height="14" fill="#A62B17" opacity="0.28"/>'
        '<line x1="124" y1="79" x2="214" y2="79" stroke="#1A1816" stroke-width="4"/>'
        '<line x1="124" y1="108" x2="208" y2="108" stroke="#4A433B" stroke-width="4"/>'
        '<line x1="124" y1="132" x2="188" y2="132" stroke="#4A433B" stroke-width="4"/>'
        '<line x1="124" y1="156" x2="170" y2="156" stroke="#A62B17" stroke-width="5"/>'
        '</svg>'
    ),
    "shield": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1A2226"/>'
        '<path d="M170 24 L238 50 V106 C238 148 206 172 170 188 C134 172 102 148 102 106 V50 Z" fill="#F4EFE4" stroke="#1B5E4B" stroke-width="7"/>'
        '<path d="M144 106 L164 126 L202 82" fill="none" stroke="#1B5E4B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
        '</svg>'
    ),
    "globe": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#192128"/>'
        '<circle cx="170" cy="105" r="66" fill="none" stroke="#F4EFE4" stroke-width="6"/>'
        '<ellipse cx="170" cy="105" rx="30" ry="66" fill="none" stroke="#E87A48" stroke-width="5"/>'
        '<line x1="104" y1="105" x2="236" y2="105" stroke="#F4EFE4" stroke-width="5"/>'
        '<line x1="116" y1="72" x2="224" y2="72" stroke="#F4EFE4" stroke-width="4"/>'
        '<line x1="116" y1="138" x2="224" y2="138" stroke="#F4EFE4" stroke-width="4"/>'
        '</svg>'
    ),
}


ARCHIVE_DIAGRAMS: Dict[str, str] = {
    "qris_sync": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#F4EFE4"/>'
        '<rect x="24" y="54" width="92" height="102" fill="#1B3F36" stroke="#1A1816" stroke-width="3"/>'
        '<path d="M52 106 L65 118 L88 90" fill="none" stroke="#9AE6D4" stroke-width="6" stroke-linecap="round"/>'
        '<line x1="120" y1="105" x2="218" y2="105" stroke="#A62B17" stroke-width="5" stroke-dasharray="10 8"/>'
        '<circle cx="170" cy="105" r="18" fill="#A62B17"/>'
        '<text x="170" y="113" text-anchor="middle" fill="#FFFFFF" font-family="Space Mono, monospace" font-size="22" font-weight="700">!</text>'
        '<rect x="224" y="54" width="92" height="102" fill="#2A2622" stroke="#A62B17" stroke-width="3"/>'
        '<line x1="244" y1="90" x2="296" y2="90" stroke="#E87A48" stroke-width="5"/>'
        '<line x1="244" y1="114" x2="282" y2="114" stroke="#F4EFE4" stroke-width="4"/>'
        '</svg>'
    ),
    "status_check": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1A2D25"/>'
        '<rect x="34" y="32" width="272" height="44" fill="#F4EFE4" stroke="#1A1816" stroke-width="3"/>'
        '<rect x="48" y="47" width="124" height="14" fill="#1A1816"/>'
        '<rect x="246" y="42" width="44" height="24" fill="#A62B17"/>'
        '<rect x="34" y="88" width="272" height="44" fill="#F4EFE4" stroke="#1B5E4B" stroke-width="4"/>'
        '<rect x="48" y="103" width="150" height="14" fill="#1B5E4B"/>'
        '<path d="M254 110 L264 120 L282 100" fill="none" stroke="#1B5E4B" stroke-width="6" stroke-linecap="round"/>'
        '<rect x="34" y="144" width="272" height="36" fill="#2C2723" opacity="0.65"/>'
        '</svg>'
    ),
    "receipt_print": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#231F1B"/>'
        '<rect x="64" y="128" width="212" height="58" rx="6" fill="#46403A" stroke="#1A1816" stroke-width="4"/>'
        '<rect x="92" y="142" width="156" height="10" fill="#141210"/>'
        '<rect x="108" y="24" width="124" height="122" fill="#F4EFE4" stroke="#1A1816" stroke-width="3"/>'
        '<line x1="126" y1="52" x2="214" y2="52" stroke="#1A1816" stroke-width="5"/>'
        '<line x1="126" y1="74" x2="196" y2="74" stroke="#5A5248" stroke-width="4"/>'
        '<rect x="126" y="92" width="88" height="34" fill="#1B5E4B"/>'
        '<path d="M150 109 L164 120 L190 99" fill="none" stroke="#F4EFE4" stroke-width="5" stroke-linecap="round"/>'
        '</svg>'
    ),
    "signal_bars": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#18201E"/>'
        '<rect x="58" y="138" width="34" height="40" fill="#1B8F6A"/>'
        '<rect x="108" y="110" width="34" height="68" fill="#1B8F6A"/>'
        '<rect x="158" y="78" width="34" height="100" fill="#1B8F6A"/>'
        '<rect x="208" y="42" width="34" height="136" fill="#1B8F6A"/>'
        '<circle cx="278" cy="64" r="24" fill="none" stroke="#E87A48" stroke-width="6" stroke-dasharray="14 8"/>'
        '</svg>'
    ),
    "bottleneck": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#F4EFE4"/>'
        '<rect x="22" y="70" width="76" height="70" fill="#1B5E4B"/>'
        '<line x1="98" y1="105" x2="146" y2="105" stroke="#1B5E4B" stroke-width="10"/>'
        '<rect x="146" y="70" width="56" height="70" fill="#1A1816"/>'
        '<line x1="202" y1="105" x2="246" y2="105" stroke="#A62B17" stroke-width="6" stroke-dasharray="8 7"/>'
        '<path d="M214 86 L234 124 M234 86 L214 124" stroke="#A62B17" stroke-width="7" stroke-linecap="round"/>'
        '<rect x="246" y="70" width="72" height="70" fill="#A62B17" opacity="0.25" stroke="#A62B17" stroke-width="4"/>'
        '</svg>'
    ),
    "bar_compare": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#F4EFE4"/>'
        '<line x1="42" y1="170" x2="300" y2="170" stroke="#1A1816" stroke-width="4"/>'
        '<rect x="74" y="42" width="74" height="128" fill="#A62B17"/>'
        '<rect x="192" y="114" width="74" height="56" fill="#1A1816"/>'
        '</svg>'
    ),
    "flow_steps": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#1E1C1A"/>'
        '<rect x="24" y="76" width="72" height="58" fill="#F4EFE4"/>'
        '<rect x="134" y="76" width="72" height="58" fill="#E87A48"/>'
        '<rect x="244" y="76" width="72" height="58" fill="#1B5E4B"/>'
        '<path d="M98 105 H128 M208 105 H238" stroke="#F4EFE4" stroke-width="6" stroke-linecap="round"/>'
        '</svg>'
    ),
    "price_spike": (
        '<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">'
        '<rect width="340" height="210" fill="#18191D"/>'
        '<polyline points="32,162 96,154 148,130 198,64 246,42 304,142" fill="none" stroke="#E87A48" stroke-width="8" stroke-linejoin="round"/>'
        '<circle cx="246" cy="42" r="9" fill="#A62B17" stroke="#F4EFE4" stroke-width="3"/>'
        '</svg>'
    ),
}


def _file_sha256(path: Path) -> Optional[str]:
    if not path.exists() or not path.is_file():
        return None
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def normalize_collage_slots(s: dict, kind_name: str, expected_count: Optional[int] = None) -> List[dict]:
    """Normalize slot definitions for collage/Polaroid shots and forbid single shared `photo` reuse.

    Supported formats:
      - `slots=[{"label": ..., "photo": ...}, {"label": ..., "icon": ...}, {"label": ..., "diagram": ...}, ...]`
      - `clippings=[{"label": ..., "photo"|"icon"|"diagram"|"svg": ...}, ...]`
      - `clippings=["LBL1", "LBL2", ...]` + `photos=["assets/images/a.jpg", "icon:edc", "diagram:qris_sync", ...]`
      - For `gallery_strip`: `top_items=[{"tag": ..., "photo"|"icon"|"diagram": ...}]` + `bot_items=[...]`
        OR `photos=[...]` + `top_tags=[...]` + `bot_tags=[...]`
    """
    if kind_name == "gallery_strip":
        if "top_items" in s or "bot_items" in s:
            top_items = list(s.get("top_items", []))
            bot_items = list(s.get("bot_items", []))
            raw_slots = [dict(item, _row="top") for item in top_items] + [dict(item, _row="bot") for item in bot_items]
        else:
            top_tags = list(s.get("top_tags", ["#01", "#04", "#07", "#10"]))
            bot_tags = list(s.get("bot_tags", ["#06", "#09", "#12", "#15"]))
            all_tags = [(t, "top") for t in top_tags] + [(t, "bot") for t in bot_tags]
            photos = s.get("photos") or s.get("assets")
            if not photos:
                if "photo" in s:
                    raise ValueError(
                        "gallery_strip: anti-aset kembar violation — single shared `photo` is forbidden across multiple frames. "
                        "Provide distinct per-slot `top_items`/`bot_items` or `photos` list (photo path, `icon:<name>`, or `diagram:<name>`)."
                    )
                raise ValueError("gallery_strip requires `top_items`/`bot_items` or `photos` with unique visual assets per frame.")
            if len(photos) < len(all_tags):
                raise ValueError(
                    f"gallery_strip: need {len(all_tags)} distinct assets in `photos`, got {len(photos)}."
                )
            raw_slots = []
            for (tag, row), spec in zip(all_tags, photos):
                slot = _parse_asset_spec(spec)
                slot["tag"] = tag
                slot["_row"] = row
                raw_slots.append(slot)
        return raw_slots

    # newspaper_collage
    if "slots" in s:
        raw_slots = [dict(item) for item in s["slots"]]
    elif "clippings" in s and s["clippings"] and isinstance(s["clippings"][0], dict):
        raw_slots = [dict(item) for item in s["clippings"]]
    else:
        labels = list(s.get("clippings", ["ITEM 01", "ITEM 02", "ITEM 03", "ITEM 04"]))[:4]
        photos = s.get("photos") or s.get("assets")
        if not photos:
            if "photo" in s:
                raise ValueError(
                    "newspaper_collage: anti-aset kembar violation — single shared `photo` is forbidden across Polaroid slots. "
                    "Pass distinct assets per slot via `clippings=[{\"label\": ..., \"photo\"|\"icon\"|\"diagram\": ...}]` or `photos=[...]`."
                )
            raise ValueError("newspaper_collage requires distinct per-slot visual assets (`clippings` dicts, `slots`, or `photos` list).")
        if len(photos) < len(labels):
            raise ValueError(
                f"newspaper_collage: need {len(labels)} distinct assets for {len(labels)} Polaroid slots, got {len(photos)}."
            )
        raw_slots = []
        for lbl, spec in zip(labels, photos):
            slot = _parse_asset_spec(spec)
            slot["label"] = lbl
            raw_slots.append(slot)

    if expected_count is not None:
        raw_slots = raw_slots[:expected_count]
    return raw_slots


def _parse_asset_spec(spec) -> dict:
    if isinstance(spec, dict):
        return dict(spec)
    raw = str(spec).strip()
    if raw.startswith("icon:"):
        return {"icon": raw.split(":", 1)[1].strip()}
    if raw.startswith("diagram:"):
        return {"diagram": raw.split(":", 1)[1].strip()}
    return {"photo": raw}


def validate_unique_collage_slots(slots: List[dict], kind_name: str, ep_dir: Optional[Path] = None) -> List[str]:
    """Validate every slot in a collage/Polaroid scene uses a unique photo, icon, or diagram.

    Returns list of canonical asset keys if valid; raises ValueError on any duplicate or missing visual.
    """
    seen_keys: Dict[str, int] = {}
    seen_hashes: Dict[str, Tuple[int, str]] = {}
    asset_keys: List[str] = []

    for i, slot in enumerate(slots):
        if slot.get("photo"):
            norm_path = str(slot["photo"]).strip().replace("\\", "/")
            key = f"photo:{norm_path}"
            if ep_dir is not None:
                digest = _file_sha256((ep_dir / norm_path).resolve())
                if digest:
                    if digest in seen_hashes:
                        prev_i, prev_path = seen_hashes[digest]
                        raise ValueError(
                            f"{kind_name}: anti-aset kembar violation — slot #{i + 1} ({norm_path}) has identical image bytes "
                            f"to slot #{prev_i + 1} ({prev_path}). Every collage/Polaroid slot must use a different photo, icon, or diagram."
                        )
                    seen_hashes[digest] = (i, norm_path)
        elif slot.get("icon"):
            name = str(slot["icon"]).strip().lower()
            if name not in ARCHIVE_ICONS:
                raise ValueError(f"{kind_name}: unknown icon {name!r}. Valid icons: {sorted(ARCHIVE_ICONS)}")
            key = f"icon:{name}"
        elif slot.get("diagram"):
            name = str(slot["diagram"]).strip().lower()
            if name not in ARCHIVE_DIAGRAMS:
                raise ValueError(f"{kind_name}: unknown diagram {name!r}. Valid diagrams: {sorted(ARCHIVE_DIAGRAMS)}")
            key = f"diagram:{name}"
        elif slot.get("svg"):
            digest = hashlib.sha256(str(slot["svg"]).encode("utf-8")).hexdigest()[:16]
            key = f"svg:{digest}"
        else:
            raise ValueError(
                f"{kind_name}: slot #{i + 1} missing visual asset (`photo`, `icon`, `diagram`, or `svg`)."
            )

        if key in seen_keys:
            prev_i = seen_keys[key]
            raise ValueError(
                f"{kind_name}: anti-aset kembar violation — slot #{i + 1} duplicates slot #{prev_i + 1} ({key}). "
                f"Each Polaroid/collage slot MUST use a different photo, icon, or diagram."
            )
        seen_keys[key] = i
        asset_keys.append(key)

    return asset_keys


def _render_slot_visual_html(slot: dict, css_cls: str, crop: str = "50% 50%") -> str:
    if slot.get("photo"):
        pos = slot.get("object_position", crop)
        return f'<img class="{css_cls}" src="{_esc(slot["photo"])}" style="object-position:{_esc(pos)}" alt="" />'
    if slot.get("icon"):
        svg = ARCHIVE_ICONS[str(slot["icon"]).strip().lower()]
        return f'<div class="{css_cls} slot-svg">{svg}</div>'
    if slot.get("diagram"):
        svg = ARCHIVE_DIAGRAMS[str(slot["diagram"]).strip().lower()]
        return f'<div class="{css_cls} slot-svg">{svg}</div>'
    return f'<div class="{css_cls} slot-svg">{slot["svg"]}</div>'


# ---------------------------------------------------------------------------
# Shot Kinds
# ---------------------------------------------------------------------------


def kind_cinema_hook(s: dict, d: float, W: Callable, idx: int):
    """Full-bleed 35mm photo with continuous slow zoom-in + Frame-0 bold editorial cover + progressive VO-synced reveal."""
    photo = s["photo"]
    pos = s.get("object_position", "50% 56%")
    cover_style = s.get("cover_style", "editorial_cover")
    is_editorial = cover_style != "whisper_serif"
    kicker = s.get("kicker", "")
    kicker_tone = s.get("kicker_tone", "crimson")
    anchor = s.get("anchor", "")
    anchor_size = s.get("anchor_size", 94)
    whisper = s.get("whisper", "")
    hero = s["hero"]
    hero_color = s.get("hero_color", "#FF7A45" if is_editorial else "#E35D36")
    hero_size = s.get("hero_size", 92 if is_editorial else 102)
    align = s.get("align", "left" if is_editorial else "center")
    beat_badge = str(s.get("beat_badge", "") or "").strip()
    subtitles = s.get("subtitles", [])
    has_underline = (s.get("underline_at") is not None) or (is_editorial and d > 2.8 and not beat_badge and not subtitles)
    if s.get("underline_at") is not None:
        underline_at = W(s.get("underline_at"), min(d * 0.45, 1.85))
    elif has_underline:
        underline_at = min(d * 0.45, 1.85)
    else:
        underline_at = None

    whisper_words = _split_words(whisper)
    hero_words = _split_words(hero)

    # Determine reveal times: in v8.2 editorial_cover without whisper, snap-cascade hero words within <= 0.42s
    # so the full 2-line paradox is readable inside 0.50s (never delayed 2-3s while waiting for a late VO word).
    snap_hero_fast = is_editorial and (not whisper_words) and (not bool(s.get("hero_delay_sync", False)))

    whisper_default_start = 0.04 if (is_editorial and not anchor) else 0.10
    whisper_start = max(0.04, W(s.get("whisper_at"), whisper_default_start)) if whisper_words else whisper_default_start

    hero_default = min(max(whisper_start + max(len(whisper_words), 1) * 0.24, 0.95), max(d - 1.55, 0.45)) if whisper_words else 0.08
    if snap_hero_fast:
        raw_hero_at = s.get("hero_at")
        hero_start = max(0.06, min(float(raw_hero_at), 0.22)) if isinstance(raw_hero_at, (int, float)) else 0.08
    elif s.get("hero_at") is not None:
        hero_start = W(s.get("hero_at"), hero_default)
    else:
        first_hw = next((w for w in hero_words if len(_word_clean(w)) >= 3), hero_words[0] if hero_words else None)
        hero_start = W(first_hw, hero_default) if first_hw else hero_default
    if not snap_hero_fast:
        hero_start = max(0.12, min(hero_start, max(d - 1.45, 0.28)))

    whisper_times: List[float] = []
    if whisper_words:
        max_w_end = max(hero_start - 0.14, whisper_start + 0.16)
        step_w = (max_w_end - whisper_start) / max(len(whisper_words), 1)
        prev_t = whisper_start - 0.12
        for i, word in enumerate(whisper_words):
            fallback_t = whisper_start + i * min(max(step_w, 0.12), 0.28)
            wt = W(word, fallback_t) if len(_word_clean(word)) >= 3 else fallback_t
            if i == 0 and is_editorial and not anchor:
                wt = whisper_start
            elif wt <= prev_t + 0.05 or wt > max_w_end + 0.08:
                wt = max(prev_t + 0.12, fallback_t)
            wt = round(min(max(wt, 0.04), max_w_end), 3)
            whisper_times.append(wt)
            prev_t = wt
        if hero_start <= whisper_times[-1] + 0.10:
            hero_start = round(min(whisper_times[-1] + 0.18, max(d - 1.35, 0.35)), 3)

    hero_times: List[float] = []
    if hero_words:
        if snap_hero_fast:
            n_hw = max(len(hero_words) - 1, 1)
            max_h_end = min(0.32, hero_start + n_hw * 0.075)
            step_h = (max_h_end - hero_start) / n_hw
            for i in range(len(hero_words)):
                hero_times.append(round(hero_start + i * step_h, 3))
        else:
            # Finish all hero words early enough that full hero line has comfortable readability hold
            max_h_end = max(hero_start + 0.18, min(d - 1.15, hero_start + max(len(hero_words) - 1, 1) * 0.26))
            step_h = (max_h_end - hero_start) / max(len(hero_words), 1)
            prev_t = hero_start - 0.12
            for i, word in enumerate(hero_words):
                fallback_t = hero_start + i * min(max(step_h, 0.12), 0.26)
                ht = W(word, fallback_t) if (i > 0 and len(_word_clean(word)) >= 3) else fallback_t
                if i == 0:
                    ht = hero_start
                elif ht <= prev_t + 0.05 or ht > max_h_end + 0.10:
                    ht = max(prev_t + 0.12, fallback_t)
                ht = round(min(max(ht, 0.12), max_h_end), 3)
                hero_times.append(ht)
                prev_t = ht

    align_items = "flex-start" if align == "left" else "center"
    text_align = "left" if align == "left" else "center"
    kicker_bg = "#F4EFE4" if kicker_tone == "paper" else "#A62B17"
    kicker_fg = "#1A1816" if kicker_tone == "paper" else "#FFFFFF"

    if is_editorial:
        css = f"""
    .ch-photo {{ object-position: {pos}; transform-origin: 50% 50%; }}
    .ch-scrim {{
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 72% 42% at 50% 56%, rgba(255,205,150,0.06) 0%, rgba(10,10,12,0.0) 65%),
        linear-gradient(180deg,
          rgba(10,10,12,0.92) 0%,
          rgba(10,10,12,0.74) 32%,
          rgba(10,10,12,0.12) 56%,
          rgba(10,10,12,0.38) 74%,
          rgba(10,10,12,0.94) 92%,
          rgba(10,10,12,0.98) 100%);
    }}
    .ch-head {{
      position: absolute; top: 224px; left: 88px; width: 880px;
      text-align: {text_align}; display: flex; flex-direction: column; align-items: {align_items}; gap: 14px;
    }}
    .ch-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      letter-spacing: 0.06em; text-transform: uppercase;
      padding: 10px 20px; display: inline-block;
      background: {kicker_bg}; color: {kicker_fg};
      box-shadow: 0 6px 20px rgba(0,0,0,0.55);
    }}
    .ch-anchor {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: {anchor_size}px;
      line-height: 0.98; letter-spacing: -0.03em; color: #FFFFFF;
      text-shadow: 0 8px 30px rgba(0,0,0,0.94);
    }}
    .ch-whisper {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 600;
      font-size: 48px; line-height: 1.14; color: #F5EFE3; text-shadow: 0 4px 20px rgba(0,0,0,0.92);
    }}
    .ch-hero {{
      font-family: "Inter", sans-serif; font-weight: 900;
      font-size: {hero_size}px; line-height: 1.02; letter-spacing: -0.03em;
      color: {hero_color}; text-shadow: 0 8px 34px rgba(0,0,0,0.94);
    }}
    .ch-tok {{ display: inline-block; }}
    .ch-ink {{ display: block; width: 520px; height: 22px; margin-top: 2px; overflow: visible; }}
    .ch-sub-wrap {{
      position: absolute; top: 1185px; left: 88px; width: 880px; text-align: center;
    }}
    .ch-sub {{
      position: absolute; top: 0; left: 0; width: 880px; text-align: center;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 600;
      font-size: 54px; line-height: 1.14; color: #FFFFFF;
      text-shadow: 0 4px 24px rgba(0,0,0,0.98), 0 1px 6px rgba(0,0,0,0.98);
    }}
    """
        ink_w = 520
        ink_stroke = "6.0"
        ink_path_d = "M 6 14 Q 175 5, 350 13 T 514 9"
    else:
        css = f"""
    .ch-photo {{ object-position: {pos}; transform-origin: 50% 50%; }}
    .ch-scrim {{
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 70% 42% at 50% 54%, rgba(255,205,150,0.08) 0%, rgba(12,10,9,0.0) 65%),
        linear-gradient(180deg,
          rgba(12,10,9,0.90) 0%,
          rgba(12,10,9,0.68) 28%,
          rgba(12,10,9,0.16) 52%,
          rgba(12,10,9,0.34) 68%,
          rgba(12,10,9,0.90) 88%,
          rgba(12,10,9,0.97) 100%);
    }}
    .ch-head {{
      position: absolute; top: 310px; left: 96px; width: 820px;
      text-align: {text_align}; display: flex; flex-direction: column; align-items: {align_items}; gap: 12px;
    }}
    .ch-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.06em; text-transform: uppercase;
      padding: 8px 18px; display: inline-block;
      background: {kicker_bg}; color: {kicker_fg};
    }}
    .ch-anchor {{
      font-family: "EB Garamond", serif; font-weight: 700; font-size: {anchor_size}px;
      line-height: 1.02; color: #FFFFFF; text-shadow: 0 6px 28px rgba(0,0,0,0.92);
    }}
    .ch-whisper {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 500;
      font-size: 48px; line-height: 1.15; color: #EFE7D8; text-shadow: 0 4px 20px rgba(0,0,0,0.90);
    }}
    .ch-hero {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: {hero_size}px; line-height: 1.0; letter-spacing: -0.02em;
      color: {hero_color}; text-shadow: 0 8px 34px rgba(0,0,0,0.92);
    }}
    .ch-tok {{ display: inline-block; }}
    .ch-ink {{ display: block; width: 480px; height: 22px; margin-top: 4px; overflow: visible; }}
    .ch-sub-wrap {{
      position: absolute; top: 1200px; left: 96px; width: 820px; text-align: center;
    }}
    .ch-sub {{
      position: absolute; top: 0; left: 0; width: 820px; text-align: center;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 600;
      font-size: 52px; line-height: 1.14; color: #FFFFFF;
      text-shadow: 0 4px 24px rgba(0,0,0,0.96), 0 1px 6px rgba(0,0,0,0.96);
    }}
    """
        ink_w = 480
        ink_stroke = "4.5"
        ink_path_d = "M 10 14 Q 160 5, 320 13 T 470 9"

    whisper_html = " ".join(f'<span id="ch-ww-{i}" class="ch-tok">{_esc(w)}</span>' for i, w in enumerate(whisper_words))
    hero_html = " ".join(f'<span id="ch-hw-{i}" class="ch-tok">{_esc(w)}</span>' for i, w in enumerate(hero_words))

    ul_html = ""
    if underline_at is not None:
        ul_html = (
            f'<svg class="ch-ink" viewBox="0 0 {ink_w} 22" data-layout-ignore>'
            f'<path id="ch-ink-path" d="{ink_path_d}" fill="none" stroke="{hero_color}" stroke-width="{ink_stroke}" stroke-linecap="round" />'
            "</svg>"
        )

    sub_divs = [f'<div id="ch-sub-{q}" class="ch-sub">{_esc(txt)}</div>' for q, (txt, _) in enumerate(subtitles)]

    # Pre-compute beat timing (v8.3: first post-hero visual beat clamped <= 2.35s when d > 2.8s)
    beat_candidates: List[float] = []
    badge_t: Optional[float] = None
    if beat_badge:
        raw_bt = W(s.get("beat_at"), min(1.80, max(d * 0.42, 0.90)))
        badge_t = round(min(max(raw_bt, 0.85), min(2.20, max(d - 0.50, 0.90))), 3)
        beat_candidates.append(badge_t)

    ul_t: Optional[float] = None
    if underline_at is not None:
        ul_t = max(underline_at, hero_times[-1] + 0.08) if hero_times else underline_at
        if d > 2.8 and is_editorial and not beat_candidates:
            ul_t = min(ul_t, 2.20)
        ul_t = round(min(ul_t, max(d - 0.50, 0.20)), 3)
        beat_candidates.append(ul_t)

    sub_times: List[float] = []
    for q, (_, cue) in enumerate(subtitles):
        at = W(cue, min(max((hero_times[-1] if hero_times else 1.2) + 0.65, 1.4 + q * 1.2), max(d - 1.50, 0.5)))
        if q == 0 and d > 2.8 and is_editorial and not beat_candidates:
            at = min(at, 2.20)
        at = round(min(at, max(d - 1.35, 0.35)), 3)
        sub_times.append(at)
        if q == 0:
            beat_candidates.append(at)

    s01_beat_at = min(beat_candidates) if beat_candidates else round(min(1.85, max(d * 0.45, 0.50)), 3)
    badge_css = (
        """
    .ch-beat-badge {
      display: inline-block; margin-top: 10px; padding: 10px 22px;
      background: #A62B17; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.04em; text-transform: uppercase;
      box-shadow: 0 8px 22px rgba(0,0,0,0.65);
    }
    """
        if beat_badge
        else ""
    )

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-hook-progressive="true" data-cover-style="{_esc(cover_style)}" data-s01-beat-at="{s01_beat_at:.3f}">
      <img id="ch-photo" class="full-img ch-photo" src="{_esc(photo)}" alt="" data-layout-ignore />
      <div class="ch-scrim" data-layout-ignore></div>
      <div class="ch-head">
        {f'<div id="ch-kicker" class="ch-kicker">{_esc(kicker)}</div>' if kicker else ''}
        {f'<div id="ch-anchor" class="ch-anchor">{_esc(anchor)}</div>' if anchor else ''}
        {f'<div id="ch-whisper" class="ch-whisper">{whisper_html}</div>' if whisper_words else ''}
        <div id="ch-hero" class="ch-hero">{hero_html}</div>
        {ul_html}
        {f'<div id="ch-beat-badge" class="ch-beat-badge">{_esc(beat_badge)}</div>' if beat_badge else ''}
      </div>
      <div class="ch-sub-wrap">{"".join(sub_divs)}</div>
    </div>
    """

    # Continuous slow zoom-in on opening visual across seconds 0-3 and full hook duration
    zoom_end = float(s.get("zoom_end", 1.12))
    setup = ['gsap.set("#ch-photo", { scale: 1.0, y: 0 });']
    tl = [
        f'tl.fromTo("#ch-photo", {{ scale: 1.0, y: 0 }}, {{ scale: {zoom_end:.3f}, y: -14, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);'
    ]
    sfx = []

    if kicker:
        setup.append('gsap.set("#ch-kicker", { opacity: 1, scale: 1.04 });')
        tl.append('tl.fromTo("#ch-kicker", { opacity: 1, scale: 1.04 }, { opacity: 1, scale: 1.0, duration: 0.16, ease: "power2.out" }, 0.0);')
    if anchor:
        setup.append('gsap.set("#ch-anchor", { opacity: 1, y: 10 });')
        tl.append('tl.fromTo("#ch-anchor", { opacity: 1, y: 10 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.0);')

    for i, wt in enumerate(whisper_times):
        setup.append(f'gsap.set("#ch-ww-{i}", {{ opacity: 0, y: 14 }});')
        tl.append(f'tl.fromTo("#ch-ww-{i}", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }}, {wt:.3f});')
    if whisper_times:
        sfx.append((whisper_times[0], "click", 0.14, "hook whisper start"))

    hero_anim_dur = 0.16 if snap_hero_fast else 0.24
    for i, ht in enumerate(hero_times):
        setup.append(f'gsap.set("#ch-hw-{i}", {{ opacity: 0, y: 18 }});')
        tl.append(f'tl.fromTo("#ch-hw-{i}", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: {hero_anim_dur:.2f}, ease: "power2.out" }}, {ht:.3f});')
    if hero_times:
        sfx.append((hero_times[0], "thud", 0.20, "hook hero punch"))

    if underline_at is not None and ul_t is not None:
        setup.append(f'gsap.set("#ch-ink-path", {{ strokeDasharray: {ink_w}, strokeDashoffset: {ink_w} }});')
        tl.append(f'tl.fromTo("#ch-ink-path", {{ strokeDashoffset: {ink_w} }}, {{ strokeDashoffset: 0, duration: 0.36, ease: "power2.out" }}, {ul_t:.3f});')
        sfx.append((ul_t, "brush", 0.20, "hook ink stroke"))

    if beat_badge and badge_t is not None:
        setup.append('gsap.set("#ch-beat-badge", { opacity: 0, scale: 1.08, y: 10 });')
        tl.append(f'tl.fromTo("#ch-beat-badge", {{ opacity: 0, scale: 1.08, y: 10 }}, {{ opacity: 1, scale: 1.0, y: 0, duration: 0.24, ease: "power2.out" }}, {badge_t:.3f});')
        sfx.append((badge_t, "stamp", 0.24, "hook beat badge"))

    for q, (_, _) in enumerate(subtitles):
        at = sub_times[q]
        setup.append(f'gsap.set("#ch-sub-{q}", {{ opacity: 0, y: 16 }});')
        if q > 0:
            tl.append(f'tl.to("#ch-sub-{q - 1}", {{ opacity: 0, y: -10, duration: 0.14, ease: "power2.in" }}, {max(at - 0.16, 0.05):.3f});')
        tl.append(f'tl.fromTo("#ch-sub-{q}", {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {at:.3f});')
        sfx.append((at, "click", 0.16, f"subtitle {q}"))

    return _base_cinema_css("#0D0C0B") + css + badge_css, body, setup, tl, sfx


def kind_bright_cover(s: dict, d: float, W: Callable, idx: int):
    """v8.3 Bright Editorial Cover on cotton paper + high-contrast ink/crimson typography + framed 35mm visual + <2.5s beat."""
    kicker = str(s.get("kicker", "") or "").strip()
    anchor = str(s.get("anchor", "") or "").strip()
    hero = str(s.get("hero", "") or "").strip()
    sub_banner = str(s.get("sub_banner", "") or "").strip()
    align = s.get("align", "center")
    anchor_size = int(s.get("anchor_size", 88))
    hero_size = int(s.get("hero_size", 82))
    hero_color = s.get("hero_color", "#B52612")
    accent_style = s.get("accent_style", "oval")
    photo = s.get("photo")
    icon = s.get("icon")
    diagram = s.get("diagram")
    pos = s.get("object_position", "50% 50%")
    subtitles = list(s.get("subtitles", []))

    hero_words = _split_words(hero)
    hero_times: List[float] = []
    if hero_words:
        n_hw = max(len(hero_words) - 1, 1)
        hero_start = 0.08
        max_h_end = min(0.36, hero_start + n_hw * 0.08)
        step_h = (max_h_end - hero_start) / n_hw
        for i in range(len(hero_words)):
            hero_times.append(round(hero_start + i * step_h, 3))

    circle_t = W(s.get("circle_at"), 0.44)
    circle_t = round(min(max(circle_t, 0.36), 0.72), 3)

    # Mandatory visual beat < 2.50s
    raw_beat_text = str(s.get("beat_text") or "").strip()
    extra_subtitles = list(subtitles)
    if not raw_beat_text and extra_subtitles:
        raw_beat_text = str(extra_subtitles[0][0]).strip()
        beat_cue = extra_subtitles[0][1]
        extra_subtitles = extra_subtitles[1:]
    else:
        beat_cue = s.get("beat_at")
        if not raw_beat_text:
            raw_beat_text = str(s.get("stamp") or "CEK FAKTANYA →").strip()

    raw_bt = W(beat_cue, min(1.75, max(d * 0.42, 1.15)))
    beat_t = round(min(max(raw_bt, 1.05), min(2.20, max(d - 0.55, 1.10))), 3)

    align_items = "flex-start" if align == "left" else "center"
    text_align = "left" if align == "left" else "center"

    css = f"""
    .bc-paper {{ transform-origin: 50% 50%; }}
    .bc-head {{
      position: absolute; top: 196px; left: 88px; width: 880px;
      display: flex; flex-direction: column; align-items: {align_items}; text-align: {text_align}; gap: 12px;
    }}
    .bc-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 10px 22px; background: #141312; color: #FFFFFF; display: inline-block;
      box-shadow: 0 6px 18px rgba(20,16,12,0.18);
    }}
    .bc-anchor {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: {anchor_size}px;
      line-height: 0.99; letter-spacing: -0.03em; color: #141312;
    }}
    .bc-hero-wrap {{
      position: relative; display: inline-block; padding: 20px 40px;
    }}
    .bc-hero {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: {hero_size}px;
      line-height: 1.04; letter-spacing: -0.03em; color: {hero_color};
    }}
    .bc-tok {{ display: inline-block; }}
    .bc-oval {{
      position: absolute; inset: -6px -14px; width: calc(100% + 28px); height: calc(100% + 12px);
      overflow: visible; pointer-events: none;
    }}
    .bc-underline {{
      display: block; width: 460px; height: 20px; margin-top: 4px; overflow: visible;
    }}
    .bc-sub-banner {{
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 34px;
      letter-spacing: 0.02em; text-transform: uppercase;
      padding: 10px 24px; background: #141312; color: #FFFFFF; display: inline-block;
      box-shadow: 0 8px 20px rgba(20,16,12,0.22);
    }}
    .bc-frame {{
      position: absolute; top: 702px; left: 118px; width: 820px; height: 446px;
      background: #FAF7F0; padding: 16px;
      border: 2px solid #D5CCBC;
      box-shadow: 0 22px 48px rgba(20,16,12,0.28);
      transform: rotate(-0.9deg);
    }}
    .bc-tape-l {{
      position: absolute; top: -18px; left: 90px; width: 130px; height: 34px;
      background: rgba(219, 198, 152, 0.78); border: 1px solid rgba(150,130,90,0.35);
      transform: rotate(-6deg); pointer-events: none;
    }}
    .bc-tape-r {{
      position: absolute; top: -18px; right: 90px; width: 130px; height: 34px;
      background: rgba(219, 198, 152, 0.78); border: 1px solid rgba(150,130,90,0.35);
      transform: rotate(5deg); pointer-events: none;
    }}
    .bc-media-box {{
      position: relative; width: 100%; height: 100%; overflow: hidden; background: #1E1C1A;
    }}
    .bc-photo {{
      width: 100%; height: 100%; object-fit: cover; object-position: {pos}; display: block;
      transform-origin: 50% 50%;
    }}
    .bc-media-box svg {{ width: 100%; height: 100%; display: block; }}
    .bc-beat-wrap {{
      position: absolute; top: 1178px; left: 88px; width: 880px; text-align: center;
    }}
    .bc-beat {{
      display: inline-block; padding: 14px 28px;
      background: #A62B17; color: #FFFFFF;
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 38px;
      line-height: 1.15; letter-spacing: -0.01em;
      box-shadow: 0 12px 26px rgba(20,16,12,0.28);
    }}
    .bc-sub {{
      position: absolute; top: 0; left: 0; width: 880px; text-align: center;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 48px; line-height: 1.15; color: #141312;
      background: rgba(250, 247, 240, 0.94); padding: 10px 24px;
      border-bottom: 4px solid #A62B17;
    }}
    """

    hero_html = " ".join(f'<span id="bc-hw-{i}" class="bc-tok">{_esc(w)}</span>' for i, w in enumerate(hero_words))
    if accent_style == "underline":
        accent_svg = (
            '<svg class="bc-underline" viewBox="0 0 460 20" data-layout-ignore>'
            '<path id="bc-accent-path" d="M 8 13 Q 150 4, 300 12 T 452 8" '
            'fill="none" stroke="#D9441A" stroke-width="7" stroke-linecap="round" />'
            "</svg>"
        )
        accent_len = 460
        hero_block = f'<div id="bc-hero" class="bc-hero">{hero_html}</div>{accent_svg}'
    else:
        accent_svg = (
            '<svg class="bc-oval" viewBox="0 0 840 160" preserveAspectRatio="none" data-layout-ignore>'
            '<path id="bc-accent-path" d="M 22 80 C 22 14, 118 8, 420 8 C 722 8, 818 14, 818 80 C 818 146, 722 152, 420 152 C 118 152, 22 146, 22 80" '
            'fill="none" stroke="#D9441A" stroke-width="6.5" stroke-linecap="round" />'
            "</svg>"
        )
        accent_len = 2050
        hero_block = f'<div class="bc-hero-wrap"><div id="bc-hero" class="bc-hero">{hero_html}</div>{accent_svg}</div>'

    if photo:
        media_html = f'<img id="bc-photo" class="bc-photo" src="{_esc(photo)}" alt="" data-layout-ignore />'
    elif icon and str(icon).strip().lower() in ARCHIVE_ICONS:
        media_html = f'<div id="bc-photo" class="bc-photo">{ARCHIVE_ICONS[str(icon).strip().lower()]}</div>'
    elif diagram and str(diagram).strip().lower() in ARCHIVE_DIAGRAMS:
        media_html = f'<div id="bc-photo" class="bc-photo">{ARCHIVE_DIAGRAMS[str(diagram).strip().lower()]}</div>'
    else:
        media_html = f'<div id="bc-photo" class="bc-photo">{ARCHIVE_DIAGRAMS["price_spike"]}</div>'

    extra_sub_divs = [f'<div id="bc-sub-{q}" class="bc-sub">{_esc(txt)}</div>' for q, (txt, _) in enumerate(extra_subtitles)]

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-hook-progressive="true" data-cover-style="bright_cover" data-s01-beat-at="{beat_t:.3f}">
      <img id="bc-paper" class="full-img bc-paper" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
      <div class="bc-head">
        {f'<div id="bc-kicker" class="bc-kicker">{_esc(kicker)}</div>' if kicker else ''}
        {f'<div id="bc-anchor" class="bc-anchor">{_esc(anchor)}</div>' if anchor else ''}
        {hero_block}
        {f'<div id="bc-sub-banner" class="bc-sub-banner">{_esc(sub_banner)}</div>' if sub_banner else ''}
      </div>
      <div id="bc-frame" class="bc-frame">
        <div class="bc-tape-l" data-layout-ignore></div>
        <div class="bc-tape-r" data-layout-ignore></div>
        <div class="bc-media-box">{media_html}</div>
      </div>
      <div class="bc-beat-wrap">
        <div id="bc-beat" class="bc-beat">{_esc(raw_beat_text)}</div>
        {"".join(extra_sub_divs)}
      </div>
    </div>
    """

    zoom_end = float(s.get("zoom_end", 1.12))
    setup = [
        'gsap.set("#bc-paper", { scale: 1.0 });',
        'gsap.set("#bc-photo", { scale: 1.0, y: 0 });',
        'gsap.set("#bc-frame", { opacity: 1, y: 12, rotation: -0.9 });',
        f'gsap.set("#bc-accent-path", {{ strokeDasharray: {accent_len}, strokeDashoffset: {accent_len} }});',
        'gsap.set("#bc-beat", { opacity: 0, scale: 1.08, y: 12 });',
    ]
    tl = [
        f'tl.fromTo("#bc-paper", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo("#bc-photo", {{ scale: 1.0, y: 0 }}, {{ scale: {zoom_end:.3f}, y: -10, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#bc-frame", { y: 12, rotation: -1.4 }, { y: 0, rotation: -0.9, duration: 0.30, ease: "power2.out" }, 0.0);',
        f'tl.fromTo("#bc-accent-path", {{ strokeDashoffset: {accent_len} }}, {{ strokeDashoffset: 0, duration: 0.36, ease: "power2.out" }}, {circle_t:.3f});',
        f'tl.fromTo("#bc-beat", {{ opacity: 0, scale: 1.08, y: 12 }}, {{ opacity: 1, scale: 1.0, y: 0, duration: 0.24, ease: "power2.out" }}, {beat_t:.3f});',
    ]
    sfx = [
        (circle_t, "brush", 0.20, "bright cover accent stroke"),
        (beat_t, "stamp", 0.24, "bright cover fast beat"),
    ]

    if kicker:
        setup.append('gsap.set("#bc-kicker", { opacity: 1, scale: 1.04 });')
        tl.append('tl.fromTo("#bc-kicker", { opacity: 1, scale: 1.04 }, { opacity: 1, scale: 1.0, duration: 0.16, ease: "power2.out" }, 0.0);')
    if anchor:
        setup.append('gsap.set("#bc-anchor", { opacity: 1, y: 8 });')
        tl.append('tl.fromTo("#bc-anchor", { opacity: 1, y: 8 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.0);')
    for i, ht in enumerate(hero_times):
        setup.append(f'gsap.set("#bc-hw-{i}", {{ opacity: 0, y: 14 }});')
        tl.append(f'tl.fromTo("#bc-hw-{i}", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }}, {ht:.3f});')
    if hero_times:
        sfx.append((hero_times[0], "thud", 0.18, "bright cover hero punch"))

    if sub_banner:
        setup.append('gsap.set("#bc-sub-banner", { opacity: 0, y: 10 });')
        tl.append('tl.fromTo("#bc-sub-banner", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, 0.56);')

    for q, (_, cue) in enumerate(extra_subtitles):
        at = W(cue, min(beat_t + 1.2 + q * 1.1, max(d - 1.20, beat_t + 0.7)))
        at = round(max(beat_t + 0.85, min(at, max(d - 1.0, beat_t + 0.85))), 3)
        setup.append(f'gsap.set("#bc-sub-{q}", {{ opacity: 0, y: 12 }});')
        if q == 0:
            tl.append(f'tl.to("#bc-beat", {{ opacity: 0, y: -10, duration: 0.14, ease: "power2.in" }}, {max(at - 0.16, 0.1):.3f});')
        else:
            tl.append(f'tl.to("#bc-sub-{q - 1}", {{ opacity: 0, y: -10, duration: 0.14, ease: "power2.in" }}, {max(at - 0.16, 0.1):.3f});')
        tl.append(f'tl.fromTo("#bc-sub-{q}", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {at:.3f});')
        sfx.append((at, "click", 0.16, f"bright cover subtitle {q}"))

    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def kind_split_cover(s: dict, d: float, W: Callable, idx: int):
    """v8.3 High-Contrast Split-Screen Cover (cream paper vs darkroom) + 2 contrast slips + <2.5s visual beat."""
    kicker = str(s.get("kicker", "") or "").strip()
    anchor = str(s.get("anchor", "") or "").strip()
    hero = str(s.get("hero", "") or "").strip()
    anchor_size = int(s.get("anchor_size", 76))
    hero_size = int(s.get("hero_size", 74))
    hero_color = s.get("hero_color", "#FF7A45")
    left_spec = s.get("left", ("SISI A", "DATA A", ""))
    right_spec = s.get("right", ("SISI B", "DATA B", ""))
    divider_label = str(s.get("divider_label", "VS") or "VS").strip()
    beat_note = str(s.get("beat_note", "") or "").strip()
    photo = s.get("photo")
    pos = s.get("object_position", "50% 50%")

    l_lbl = str(left_spec[0]) if len(left_spec) > 0 else "SISI A"
    l_val = str(left_spec[1]) if len(left_spec) > 1 else ""
    l_sub = str(left_spec[2]) if len(left_spec) > 2 else ""
    r_lbl = str(right_spec[0]) if len(right_spec) > 0 else "SISI B"
    r_val = str(right_spec[1]) if len(right_spec) > 1 else ""
    r_sub = str(right_spec[2]) if len(right_spec) > 2 else ""

    hero_words = _split_words(hero)
    hero_times: List[float] = []
    if hero_words:
        n_hw = max(len(hero_words) - 1, 1)
        hero_start = 0.08
        max_h_end = min(0.36, hero_start + n_hw * 0.08)
        step_h = (max_h_end - hero_start) / n_hw
        for i in range(len(hero_words)):
            hero_times.append(round(hero_start + i * step_h, 3))

    raw_bt = W(s.get("beat_at"), min(1.55, max(d * 0.38, 1.05)))
    beat_t = round(min(max(raw_bt, 0.95), min(2.20, max(d - 0.55, 1.00))), 3)
    note_t = round(min(beat_t + 0.55, max(d - 0.45, beat_t + 0.25)), 3)

    css = f"""
    .sc-left {{
      position: absolute; top: 0; left: 0; width: 537px; height: 1920px;
      overflow: hidden; background: #EDE6D8;
    }}
    .sc-right {{
      position: absolute; top: 0; left: 543px; width: 537px; height: 1920px;
      overflow: hidden; background: #141210;
    }}
    .sc-bg-img {{
      width: 100%; height: 100%; object-fit: cover; display: block; transform-origin: 50% 50%;
    }}
    .sc-divider {{
      position: absolute; top: 0; left: 537px; width: 6px; height: 1920px;
      background: #D9441A; z-index: 2;
    }}
    .sc-top-slab {{
      position: absolute; top: 192px; left: 88px; width: 880px; z-index: 3;
      background: #141312; padding: 26px 32px; border-radius: 2px;
      box-shadow: 0 18px 42px rgba(0,0,0,0.44);
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px;
    }}
    .sc-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 20px; background: #B82914; color: #FFFFFF; display: inline-block;
    }}
    .sc-anchor {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: {anchor_size}px;
      line-height: 1.0; letter-spacing: -0.03em; color: #FFFFFF;
    }}
    .sc-hero {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: {hero_size}px;
      line-height: 1.02; letter-spacing: -0.03em; color: {hero_color};
    }}
    .sc-tok {{ display: inline-block; }}
    .sc-card-l {{
      position: absolute; top: 610px; left: 88px; width: 396px; min-height: 416px; z-index: 3;
      background: #FAF7F0; border: 4px solid #141312;
      box-shadow: 0 18px 38px rgba(0,0,0,0.24);
      display: flex; flex-direction: column;
    }}
    .sc-card-r {{
      position: absolute; top: 610px; left: 572px; width: 396px; min-height: 416px; z-index: 3;
      background: #1A1715; border: 4px solid #E86234;
      box-shadow: 0 18px 38px rgba(0,0,0,0.46);
      display: flex; flex-direction: column;
    }}
    .sc-bar-l {{
      background: #1B5E4B; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      padding: 16px 18px; text-align: center; text-transform: uppercase;
    }}
    .sc-bar-r {{
      background: #B82914; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      padding: 16px 18px; text-align: center; text-transform: uppercase;
    }}
    .sc-card-body {{
      padding: 26px 24px; flex: 1;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; gap: 14px;
    }}
    .sc-val-l {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 60px;
      line-height: 1.02; letter-spacing: -0.03em; color: #141312;
    }}
    .sc-val-r {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 60px;
      line-height: 1.02; letter-spacing: -0.03em; color: #FFFFFF;
    }}
    .sc-sub-l {{
      font-family: "EB Garamond", serif; font-weight: 600; font-size: 34px;
      line-height: 1.15; color: #3A342E;
    }}
    .sc-sub-r {{
      font-family: "EB Garamond", serif; font-weight: 600; font-size: 34px;
      line-height: 1.15; color: #F2ECE0;
    }}
    .sc-vs {{
      position: absolute; top: 780px; left: 488px; width: 80px; height: 76px; z-index: 4;
      background: #D9441A; color: #FFFFFF;
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 36px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 10px 24px rgba(0,0,0,0.45);
    }}
    .sc-note-wrap {{
      position: absolute; top: 1082px; left: 88px; width: 880px; text-align: center; z-index: 3;
    }}
    .sc-note {{
      display: inline-block; padding: 14px 30px;
      background: #141312; color: #F4EFE4;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 44px;
      line-height: 1.15; box-shadow: 0 12px 26px rgba(0,0,0,0.38);
    }}
    .sc-photo-strip {{
      position: absolute; top: 1200px; left: 160px; width: 736px; height: 240px; z-index: 2;
      padding: 12px; background: #FAF7F0; box-shadow: 0 18px 40px rgba(0,0,0,0.42);
      overflow: hidden;
    }}
    .sc-photo-img {{
      width: 100%; height: 100%; object-fit: cover; object-position: {pos}; display: block;
    }}
    """

    hero_html = " ".join(f'<span id="sc-hw-{i}" class="sc-tok">{_esc(w)}</span>' for i, w in enumerate(hero_words))
    photo_strip_html = (
        f'<div class="sc-photo-strip" data-layout-ignore><img id="sc-strip-photo" class="sc-photo-img" src="{_esc(photo)}" alt="" data-layout-ignore /></div>'
        if photo
        else ""
    )

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-hook-progressive="true" data-cover-style="split_cover" data-s01-beat-at="{beat_t:.3f}">
      <div class="sc-left" data-layout-ignore>
        <img id="sc-bg-l" class="sc-bg-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
      </div>
      <div class="sc-right" data-layout-ignore>
        <img id="sc-bg-r" class="sc-bg-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
      </div>
      <div class="sc-divider" data-layout-ignore></div>

      <div class="sc-top-slab">
        {f'<div id="sc-kicker" class="sc-kicker">{_esc(kicker)}</div>' if kicker else ''}
        {f'<div id="sc-anchor" class="sc-anchor">{_esc(anchor)}</div>' if anchor else ''}
        <div id="sc-hero" class="sc-hero">{hero_html}</div>
      </div>

      <div id="sc-card-l" class="sc-card-l">
        <div class="sc-bar-l">{_esc(l_lbl)}</div>
        <div class="sc-card-body">
          <div class="sc-val-l">{_esc(l_val)}</div>
          {f'<div class="sc-sub-l">{_esc(l_sub)}</div>' if l_sub else ''}
        </div>
      </div>

      <div id="sc-vs" class="sc-vs">{_esc(divider_label)}</div>

      <div id="sc-card-r" class="sc-card-r">
        <div class="sc-bar-r">{_esc(r_lbl)}</div>
        <div class="sc-card-body">
          <div class="sc-val-r">{_esc(r_val)}</div>
          {f'<div class="sc-sub-r">{_esc(r_sub)}</div>' if r_sub else ''}
        </div>
      </div>

      {f'<div class="sc-note-wrap"><div id="sc-note" class="sc-note">{_esc(beat_note)}</div></div>' if beat_note else ''}
      {photo_strip_html}
    </div>
    """

    setup = [
        'gsap.set("#sc-bg-l", { scale: 1.0 });',
        'gsap.set("#sc-bg-r", { scale: 1.0 });',
        'gsap.set("#sc-card-l", { opacity: 0, x: -24 });',
        'gsap.set("#sc-card-r", { opacity: 0, x: 24 });',
        'gsap.set("#sc-vs", { opacity: 0, scale: 1.18 });',
    ]
    tl = [
        f'tl.fromTo("#sc-bg-l", {{ scale: 1.0 }}, {{ scale: 1.08, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo("#sc-bg-r", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#sc-card-l", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.24, ease: "power2.out" }, 0.18);',
        f'tl.fromTo("#sc-card-r", {{ opacity: 0, x: 24 }}, {{ opacity: 1, x: 0, duration: 0.26, ease: "power2.out" }}, {beat_t:.3f});',
        f'tl.fromTo("#sc-vs", {{ opacity: 0, scale: 1.18 }}, {{ opacity: 1, scale: 1.0, duration: 0.22, ease: "power2.out" }}, {max(beat_t - 0.06, 0.45):.3f});',
    ]
    sfx = [
        (0.20, "paper_land", 0.20, "split cover left slip"),
        (beat_t, "thud", 0.24, "split cover right contrast beat"),
    ]

    if kicker:
        setup.append('gsap.set("#sc-kicker", { opacity: 1, scale: 1.04 });')
        tl.append('tl.fromTo("#sc-kicker", { opacity: 1, scale: 1.04 }, { opacity: 1, scale: 1.0, duration: 0.16, ease: "power2.out" }, 0.0);')
    if anchor:
        setup.append('gsap.set("#sc-anchor", { opacity: 1, y: 8 });')
        tl.append('tl.fromTo("#sc-anchor", { opacity: 1, y: 8 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.0);')
    for i, ht in enumerate(hero_times):
        setup.append(f'gsap.set("#sc-hw-{i}", {{ opacity: 0, y: 12 }});')
        tl.append(f'tl.fromTo("#sc-hw-{i}", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }}, {ht:.3f});')
    if hero_times:
        sfx.append((hero_times[0], "thud", 0.18, "split cover hero punch"))

    if beat_note:
        setup.append('gsap.set("#sc-note", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#sc-note", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {note_t:.3f});')
        sfx.append((note_t, "click", 0.16, "split cover note"))

    if photo:
        setup.append('gsap.set("#sc-strip-photo", { scale: 1.0 });')
        tl.append(f'tl.fromTo("#sc-strip-photo", {{ scale: 1.0 }}, {{ scale: 1.12, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);')

    return _base_cinema_css("#141312") + css, body, setup, tl, sfx


def kind_paper_intertitle(s: dict, d: float, W: Callable, idx: int):
    """Vast real cotton paper negative space + quiet serif (supports character typewriter!)."""
    line1 = s.get("line1", "")
    line2 = s.get("line2", "")
    accent_at = W(s.get("accent_at"), min(d * 0.42, 0.65))
    typewriter = bool(s.get("typewriter", False))
    transition = s.get("transition", "paper_wipe")

    css = """
    .pi-center {
      position: absolute; top: 610px; left: 100px; width: 820px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px;
    }
    .pi-l1 {
      font-family: "EB Garamond", serif; font-weight: 500;
      font-size: 56px; line-height: 1.15; color: #1D1A17;
    }
    .pi-l1 .ch { opacity: 0; }
    .pi-l2 {
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 84px; line-height: 1.04; color: #A62B17;
    }
    .pi-stroke { display: block; width: 320px; height: 20px; overflow: visible; }
    """

    l1_html = "".join(f'<span class="ch">{_esc(c)}</span>' for c in line1) if (typewriter and line1) else _esc(line1)

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-plain-text="true">
      <img id="pi-paper" class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
      <div class="pi-center">
        {f'<div id="pi-l1" class="pi-l1">{l1_html}</div>' if line1 else ''}
        {f'<div id="pi-l2" class="pi-l2">{_esc(line2)}</div>' if line2 else ''}
        {('<svg class="pi-stroke" viewBox="0 0 320 20" data-layout-ignore>'
          '<path id="pi-ink" d="M 8 12 Q 115 4, 312 10" fill="none" stroke="#A62B17" stroke-width="4" stroke-linecap="round" />'
          '</svg>') if line2 else ''}
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#pi-paper", { scale: 1.0 });')
    tl.append(f'tl.fromTo("#pi-paper", {{ scale: 1.0 }}, {{ scale: 1.04, duration: {max(d, 0.4):.2f}, ease: "none" }}, 0.0);')

    if typewriter and line1:
        nchars = max(len(line1), 1)
        span_dur = min(max(accent_at - 0.14, 0.35), 0.90)
        step = span_dur / nchars
        tl.append(f'document.querySelectorAll("#pi-l1 .ch").forEach((el, i) => tl.set(el, {{ opacity: 1 }}, 0.08 + i * {step:.4f}));')
        sfx.append((0.12, "typewriter", 0.16, "typewriter burst"))

    if line2:
        setup.append('gsap.set("#pi-l2", { opacity: 0, y: 14 });')
        setup.append('gsap.set("#pi-ink", { strokeDasharray: 320, strokeDashoffset: 320 });')
        tl.append(f'tl.fromTo("#pi-l2", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {accent_at:.2f});')
        tl.append(f'tl.fromTo("#pi-ink", {{ strokeDashoffset: 320 }}, {{ strokeDashoffset: 0, duration: 0.30, ease: "steps(5)" }}, {accent_at + 0.10:.2f});')
        sfx.append((accent_at + 0.05, "brush", 0.22, "intertitle crimson ink"))

    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_spotlight_intro(s: dict, d: float, W: Callable, idx: int):
    """Warm museum gallery spotlight wall revealing a single hero subject + date/meta line."""
    lead = s.get("lead", "")
    hero = s["hero"]
    accent_word = s.get("accent", "")
    sub = s.get("sub", "")
    hero_at = W(s.get("hero_at"), 0.35)
    sub_at = W(s.get("sub_at"), min(d * 0.50, hero_at + 1.2))
    transition = s.get("transition", "veil")

    css = """
    .si-veil {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 76% 52% at 50% 42%, rgba(12,10,8,0.58) 0%, rgba(12,10,8,0.22) 100%);
    }
    .si-center {
      position: absolute; top: 570px; left: 100px; width: 820px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px;
    }
    .si-lead {
      font-family: "EB Garamond", serif; font-style: italic; font-size: 50px;
      color: #EFE7D8; text-shadow: 0 4px 18px rgba(0,0,0,0.90);
    }
    .si-hero {
      font-family: "EB Garamond", serif; font-weight: 700;
      font-size: 98px; line-height: 1.0; color: #FFFFFF;
      text-shadow: 0 8px 34px rgba(0,0,0,0.94);
    }
    .si-em { font-style: italic; color: #FF8E5E; }
    .si-rule { width: 320px; height: 3px; background: #FF8E5E; margin-top: 8px; }
    .si-sub {
      margin-top: 8px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.05em; color: #F0E8DA; text-shadow: 0 3px 14px rgba(0,0,0,0.95);
    }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-plain-text="true">
      <img id="si-bg" class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
      <div class="si-veil" data-layout-ignore></div>
      <div class="si-center">
        {f'<div class="si-lead">{_esc(lead)}</div>' if lead else ''}
        <div id="si-hero" class="si-hero">{_accent_span(hero, accent_word, "si-em")}</div>
        <div id="si-rule" class="si-rule" data-layout-ignore></div>
        {f'<div id="si-sub" class="si-sub">{_esc(sub)}</div>' if sub else ''}
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#si-bg", { scale: 1.07 });')
    setup.append('gsap.set("#si-hero", { opacity: 0, y: 20 });')
    setup.append('gsap.set("#si-rule", { scaleX: 0, transformOrigin: "center center" });')
    tl.append(f'tl.fromTo("#si-bg", {{ scale: 1.07 }}, {{ scale: 1.0, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);')
    tl.append(f'tl.fromTo("#si-hero", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.34, ease: "expo.out" }}, {hero_at:.2f});')
    tl.append(f'tl.fromTo("#si-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.36, ease: "expo.out" }}, {hero_at + 0.14:.2f});')
    sfx.append((hero_at, "thud", 0.22, "spotlight hero reveal"))

    if sub:
        setup.append('gsap.set("#si-sub", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#si-sub", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {sub_at:.2f});')
        sfx.append((sub_at, "click", 0.18, "spotlight meta line"))

    return _base_cinema_css("#0F0D0B") + css, body, setup, tl, sfx


def kind_phone_desk(s: dict, d: float, W: Callable, idx: int):
    """Realistic physical smartphone resting on aged vintage newspaper desk (digit/text reveal + archival stamp)."""
    header_title = s.get("contact_name", "AI LAPOR MINSOS")
    header_sub = s.get("contact_sub", "WHATSAPP RESMI")
    parts = s.get("number_parts", [])
    note = s.get("note", "")
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.65) if stamp else None
    transition = s.get("transition", "zoom_in")

    css = """
    .pd-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .pd-vignette {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 72% 58% at 50% 42%, rgba(16,13,10,0.22) 0%, rgba(10,9,8,0.78) 100%);
    }
    .pd-phone {
      position: absolute; top: 280px; left: 150px; width: 740px; height: 820px;
      border-radius: 44px; padding: 18px;
      background: linear-gradient(145deg, #2C2A28 0%, #151413 100%);
      box-shadow: 0 38px 76px rgba(0,0,0,0.72), 0 10px 24px rgba(0,0,0,0.48);
    }
    .pd-screen {
      width: 100%; height: 100%; border-radius: 30px; overflow: hidden;
      background: #F4EFE4; display: flex; flex-direction: column;
    }
    .pd-top {
      padding: 34px 38px 26px 38px;
      background: #1B3F36; color: #F4EFE4;
      display: flex; flex-direction: column; gap: 6px;
    }
    .pd-top-sub {
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.06em; color: #9AE6D4;
    }
    .pd-top-name {
      font-family: "EB Garamond", serif; font-weight: 700; font-size: 56px; line-height: 1.05; color: #FFFFFF;
    }
    .pd-body {
      flex: 1; padding: 44px 38px;
      display: flex; flex-direction: column; justify-content: center; gap: 24px;
    }
    .pd-label {
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.05em; color: #544C43;
    }
    .pd-num-row {
      font-family: "Space Mono", monospace; font-size: 62px; font-weight: 700;
      letter-spacing: -0.02em; line-height: 1.12; color: #1A1816;
    }
    .pd-note {
      margin-top: 12px; padding-top: 20px; border-top: 2px dashed rgba(26,24,22,0.22);
      font-family: "EB Garamond", serif; font-style: italic; font-size: 42px; color: #3C352E;
    }
    .pd-stamp {
      position: absolute; top: 1132px; left: 210px;
      padding: 16px 32px; border: 5px solid #C4380B; border-radius: 6px;
      background: rgba(244, 239, 228, 0.94);
      font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700;
      letter-spacing: 0.05em; color: #9B1E11;
      box-shadow: 0 18px 36px rgba(0,0,0,0.48);
    }
    """

    part_spans = [f'<span id="pd-p-{q}">{_esc(txt)}</span>' for q, (txt, _) in enumerate(parts)]

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="pd-cam" class="pd-cam">
        <img class="full-img" src="assets/textures/newspaper-bg.jpg" alt="" data-layout-ignore />
        <div class="pd-vignette" data-layout-ignore></div>

        <div id="pd-phone" class="pd-phone">
          <div class="pd-screen">
            <div class="pd-top">
              <div class="pd-top-sub">{_esc(header_sub)}</div>
              <div class="pd-top-name">{_esc(header_title)}</div>
            </div>
            <div class="pd-body">
              <div class="pd-label">{_esc(s.get("label", "NOMOR RESMI"))}</div>
              <div class="pd-num-row">{"".join(part_spans)}</div>
              {f'<div class="pd-note">{_esc(note)}</div>' if note else ''}
            </div>
          </div>
        </div>

        {f'<div id="pd-stamp" class="pd-stamp">{_esc(stamp)}</div>' if stamp else ''}
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#pd-cam", { scale: 1.0 });')
    setup.append('gsap.set("#pd-phone", { y: 40, rotation: -2.4 });')
    tl.append(f'tl.fromTo("#pd-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);')
    tl.append('tl.fromTo("#pd-phone", { y: 40, rotation: -2.4 }, { y: 0, rotation: -1.1, duration: 0.42, ease: "expo.out" }, 0.0);')

    last_t = 0.20
    for q, (_, cue) in enumerate(parts):
        at = max(W(cue, last_t + 0.65), last_t + 0.15)
        at = min(at, max(d - 0.85, 0.15))
        last_t = at
        setup.append(f'gsap.set("#pd-p-{q}", {{ opacity: 0 }});')
        tl.append(f'tl.fromTo("#pd-p-{q}", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.18, ease: "steps(3)" }}, {at:.2f});')
        sfx.append((at, "click", 0.20, f"digit group {q}"))

    if stamp:
        st_t = min(max(stamp_at, last_t + 0.20), max(d - 1.10, 0.40))
        setup.append('gsap.set("#pd-stamp", { opacity: 0, scale: 1.22, rotation: -5.0 });')
        tl.append(f'tl.fromTo("#pd-stamp", {{ opacity: 0, scale: 1.22, rotation: -5.0 }}, {{ opacity: 1, scale: 1.0, rotation: -1.8, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.26, "desk stamp hit"))

    return _base_cinema_css("#1B1815") + css, body, setup, tl, sfx


def kind_cutting_mat_dossier(s: dict, d: float, W: Callable, idx: int):
    """Emerald cutting mat + deckle archival ledger sheet + crimson acetate band + 2.5D push-in + rubber stamp."""
    hero_pct = s["hero"]
    hero_label = s["hero_label"]
    base_line = s.get("base_line", "")
    stamp_num = s.get("stamp_num", "")
    stamp_sub = s.get("stamp_sub", "")
    sweep_at = W(s.get("sweep_at"), 0.26)
    base_at = W(s.get("base_at"), min(sweep_at + 0.65, d * 0.38))
    stamp_at = W(s.get("stamp_at"), min(d * 0.56, max(d - 1.4, 0.75))) if stamp_num else None
    transition = s.get("transition", "paper_wipe")

    css = """
    .cd-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .cd-sheet {
      position: absolute; top: 264px; left: 168px; width: 696px; height: 916px;
      box-shadow: 0 34px 68px rgba(0,0,0,0.62), 0 8px 20px rgba(0,0,0,0.38);
    }
    .cd-sheet-img { position: absolute; inset: 0; width: 696px; height: 916px; object-fit: fill; display: block; }
    .cd-acetate {
      position: absolute; top: 146px; left: 0; width: 696px; height: 276px;
      background: linear-gradient(180deg, rgba(186,36,20,0.34) 0%, rgba(186,36,20,0.24) 100%);
      border-top: 3px solid rgba(186,36,20,0.85);
      border-bottom: 3px solid rgba(186,36,20,0.85);
    }
    .cd-top { position: absolute; top: 176px; left: 58px; width: 580px; display: flex; flex-direction: column; gap: 6px; }
    .cd-pct { font-family: "EB Garamond", serif; font-weight: 700; font-size: 106px; line-height: 0.94; color: #8E1B0E; }
    .cd-lbl { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #2B241E; }
    .cd-base {
      position: absolute; top: 468px; left: 58px; width: 580px;
      font-family: "EB Garamond", serif; font-style: italic; font-size: 42px; line-height: 1.2; color: #2D2722;
    }
    .cd-stamp {
      position: absolute; top: 616px; left: 52px; max-width: 590px;
      padding: 18px 28px; border: 5px solid #9B1E11; border-radius: 6px;
      background: rgba(246,239,224,0.88);
    }
    .cd-snum { font-family: "EB Garamond", serif; font-weight: 700; font-size: 68px; line-height: 0.98; color: #9B1E11; }
    .cd-ssub { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; letter-spacing: 0.04em; color: #9B1E11; margin-top: 6px; }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="cd-cam" class="cd-cam">
        <img class="full-img" src="assets/textures/cutting-mat.jpg" alt="" data-layout-ignore />
        <div id="cd-sheet" class="cd-sheet">
          <img class="cd-sheet-img" src="assets/textures/dossier-page.png" alt="" data-layout-ignore />
          <div id="cd-acetate" class="cd-acetate" data-layout-ignore></div>
          <div class="cd-top">
            <div id="cd-pct" class="cd-pct">{_esc(hero_pct)}</div>
            <div id="cd-lbl" class="cd-lbl">{_esc(hero_label)}</div>
          </div>
          {f'<div id="cd-base" class="cd-base">{_esc(base_line)}</div>' if base_line else ''}
          {f'<div id="cd-stamp" class="cd-stamp"><div class="cd-snum">{_esc(stamp_num)}</div><div class="cd-ssub">{_esc(stamp_sub)}</div></div>' if stamp_num else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#cd-cam", { scale: 1.0, y: 0, rotation: 0 });',
        'gsap.set("#cd-sheet", { y: 46, rotation: -3.2 });',
        'gsap.set("#cd-acetate", { scaleX: 0, transformOrigin: "left center" });',
        'gsap.set("#cd-pct", { opacity: 0, y: 12 });',
        'gsap.set("#cd-lbl", { opacity: 0 });',
    ]
    tl += [
        'tl.fromTo("#cd-sheet", { y: 46, rotation: -3.2 }, { y: 0, rotation: -1.4, duration: 0.44, ease: "expo.out" }, 0.0);',
        f'tl.fromTo("#cd-acetate", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.56, ease: "expo.out" }}, {sweep_at:.2f});',
        f'tl.fromTo("#cd-pct", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {sweep_at + 0.06:.2f});',
        f'tl.fromTo("#cd-lbl", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.24, ease: "power2.out" }}, {sweep_at + 0.22:.2f});',
    ]
    sfx.append((sweep_at, "whoosh", 0.22, "red acetate sweep"))

    if base_line:
        setup.append('gsap.set("#cd-base", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#cd-base", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.32, ease: "power2.out" }}, {base_at:.2f});')

    if stamp_num:
        st_t = min(max(stamp_at, sweep_at + 0.65), max(d - 1.35, 0.70))
        setup.append('gsap.set("#cd-stamp", { opacity: 0, scale: 1.24, rotation: -5.5 });')
        tl.append(f'tl.to("#cd-cam", {{ scale: 1.10, y: -64, rotation: 0.6, duration: {max(d - st_t + 0.15, 0.7):.2f}, ease: "power2.out" }}, {max(st_t - 0.25, 0.25):.2f});')
        tl.append(f'tl.fromTo("#cd-stamp", {{ opacity: 0, scale: 1.24, rotation: -5.5 }}, {{ opacity: 1, scale: 1.0, rotation: -2.0, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.28, "dossier rubber stamp"))

    return _base_cinema_css("#173428") + css, body, setup, tl, sfx


def kind_cutting_mat_compare(s: dict, d: float, W: Callable, idx: int):
    """Emerald cutting mat + deckle dossier sheet with proportional red acetate comparison bars + rubber stamp."""
    title = s.get("title", "PERTANYAAN / HARI")
    rows = s["rows"]
    stamp = s.get("stamp", "")
    stamp_at = W(s.get("stamp_at"), d * 0.68) if stamp else None
    source = s.get("source", "")
    transition = s.get("transition", "paper_wipe")

    css = """
    .cm-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .cm-sheet {
      position: absolute; top: 248px; left: 148px; width: 744px; height: 956px;
      box-shadow: 0 36px 72px rgba(0,0,0,0.64), 0 8px 22px rgba(0,0,0,0.40);
    }
    .cm-sheet-img { position: absolute; inset: 0; width: 744px; height: 956px; object-fit: fill; display: block; }
    .cm-content {
      position: absolute; top: 144px; left: 54px; width: 636px;
      display: flex; flex-direction: column; gap: 26px;
    }
    .cm-head {
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 50px; line-height: 1.08; color: #1E1B18;
      padding-bottom: 12px; border-bottom: 2px solid rgba(30,27,24,0.22);
    }
    .cm-row { display: flex; flex-direction: column; gap: 10px; }
    .cm-row-top { display: flex; justify-content: space-between; align-items: baseline; }
    .cm-lbl { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #3D362F; }
    .cm-val { font-family: "EB Garamond", serif; font-weight: 700; font-size: 62px; line-height: 1; color: #1E1B18; }
    .cm-val.red { color: #8E1B0E; }
    .cm-track {
      position: relative; width: 636px; height: 88px;
      border: 2px solid rgba(30,27,24,0.24); background: rgba(30,27,24,0.05); overflow: hidden;
    }
    .cm-ticks {
      position: absolute; inset: 0;
      background-image: repeating-linear-gradient(90deg, transparent 0px, transparent 62.5px, rgba(30,27,24,0.16) 62.5px, rgba(30,27,24,0.16) 64px);
    }
    .cm-bar-red {
      position: absolute; top: 0; left: 0; height: 88px;
      background: linear-gradient(180deg, rgba(186,36,20,0.52) 0%, rgba(160,28,16,0.42) 100%);
      border-right: 4px solid #8E1B0E;
    }
    .cm-bar-ink {
      position: absolute; top: 0; left: 0; height: 88px;
      background: rgba(26,24,22,0.78); border-right: 4px solid #1A1816;
    }
    .cm-stamp {
      margin-top: 8px; align-self: flex-start;
      padding: 14px 28px; border: 5px solid #9B1E11; border-radius: 6px;
      background: rgba(246,239,224,0.88);
      font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700;
      letter-spacing: 0.04em; color: #9B1E11;
    }
    .cm-source { font-family: "Space Mono", monospace; font-size: 30px; color: #4A433B; }
    """

    row_divs = []
    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#cm-cam", { scale: 1.0, y: 0, rotation: 0 });')
    setup.append('gsap.set("#cm-sheet", { y: 42, rotation: -2.8 });')
    tl.append('tl.fromTo("#cm-sheet", { y: 42, rotation: -2.8 }, { y: 0, rotation: -1.1, duration: 0.42, ease: "expo.out" }, 0.0);')

    last_t = 0.20
    for q, (lbl, val, pct, cue, style) in enumerate(rows):
        bar_w = max(int(round(636 * float(pct) / 100.0)), 28)
        bcls = "cm-bar-red" if style == "red" else "cm-bar-ink"
        vcls = "red" if style == "red" else ""
        row_divs.append(f"""
        <div id="cm-r-{q}" class="cm-row">
          <div class="cm-row-top">
            <div class="cm-lbl">{_esc(lbl)}</div>
            <div id="cm-v-{q}" class="cm-val {vcls}">{_esc(val)}</div>
          </div>
          <div class="cm-track">
            <div class="cm-ticks" data-layout-ignore></div>
            <div id="cm-b-{q}" class="{bcls}" style="width:{bar_w}px" data-layout-ignore></div>
          </div>
        </div>""")
        at = max(W(cue, last_t + 1.0), last_t + 0.25)
        at = min(at, max(d - 1.25, 0.25))
        last_t = at
        setup.append(f'gsap.set("#cm-b-{q}", {{ scaleX: 0, transformOrigin: "left center" }});')
        setup.append(f'gsap.set("#cm-v-{q}", {{ opacity: 0, y: 10 }});')
        tl.append(f'tl.fromTo("#cm-b-{q}", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.62, ease: "expo.out" }}, {at:.2f});')
        tl.append(f'tl.fromTo("#cm-v-{q}", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {at:.2f});')
        sfx.append((at, "whoosh" if style == "red" else "click", 0.22, f"ledger bar {q}"))

    if stamp:
        st_t = min(max(stamp_at, last_t + 0.35), max(d - 1.20, 0.60))
        setup.append('gsap.set("#cm-stamp", { opacity: 0, scale: 1.22, rotation: -5.0 });')
        tl.append(f'tl.to("#cm-cam", {{ scale: 1.08, y: -48, rotation: 0.5, duration: {max(d - st_t, 0.7):.2f}, ease: "power2.out" }}, {max(st_t - 0.15, 0.2):.2f});')
        tl.append(f'tl.fromTo("#cm-stamp", {{ opacity: 0, scale: 1.22, rotation: -5.0 }}, {{ opacity: 1, scale: 1.0, rotation: -1.8, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.28, "dossier rubber stamp"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="cm-cam" class="cm-cam">
        <img class="full-img" src="assets/textures/cutting-mat.jpg" alt="" data-layout-ignore />
        <div id="cm-sheet" class="cm-sheet">
          <img class="cm-sheet-img" src="assets/textures/dossier-page.png" alt="" data-layout-ignore />
          <div class="cm-content">
            <div class="cm-head">{_esc(title)}</div>
            {"".join(row_divs)}
            {f'<div id="cm-stamp" class="cm-stamp">{_esc(stamp)}</div>' if stamp else ''}
            {f'<div class="cm-source">{_esc(source)}</div>' if source else ''}
          </div>
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#173428") + css, body, setup, tl, sfx


def kind_photo_subtitle(s: dict, d: float, W: Callable, idx: int):
    """Full-bleed 35mm documentary photograph + quiet centered italic serif lines."""
    photo = s["photo"]
    pos = s.get("object_position", "50% 50%")
    lead = s.get("lead", "")
    main = s["main"]
    main_at = min(W(s.get("main_at"), 0.25), max(d - 1.25, 0.10))
    transition = s.get("transition", "zoom_in")

    css = f"""
    .ps-photo {{ object-position: {pos}; }}
    .ps-scrim {{
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 76% 52% at 50% 52%, rgba(12,10,9,0.28) 0%, rgba(12,10,9,0.82) 100%),
        linear-gradient(180deg, rgba(12,10,9,0.68) 0%, rgba(12,10,9,0.30) 44%, rgba(12,10,9,0.88) 100%);
    }}
    .ps-cap {{
      position: absolute; top: 690px; left: 96px; width: 820px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px;
    }}
    .ps-lead {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 500;
      font-size: 48px; color: #EFE7D8; text-shadow: 0 4px 20px rgba(0,0,0,0.94);
    }}
    .ps-main {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 82px; line-height: 1.05; color: #FFFFFF; text-shadow: 0 6px 30px rgba(0,0,0,0.98);
    }}
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <img id="ps-photo" class="full-img ps-photo" src="{_esc(photo)}" alt="" data-layout-ignore />
      <div class="ps-scrim" data-layout-ignore></div>
      <div class="ps-cap">
        {f'<div class="ps-lead">{_esc(lead)}</div>' if lead else ''}
        <div id="ps-main" class="ps-main">{_esc(main)}</div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#ps-photo", { scale: 1.0 });')
    setup.append('gsap.set("#ps-main", { opacity: 0, y: 18 });')
    tl.append(f'tl.fromTo("#ps-photo", {{ scale: 1.0 }}, {{ scale: 1.09, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);')
    tl.append(f'tl.fromTo("#ps-main", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {main_at:.2f});')
    sfx.append((main_at, "thud", 0.20, "photo subtitle reveal"))
    return _base_cinema_css("#0D0C0B") + css, body, setup, tl, sfx


def kind_gallery_strip(s: dict, d: float, W: Callable, idx: int):
    """Two opposing horizontal rows of framed walnut-wood prints with UNIQUE photo/icon/diagram per slot."""
    slots = normalize_collage_slots(s, "gallery_strip")
    asset_keys = validate_unique_collage_slots(slots, "gallery_strip")
    title = s["title"]
    accent_word = s.get("accent", "")
    transition = s.get("transition", "paper_wipe")

    css = """
    .gs-row { position: absolute; left: -180px; display: flex; gap: 44px; align-items: center; }
    .gs-top { top: 270px; }
    .gs-bot { top: 830px; }
    .gs-frame {
      width: 310px; height: 356px; padding: 16px 16px 46px 16px;
      background: #FAF6ED; border: 6px solid #4A3525;
      box-shadow: 0 22px 44px rgba(24,18,12,0.28), 0 4px 10px rgba(24,18,12,0.18);
      display: flex; flex-direction: column; align-items: center; flex-shrink: 0;
    }
    .gs-pic { width: 266px; height: 266px; object-fit: cover; display: block; overflow: hidden; }
    .gs-pic.slot-svg svg { width: 266px; height: 266px; display: block; }
    .gs-tag { margin-top: 8px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #8E1B0E; }
    .gs-gutter { position: absolute; top: 684px; left: 96px; width: 820px; text-align: center; }
    .gs-title { font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 78px; line-height: 1.05; color: #1A1816; }
    .gs-em { color: #A62B17; }
    """

    top_parts, bot_parts = [], []
    for slot, key in zip(slots, asset_keys):
        tag = slot.get("tag") or slot.get("label") or ""
        vis_html = _render_slot_visual_html(slot, "gs-pic")
        card = f'<div class="gs-frame" data-slot-asset="{_esc(key)}">{vis_html}<div class="gs-tag">{_esc(tag)}</div></div>'
        if slot.get("_row", "top") == "top":
            top_parts.append(card)
        else:
            bot_parts.append(card)

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-collage-unique="true">
      <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
      <div id="gs-top" class="gs-row gs-top" data-layout-ignore>{"".join(top_parts)}</div>
      <div class="gs-gutter"><div id="gs-title" class="gs-title">{_accent_span(title, accent_word, "gs-em")}</div></div>
      <div id="gs-bot" class="gs-row gs-bot" data-layout-ignore>{"".join(bot_parts)}</div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += ['gsap.set("#gs-top", { x: -120 });', 'gsap.set("#gs-bot", { x: 110 });', 'gsap.set("#gs-title", { scale: 0.94 });']
    tl += [
        f'tl.fromTo("#gs-top", {{ x: -120 }}, {{ x: 75, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.fromTo("#gs-bot", {{ x: 110 }}, {{ x: -85, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.fromTo("#gs-title", {{ scale: 0.94 }}, {{ scale: 1.02, duration: {max(d, 0.5):.2f}, ease: "power1.out" }}, 0.0);',
    ]
    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_newspaper_collage(s: dict, d: float, W: Callable, idx: int):
    """Scattered taped Polaroid clippings on vintage newspaper desk — STRICTLY unique photo/icon/diagram per slot."""
    slots = normalize_collage_slots(s, "newspaper_collage", expected_count=4)
    asset_keys = validate_unique_collage_slots(slots, "newspaper_collage")
    lines = s["lines"]
    accent_word = s.get("accent", "")
    transition = s.get("transition", "zoom_in")

    css = """
    .nc-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .nc-vig { position: absolute; inset: 0; background: radial-gradient(ellipse 68% 58% at 50% 44%, rgba(16,13,10,0.36) 0%, rgba(10,9,8,0.80) 100%); }
    .nc-clip {
      position: absolute; width: 368px; padding: 14px 14px 44px 14px;
      background: #EFE7D8; box-shadow: 0 26px 52px rgba(0,0,0,0.64), 0 4px 12px rgba(0,0,0,0.42);
    }
    .nc-vis { width: 340px; height: 210px; object-fit: cover; display: block; overflow: hidden; }
    .nc-vis.slot-svg svg { width: 340px; height: 210px; display: block; }
    .nc-cap { margin-top: 10px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #2B241E; text-align: center; }
    .nc-tape { position: absolute; top: -16px; left: 126px; width: 116px; height: 32px; background: rgba(235,224,198,0.58); }
    #nc-c0 { top: 244px; left: 86px; }
    #nc-c1 { top: 274px; left: 548px; }
    #nc-c2 { top: 826px; left: 94px; }
    #nc-c3 { top: 846px; left: 540px; }
    .nc-lines { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .nc-band {
      position: absolute; top: 614px; left: 96px; width: 820px; text-align: center; padding: 14px 20px;
      background: radial-gradient(ellipse 92% 90% at 50% 50%, rgba(14,12,10,0.90) 0%, rgba(14,12,10,0.0) 100%);
    }
    .nc-sub { font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 54px; line-height: 1.10; color: #F4EFE4; text-shadow: 0 6px 26px rgba(0,0,0,0.96); }
    .nc-em { color: #FF8E5E; }
    """

    crops = ["50% 50%", "50% 45%", "50% 50%", "50% 55%"]
    clip_html = []
    for q, (slot, key) in enumerate(zip(slots, asset_keys)):
        lbl = slot.get("label") or f"ITEM 0{q + 1}"
        vis_html = _render_slot_visual_html(slot, "nc-vis", crops[q % len(crops)])
        clip_html.append(
            f'<div id="nc-c{q}" class="nc-clip" data-slot-asset="{_esc(key)}" data-layout-ignore><div class="nc-tape"></div>'
            f'{vis_html}'
            f'<div class="nc-cap">{_esc(lbl)}</div></div>'
        )
    sub_html = "<br />".join(_accent_span(ln, accent_word, "nc-em") for ln in lines)

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-collage-unique="true">
      <div id="nc-cam" class="nc-cam">
        <img class="full-img" src="assets/textures/newspaper-bg.jpg" alt="" data-layout-ignore />
        <div class="nc-vig" data-layout-ignore></div>
        <svg class="nc-lines" viewBox="0 0 1080 1920" data-layout-ignore>
          <line id="nc-l1" x1="454" y1="384" x2="548" y2="412" stroke="#D94A27" stroke-width="4" stroke-dasharray="12 10" />
          <line id="nc-l2" x1="462" y1="970" x2="540" y2="990" stroke="#D94A27" stroke-width="4" stroke-dasharray="12 10" />
        </svg>
        {"".join(clip_html)}
      </div>
      <div class="nc-band"><div class="nc-sub">{sub_html}</div></div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#nc-cam", { scale: 1.0 });',
        'gsap.set("#nc-c0", { x: -42, y: -24, rotation: -6.2 });',
        'gsap.set("#nc-c1", { opacity: 0, x: 56, y: -18, rotation: 5.8 });',
        'gsap.set("#nc-c2", { opacity: 0, x: -52, y: 40, rotation: -4.8 });',
        'gsap.set("#nc-c3", { opacity: 0, x: 52, y: 40, rotation: 6.4 });',
        'gsap.set("#nc-l1", { opacity: 0 });',
        'gsap.set("#nc-l2", { opacity: 0 });',
    ]
    tl += [
        f'tl.fromTo("#nc-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#nc-c0", { x: -42, y: -24, rotation: -6.2 }, { x: 0, y: 0, rotation: -3.6, duration: 0.36, ease: "expo.out" }, 0.0);',
        'tl.fromTo("#nc-c1", { opacity: 0, x: 56, y: -18, rotation: 5.8 }, { opacity: 1, x: 0, y: 0, rotation: 3.0, duration: 0.34, ease: "expo.out" }, 0.34);',
        'tl.fromTo("#nc-l1", { opacity: 0 }, { opacity: 0.85, duration: 0.24 }, 0.56);',
        'tl.fromTo("#nc-c2", { opacity: 0, x: -52, y: 40, rotation: -4.8 }, { opacity: 1, x: 0, y: 0, rotation: -2.4, duration: 0.34, ease: "expo.out" }, 0.72);',
        'tl.fromTo("#nc-c3", { opacity: 0, x: 52, y: 40, rotation: 6.4 }, { opacity: 1, x: 0, y: 0, rotation: 3.6, duration: 0.34, ease: "expo.out" }, 1.02);',
        'tl.fromTo("#nc-l2", { opacity: 0 }, { opacity: 0.85, duration: 0.24 }, 1.24);',
    ]
    sfx += [(0.36, "click", 0.18, "collage clip 2"), (0.74, "click", 0.18, "collage clip 3")]
    return _base_cinema_css("#1B1815") + css, body, setup, tl, sfx


def kind_headline_evidence(s: dict, d: float, W: Callable, idx: int):
    """Torn/taped press headline or official document clipping on vintage newspaper desk + animated highlighter sweep."""
    source = s.get("source", "DOKUMEN RESMI")
    date = s.get("date", "")
    headline = s["headline"]
    highlight = s.get("highlight", "")
    excerpt = s.get("excerpt", "")
    stamp = s.get("stamp", "")
    hl_at = W(s.get("hl_at"), min(0.45, d * 0.28))
    stamp_at = W(s.get("stamp_at"), min(d * 0.62, max(d - 1.15, 0.70))) if stamp else None
    surface = s.get("surface", "newspaper")
    bg_tex = "assets/textures/cutting-mat.jpg" if surface == "cutting_mat" else "assets/textures/newspaper-bg.jpg"
    transition = s.get("transition", "paper_wipe")

    css = """
    .he-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .he-vig {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 76% 62% at 50% 45%, rgba(14,12,10,0.22) 0%, rgba(10,9,8,0.82) 100%);
    }
    .he-clip {
      position: absolute; top: 300px; left: 108px; width: 804px;
      padding: 46px 46px 50px 46px;
      background: #F4EFE4;
      border-top: 6px solid #1A1816;
      border-bottom: 4px dashed rgba(26,24,22,0.34);
      box-shadow: 0 36px 76px rgba(0,0,0,0.68), 0 8px 20px rgba(0,0,0,0.44);
      display: flex; flex-direction: column; gap: 22px;
    }
    .he-tape-l {
      position: absolute; top: -20px; left: 76px; width: 148px; height: 38px;
      background: rgba(235,224,198,0.68);
    }
    .he-tape-r {
      position: absolute; top: -18px; right: 76px; width: 148px; height: 38px;
      background: rgba(235,224,198,0.68);
    }
    .he-meta {
      display: flex; justify-content: space-between; align-items: baseline; gap: 12px;
      padding-bottom: 14px; border-bottom: 2px solid rgba(26,24,22,0.24);
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700;
      letter-spacing: 0.04em; color: #544C43;
    }
    .he-head {
      font-family: "EB Garamond", serif; font-weight: 700;
      font-size: 62px; line-height: 1.12; color: #1A1816;
    }
    .he-hl-wrap { position: relative; display: inline-block; padding: 0 8px; }
    .he-hl-bar {
      position: absolute; left: 0; right: 0; bottom: 4px; height: 28px;
      background: rgba(186, 36, 20, 0.26);
    }
    .he-hl-txt { position: relative; color: #8E1B0E; font-style: italic; }
    .he-excerpt {
      font-family: "EB Garamond", serif; font-style: italic;
      font-size: 42px; line-height: 1.24; color: #363029;
      padding-left: 22px; border-left: 5px solid #A62B17;
    }
    .he-stamp {
      align-self: flex-start; margin-top: 8px;
      padding: 14px 28px; border: 5px solid #9B1E11; border-radius: 4px;
      background: rgba(244,239,228,0.96);
      font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700;
      letter-spacing: 0.05em; color: #9B1E11;
    }
    """

    raw_hl = str(headline)
    if highlight and highlight.lower() in raw_hl.lower():
        i0 = raw_hl.lower().find(highlight.lower())
        head_html = (
            f'{_esc(raw_hl[:i0])}'
            f'<span class="he-hl-wrap"><span id="he-hl-bar" class="he-hl-bar" data-layout-ignore></span>'
            f'<span class="he-hl-txt">{_esc(raw_hl[i0:i0+len(highlight)])}</span></span>'
            f'{_esc(raw_hl[i0+len(highlight):])}'
        )
        has_hl = True
    else:
        head_html = _esc(raw_hl)
        has_hl = False

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="he-cam" class="he-cam">
        <img class="full-img" src="{bg_tex}" alt="" data-layout-ignore />
        <div class="he-vig" data-layout-ignore></div>
        <div id="he-clip" class="he-clip">
          <div class="he-tape-l" data-layout-ignore></div>
          <div class="he-tape-r" data-layout-ignore></div>
          <div class="he-meta">
            <span>{_esc(source)}</span>
            {f'<span>{_esc(date)}</span>' if date else ''}
          </div>
          <div class="he-head">{head_html}</div>
          {f'<div id="he-excerpt" class="he-excerpt">{_esc(excerpt)}</div>' if excerpt else ''}
          {f'<div id="he-stamp" class="he-stamp">{_esc(stamp)}</div>' if stamp else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#he-cam", { scale: 1.0 });',
        'gsap.set("#he-clip", { y: 48, rotation: -2.4 });',
    ]
    tl += [
        f'tl.fromTo("#he-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#he-clip", { y: 48, rotation: -2.4 }, { y: 0, rotation: -0.9, duration: 0.40, ease: "expo.out" }, 0.0);',
    ]

    if has_hl:
        setup.append('gsap.set("#he-hl-bar", { scaleX: 0, transformOrigin: "left center" });')
        tl.append(f'tl.fromTo("#he-hl-bar", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.42, ease: "steps(6)" }}, {hl_at:.2f});')
        sfx.append((hl_at, "brush", 0.22, "evidence highlighter sweep"))

    if excerpt:
        ex_t = min(0.32, max(d - 2.30, 0.20))
        setup.append('gsap.set("#he-excerpt", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#he-excerpt", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {ex_t:.2f});')

    if stamp:
        st_t = min(max(stamp_at, hl_at + 0.45), max(d - 1.05, 0.55))
        setup.append('gsap.set("#he-stamp", { opacity: 0, scale: 1.24, rotation: -5.0 });')
        tl.append(f'tl.fromTo("#he-stamp", {{ opacity: 0, scale: 1.24, rotation: -5.0 }}, {{ opacity: 1, scale: 1.0, rotation: -1.6, duration: 0.26, ease: "steps(4)" }}, {st_t:.2f});')
        sfx.append((st_t, "stamp", 0.26, "evidence rubber stamp"))

    return _base_cinema_css("#1B1815") + css, body, setup, tl, sfx


def kind_diagram_board(s: dict, d: float, W: Callable, idx: int):
    """Editorial archival cause-effect flow diagram on emerald cutting mat (nodes + animated connectors + verdict)."""
    title = s["title"]
    # nodes: list of 2-3 tuples (label, status_text, tone: "ok"|"warn"|"err"|"ink", cue_or_None)
    nodes = s["nodes"][:3]
    # edges: list of labels between consecutive nodes, e.g. [("KONEKSI OK", "ok"), ("TERTUNDA / MACET", "err")]
    edges = s.get("edges", [])
    note = s.get("note", "")
    note_at = W(s.get("note_at"), min(d * 0.68, max(d - 1.15, 0.70))) if note else None
    transition = s.get("transition", "paper_wipe")

    css = """
    .db-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .db-sheet {
      position: absolute; top: 288px; left: 100px; width: 796px; height: 966px;
      padding: 42px 42px;
      background: #F4EFE4;
      border: 3px solid #2B241E;
      box-shadow: 0 36px 72px rgba(0,0,0,0.62), 0 8px 20px rgba(0,0,0,0.38);
      display: flex; flex-direction: column; gap: 22px;
    }
    .db-head {
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 50px; line-height: 1.06; color: #1A1816;
      padding-bottom: 14px; border-bottom: 2px solid rgba(26,24,22,0.22);
    }
    .db-flow {
      flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px;
    }
    .db-node {
      padding: 22px 28px; border: 3px solid #1A1816; background: #FAF6ED;
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
    }
    .db-node.ok { border-left: 12px solid #1B5E4B; }
    .db-node.err { border-left: 12px solid #A62B17; background: rgba(186,36,20,0.08); }
    .db-node.warn { border-left: 12px solid #C46B0B; background: rgba(196,107,11,0.08); }
    .db-node.ink { border-left: 12px solid #1A1816; }
    .db-n-lbl { font-family: "EB Garamond", serif; font-weight: 700; font-size: 46px; line-height: 1.06; color: #1A1816; }
    .db-n-st { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #2B241E; text-align: right; }
    .db-node.ok .db-n-st { color: #15513F; }
    .db-node.err .db-n-st { color: #8E1B0E; }
    .db-edge {
      display: flex; align-items: center; gap: 16px; padding-left: 24px;
    }
    .db-arrow { width: 32px; height: 42px; flex-shrink: 0; }
    .db-e-lbl { font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #4A433B; }
    .db-e-lbl.err { color: #8E1B0E; }
    .db-e-lbl.ok { color: #15513F; }
    .db-note {
      padding: 16px 24px; border: 4px solid #9B1E11; background: rgba(246,239,224,0.92);
      font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #9B1E11;
    }
    """

    flow_parts = []
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#db-cam", { scale: 1.0 });',
        'gsap.set("#db-sheet", { y: 42, rotation: -2.2 });',
    ]
    tl += [
        f'tl.fromTo("#db-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#db-sheet", { y: 42, rotation: -2.2 }, { y: 0, rotation: -0.7, duration: 0.40, ease: "expo.out" }, 0.0);',
    ]

    last_t = 0.14
    for q, node in enumerate(nodes):
        lbl, st_txt, tone = node[0], node[1], node[2]
        cue = node[3] if len(node) > 3 else None
        flow_parts.append(
            f'<div id="db-n-{q}" class="db-node {_esc(tone)}">'
            f'<div class="db-n-lbl">{_esc(lbl)}</div>'
            f'<div class="db-n-st">{_esc(st_txt)}</div>'
            "</div>"
        )
        at = max(W(cue, last_t + 0.55), last_t + 0.16) if q > 0 else W(cue, 0.16)
        at = min(at, max(d - 1.10, 0.16))
        last_t = at
        setup.append(f'gsap.set("#db-n-{q}", {{ opacity: 0, x: -24 }});')
        tl.append(f'tl.fromTo("#db-n-{q}", {{ opacity: 0, x: -24 }}, {{ opacity: 1, x: 0, duration: 0.30, ease: "expo.out" }}, {at:.2f});')
        sfx.append((at, "click" if tone != "err" else "thud", 0.20, f"diagram node {q}"))

        if q < len(nodes) - 1:
            e_lbl, e_state = edges[q] if q < len(edges) else ("", "ink")
            stroke_c = "#8E1B0E" if e_state == "err" else ("#15513F" if e_state == "ok" else "#2B241E")
            dash = ' stroke-dasharray="6 5"' if e_state == "err" else ""
            flow_parts.append(
                f'<div id="db-e-{q}" class="db-edge">'
                f'<svg class="db-arrow" viewBox="0 0 32 42" data-layout-ignore>'
                f'<line x1="16" y1="2" x2="16" y2="34" stroke="{stroke_c}" stroke-width="5"{dash}/>'
                f'<polyline points="7,25 16,36 25,25" fill="none" stroke="{stroke_c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
                f'</svg>'
                f'<div class="db-e-lbl {_esc(e_state)}">{_esc(e_lbl)}</div>'
                "</div>"
            )
            e_t = min(at + 0.22, max(d - 0.95, 0.25))
            setup.append(f'gsap.set("#db-e-{q}", {{ opacity: 0, y: -10 }});')
            tl.append(f'tl.fromTo("#db-e-{q}", {{ opacity: 0, y: -10 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {e_t:.2f});')

    if note:
        nt = min(max(note_at, last_t + 0.30), max(d - 0.95, 0.50))
        setup.append('gsap.set("#db-note", { opacity: 0, scale: 1.18, rotation: -3.6 });')
        tl.append(f'tl.fromTo("#db-note", {{ opacity: 0, scale: 1.18, rotation: -3.6 }}, {{ opacity: 1, scale: 1.0, rotation: -1.1, duration: 0.26, ease: "steps(4)" }}, {nt:.2f});')
        sfx.append((nt, "stamp", 0.26, "diagram verdict stamp"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="db-cam" class="db-cam">
        <img class="full-img" src="assets/textures/cutting-mat.jpg" alt="" data-layout-ignore />
        <div id="db-sheet" class="db-sheet">
          <div class="db-head">{_esc(title)}</div>
          <div class="db-flow">{"".join(flow_parts)}</div>
          {f'<div id="db-note" class="db-note">{_esc(note)}</div>' if note else ''}
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#173428") + css, body, setup, tl, sfx


def kind_hands_metaphor(s: dict, d: float, W: Callable, idx: int):
    """Tactile studio collage photo where center object morphs into an archival symbol ('?' / '×') + clean caption swap."""
    photo = s["photo"]
    cap_a = s["cap_a"]
    cap_b = s["cap_b"]
    symbol = s.get("symbol", "?")
    swap_at = min(max(W(s.get("swap_at"), d * 0.50), 0.35), max(d - 1.15, 0.40))
    transition = s.get("transition", "paper_wipe")

    css = """
    .hm-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .hm-disc {
      position: absolute; top: 760px; left: 390px; width: 300px; height: 300px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      background: #F1ECE1; box-shadow: 0 0 38px 28px #F1ECE1;
    }
    .hm-sym { font-family: "EB Garamond", serif; font-weight: 700; font-size: 164px; line-height: 1; color: #1A1816; }
    .hm-cap {
      position: absolute; top: 1054px; left: 96px; width: 820px; text-align: center;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 600;
      font-size: 52px; line-height: 1.12; color: #1A1816;
      text-shadow: 0 2px 16px rgba(241,236,225,0.95);
    }
    .hm-cap-b { color: #A62B17; font-weight: 700; font-size: 56px; }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="hm-cam" class="hm-cam" data-layout-ignore>
        <img class="full-img" src="{_esc(photo)}" alt="" />
      </div>
      <div id="hm-disc" class="hm-disc"><div class="hm-sym">{_esc(symbol)}</div></div>
      <div id="hm-a" class="hm-cap">{_esc(cap_a)}</div>
      <div id="hm-b" class="hm-cap hm-cap-b">{_esc(cap_b)}</div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += ['gsap.set("#hm-cam", { scale: 1.0 });', 'gsap.set("#hm-disc", { opacity: 0, scale: 0.72 });', 'gsap.set("#hm-b", { opacity: 0, y: 12 });']
    tl += [
        f'tl.fromTo("#hm-cam", {{ scale: 1.0 }}, {{ scale: 1.07, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.to("#hm-a", {{ opacity: 0, y: -10, duration: 0.14, ease: "power2.in" }}, {max(swap_at - 0.14, 0.05):.2f});',
        f'tl.fromTo("#hm-disc", {{ opacity: 0, scale: 0.72 }}, {{ opacity: 1, scale: 1.0, duration: 0.30, ease: "back.out(1.6)" }}, {swap_at:.2f});',
        f'tl.fromTo("#hm-b", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {swap_at + 0.02:.2f});',
    ]
    sfx.append((swap_at, "click", 0.22, "metaphor symbol morph"))
    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_spotlight_contrast(s: dict, d: float, W: Callable, idx: int):
    """Two-beat contrast: quiet cotton paper Beat A -> warm gallery spotlight Beat B (zero overlap!)."""
    a_lead, a_word, a_sub = s["a"]
    b_lead, b_word, b_sub = s["b"]
    swap_at = min(max(W(s.get("swap_at"), d * 0.50), 0.55), max(d - 1.25, 0.60))
    transition = s.get("transition", "paper_wipe")

    css = """
    .sc-layer { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sc-veil { position: absolute; inset: 0; background: radial-gradient(ellipse 72% 48% at 50% 42%, rgba(12,10,8,0.56) 0%, rgba(12,10,8,0.22) 100%); }
    .sc-center { position: absolute; top: 630px; left: 96px; width: 820px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 10px; }
    .sc-la { font-family: "EB Garamond", serif; font-style: italic; font-size: 52px; color: #3C352E; }
    .sc-wa { font-family: "EB Garamond", serif; font-weight: 700; font-size: 102px; line-height: 1.0; color: #1A1816; }
    .sc-sa { margin-top: 12px; font-family: "Space Mono", monospace; font-size: 30px; color: #463E36; }
    .sc-lb { font-family: "EB Garamond", serif; font-style: italic; font-size: 52px; color: #F0E8DA; text-shadow: 0 4px 18px rgba(0,0,0,0.90); }
    .sc-wb { font-family: "EB Garamond", serif; font-style: italic; font-weight: 700; font-size: 106px; line-height: 1.0; color: #FFFFFF; text-shadow: 0 8px 34px rgba(0,0,0,0.92); }
    .sc-sb { margin-top: 12px; font-family: "Space Mono", monospace; font-size: 30px; font-weight: 700; color: #FF8E5E; text-shadow: 0 3px 16px rgba(0,0,0,0.95); }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-plain-text="true">
      <div id="sc-a" class="sc-layer">
        <img id="sc-bga" class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="sc-center">
          <div class="sc-la">{_esc(a_lead)}</div>
          <div class="sc-wa">{_esc(a_word)}</div>
          {f'<div class="sc-sa">{_esc(a_sub)}</div>' if a_sub else ''}
        </div>
      </div>
      <div id="sc-b" class="sc-layer">
        <img id="sc-bgb" class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
        <div class="sc-veil" data-layout-ignore></div>
        <div class="sc-center">
          <div class="sc-lb">{_esc(b_lead)}</div>
          <div class="sc-wb">{_esc(b_word)}</div>
          {f'<div class="sc-sb">{_esc(b_sub)}</div>' if b_sub else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += ['gsap.set("#sc-bga", { scale: 1.0 });', 'gsap.set("#sc-b", { opacity: 0 });', 'gsap.set("#sc-bgb", { scale: 1.06 });']
    tl += [
        f'tl.fromTo("#sc-bga", {{ scale: 1.0 }}, {{ scale: 1.035, duration: {swap_at:.2f}, ease: "none" }}, 0.0);',
        f'tl.to("#sc-a", {{ opacity: 0, duration: 0.08, ease: "none" }}, {max(swap_at - 0.08, 0.05):.2f});',
        f'tl.to("#sc-b", {{ opacity: 1, duration: 0.16, ease: "power2.out" }}, {swap_at:.2f});',
        f'tl.fromTo("#sc-bgb", {{ scale: 1.06 }}, {{ scale: 1.0, duration: {max(d - swap_at, 0.4):.2f}, ease: "power1.out" }}, {swap_at:.2f});',
    ]
    sfx.append((swap_at, "thud", 0.24, "spotlight contrast swap"))
    return _base_cinema_css("#E8E1D2") + css, body, setup, tl, sfx


def kind_spotlight_finale(s: dict, d: float, W: Callable, idx: int):
    """Gallery spotlight finale tuned for seamless loop at VO end; supports optional visual prop (photo/icon/diagram)."""
    lead = s.get("lead", "")
    lines = s["lines"]
    accent_word = s.get("accent", "")
    sub = s.get("sub", "")
    has_visual = any(s.get(k) for k in ("photo", "icon", "diagram", "evidence"))
    q_at = min(W(s.get("q_at"), 0.28), max(d - 0.85, 0.10))
    transition = s.get("transition", "veil")

    stage_top = "300px" if has_visual else "470px"
    css = f"""
    .sf-veil {{
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 76% 52% at 50% 42%, rgba(12,10,8,0.58) 0%, rgba(12,10,8,0.22) 100%);
    }}
    .sf-stage {{
      position: absolute; top: {stage_top}; left: 96px; width: 820px;
      text-align: center; display: flex; flex-direction: column; align-items: center; gap: 16px;
    }}
    .sf-prop {{
      width: 340px; height: 210px; padding: 10px;
      background: #F4EFE4; box-shadow: 0 22px 48px rgba(0,0,0,0.62);
      margin-bottom: 10px; overflow: hidden;
    }}
    .sf-prop-vis {{ width: 320px; height: 190px; object-fit: cover; display: block; }}
    .sf-prop-vis.slot-svg svg {{ width: 320px; height: 190px; display: block; }}
    .sf-lead {{
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 500;
      font-size: 48px; color: #F2ECE0; text-shadow: 0 4px 18px rgba(0,0,0,0.90);
    }}
    .sf-q {{
      font-family: "EB Garamond", serif; font-weight: 700;
      font-size: 76px; line-height: 1.08; letter-spacing: -0.015em;
      color: #FFFFFF; text-shadow: 0 8px 34px rgba(0,0,0,0.95);
    }}
    .sf-em {{ font-style: italic; color: #FF8E5E; }}
    .sf-ul {{ display: block; width: 460px; height: 20px; margin-top: 2px; overflow: visible; }}
    .sf-sub {{
      margin-top: 10px; font-family: "Space Mono", monospace; font-size: 32px; font-weight: 700;
      letter-spacing: 0.04em; color: #FF8E5E; text-shadow: 0 4px 18px rgba(0,0,0,0.95);
    }}
    .sf-mark {{
      margin-top: 30px; font-family: "Inter", sans-serif; font-weight: 900;
      font-size: 32px; letter-spacing: 0.14em; color: #F2ECE0;
    }}
    .sf-dot {{ color: #FF8E5E; }}
    """

    prop_html = ""
    if has_visual:
        if s.get("evidence"):
            ev = s["evidence"]
            ev_src = ev.get("source", "BUKTI") if isinstance(ev, dict) else "BUKTI"
            ev_txt = ev.get("text", "") if isinstance(ev, dict) else str(ev)
            prop_html = (
                f'<div id="sf-prop" class="sf-prop" style="width:520px;height:auto;padding:18px 24px;text-align:left;border-top:5px solid #A62B17" data-layout-ignore>'
                f'<div style="font-family:&quot;Space Mono&quot;,monospace;font-size:30px;font-weight:700;color:#8E1B0E;margin-bottom:6px">{_esc(ev_src)}</div>'
                f'<div style="font-family:&quot;EB Garamond&quot;,serif;font-weight:700;font-size:34px;line-height:1.15;color:#1A1816">{_esc(ev_txt)}</div>'
                f'</div>'
            )
        else:
            vis_html = _render_slot_visual_html(s, "sf-prop-vis")
            prop_html = f'<div id="sf-prop" class="sf-prop" data-layout-ignore>{vis_html}</div>'

    q_html = "<br />".join(_accent_span(ln, accent_word, "sf-em") for ln in lines)
    plain_attr = '' if has_visual else ' data-plain-text="true"'

    body = f"""
    <div id="tr-wrap" class="tr-wrap"{plain_attr}>
      <img id="sf-bg" class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
      <div class="sf-veil" data-layout-ignore></div>
      <div id="sf-hold" class="sf-stage" data-hold>
        {prop_html}
        {f'<div class="sf-lead">{_esc(lead)}</div>' if lead else ''}
        <div id="sf-q" class="sf-q">{q_html}</div>
        <svg class="sf-ul" viewBox="0 0 460 20" data-layout-ignore>
          <path id="sf-ul-path" d="M 10 12 Q 150 4, 310 12 T 450 9" fill="none" stroke="#FF8E5E" stroke-width="4.5" stroke-linecap="round" />
        </svg>
        {f'<div id="sf-sub" class="sf-sub">{_esc(sub)}</div>' if sub else ''}
        <div id="sf-mark" class="sf-mark">FACT<span class="sf-dot">.</span></div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sf-bg", { scale: 1.0 });',
        'gsap.set("#sf-q", { opacity: 0, y: 18 });',
        'gsap.set("#sf-ul-path", { strokeDasharray: 460, strokeDashoffset: 460 });',
        'gsap.set("#sf-mark", { opacity: 0 });',
    ]

    settle_end = min(q_at + 0.45, max(d - 0.15, 0.35))
    tl += [
        f'tl.fromTo("#sf-bg", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {settle_end:.2f}, ease: "power1.out" }}, 0.0);',
        f'tl.fromTo("#sf-q", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "power2.out" }}, {q_at:.2f});',
        f'tl.fromTo("#sf-ul-path", {{ strokeDashoffset: 460 }}, {{ strokeDashoffset: 0, duration: 0.32, ease: "power2.out" }}, {q_at + 0.10:.2f});',
    ]
    if has_visual:
        setup.append('gsap.set("#sf-prop", { opacity: 0, y: 18, rotation: -2.0 });')
        tl.append('tl.fromTo("#sf-prop", { opacity: 0, y: 18, rotation: -2.0 }, { opacity: 1, y: 0, rotation: -0.8, duration: 0.32, ease: "expo.out" }, 0.06);')
    if sub:
        setup.append('gsap.set("#sf-sub", { opacity: 0, y: 12 });')
        tl.append(f'tl.fromTo("#sf-sub", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {q_at + 0.14:.2f});')
    tl.append(f'tl.fromTo("#sf-mark", {{ opacity: 0 }}, {{ opacity: 1.0, duration: 0.24, ease: "power1.out" }}, {q_at + 0.16:.2f});')
    sfx.append((q_at, "brush", 0.22, "finale spotlight underline"))

    return _base_cinema_css("#0F0D0B") + css, body, setup, tl, sfx


def kind_editorial_ledger_split(s: dict, d: float, W: Callable, idx: int):
    """Bright cotton-paper dual-ledger comparison (top positive vs bottom counter-metric + punchline banner)."""
    kicker = str(s.get("kicker", "") or "").strip()
    title = str(s.get("title", "") or "").strip()
    top_card = s.get("top_card", ("METRIK A", "+6,17%", "", ""))
    bot_card = s.get("bot_card", ("METRIK B", "3,01%", "", ""))
    vs_label = str(s.get("vs_label", "VS") or "VS").strip()
    punch = str(s.get("punch", "") or "").strip()
    bot_at = min(max(W(s.get("bot_at"), d * 0.42), 0.35), max(d - 1.40, 0.40))
    punch_at = min(max(W(s.get("punch_at"), d * 0.72), bot_at + 0.45), max(d - 0.85, 0.75)) if punch else None
    transition = s.get("transition", "paper_wipe")

    t_badge = str(top_card[0]) if len(top_card) > 0 else ""
    t_val = str(top_card[1]) if len(top_card) > 1 else ""
    t_det = str(top_card[2]) if len(top_card) > 2 else ""
    t_sub = str(top_card[3]) if len(top_card) > 3 else ""

    b_badge = str(bot_card[0]) if len(bot_card) > 0 else ""
    b_val = str(bot_card[1]) if len(bot_card) > 1 else ""
    b_det = str(bot_card[2]) if len(bot_card) > 2 else ""
    b_sub = str(bot_card[3]) if len(bot_card) > 3 else ""

    css = """
    .els-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .els-stage {
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 20px;
    }
    .els-head { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
    .els-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 20px; background: #141312; color: #FFFFFF; display: inline-block;
    }
    .els-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 50px;
      line-height: 1.06; letter-spacing: -0.025em; color: #141312;
    }
    .els-card {
      background: #FAF7F0; border: 4px solid #141312;
      box-shadow: 0 18px 38px rgba(20,16,12,0.16);
      display: flex; flex-direction: column;
    }
    .els-bar-top {
      background: #15513F; color: #FFFFFF; padding: 12px 26px;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.04em; text-transform: uppercase;
    }
    .els-bar-bot {
      background: #A62B17; color: #FFFFFF; padding: 12px 26px;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.04em; text-transform: uppercase;
    }
    .els-body {
      padding: 24px 28px; display: flex; justify-content: space-between; align-items: center; gap: 20px;
    }
    .els-val-g {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 74px;
      line-height: 0.98; letter-spacing: -0.03em; color: #15513F; white-space: nowrap;
    }
    .els-val-r {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 74px;
      line-height: 0.98; letter-spacing: -0.03em; color: #A62B17; white-space: nowrap;
    }
    .els-meta { flex: 1; display: flex; flex-direction: column; gap: 6px; text-align: right; }
    .els-det {
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 34px;
      line-height: 1.15; color: #141312;
    }
    .els-sub {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      line-height: 1.15; color: #4A433B;
    }
    .els-vs-row { display: flex; align-items: center; justify-content: center; gap: 18px; }
    .els-line { flex: 1; height: 3px; background: rgba(20,19,18,0.25); }
    .els-vs {
      padding: 8px 24px; background: #B52612; color: #FFFFFF;
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 32px;
      letter-spacing: 0.05em; box-shadow: 0 8px 20px rgba(181,38,18,0.28);
    }
    .els-punch {
      margin-top: 4px; padding: 20px 28px; background: #141312; color: #FFFFFF;
      border-left: 10px solid #D9441A;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 46px; line-height: 1.12; text-align: center;
      box-shadow: 0 18px 36px rgba(20,16,12,0.26);
    }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="els-cam" class="els-cam">
        <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="els-stage">
          <div class="els-head">
            {f'<div class="els-kicker">{_esc(kicker)}</div>' if kicker else ''}
            {f'<div class="els-title">{_esc(title)}</div>' if title else ''}
          </div>
          <div id="els-top" class="els-card">
            <div class="els-bar-top">{_esc(t_badge)}</div>
            <div class="els-body">
              <div class="els-val-g">{_esc(t_val)}</div>
              <div class="els-meta">
                {f'<div class="els-det">{_esc(t_det)}</div>' if t_det else ''}
                {f'<div class="els-sub">{_esc(t_sub)}</div>' if t_sub else ''}
              </div>
            </div>
          </div>
          <div id="els-vs-row" class="els-vs-row">
            <div class="els-line" data-layout-ignore></div>
            <div class="els-vs">{_esc(vs_label)}</div>
            <div class="els-line" data-layout-ignore></div>
          </div>
          <div id="els-bot" class="els-card">
            <div class="els-bar-bot">{_esc(b_badge)}</div>
            <div class="els-body">
              <div class="els-val-r">{_esc(b_val)}</div>
              <div class="els-meta">
                {f'<div class="els-det">{_esc(b_det)}</div>' if b_det else ''}
                {f'<div class="els-sub">{_esc(b_sub)}</div>' if b_sub else ''}
              </div>
            </div>
          </div>
          {f'<div id="els-punch" class="els-punch">{_esc(punch)}</div>' if punch else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#els-cam", { scale: 1.0 });',
        'gsap.set("#els-top", { opacity: 0, y: 20 });',
        'gsap.set("#els-vs-row", { opacity: 0, scale: 0.90 });',
        'gsap.set("#els-bot", { opacity: 0, y: 20 });',
    ]
    tl += [
        f'tl.fromTo("#els-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#els-top", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.30, ease: "expo.out" }, 0.14);',
        f'tl.fromTo("#els-vs-row", {{ opacity: 0, scale: 0.90 }}, {{ opacity: 1, scale: 1.0, duration: 0.22, ease: "power2.out" }}, {max(bot_at - 0.22, 0.25):.2f});',
        f'tl.fromTo("#els-bot", {{ opacity: 0, y: 20 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "expo.out" }}, {bot_at:.2f});',
    ]
    sfx.append((0.16, "paper_land", 0.20, "top ledger card"))
    sfx.append((bot_at, "click", 0.22, "bottom contrast card"))

    if punch and punch_at is not None:
        setup.append('gsap.set("#els-punch", { opacity: 0, y: 18 });')
        tl.append(f'tl.fromTo("#els-punch", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {punch_at:.2f});')
        sfx.append((punch_at, "thud", 0.24, "ledger punchline"))

    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def kind_commodity_grid(s: dict, d: float, W: Callable, idx: int):
    """Bright cotton-paper 10x10 matrix visualization that filters down to the highlighted share (e.g., 38% food basket)."""
    kicker = str(s.get("kicker", "KERANJANG INFLASI") or "").strip()
    title = str(s.get("title", "RATA-RATA 847 BARANG") or "").strip()
    total_label = str(s.get("total_label", "847 PAKET KOMODITAS BPS") or "").strip()
    hl_count = max(1, min(100, int(s.get("highlight_count", 38))))
    callout_num = str(s.get("callout_num", f"{hl_count}%") or "").strip()
    callout_text = str(s.get("callout_text", "PORSI BELANJA HARIAN") or "").strip()
    verdict = str(s.get("verdict", "") or "").strip()
    hl_at = min(max(W(s.get("highlight_at"), d * 0.42), 0.45), max(d - 1.25, 0.50))
    verdict_at = min(max(W(s.get("verdict_at"), d * 0.72), hl_at + 0.40), max(d - 0.75, 0.80)) if verdict else None
    transition = s.get("transition", "zoom_in")

    css = """
    .cg-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .cg-stage {
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px;
    }
    .cg-kicker {
      align-self: flex-start; font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 20px; background: #141312; color: #FFFFFF;
    }
    .cg-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 50px;
      line-height: 1.06; letter-spacing: -0.025em; color: #141312;
    }
    .cg-card {
      background: #FAF7F0; border: 4px solid #141312; padding: 24px 28px;
      box-shadow: 0 20px 44px rgba(20,16,12,0.18);
      display: flex; flex-direction: column; gap: 18px;
    }
    .cg-sub {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      color: #4A433B; padding-bottom: 10px; border-bottom: 2px solid rgba(20,19,18,0.18);
    }
    .cg-grid {
      display: grid; grid-template-columns: repeat(10, 1fr); gap: 8px;
      width: 100%;
    }
    .cg-cell {
      height: 32px; background: #3A342E; border-radius: 3px;
    }
    .cg-callout {
      display: flex; align-items: center; gap: 22px; padding-top: 10px;
      border-top: 2px solid rgba(20,19,18,0.18);
    }
    .cg-num {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 78px;
      line-height: 0.95; letter-spacing: -0.03em; color: #B52612; white-space: nowrap;
    }
    .cg-ctxt {
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 34px;
      line-height: 1.15; color: #141312;
    }
    .cg-verdict {
      padding: 18px 26px; background: #141312; color: #FFFFFF;
      border-left: 10px solid #B52612;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      line-height: 1.18; text-align: center;
      box-shadow: 0 16px 34px rgba(20,16,12,0.24);
    }
    """

    cells_html = "".join(
        f'<div id="cg-c-{i}" class="cg-cell {"cg-hot" if i < hl_count else "cg-dim"}" data-layout-ignore></div>'
        for i in range(100)
    )

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="cg-cam" class="cg-cam">
        <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="cg-stage">
          {f'<div class="cg-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="cg-title">{_esc(title)}</div>
          <div id="cg-card" class="cg-card">
            <div class="cg-sub">{_esc(total_label)}</div>
            <div class="cg-grid" data-layout-ignore>{cells_html}</div>
            <div id="cg-callout" class="cg-callout">
              <div class="cg-num">{_esc(callout_num)}</div>
              <div class="cg-ctxt">{_esc(callout_text)}</div>
            </div>
          </div>
          {f'<div id="cg-verdict" class="cg-verdict">{_esc(verdict)}</div>' if verdict else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#cg-cam", { scale: 1.0 });',
        'gsap.set("#cg-card", { opacity: 0, y: 20 });',
        'gsap.set("#cg-callout", { opacity: 0, y: 12 });',
    ]
    tl += [
        f'tl.fromTo("#cg-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#cg-card", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.30, ease: "expo.out" }, 0.10);',
        f'tl.to(".cg-dim", {{ backgroundColor: "#DDD5C6", opacity: 0.45, duration: 0.32, ease: "power2.out" }}, {hl_at:.2f});',
        f'tl.to(".cg-hot", {{ backgroundColor: "#B52612", scale: 1.06, duration: 0.28, stagger: 0.005, ease: "power2.out" }}, {hl_at:.2f});',
        f'tl.fromTo("#cg-callout", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }}, {hl_at + 0.14:.2f});',
    ]
    sfx.append((hl_at, "whoosh", 0.22, "commodity grid filter"))

    if verdict and verdict_at is not None:
        setup.append('gsap.set("#cg-verdict", { opacity: 0, y: 16 });')
        tl.append(f'tl.fromTo("#cg-verdict", {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {verdict_at:.2f});')
        sfx.append((verdict_at, "stamp", 0.24, "commodity grid verdict"))

    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def kind_data_bars_bright(s: dict, d: float, W: Callable, idx: int):
    """Bright cotton-paper editorial comparison bar chart (Vox / Big Alpha style, 2-3 generous rows + badge)."""
    kicker = str(s.get("kicker", "DATA PERBANDINGAN") or "").strip()
    title = str(s.get("title", "PERBANDINGAN ANGKA") or "").strip()
    rows = s["rows"]
    badge = str(s.get("badge", "") or "").strip()
    badge_at = W(s.get("badge_at"), min(d * 0.72, max(d - 0.85, 0.75))) if badge else None
    source = str(s.get("source", "") or "").strip()
    transition = s.get("transition", "paper_wipe")

    css = """
    .dbb-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .dbb-stage {
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px;
    }
    .dbb-kicker {
      align-self: flex-start; font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 20px; background: #141312; color: #FFFFFF;
    }
    .dbb-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 50px;
      line-height: 1.06; letter-spacing: -0.025em; color: #141312;
    }
    .dbb-card {
      background: #FAF7F0; border: 4px solid #141312; padding: 32px 34px;
      box-shadow: 0 22px 48px rgba(20,16,12,0.18);
      display: flex; flex-direction: column; gap: 26px;
    }
    .dbb-row { display: flex; flex-direction: column; gap: 10px; }
    .dbb-row-top { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
    .dbb-lbl { font-family: "Inter", sans-serif; font-weight: 800; font-size: 34px; color: #141312; }
    .dbb-val { font-family: "Inter", sans-serif; font-weight: 900; font-size: 62px; line-height: 0.98; color: #141312; white-space: nowrap; }
    .dbb-val.red { color: #B52612; }
    .dbb-val.green { color: #15513F; }
    .dbb-track {
      position: relative; width: 100%; height: 74px;
      border: 3px solid #141312; background: rgba(20,19,18,0.06); overflow: hidden;
    }
    .dbb-ticks {
      position: absolute; inset: 0;
      background-image: repeating-linear-gradient(90deg, transparent 0px, transparent 78px, rgba(20,19,18,0.14) 78px, rgba(20,19,18,0.14) 80px);
    }
    .dbb-bar-ink { position: absolute; top: 0; left: 0; height: 74px; background: #141312; }
    .dbb-bar-red { position: absolute; top: 0; left: 0; height: 74px; background: #B52612; }
    .dbb-bar-green { position: absolute; top: 0; left: 0; height: 74px; background: #15513F; }
    .dbb-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
      padding-top: 8px; flex-wrap: wrap;
    }
    .dbb-badge {
      padding: 12px 24px; background: #B52612; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      letter-spacing: 0.04em; box-shadow: 0 10px 22px rgba(181,38,18,0.26);
    }
    .dbb-source { font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; color: #4A433B; }
    """

    row_divs = []
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#dbb-cam", { scale: 1.0 });',
        'gsap.set("#dbb-card", { opacity: 0, y: 18 });',
    ]
    tl += [
        f'tl.fromTo("#dbb-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#dbb-card", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }, 0.08);',
    ]

    last_t = 0.16
    for q, (lbl, val, pct, cue, style) in enumerate(rows):
        bar_w = max(int(round(804 * float(pct) / 100.0)), 36)
        bcls = "dbb-bar-red" if style == "red" else ("dbb-bar-green" if style == "green" else "dbb-bar-ink")
        vcls = "red" if style == "red" else ("green" if style == "green" else "")
        row_divs.append(f"""
        <div class="dbb-row">
          <div class="dbb-row-top">
            <div class="dbb-lbl">{_esc(lbl)}</div>
            <div id="dbb-v-{q}" class="dbb-val {vcls}">{_esc(val)}</div>
          </div>
          <div class="dbb-track" data-layout-ignore>
            <div class="dbb-ticks" data-layout-ignore></div>
            <div id="dbb-b-{q}" class="{bcls}" style="width:{bar_w}px" data-layout-ignore></div>
          </div>
        </div>""")
        at = max(W(cue, last_t + 0.70), last_t + 0.20)
        at = min(at, max(d - 0.90, 0.22))
        last_t = at
        setup.append(f'gsap.set("#dbb-b-{q}", {{ scaleX: 0, transformOrigin: "left center" }});')
        setup.append(f'gsap.set("#dbb-v-{q}", {{ opacity: 0, y: 10 }});')
        tl.append(f'tl.fromTo("#dbb-b-{q}", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.52, ease: "expo.out" }}, {at:.2f});')
        tl.append(f'tl.fromTo("#dbb-v-{q}", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {at:.2f});')
        sfx.append((at, "whoosh" if style == "red" else "click", 0.20, f"bright bar {q}"))

    if badge and badge_at is not None:
        bt = min(max(badge_at, last_t + 0.25), max(d - 0.70, 0.45))
        setup.append('gsap.set("#dbb-badge", { opacity: 0, scale: 1.14, y: 8 });')
        tl.append(f'tl.fromTo("#dbb-badge", {{ opacity: 0, scale: 1.14, y: 8 }}, {{ opacity: 1, scale: 1.0, y: 0, duration: 0.24, ease: "power2.out" }}, {bt:.2f});')
        sfx.append((bt, "stamp", 0.24, "bright bar badge"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="dbb-cam" class="dbb-cam">
        <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="dbb-stage">
          {f'<div class="dbb-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="dbb-title">{_esc(title)}</div>
          <div id="dbb-card" class="dbb-card">
            {"".join(row_divs)}
            <div class="dbb-foot">
              {f'<div id="dbb-badge" class="dbb-badge">{_esc(badge)}</div>' if badge else ''}
              {f'<div class="dbb-source">{_esc(source)}</div>' if source else ''}
            </div>
          </div>
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def kind_line_chart_card(s: dict, d: float, W: Callable, idx: int):
    """Bright cotton-paper editorial trend line chart (SVG animated stroke draw + end dot + delta badge)."""
    kicker = str(s.get("kicker", "TREN KURS 2026") or "").strip()
    title = str(s.get("title", "PERGERAKAN ANGKA") or "").strip()
    points = s.get("points", [("JAN", 16725), ("APR", 17120), ("JUL", 17590), ("OKT", 18050), ("DES", 18431)])
    start_label = str(s.get("start_label", "") or "").strip()
    end_label = str(s.get("end_label", "") or "").strip()
    delta_badge = str(s.get("delta_badge", "") or "").strip()
    note = str(s.get("note", "") or "").strip()
    draw_at = min(max(W(s.get("draw_at"), 0.45), 0.20), max(d - 1.60, 0.30))
    end_at = min(max(W(s.get("end_at"), draw_at + 1.45), draw_at + 0.55), max(d - 0.90, 0.70))
    note_at = min(max(W(s.get("note_at"), d * 0.75), end_at + 0.20), max(d - 0.65, 0.85)) if note else None
    transition = s.get("transition", "zoom_in")

    vals = [float(p[1]) for p in points]
    vmin = min(vals)
    vmax = max(vals)
    vspan = max(vmax - vmin, 1e-6)
    pad_low = vmin - vspan * 0.16
    pad_high = vmax + vspan * 0.14
    span_total = max(pad_high - pad_low, 1e-6)

    svg_w, svg_h = 800, 320
    left_x, right_x = 46, 754
    top_y, bot_y = 34, 286
    coords = []
    n_pts = max(len(points) - 1, 1)
    for q, (_, val) in enumerate(points):
        px = round(left_x + (right_x - left_x) * (q / n_pts), 1)
        py = round(bot_y - ((float(val) - pad_low) / span_total) * (bot_y - top_y), 1)
        coords.append((px, py))

    line_pts_str = " ".join(f"{x},{y}" for x, y in coords)
    area_pts_str = f"{coords[0][0]},{bot_y} " + line_pts_str + f" {coords[-1][0]},{bot_y}"
    path_len = 0.0
    for q in range(1, len(coords)):
        dx = coords[q][0] - coords[q - 1][0]
        dy = coords[q][1] - coords[q - 1][1]
        path_len += (dx * dx + dy * dy) ** 0.5
    path_len = max(int(round(path_len + 40)), 200)

    x_labels_html = "".join(f'<span>{_esc(p[0])}</span>' for p in points)

    css = """
    .lc-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .lc-stage {
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px;
    }
    .lc-kicker {
      align-self: flex-start; font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 20px; background: #141312; color: #FFFFFF;
    }
    .lc-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 50px;
      line-height: 1.06; letter-spacing: -0.025em; color: #141312;
    }
    .lc-card {
      background: #FAF7F0; border: 4px solid #141312; padding: 28px 32px;
      box-shadow: 0 22px 48px rgba(20,16,12,0.18);
      display: flex; flex-direction: column; gap: 18px;
    }
    .lc-top-stats {
      display: flex; justify-content: space-between; align-items: center; gap: 14px;
      padding-bottom: 14px; border-bottom: 2px solid rgba(20,19,18,0.18);
    }
    .lc-stat-start {
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 42px; color: #3A342E;
    }
    .lc-stat-end {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 56px; color: #B52612;
    }
    .lc-delta {
      padding: 10px 20px; background: #B52612; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      white-space: nowrap;
    }
    .lc-svg { width: 100%; height: 320px; display: block; overflow: visible; }
    .lc-xaxis {
      display: flex; justify-content: space-between; align-items: center;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; color: #4A433B;
    }
    .lc-note {
      padding: 18px 26px; background: #141312; color: #FFFFFF;
      border-left: 10px solid #B52612;
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 34px;
      line-height: 1.18; text-align: center;
      box-shadow: 0 16px 34px rgba(20,16,12,0.24);
    }
    """

    sx, sy = coords[0]
    ex, ey = coords[-1]
    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="lc-cam" class="lc-cam">
        <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="lc-stage">
          {f'<div class="lc-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="lc-title">{_esc(title)}</div>
          <div id="lc-card" class="lc-card">
            <div class="lc-top-stats">
              <div class="lc-stat-start">{_esc(start_label)}</div>
              <div id="lc-end" class="lc-stat-end">{_esc(end_label)}</div>
              {f'<div id="lc-delta" class="lc-delta">{_esc(delta_badge)}</div>' if delta_badge else ''}
            </div>
            <svg class="lc-svg" viewBox="0 0 {svg_w} {svg_h}" data-layout-ignore>
              <line x1="20" y1="70" x2="780" y2="70" stroke="rgba(20,19,18,0.14)" stroke-width="2" stroke-dasharray="8 8" />
              <line x1="20" y1="178" x2="780" y2="178" stroke="rgba(20,19,18,0.14)" stroke-width="2" stroke-dasharray="8 8" />
              <line x1="20" y1="{bot_y}" x2="780" y2="{bot_y}" stroke="rgba(20,19,18,0.35)" stroke-width="3" />
              <polygon id="lc-area" points="{area_pts_str}" fill="rgba(181,38,18,0.12)" />
              <polyline id="lc-line" points="{line_pts_str}" fill="none" stroke="#B52612" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
              <circle id="lc-dot-s" cx="{sx}" cy="{sy}" r="12" fill="#141312" />
              <circle id="lc-dot-e" cx="{ex}" cy="{ey}" r="15" fill="#B52612" stroke="#FAF7F0" stroke-width="5" />
            </svg>
            <div class="lc-xaxis">{x_labels_html}</div>
          </div>
          {f'<div id="lc-note" class="lc-note">{_esc(note)}</div>' if note else ''}
        </div>
      </div>
    </div>
    """

    draw_dur = max(round(end_at - draw_at, 2), 0.55)
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#lc-cam", { scale: 1.0 });',
        'gsap.set("#lc-card", { opacity: 0, y: 18 });',
        f'gsap.set("#lc-line", {{ strokeDasharray: {path_len}, strokeDashoffset: {path_len} }});',
        'gsap.set("#lc-area", { opacity: 0 });',
        'gsap.set("#lc-dot-e", { opacity: 0, scale: 0.4, transformOrigin: "center center" });',
        'gsap.set("#lc-end", { opacity: 0, y: 10 });',
    ]
    tl += [
        f'tl.fromTo("#lc-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#lc-card", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }, 0.08);',
        f'tl.fromTo("#lc-line", {{ strokeDashoffset: {path_len} }}, {{ strokeDashoffset: 0, duration: {draw_dur:.2f}, ease: "power2.inOut" }}, {draw_at:.2f});',
        f'tl.to("#lc-area", {{ opacity: 1, duration: 0.35, ease: "power1.out" }}, {draw_at + draw_dur * 0.45:.2f});',
        f'tl.fromTo("#lc-dot-e", {{ opacity: 0, scale: 0.4 }}, {{ opacity: 1, scale: 1.0, duration: 0.24, ease: "back.out(1.8)" }}, {end_at:.2f});',
        f'tl.fromTo("#lc-end", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {end_at:.2f});',
    ]
    sfx.append((draw_at, "whoosh", 0.20, "line chart draw"))

    if delta_badge:
        setup.append('gsap.set("#lc-delta", { opacity: 0, scale: 1.15 });')
        tl.append(f'tl.fromTo("#lc-delta", {{ opacity: 0, scale: 1.15 }}, {{ opacity: 1, scale: 1.0, duration: 0.22, ease: "power2.out" }}, {end_at + 0.06:.2f});')
        sfx.append((end_at, "stamp", 0.22, "line chart peak delta"))

    if note and note_at is not None:
        setup.append('gsap.set("#lc-note", { opacity: 0, y: 14 });')
        tl.append(f'tl.fromTo("#lc-note", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {note_at:.2f});')

    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def kind_salary_drain_card(s: dict, d: float, W: Callable, idx: int):
    """Bright cotton-paper modern Indonesian payslip showing nominal raise crossed out by real-cost drains."""
    kicker = str(s.get("kicker", "SLIP GAJI RIIL") or "").strip()
    title = str(s.get("title", "KENAIKAN NOMINAL VS BIAYA RIIL") or "").strip()
    slip_header = str(s.get("slip_header", "TAMBAHAN UMP JAKARTA 2026") or "").strip()
    hero_amount = str(s.get("hero_amount", "+Rp333.115") or "").strip()
    hero_sub = str(s.get("hero_sub", "Kenaikan bruto +6,17% / bulan") or "").strip()
    drains = s.get("drains", [])
    stamp = str(s.get("stamp", "NUMPANG LEWAT") or "").strip()
    strike_at = min(max(W(s.get("strike_at"), d * 0.42), 0.45), max(d - 1.35, 0.50))
    stamp_at = min(max(W(s.get("stamp_at"), d * 0.72), strike_at + 0.45), max(d - 0.80, 0.85)) if stamp else None
    transition = s.get("transition", "paper_wipe")

    css = """
    .sd-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sd-stage {
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px;
    }
    .sd-kicker {
      align-self: flex-start; font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 20px; background: #141312; color: #FFFFFF;
    }
    .sd-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 48px;
      line-height: 1.06; letter-spacing: -0.025em; color: #141312;
    }
    .sd-slip {
      background: #FAF7F0; border: 4px solid #141312;
      box-shadow: 0 22px 48px rgba(20,16,12,0.18);
      display: flex; flex-direction: column;
    }
    .sd-slip-top {
      background: #141312; color: #FFFFFF; padding: 14px 28px;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
    }
    .sd-slip-body { padding: 26px 28px; display: flex; flex-direction: column; gap: 18px; }
    .sd-gain-box {
      position: relative; padding: 22px 24px;
      background: rgba(21,81,63,0.09); border-left: 10px solid #15513F;
      display: flex; flex-direction: column; gap: 6px;
    }
    .sd-gain-val-wrap { position: relative; display: inline-block; align-self: flex-start; }
    .sd-gain-val {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 76px;
      line-height: 0.98; letter-spacing: -0.03em; color: #15513F;
    }
    .sd-strike {
      position: absolute; left: -6px; right: -6px; top: 50%; height: 10px;
      background: #B52612;
    }
    .sd-gain-sub {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; color: #3A342E;
    }
    .sd-drains { display: flex; flex-direction: column; gap: 12px; }
    .sd-drain-row {
      padding: 16px 22px; background: #FFF2F0; border-left: 8px solid #B52612;
      display: flex; justify-content: space-between; align-items: center; gap: 14px;
    }
    .sd-d-lbl { font-family: "Inter", sans-serif; font-weight: 800; font-size: 32px; color: #141312; }
    .sd-d-val { font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px; color: #B52612; white-space: nowrap; }
    .sd-stamp {
      align-self: center; margin-top: 6px; padding: 14px 32px;
      border: 5px solid #B52612; background: #FAF7F0; color: #B52612;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 34px;
      letter-spacing: 0.05em; text-transform: uppercase;
      box-shadow: 0 10px 24px rgba(181,38,18,0.20);
    }
    """

    drain_html = []
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sd-cam", { scale: 1.0 });',
        'gsap.set("#sd-slip", { opacity: 0, y: 20 });',
        'gsap.set("#sd-strike", { scaleX: 0, transformOrigin: "left center" });',
    ]
    tl += [
        f'tl.fromTo("#sd-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#sd-slip", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }, 0.08);',
        f'tl.fromTo("#sd-strike", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.34, ease: "power2.out" }}, {strike_at:.2f});',
    ]
    sfx.append((0.12, "paper_land", 0.20, "payslip enter"))
    sfx.append((strike_at, "brush", 0.22, "payslip strikethrough"))

    for q, (lbl, val, cue) in enumerate(drains):
        drain_html.append(
            f'<div id="sd-dr-{q}" class="sd-drain-row">'
            f'<div class="sd-d-lbl">{_esc(lbl)}</div>'
            f'<div class="sd-d-val">{_esc(val)}</div>'
            "</div>"
        )
        at = min(max(W(cue, strike_at + 0.16 + q * 0.45), strike_at + 0.08), max(d - 0.90, 0.35))
        setup.append(f'gsap.set("#sd-dr-{q}", {{ opacity: 0, x: -24 }});')
        tl.append(f'tl.fromTo("#sd-dr-{q}", {{ opacity: 0, x: -24 }}, {{ opacity: 1, x: 0, duration: 0.26, ease: "expo.out" }}, {at:.2f});')
        sfx.append((at, "click", 0.18, f"payslip drain {q}"))

    if stamp and stamp_at is not None:
        setup.append('gsap.set("#sd-stamp", { opacity: 0, scale: 1.20, rotation: -4.5 });')
        tl.append(f'tl.fromTo("#sd-stamp", {{ opacity: 0, scale: 1.20, rotation: -4.5 }}, {{ opacity: 1, scale: 1.0, rotation: -1.5, duration: 0.24, ease: "steps(4)" }}, {stamp_at:.2f});')
        sfx.append((stamp_at, "stamp", 0.26, "payslip drain stamp"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sd-cam" class="sd-cam">
        <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="sd-stage">
          {f'<div class="sd-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="sd-title">{_esc(title)}</div>
          <div id="sd-slip" class="sd-slip">
            <div class="sd-slip-top">{_esc(slip_header)}</div>
            <div class="sd-slip-body">
              <div class="sd-gain-box">
                <div class="sd-gain-val-wrap">
                  <div class="sd-gain-val">{_esc(hero_amount)}</div>
                  <div id="sd-strike" class="sd-strike" data-layout-ignore></div>
                </div>
                <div class="sd-gain-sub">{_esc(hero_sub)}</div>
              </div>
              <div class="sd-drains">{"".join(drain_html)}</div>
              {f'<div id="sd-stamp" class="sd-stamp">{_esc(stamp)}</div>' if stamp else ''}
            </div>
          </div>
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def kind_stat_drop_card(s: dict, d: float, W: Callable, idx: int):
    """High-contrast dark spotlight column-drop chart (e.g. 2019 -> 2024 middle-class shrinkage)."""
    kicker = str(s.get("kicker", "DATA RESMI BPS") or "").strip()
    title = str(s.get("title", "PENYUSUTAN KELAS MENENGAH") or "").strip()
    left_col = s.get("left_col", ("2019", "57,33 Jt", 88))
    right_col = s.get("right_col", ("2024", "47,85 Jt", 64))
    delta_num = str(s.get("delta_num", "-9,48 JUTA") or "").strip()
    delta_sub = str(s.get("delta_sub", "KELAS MENENGAH RI TURUN KELAS") or "").strip()
    source = str(s.get("source", "BPS 2019–2024") or "").strip()
    drop_at = min(max(W(s.get("drop_at"), d * 0.38), 0.35), max(d - 1.35, 0.45))
    callout_at = min(max(W(s.get("callout_at"), drop_at + 0.45), drop_at + 0.25), max(d - 0.85, 0.70))
    transition = s.get("transition", "veil")

    l_yr, l_val, l_pct = str(left_col[0]), str(left_col[1]), int(left_col[2])
    r_yr, r_val, r_pct = str(right_col[0]), str(right_col[1]), int(right_col[2])
    l_h = max(int(round(290 * l_pct / 100.0)), 80)
    r_h = max(int(round(290 * r_pct / 100.0)), 80)

    css = f"""
    .sdc-cam {{ position: absolute; inset: 0; width: 1080px; height: 1920px; }}
    .sdc-veil {{
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 80% 58% at 50% 42%, rgba(12,10,8,0.52) 0%, rgba(10,9,8,0.88) 100%);
    }}
    .sdc-stage {{
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px; align-items: center; text-align: center;
    }}
    .sdc-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 22px; background: #B52612; color: #FFFFFF;
    }}
    .sdc-title {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 48px;
      line-height: 1.08; letter-spacing: -0.025em; color: #FFFFFF;
    }}
    .sdc-chart {{
      width: 100%; height: 420px; padding: 24px 48px 20px 48px;
      background: rgba(20,18,16,0.86); border: 3px solid rgba(244,239,228,0.28);
      display: flex; justify-content: space-around; align-items: flex-end; gap: 24px;
    }}
    .sdc-col-wrap {{
      display: flex; flex-direction: column; align-items: center; gap: 10px; width: 240px;
    }}
    .sdc-col-val {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 48px; color: #FFFFFF;
    }}
    .sdc-col-val.coral {{ color: #FF8E5E; }}
    .sdc-bar-l {{
      width: 170px; height: {l_h}px; background: #F4EFE4;
    }}
    .sdc-bar-r {{
      width: 170px; height: {r_h}px; background: #FF7A45;
    }}
    .sdc-col-yr {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px; color: #F2ECE0;
    }}
    .sdc-arrow-box {{
      align-self: center; display: flex; flex-direction: column; align-items: center; gap: 8px;
      padding-bottom: 64px;
    }}
    .sdc-callout {{
      width: 100%; padding: 22px 28px;
      background: rgba(181,38,18,0.22); border: 4px solid #FF7A45;
      display: flex; flex-direction: column; align-items: center; gap: 6px;
    }}
    .sdc-dnum {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 80px;
      line-height: 0.98; letter-spacing: -0.03em; color: #FF8E5E;
    }}
    .sdc-dsub {{
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 34px;
      line-height: 1.15; color: #FFFFFF;
    }}
    .sdc-src {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; color: #F2ECE0;
    }}
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sdc-cam" class="sdc-cam">
        <img class="full-img" src="assets/textures/dark-spotlight.jpg" alt="" data-layout-ignore />
        <div class="sdc-veil" data-layout-ignore></div>
        <div class="sdc-stage">
          {f'<div class="sdc-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="sdc-title">{_esc(title)}</div>
          <div class="sdc-chart">
            <div class="sdc-col-wrap">
              <div id="sdc-vl" class="sdc-col-val">{_esc(l_val)}</div>
              <div id="sdc-bl" class="sdc-bar-l" data-layout-ignore></div>
              <div class="sdc-col-yr">{_esc(l_yr)}</div>
            </div>
            <div id="sdc-arr" class="sdc-arrow-box" data-layout-ignore>
              <svg width="88" height="120" viewBox="0 0 88 120" data-layout-ignore>
                <line x1="22" y1="16" x2="66" y2="90" stroke="#FF7A45" stroke-width="10" stroke-linecap="round" />
                <polyline points="40,94 68,94 68,66" fill="none" stroke="#FF7A45" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="sdc-col-wrap">
              <div id="sdc-vr" class="sdc-col-val coral">{_esc(r_val)}</div>
              <div id="sdc-br" class="sdc-bar-r" data-layout-ignore></div>
              <div class="sdc-col-yr">{_esc(r_yr)}</div>
            </div>
          </div>
          <div id="sdc-callout" class="sdc-callout">
            <div class="sdc-dnum">{_esc(delta_num)}</div>
            <div class="sdc-dsub">{_esc(delta_sub)}</div>
          </div>
          {f'<div class="sdc-src">{_esc(source)}</div>' if source else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sdc-cam", { scale: 1.0 });',
        'gsap.set("#sdc-bl", { scaleY: 0, transformOrigin: "bottom center" });',
        'gsap.set("#sdc-vl", { opacity: 0, y: 10 });',
        'gsap.set("#sdc-arr", { opacity: 0, y: -12 });',
        'gsap.set("#sdc-br", { scaleY: 0, transformOrigin: "bottom center" });',
        'gsap.set("#sdc-vr", { opacity: 0, y: 10 });',
        'gsap.set("#sdc-callout", { opacity: 0, scale: 0.94, y: 16 });',
    ]
    tl += [
        f'tl.fromTo("#sdc-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#sdc-bl", { scaleY: 0 }, { scaleY: 1, duration: 0.42, ease: "expo.out" }, 0.14);',
        'tl.fromTo("#sdc-vl", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }, 0.22);',
        f'tl.fromTo("#sdc-arr", {{ opacity: 0, y: -12 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {max(drop_at - 0.12, 0.25):.2f});',
        f'tl.fromTo("#sdc-br", {{ scaleY: 0 }}, {{ scaleY: 1, duration: 0.42, ease: "expo.out" }}, {drop_at:.2f});',
        f'tl.fromTo("#sdc-vr", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {drop_at + 0.08:.2f});',
        f'tl.fromTo("#sdc-callout", {{ opacity: 0, scale: 0.94, y: 16 }}, {{ opacity: 1, scale: 1.0, y: 0, duration: 0.28, ease: "power2.out" }}, {callout_at:.2f});',
    ]
    sfx.append((drop_at, "whoosh", 0.20, "stat drop second column"))
    sfx.append((callout_at, "thud", 0.26, "stat drop callout"))

    return _base_cinema_css("#0F0D0B") + css, body, setup, tl, sfx


def kind_cheatsheet_finale(s: dict, d: float, W: Callable, idx: int):
    """Bright cotton-paper Save-able 3-row Cheat-Sheet summary + dark serial Episode-02 teaser + FACT. mark."""
    kicker = str(s.get("kicker", "SIMPAN RINGKASANNYA") or "").strip()
    title = str(s.get("title", "RINGKASAN HITUNGAN") or "").strip()
    rows = s.get("rows", [])
    teaser_tag = str(s.get("teaser_tag", "EPISODE 02") or "").strip()
    teaser_text = str(s.get("teaser_text", "") or "").strip()
    teaser_at = min(max(W(s.get("teaser_at"), min(d * 0.36, 1.10)), 0.35), max(d - 0.80, 0.40)) if teaser_text else None
    transition = s.get("transition", "paper_wipe")

    css = """
    .cf-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .cf-stage {
      position: absolute; top: 292px; left: 88px; width: 880px;
      display: flex; flex-direction: column; gap: 18px;
    }
    .cf-kicker {
      align-self: flex-start; font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase;
      padding: 8px 22px; background: #15513F; color: #FFFFFF;
    }
    .cf-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 48px;
      line-height: 1.06; letter-spacing: -0.025em; color: #141312;
    }
    .cf-card {
      background: #FAF7F0; border: 4px solid #141312; padding: 24px 28px;
      box-shadow: 0 22px 48px rgba(20,16,12,0.18);
      display: flex; flex-direction: column; gap: 14px;
    }
    .cf-row {
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
      padding: 16px 20px; background: #FFFFFF; border: 2px solid rgba(20,19,18,0.18);
    }
    .cf-lbl { font-family: "Inter", sans-serif; font-weight: 800; font-size: 32px; color: #141312; }
    .cf-pill-g {
      padding: 8px 18px; background: #15513F; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; white-space: nowrap;
    }
    .cf-pill-r {
      padding: 8px 18px; background: #B52612; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; white-space: nowrap;
    }
    .cf-pill-k {
      padding: 8px 18px; background: #141312; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; white-space: nowrap;
    }
    .cf-teaser {
      padding: 22px 28px; background: #141312; color: #FFFFFF;
      border-left: 10px solid #B52612;
      display: flex; flex-direction: column; gap: 8px;
      box-shadow: 0 18px 36px rgba(20,16,12,0.26);
    }
    .cf-ttag {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.06em; color: #FF8E5E; text-transform: uppercase;
    }
    .cf-ttxt {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 40px;
      line-height: 1.12; color: #FFFFFF;
    }
    .cf-mark {
      align-self: center; margin-top: 6px;
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 34px;
      letter-spacing: 0.14em; color: #141312;
    }
    .cf-dot { color: #B52612; }
    """

    row_divs = []
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#cf-cam", { scale: 1.0 });',
        'gsap.set("#cf-card", { opacity: 0, y: 16 });',
        'gsap.set("#cf-mark", { opacity: 0 });',
    ]
    tl += [
        f'tl.fromTo("#cf-cam", {{ scale: 1.0 }}, {{ scale: 1.04, duration: {max(d - 0.10, 0.4):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#cf-card", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.26, ease: "expo.out" }, 0.08);',
    ]

    for q, (lbl, val, tone) in enumerate(rows):
        pcls = "cf-pill-g" if tone == "green" else ("cf-pill-r" if tone == "red" else "cf-pill-k")
        row_divs.append(
            f'<div id="cf-r-{q}" class="cf-row">'
            f'<div class="cf-lbl">{_esc(lbl)}</div>'
            f'<div class="{pcls}">{_esc(val)}</div>'
            "</div>"
        )
        rt = round(0.16 + q * 0.14, 2)
        setup.append(f'gsap.set("#cf-r-{q}", {{ opacity: 0, x: -18 }});')
        tl.append(f'tl.fromTo("#cf-r-{q}", {{ opacity: 0, x: -18 }}, {{ opacity: 1, x: 0, duration: 0.22, ease: "power2.out" }}, {rt:.2f});')

    if teaser_text and teaser_at is not None:
        setup.append('gsap.set("#cf-teaser", { opacity: 0, y: 18 });')
        tl.append(f'tl.fromTo("#cf-teaser", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }}, {teaser_at:.2f});')
        tl.append(f'tl.fromTo("#cf-mark", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.20, ease: "power1.out" }}, {min(teaser_at + 0.16, max(d - 0.30, 0.20)):.2f});')
        sfx.append((teaser_at, "thud", 0.24, "cheatsheet episode 2 teaser"))
    else:
        tl.append('tl.fromTo("#cf-mark", { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power1.out" }, 0.55);')

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="cf-cam" class="cf-cam">
        <img class="full-img" src="assets/textures/paper-cream.jpg" alt="" data-layout-ignore />
        <div class="cf-stage">
          {f'<div class="cf-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="cf-title">{_esc(title)}</div>
          <div id="cf-card" class="cf-card">{"".join(row_divs)}</div>
          {f'<div id="cf-teaser" class="cf-teaser"><div class="cf-ttag">{_esc(teaser_tag)}</div><div class="cf-ttxt">{_esc(teaser_text)}</div></div>' if teaser_text else ''}
          <div id="cf-mark" class="cf-mark">FACT<span class="cf-dot">.</span></div>
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#EDE6D8") + css, body, setup, tl, sfx


def _parse_id_number(txt: str):
    """Parse Indonesian formatted number string into (prefix, value, decimals, use_dots, suffix) or None."""
    m = re.match(r'^([+-]?\s*(?:Rp\s*)?)([0-9]+(?:\.[0-9]{3})*(?:,[0-9]+)?)(.*)$', str(txt).strip())
    if not m:
        return None
    prefix, num_raw, suffix = m.group(1), m.group(2), m.group(3)
    use_dots = "." in num_raw
    clean_num = num_raw.replace(".", "")
    decimals = len(clean_num.split(",", 1)[1]) if "," in clean_num else 0
    try:
        val = float(clean_num.replace(",", "."))
    except ValueError:
        return None
    return prefix, val, decimals, use_dots, suffix


def _format_id_number(val: float, prefix: str, decimals: int, use_dots: bool, suffix: str) -> str:
    if decimals > 0:
        fixed = f"{val:.{decimals}f}"
        int_part, dec_part = fixed.split(".", 1)
    else:
        int_part = str(int(round(val)))
        dec_part = ""
    if use_dots:
        digits = int_part.lstrip("-")
        sign = "-" if int_part.startswith("-") else ""
        parts = []
        while len(digits) > 3:
            parts.append(digits[-3:])
            digits = digits[:-3]
        parts.append(digits)
        int_part = sign + ".".join(reversed(parts))
    num_str = f"{int_part},{dec_part}" if decimals > 0 else int_part
    return f"{prefix}{num_str}{suffix}"


def _countup_tween_js(
    el_id: str,
    start_val: float,
    end_val: float,
    prefix: str,
    suffix: str,
    decimals: int,
    use_dots: bool,
    at_s: float,
    dur_s: float = 0.42,
    ease: str = "power2.out",
) -> Tuple[str, str]:
    """Return (setup_line, tl_line) for deterministic GSAP number count-up (no Date.now/Math.random)."""
    var_el = f"_el_{el_id.replace('-', '_')}"
    var_obj = f"_cu_{el_id.replace('-', '_')}"
    init_str = _format_id_number(start_val, prefix, decimals, use_dots, suffix)
    p_js = json.dumps(prefix)
    s_js = json.dumps(suffix)
    if decimals > 0:
        fmt_expr = f"({var_obj}.v).toFixed({decimals}).split('.')"
    else:
        fmt_expr = f"[String(Math.round({var_obj}.v))]"
    if use_dots:
        dot_expr = r"parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');"
    else:
        dot_expr = ""
    join_expr = "parts.join(',')" if decimals > 0 else "parts[0]"
    setup_line = (
        f'const {var_el} = document.getElementById("{el_id}"); '
        f'const {var_obj} = {{ v: {start_val} }}; '
        f'if ({var_el}) {var_el}.textContent = {json.dumps(init_str)};'
    )
    tl_line = (
        f'tl.to({var_obj}, {{ v: {end_val}, duration: {dur_s:.2f}, ease: "{ease}", '
        f'onUpdate: () => {{ if (!{var_el}) return; const parts = {fmt_expr}; {dot_expr} '
        f'{var_el}.textContent = {p_js} + {join_expr} + {s_js}; }} }}, {at_s:.2f});'
    )
    return setup_line, tl_line


def _swiss_grid_svg(idx: int, dark: bool = False) -> str:
    """Subtle architectural 72px Swiss grid + intersection dots with soft radial fade (data-layout-ignore)."""
    gid = f"swg_{idx}"
    mid = f"swm_{idx}"
    line_c = "rgba(255,255,255,0.065)" if dark else "rgba(20,20,20,0.055)"
    dot_c = "rgba(255,255,255,0.14)" if dark else "rgba(20,20,20,0.12)"
    lines = []
    for x in range(108, 1080, 72):
        lines.append(f'<line x1="{x}" y1="0" x2="{x}" y2="1920" stroke="{line_c}" stroke-width="1.5" />')
    for y in range(144, 1920, 72):
        lines.append(f'<line x1="0" y1="{y}" x2="1080" y2="{y}" stroke="{line_c}" stroke-width="1.5" />')
    dots = []
    for x in range(180, 972, 144):
        for y in range(288, 1656, 144):
            dots.append(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{dot_c}" />')
    return (
        f'<svg class="sw-grid" viewBox="0 0 1080 1920" data-layout-ignore>'
        f'<defs><radialGradient id="{gid}" cx="50%" cy="46%" r="54%">'
        f'<stop offset="0%" stop-color="#fff" stop-opacity="1"/>'
        f'<stop offset="72%" stop-color="#fff" stop-opacity="0.55"/>'
        f'<stop offset="100%" stop-color="#fff" stop-opacity="0"/>'
        f'</radialGradient><mask id="{mid}"><rect width="1080" height="1920" fill="url(#{gid})"/></mask></defs>'
        f'<g mask="url(#{mid})">{"".join(lines)}{"".join(dots)}</g>'
        f'</svg>'
    )


def kind_swiss_hook(s: dict, d: float, W: Callable, idx: int):
    """Borderless Swiss luminous opening hook: word-by-word kinetic type + full-bleed soft-edge 35mm photo + <2s beat."""
    kicker = str(s.get("kicker", "") or "").strip()
    anchor = str(s.get("anchor", "") or "").strip()
    hero = str(s.get("hero", "") or "").strip()
    photo = s["photo"]
    pos = s.get("object_position", "50% 48%")
    beat_text = str(s.get("beat_text", "") or "").strip()
    raw_bt = W(s.get("beat_at"), min(1.35, max(d * 0.52, 0.90)))
    beat_t = round(min(max(raw_bt, 0.70), min(2.05, max(d - 0.55, 0.75))), 3)

    anchor_words = _split_words(anchor)
    hero_words = _split_words(hero)

    a_times: List[float] = []
    for i in range(len(anchor_words)):
        a_times.append(round(0.02 + i * 0.05, 3))
    h_start = round((a_times[-1] + 0.07) if a_times else 0.06, 3)
    h_times: List[float] = []
    for i in range(len(hero_words)):
        h_times.append(round(min(h_start + i * 0.06, 0.34), 3))
    ul_t = round(min((h_times[-1] + 0.08) if h_times else 0.38, 0.44), 3)

    css = f"""
    .sw-cam {{ position: absolute; inset: 0; width: 1080px; height: 1920px; }}
    .sw-bg-light {{
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 86% 62% at 50% 40%, #FFFDF8 0%, #FAF7F2 56%, #EFE9DF 100%);
    }}
    .sw-grid {{ position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }}
    .sh-head {{
      position: absolute; top: 306px; left: 96px; width: 840px;
      display: flex; flex-direction: column; align-items: flex-start; gap: 14px;
    }}
    .sh-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #524D47;
    }}
    .sh-anchor {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 90px;
      line-height: 0.98; letter-spacing: -0.035em; color: #141414;
    }}
    .sh-hero {{
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 94px;
      line-height: 0.98; letter-spacing: -0.035em; color: #CC1A21;
    }}
    .sh-tok {{ display: inline-block; }}
    .sh-ul {{ display: block; width: 460px; height: 18px; margin-top: 2px; overflow: visible; }}
    .sh-photo-wrap {{
      position: absolute; top: 726px; left: 96px; width: 888px; height: 550px;
      overflow: hidden; box-shadow: 0 28px 64px rgba(20,16,12,0.22);
    }}
    .sh-photo {{
      width: 100%; height: 100%; object-fit: cover; object-position: {pos}; display: block;
      transform-origin: 50% 50%;
    }}
    .sh-beat {{
      position: absolute; top: 1246px; left: 120px;
      padding: 14px 28px; background: #141414; color: #FFFFFF;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      letter-spacing: 0.03em; box-shadow: 0 14px 32px rgba(0,0,0,0.28);
    }}
    """

    anchor_html = " ".join(f'<span id="sh-aw-{i}" class="sh-tok">{_esc(w)}</span>' for i, w in enumerate(anchor_words))
    hero_html = " ".join(f'<span id="sh-hw-{i}" class="sh-tok">{_esc(w)}</span>' for i, w in enumerate(hero_words))

    body = f"""
    <div id="tr-wrap" class="tr-wrap" data-hook-progressive="true" data-cover-style="swiss_hook" data-s01-beat-at="{beat_t:.3f}">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-light" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=False)}
        <div class="sh-head">
          {f'<div id="sh-kicker" class="sh-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div id="sh-anchor" class="sh-anchor">{anchor_html}</div>
          <div id="sh-hero" class="sh-hero">{hero_html}</div>
          <svg class="sh-ul" viewBox="0 0 460 18" data-layout-ignore>
            <path id="sh-ul-path" d="M 4 11 Q 180 4, 456 9" fill="none" stroke="#CC1A21" stroke-width="7" stroke-linecap="round" />
          </svg>
        </div>
        <div id="sh-photo-wrap" class="sh-photo-wrap">
          <img id="sh-photo" class="sh-photo" src="{_esc(photo)}" alt="" data-layout-ignore />
        </div>
        {f'<div id="sh-beat" class="sh-beat">{_esc(beat_text)}</div>' if beat_text else ''}
      </div>
    </div>
    """

    setup = [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        'gsap.set("#sh-photo", { scale: 1.0, y: 0 });',
        'gsap.set("#sh-ul-path", { strokeDasharray: 460, strokeDashoffset: 460 });',
    ]
    tl = [
        f'tl.fromTo("#sh-photo", {{ scale: 1.0, y: 0 }}, {{ scale: 1.12, y: -12, duration: {max(d - 0.04, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo("#sh-ul-path", {{ strokeDashoffset: 460 }}, {{ strokeDashoffset: 0, duration: 0.30, ease: "power2.out" }}, {ul_t:.3f});',
    ]
    sfx = [(ul_t, "brush", 0.18, "swiss hook underline")]

    for i, wt in enumerate(a_times):
        setup.append(f'gsap.set("#sh-aw-{i}", {{ opacity: 0.08, y: 14 }});')
        tl.append(f'tl.fromTo("#sh-aw-{i}", {{ opacity: 0.08, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }}, {wt:.3f});')
    for i, wt in enumerate(h_times):
        setup.append(f'gsap.set("#sh-hw-{i}", {{ opacity: 0, y: 18 }});')
        tl.append(f'tl.fromTo("#sh-hw-{i}", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }}, {wt:.3f});')
    if h_times:
        sfx.append((h_times[0], "thud", 0.20, "swiss hook hero hit"))

    if beat_text:
        setup.append('gsap.set("#sh-beat", { opacity: 0, y: 16 });')
        tl.append(f'tl.fromTo("#sh-beat", {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.22, ease: "expo.out" }}, {beat_t:.3f});')
        sfx.append((beat_t, "click", 0.18, "swiss hook beat"))

    return _base_cinema_css("#FAF7F2") + css, body, setup, tl, sfx


def kind_swiss_polarity_numbers(s: dict, d: float, W: Callable, idx: int):
    """Deep obsidian borderless kinetic number showdown -> dims background as center punchline slams in."""
    kicker = str(s.get("kicker", "") or "").strip()
    top_num = str(s.get("top_num", "+6,17%") or "").strip()
    top_sub = str(s.get("top_sub", "") or "").strip()
    bot_num = str(s.get("bot_num", "3,01%") or "").strip()
    bot_sub = str(s.get("bot_sub", "") or "").strip()
    punch_top = str(s.get("punch_top", "") or "").strip()
    punch_main = str(s.get("punch_main", "") or "").strip()
    bot_at = min(max(W(s.get("bot_at"), d * 0.42), 0.35), max(d - 2.20, 0.45))
    punch_at = min(max(W(s.get("punch_at"), d * 0.72), bot_at + 0.50), max(d - 1.55, 0.80))
    transition = s.get("transition", "cut")

    css = """
    .sw-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sw-bg-dark {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 68% 42% at 50% 42%, rgba(255,69,58,0.10) 0%, rgba(6,6,7,0) 70%),
        #060607;
    }
    .sw-grid { position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }
    .spn-stack {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 36px;
    }
    .spn-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #B5B0A6;
    }
    .spn-block { display: flex; flex-direction: column; gap: 6px; }
    .spn-num-g {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 168px;
      line-height: 0.94; letter-spacing: -0.04em; color: #2EE59D;
    }
    .spn-num-w {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 154px;
      line-height: 0.94; letter-spacing: -0.04em; color: #FFFFFF;
    }
    .spn-sub {
      font-family: "Inter", sans-serif; font-weight: 700; font-size: 34px;
      line-height: 1.18; color: #E2DDD3;
    }
    .spn-rule { width: 840px; height: 2px; background: rgba(255,255,255,0.22); }
    .spn-punch {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px; text-align: center;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;
    }
    .spn-ptop {
      font-family: "Inter", sans-serif; font-weight: 700; font-size: 58px;
      line-height: 1.08; color: #FFFFFF; text-shadow: 0 8px 30px rgba(0,0,0,0.95);
    }
    .spn-pmain {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 98px;
      line-height: 0.98; letter-spacing: -0.03em; color: #FF453A;
      text-shadow: 0 10px 36px rgba(255,69,58,0.35), 0 4px 20px rgba(0,0,0,0.95);
    }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-dark" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=True)}
        <div id="spn-stack" class="spn-stack">
          {f'<div class="spn-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div id="spn-top" class="spn-block">
            <div id="spn-top-num" class="spn-num-g">{_esc(top_num)}</div>
            {f'<div class="spn-sub">{_esc(top_sub)}</div>' if top_sub else ''}
          </div>
          <div id="spn-rule" class="spn-rule" data-layout-ignore></div>
          <div id="spn-bot" class="spn-block">
            <div id="spn-bot-num" class="spn-num-w">{_esc(bot_num)}</div>
            {f'<div class="spn-sub">{_esc(bot_sub)}</div>' if bot_sub else ''}
          </div>
        </div>
        <div id="spn-punch" class="spn-punch">
          {f'<div class="spn-ptop">{_esc(punch_top)}</div>' if punch_top else ''}
          {f'<div class="spn-pmain">{_esc(punch_main)}</div>' if punch_main else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        'gsap.set("#spn-top", { opacity: 0, y: 24 });',
        'gsap.set("#spn-rule", { scaleX: 0, transformOrigin: "left center" });',
        'gsap.set("#spn-bot", { opacity: 0, y: 24 });',
        'gsap.set("#spn-punch", { opacity: 0, scale: 0.92, y: 22 });',
    ]
    tl += [
        f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.05, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#spn-top", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.30, ease: "expo.out" }, 0.12);',
        f'tl.fromTo("#spn-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.32, ease: "power2.out" }}, {max(bot_at - 0.25, 0.30):.2f});',
        f'tl.fromTo("#spn-bot", {{ opacity: 0, y: 24 }}, {{ opacity: 1, y: 0, duration: 0.30, ease: "expo.out" }}, {bot_at:.2f});',
        f'tl.to("#spn-stack", {{ opacity: 0.14, scale: 0.94, duration: 0.24, ease: "power2.out" }}, {punch_at:.2f});',
        f'tl.fromTo("#spn-punch", {{ opacity: 0, scale: 0.92, y: 22 }}, {{ opacity: 1, scale: 1.0, y: 0, duration: 0.26, ease: "back.out(1.4)" }}, {punch_at + 0.04:.2f});',
    ]
    sfx.append((0.14, "thud", 0.20, "polarity top number"))
    sfx.append((bot_at, "click", 0.20, "polarity bottom number"))
    sfx.append((punch_at, "thud", 0.26, "polarity punchline slam"))
    p_top = _parse_id_number(top_num)
    if p_top:
        s_cu, t_cu = _countup_tween_js("spn-top-num", 0.0, p_top[1], p_top[0], p_top[4], p_top[2], p_top[3], 0.14, 0.55)
        setup.append(s_cu)
        tl.append(t_cu)
    p_bot = _parse_id_number(bot_num)
    if p_bot:
        s_cu2, t_cu2 = _countup_tween_js("spn-bot-num", 0.0, p_bot[1], p_bot[0], p_bot[4], p_bot[2], p_bot[3], bot_at, 0.50)
        setup.append(s_cu2)
        tl.append(t_cu2)
    return _base_cinema_css("#060607") + css, body, setup, tl, sfx


def kind_swiss_dot_field(s: dict, d: float, W: Callable, idx: int):
    """Borderless luminous Swiss 10x10 dot field transforming from massive total count into highlighted share."""
    kicker = str(s.get("kicker", "") or "").strip()
    big_num = str(s.get("big_num", "847") or "").strip()
    big_sub = str(s.get("big_sub", "paket komoditas BPS") or "").strip()
    hl_count = max(1, min(100, int(s.get("highlight_count", 38))))
    callout_num = str(s.get("callout_num", f"{hl_count}%") or "").strip()
    callout_sub = str(s.get("callout_sub", "belanja harian = makanan") or "").strip()
    takeaway = str(s.get("takeaway", "") or "").strip()
    hl_at = min(max(W(s.get("highlight_at"), d * 0.36), 0.40), max(d - 1.90, 0.45))
    take_at = min(max(W(s.get("takeaway_at"), d * 0.62), hl_at + 0.35), max(d - 1.55, 0.75)) if takeaway else None
    transition = s.get("transition", "cut")

    css = """
    .sw-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sw-bg-light {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 86% 62% at 50% 42%, #FFFDF8 0%, #FAF7F2 56%, #EFE9DF 100%);
    }
    .sw-grid { position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }
    .sdf-stage {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 28px;
    }
    .sdf-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #524D47;
    }
    .sdf-hero-row { display: flex; align-items: baseline; gap: 22px; flex-wrap: wrap; }
    .sdf-bignum {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 146px;
      line-height: 0.90; letter-spacing: -0.04em; color: #141414;
    }
    .sdf-bigsub {
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 38px;
      line-height: 1.12; color: #524D47;
    }
    .sdf-dots {
      display: grid; grid-template-columns: repeat(10, 1fr); gap: 20px 22px;
      width: 840px; padding: 14px 0;
    }
    .sdf-dot { width: 34px; height: 34px; border-radius: 50%; background: #262422; }
    .sdf-callout { display: flex; align-items: baseline; gap: 20px; }
    .sdf-cnum {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 118px;
      line-height: 0.92; letter-spacing: -0.04em; color: #CC1A21;
    }
    .sdf-csub {
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 38px;
      line-height: 1.12; color: #141414;
    }
    .sdf-take {
      padding-left: 20px; border-left: 7px solid #CC1A21;
      font-family: "EB Garamond", serif; font-style: italic; font-weight: 700;
      font-size: 46px; line-height: 1.14; color: #141414;
    }
    """

    dots_html = "".join(
        f'<div class="sdf-dot {"sdf-hot" if i < hl_count else "sdf-dim"}" data-layout-ignore></div>'
        for i in range(100)
    )

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-light" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=False)}
        <div class="sdf-stage">
          {f'<div class="sdf-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div id="sdf-top" class="sdf-hero-row">
            <div id="sdf-bignum" class="sdf-bignum">{_esc(big_num)}</div>
            <div class="sdf-bigsub">{_esc(big_sub)}</div>
          </div>
          <div class="sdf-dots" data-layout-ignore>{dots_html}</div>
          <div id="sdf-callout" class="sdf-callout">
            <div id="sdf-cnum" class="sdf-cnum">{_esc(callout_num)}</div>
            <div class="sdf-csub">{_esc(callout_sub)}</div>
          </div>
          {f'<div id="sdf-take" class="sdf-take">{_esc(takeaway)}</div>' if takeaway else ''}
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        'gsap.set("#sdf-top", { opacity: 0, y: 18 });',
        'gsap.set("#sdf-callout", { opacity: 0, y: 16 });',
    ]
    tl += [
        f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#sdf-top", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }, 0.08);',
        f'tl.to(".sdf-dim", {{ backgroundColor: "#DDD8CE", opacity: 0.45, scale: 0.82, duration: 0.30, ease: "power2.out" }}, {hl_at:.2f});',
        f'tl.to(".sdf-hot", {{ backgroundColor: "#CC1A21", scale: 1.18, duration: 0.28, stagger: 0.005, ease: "power2.out" }}, {hl_at:.2f});',
        f'tl.fromTo("#sdf-callout", {{ opacity: 0, y: 16 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {hl_at + 0.12:.2f});',
    ]
    sfx.append((hl_at, "whoosh", 0.22, "dot field filter"))

    if takeaway and take_at is not None:
        setup.append('gsap.set("#sdf-take", { opacity: 0, x: -18 });')
        tl.append(f'tl.fromTo("#sdf-take", {{ opacity: 0, x: -18 }}, {{ opacity: 1, x: 0, duration: 0.26, ease: "power2.out" }}, {take_at:.2f});')
        sfx.append((take_at, "click", 0.18, "dot field takeaway"))

    p_big = _parse_id_number(big_num)
    if p_big:
        s_cu, t_cu = _countup_tween_js("sdf-bignum", 0.0, p_big[1], p_big[0], p_big[4], p_big[2], p_big[3], 0.08, 0.55)
        setup.append(s_cu)
        tl.append(t_cu)
    p_call = _parse_id_number(callout_num)
    if p_call:
        s_cu2, t_cu2 = _countup_tween_js("sdf-cnum", 0.0, p_call[1], p_call[0], p_call[4], p_call[2], p_call[3], hl_at + 0.12, 0.48)
        setup.append(s_cu2)
        tl.append(t_cu2)

    return _base_cinema_css("#FAF7F2") + css, body, setup, tl, sfx


def kind_swiss_bars(s: dict, d: float, W: Callable, idx: int):
    """Borderless architectural comparison bars directly on luminous Swiss grid (zero box/track borders)."""
    kicker = str(s.get("kicker", "") or "").strip()
    title = str(s.get("title", "") or "").strip()
    rows = s["rows"]
    callout = str(s.get("callout", "") or "").strip()
    callout_at = min(max(W(s.get("callout_at"), d * 0.56), 0.50), max(d - 1.55, 0.70)) if callout else None
    transition = s.get("transition", "cut")

    css = """
    .sw-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sw-bg-light {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 86% 62% at 50% 42%, #FFFDF8 0%, #FAF7F2 56%, #EFE9DF 100%);
    }
    .sw-grid { position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }
    .sb-stage {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 36px;
    }
    .sb-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #524D47;
    }
    .sb-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 56px;
      line-height: 1.04; letter-spacing: -0.03em; color: #141414;
    }
    .sb-row { display: flex; flex-direction: column; gap: 10px; }
    .sb-row-top { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
    .sb-lbl { font-family: "Inter", sans-serif; font-weight: 800; font-size: 36px; color: #3D3934; }
    .sb-lbl.red { color: #CC1A21; }
    .sb-val {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 108px;
      line-height: 0.92; letter-spacing: -0.04em; color: #141414;
    }
    .sb-val.red { font-size: 128px; color: #CC1A21; }
    .sb-bar-ink { height: 40px; background: #141414; }
    .sb-bar-red { height: 54px; background: #CC1A21; }
    .sb-rule { width: 840px; height: 2px; background: rgba(20,20,20,0.20); }
    .sb-call {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 40px;
      letter-spacing: 0.03em; color: #CC1A21;
    }
    """

    row_html = []
    setup, tl, sfx = _transition_js(transition)
    setup.append('gsap.set("#sw-cam", { scale: 1.0 });')
    tl.append(f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);')

    last_t = 0.14
    for q, (lbl, val, pct, cue, tone) in enumerate(rows):
        bar_w = max(int(round(840 * float(pct) / 100.0)), 60)
        is_red = (tone == "red")
        row_html.append(
            f'<div class="sb-row">'
            f'<div class="sb-row-top"><div class="sb-lbl {"red" if is_red else ""}">{_esc(lbl)}</div></div>'
            f'<div id="sb-v-{q}" class="sb-val {"red" if is_red else ""}">{_esc(val)}</div>'
            f'<div id="sb-b-{q}" class="{"sb-bar-red" if is_red else "sb-bar-ink"}" style="width:{bar_w}px" data-layout-ignore></div>'
            f'</div>'
        )
        at = max(W(cue, last_t + 0.65), last_t + 0.18)
        at = min(at, max(d - 1.35, 0.22))
        last_t = at
        setup.append(f'gsap.set("#sb-b-{q}", {{ scaleX: 0, transformOrigin: "left center" }});')
        setup.append(f'gsap.set("#sb-v-{q}", {{ opacity: 0, y: 12 }});')
        tl.append(f'tl.fromTo("#sb-b-{q}", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.50, ease: "expo.out" }}, {at:.2f});')
        tl.append(f'tl.fromTo("#sb-v-{q}", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }}, {at:.2f});')
        p_rv = _parse_id_number(val)
        if p_rv:
            s_cu, t_cu = _countup_tween_js(f"sb-v-{q}", 0.0, p_rv[1], p_rv[0], p_rv[4], p_rv[2], p_rv[3], at, 0.50)
            setup.append(s_cu)
            tl.append(t_cu)
        sfx.append((at, "whoosh" if is_red else "click", 0.20, f"swiss bar {q}"))

    if callout and callout_at is not None:
        ct = min(max(callout_at, last_t + 0.25), max(d - 1.25, 0.50))
        setup.append('gsap.set("#sb-rule", { scaleX: 0, transformOrigin: "left center" });')
        setup.append('gsap.set("#sb-call", { opacity: 0, y: 12 });')
        tl.append(f'tl.fromTo("#sb-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.26, ease: "power2.out" }}, {ct:.2f});')
        tl.append(f'tl.fromTo("#sb-call", {{ opacity: 0, y: 12 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {ct + 0.04:.2f});')
        sfx.append((ct, "stamp", 0.22, "swiss bar callout"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-light" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=False)}
        <div class="sb-stage">
          {f'<div class="sb-kicker">{_esc(kicker)}</div>' if kicker else ''}
          {f'<div class="sb-title">{_esc(title)}</div>' if title else ''}
          {"".join(row_html)}
          {f'<div id="sb-rule" class="sb-rule" data-layout-ignore></div><div id="sb-call" class="sb-call">{_esc(callout)}</div>' if callout else ''}
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#FAF7F2") + css, body, setup, tl, sfx


def kind_swiss_line_dark(s: dict, d: float, W: Callable, idx: int):
    """Deep obsidian borderless full-width glowing line chart (Bloomberg/Vox style, zero card box)."""
    kicker = str(s.get("kicker", "") or "").strip()
    title = str(s.get("title", "") or "").strip()
    points = s.get("points", [("JAN '26", 16725), ("APR", 17120), ("JUL", 17590), ("OKT", 18050), ("DES '26", 18431)])
    start_label = str(s.get("start_label", "") or "").strip()
    end_label = str(s.get("end_label", "") or "").strip()
    delta_badge = str(s.get("delta_badge", "") or "").strip()
    note = str(s.get("note", "") or "").strip()
    draw_at = min(max(W(s.get("draw_at"), 0.40), 0.18), max(d - 2.10, 0.25))
    end_at = min(max(W(s.get("end_at"), draw_at + 1.35), draw_at + 0.55), max(d - 1.65, 0.70))
    note_at = min(max(W(s.get("note_at"), d * 0.68), end_at + 0.15), max(d - 1.55, 0.85)) if note else None
    transition = s.get("transition", "cut")

    vals = [float(p[1]) for p in points]
    vmin, vmax = min(vals), max(vals)
    vspan = max(vmax - vmin, 1e-6)
    pad_low, pad_high = vmin - vspan * 0.16, vmax + vspan * 0.14
    span_total = max(pad_high - pad_low, 1e-6)

    svg_w, svg_h = 840, 360
    left_x, right_x = 32, 808
    top_y, bot_y = 32, 324
    coords = []
    n_pts = max(len(points) - 1, 1)
    for q, (_, val) in enumerate(points):
        px = round(left_x + (right_x - left_x) * (q / n_pts), 1)
        py = round(bot_y - ((float(val) - pad_low) / span_total) * (bot_y - top_y), 1)
        coords.append((px, py))

    line_pts_str = " ".join(f"{x},{y}" for x, y in coords)
    area_pts_str = f"{coords[0][0]},{bot_y} " + line_pts_str + f" {coords[-1][0]},{bot_y}"
    path_len = 0.0
    for q in range(1, len(coords)):
        dx, dy = coords[q][0] - coords[q - 1][0], coords[q][1] - coords[q - 1][1]
        path_len += (dx * dx + dy * dy) ** 0.5
    path_len = max(int(round(path_len + 40)), 200)
    x_labels_html = "".join(f'<span>{_esc(p[0])}</span>' for p in points)

    sx, sy = coords[0]
    ex, ey = coords[-1]
    grad_id = f"slg_{idx}"

    css = """
    .sw-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sw-bg-dark {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 72% 44% at 62% 48%, rgba(255,69,58,0.14) 0%, rgba(6,6,7,0) 70%),
        #060607;
    }
    .sw-grid { position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }
    .sld-stage {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 26px;
    }
    .sld-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #B5B0A6;
    }
    .sld-title {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 54px;
      line-height: 1.04; letter-spacing: -0.03em; color: #FFFFFF;
    }
    .sld-kpi { display: flex; justify-content: space-between; align-items: baseline; gap: 14px; }
    .sld-start { font-family: "Inter", sans-serif; font-weight: 700; font-size: 46px; color: #B5B0A6; }
    .sld-end { font-family: "Inter", sans-serif; font-weight: 900; font-size: 84px; line-height: 0.94; letter-spacing: -0.03em; color: #FFFFFF; }
    .sld-delta { font-family: "Space Mono", monospace; font-weight: 700; font-size: 40px; color: #FF453A; }
    .sld-svg { width: 840px; height: 400px; display: block; overflow: visible; }
    .sld-xaxis {
      display: flex; justify-content: space-between; align-items: center;
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px; color: #B5B0A6;
    }
    .sld-note {
      padding-left: 20px; border-left: 7px solid #FF453A;
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 38px;
      line-height: 1.15; color: #FFFFFF;
    }
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-dark" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=True)}
        <div class="sld-stage">
          {f'<div class="sld-kicker">{_esc(kicker)}</div>' if kicker else ''}
          {f'<div class="sld-title">{_esc(title)}</div>' if title else ''}
          <div class="sld-kpi">
            <div class="sld-start">{_esc(start_label)}</div>
            <div id="sld-end" class="sld-end">{_esc(end_label)}</div>
            {f'<div id="sld-delta" class="sld-delta">{_esc(delta_badge)}</div>' if delta_badge else ''}
          </div>
          <svg class="sld-svg" viewBox="0 0 {svg_w} {svg_h}" data-layout-ignore>
            <defs>
              <linearGradient id="{grad_id}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FF453A" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="#FF453A" stop-opacity="0.0"/>
              </linearGradient>
            </defs>
            <line x1="0" y1="84" x2="840" y2="84" stroke="rgba(255,255,255,0.12)" stroke-width="2" stroke-dasharray="8 8" />
            <line x1="0" y1="204" x2="840" y2="204" stroke="rgba(255,255,255,0.12)" stroke-width="2" stroke-dasharray="8 8" />
            <line x1="0" y1="{bot_y}" x2="840" y2="{bot_y}" stroke="rgba(255,255,255,0.32)" stroke-width="3" />
            <polygon id="sld-area" points="{area_pts_str}" fill="url(#{grad_id})" />
            <polyline id="sld-glow" points="{line_pts_str}" fill="none" stroke="rgba(255,69,58,0.35)" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
            <polyline id="sld-line" points="{line_pts_str}" fill="none" stroke="#FF453A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="{sx}" cy="{sy}" r="11" fill="#FFFFFF" />
            <circle id="sld-dot-e" cx="{ex}" cy="{ey}" r="15" fill="#FF453A" stroke="#FFFFFF" stroke-width="5" />
          </svg>
          <div class="sld-xaxis">{x_labels_html}</div>
          {f'<div id="sld-note" class="sld-note">{_esc(note)}</div>' if note else ''}
        </div>
      </div>
    </div>
    """

    draw_dur = max(round(end_at - draw_at, 2), 0.55)
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        f'gsap.set("#sld-line", {{ strokeDasharray: {path_len}, strokeDashoffset: {path_len} }});',
        f'gsap.set("#sld-glow", {{ strokeDasharray: {path_len}, strokeDashoffset: {path_len} }});',
        'gsap.set("#sld-area", { opacity: 0 });',
        'gsap.set("#sld-dot-e", { opacity: 0, scale: 0.4, transformOrigin: "center center" });',
        'gsap.set("#sld-end", { opacity: 0, y: 10 });',
    ]
    tl += [
        f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        f'tl.fromTo("#sld-line", {{ strokeDashoffset: {path_len} }}, {{ strokeDashoffset: 0, duration: {draw_dur:.2f}, ease: "power2.inOut" }}, {draw_at:.2f});',
        f'tl.fromTo("#sld-glow", {{ strokeDashoffset: {path_len} }}, {{ strokeDashoffset: 0, duration: {draw_dur:.2f}, ease: "power2.inOut" }}, {draw_at:.2f});',
        f'tl.to("#sld-area", {{ opacity: 1, duration: 0.35, ease: "power1.out" }}, {draw_at + draw_dur * 0.45:.2f});',
        f'tl.fromTo("#sld-dot-e", {{ opacity: 0, scale: 0.4 }}, {{ opacity: 1, scale: 1.0, duration: 0.24, ease: "back.out(1.8)" }}, {end_at:.2f});',
        f'tl.fromTo("#sld-end", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }}, {draw_at:.2f});',
    ]
    p_s = _parse_id_number(start_label)
    p_e = _parse_id_number(end_label)
    if p_e:
        s_val = p_s[1] if p_s else 0.0
        s_cu, t_cu = _countup_tween_js("sld-end", s_val, p_e[1], p_e[0], p_e[4], p_e[2], p_e[3], draw_at, draw_dur, ease="power2.inOut")
        setup.append(s_cu)
        tl.append(t_cu)
    sfx.append((draw_at, "whoosh", 0.20, "dark line draw"))
    if delta_badge:
        setup.append('gsap.set("#sld-delta", { opacity: 0, scale: 1.15 });')
        tl.append(f'tl.fromTo("#sld-delta", {{ opacity: 0, scale: 1.15 }}, {{ opacity: 1, scale: 1.0, duration: 0.22, ease: "power2.out" }}, {end_at + 0.04:.2f});')
        sfx.append((end_at, "thud", 0.22, "dark line peak"))
    if note and note_at is not None:
        setup.append('gsap.set("#sld-note", { opacity: 0, x: -16 });')
        tl.append(f'tl.fromTo("#sld-note", {{ opacity: 0, x: -16 }}, {{ opacity: 1, x: 0, duration: 0.24, ease: "power2.out" }}, {note_at:.2f});')

    return _base_cinema_css("#060607") + css, body, setup, tl, sfx


def kind_swiss_slash_drain(s: dict, d: float, W: Callable, idx: int):
    """Borderless luminous Swiss kinetic drain: huge raise crossed by bold red slash -> hairline deductions -> slam."""
    kicker = str(s.get("kicker", "") or "").strip()
    hero_amount = str(s.get("hero_amount", "+Rp333.115") or "").strip()
    hero_sub = str(s.get("hero_sub", "") or "").strip()
    drains = s.get("drains", [])
    verdict = str(s.get("verdict", "CUMA NUMPANG LEWAT.") or "").strip()
    strike_at = min(max(W(s.get("strike_at"), d * 0.30), 0.35), max(d - 2.30, 0.45))
    verdict_at = min(max(W(s.get("verdict_at"), d * 0.65), strike_at + 0.50), max(d - 1.55, 0.85)) if verdict else None
    transition = s.get("transition", "cut")

    css = """
    .sw-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sw-bg-light {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 86% 62% at 50% 42%, #FFFDF8 0%, #FAF7F2 56%, #EFE9DF 100%);
    }
    .sw-grid { position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }
    .ssd-stage {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 30px;
    }
    .ssd-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #524D47;
    }
    .ssd-hero-wrap { position: relative; display: inline-block; align-self: flex-start; }
    .ssd-hero {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 132px;
      line-height: 0.94; letter-spacing: -0.04em; color: #0F6B4E;
    }
    .ssd-slash {
      position: absolute; left: -12px; right: -12px; top: 52%; height: 14px;
      background: #CC1A21;
    }
    .ssd-sub {
      font-family: "Inter", sans-serif; font-weight: 700; font-size: 36px; color: #524D47;
    }
    .ssd-rows { display: flex; flex-direction: column; margin-top: 8px; }
    .ssd-row {
      padding: 20px 0; border-bottom: 2px solid rgba(20,20,20,0.16);
      display: flex; justify-content: space-between; align-items: center; gap: 16px;
    }
    .ssd-rlbl { font-family: "Inter", sans-serif; font-weight: 800; font-size: 36px; color: #141414; }
    .ssd-rval { font-family: "Space Mono", monospace; font-weight: 700; font-size: 36px; color: #CC1A21; white-space: nowrap; }
    .ssd-verdict {
      margin-top: 10px;
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 68px;
      line-height: 1.02; letter-spacing: -0.03em; color: #CC1A21;
    }
    """

    row_html = []
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        'gsap.set("#ssd-hero", { opacity: 0, y: 18 });',
        'gsap.set("#ssd-slash", { scaleX: 0, rotation: -3.2, transformOrigin: "left center" });',
    ]
    tl += [
        f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#ssd-hero", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }, 0.08);',
        f'tl.fromTo("#ssd-slash", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.30, ease: "power2.out" }}, {strike_at:.2f});',
        f'tl.to("#ssd-hero", {{ opacity: 0.42, duration: 0.24, ease: "power1.out" }}, {strike_at + 0.06:.2f});',
    ]
    sfx.append((0.10, "click", 0.18, "slash drain enter"))
    sfx.append((strike_at, "brush", 0.24, "slash drain strike"))
    p_ha = _parse_id_number(hero_amount)
    if p_ha:
        s_cu, t_cu = _countup_tween_js("ssd-hero", 0.0, p_ha[1], p_ha[0], p_ha[4], p_ha[2], p_ha[3], 0.08, 0.42)
        setup.append(s_cu)
        tl.append(t_cu)

    for q, (lbl, val, cue) in enumerate(drains):
        row_html.append(
            f'<div id="ssd-r-{q}" class="ssd-row">'
            f'<div class="ssd-rlbl">— {_esc(lbl)}</div>'
            f'<div class="ssd-rval">{_esc(val)}</div>'
            f'</div>'
        )
        at = min(max(W(cue, strike_at + 0.18 + q * 0.45), strike_at + 0.10), max(d - 1.55, 0.35))
        setup.append(f'gsap.set("#ssd-r-{q}", {{ opacity: 0, x: -20 }});')
        tl.append(f'tl.fromTo("#ssd-r-{q}", {{ opacity: 0, x: -20 }}, {{ opacity: 1, x: 0, duration: 0.26, ease: "expo.out" }}, {at:.2f});')
        sfx.append((at, "click", 0.18, f"slash drain row {q}"))

    if verdict and verdict_at is not None:
        setup.append('gsap.set("#ssd-verdict", { opacity: 0, y: 18, scale: 0.96 });')
        tl.append(f'tl.fromTo("#ssd-verdict", {{ opacity: 0, y: 18, scale: 0.96 }}, {{ opacity: 1, y: 0, scale: 1.0, duration: 0.26, ease: "back.out(1.4)" }}, {verdict_at:.2f});')
        sfx.append((verdict_at, "thud", 0.26, "slash drain slam"))

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-light" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=False)}
        <div class="ssd-stage">
          {f'<div class="ssd-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="ssd-hero-wrap">
            <div id="ssd-hero" class="ssd-hero">{_esc(hero_amount)}</div>
            <div id="ssd-slash" class="ssd-slash" data-layout-ignore></div>
          </div>
          {f'<div class="ssd-sub">{_esc(hero_sub)}</div>' if hero_sub else ''}
          <div class="ssd-rows">{"".join(row_html)}</div>
          {f'<div id="ssd-verdict" class="ssd-verdict">{_esc(verdict)}</div>' if verdict else ''}
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#FAF7F2") + css, body, setup, tl, sfx


def kind_swiss_drop_dark(s: dict, d: float, W: Callable, idx: int):
    """Deep obsidian borderless column drop -> massive centered stat callout (zero box borders)."""
    kicker = str(s.get("kicker", "") or "").strip()
    left_col = s.get("left_col", ("2019", "57,33 Jt", 92))
    right_col = s.get("right_col", ("2024", "47,85 Jt", 74))
    delta_num = str(s.get("delta_num", "-9,48 JUTA") or "").strip()
    delta_sub = str(s.get("delta_sub", "kelas menengah RI turun kelas.") or "").strip()
    drop_at = min(max(W(s.get("drop_at"), d * 0.28), 0.30), max(d - 2.10, 0.40))
    callout_at = min(max(W(s.get("callout_at"), drop_at + 0.45), drop_at + 0.25), max(d - 1.55, 0.70))
    transition = s.get("transition", "cut")

    l_yr, l_val, l_pct = str(left_col[0]), str(left_col[1]), int(left_col[2])
    r_yr, r_val, r_pct = str(right_col[0]), str(right_col[1]), int(right_col[2])
    l_h = max(int(round(300 * l_pct / 100.0)), 80)
    r_h = max(int(round(300 * r_pct / 100.0)), 80)

    css = f"""
    .sw-cam {{ position: absolute; inset: 0; width: 1080px; height: 1920px; }}
    .sw-bg-dark {{
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 74% 46% at 50% 48%, rgba(255,69,58,0.14) 0%, rgba(6,6,7,0) 70%),
        #060607;
    }}
    .sw-grid {{ position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }}
    .sdd-stage {{
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 28px; align-items: center; text-align: center;
    }}
    .sdd-kicker {{
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 30px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #B5B0A6;
    }}
    .sdd-cols {{
      width: 760px; height: 430px;
      display: flex; justify-content: space-around; align-items: flex-end; gap: 20px;
      border-bottom: 2px solid rgba(255,255,255,0.22); padding-bottom: 18px;
    }}
    .sdd-col {{ display: flex; flex-direction: column; align-items: center; gap: 10px; width: 220px; }}
    .sdd-cval {{ font-family: "Inter", sans-serif; font-weight: 900; font-size: 48px; color: #FFFFFF; }}
    .sdd-cval.red {{ color: #FF453A; }}
    .sdd-bl {{ width: 168px; height: {l_h}px; background: #F4EFE4; }}
    .sdd-br {{ width: 168px; height: {r_h}px; background: #FF453A; }}
    .sdd-yr {{ font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px; color: #B5B0A6; }}
    .sdd-arr {{ padding-bottom: 90px; }}
    .sdd-dnum {{
      margin-top: 8px;
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 138px;
      line-height: 0.92; letter-spacing: -0.04em; color: #FF453A;
    }}
    .sdd-dsub {{
      font-family: "Inter", sans-serif; font-weight: 800; font-size: 46px;
      line-height: 1.10; color: #FFFFFF;
    }}
    """

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-dark" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=True)}
        <div class="sdd-stage">
          {f'<div class="sdd-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="sdd-cols">
            <div class="sdd-col">
              <div id="sdd-vl" class="sdd-cval">{_esc(l_val)}</div>
              <div id="sdd-bl" class="sdd-bl" data-layout-ignore></div>
              <div class="sdd-yr">{_esc(l_yr)}</div>
            </div>
            <div id="sdd-arr" class="sdd-arr" data-layout-ignore>
              <svg width="88" height="120" viewBox="0 0 88 120" data-layout-ignore>
                <line x1="20" y1="16" x2="68" y2="92" stroke="#FF453A" stroke-width="11" stroke-linecap="round" />
                <polyline points="40,96 70,96 70,66" fill="none" stroke="#FF453A" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="sdd-col">
              <div id="sdd-vr" class="sdd-cval red">{_esc(r_val)}</div>
              <div id="sdd-br" class="sdd-br" data-layout-ignore></div>
              <div class="sdd-yr">{_esc(r_yr)}</div>
            </div>
          </div>
          <div id="sdd-dnum" class="sdd-dnum">{_esc(delta_num)}</div>
          <div id="sdd-dsub" class="sdd-dsub">{_esc(delta_sub)}</div>
        </div>
      </div>
    </div>
    """

    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        'gsap.set("#sdd-bl", { scaleY: 0, transformOrigin: "bottom center" });',
        'gsap.set("#sdd-vl", { opacity: 0, y: 10 });',
        'gsap.set("#sdd-arr", { opacity: 0, y: -12 });',
        'gsap.set("#sdd-br", { scaleY: 0, transformOrigin: "bottom center" });',
        'gsap.set("#sdd-vr", { opacity: 0, y: 10 });',
        'gsap.set("#sdd-dnum", { opacity: 0, scale: 0.92, y: 18 });',
        'gsap.set("#sdd-dsub", { opacity: 0, y: 14 });',
    ]
    tl += [
        f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.045, duration: {max(d, 0.5):.2f}, ease: "none" }}, 0.0);',
        'tl.fromTo("#sdd-bl", { scaleY: 0 }, { scaleY: 1, duration: 0.36, ease: "expo.out" }, 0.12);',
        'tl.fromTo("#sdd-vl", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, 0.18);',
        f'tl.fromTo("#sdd-arr", {{ opacity: 0, y: -12 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {max(drop_at - 0.10, 0.22):.2f});',
        f'tl.fromTo("#sdd-br", {{ scaleY: 0 }}, {{ scaleY: 1, duration: 0.36, ease: "expo.out" }}, {drop_at:.2f});',
        f'tl.fromTo("#sdd-vr", {{ opacity: 0, y: 10 }}, {{ opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }}, {drop_at + 0.06:.2f});',
        f'tl.fromTo("#sdd-dnum", {{ opacity: 0, scale: 0.92, y: 18 }}, {{ opacity: 1, scale: 1.0, y: 0, duration: 0.28, ease: "back.out(1.4)" }}, {callout_at:.2f});',
        f'tl.fromTo("#sdd-dsub", {{ opacity: 0, y: 14 }}, {{ opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }}, {callout_at + 0.12:.2f});',
    ]
    sfx.append((drop_at, "whoosh", 0.20, "swiss drop second column"))
    sfx.append((callout_at, "thud", 0.28, "swiss drop giant stat"))
    p_dn = _parse_id_number(delta_num)
    if p_dn:
        s_cu, t_cu = _countup_tween_js("sdd-dnum", 0.0, p_dn[1], p_dn[0], p_dn[4], p_dn[2], p_dn[3], callout_at, 0.48)
        setup.append(s_cu)
        tl.append(t_cu)
    return _base_cinema_css("#060607") + css, body, setup, tl, sfx


def kind_swiss_finale_clean(s: dict, d: float, W: Callable, idx: int):
    """Borderless luminous Swiss summary finale: open hairline rows + bold EP 02 teaser + FACT. mark."""
    kicker = str(s.get("kicker", "SIMPAN RINGKASANNYA") or "").strip()
    rows = s.get("rows", [])
    teaser_tag = str(s.get("teaser_tag", "EPISODE 02") or "").strip()
    teaser_text = str(s.get("teaser_text", "") or "").strip()
    teaser_at = min(max(W(s.get("teaser_at"), min(d * 0.32, 1.05)), 0.32), max(d - 1.60, 0.40)) if teaser_text else None
    transition = s.get("transition", "cut")

    css = """
    .sw-cam { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    .sw-bg-light {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 86% 62% at 50% 42%, #FFFDF8 0%, #FAF7F2 56%, #EFE9DF 100%);
    }
    .sw-grid { position: absolute; inset: 0; width: 1080px; height: 1920px; pointer-events: none; }
    .sfc-stage {
      position: absolute; top: 260px; left: 96px; width: 840px; height: 1120px;
      display: flex; flex-direction: column; justify-content: center; gap: 28px;
    }
    .sfc-kicker {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      letter-spacing: 0.05em; text-transform: uppercase; color: #0F6B4E;
    }
    .sfc-rows { display: flex; flex-direction: column; }
    .sfc-row {
      padding: 24px 0; border-bottom: 2px solid rgba(20,20,20,0.16);
      display: flex; justify-content: space-between; align-items: baseline; gap: 18px;
    }
    .sfc-lbl { font-family: "Inter", sans-serif; font-weight: 800; font-size: 36px; color: #141414; }
    .sfc-val-g { font-family: "Inter", sans-serif; font-weight: 900; font-size: 40px; color: #0F6B4E; white-space: nowrap; }
    .sfc-val-r { font-family: "Inter", sans-serif; font-weight: 900; font-size: 40px; color: #CC1A21; white-space: nowrap; }
    .sfc-val-k { font-family: "Inter", sans-serif; font-weight: 900; font-size: 40px; color: #141414; white-space: nowrap; }
    .sfc-rule { width: 840px; height: 4px; background: #141414; margin-top: 8px; }
    .sfc-teaser { display: flex; flex-direction: column; gap: 8px; padding-top: 4px; }
    .sfc-ttag {
      font-family: "Space Mono", monospace; font-weight: 700; font-size: 32px;
      letter-spacing: 0.05em; color: #CC1A21; text-transform: uppercase;
    }
    .sfc-ttxt {
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 56px;
      line-height: 1.04; letter-spacing: -0.03em; color: #141414;
    }
    .sfc-mark {
      margin-top: 16px;
      font-family: "Inter", sans-serif; font-weight: 900; font-size: 36px;
      letter-spacing: 0.14em; color: #141414;
    }
    .sfc-dot { color: #CC1A21; }
    """

    row_divs = []
    setup, tl, sfx = _transition_js(transition)
    setup += [
        'gsap.set("#sw-cam", { scale: 1.0 });',
        'gsap.set("#sfc-mark", { opacity: 0 });',
    ]
    tl += [
        f'tl.fromTo("#sw-cam", {{ scale: 1.0 }}, {{ scale: 1.035, duration: {max(d - 0.10, 0.4):.2f}, ease: "none" }}, 0.0);',
    ]

    for q, (lbl, val, tone) in enumerate(rows):
        vcls = "sfc-val-g" if tone == "green" else ("sfc-val-r" if tone == "red" else "sfc-val-k")
        row_divs.append(
            f'<div id="sfc-r-{q}" class="sfc-row">'
            f'<div class="sfc-lbl">{_esc(lbl)}</div>'
            f'<div class="{vcls}">{_esc(val)}</div>'
            f'</div>'
        )
        rt = round(0.08 + q * 0.12, 2)
        setup.append(f'gsap.set("#sfc-r-{q}", {{ opacity: 0, x: -16 }});')
        tl.append(f'tl.fromTo("#sfc-r-{q}", {{ opacity: 0, x: -16 }}, {{ opacity: 1, x: 0, duration: 0.20, ease: "power2.out" }}, {rt:.2f});')

    if teaser_text and teaser_at is not None:
        setup += [
            'gsap.set("#sfc-rule", { scaleX: 0, transformOrigin: "left center" });',
            'gsap.set("#sfc-teaser", { opacity: 0, y: 18 });',
        ]
        tl += [
            f'tl.fromTo("#sfc-rule", {{ scaleX: 0 }}, {{ scaleX: 1, duration: 0.26, ease: "power2.out" }}, {max(teaser_at - 0.08, 0.20):.2f});',
            f'tl.fromTo("#sfc-teaser", {{ opacity: 0, y: 18 }}, {{ opacity: 1, y: 0, duration: 0.28, ease: "expo.out" }}, {teaser_at:.2f});',
            f'tl.fromTo("#sfc-mark", {{ opacity: 0 }}, {{ opacity: 1, duration: 0.22, ease: "power1.out" }}, {min(teaser_at + 0.14, max(d - 0.30, 0.20)):.2f});',
        ]
        sfx.append((teaser_at, "thud", 0.24, "swiss finale teaser"))
    else:
        tl.append('tl.fromTo("#sfc-mark", { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power1.out" }, 0.50);')

    body = f"""
    <div id="tr-wrap" class="tr-wrap">
      <div id="sw-cam" class="sw-cam">
        <div class="sw-bg-light" data-layout-ignore></div>
        {_swiss_grid_svg(idx, dark=False)}
        <div class="sfc-stage">
          {f'<div class="sfc-kicker">{_esc(kicker)}</div>' if kicker else ''}
          <div class="sfc-rows">{"".join(row_divs)}</div>
          {f'<div id="sfc-rule" class="sfc-rule" data-layout-ignore></div><div id="sfc-teaser" class="sfc-teaser"><div class="sfc-ttag">{_esc(teaser_tag)}</div><div class="sfc-ttxt">{_esc(teaser_text)}</div></div>' if teaser_text else ''}
          <div id="sfc-mark" class="sfc-mark">FACT<span class="sfc-dot">.</span></div>
        </div>
      </div>
    </div>
    """
    return _base_cinema_css("#FAF7F2") + css, body, setup, tl, sfx


CINEMA_REGISTRY: Dict[str, Callable] = {
    "cinema_hook": kind_cinema_hook,
    "bright_cover": kind_bright_cover,
    "split_cover": kind_split_cover,
    "swiss_hook": kind_swiss_hook,
    "swiss_polarity_numbers": kind_swiss_polarity_numbers,
    "swiss_dot_field": kind_swiss_dot_field,
    "swiss_bars": kind_swiss_bars,
    "swiss_line_dark": kind_swiss_line_dark,
    "swiss_slash_drain": kind_swiss_slash_drain,
    "swiss_drop_dark": kind_swiss_drop_dark,
    "swiss_finale_clean": kind_swiss_finale_clean,
    "editorial_ledger_split": kind_editorial_ledger_split,
    "commodity_grid": kind_commodity_grid,
    "data_bars_bright": kind_data_bars_bright,
    "line_chart_card": kind_line_chart_card,
    "salary_drain_card": kind_salary_drain_card,
    "stat_drop_card": kind_stat_drop_card,
    "cheatsheet_finale": kind_cheatsheet_finale,
    "paper_intertitle": kind_paper_intertitle,
    "spotlight_intro": kind_spotlight_intro,
    "phone_desk": kind_phone_desk,
    "cutting_mat_dossier": kind_cutting_mat_dossier,
    "cutting_mat_compare": kind_cutting_mat_compare,
    "photo_subtitle": kind_photo_subtitle,
    "gallery_strip": kind_gallery_strip,
    "newspaper_collage": kind_newspaper_collage,
    "headline_evidence": kind_headline_evidence,
    "diagram_board": kind_diagram_board,
    "hands_metaphor": kind_hands_metaphor,
    "spotlight_contrast": kind_spotlight_contrast,
    "spotlight_finale": kind_spotlight_finale,
}


def render_cinema_shot_html(shot: dict, comp_id: str, local_dur: float, W: Callable, idx: int) -> Tuple[str, List[tuple]]:
    kind = shot["kind"]
    if kind not in CINEMA_REGISTRY:
        raise ValueError(f"Unknown cinema shot kind '{kind}'. Valid: {sorted(CINEMA_REGISTRY)}")
    css, body, setup_js, tl_js, sfx_list = CINEMA_REGISTRY[kind](shot, local_dur, W, idx)

    html_doc = f"""<template>
  <style>
{css}
  </style>

  <div id="root" data-composition-id="{comp_id}" data-width="1080" data-height="1920">
{body}
  </div>

  <script>
    {" ".join(setup_js)}
    const tl = gsap.timeline({{ paused: true }});
    {chr(10).join("    " + line for line in tl_js)}
    window.__timelines["{comp_id}"] = tl;
    tl.seek(0);
  </script>
</template>
"""
    return html_doc, sfx_list


def render_grain_overlay_html(total_dur: float, fps_grain: int = 12) -> str:
    """Deterministic 12fps 35mm film grain & dust overlay (zero Math.random, 100% HyperFrames-compliant)."""
    total_steps = max(1, int(round(total_dur * fps_grain)))
    step_dt = 1.0 / fps_grain
    imgs = "\n".join(
        f'    <img id="gr-{i}" class="gr-img" src="assets/textures/grain/grain_{i}.png" alt="" data-layout-ignore />'
        for i in range(6)
    )
    return f"""<template>
  <style>
    #root {{
      position: absolute; inset: 0; overflow: hidden;
      background: transparent; pointer-events: none;
    }}
    .gr-img {{
      position: absolute; inset: 0; width: 1080px; height: 1920px;
      object-fit: cover; display: block; opacity: 0;
    }}
  </style>

  <div id="root" data-composition-id="film-grain" data-width="1080" data-height="1920">
{imgs}
  </div>

  <script>
    const frames = [0, 1, 2, 3, 4, 5].map(i => document.getElementById("gr-" + i));
    frames.forEach((el, i) => gsap.set(el, {{ opacity: i === 0 ? 0.55 : 0 }}));
    const tl = gsap.timeline({{ paused: true }});
    for (let k = 0; k < {total_steps}; k++) {{
      const cur = k % 6;
      const prev = (k + 5) % 6;
      const t = +(k * {step_dt:.4f}).toFixed(4);
      if (k > 0) {{
        tl.set(frames[prev], {{ opacity: 0 }}, t);
        tl.set(frames[cur], {{ opacity: 0.55 }}, t);
      }}
    }}
    window.__timelines["film-grain"] = tl;
    tl.seek(0);
  </script>
</template>
"""
