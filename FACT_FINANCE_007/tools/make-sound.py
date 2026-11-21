"""Reproducible procedural sound design v3:
- Warm subtle editorial drone bed
- Paper swishes & UI tonal accents
- Camera transition whooshes
- Sub-bass thuds for strobe cuts & impact stamps
- Crisp micro-clicks synced to key word reveals
"""
import json
import wave
from pathlib import Path
import numpy as np

cfg = json.loads(Path('episode.json').read_text(encoding='utf-8'))
sr = 48000
duration = cfg['duration']
n = round(duration * sr)
time = np.arange(n) / sr
track = np.zeros((n, 2), dtype=np.float64)
rng = np.random.default_rng(2026111803)


def add(at, signal, pan=0.0):
    start = round(at * sr)
    a = max(0, start)
    b = min(n, start + len(signal))
    if b <= a:
        return
    sig = signal[a - start:b - start]
    track[a:b, 0] += sig * np.sqrt((1 - pan) / 2)
    track[a:b, 1] += sig * np.sqrt((1 + pan) / 2)


def paper(at, length=0.32, vol=0.095, pan=0.0):
    x = np.arange(round(length * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    low = np.convolve(noise, np.ones(10) / 10, 'same')
    high = noise - np.convolve(noise, np.ones(25) / 25, 'same')
    env = np.sin(np.pi * x / length) ** 1.6
    flutter = 0.65 + 0.35 * np.sin(2 * np.pi * 34 * x) ** 2
    add(at, vol * (low * 0.78 + high * 0.065) * env * flutter, pan)


def tone(at, freq, vol=0.044, length=0.58, pan=0.0):
    x = np.arange(round(length * sr)) / sr
    env = (1 - np.exp(-x * 180)) * np.exp(-x * 8)
    add(at, vol * env * (np.sin(2 * np.pi * freq * x) + 0.16 * np.sin(2 * np.pi * freq * 2.005 * x)), pan)


def contact(at, vol=0.14):
    x = np.arange(round(0.24 * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    env = (1 - np.exp(-x * 260)) * np.exp(-x * 26)
    add(at, vol * env * (np.sin(2 * np.pi * (115 * x - 45 * x * x)) + 0.10 * noise))


def whoosh(at, length=0.48, f_start=160.0, f_end=580.0, vol=0.11, pan=0.0):
    """Smooth swept air whoosh for camera pull-backs and scene transitions."""
    x = np.arange(round(length * sr)) / sr
    u = x / length
    noise = rng.normal(0, 1, len(x))
    # Two-stage moving average band shaping + resonant pitch-swept air body
    lp = np.convolve(noise, np.ones(18) / 18, 'same')
    bp = lp - np.convolve(noise, np.ones(64) / 64, 'same')
    freq = f_start + (f_end - f_start) * (u ** 1.4)
    phase = 2 * np.pi * np.cumsum(freq) / sr
    air_body = np.sin(phase) * 0.22
    env = (np.sin(np.pi * u) ** 1.35) * (0.65 + 0.35 * np.sin(np.pi * (u ** 0.7)))
    add(at, vol * env * (bp * 1.45 + air_body), pan)


def sub_thud(at, vol=0.22, f_start=105.0, f_end=36.0, length=0.34):
    """Deep sub-bass thud for strobe transitions and heavy kinetic stamps."""
    x = np.arange(round(length * sr)) / sr
    freq = f_end + (f_start - f_end) * np.exp(-x * 24.0)
    phase = 2 * np.pi * np.cumsum(freq) / sr
    env = (1 - np.exp(-x * 320.0)) * np.exp(-x * 11.5)
    body = np.tanh((np.sin(phase) + 0.18 * np.sin(phase * 2.0)) * 1.35)
    add(at, vol * env * body)


def micro_click(at, freq=2200.0, vol=0.055, pan=0.0):
    """Crisp 18ms tactile tick synced to word-by-word kinetic reveals."""
    x = np.arange(round(0.022 * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    hp = noise - np.convolve(noise, np.ones(6) / 6, 'same')
    env = (1 - np.exp(-x * 1600.0)) * np.exp(-x * 190.0)
    sig = env * (0.7 * np.sin(2 * np.pi * freq * x) + 0.35 * hp)
    add(at, vol * sig, pan)


fade = np.minimum(1, time / 0.8) * np.minimum(1, (duration - time) / 1.4)

# Subtle warm editorial drone bed
for freq, volume in [(73.416, 0.013), (146.832, 0.0055), (220.0, 0.0038)]:
    for ch in [0, 1]:
        track[:, ch] += (
            volume
            * np.sin(2 * np.pi * (freq + (ch * 2 - 1) * 0.08) * time)
            * (0.85 + 0.15 * np.sin(2 * np.pi * 0.09 * time + ch))
            * fade
        )

# Camera / scene transition whooshes
for at, dur, f0, f1, vol, pan in [
    (0.02, 0.45, 170.0, 520.0, 0.10, -0.10),   # Hook zoom-in
    (2.65, 0.42, 540.0, 160.0, 0.11, 0.12),    # Strobe drop into Scene 2
    (6.70, 0.48, 180.0, 620.0, 0.10, -0.15),   # Scene 3A browser entrance
    (13.65, 0.44, 200.0, 560.0, 0.095, 0.12),  # Scene 4 remains
    (16.70, 0.72, 150.0, 660.0, 0.12, 0.0),    # Scene 5 3D network pull-back
    (22.80, 0.50, 220.0, 540.0, 0.095, -0.12), # Scene 6 halftone zoom
    (28.55, 0.55, 480.0, 170.0, 0.11, 0.10),   # Scene 7 outro pull-in
]:
    whoosh(at, dur, f0, f1, vol, pan)

# Paper swishes on scene transitions
for at, pan in [(0.20, -0.15), (2.72, 0.15), (6.75, -0.2), (10.35, 0.2), (13.70, -0.15), (16.70, 0.0), (22.85, -0.2), (28.60, 0.15)]:
    paper(at, pan=pan)

# Tonal accents
for i, at in enumerate([0.75, 1.35, 4.25, 9.25, 14.0, 15.2, 18.6, 24.4, 29.9]):
    tone(at, [440, 523.25, 659.25, 587.33][i % 4], 0.040, pan=(-1 if i % 2 else 1) * 0.14)

# Sub-bass thuds on strobe cuts & hero stamps
for at, vol in [
    (1.18, 0.19),   # "ANONIM?" impact
    (2.48, 0.22),   # Strobe cut into Scene 2
    (10.35, 0.20),  # Black dip into 3B
    (12.20, 0.21),  # "NGGAK DISIMPAN"
    (15.55, 0.22),  # "TETAP ADA."
    (28.60, 0.19),  # Outro cut
]:
    sub_thud(at, vol=vol)

# Crisp contact thuds
contact(0.85, 0.12)
contact(9.35, 0.14)
contact(15.55, 0.15)
contact(29.00, 0.10)

# Micro-clicks on key word-by-word kinetic reveals
for i, at in enumerate([
    0.25, 0.85, 1.18,
    2.82, 3.30, 4.18, 4.65, 5.05, 5.42,
    6.90, 7.75, 8.95, 10.45, 11.15, 11.45, 11.70, 12.20,
    13.80, 14.02, 14.95, 15.15, 15.55,
    16.82, 17.25, 18.60, 18.85, 20.15, 20.75,
    22.98, 23.40, 24.45, 25.60, 26.40,
    28.80, 29.80, 30.40
]):
    micro_click(at, freq=1950.0 + (i % 5) * 260.0, vol=0.048, pan=((i % 3) - 1) * 0.16)

track = np.tanh(track * 1.25) * 0.85
track *= fade[:, None]

with wave.open('assets/sfx-bed.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sr)
    w.writeframes((track * 32767).astype('<i2').tobytes())

print(json.dumps({'duration': duration, 'peak': float(np.max(np.abs(track))), 'output': 'assets/sfx-bed.wav'}))
