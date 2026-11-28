# FACT v8 Cinema-Collage Shot Engine (`FACT_hf_kit/engine/`)

Engine deklaratif vertikal (`1080×1920 @ 30fps`) dengan estetika **Cinema-Collage Editorial** (0 kartu CSS rounded, 0 header dashboard, permukaan fisik nyata, tipografi serif tenang `EB Garamond`, transisi fisik antar-scene, dan overlay global 12fps *35mm film grain*).

**Aturan Utama untuk Muse:**
**JANGAN tulis HTML/CSS scene mentah dari nol.** Tulis **1 file `<EP>/shots.py` (~80–120 baris)** yang mengunci setiap beat ke kata di `words_trimmed.json`, lalu kompilasi dengan `build.py`.

---

## Alur Produksi 4 Langkah

```bash
# 1. Tulis <EP>/shots.py (META style="cinema" + SHOTS)
# 2. Kompilasi ke compositions/shot_*.html + film_grain.html + index.html + sfx_cues.json
python3 FACT_hf_kit/engine/build.py <EP>

# 3. Siapkan audio (VO trim -16 LUFS + BGM + real foley / micro-SFX)
python3 FACT_hf_kit/tools/prepare_audio.py \
  --vo <EP>/assets/vo.wav \
  --bgm "BG Music.mp3" \
  --sfx-spec <EP>/sfx_cues.json \
  --out <EP>/assets/audio

# 4. Validasi kontrak HyperFrames + Storyboard 1-frame-per-shot SEBELUM render
npx --yes hyperframes check <EP> --json
python3 FACT_hf_kit/engine/storyboard.py <EP>

# 5. Render MP4 delivery (pakai system Chrome bila ~/.cache terkunci)
HYPERFRAMES_BROWSER_PATH=/usr/bin/google-chrome \
  npx --yes hyperframes render <EP> --quality delivery -o <EP>/output/<EP>.mp4
```

---

## Tekstur Permanen (`FACT_hf_kit/textures/` — Disalin Otomatis oleh `build.py`)

- `paper-cream.jpg` — kertas kapas arsip berserat
- `cutting-mat.jpg` — *cutting mat* hijau zamrud ber-spotlight diagonal
- `newspaper-bg.jpg` — meja koran vintage *flat-lay*
- `dark-spotlight.jpg` — dinding plester gelap ber-spotlight galeri hangat
- `dossier-page.png` — lembar dossier akuntansi berserat + klip kertas kuningan
- `grain/grain_0..5.png` — 6 frame *35mm analog film grain & dust* 12fps deterministik

---

## Transisi Fisik Antar-Scene (`transition="..."`)

| Nilai | Efek |
| --- | --- |
| `"paper_wipe"` | Lembar fisik menyapu masuk halus dari bawah (`expo.out` + SFX kertas) |
| `"zoom_in"` | Dorongan kamera masuk (`scale 1.09 → 1.00` + SFX *whoosh*) |
| `"veil"` | *Darkroom cross-dissolve* halus (`power1.out`) |
| `"cut"` | Potongan tegas langsung (default untuk shot 01) |

---

## Katalog 12 Shot Kinds (`META = {"style": "cinema", "film_grain": True, ...}`)

| Kind | Dunia Fisik & Kegunaan | Parameter Kunci |
| --- | --- | --- |
| `cinema_hook` | Pembuka 0–5s foto 35mm full-bleed + judul serif miring + subtitle berganti per kata | `photo`, `whisper`, `hero`, `hero_color`, `underline_at`, `subtitles=[(txt, cue)]` |
| `paper_intertitle` | Kertas kapas arsip luas + 1–2 baris serif tenang (dukung `typewriter=True`!) | `transition`, `typewriter`, `line1`, `line2`, `accent_at` |
| `spotlight_intro` | Dinding galeri ber-spotlight hangat mengungkap 1 subjek hero + metadata | `transition`, `lead`, `hero`, `accent`, `hero_at`, `sub`, `sub_at` |
| `phone_desk` | HP fisik miring di atas meja koran vintage (nomor/pesan muncul per bagian + stempel) | `transition`, `contact_name`, `contact_sub`, `label`, `number_parts=[(txt, cue)]`, `note`, `stamp`, `stamp_at` |
| `cutting_mat_dossier` | *Cutting mat* hijau + lembar dossier + pita asetat merah + 2.5D push-in + stempel | `transition`, `hero`, `hero_label`, `base_line`, `sweep_at`, `stamp_num`, `stamp_sub`, `stamp_at` |
| `cutting_mat_compare` | *Cutting mat* hijau + dossier perbandingan 2 bar proporsional asetat merah vs tinta + stempel | `transition`, `title`, `rows=[(lbl, val, pct, cue, "red"\|"ink")]`, `stamp`, `stamp_at`, `source` |
| `photo_subtitle` | Foto 35mm dokumenter full-bleed + subtitle serif miring tenang di tengah | `transition`, `photo`, `lead`, `main`, `main_at` |
| `gallery_strip` | 2 baris bingkai kayu foto studio meluncur berlawanan arah di dinding kertas kapas | `transition`, `photo`, `title`, `accent`, `top_tags`, `bot_tags` |
| `newspaper_collage` | 4 kliping foto polaroid bertempel selotip mendarat di meja koran + benang merah putus-putus | `transition`, `photo`, `clippings=[4 label]`, `lines`, `accent` |
| `hands_metaphor` | Foto kolase tangan/objek di kertas kapas — objek tengah berubah jadi simbol (`?`/`×`) | `transition`, `photo`, `cap_a`, `cap_b`, `symbol`, `swap_at` |
| `spotlight_contrast` | Kontras 2 beat: kertas kapas tenang (`a`) → dinding spotlight galeri (`b`), 0 overlap | `transition`, `a=(lead, word, sub)`, `b=(lead, word, sub)`, `swap_at` |
| `spotlight_finale` | Penutup galeri spotlight hangat yang diam sempurna (`data-hold >= 2.2s`) | `transition`, `lead`, `lines`, `accent`, `sub`, `q_at` |

## Contoh Referensi Produksi
Lihat [FACT_TECH_016_cinema/shots.py](../../FACT_TECH_016_cinema/shots.py) untuk contoh lengkap episode 7 shot (~95 baris) yang lulus `hyperframes check` dengan **0 error & 0 craft warning**.
