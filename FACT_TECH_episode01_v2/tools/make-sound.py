"""Reproducible original editorial bed, paper swishes, UI clicks, and soft accents synced to VO cues."""
import json, wave
from pathlib import Path
import numpy as np

cfg = json.loads(Path('episode.json').read_text(encoding='utf-8'))
sr = 48000
duration = cfg['duration']
n = round(duration * sr)
time = np.arange(n) / sr
track = np.zeros((n, 2), dtype=np.float64)
rng = np.random.default_rng(2026111702)

def add(at, signal, pan=0.0):
    start = round(at * sr)
    a = max(0, start)
    b = min(n, start + len(signal))
    if b <= a:
        return
    sig = signal[a - start:b - start]
    track[a:b, 0] += sig * np.sqrt((1 - pan) / 2)
    track[a:b, 1] += sig * np.sqrt((1 + pan) / 2)

def paper(at, length=0.32, vol=0.10, pan=0.0):
    x = np.arange(round(length * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    low = np.convolve(noise, np.ones(10) / 10, 'same')
    high = noise - np.convolve(noise, np.ones(25) / 25, 'same')
    env = np.sin(np.pi * x / length) ** 1.6
    flutter = 0.65 + 0.35 * np.sin(2 * np.pi * 34 * x) ** 2
    add(at, vol * (low * 0.78 + high * 0.065) * env * flutter, pan)

def tone(at, freq, vol=0.048, length=0.60, pan=0.0):
    x = np.arange(round(length * sr)) / sr
    env = (1 - np.exp(-x * 180)) * np.exp(-x * 8)
    add(at, vol * env * (np.sin(2 * np.pi * freq * x) + 0.16 * np.sin(2 * np.pi * freq * 2.005 * x)), pan)

def contact(at, vol=0.16):
    x = np.arange(round(0.24 * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    env = (1 - np.exp(-x * 260)) * np.exp(-x * 26)
    add(at, vol * env * (np.sin(2 * np.pi * (115 * x - 45 * x * x)) + 0.10 * noise))

fade = np.minimum(1, time / 0.8) * np.minimum(1, (duration - time) / 1.4)
# Subtle warm drone bed
for freq, volume in [(73.416, 0.014), (146.832, 0.006), (220.0, 0.004)]:
    for ch in [0, 1]:
        track[:, ch] += volume * np.sin(2 * np.pi * (freq + (ch * 2 - 1) * 0.08) * time) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.09 * time + ch)) * fade

# Synced to scene transitions & visual beats
for at, pan in [(0.20, -0.15), (2.72, 0.15), (6.75, -0.2), (10.35, 0.2), (13.70, -0.15), (16.70, 0.0), (22.85, -0.2), (28.60, 0.15)]:
    paper(at, pan=pan)

for i, at in enumerate([0.75, 1.35, 4.25, 9.25, 14.0, 15.2, 18.6, 24.4, 29.9]):
    tone(at, [440, 523.25, 659.25, 587.33][i % 4], 0.042, pan=(-1 if i % 2 else 1) * 0.14)

# Crisp stamp / close thuds
contact(0.85, 0.13)   # Hat & glasses snap
contact(9.35, 0.15)   # Window close click
contact(15.55, 0.17)  # TETAP ADA stamp
contact(29.00, 0.11)  # Closing punch

track = np.tanh(track * 1.3) * 0.85
track *= fade[:, None]

with wave.open('assets/sfx-bed.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sr)
    w.writeframes((track * 32767).astype('<i2').tobytes())

print(json.dumps({'duration': duration, 'peak': float(np.max(np.abs(track))), 'output': 'assets/sfx-bed.wav'}))
