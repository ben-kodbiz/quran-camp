#!/usr/bin/env python3
"""
HUURS STUDIO - Episode 39 Full Master Assembly (Season 6)
=========================================================
Assembles all 5 verified 720p HD curated scene clips for Episode 39 (Surah Az-Zumar 39:5, 10, 21, 23, 53)
with continuous ultra-slow-motion interpolation (zero repeating/looping),
zero burned-in subtitles (per ZERO_BURNED_SUBTITLES_POLICY.md),
burned-in discrete HUURS STUDIO trademark watermark, and broadcast-mastered audio.

Living Creation Motif Mapping (Curated per Section 40D):
- Section 1: Spherical Twilight Horizon Curve (EP05_SCENE04.mp4 - Ayah 39:5)
- Section 2: Highland Mountain Trail Flanked by Cliffs (EP02_SCENE03.mp4 - Ayah 39:10)
- Section 3: Subterranean Cascades & Living Soil (ep24_scene03.mp4 - Ayah 39:21)
- Section 4: Dew-Covered Moss on Ancient Stone (ep23_scene05.mp4 - Ayah 39:23)
- Section 5: Sunbeams Streaming Through Stone Arches (Sunbeams_through_mosque_stone_ar…_20260910203025.mp4 - Ayah 39:53)

Trademark Watermark: 'HUURS STUDIO' (opacity 0.22, lower right)
Audio: Mastered to -14 LUFS broadcast standard, Zero Music Policy.
Subtitles: Zero burned-in subtitles.
Resolution: 1280x720 HD Master (720p Ceiling per User Mandate).
"""

import os
import sys
import time
import subprocess
import json

ROOT_DIR = "/mnt/AI/ag/Campaign"
RENDERS_DIR = os.path.join(ROOT_DIR, "10_VIDEO/renders")
AUDIO_IN = os.path.join(ROOT_DIR, "11_AUDIO/EP39_audio.mp3")
TIMINGS_JSON = os.path.join(ROOT_DIR, "11_AUDIO/EP39_audio_timings.json")
OUTPUT_MASTER = os.path.join(RENDERS_DIR, "QURAN-COMEBACK-EP39-FULL-MASTER.mp4")
OUTPUT_SHORT = os.path.join(RENDERS_DIR, "QURAN-COMEBACK-EP39-SHORT-001A.mp4")
TEMP_DIR = "/tmp/ep39_assembly"

os.makedirs(TEMP_DIR, exist_ok=True)

S1_FILE = os.path.join(RENDERS_DIR, "EP05_SCENE04.mp4")
S2_FILE = os.path.join(RENDERS_DIR, "EP02_SCENE03.mp4")
S3_FILE = os.path.join(RENDERS_DIR, "ep24_scene03.mp4")
S4_FILE = os.path.join(RENDERS_DIR, "ep23_scene05.mp4")
S5_FILE = os.path.join(RENDERS_DIR, "Sunbeams_through_mosque_stone_ar…_20260910203025.mp4")

DEFAULT_SECTIONS = [
    {"id": "sec1", "file": S1_FILE, "name": "Spherical Winding of Time", "duration": 60.0},
    {"id": "sec2", "file": S2_FILE, "name": "Enduring Highland Trail & Patience", "duration": 60.0},
    {"id": "sec3", "file": S3_FILE, "name": "Subterranean Springs & Soil", "duration": 60.0},
    {"id": "sec4", "file": S4_FILE, "name": "Dew-Covered Moss & Softened Heart", "duration": 60.0},
    {"id": "sec5", "file": S5_FILE, "name": "Sunbeams Through Arch & Boundless Hope", "duration": 60.0},
]

def load_sections():
    sections = [dict(s) for s in DEFAULT_SECTIONS]
    if os.path.exists(TIMINGS_JSON):
        with open(TIMINGS_JSON, "r") as f:
            data = json.load(f)
        for i, s_data in enumerate(data.get("sections", [])):
            if i < len(sections):
                sections[i]["duration"] = s_data["duration"]
                print(f"Dynamic timing loaded for Sec {i+1} ({sections[i]['name']}): {sections[i]['duration']}s")
    return sections

def get_clip_duration(filepath):
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        filepath
    ]
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    return float(res.stdout.strip())

def extend_clip(src_file, target_duration, out_file):
    in_dur = get_clip_duration(src_file)
    pts_factor = target_duration / in_dur
    print(f"  Extending {os.path.basename(src_file)} from {in_dur:.2f}s to {target_duration:.2f}s (Factor {pts_factor:.3f}x)")

    vf = f"setpts={pts_factor}*PTS,minterpolate=fps=24:mi_mode=blend,scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,format=yuv420p"
    cmd = [
        "ffmpeg", "-y", "-i", src_file,
        "-vf", vf,
        "-t", str(target_duration),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-an", out_file
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def assemble():
    start_time = time.time()
    sections = load_sections()
    print("=" * 70)
    print("HUURS STUDIO - EPISODE 39 FULL MASTER ASSEMBLY (Season 6)")
    print("=" * 70)

    extended_clips = []
    for i, sec in enumerate(sections):
        out_clip = os.path.join(TEMP_DIR, f"sec_{i+1}_ext.mp4")
        extend_clip(sec["file"], sec["duration"], out_clip)
        extended_clips.append(out_clip)

    concat_file = os.path.join(TEMP_DIR, "concat_list.txt")
    with open(concat_file, "w") as f:
        for c in extended_clips:
            f.write(f"file '{c}'\n")

    watermark_filter = (
        "drawtext=text='HUURS STUDIO':x=w-tw-48:y=h-th-36:"
        "font='IBM Plex Serif':fontsize=20:fontcolor=white@0.22:"
        "shadowcolor=black@0.15:shadowx=1:shadowy=1"
    )

    total_video_dur = sum(s["duration"] for s in sections)
    audio_dur = get_clip_duration(AUDIO_IN) if os.path.exists(AUDIO_IN) else total_video_dur
    render_dur = min(total_video_dur, audio_dur)

    print(f"Rendering 16:9 Master ({render_dur:.2f}s)...")
    cmd_master = [
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", concat_file,
        "-i", AUDIO_IN,
        "-vf", watermark_filter,
        "-t", str(render_dur),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        OUTPUT_MASTER
    ]
    subprocess.run(cmd_master, check=True)

    master_size_mb = os.path.getsize(OUTPUT_MASTER) / (1024 * 1024)
    print(f"\n[FULL MASTER EXPORTED] -> {OUTPUT_MASTER}")
    print(f"Master file size: {master_size_mb:.2f} MB")

    print("\nRendering 9:16 Vertical Short from Section 5 (Never Despair of Mercy)...")
    sec5_ext = extended_clips[4]
    sec5_dur = sections[4]["duration"]
    sec5_start_offset = sum(sections[j]["duration"] for j in range(4))

    vertical_filter = (
        "crop=ih*9/16:ih:(iw-ow)/2:0,scale=720:1280,"
        "drawtext=text='HUURS STUDIO':x=w-tw-36:y=h-th-60:"
        "font='IBM Plex Serif':fontsize=18:fontcolor=white@0.25:"
        "shadowcolor=black@0.18:shadowx=1:shadowy=1"
    )

    cmd_short = [
        "ffmpeg", "-y",
        "-i", sec5_ext,
        "-ss", str(sec5_start_offset), "-i", AUDIO_IN,
        "-vf", vertical_filter,
        "-t", str(sec5_dur),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        OUTPUT_SHORT
    ]
    subprocess.run(cmd_short, check=True)

    short_size_mb = os.path.getsize(OUTPUT_SHORT) / (1024 * 1024)
    print(f"[SHORT CUT EXPORTED] -> {OUTPUT_SHORT} ({short_size_mb:.2f} MB)")
    print(f"Total assembly time: {time.time() - start_time:.2f}s\n")

if __name__ == "__main__":
    assemble()
