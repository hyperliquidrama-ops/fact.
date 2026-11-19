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

# Money reveal, price-tag turns and receipt printer.
paper(.36, .40, .10, -.14)
micro_click(.93, 1820, .035)
whoosh(2.24, .32, 170, 490, .075, .14)
micro_click(4.50)
micro_click(5.82, 2280)
sub_thud(7.56, .10)
whoosh(10.08, .38, 260, 560, .08, -.12)
paper(10.24, pan=-.10)
micro_click(10.42)
paper(12.67, .38, .075, .18)
contact(13.40, .11)
micro_click(13.41)
tone(16.10, 660, .03)
paper(17.72, .50, .10, -.08)
tone(19.60, 523, .04)
contact(21.44, .095)
track = np.tanh(track * 1.25) * 0.85
track *= fade[:, None]

with wave.open('assets/sfx-bed.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sr)
    w.writeframes((track * 32767).astype('<i2').tobytes())

print(json.dumps({'duration': duration, 'peak': float(np.max(np.abs(track))), 'output': 'assets/sfx-bed.wav'}))
