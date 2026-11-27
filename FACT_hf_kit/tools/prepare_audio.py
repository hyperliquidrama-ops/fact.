#!/usr/bin/env python3
"""FACT v7 HyperFrames Audio Pipeline: VO Pause Trimmer + Loudnorm + BGM + Tactile Micro-SFX.

Features:
  1. Detects dead pauses (> --pause-threshold, default 0.38s) in raw vo.wav and tightens
     each long pause down to --target-pause (default 0.24s) with 20ms crossfades.
  2. Normalizes VO to -16 LUFS / -1.5 dBTP (`assets/audio/vo_trimmed.wav`).
  3. Writes `assets/audio/audio_map.json` documenting original vs trimmed speech segments
     so scenes can lock cuts directly to real speech boundaries.
  4. Optionally normalizes BGM (`assets/audio/bgm.mp3`, ready for data-volume="0.13").
  5. Synthesizes deterministic, organic tactile micro-SFX (`assets/audio/sfx_layer.wav`)
     from `--sfx-spec` JSON (thud, whoosh, brush, click, paper_land, stamp).
"""
import argparse
import json
import math
import random
import re
import struct
import subprocess
import wave
from pathlib import Path


def ffprobe_duration(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    ).strip()
    return float(out)


def detect_silences(vo_path: Path, noise_db: float = -35.0, min_dur: float = 0.22):
    cmd = [
        "ffmpeg", "-i", str(vo_path),
        "-af", f"silencedetect=noise={noise_db}dB:d={min_dur}",
        "-f", "null", "-",
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    silences = []
    cur_start = None
    for line in proc.stderr.splitlines():
        m_start = re.search(r"silence_start:\s*([0-9.]+)", line)
        if m_start:
            cur_start = float(m_start.group(1))
        m_end = re.search(r"silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)", line)
        if m_end and cur_start is not None:
            silences.append({
                "start": cur_start,
                "end": float(m_end.group(1)),
                "duration": float(m_end.group(2)),
            })
            cur_start = None
    return silences


def build_trim_segments(total_dur: float, silences: list, threshold: float, keep_pause: float):
    """Build kept [start, end] segments tightening long pauses > threshold down to keep_pause."""
    cuts = []
    for s in silences:
        # Trim trailing silence at the very end cleanly (keep 0.14s breath)
        if s["end"] >= total_dur - 0.05 and s["duration"] > 0.20:
            cuts.append((s["start"] + 0.14, total_dur))
        # Trim leading silence if > 0.12s
        elif s["start"] <= 0.05 and s["duration"] > 0.12:
            cuts.append((0.0, s["end"] - 0.04))
        elif s["duration"] > threshold:
            half_keep = keep_pause / 2.0
            c0 = s["start"] + half_keep
            c1 = s["end"] - half_keep
            if c1 > c0 + 0.04:
                cuts.append((c0, c1))

    segments = []
    cursor = 0.0
    for c0, c1 in sorted(cuts):
        if c0 > cursor + 0.02:
            segments.append((round(cursor, 4), round(c0, 4)))
        cursor = max(cursor, c1)
    if total_dur > cursor + 0.02:
        segments.append((round(cursor, 4), round(total_dur, 4)))
    return segments or [(0.0, round(total_dur, 4))]


def trim_and_normalize_vo(vo_path: Path, out_wav: Path, segments: list, xfade: float = 0.02):
    if len(segments) == 1:
        s0, s1 = segments[0]
        fc = f"[0:a]atrim={s0}:{s1},asetpts=PTS-STARTPTS,loudnorm=I=-16:TP=-1.5:LRA=11[out]"
    else:
        parts = []
        for i, (s0, s1) in enumerate(segments):
            parts.append(f"[0:a]atrim={s0}:{s1},asetpts=PTS-STARTPTS[a{i}]")
        prev = "a0"
        for i in range(1, len(segments)):
            nxt = f"m{i}" if i < len(segments) - 1 else "merged"
            parts.append(f"[{prev}][a{i}]acrossfade=d={xfade}:c1=tri:c2=tri[{nxt}]")
            prev = nxt
        parts.append("[merged]loudnorm=I=-16:TP=-1.5:LRA=11[out]")
        fc = ";".join(parts)

    subprocess.run(
        [
            "ffmpeg", "-y", "-i", str(vo_path),
            "-filter_complex", fc,
            "-map", "[out]",
            "-ar", "48000", "-ac", "2",
            str(out_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def synthesize_sfx_layer(cues: list, total_dur: float, out_wav: Path, sr: int = 48000):
    n = int(sr * total_dur)
    buf = [0.0] * n
    rng = random.Random(2026)

    def add_thud(t0, amp=0.20, f0=118.0, f1=44.0, length=0.15):
        i0, cnt = int(t0 * sr), int(length * sr)
        ph = 0.0
        for k in range(cnt):
            idx = i0 + k
            if idx < 0 or idx >= n:
                continue
            u = k / cnt
            freq = f0 * ((f1 / f0) ** u)
            ph += 2.0 * math.pi * freq / sr
            env = math.sin(min(1.0, u * 18.0) * math.pi * 0.5) * ((1.0 - u) ** 2.6)
            buf[idx] += amp * env * math.sin(ph)

    def add_stamp(t0, amp=0.25):
        add_thud(t0, amp=amp, f0=142.0, f1=46.0, length=0.14)
        add_click(t0, amp=amp * 0.55, length=0.04)

    def add_whoosh(t0, amp=0.095, length=0.24):
        i0, cnt = int(t0 * sr), int(length * sr)
        lp = 0.0
        for k in range(cnt):
            idx = i0 + k
            if idx < 0 or idx >= n:
                continue
            u = k / cnt
            w = rng.uniform(-1.0, 1.0)
            alpha = 0.04 + 0.14 * math.sin(u * math.pi)
            lp += alpha * (w - lp)
            env = math.sin(u * math.pi) ** 1.6
            buf[idx] += amp * env * lp

    def add_paper_land(t0, amp=0.13, length=0.16):
        add_whoosh(t0, amp=amp * 0.7, length=length)
        add_thud(t0 + 0.04, amp=amp * 0.6, f0=95.0, f1=48.0, length=0.09)

    def add_brush(t0, amp=0.085, length=0.36):
        i0, cnt = int(t0 * sr), int(length * sr)
        lp1, lp2 = 0.0, 0.0
        for k in range(cnt):
            idx = i0 + k
            if idx < 0 or idx >= n:
                continue
            u = k / cnt
            w = rng.uniform(-1.0, 1.0)
            lp1 += 0.22 * (w - lp1)
            lp2 += 0.04 * (w - lp2)
            env = math.sin(u * math.pi) ** 1.2
            buf[idx] += amp * env * (lp1 - lp2)

    def add_click(t0, amp=0.18, length=0.045):
        i0, cnt = int(t0 * sr), int(length * sr)
        lp = 0.0
        for k in range(cnt):
            idx = i0 + k
            if idx < 0 or idx >= n:
                continue
            u = k / cnt
            w = rng.uniform(-1.0, 1.0)
            lp += 0.35 * (w - lp)
            env = (1.0 - u) ** 4.0
            buf[idx] += amp * env * (lp * 0.65 + 0.35 * math.sin(2.0 * math.pi * 260.0 * k / sr))

    dispatch = {
        "thud": lambda c: add_thud(c["time"], amp=c.get("amp", 0.20)),
        "stamp": lambda c: add_stamp(c["time"], amp=c.get("amp", 0.24)),
        "whoosh": lambda c: add_whoosh(c["time"], amp=c.get("amp", 0.095), length=c.get("length", 0.24)),
        "paper_land": lambda c: add_paper_land(c["time"], amp=c.get("amp", 0.13)),
        "brush": lambda c: add_brush(c["time"], amp=c.get("amp", 0.085), length=c.get("length", 0.36)),
        "click": lambda c: add_click(c["time"], amp=c.get("amp", 0.18)),
    }

    for cue in cues:
        fn = dispatch.get(cue.get("kind", "thud"))
        if fn:
            fn(cue)

    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for s in buf:
            v = max(-0.92, min(0.92, s))
            iv = int(v * 32767)
            frames += struct.pack("<hh", iv, iv)
        wf.writeframes(frames)


def main():
    ap = argparse.ArgumentParser(description="Prepare trimmed VO, normalized BGM, and tactile micro-SFX for FACT v7.")
    ap.add_argument("--vo", required=True, help="Path to raw vo.wav")
    ap.add_argument("--bgm", default=None, help="Optional path to bgm.mp3 / bgm.wav")
    ap.add_argument("--sfx-spec", default=None, help="Optional JSON file with list of SFX cues")
    ap.add_argument("--out", required=True, help="Output audio folder, e.g. <EP>/assets/audio")
    ap.add_argument("--pause-threshold", type=float, default=0.38, help="Trim silences longer than this (sec)")
    ap.add_argument("--target-pause", type=float, default=0.24, help="Keep this much pause when trimming (sec)")
    ap.add_argument("--tail-hold", type=float, default=1.8, help="Recommended hold seconds after VO ends")
    args = ap.parse_args()

    vo_path = Path(args.vo)
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    raw_dur = ffprobe_duration(vo_path)
    silences = detect_silences(vo_path)
    segments = build_trim_segments(raw_dur, silences, args.pause_threshold, args.target_pause)

    vo_out = out_dir / "vo_trimmed.wav"
    trim_and_normalize_vo(vo_path, vo_out, segments)
    trimmed_dur = ffprobe_duration(vo_out)
    rec_video_dur = round(trimmed_dur + args.tail_hold, 2)

    # Build time-mapping report for scene authoring
    mapped = []
    acc = 0.0
    for i, (s0, s1) in enumerate(segments):
        seg_len = s1 - s0
        start_new = max(0.0, acc - (0.02 if i > 0 else 0.0))
        end_new = start_new + seg_len
        mapped.append({
            "segment": i,
            "origStart": s0,
            "origEnd": s1,
            "newStart": round(start_new, 3),
            "newEnd": round(end_new, 3),
        })
        acc = end_new

    audio_map = {
        "rawDuration": round(raw_dur, 3),
        "trimmedDuration": round(trimmed_dur, 3),
        "recommendedVideoDuration": rec_video_dur,
        "savedSeconds": round(raw_dur - trimmed_dur, 3),
        "silencesDetected": silences,
        "segments": mapped,
    }
    (out_dir / "audio_map.json").write_text(json.dumps(audio_map, indent=2), encoding="utf-8")
    print(f"VO: {raw_dur:.2f}s -> {trimmed_dur:.2f}s (saved {raw_dur - trimmed_dur:.2f}s) | Recommended video duration: {rec_video_dur:.2f}s")

    if args.bgm and Path(args.bgm).exists():
        bgm_out = out_dir / "bgm.mp3"
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", str(args.bgm),
                "-t", str(math.ceil(rec_video_dur + 1.0)),
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                "-ar", "48000", "-ac", "2",
                str(bgm_out),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        print(f"BGM normalized -> {bgm_out}")

    if args.sfx_spec and Path(args.sfx_spec).exists():
        raw_sfx = json.loads(Path(args.sfx_spec).read_text(encoding="utf-8"))
        cues = raw_sfx if isinstance(raw_sfx, list) else raw_sfx.get("cues", [])
        sfx_dur = raw_sfx.get("duration", rec_video_dur) if isinstance(raw_sfx, dict) else rec_video_dur
        sfx_out = out_dir / "sfx_layer.wav"
        synthesize_sfx_layer(cues, float(sfx_dur), sfx_out)
        print(f"Micro-SFX ({len(cues)} cues) -> {sfx_out} ({sfx_dur:.2f}s)")


if __name__ == "__main__":
    main()
