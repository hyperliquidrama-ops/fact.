"""FACT_TECH_014 (Cinema-Collage Engine) — Toilet Dijaga AI Tanpa Kamera

100% compiled from declarative SHOTS via FACT_hf_kit/engine/build.py:
  - Global 12fps 35mm analog film grain & dust overlay
  - Physical transitions between scenes (paper_wipe, veil, zoom_in)
  - Typewriter serif on cotton paper, warm gallery spotlight intro,
    35mm sensor close-up evidence, and warm gallery spotlight finale!

Durasi terukur dari VO: 26.93s raw -> 23.30s trimmed; video 25.65s (tail 2.35s).
Anchor `at` sudah dicocokkan dengan words_trimmed.json (Whisper small):
"Mahasiswa" didengar "Masih suatu", "AiMAN-To" didengar "AI mantu",
"sirene" didengar "sirina" — semua hanya di caption storyboard, bukan teks layar.
"64" didengar sebagai "64" (bukan "enam puluh empat").
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "tag": "TECH / 014",
    "title": "FACT_TECH_014 — Toilet Dijaga AI Tanpa Kamera",
    "vo_duration": 23.30,
    "duration": 25.65,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 — Moody 35mm restroom corridor + sensor device + Frame-0 editorial serif + swapping whisper subtitle
    dict(
        at="Toilet",
        kind="cinema_hook",
        photo="assets/images/toilet-sensor.jpg",
        object_position="50% 50%",
        whisper="Toilet dijaga AI,",
        hero="tapi nggak ada kameranya?",
        hero_color="#E87A48",
        hero_size=88,
        underline_at="kameranya",
        subtitles=[
            ("Terus dia ngawasin apa?", "ngawasin"),
        ],
    ),
    # 02 — Real cotton paper wipes up + archival typewriter serif (answer lands!)
    dict(
        at="Masih suatu",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Mahasiswa UI bikin AiMAN-To —",
        line2="dia dengar, bukan lihat.",
        accent_at="dengar",
    ),
    # 03 — Warm gallery spotlight wall reveals the two sensors
    dict(
        at="Sensor",
        kind="spotlight_intro",
        transition="veil",
        lead="Dia dengar, bukan lihat.",
        hero="Sensor Suara + Jarak",
        accent="Sensor",
        hero_at="Sensor",
        sub="AIMAN-TO · MAHASISWA UI",
        sub_at="jarak",
    ),
    # 04 — Full-bleed 35mm sensor close-up + whisper italic serif (why two sensors)
    dict(
        at="Soalnya",
        kind="photo_subtitle",
        transition="zoom_in",
        photo="assets/images/sensor-closeup.jpg",
        object_position="50% 50%",
        lead="Soalnya suara keras doang nggak cukup —",
        main="pintu kebanting juga keras.",
        main_at="pintu",
    ),
    # 05 — Real cotton paper wipes up + typewriter serif (64-zone reveal)
    dict(
        at="Makanya",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Makanya dia cek gerakan",
        line2="di 64 zona.",
        accent_at="64",
    ),
    # 06 — Warm gallery spotlight finale (dead-still data-hold >= 2.2s!)
    dict(
        at="Kalau",
        kind="spotlight_finale",
        transition="veil",
        lead="Kalau polanya bahaya,",
        lines=["sirene sama lampu strobo nyala,", "manggil petugas."],
        accent="manggil petugas.",
        sub="PRIVASI AMAN · TANPA REKAMAN WAJAH",
        q_at="privasi",
    ),
]
