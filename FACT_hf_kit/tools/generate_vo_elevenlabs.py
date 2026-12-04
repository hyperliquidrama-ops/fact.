#!/usr/bin/env python3
"""Generate FACT Voice Over (assets/vo.wav) & word timestamps via ElevenLabs API.

Features:
  - Loads ELEVENLABS_API_KEY and optional ELEVENLABS_VOICE_ID from env or repo-root `.env`
  - Lists available voices (`--list-voices`, grouped with custom/cloned voices first)
  - Extracts OPSI A `[TEXT]` cleanly from `<EP>/vo_copypaste.txt`
  - Generates audio with timestamps via `convert_with_timestamps` and writes WAV
    directly from PCM (`pcm_44100` -> `pcm_24000` -> `mp3_44100_128` fallback)
  - Supports Eleven v4 (`eleven_v4`), `language_code="id"`, and `apply_text_normalization="on"`
  - Zero external SDK dependency (uses Python stdlib `urllib.request`)
  - Converts character-level alignment to FACT `words_raw.json` & `words_trimmed.json`
  - Remaps `words_raw.json` -> `words_trimmed.json` after `prepare_audio.py` (`--remap-words`)
  - Validates existing `words_trimmed.json` (`--check-words`) or previews settings (`--dry-run`)

Usage:
  python FACT_hf_kit/tools/generate_vo_elevenlabs.py --list-voices
  python FACT_hf_kit/tools/generate_vo_elevenlabs.py --ep FACT_FINANCE_030 --dry-run
  python FACT_hf_kit/tools/generate_vo_elevenlabs.py --ep FACT_FINANCE_030 --voice-id <VOICE_ID>
  python FACT_hf_kit/tools/generate_vo_elevenlabs.py --ep FACT_FINANCE_030 --remap-words
  python FACT_hf_kit/tools/generate_vo_elevenlabs.py --ep FACT_FINANCE_030 --check-words
"""
import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
import wave
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple


REPO_ROOT = Path(__file__).resolve().parents[2]


def load_env_var(name: str) -> str:
    """Load env variable from process env, falling back to repo-root `.env`."""
    env_val = os.environ.get(name, "").strip()
    if env_val and not env_val.startswith("your_"):
        return env_val

    env_path = REPO_ROOT / ".env"
    if env_path.exists():
        for line in env_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, v = s.split("=", 1)
            if k.strip() == name:
                val = v.strip().strip('"').strip("'")
                if val and not val.startswith("your_"):
                    return val
    return ""


def extract_vo_text(copypaste_txt: str) -> str:
    """Extract the standalone OPSI A `[TEXT]` paragraph from vo_copypaste.txt."""
    m = re.search(
        r"OPSI A[\s\S]*?\[TEXT\]\s*\n+([\s\S]*?)(?=\n\s*(?:={3,}|-{3,}|OPSI B)|\Z)",
        copypaste_txt,
    )
    if m:
        return m.group(1).strip()
    m2 = re.search(r"\[TEXT\]\s*\n+([^\n]+(?:\n[^\n\[=-][^\n]*)*)", copypaste_txt)
    return m2.group(1).strip() if m2 else ""


def _get_field(obj: Any, key: str, default: Any = None) -> Any:
    if isinstance(obj, dict):
        return obj.get(key, default)
    return getattr(obj, key, default)


def alignment_to_words(alignment: Any) -> List[Dict[str, Any]]:
    """Convert ElevenLabs character-level alignment into FACT word-timestamp dicts."""
    if not alignment:
        return []
    chars = _get_field(alignment, "characters") or []
    starts = _get_field(alignment, "character_start_times_seconds") or []
    ends = _get_field(alignment, "character_end_times_seconds") or []

    n = min(len(chars), len(starts), len(ends))
    words: List[Dict[str, Any]] = []
    cur_chars: List[str] = []
    cur_start: Optional[float] = None
    cur_end: Optional[float] = None

    for i in range(n):
        ch = str(chars[i])
        s = float(starts[i])
        e = float(ends[i])

        if ch.isspace():
            if cur_chars and cur_start is not None and cur_end is not None:
                words.append({
                    "word": " " + "".join(cur_chars),
                    "start": round(cur_start, 3),
                    "end": round(max(cur_end, cur_start), 3),
                })
                cur_chars = []
                cur_start = None
                cur_end = None
        else:
            if cur_start is None:
                cur_start = s
            cur_chars.append(ch)
            cur_end = e

    if cur_chars and cur_start is not None and cur_end is not None:
        words.append({
            "word": " " + "".join(cur_chars),
            "start": round(cur_start, 3),
            "end": round(max(cur_end, cur_start), 3),
        })

    return words


def check_words_json(words_path: Path, expected_text: str = "") -> Tuple[bool, List[str]]:
    """Validate words_trimmed.json schema, timing, WPM, and sync against VO text."""
    issues: List[str] = []
    if not words_path.exists():
        print(f"WORDS CHECK: MISSING {words_path}")
        return False, [f"Missing {words_path}"]

    try:
        data = json.loads(words_path.read_text(encoding="utf-8"))
    except Exception as exc:
        msg = f"Invalid JSON in {words_path}: {exc}"
        print(f"WORDS CHECK: FAIL — {msg}")
        return False, [msg]

    if not isinstance(data, list) or not data:
        msg = f"{words_path.name} must be a non-empty JSON list"
        print(f"WORDS CHECK: FAIL — {msg}")
        return False, [msg]

    prev_start = -1.0
    for idx, item in enumerate(data):
        if not isinstance(item, dict):
            issues.append(f"Item #{idx} is not an object")
            break
        w = item.get("word")
        s = item.get("start")
        e = item.get("end")
        if not isinstance(w, str) or not w.strip():
            issues.append(f"Item #{idx} missing valid 'word' string")
            break
        if not isinstance(s, (int, float)) or not isinstance(e, (int, float)):
            issues.append(f"Item #{idx} ({w!r}) missing numeric start/end")
            break
        if float(s) < prev_start - 0.05 or float(e) < float(s):
            issues.append(f"Item #{idx} ({w!r}) has out-of-order timing ({s} -> {e})")
            break
        prev_start = float(s)

    if issues:
        for iss in issues:
            print(f"WORDS CHECK: FAIL — {iss}")
        return False, issues

    wc = len(data)
    t0 = float(data[0]["start"])
    t1 = float(data[-1]["end"])
    dur = max(0.01, t1 - t0)
    wpm = (wc / dur) * 60.0

    if t1 <= 28.0:
        fmt_note = "Short (<=28s)" if 20.0 <= t1 <= 28.0 else f"Short (<20s: {t1:.2f}s)"
    elif t1 <= 48.0:
        fmt_note = "Serial (35-45s sweet spot)" if 35.0 <= t1 <= 45.0 else f"Serial (<=48s cap: {t1:.2f}s)"
    else:
        fmt_note = f"OVER 48s CAP ({t1:.2f}s)"
        issues.append(f"Duration {t1:.2f}s exceeds 48.0s serial hard cap")

    if expected_text.strip():
        exp_wc = len([w for w in re.split(r"\s+", expected_text.strip()) if w])
        if exp_wc > 0 and abs(wc - exp_wc) > max(4, int(exp_wc * 0.18)):
            issues.append(
                f"Word count mismatch: {words_path.name} has {wc} tokens vs {exp_wc} words in vo_copypaste.txt"
            )

    print(
        f"WORDS CHECK [{words_path.name}]: {wc} words | start={t0:.2f}s end={t1:.2f}s | "
        f"~{wpm:.0f} WPM | {fmt_note}"
    )
    if issues:
        for iss in issues:
            print(f"  WARN: {iss}")
        return False, issues
    return True, []


def _api_request_json(
    url: str,
    api_key: str,
    payload: Optional[Dict[str, Any]] = None,
    timeout: int = 120,
) -> Dict[str, Any]:
    headers = {
        "xi-api-key": api_key,
        "Accept": "application/json",
    }
    data_bytes = None
    method = "GET"
    if payload is not None:
        headers["Content-Type"] = "application/json"
        data_bytes = json.dumps(payload).encode("utf-8")
        method = "POST"
    req = urllib.request.Request(url, data=data_bytes, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code}: {err_body}") from exc


def list_voices(api_key: str, filter_substr: str = "", default_voice_id: str = "") -> int:
    """List ElevenLabs voices with custom/cloned voices prioritized at top."""
    resp = _api_request_json("https://api.elevenlabs.io/v1/voices", api_key=api_key, timeout=30)
    voices = _get_field(resp, "voices") or []

    custom = []
    premade = []
    needle = filter_substr.strip().lower()

    for v in voices:
        cat = str(_get_field(v, "category", "") or "unknown")
        name = str(_get_field(v, "name", "") or "")
        vid = str(_get_field(v, "voice_id", "") or "")
        labels = _get_field(v, "labels") or {}
        if not isinstance(labels, dict):
            labels = {}
        haystack = " ".join([cat, name, vid] + [f"{k}={val}" for k, val in labels.items()]).lower()
        if needle and needle not in haystack:
            continue
        row = (cat, vid, name, labels)
        if cat.lower() != "premade":
            custom.append(row)
        else:
            premade.append(row)

    def _fmt_labels(lbls: dict) -> str:
        keys = ("language", "accent", "gender", "age", "descriptive", "use_case")
        parts = [f"{k}={lbls[k]}" for k in keys if lbls.get(k)]
        return ", ".join(parts) if parts else "-"

    print(f"=== ElevenLabs Voices (custom={len(custom)}, premade={len(premade)}) ===")
    if custom:
        print("\n[CUSTOM / CLONED / PROFESSIONAL VOICES]")
        for cat, vid, name, lbls in custom:
            mark = " *DEFAULT*" if default_voice_id and vid == default_voice_id else ""
            print(f"  [{cat}] {vid} | {name}{mark} | {_fmt_labels(lbls)}")
    else:
        print("\n[CUSTOM / CLONED / PROFESSIONAL VOICES]\n  (none found)")

    if premade:
        print("\n[PREMADE VOICES]")
        for cat, vid, name, lbls in premade:
            mark = " *DEFAULT*" if default_voice_id and vid == default_voice_id else ""
            print(f"  [{cat}] {vid} | {name}{mark} | {_fmt_labels(lbls)}")
    return 0


def write_pcm_to_wav(pcm_bytes: bytes, out_wav: Path, sample_rate: int) -> None:
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_bytes)


def is_format_error(exc: Exception) -> bool:
    msg = str(exc).lower()
    return any(tok in msg for tok in ("output_format", "pcm_", "subscription", "tier", "invalid_format", "403"))


def _build_tts_payload(
    text: str,
    model_id: str,
    stability: float,
    similarity_boost: float,
    style: float,
    speed: float,
    language_code: str,
    apply_text_normalization: str,
) -> Dict[str, Any]:
    voice_settings: Dict[str, Any] = {
        "stability": stability,
        "similarity_boost": similarity_boost,
        "use_speaker_boost": True,
    }
    if model_id == "eleven_multilingual_v2" and style > 0:
        voice_settings["style"] = style
    if abs(speed - 1.0) > 1e-4:
        voice_settings["speed"] = speed

    payload: Dict[str, Any] = {
        "text": text,
        "model_id": model_id,
        "voice_settings": voice_settings,
    }
    legacy_no_lang = {"eleven_multilingual_v2", "eleven_turbo_v2", "eleven_flash_v2"}
    if language_code and model_id not in legacy_no_lang:
        payload["language_code"] = language_code
    if apply_text_normalization:
        payload["apply_text_normalization"] = apply_text_normalization
    return payload


def _post_tts_with_retries(api_key: str, voice_id: str, fmt: str, base_payload: Dict[str, Any]) -> Dict[str, Any]:
    url = (
        f"https://api.elevenlabs.io/v1/text-to-speech/{urllib.parse.quote(voice_id, safe='')}"
        f"/with-timestamps?output_format={urllib.parse.quote(fmt, safe='')}"
    )
    payload = json.loads(json.dumps(base_payload))
    for _ in range(4):
        try:
            return _api_request_json(url, api_key=api_key, payload=payload, timeout=120)
        except Exception as exc:
            msg = str(exc).lower()
            is_validation = ("http 400" in msg) or ("http 422" in msg)
            if not is_validation:
                raise
            stripped = []
            if "apply_text_normalization" in payload and "apply_text_normalization" in msg:
                payload.pop("apply_text_normalization", None)
                stripped.append("apply_text_normalization")
            if "language_code" in payload and "language_code" in msg:
                payload.pop("language_code", None)
                stripped.append("language_code")
            vs = payload.get("voice_settings") or {}
            if "speed" in vs and "speed" in msg:
                vs.pop("speed", None)
                stripped.append("voice_settings.speed")
            if "style" in vs and "style" in msg:
                vs.pop("style", None)
                stripped.append("voice_settings.style")
            if not stripped:
                raise
            print(f"! Retrying without unsupported field(s): {', '.join(stripped)}", file=sys.stderr)
    return _api_request_json(url, api_key=api_key, payload=payload, timeout=120)


def synthesize_with_fallback(
    api_key: str,
    voice_id: str,
    text: str,
    model_id: str,
    stability: float,
    similarity_boost: float,
    style: float,
    speed: float,
    language_code: str,
    apply_text_normalization: str,
    out_path: Path,
) -> Tuple[Path, Any, str]:
    """Call ElevenLabs TTS with timestamps and write WAV (or MP3 if ffmpeg unavailable)."""
    candidates = [
        ("pcm_44100", 44100),
        ("pcm_24000", 24000),
        ("mp3_44100_128", 44100),
    ]
    base_payload = _build_tts_payload(
        text=text,
        model_id=model_id,
        stability=stability,
        similarity_boost=similarity_boost,
        style=style,
        speed=speed,
        language_code=language_code,
        apply_text_normalization=apply_text_normalization,
    )
    last_exc: Optional[Exception] = None

    for fmt, sr in candidates:
        try:
            resp = _post_tts_with_retries(api_key=api_key, voice_id=voice_id, fmt=fmt, base_payload=base_payload)
        except Exception as exc:
            last_exc = exc
            if is_format_error(exc):
                print(f"! Format {fmt} unavailable ({exc}); trying fallback...", file=sys.stderr)
                continue
            raise

        audio_b64 = _get_field(resp, "audio_base64") or _get_field(resp, "audio_base_64")
        if not audio_b64:
            raise RuntimeError(f"ElevenLabs response missing audio_base64 (keys={list(resp.keys()) if isinstance(resp, dict) else type(resp)})")
        audio_bytes = base64.b64decode(audio_b64)
        alignment = _get_field(resp, "alignment") or _get_field(resp, "normalized_alignment")

        if fmt.startswith("pcm_"):
            write_pcm_to_wav(audio_bytes, out_path, sr)
            return out_path, alignment, fmt

        # MP3 fallback
        ffmpeg_bin = shutil.which("ffmpeg")
        if ffmpeg_bin:
            out_path.parent.mkdir(parents=True, exist_ok=True)
            with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tmp:
                tmp.write(audio_bytes)
                tmp_mp3 = Path(tmp.name)
            try:
                subprocess.run(
                    [
                        ffmpeg_bin, "-y", "-i", str(tmp_mp3),
                        "-ar", "48000", "-ac", "1",
                        str(out_path),
                    ],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            finally:
                tmp_mp3.unlink(missing_ok=True)
            return out_path, alignment, f"{fmt}->wav"

        mp3_out = out_path.with_suffix(".mp3")
        mp3_out.parent.mkdir(parents=True, exist_ok=True)
        mp3_out.write_bytes(audio_bytes)
        print(
            f"WARN: Saved MP3 to {mp3_out} because PCM format was rejected and `ffmpeg` is not installed. "
            f"Install `ffmpeg` or enable PCM output in ElevenLabs to produce {out_path.name}.",
            file=sys.stderr,
        )
        return mp3_out, alignment, fmt

    raise RuntimeError(f"All ElevenLabs audio formats failed: {last_exc}")


def _map_time_through_segments(t: float, segments: List[Dict[str, Any]], max_dur: float, is_end: bool = False) -> float:
    if not segments:
        return round(min(max(t, 0.0), max_dur), 3)
    for i, seg in enumerate(segments):
        o0 = float(seg["origStart"])
        o1 = float(seg["origEnd"])
        n0 = float(seg["newStart"])
        n1 = float(seg["newEnd"])
        if t < o0:
            if i == 0:
                return round(min(max(n0, 0.0), max_dur), 3)
            prev_n1 = float(segments[i - 1]["newEnd"])
            mapped = prev_n1 if is_end else n0
            return round(min(max(mapped, 0.0), max_dur), 3)
        if t <= o1:
            span_o = max(o1 - o0, 1e-6)
            span_n = max(n1 - n0, 0.0)
            ratio = (t - o0) / span_o
            mapped = n0 + ratio * span_n
            return round(min(max(mapped, 0.0), max_dur), 3)
    return round(min(max(float(segments[-1]["newEnd"]), 0.0), max_dur), 3)


def remap_words_with_audio_map(raw_words_path: Path, audio_map_path: Path, out_trimmed_path: Path) -> List[Dict[str, Any]]:
    """Remap raw word timestamps through prepare_audio.py segments -> words_trimmed.json."""
    if not raw_words_path.exists():
        raise FileNotFoundError(f"Missing {raw_words_path}")
    if not audio_map_path.exists():
        raise FileNotFoundError(f"Missing {audio_map_path} (run prepare_audio.py first)")

    raw_words = json.loads(raw_words_path.read_text(encoding="utf-8"))
    audio_map = json.loads(audio_map_path.read_text(encoding="utf-8"))
    segments = audio_map.get("segments") or []
    trimmed_dur = float(audio_map.get("trimmedDuration") or (segments[-1]["newEnd"] if segments else 0.0))

    remapped: List[Dict[str, Any]] = []
    prev_start = 0.0
    for item in raw_words:
        s0 = float(item["start"])
        e0 = float(item["end"])
        ns = _map_time_through_segments(s0, segments, trimmed_dur, is_end=False)
        ne = _map_time_through_segments(e0, segments, trimmed_dur, is_end=True)
        ns = max(ns, prev_start)
        ne = max(ne, ns)
        ns = min(ns, trimmed_dur)
        ne = min(ne, trimmed_dur)
        remapped.append({
            "word": item["word"],
            "start": round(ns, 3),
            "end": round(ne, 3),
        })
        prev_start = ns

    out_trimmed_path.write_text(json.dumps(remapped, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Remapped {len(remapped)} words -> {out_trimmed_path} (trimmedDuration={trimmed_dur:.3f}s)")
    return remapped


def resolve_vo_input(args: argparse.Namespace) -> Tuple[str, Optional[Path]]:
    if args.text:
        return args.text.strip(), None
    if args.text_file:
        tf = Path(args.text_file).resolve()
        if not tf.exists():
            raise FileNotFoundError(f"Missing text file: {tf}")
        raw = tf.read_text(encoding="utf-8")
        extracted = extract_vo_text(raw) if "[TEXT]" in raw else raw.strip()
        return extracted, None
    if args.ep:
        ep = Path(args.ep).resolve()
        cp = ep / "vo_copypaste.txt"
        if not cp.exists():
            raise FileNotFoundError(f"Missing {cp}")
        extracted = extract_vo_text(cp.read_text(encoding="utf-8"))
        if not extracted:
            raise ValueError(f"Could not extract OPSI A [TEXT] from {cp}")
        return extracted, ep
    raise ValueError("Provide --ep <EP>, --text-file <PATH>, or --text <STRING>")


def main() -> int:
    ap = argparse.ArgumentParser(
        description="ElevenLabs Voice Over generator & word-timestamp sync tool for FACT."
    )
    ap.add_argument("--ep", help="Episode directory containing vo_copypaste.txt")
    ap.add_argument("--text-file", help="Optional text file or vo_copypaste.txt path")
    ap.add_argument("--text", help="Optional direct VO text string")
    ap.add_argument("--list-voices", action="store_true", help="List available ElevenLabs voices and exit")
    ap.add_argument("--filter", default="", help="Substring filter for --list-voices")
    ap.add_argument("--check-words", action="store_true", help="Validate <EP>/words_trimmed.json without calling API")
    ap.add_argument("--remap-words", action="store_true", help="Remap <EP>/words_raw.json -> words_trimmed.json using audio_map.json")
    ap.add_argument("--dry-run", action="store_true", help="Preview extracted VO text & settings without calling TTS API")
    ap.add_argument("--voice-id", default=None, help="ElevenLabs Voice ID (defaults to ELEVENLABS_VOICE_ID)")
    ap.add_argument("--model", default="eleven_v4", help="ElevenLabs model_id (default: eleven_v4)")
    ap.add_argument("--language-code", default="id", help="ISO 639-1 language code (default: id; pass '' to omit)")
    ap.add_argument(
        "--apply-text-normalization",
        default="on",
        choices=["auto", "on", "off"],
        help="Text normalization mode for numbers/currency (default: on)",
    )
    ap.add_argument("--stability", type=float, default=0.50, help="Voice stability 0..1 (default: 0.50)")
    ap.add_argument("--similarity-boost", type=float, default=0.75, help="Similarity boost 0..1 (default: 0.75)")
    ap.add_argument("--style", type=float, default=0.0, help="Style exaggeration 0..1 for multilingual_v2 (default: 0.0)")
    ap.add_argument("--speed", type=float, default=1.0, help="Speech speed multiplier (default: 1.0)")
    ap.add_argument("--out", default=None, help="Output WAV path (default: <EP>/assets/vo.wav)")
    ap.add_argument("--write-words", action="store_true", default=True, help="Write words_raw.json / words_trimmed.json (default: on)")
    ap.add_argument("--no-write-words", dest="write_words", action="store_false", help="Skip writing words JSON files")
    ap.add_argument("--overwrite-words", action="store_true", help="Overwrite existing words_trimmed.json")
    args = ap.parse_args()

    default_voice_id = load_env_var("ELEVENLABS_VOICE_ID")

    if args.remap_words:
        if not args.ep:
            print("FAIL: --remap-words requires --ep <EP>", file=sys.stderr)
            return 1
        ep = Path(args.ep).resolve()
        remap_words_with_audio_map(
            raw_words_path=ep / "words_raw.json",
            audio_map_path=ep / "assets" / "audio" / "audio_map.json",
            out_trimmed_path=ep / "words_trimmed.json",
        )
        expected = ""
        cp = ep / "vo_copypaste.txt"
        if cp.exists():
            expected = extract_vo_text(cp.read_text(encoding="utf-8"))
        ok, _ = check_words_json(ep / "words_trimmed.json", expected_text=expected)
        return 0 if ok else 1

    if args.check_words:
        if not args.ep:
            print("FAIL: --check-words requires --ep <EP>", file=sys.stderr)
            return 1
        ep = Path(args.ep).resolve()
        expected = ""
        cp = ep / "vo_copypaste.txt"
        if cp.exists():
            expected = extract_vo_text(cp.read_text(encoding="utf-8"))
        ok, _ = check_words_json(ep / "words_trimmed.json", expected_text=expected)
        return 0 if ok else 1

    if args.list_voices:
        api_key = load_env_var("ELEVENLABS_API_KEY")
        if not api_key:
            print("FAIL: ELEVENLABS_API_KEY not found in environment or .env", file=sys.stderr)
            return 1
        return list_voices(api_key=api_key, filter_substr=args.filter, default_voice_id=default_voice_id)

    try:
        vo_text, ep = resolve_vo_input(args)
    except Exception as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        return 1

    voice_id = (args.voice_id or default_voice_id).strip()
    out_path = Path(args.out).resolve() if args.out else ((ep / "assets" / "vo.wav") if ep else Path("vo.wav").resolve())
    words = [w for w in re.split(r"\s+", vo_text.strip()) if w]
    wc = len(words)
    est_min = wc / (175.0 / 60.0)
    est_max = wc / (160.0 / 60.0)

    if args.dry_run:
        print(f"=== ElevenLabs VO Dry-Run ===")
        print(f"Episode: {ep.name if ep else '(ad-hoc)'} | Out: {out_path}")
        print(f"Voice ID: {voice_id or '(UNSET — pass --voice-id or set ELEVENLABS_VOICE_ID)'}")
        print(
            f"Model: {args.model} | lang={args.language_code or 'auto'} | norm={args.apply_text_normalization} | "
            f"stability={args.stability:.2f} | similarity_boost={args.similarity_boost:.2f} | "
            f"style={args.style:.2f} | speed={args.speed:.2f}"
        )
        print(f"Words: {wc} | Estimated duration @ 160-175 WPM: {est_min:.1f}s - {est_max:.1f}s")
        print(f"Text preview: {vo_text[:180]}{'...' if len(vo_text) > 180 else ''}")
        if ep:
            wt = ep / "words_trimmed.json"
            if wt.exists():
                check_words_json(wt, expected_text=vo_text)
            else:
                print(f"WORDS CHECK: {wt.name} not generated yet (will be created on live run).")
        return 0

    api_key = load_env_var("ELEVENLABS_API_KEY")
    if not api_key:
        print("FAIL: ELEVENLABS_API_KEY not found in environment or .env", file=sys.stderr)
        return 1
    if not voice_id:
        print(
            "FAIL: No Voice ID provided. Pass --voice-id <ID> or set ELEVENLABS_VOICE_ID "
            "(run --list-voices to inspect available voices).",
            file=sys.stderr,
        )
        return 1

    saved_path, alignment, fmt_used = synthesize_with_fallback(
        api_key=api_key,
        voice_id=voice_id,
        text=vo_text,
        model_id=args.model,
        stability=args.stability,
        similarity_boost=args.similarity_boost,
        style=args.style,
        speed=args.speed,
        language_code=args.language_code,
        apply_text_normalization=args.apply_text_normalization,
        out_path=out_path,
    )
    size_kb = saved_path.stat().st_size / 1024.0
    print(f"Generated VO [{fmt_used}] -> {saved_path} ({size_kb:.1f} KB, {wc} words)")

    if args.write_words:
        word_entries = alignment_to_words(alignment)
        base_dir = ep if ep else saved_path.parent
        raw_json = base_dir / "words_raw.json"
        trimmed_json = base_dir / "words_trimmed.json"

        if word_entries:
            raw_json.write_text(json.dumps(word_entries, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
            print(f"Saved word timestamps -> {raw_json} ({len(word_entries)} tokens)")
            if not trimmed_json.exists() or args.overwrite_words:
                trimmed_json.write_text(
                    json.dumps(word_entries, indent=1, ensure_ascii=False) + "\n",
                    encoding="utf-8",
                )
                print(f"Initialized {trimmed_json.name} -> {trimmed_json}")
            else:
                print(
                    f"Kept existing {trimmed_json.name} (pass --overwrite-words to replace with raw timestamps)."
                )
            check_words_json(trimmed_json, expected_text=vo_text)
            print(
                "Note: If `prepare_audio.py` trims dead pauses later, re-sync/verify `words_trimmed.json` "
                "against `assets/audio/audio_map.json` before `build.py`."
            )
        else:
            print("WARN: ElevenLabs did not return alignment timestamps; words JSON not written.", file=sys.stderr)

    return 0


if __name__ == "__main__":
    sys.exit(main())
