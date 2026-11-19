"""Reproducible procedural SFX for FACT · AI / 003 (Anthropic IPO: ANT vs ANTX).
Designed to sit cleanly alongside real BGM (assets/bgm.mp3) and VO (assets/vo.wav):
- Camera sweep whooshes
- Sub-bass impact thuds on strobe & hard cuts
- Metallic vault lock clunk & rising energy hum
- Glassy crypto crystal chimes
- Laser slash zip on 'Hak suara' strike
- Crisp tactile micro-clicks synced to key word reveals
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
rng = np.random.default_rng(2026111903)


def add(at, signal, pan=0.0):
    start = round(at * sr)
    a = max(0, start)
    b = min(n, start + len(signal))
    if b <= a:
        return
    sig = signal[a - start:b - start]
    track[a:b, 0] += sig * np.sqrt((1 - pan) / 2)
    track[a:b, 1] += sig * np.sqrt((1 + pan) / 2)


def whoosh(at, length=0.46, f_start=170.0, f_end=600.0, vol=0.14, pan=0.0):
    x = np.arange(round(length * sr)) / sr
    u = x / length
    noise = rng.normal(0, 1, len(x))
    lp = np.convolve(noise, np.ones(18) / 18, 'same')
    bp = lp - np.convolve(noise, np.ones(64) / 64, 'same')
    freq = f_start + (f_end - f_start) * (u ** 1.35)
    phase = 2 * np.pi * np.cumsum(freq) / sr
    air = np.sin(phase) * 0.22
    env = (np.sin(np.pi * u) ** 1.35) * (0.65 + 0.35 * np.sin(np.pi * (u ** 0.7)))
    add(at, vol * env * (bp * 1.45 + air), pan)


def sub_thud(at, vol=0.28, f_start=112.0, f_end=36.0, length=0.34):
    x = np.arange(round(length * sr)) / sr
    freq = f_end + (f_start - f_end) * np.exp(-x * 24.0)
    phase = 2 * np.pi * np.cumsum(freq) / sr
    env = (1 - np.exp(-x * 320.0)) * np.exp(-x * 11.5)
    body = np.tanh((np.sin(phase) + 0.18 * np.sin(phase * 2.0)) * 1.35)
    add(at, vol * env * body)


def crystal_chime(at, freq=880.0, vol=0.065, length=0.65, pan=0.0):
    x = np.arange(round(length * sr)) / sr
    env = (1 - np.exp(-x * 220)) * np.exp(-x * 7.5)
    sig = (
        0.70 * np.sin(2 * np.pi * freq * x)
        + 0.22 * np.sin(2 * np.pi * freq * 2.003 * x)
        + 0.10 * np.sin(2 * np.pi * freq * 3.01 * x)
    )
    add(at, vol * env * sig, pan)


def vault_lock(at, vol=0.18):
    # Heavy mechanical latch + metallic resonance
    x = np.arange(round(0.28 * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    bp = np.convolve(noise, np.ones(8) / 8, 'same') - np.convolve(noise, np.ones(36) / 36, 'same')
    env = (1 - np.exp(-x * 450)) * np.exp(-x * 22)
    metal = np.sin(2 * np.pi * 185 * x) * 0.5 + np.sin(2 * np.pi * 430 * x) * 0.25
    add(at, vol * env * (metal + 0.55 * bp), 0.0)


def laser_slash(at, length=0.32, vol=0.17):
    x = np.arange(round(length * sr)) / sr
    u = x / length
    freq = 1650.0 * np.exp(-u * 2.6) + 220.0
    phase = 2 * np.pi * np.cumsum(freq) / sr
    noise = rng.normal(0, 1, len(x))
    hp = noise - np.convolve(noise, np.ones(12) / 12, 'same')
    env = (1 - np.exp(-x * 380)) * np.exp(-u * 4.2)
    add(at, vol * env * (0.65 * np.sin(phase) + 0.40 * hp), 0.15)


def micro_click(at, freq=2200.0, vol=0.068, pan=0.0):
    x = np.arange(round(0.022 * sr)) / sr
    noise = rng.normal(0, 1, len(x))
    hp = noise - np.convolve(noise, np.ones(6) / 6, 'same')
    env = (1 - np.exp(-x * 1600.0)) * np.exp(-x * 190.0)
    sig = env * (0.72 * np.sin(2 * np.pi * freq * x) + 0.35 * hp)
    add(at, vol * sig, pan)


# 1. Camera / Scene transition whooshes
for at, dur, f0, f1, vol, pan in [
    (0.05, 0.45, 170.0, 560.0, 0.13, -0.10),  # Hook zoom-in
    (3.75, 0.44, 520.0, 190.0, 0.14, 0.16),   # 1A -> 1B wallet sweep
    (7.15, 0.42, 580.0, 150.0, 0.15, 0.0),    # Strobe drop into Scene 2
    (10.30, 0.46, 190.0, 600.0, 0.13, -0.14), # Scene 3 Nasdaq plaque arc
    (16.00, 0.48, 210.0, 640.0, 0.14, 0.14),  # Scene 4 Crypto ANTX cut
    (20.90, 0.44, 480.0, 180.0, 0.13, -0.10), # Scene 5 Vault close-up
    (25.15, 0.80, 150.0, 680.0, 0.16, 0.0),   # Scene 5 dramatic 3D pull-back!
    (28.75, 0.46, 200.0, 580.0, 0.13, 0.12),  # Scene 6 Mirror curves
    (33.10, 0.42, 520.0, 160.0, 0.14, -0.12), # Scene 7 Twist drop
    (38.50, 0.52, 460.0, 170.0, 0.14, 0.10),  # Scene 8 Outro rings
]:
    whoosh(at, dur, f0, f1, vol, pan)

# 2. Sub-bass impact thuds on hero stamps & strobe/dip cuts
for at, vol in [
    (2.38, 0.24),   # "IPO"
    (5.70, 0.22),   # "APLIKASI KRIPTO"
    (7.12, 0.28),   # Strobe cut
    (8.42, 0.22),   # 1-frame dip into "Itu saham BENERAN"
    (9.02, 0.26),   # "BENERAN"
    (14.28, 0.26),  # "$83"
    (17.75, 0.26),  # "ANTX"
    (27.45, 0.25),  # "BLOCKCHAIN"
    (34.92, 0.28),  # "NGGAK PUNYA"
    (36.14, 0.24),  # 1-frame dip into Risk
    (36.82, 0.26),  # "RISIKO"
    (40.82, 0.26),  # "TOKEN?"
]:
    sub_thud(at, vol=vol)

# 3. Signature Foley accents
vault_lock(23.15, 0.20)   # "DIKUNCI"
vault_lock(23.75, 0.14)   # Latch settle
laser_slash(34.50, 0.34, 0.20)  # Laser slash through "Hak suara perusahaan"

# 4. Glassy crystal chimes on crypto / value moments
for i, (at, freq) in enumerate([
    (4.80, 659.25),   # Wallet coin pop
    (12.50, 523.25),  # ANT
    (17.75, 880.00),  # ANTX crystal
    (25.75, 783.99),  # DICETAK 1:1
    (29.60, 659.25),  # NGIKUTIN
    (31.88, 987.77),  # MODAL KECIL
    (39.55, 587.33),  # TIM SAHAM ASLI
]):
    crystal_chime(at, freq=freq, vol=0.055, pan=(-1 if i % 2 else 1) * 0.16)

# 5. Crisp micro-clicks synced to word-by-word kinetic reveals
for i, at in enumerate([
    0.18, 1.02, 2.02, 2.38, 2.74,
    4.02, 4.72, 5.40, 5.70,
    7.46, 7.68, 8.54, 8.72, 9.02, 9.42,
    10.52, 11.46, 12.50, 13.75, 14.28,
    16.25, 17.75, 19.15, 19.55,
    21.18, 22.42, 23.15, 25.75, 26.75, 27.45,
    29.05, 29.60, 30.10, 31.05, 31.88,
    33.35, 33.85, 34.92, 36.22, 36.82, 37.25,
    38.80, 39.55, 40.48, 40.82
]):
    micro_click(at, freq=1950.0 + (i % 5) * 240.0, vol=0.058, pan=((i % 3) - 1) * 0.16)

fade = np.minimum(1, time / 0.15) * np.minimum(1, (duration - time) / 0.8)
track = np.tanh(track * 1.2) * 0.88
track *= fade[:, None]

with wave.open('assets/sfx-bed.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(sr)
    w.writeframes((track * 32767).astype('<i2').tobytes())

print(json.dumps({'duration': duration, 'peak': float(np.max(np.abs(track))), 'output': 'assets/sfx-bed.wav'}))
