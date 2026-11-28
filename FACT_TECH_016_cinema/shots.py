"""FACT_TECH_016 (Cinema-Collage Engine Proof) — Cek Bansos Lewat WA Kok Sibuk Terus?

100% compiled from declarative SHOTS via FACT_hf_kit/engine/build.py:
  - Global 12fps 35mm analog film grain & dust overlay
  - Physical transitions between scenes (paper_wipe, veil, zoom_in)
  - Typewriter serif on cotton paper, physical smartphone on vintage newspaper desk,
    emerald cutting mat + real dossier sheet with 10:1 red acetate comparison,
    35mm documentary crowd depth, and warm gallery spotlight finale!
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "tag": "TECH / 016",
    "title": "FACT_TECH_016 — Cek Bansos Lewat WA Kok Sibuk Terus?",
    "vo_duration": 28.67,
    "duration": 30.80,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 — Moody 35mm hands on WA phone + Frame-0 editorial serif + swapping whisper subtitle
    dict(
        at="Cek",
        kind="cinema_hook",
        photo="assets/images/wa-chat.jpg",
        object_position="48% 58%",
        whisper="Cek bansos lewat WhatsApp",
        hero="katanya gampang.",
        hero_color="#E87A48",
        hero_size=102,
        underline_at="gampang",
        subtitles=[
            ("kirim “Halo”, masukin NIK — beres.", "Kirim"),
        ],
    ),
    # 02 — Real cotton paper wipes up + archival typewriter serif (Ref 2 signature!)
    dict(
        at="Tapi",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Tapi kok banyak yang bilang",
        line2="sibuk terus?",
        accent_at="sibuk",
    ),
    # 03 — Warm gallery spotlight wall reveals AI Lapor Minsos + launch date
    dict(
        at="Yang jawab",
        kind="spotlight_intro",
        transition="veil",
        lead="Yang jawab sekarang",
        hero="AI Lapor Minsos",
        accent="AI",
        hero_at="AI",
        sub="KEMENSOS · 26 NOVEMBER 2026",
        sub_at="Diluncurin",
    ),
    # 04 — Physical smartphone resting on aged vintage newspaper desk + digit-by-digit reveal + stamp
    dict(
        at="Nomor",
        kind="phone_desk",
        transition="zoom_in",
        contact_name="AI Lapor Minsos",
        contact_sub="WHATSAPP RESMI",
        number_parts=[
            ("0887", "0887"),
            ("-7171", "717"),
            ("-171", "1717"),
        ],
        note="Kirim “Halo” untuk mulai",
        stamp="RESMI KEMENSOS",
        stamp_at=3.30,
    ),
    # 05 — Emerald cutting mat + real deckle dossier sheet with 10:1 red acetate comparison + rubber stamp
    dict(
        at="Pas masa",
        kind="cutting_mat_compare",
        transition="paper_wipe",
        title="Pertanyaan masuk per hari",
        rows=[
            ("MASA PENYALURAN", ">100 ribu", 100, "100", "red"),
            ("HARI BIASA", "~10 ribu", 10, "10", "ink"),
        ],
        stamp="LONJAKAN ~10× LIPAT",
        stamp_at=4.95,
        source="Briefing Kemensos · 26 Nov 2026",
    ),
    # 06 — Full-bleed 35mm documentary crowd queue + whisper italic serif (Ref 3 grammar!)
    dict(
        at="Jadi kalau",
        kind="photo_subtitle",
        transition="zoom_in",
        photo="assets/images/queue-crowd.jpg",
        object_position="52% 48%",
        lead="Jadi kalau sibuk,",
        main="antreannya yang membludak.",
        main_at="antreanya",
    ),
    # 07 — Warm gallery spotlight finale (dead-still data-hold >= 2.2s!)
    dict(
        at="Coba lagi",
        kind="spotlight_finale",
        transition="veil",
        lead="Coba lagi di luar jam sibuk —",
        lines=["NIK cuma ke", "nomor resmi itu."],
        accent="nomor resmi itu.",
        sub="0887-7171-171",
        q_at="Cek",
    ),
]
