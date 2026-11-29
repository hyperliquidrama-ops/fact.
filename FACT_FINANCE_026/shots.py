"""FACT_FINANCE_026 (Cinema-Collage Engine) — BI Rate 6%, Rupiah Kok Masih Lemah?

100% compiled from declarative SHOTS via FACT_hf_kit/engine/build.py:
  - Global 12fps 35mm analog film grain & dust overlay
  - Physical transitions between scenes (paper_wipe, veil, zoom_in)
  - Typewriter serif on cotton paper, warm gallery spotlight intro,
    35mm documentary trading-floor evidence, and warm gallery spotlight finale!

Durasi terukur dari VO: 22.42s raw → 18.99s trimmed; video 21.34s (tail 2.35s).
Anchor `at` sudah dicocokkan dengan words_trimmed.json (Whisper small):
"duit asinnya" (bukan "asingnya"), "23 triliun" (bukan "Rp23"),
"jangan" (bukan "jangka"), "kesaham," (satu kata).
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "tag": "FINANCE / 026",
    "title": "FACT_FINANCE_026 — BI Rate 6%, Rupiah Kok Masih Lemah?",
    "vo_duration": 18.99,
    "duration": 21.34,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 — Moody 35mm money-changer rate board + Frame-0 editorial serif + swapping whisper subtitle
    dict(
        at="BI Rate",
        kind="cinema_hook",
        photo="assets/images/rate-board.jpg",
        object_position="50% 55%",
        whisper="BI Rate udah naik jadi 6 persen,",
        hero="rupiah masih melemah?",
        hero_color="#E87A48",
        hero_size=88,
        underline_at="melemah",
        subtitles=[
            ("Duit asingnya ke mana?", "kemana"),
        ],
    ),
    # 02 — Real cotton paper wipes up + archival typewriter serif (answer lands!)
    dict(
        at="Duitnya masuk",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Duitnya masuk, kok.",
        line2="Rp23 triliun.",
        accent_at="triliun",
    ),
    # 03 — Warm gallery spotlight wall reveals where the money went
    dict(
        at="lewat",
        kind="spotlight_intro",
        transition="veil",
        lead="Masuk lewat",
        hero="Surat Utang BI",
        accent="Surat",
        hero_at="surat",
        sub="JANGKA PENDEK · SETELAH BUNGA NAIK",
        sub_at="bunga",
    ),
    # 04 — Full-bleed 35mm trading-floor screen + whisper italic serif (contrast beat)
    dict(
        at="mampir",
        kind="photo_subtitle",
        transition="zoom_in",
        photo="assets/images/trading-screen.jpg",
        object_position="50% 45%",
        lead="Tapi cuma mampir di surat utang.",
        main="Di pasar saham, asing masih jualan.",
        main_at="saham",
    ),
    # 05 — Real cotton paper wipes up + typewriter serif (punchline setup)
    dict(
        at="Jadi duitnya",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Jadi duitnya ada,",
        line2="cuma nggak ke saham.",
        accent_at="nggak",
    ),
    # 06 — Warm gallery spotlight finale (dead-still data-hold >= 2.2s!)
    dict(
        at="Makanya",
        kind="spotlight_finale",
        transition="veil",
        lead="Jadi duitnya ada, cuma nggak ke saham.",
        lines=["Makanya rupiahnya", "belum ketolong."],
        accent="belum ketolong.",
        sub="BI RATE 6% · NOVEMBER 2026",
        q_at="Makanya",
    ),
]
