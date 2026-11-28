"""FACT v8 Vertical 9:16 Design Tokens & Shared CSS Helpers.

Every shot renderer in kinds.py imports from here so brand palette,
typography, vertical safe zone (x=88..968, y=184..1310), and WCAG AA
contrast are enforced by code—never guessed per-episode.
"""

CANVAS_W = 1080
CANVAS_H = 1920
FPS = 30

SAFE_X = 88
SAFE_W = 880  # 88..968 (leaves 112px right margin for Shorts/Reels/TikTok action column)
SAFE_Y_TOP = 184
SAFE_Y_BOT = 1310  # leaves 610px bottom margin for Reels/TikTok/Shorts captions & UI

PALETTES = {
    "dark": {
        "bg": "#0A0B0F",
        "surface": "#14161F",
        "surface2": "#1C1F2B",
        "ink": "#F4EFE4",
        "muted": "#C7CAD4",
        "accent": "#FF6B35",
        "accent_ink": "#0A0B0F",
        "accent_alt": "#5EEAD4",
        "border": "rgba(244, 239, 228, 0.18)",
        "grid_dot": "rgba(244, 239, 228, 0.06)",
        "hl_bg": "rgba(255, 107, 53, 0.30)",
        "stamp_bg": "#C4380B",
        "stamp_ink": "#FFFFFF",
    },
    "cream": {
        "bg": "#F4EFE4",
        "surface": "#EAE2D1",
        "surface2": "#FCF9F2",
        "ink": "#121319",
        "muted": "#4E4B46",
        "accent": "#C4380B",
        "accent_ink": "#FFFFFF",
        "accent_alt": "#0F5E57",
        "border": "rgba(18, 19, 25, 0.16)",
        "grid_dot": "rgba(18, 19, 25, 0.055)",
        "hl_bg": "rgba(255, 107, 53, 0.34)",
        "stamp_bg": "#C4380B",
        "stamp_ink": "#FFFFFF",
    },
}


def base_css(tone: str = "dark") -> str:
    p = PALETTES[tone]
    return f"""
    #root {{
      position: absolute;
      inset: 0;
      overflow: hidden;
      background: {p["bg"]};
      font-family: "Inter", sans-serif;
      color: {p["ink"]};
    }}
    .bg-grid {{
      position: absolute;
      inset: 0;
      background-color: {p["bg"]};
      background-image: radial-gradient({p["grid_dot"]} 1.2px, transparent 1.2px);
      background-size: 28px 28px;
    }}
    .cam-stage {{
      position: absolute;
      inset: 0;
      width: 1080px;
      height: 1920px;
    }}
    .top-bar {{
      position: absolute;
      top: 184px;
      left: 88px;
      width: 880px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 14px;
      border-bottom: 1.5px solid {p["border"]};
    }}
    .top-brand {{
      font-weight: 900;
      font-size: 32px;
      letter-spacing: -0.04em;
      color: {p["ink"]};
    }}
    .top-dot {{
      color: {p["accent"]};
    }}
    .top-tag {{
      font-family: "Space Mono", monospace;
      font-size: 30px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: {p["muted"]};
    }}
    .kicker-it {{
      font-family: "EB Garamond", serif;
      font-style: italic;
      font-size: 48px;
      line-height: 1.15;
      color: {p["muted"]};
    }}
    .mono-label {{
      font-family: "Space Mono", monospace;
      font-size: 30px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: {p["muted"]};
    }}
    """


def top_bar_html(tag: str, show: bool = True) -> str:
    if not show:
        return ""
    return (
        '<div class="top-bar">'
        '<div class="top-brand">FACT<span class="top-dot">.</span></div>'
        f'<div class="top-tag">{tag}</div>'
        "</div>"
    )
