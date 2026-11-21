#!/usr/bin/env python3
"""Universal EffectCraft QA & Render Runner for FACT Stop-Motion Episodes.

Works identically on pure-CPU Muse VM and GPU laptops.

Usage:
  # 1. Build .ecproj + render 12-frame QA sheet + visual hero cover thumbnail (~5s on CPU):
  python3 FACT_ec_kit/tools/render_episode.py --script episode.jsx --project episode.ecproj --out-dir output --qa --duration 30.0 --cover-time 1.45

  # 2. Full 1080x1920 @ 30fps render + social-ready CRF 20 encode:
  python3 FACT_ec_kit/tools/render_episode.py --script episode.jsx --project episode.ecproj --out-dir output --render --slug FACT_TECH_009 [--gpu]
"""
import argparse
import shutil
import subprocess
from pathlib import Path
from PIL import Image


def find_cli() -> str:
    for cand in [shutil.which('effectcraft-cli'), str(Path.home() / '.local/bin/effectcraft-cli')]:
        if cand and Path(cand).exists():
            return cand
    raise SystemExit('effectcraft-cli not found. Run FACT_ec_kit/install_effectcraft_linux.sh first.')


EC_LIB = Path(__file__).resolve().parents[1] / 'ec_lib.jsx'


def build_project(cli: str, script: Path, project: Path):
    project.parent.mkdir(parents=True, exist_ok=True)
    ep_dir = str(script.resolve().parent).replace('\\', '/')
    header = f'var EP_DIR = "{ep_dir}";\n'
    src = script.read_text(encoding='utf-8')
    if 'var EC =' not in src and EC_LIB.exists():
        # Bundle ec_lib.jsx + portable EP_DIR automatically (avoids $.evalFile sandbox & hardcoded paths)
        bundled = project.parent / '.episode_bundled.jsx'
        bundled.write_text(header + EC_LIB.read_text(encoding='utf-8') + '\n\n' + src, encoding='utf-8')
        try:
            subprocess.run([cli, '--empty', 'script', str(bundled), '--save-as', str(project)], check=True)
        finally:
            bundled.unlink(missing_ok=True)
    else:
        subprocess.run([cli, '--empty', 'script', str(script), '--save-as', str(project)], check=True)


def run_qa(cli: str, project: Path, out_dir: Path, duration: float, cover_time: float, use_gpu: bool):
    qa_dir = out_dir / 'qa'
    qa_dir.mkdir(parents=True, exist_ok=True)
    gpu_flag = ['--gpu'] if use_gpu else []

    # 12 evenly distributed inspection frames including t=0.05s (Frame 0 hook check!)
    times = [0.05] + [round(0.08 * duration + i * (0.86 * duration / 10.0), 2) for i in range(11)]
    paths = []
    for i, t in enumerate(times):
        fp = qa_dir / f'f{i:02d}_{t:.2f}s.png'
        subprocess.run([
            cli, '--project', str(project), *gpu_flag,
            'render-frame', '--comp', 'Main', '--time', str(t), '--scale', '0.35', '--out', str(fp)
        ], check=True)
        paths.append(fp)

    imgs = [Image.open(p) for p in paths]
    tw, th = imgs[0].size
    sheet = Image.new('RGB', (tw * 4, th * 3), (12, 12, 16))
    for i, im in enumerate(imgs):
        sheet.paste(im, ((i % 4) * tw, (i // 4) * th))
    qa_sheet = out_dir / 'qa_sheet.jpg'
    sheet.save(qa_sheet, quality=92)
    print(f'Saved 12-frame QA sheet: {qa_sheet}')

    # Visual hero cover thumbnail (1080x1920) + grid-size preview (270x480)
    thumb = out_dir / 'thumbnail.png'
    subprocess.run([
        cli, '--project', str(project), *gpu_flag,
        'render-frame', '--comp', 'Main', '--time', str(cover_time), '--out', str(thumb)
    ], check=True)
    prev = Image.open(thumb).resize((270, 480), Image.LANCZOS)
    prev.save(out_dir / 'thumbnail-preview.png')
    print(f'Saved visual cover: {thumb} & {out_dir / "thumbnail-preview.png"}')


def run_render(cli: str, project: Path, out_dir: Path, slug: str, use_gpu: bool):
    out_dir.mkdir(parents=True, exist_ok=True)
    gpu_flag = ['--gpu'] if use_gpu else []
    master = out_dir / f'{slug}_master.mp4'
    social = out_dir / f'{slug}_social.mp4'

    subprocess.run([
        cli, '--project', str(project), *gpu_flag,
        'render', '--comp', 'Main', '--format', 'h264', '--bitrate', '9000',
        '--audio', 'on', '--progress', '--out', str(master)
    ], check=True)

    subprocess.run([
        'ffmpeg', '-y', '-i', str(master),
        '-c:v', 'libx264', '-crf', '20', '-maxrate', '6M', '-bufsize', '12M',
        '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart',
        str(social)
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    info = subprocess.check_output([
        'ffprobe', '-v', 'error',
        '-show_entries', 'format=duration,size',
        '-show_entries', 'stream=codec_name,width,height,r_frame_rate',
        '-of', 'default=noprint_wrappers=1', str(social)
    ], text=True)
    print(f'Render verified: {social}\n{info}')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--script', required=True, help='Path to episode .jsx script')
    ap.add_argument('--project', required=True, help='Path to output .ecproj')
    ap.add_argument('--out-dir', required=True, help='Episode output/ directory')
    ap.add_argument('--qa', action='store_true', help='Build .ecproj + render 12-frame QA sheet + cover thumbnail')
    ap.add_argument('--render', action='store_true', help='Build .ecproj + render full MP4 + social encode')
    ap.add_argument('--duration', type=float, default=30.0, help='Comp duration in seconds (for --qa sampling)')
    ap.add_argument('--cover-time', type=float, default=1.45, help='Hero timestamp for visual thumbnail.png')
    ap.add_argument('--slug', default='FACT_episode', help='Output MP4 filename prefix')
    ap.add_argument('--gpu', action='store_true', help='Enable GPU backend (omit on CPU-only Muse VM)')
    args = ap.parse_args()

    cli = find_cli()
    build_project(cli, Path(args.script), Path(args.project))
    if args.qa:
        run_qa(cli, Path(args.project), Path(args.out_dir), args.duration, args.cover_time, args.gpu)
    if args.render:
        run_render(cli, Path(args.project), Path(args.out_dir), args.slug, args.gpu)


if __name__ == '__main__':
    main()
