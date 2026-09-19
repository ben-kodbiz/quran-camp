#!/usr/bin/env python3
"""
HUURS STUDIO - Local Vertical Short Derivation Engine
=====================================================
Directly enforces VIDEO_CREDIT_POLICY.md:
- Never burn AI generation credits on separate 9:16 video renders.
- Takes 16:9 720p Master video (1280x720) generated in Google Flow.
- Automatically crops center 9:16 (405x720) and scales to 720x1280 using Lanczos filtering.
- Applies the discrete IBM Plex Serif brand watermark (white@0.22).
- Zero credit cost, 100% local RTX / CPU acceleration via FFmpeg.
"""

import os
import sys
import argparse
import subprocess

def derive_vertical_short(input_video_path, output_video_path=None, duration=None):
    if not os.path.exists(input_video_path):
        print(f"Error: Input video '{input_video_path}' not found.")
        sys.exit(1)

    if not output_video_path:
        base, ext = os.path.splitext(input_video_path)
        output_video_path = f"{base}_VERTICAL_9x16{ext}"

    os.makedirs(os.path.dirname(os.path.abspath(output_video_path)), exist_ok=True)

    print("=" * 70)
    print("      HUURS STUDIO - LOCAL 9:16 VERTICAL DERIVATION (ZERO CREDIT BURN)")
    print("=" * 70)
    print(f"Input Master (16:9) : {input_video_path}")
    print(f"Output Short (9:16) : {output_video_path}")
    print("Method              : Center crop 405x720 -> Scale 720x1280 (Lanczos)")
    print("Credit Cost         : 0 Credits (Local FFmpeg Pipeline)")
    print("-" * 70)

    trademark_short = "drawtext=text='HUURS STUDIO':font='IBM Plex Serif':fontsize=14:fontcolor=white@0.22:x=w-tw-30:y=h-th-45"

    filter_complex = (
        "[0:v]crop=405:720:(in_w-405)/2:0,scale=720:1280:flags=lanczos,"
        f"{trademark_short},"
        "fade=t=in:st=0:d=0.4,"
        "format=yuv420p[v_out]"
    )

    cmd = [
        "ffmpeg", "-y",
        "-i", input_video_path,
        "-filter_complex", filter_complex,
        "-map", "[v_out]"
    ]

    # Map audio if present
    probe_cmd = [
        "ffprobe", "-v", "error", "-select_streams", "a",
        "-show_entries", "stream=codec_type", "-of", "csv=p=0", input_video_path
    ]
    has_audio = bool(subprocess.run(probe_cmd, capture_output=True, text=True).stdout.strip())

    if has_audio:
        cmd.extend(["-map", "0:a?", "-c:a", "aac", "-b:a", "192k", "-ar", "48000"])

    if duration:
        cmd.extend(["-t", str(duration)])

    cmd.extend([
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        output_video_path
    ])

    result = subprocess.run(cmd, capture_output=True, text=True)

    if result.returncode != 0:
        print("FFmpeg vertical crop failed:")
        print(result.stderr[-800:])
        sys.exit(1)

    print(f"Successfully derived vertical 9:16 short: {output_video_path}")
    print("Resolution: 720x1280 | Quality: Pristine Lanczos")
    print("=" * 70)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Derive 9:16 vertical 720p short from 16:9 master video without burning credits.")
    parser.add_argument("input_video", help="Path to 16:9 720p master video")
    parser.add_argument("-o", "--output", help="Optional path to output 9:16 video", default=None)
    parser.add_argument("-d", "--duration", help="Optional duration limit in seconds", type=float, default=None)
    args = parser.parse_args()

    derive_vertical_short(args.input_video, args.output, args.duration)
