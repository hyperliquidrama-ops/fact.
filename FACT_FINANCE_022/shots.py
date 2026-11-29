"""FACT_FINANCE_022 (Cinema-Collage Engine) — BSU Rp900 Ribu Kok Belum Cair?

100% compiled from declarative SHOTS via FACT_hf_kit/engine/build.py:
  - Global 12fps 35mm analog film grain & dust overlay
  - Physical transitions between scenes (paper_wipe, veil, zoom_in)
  - Typewriter serif on cotton paper, warm gallery spotlight intro,
    35mm documentary evidence, and warm gallery spotlight finale!

Durasi terukur dari VO: 28.12s raw -> 26.30s trimmed; video 28.30s (tail 2.0s).
PENGECUALIAN DURASI: VO-nya sendiri 26.30s (tempo rekaman user, 60 kata),
jadi <=28s mustahil tanpa motong kata atau rekam ulang — 28.30s dipilih
supaya data-hold finale tetap >=2.2s (kata terakhir berakhir 26.02s).
Anchor `at` sudah dicocokkan dengan words_trimmed.json (Whisper small):
"2006." (bukan 2026), "kantrian" (bukan antrean), "Niklu" (NIK lu),
"bsu .kemnacker .worldid." (bsu.kemnaker.go.id), "gak" (nggak),
"ketenaga kerjaan." (Ketenagakerjaan), "perorang." (per orang),
"3 ,5 juta rupiah." (Rp3,5 juta).
"""

META = {
    "style": "cinema",
    "film_grain": True,
    "tag": "FINANCE / 022",
    "title": "FACT_FINANCE_022 — BSU Rp900 Ribu Kok Belum Cair?",
    "vo_duration": 26.30,
    "duration": 28.30,
    "bgm_volume": 0.14,
    "sfx_volume": 0.90,
}

SHOTS = [
    # 01 — Moody 35mm factory worker checking his phone + Frame-0 editorial serif
    dict(
        at="BSU 900",
        kind="cinema_hook",
        photo="assets/images/worker-phone.jpg",
        object_position="50% 55%",
        whisper="BSU Rp900 ribu udah diumumin,",
        hero="kok belum masuk rekening lu?",
        hero_color="#E87A48",
        hero_size=88,
        underline_at="rekening",
    ),
    # 02 — Real cotton paper wipes up + archival typewriter serif (answer lands!)
    dict(
        at="Jawabannya",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Jawabannya:",
        line2="lu nggak perlu daftar.",
        accent_at="daftar",
    ),
    # 03 — Warm gallery spotlight wall reveals how recipients are picked
    dict(
        at="Penerimanya",
        kind="spotlight_intro",
        transition="veil",
        lead="Penerimanya diambil",
        hero="Otomatis",
        accent="Otomatis",
        hero_at="otomatis",
        sub="DATA BPJS KETENAGAKERJAAN",
        sub_at="BPJS",
    ),
    # 04 — Full-bleed 35mm banking-app close-up + whisper italic serif (filter beat)
    dict(
        at="Yang dicek",
        kind="photo_subtitle",
        transition="zoom_in",
        photo="assets/images/bank-queue.jpg",
        object_position="50% 45%",
        lead="Yang dicek: peserta aktif sampai Agustus 2026,",
        main="gaji paling banyak Rp3,5 juta.",
        main_at="Gaji",
    ),
    # 05 — Real cotton paper wipes up + typewriter serif (punchline setup)
    dict(
        at="Cairnya",
        kind="paper_intertitle",
        transition="paper_wipe",
        typewriter=True,
        line1="Cairnya bertahap",
        line2="November sampai Desember.",
        accent_at="Desember",
    ),
    # 06 — Warm gallery spotlight finale (dead-still data-hold >= 2.2s!)
    dict(
        at="Bukan",
        kind="spotlight_finale",
        transition="veil",
        lead="Bukan tanggal pasti per orang.",
        lines=["Cek NIK lu cuma di", "bsu.kemnaker.go.id"],
        accent="bsu.kemnaker.go.id",
        sub="JANGAN KLIK LINK LAIN · NOVEMBER 2026",
        q_at="Bukan",
    ),
]
