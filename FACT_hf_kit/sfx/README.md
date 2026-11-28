# FACT v8 Real Foley SFX Library (`FACT_hf_kit/sfx/`)

Taruh file audio foley asli (`.wav`, `.mp3`, `.ogg`, atau `.flac`) di folder ini dengan nama persis berikut agar `prepare_audio.py` otomatis memakainya (tanpa ubah kode apa pun). Jika sebuah file belum diisi, `prepare_audio.py` otomatis jatuh balik ke micro-SFX sintetis organik.

| Nama File | Dipakai Untuk |
| --- | --- |
| `paper_land.wav` | Transisi `paper_wipe`, lembar dossier / kliping mendarat ke meja |
| `stamp.wav` | Stempel karet merah menghantam dossier / meja koran |
| `whoosh.wav` | Transisi `zoom_in`, sapuan pita asetat merah di cutting mat |
| `brush.wav` | Sapuan tinta / garis bawah serif merah |
| `click.wav` | Reveal digit nomor, subtitle, kliping foto mendarat |
| `thud.wav` | Reveal judul spotlight & kontras beat |
| `typewriter.wav` | Ketikan mesin tik huruf-per-huruf di `paper_intertitle` |
| `shutter.wav` | Opsional untuk potongan foto dokumenter 35mm |

Tips: pilih foley pendek (`0.1–0.6 dtk`), kering (tanpa reverb berlebihan), dan bersih. `prepare_audio.py` otomatis menormalisasi peak dan menjaga jarak minimal `0.35 dtk` antar SFX lewat `build.py`.
