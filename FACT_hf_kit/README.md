# FACT HyperFrames Kit (`FACT_hf_kit` — v8 Cinema-Collage Editorial)

Toolkit produksi video vertikal (`1080×1920 @ 30fps`) untuk FACT menggunakan **Declarative Cinema-Collage Engine (`engine/build.py`) → HyperFrames MP4**.

---

## 1. Filosofi Visual v8 (Cinema-Collage Editorial — 0 Kartu CSS)

| Aspek | Standar v8 |
| --- | --- |
| **Permukaan Fisik (`textures/`)** | Kertas kapas berserat (`paper-cream.jpg`), cutting mat hijau zamrud (`cutting-mat.jpg`), meja koran vintage (`newspaper-bg.jpg`), dinding spotlight galeri (`dark-spotlight.jpg`), lembar dossier + klip kuningan (`dossier-page.png`) |
| **Atmosfer Film** | Global **12fps 35mm analog film grain & dust** (`textures/grain/grain_0..5.png`) otomatis terpasang di seluruh video |
| **Transisi Antar-Scene** | `paper_wipe`, `zoom_in`, `veil`, `cut` (bukan hard-cut kaku antar-slide) |
| **Tipografi** | `EB Garamond` tenang & tajam (subtitle miring 2–5 kata, *typewriter* di kertas kapas), `Space Mono` untuk metadata/angka/stempel |
| **Audio & SFX** | Auto-trim jeda mati VO (`-16 LUFS`), BGM normalized, + foley asli di `sfx/<kind>.wav` (otomatis fallback ke micro-SFX sintetis organik) |

### Daftar Guardrail v8.1 & BANNED (Anti-Slop Wajib)
- **Detik 0–3**: Visual pembuka wajib *slow zoom-in* (`scale 1.0 → 1.12`) dan teks muncul bertahap mengikuti ritme VO (jangan tampil utuh di detik ke-0).
- **Anti-Aset Kembar Kolase/Polaroid**: Tiap slot di `newspaper_collage` / `gallery_strip` wajib memakai foto, ikon, atau diagram berbeda (divalidasi path + SHA-256 di `build.py` & `verify_hf_episode.py`).
- **Maksimal 1 Slide Teks Polos**: Maksimal 1 scene teks polos per episode; sisanya wajib memakai objek visual, grafik/diagram, foto 35mm, atau potongan headline/dokumen bukti.
- **Seamless Loop**: Jeda hening akhir dipangkas tepat saat VO selesai (`tail_hold=0.0`, `duration == vo_duration`) agar video langsung loop mulus.
- **DILARANG** menulis HTML/CSS kartu rounded (`border-radius`) bertumpuk ala PowerPoint / web dashboard.
- **DILARANG** memasang header `FACT. | PILLAR / NUM` statis di setiap scene.
- **DILARANG** memakai latar hex datar tanpa tekstur fisik nyata atau foto 35mm.
- **DILARANG** prop 3D AI generik mengambang, kartu ending bot (`TIM A vs TIM B` / `TULIS DI KOMENTAR`), dan efek `ccburnfilm`.

---

## 2. Alur Produksi Cepat (Muse Workflow)

Lihat katalog lengkap 12 jenis shot di [engine/KINDS.md](engine/KINDS.md) dan contoh jadi di [FACT_TECH_016_cinema/shots.py](../FACT_TECH_016_cinema/shots.py).

```bash
# 1. Tulis <EP>/shots.py (META style="cinema", film_grain=True + SHOTS 6-10 shot)
# 2. Kompilasi shots.py + words_trimmed.json -> compositions/ + index.html + sfx_cues.json + textures/
python3 FACT_hf_kit/engine/build.py <EP>

# 3. Trim VO (-16 LUFS), BGM, dan Real Foley / Micro-SFX
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo <EP>/assets/vo.wav \
  --bgm "BG Music.mp3" \
  --sfx-spec <EP>/sfx_cues.json \
  --out <EP>/assets/audio

# 4. Validasi kontrak HyperFrames + Storyboard 1-frame-per-shot SEBELUM render
npx --yes hyperframes check <EP> --json
python3 FACT_hf_kit/engine/storyboard.py <EP>

# 5. Inspeksi <EP>/storyboard/storyboard.jpg -> perbaiki shots.py bila ada defect -> Render MP4:
HYPERFRAMES_BROWSER_PATH=/usr/bin/google-chrome \
  npx --yes hyperframes render <EP> --quality delivery -o <EP>/output/<EP>.mp4

# 6. Ekstrak cover thumbnail + preview grid 360px, tulis REVIEW.md & publish_kit.md, lalu verifikasi final:
python3 FACT_hf_kit/tools/make_thumbnail.py --video <EP>/output/<EP>.mp4 --at 0.5 --out <EP>/output
python3 FACT_hf_kit/tools/verify_hf_episode.py --ep <EP> --stage final --require-threads
```

---

## 3. Struktur Folder `FACT_hf_kit/`
- `engine/` — `build.py`, `cinema_kinds.py` (12 shot Cinema-Collage), `storyboard.py`, `KINDS.md`, `theme.py`
- `textures/` — Permukaan fisik permanen & 6 frame *35mm film grain* 12fps
- `sfx/` — Drop-in file foley asli (`.wav`/`.mp3`, lihat [sfx/README.md](sfx/README.md))
- `tools/` — `prepare_audio.py`, `make_thumbnail.py`, `verify_hf_episode.py`, `scaffold_episode.py`
