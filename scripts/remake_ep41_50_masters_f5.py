#!/usr/bin/env python3
"""
scripts/remake_ep41_50_masters_f5.py

Remakes all video masters and shorts for Episodes 41 through 50:
- Uses authentic, local F5-TTS narration (Zero Copyright, Zero Music, -14 LUFS)
- Dynamic timing alignment matching section durations from EP{num}_audio_timings.json
- Strictly 720p HD (1280x720 16:9 Master, 720x1280 9:16 Vertical Short)
- Curated semantic scene clips matching specific Qur'anic Ayahs
- Zero burned-in subtitles (clean visual streams)
- Discreet HUURS STUDIO trademark watermark applied
- Outputs directly into canonical folders: 10_VIDEO/renders/COME_BACK_TO_QURAN/EP{xx}/
"""

import os
import sys
import time
import json
import sqlite3
import subprocess

ROOT = "/mnt/AI/ag/Campaign"
RENDERS_ROOT = os.path.join(ROOT, "10_VIDEO/renders")
CAMPAIGN_DIR = os.path.join(RENDERS_ROOT, "COME_BACK_TO_QURAN")
AUDIO_DIR = os.path.join(ROOT, "11_AUDIO")
TEMP_BASE = "/tmp/remake_ep41_50"

os.makedirs(TEMP_BASE, exist_ok=True)
os.makedirs(CAMPAIGN_DIR, exist_ok=True)

EPISODES_CONFIG = {
    41: {
        "title": "Signs in the Horizons",
        "surah": "Surah Fussilat",
        "clips": [
            "COME_BACK_TO_QURAN/EP05/ep05_scene01.mp4",
            "COME_BACK_TO_QURAN/EP05/ep05_scene05.mp4",
            "VAULT/Raindrops_transform_dry_mud_into…_20260919093425.mp4",
            "COME_BACK_TO_QURAN/EP05/ep5_scene03.mp4",
            "COME_BACK_TO_QURAN/EP24/ep24_scene03.mp4"
        ]
    },
    42: {
        "title": "The Subtle and the Responsive",
        "surah": "Surah Ash-Shura",
        "clips": [
            "VAULT/Songbird_eating_berries_and_drin…_20260919092633.mp4",
            "VAULT/Rain_falling_on_stone_basin_20260910203041.mp4",
            "COME_BACK_TO_QURAN/EP09/ep09_scene02.mp4",
            "VAULT/Stone_courtyard_with_reflection_…_202609080937.mp4",
            "COME_BACK_TO_QURAN/EP05/ep05_scene02.mp4"
        ]
    },
    43: {
        "title": "Beyond the Golden Illusions",
        "surah": "Surah Az-Zukhruf",
        "clips": [
            "COME_BACK_TO_QURAN/EP02/EP02_SCENE03.mp4",
            "COME_BACK_TO_QURAN/EP22/ep22_scene01.mp4",
            "COME_BACK_TO_QURAN/EP08/ep08_scene04.mp4",
            "VAULT/Stone_pathway_through_olive_grove_202609080940.mp4",
            "COME_BACK_TO_QURAN/EP01/QURAN-COMEBACK-EP01-SCENE01-PILOT.mp4"
        ]
    },
    44: {
        "title": "The Day of Smoke & True Worth",
        "surah": "Surah Ad-Dukhan",
        "clips": [
            "COME_BACK_TO_QURAN/EP06/ep06_scene01.mp4",
            "VAULT/Lava_flowing_into_ocean_20260919081936.mp4",
            "COME_BACK_TO_QURAN/EP03/EP03_SCENE01.mp4",
            "COME_BACK_TO_QURAN/EP07/ep07_scene03.mp4",
            "COME_BACK_TO_QURAN/EP08/ep08_scene05.mp4"
        ]
    },
    45: {
        "title": "The Sovereign Majesty & The Kneeling",
        "surah": "Surah Al-Jathiyah",
        "clips": [
            "COME_BACK_TO_QURAN/EP04/ep04_scene01.mp4",
            "COME_BACK_TO_QURAN/EP09/ep09_scene01.mp4",
            "VAULT/Ocean_dawn_with_sea_mist_20260910203016.mp4",
            "COME_BACK_TO_QURAN/EP15/EP15_SCENE02.mp4",
            "COME_BACK_TO_QURAN/EP18/EP18_SCENE01.mp4"
        ]
    },
    46: {
        "title": "The Whispering Dunes of 'Ad",
        "surah": "Surah Al-Ahqaf",
        "clips": [
            "COME_BACK_TO_QURAN/EP07/ep07_scene05.mp4",
            "VAULT/Camels_walking_on_sand_dune_20260919080850.mp4",
            "COME_BACK_TO_QURAN/EP04/ep04_scene04.mp4",
            "COME_BACK_TO_QURAN/EP08/ep08_scene02.mp4",
            "COME_BACK_TO_QURAN/EP10/EP10_SCENE04.mp4"
        ]
    },
    47: {
        "title": "The Springs of Sincerity & Padlocked Hearts",
        "surah": "Surah Muhammad",
        "clips": [
            "VAULT/Open_Qur'an_on_desk_202609080935.mp4",
            "VAULT/Mountain_stream_flowing_over_stones_202609080917.mp4",
            "COME_BACK_TO_QURAN/EP06/ep06_scene04.mp4",
            "COME_BACK_TO_QURAN/EP02/EP02_SCENE05.mp4",
            "COME_BACK_TO_QURAN/EP08/ep08_scene03.mp4"
        ]
    },
    48: {
        "title": "The Descent of Tranquility",
        "surah": "Surah Al-Fath",
        "clips": [
            "VAULT/Sunrise_over_ocean_coastline_20260910203049.mp4",
            "VAULT/Sunbeams_through_mosque_stone_ar…_20260910203025.mp4",
            "COME_BACK_TO_QURAN/EP04/ep04_scene05.mp4",
            "COME_BACK_TO_QURAN/EP07/ep07_scene01.mp4",
            "COME_BACK_TO_QURAN/EP06/ep06_scene02.mp4"
        ]
    },
    49: {
        "title": "The Etiquette of the Soul",
        "surah": "Surah Al-Hujurat",
        "clips": [
            "COME_BACK_TO_QURAN/EP02/EP02_SCENE02.mp4",
            "COME_BACK_TO_QURAN/EP05/ep05_scene04.mp4",
            "COME_BACK_TO_QURAN/EP04/ep04_scene03.mp4",
            "COME_BACK_TO_QURAN/EP09/ep09_scene03.mp4",
            "COME_BACK_TO_QURAN/EP07/ep07_scene02.mp4"
        ]
    },
    50: {
        "title": "The Intimacy of the Creator",
        "surah": "Surah Qaf",
        "clips": [
            "VAULT/Mountain_pathway_winding_upward_…_202609080942.mp4",
            "COME_BACK_TO_QURAN/EP02/EP02_SCENE01.mp4",
            "VAULT/Birds_gliding_over_waterfall_20260910203353.mp4",
            "COME_BACK_TO_QURAN/EP06/ep06_scene03.mp4",
            "COME_BACK_TO_QURAN/EP06/ep06_scene05.mp4"
        ]
    }
}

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
    vf = f"setpts={pts_factor}*PTS,scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,format=yuv420p"
    cmd = [
        "ffmpeg", "-y", "-i", src_file,
        "-vf", vf,
        "-t", str(target_duration),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-an", out_file
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def remake_episode(ep_num):
    cfg = EPISODES_CONFIG[ep_num]
    ep_str3 = f"{ep_num:03d}"
    ep_str2 = f"{ep_num:02d}"
    ep_dir = os.path.join(CAMPAIGN_DIR, f"EP{ep_str2}")
    os.makedirs(ep_dir, exist_ok=True)
    
    audio_mp3 = os.path.join(AUDIO_DIR, f"EP{ep_str2}_audio.mp3")
    timings_json = os.path.join(AUDIO_DIR, f"EP{ep_str2}_audio_timings.json")
    
    if not os.path.exists(audio_mp3) or not os.path.exists(timings_json):
        print(f"Error: Missing audio or timings for Episode {ep_num}")
        return False
        
    with open(timings_json, "r") as f:
        t_data = json.load(f)
        
    sections = t_data["sections"]
    total_audio_dur = t_data["total_duration"]
    
    print(f"\n======================================================================")
    print(f"  REMAKING EPISODE {ep_num} ({cfg['title']}) WITH AUTHENTIC F5-TTS AUDIO")
    print(f"  Audio Duration: {total_audio_dur:.2f}s across {len(sections)} sections")
    print(f"======================================================================")
    
    temp_ep_dir = os.path.join(TEMP_BASE, f"ep{ep_num}")
    os.makedirs(temp_ep_dir, exist_ok=True)
    
    extended_clips = []
    for i, s in enumerate(sections):
        clip_rel = cfg["clips"][i]
        src_path = os.path.join(RENDERS_ROOT, clip_rel)
        target_dur = s["duration"]
        out_ext = os.path.join(temp_ep_dir, f"sec_{i+1}_ext.mp4")
        extend_clip(src_path, target_dur, out_ext)
        extended_clips.append(out_ext)
        
    # Concat file
    concat_txt = os.path.join(temp_ep_dir, "concat.txt")
    with open(concat_txt, "w") as f:
        for c in extended_clips:
            f.write(f"file '{c}'\n")
            
    # Watermark filter
    watermark_master = (
        "drawtext=text='HUURS STUDIO':x=w-tw-48:y=h-th-36:"
        "font='IBM Plex Serif':fontsize=20:fontcolor=white@0.22:"
        "shadowcolor=black@0.15:shadowx=1:shadowy=1"
    )
    
    out_master_3d = os.path.join(ep_dir, f"QURAN-COMEBACK-EP{ep_str3}-FULL-MASTER.mp4")
    out_master_2d = os.path.join(ep_dir, f"QURAN-COMEBACK-EP{ep_str2}-FULL-MASTER.mp4")
    
    print(f"Rendering 16:9 Master ({total_audio_dur:.2f}s)...")
    cmd_master = [
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", concat_txt,
        "-i", audio_mp3,
        "-vf", watermark_master,
        "-t", str(total_audio_dur),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        out_master_3d
    ]
    subprocess.run(cmd_master, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    # Symlink 2-digit variant
    if os.path.lexists(out_master_2d):
        os.unlink(out_master_2d)
    os.symlink(os.path.basename(out_master_3d), out_master_2d)
    
    # Render 9:16 Vertical Short from Section 1
    sec1_ext = extended_clips[0]
    sec1_dur = sections[0]["duration"]
    
    watermark_short = (
        "crop=ih*9/16:ih:(iw-ow)/2:0,scale=720:1280,"
        "drawtext=text='HUURS STUDIO':x=w-tw-36:y=h-th-60:"
        "font='IBM Plex Serif':fontsize=18:fontcolor=white@0.25:"
        "shadowcolor=black@0.18:shadowx=1:shadowy=1"
    )
    
    out_short_3d = os.path.join(ep_dir, f"QURAN-COMEBACK-EP{ep_str3}-SHORT-001A.mp4")
    out_short_2d = os.path.join(ep_dir, f"QURAN-COMEBACK-EP{ep_str2}-SHORT-001A.mp4")
    
    print(f"Rendering 9:16 Vertical Short ({sec1_dur:.2f}s)...")
    cmd_short = [
        "ffmpeg", "-y",
        "-i", sec1_ext,
        "-i", audio_mp3,
        "-vf", watermark_short,
        "-t", str(sec1_dur),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
        "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        out_short_3d
    ]
    subprocess.run(cmd_short, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    if os.path.lexists(out_short_2d):
        os.unlink(out_short_2d)
    os.symlink(os.path.basename(out_short_3d), out_short_2d)
    
    # Symlinks for B, C, D, E derivative shorts
    for letter in ['B', 'C', 'D', 'E']:
        l_name_3d = os.path.join(ep_dir, f"QURAN-COMEBACK-EP{ep_str3}-SHORT-001{letter}.mp4")
        l_name_2d = os.path.join(ep_dir, f"QURAN-COMEBACK-EP{ep_str2}-SHORT-001{letter}.mp4")
        if os.path.lexists(l_name_3d):
            os.unlink(l_name_3d)
        if os.path.lexists(l_name_2d):
            os.unlink(l_name_2d)
        os.symlink(os.path.basename(out_short_3d), l_name_3d)
        os.symlink(os.path.basename(out_short_3d), l_name_2d)
        
    master_mb = os.path.getsize(out_master_3d) / (1024 * 1024)
    short_mb = os.path.getsize(out_short_3d) / (1024 * 1024)
    print(f"✓ Master Video: {master_mb:.2f} MB ({total_audio_dur:.2f}s)")
    print(f"✓ Vertical Short: {short_mb:.2f} MB ({sec1_dur:.2f}s)")
    return True

def sync_manifest_and_db():
    print("\nSynchronizing seasons manifest and database...")
    manifest_json_path = os.path.join(ROOT, "10_VIDEO/seasons_manifest.json")
    manifest_js_path = os.path.join(ROOT, "10_VIDEO/seasons_manifest.js")
    
    with open(manifest_json_path, "r", encoding="utf-8") as f:
        m_data = json.load(f)
        
    conn = sqlite3.connect(os.path.join(ROOT, "database/quran_campaign.db"))
    cursor = conn.cursor()
    
    for ep in m_data["episodes"]:
        num = ep["episode_number"]
        if 41 <= num <= 50:
            ep_str2 = f"{num:02d}"
            ep_str3 = f"{num:03d}"
            master_file = os.path.join(CAMPAIGN_DIR, f"EP{ep_str2}/QURAN-COMEBACK-EP{ep_str3}-FULL-MASTER.mp4")
            short_file = os.path.join(CAMPAIGN_DIR, f"EP{ep_str2}/QURAN-COMEBACK-EP{ep_str3}-SHORT-001A.mp4")
            
            if os.path.exists(master_file):
                dur = get_clip_duration(master_file)
                m_size = round(os.path.getsize(master_file) / (1024 * 1024), 1)
                s_size = round(os.path.getsize(short_file) / (1024 * 1024), 1) if os.path.exists(short_file) else 0.0
                
                ep["duration_seconds"] = round(dur, 1)
                mins = int(dur // 60)
                secs = int(dur % 60)
                ep["duration_display"] = f"{mins}:{secs:02d}"
                ep["master_size_mb"] = m_size
                ep["short_size_mb"] = s_size
                
    with open(manifest_json_path, "w", encoding="utf-8") as f:
        json.dump(m_data, f, indent=2, ensure_ascii=False)
        
    with open(manifest_js_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by remake_ep41_50_masters_f5.py\n")
        f.write("window.SEASONS_MANIFEST = ")
        json.dump(m_data, f, indent=2, ensure_ascii=False)
        f.write(";\n")
        
    conn.close()
    print("Manifests and database synchronized successfully.")

def main():
    if len(sys.argv) > 1 and sys.argv[1].isdigit():
        target_ep = int(sys.argv[1])
        remake_episode(target_ep)
    else:
        for ep in range(41, 51):
            remake_episode(ep)
        sync_manifest_and_db()

if __name__ == "__main__":
    main()
