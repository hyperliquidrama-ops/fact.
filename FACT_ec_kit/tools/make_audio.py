#!/usr/bin/env python3
"""3-Layer Stop-Motion Audio Pipeline for FACT episodes:
  1. Optional tight silence trimming on raw VO + speech timestamp dump
  2. Procedural tactile stop-motion foley SFX synthesis from sfx_cues.json
  3. FFmpeg studio mix: VO (loudnorm -16) + BGM (vocal pocket EQ + sidechain duck) + SFX + alimiter

Cue JSON format (sfx_cues.json):
  {
    "duration": 28.5,
    "cues": [
      {"type": "stamp_thud", "at": 0.02, "vol": 0.26},
      {"type": "paper_slap", "at": 0.05, "vol": 0.22, "pan": 0.18},
      {"type": "marker_scratch", "at": 0.32, "length": 0.36},
      {"type": "paper_whip", "at": 2.10, "length": 0.26},
      {"type": "shutter_snap", "at": 2.55},
      {"type": "flip_tick", "at": 10.55, "freq": 1950}
    ]
  }
"""
import argparse
import json
import subprocess
import wave
from pathlib import Path
import numpy as np


def probe_duration(path: Path) -> float:
    out = subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_entries', 'format=duration',
        '-of', 'default=noprint_wrappers=1:nokey=1', str(path)
    ], text=True).strip()
    return float(out)


def synthesize_sfx(duration: float, cues: list, out_wav: Path, seed: int = 20261121):
    sr = 48000
    n = round(duration * sr)
    track = np.zeros((n, 2), dtype=np.float64)
    rng = np.random.default_rng(seed)

    def add(at, sig, pan=0.0):
        start = round(at * sr)
        a, b = max(0, start), min(n, start + len(sig))
        if b <= a:
            return
        s = sig[a - start:b - start]
        track[a:b, 0] += s * np.sqrt((1 - pan) / 2)
        track[a:b, 1] += s * np.sqrt((1 + pan) / 2)

    for c in cues:
        t = float(c['at'])
        kind = c['type']
        vol = float(c.get('vol', 0.20))
        pan = float(c.get('pan', 0.0))

        if kind == 'paper_slap':
            x = np.arange(round(0.16 * sr)) / sr
            ns = rng.normal(0, 1, len(x))
            mid = np.convolve(ns, np.ones(8) / 8, 'same') - np.convolve(ns, np.ones(42) / 42, 'same')
            thump = np.sin(2 * np.pi * (150 * x * np.exp(-x * 16))) * np.exp(-x * 38)
            env = (1 - np.exp(-x * 900)) * np.exp(-x * 26)
            add(t, vol * (mid * 1.45 * env + thump * 0.65), pan)

        elif kind == 'shutter_snap':
            x = np.arange(round(0.045 * sr)) / sr
            ns = rng.normal(0, 1, len(x))
            hp = ns - np.convolve(ns, np.ones(5) / 5, 'same')
            c1 = np.exp(-x * 220) * (0.6 * np.sin(2 * np.pi * 2400 * x) + 0.55 * hp)
            d = round(0.014 * sr)
            c2 = np.zeros_like(c1)
            c2[d:] = np.exp(-x[:-d] * 260) * (0.5 * np.sin(2 * np.pi * 3100 * x[:-d]) + 0.4 * hp[:-d])
            add(t, vol * (c1 + 0.75 * c2), pan)

        elif kind == 'stamp_thud':
            length = float(c.get('length', 0.28))
            f0, f1 = float(c.get('f0', 125.0)), float(c.get('f1', 40.0))
            x = np.arange(round(length * sr)) / sr
            freq = f1 + (f0 - f1) * np.exp(-x * 28.0)
            phase = 2 * np.pi * np.cumsum(freq) / sr
            env = (1 - np.exp(-x * 420)) * np.exp(-x * 13.0)
            ns = rng.normal(0, 1, len(x))
            click = (ns - np.convolve(ns, np.ones(8) / 8, 'same')) * np.exp(-x * 160) * 0.25
            add(t, vol * (np.tanh(np.sin(phase) * 1.5) * env + click), pan)

        elif kind == 'marker_scratch':
            length = float(c.get('length', 0.34))
            x = np.arange(round(length * sr)) / sr
            ns = rng.normal(0, 1, len(x))
            bp = np.convolve(ns, np.ones(6) / 6, 'same') - np.convolve(ns, np.ones(22) / 22, 'same')
            env = (np.sin(np.pi * x / length) ** 0.8) * (0.6 + 0.4 * np.sin(2 * np.pi * 19 * x))
            add(t, vol * bp * env, pan)

        elif kind == 'paper_whip':
            length = float(c.get('length', 0.26))
            x = np.arange(round(length * sr)) / sr
            ns = rng.normal(0, 1, len(x))
            bp = np.convolve(ns, np.ones(12) / 12, 'same') - np.convolve(ns, np.ones(52) / 52, 'same')
            env = (np.sin(np.pi * x / length) ** 1.2) * (0.7 + 0.3 * np.sin(2 * np.pi * 24 * x))
            add(t, vol * bp * env * 1.5, pan)

        elif kind == 'flip_tick':
            freq = float(c.get('freq', 1950.0))
            x = np.arange(round(0.024 * sr)) / sr
            ns = rng.normal(0, 1, len(x))
            hp = ns - np.convolve(ns, np.ones(5) / 5, 'same')
            env = (1 - np.exp(-x * 1800)) * np.exp(-x * 190)
            add(t, vol * env * (0.65 * np.sin(2 * np.pi * freq * x) + 0.4 * hp), pan)

    t_arr = np.arange(n) / sr
    fade = np.minimum(1.0, t_arr / 0.03) * np.minimum(1.0, (duration - t_arr) / 0.25)
    track = np.tanh(track * 1.15) * 0.85 * fade[:, None]

    with wave.open(str(out_wav), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((track * 32767).astype('<i2').tobytes())
    print(f'Synthesized SFX ({len(cues)} cues): {out_wav}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--vo', required=True, help='Input VO wav file')
    ap.add_argument('--bgm', default=None, help='Optional instrumental BGM file')
    ap.add_argument('--cues', default=None, help='Optional sfx_cues.json file')
    ap.add_argument('--duration', type=float, default=None, help='Override target master duration in seconds')
    ap.add_argument('--out', required=True, help='Output mixed master-audio.wav')
    args = ap.parse_args()

    vo = Path(args.vo)
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    dur = args.duration if args.duration else round(probe_duration(vo) + 0.8, 2)

    sfx_wav = out.parent / 'sfx-stopmotion.wav'
    cues = []
    if args.cues and Path(args.cues).exists():
        cfg = json.loads(Path(args.cues).read_text(encoding='utf-8'))
        cues = cfg.get('cues', [])
        if 'duration' in cfg and not args.duration:
            dur = float(cfg['duration'])
    synthesize_sfx(dur, cues, sfx_wav)

    if args.bgm and Path(args.bgm).exists():
        cmd = [
            'ffmpeg', '-y',
            '-i', str(vo), '-i', str(args.bgm), '-i', str(sfx_wav),
            '-filter_complex', (
                f'[0:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,'
                f'apad=whole_dur={dur:.3f},atrim=0:{dur:.3f},loudnorm=I=-16:TP=-1.5:LRA=7,asplit=2[vo_m][vo_sc];'
                f'[1:a]atrim=0:{dur:.3f},afade=t=in:st=0:d=0.35,afade=t=out:st={max(0.1, dur-0.7):.3f}:d=0.7,'
                f'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,'
                f'equalizer=f=2200:t=q:w=1.2:g=-4.5,volume=0.22[bgm_eq];'
                f'[bgm_eq][vo_sc]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=220:makeup=1[bgm_duck];'
                f'[2:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=0.92[sfx];'
                f'[vo_m][bgm_duck][sfx]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.94[out]'
            ),
            '-map', '[out]', '-ar', '48000', '-ac', '2', str(out)
        ]
    else:
        cmd = [
            'ffmpeg', '-y', '-i', str(vo), '-i', str(sfx_wav),
            '-filter_complex', (
                f'[0:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,'
                f'apad=whole_dur={dur:.3f},atrim=0:{dur:.3f},loudnorm=I=-16:TP=-1.5:LRA=7[vo_m];'
                f'[1:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=0.92[sfx];'
                f'[vo_m][sfx]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.94[out]'
            ),
            '-map', '[out]', '-ar', '48000', '-ac', '2', str(out)
        ]

    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    print(f'Mixed master audio ({dur:.2f}s): {out}')


if __name__ == '__main__':
    main()
