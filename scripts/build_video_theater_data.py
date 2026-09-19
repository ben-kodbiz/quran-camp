#!/usr/bin/env python3
"""
HUURS STUDIO - Cinematic Video Theater & Accessibility Data Engine
==================================================================
Compiles all 40 finished episodes across Seasons 1–6 into a unified
accessible data contract, generates WebVTT closed captions for deaf
and hard-of-hearing users, and provides timecode-synchronized transcripts.
"""

import os
import re
import glob
import json
import subprocess

ROOT_DIR = "/mnt/AI/ag/Campaign"
SCRIPTS_DIR = os.path.join(ROOT_DIR, "08_SCRIPTS")
RENDERS_DIR = os.path.join(ROOT_DIR, "10_VIDEO/renders")
AUDIO_DIR = os.path.join(ROOT_DIR, "11_AUDIO")
CAPTIONS_DIR = os.path.join(ROOT_DIR, "10_VIDEO/captions")
OUTPUT_JSON = os.path.join(ROOT_DIR, "10_VIDEO/seasons_manifest.json")
OUTPUT_JS = os.path.join(ROOT_DIR, "10_VIDEO/seasons_manifest.js")

os.makedirs(CAPTIONS_DIR, exist_ok=True)

SEASONS_META = {
    1: {"name": "Season 1: Foundation & Prophetic Origins", "episodes": range(1, 16), "surahs": "Al-Fatihah to Al-Hijr"},
    2: {"name": "Season 2: Honeybees, Night Journey & Sinai", "episodes": range(16, 21), "surahs": "An-Nahl to Ta-Ha"},
    3: {"name": "Season 3: Prophetic Trials, Light & Criterion", "episodes": range(21, 26), "surahs": "Al-Anbiya to Al-Furqan"},
    4: {"name": "Season 4: Poets, Ants & Cosmic Victory", "episodes": range(26, 31), "surahs": "Ash-Shu'ara to Ar-Rum"},
    5: {"name": "Season 5: Wisdom, Sheba & The Originator", "episodes": range(31, 36), "surahs": "Luqman to Fatir"},
    6: {"name": "Season 6: Resurrection Pulse & Divine Grace", "episodes": range(36, 41), "surahs": "Ya-Sin to Ghafir"}
}

SURAH_NAMES = {
    1: "Al-Fatihah", 2: "Al-Baqarah", 3: "Ali 'Imran", 4: "An-Nisa", 5: "Al-Ma'idah",
    6: "Al-An'am", 7: "Al-A'raf", 8: "Al-Anfal", 9: "At-Tawbah", 10: "Yunus",
    11: "Hud", 12: "Yusuf", 13: "Ar-Ra'd", 14: "Ibrahim", 15: "Al-Hijr",
    16: "An-Nahl", 17: "Al-Isra", 18: "Al-Kahf", 19: "Maryam", 20: "Ta-Ha",
    21: "Al-Anbiya", 22: "Al-Hajj", 23: "Al-Mu'minun", 24: "An-Nur", 25: "Al-Furqan",
    26: "Ash-Shu'ara", 27: "An-Naml", 28: "Al-Qasas", 29: "Al-'Ankabut", 30: "Ar-Rum",
    31: "Luqman", 32: "As-Sajdah", 33: "Al-Ahzab", 34: "Saba", 35: "Fatir",
    36: "Ya-Sin", 37: "As-Saffat", 38: "Sad", 39: "Az-Zumar", 40: "Ghafir"
}

def get_season_for_ep(ep):
    for s_num, s_data in SEASONS_META.items():
        if ep in s_data["episodes"]:
            return s_num, s_data["name"]
    return 1, "Season 1"

def timecode_to_seconds(tc):
    """Converts 'MM:SS' to float seconds."""
    parts = tc.strip().split(':')
    if len(parts) == 2:
        return int(parts[0]) * 60 + float(parts[1])
    elif len(parts) == 3:
        return int(parts[0]) * 3600 + int(parts[1]) * 60 + float(parts[2])
    return 0.0

def seconds_to_vtt_time(sec):
    """Converts seconds to 'HH:MM:SS.mmm' for WebVTT."""
    hrs = int(sec // 3600)
    mins = int((sec % 3600) // 60)
    secs = int(sec % 60)
    millis = int((sec - int(sec)) * 1000)
    return f"{hrs:02d}:{mins:02d}:{secs:02d}.{millis:03d}"

def get_clip_duration(filepath):
    if not os.path.exists(filepath):
        return 0.0
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        filepath
    ]
    try:
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, check=True)
        return float(res.stdout.strip())
    except Exception:
        return 0.0

def parse_script_sections(content):
    prod_part = content
    if "## PRODUCTION" in content:
        # Split on the first occurrence of ## PRODUCTION (TIMELINE|SCRIPT)
        prod_part = re.split(r'## PRODUCTION (?:SCRIPT|TIMELINE)[^\n]*', content, flags=re.IGNORECASE)[-1]
        if "## PRODUCTION METADATA" in prod_part:
            prod_part = prod_part.split("## PRODUCTION METADATA")[0]
    
    sec_splits = re.split(r'### (\d\d:\d\d(?:\s*–\s*\d\d:\d\d)?)', prod_part)
    sections = []
    
    for i in range(1, len(sec_splits), 2):
        timecode_raw = sec_splits[i].strip()
        sec_body = sec_splits[i+1].strip()
        
        tc_parts = re.split(r'\s*–\s*|\s*-\s*', timecode_raw)
        start_tc = tc_parts[0].strip()
        end_tc = tc_parts[1].strip() if len(tc_parts) > 1 else ""
        
        # Section title from first line of body
        first_line = sec_body.split('\n')[0].strip()
        sec_title = first_line.replace('|', '').strip()
        if ':' in sec_title and 'SECTION' in sec_title:
            sec_title = sec_title.split(':', 1)[1].strip()
            
        # Visual description
        vis_m = re.search(r'(?:\*\*\[VISUAL[^\n]*\*\*|\[VISUAL[^\n]*\]|\*File:[^\n]*\*)\s*\n\*(.*?)\*', sec_body, re.DOTALL)
        visual_desc = vis_m.group(1).strip() if vis_m else ""
        
        # Voiceover text
        vo_m = re.search(r'\*\*\(VOICEOVER[^\)]*\):\*\*(.*?)(?=\n###|\Z)', sec_body, re.DOTALL)
        vo_text = vo_m.group(1).strip() if vo_m else ""
        vo_text = vo_text.replace('“', '"').replace('”', '"').replace('‘', "'").replace('’', "'")
        
        # Clean paragraphs
        paras = [p.strip().strip('"') for p in vo_text.split('\n\n') if p.strip()]
        clean_paras = []
        for p in paras:
            p = " ".join(p.split())
            if not p.startswith("[") and not p.startswith("*") and not set(p) <= {"-", " "}:
                clean_paras.append(p)
                
        # Acoustic / Auditory tone descriptor for Deaf & Hard-of-Hearing readers
        title_upper = sec_title.upper()
        if any(k in title_upper for k in ["AYAH", "RECITATION", "ARABIC"]):
            soundscape = "Holy Qur'an Arabic recitation with reverent natural acoustic resonance; zero musical instruments (Halal Audio Standard)."
        elif any(k in title_upper for k in ["TAFSIR", "EXEGESIS", "SCHOLAR", "UNLOCKING", "PROPHET"]):
            soundscape = "Contemplative, scholarly narration delivered with measured cadence and tranquil atmospheric stillness."
        elif any(k in title_upper for k in ["TADABBUR", "TEARS", "REFLECTION", "HEART", "SOUL"]):
            soundscape = "Intimate, quiet reflective pause; deep emotional warmth and unhurried meditative stillness."
        elif any(k in title_upper for k in ["ACTION", "PROTOCOL", "5-MINUTE", "COMMITMENT", "CTA", "CONCLUSION"]):
            soundscape = "Direct, hopeful and encouraging conversational tone with crisp vocal clarity and grounding presence."
        else:
            soundscape = "Calm, conversational, sincere vocal delivery with subtle organic room presence."

        sections.append({
            "timecode_display": timecode_raw,
            "start_time_sec": timecode_to_seconds(start_tc),
            "end_time_sec": timecode_to_seconds(end_tc) if end_tc else 0.0,
            "title": sec_title,
            "visual": visual_desc,
            "soundscape": soundscape,
            "paragraphs": clean_paras,
            "full_text": "\n\n".join(clean_paras)
        })
        
    return sections

def generate_vtt_subtitles(ep_num, sections, total_duration, vtt_path):
    """Generates a WebVTT file with closed captions for the episode."""
    with open(vtt_path, "w", encoding="utf-8") as f:
        f.write("WEBVTT\n")
        f.write(f"Kind: captions\n")
        f.write(f"Language: en\n")
        f.write(f"Title: Episode {ep_num} English Captions (Deaf / Hard-of-Hearing)\n\n")
        
        cue_idx = 1
        for s_idx, sec in enumerate(sections):
            s_start = sec["start_time_sec"]
            s_end = sec["end_time_sec"]
            if s_end <= s_start:
                s_end = sections[s_idx + 1]["start_time_sec"] if s_idx + 1 < len(sections) else total_duration
            if s_end > total_duration:
                s_end = total_duration
                
            # Distribute paragraphs across the section duration
            paras = sec["paragraphs"]
            if not paras:
                continue
                
            para_dur = (s_end - s_start) / len(paras)
            for p_idx, para in enumerate(paras):
                p_start = s_start + p_idx * para_dur
                p_end = p_start + para_dur - 0.25
                if p_end <= p_start:
                    p_end = p_start + 1.0
                    
                # Clean LaTeX and markdown from subtitle display text
                clean_p = para.replace("$$", "").replace("\\text{", "").replace("}", "").replace("**", "")
                words = clean_p.split()
                lines = []
                curr_line = []
                curr_len = 0
                for w in words:
                    if curr_len + len(w) + 1 > 50:
                        lines.append(" ".join(curr_line))
                        curr_line = [w]
                        curr_len = len(w)
                    else:
                        curr_line.append(w)
                        curr_len += len(w) + 1
                if curr_line:
                    lines.append(" ".join(curr_line))
                
                f.write(f"{cue_idx}\n")
                f.write(f"{seconds_to_vtt_time(p_start)} --> {seconds_to_vtt_time(p_end)}\n")
                f.write("\n".join(lines[:3]) + "\n\n")
                cue_idx += 1

def build_all():
    print("=" * 72)
    print("  HUURS STUDIO - BUILDING ACCESSIBLE VIDEO THEATER DATA CONTRACT")
    print("=" * 72)
    
    all_episodes = []
    
    for ep_num in range(1, 41):
        # Format episode patterns
        ep_patterns = [f"QURAN-COMEBACK-SCRIPT-{ep_num:03d}.md", f"QURAN-COMEBACK-SCRIPT-{ep_num:02d}.md", f"QURAN-COMEBACK-SCRIPT-{ep_num}.md"]
        script_file = None
        for pat in ep_patterns:
            p = os.path.join(SCRIPTS_DIR, pat)
            if os.path.exists(p):
                script_file = p
                break
                
        if not script_file:
            print(f"⚠️ Missing script for Episode {ep_num}")
            continue
            
        with open(script_file, "r", encoding="utf-8") as f:
            script_content = f.read()
            
        title_m = re.search(r'title:\s*\"([^\"]+)\"', script_content) or re.search(r'Title:\s*\*?\"?([^\n\*\"]+)', script_content)
        title = title_m.group(1).strip() if title_m else f"Episode {ep_num}"
        if ":" in title:
            title = title.split(":", 1)[1].strip().strip('"')
            
        surah_m = re.search(r'Surah Examined:\s*\*?([^\n\*]+)', script_content)
        surah_desc = surah_m.group(1).strip() if surah_m else f"Surah {SURAH_NAMES.get(ep_num, str(ep_num))}"
        
        # Paths - canonical campaign structure first, then fallback
        canonical_master = f"10_VIDEO/renders/COME_BACK_TO_QURAN/EP{ep_num:02d}/QURAN-COMEBACK-EP{ep_num:02d}-FULL-MASTER.mp4"
        canonical_short = f"10_VIDEO/renders/COME_BACK_TO_QURAN/EP{ep_num:02d}/QURAN-COMEBACK-EP{ep_num:02d}-SHORT-001A.mp4"
        
        if os.path.exists(os.path.join(ROOT_DIR, canonical_master)):
            master_mp4_rel = canonical_master
            short_mp4_rel = canonical_short
        else:
            master_mp4_rel = f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_num:02d}-FULL-MASTER.mp4"
            short_mp4_rel = f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_num:02d}-SHORT-001A.mp4"
            
        audio_mp3_rel = f"11_AUDIO/EP{ep_num:02d}_audio.mp3"
        vtt_rel = f"10_VIDEO/captions/EP{ep_num:02d}_subtitles.vtt"
        
        master_mp4_abs = os.path.join(ROOT_DIR, master_mp4_rel)
        short_mp4_abs = os.path.join(ROOT_DIR, short_mp4_rel)
        audio_mp3_abs = os.path.join(ROOT_DIR, audio_mp3_rel)
        vtt_abs = os.path.join(ROOT_DIR, vtt_rel)
        
        # Fallback single-digit check if needed
        if not os.path.exists(master_mp4_abs):
            fallback_master = f"10_VIDEO/renders/COME_BACK_TO_QURAN/EP{ep_num:02d}/QURAN-COMEBACK-EP{ep_num}-FULL-MASTER.mp4"
            if os.path.exists(os.path.join(ROOT_DIR, fallback_master)):
                master_mp4_rel = fallback_master
                short_mp4_rel = f"10_VIDEO/renders/COME_BACK_TO_QURAN/EP{ep_num:02d}/QURAN-COMEBACK-EP{ep_num}-SHORT-001A.mp4"
            else:
                master_mp4_rel = f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_num}-FULL-MASTER.mp4"
                short_mp4_rel = f"10_VIDEO/renders/QURAN-COMEBACK-EP{ep_num}-SHORT-001A.mp4"
            master_mp4_abs = os.path.join(ROOT_DIR, master_mp4_rel)
            short_mp4_abs = os.path.join(ROOT_DIR, short_mp4_rel)
            audio_mp3_rel = f"11_AUDIO/EP{ep_num}_audio.mp3"
            audio_mp3_abs = os.path.join(ROOT_DIR, audio_mp3_rel)
            
        master_size_mb = os.path.getsize(master_mp4_abs) / (1024 * 1024) if os.path.exists(master_mp4_abs) else 0.0
        short_size_mb = os.path.getsize(short_mp4_abs) / (1024 * 1024) if os.path.exists(short_mp4_abs) else 0.0
        duration_sec = get_clip_duration(master_mp4_abs)
        
        sections = parse_script_sections(script_content)
        
        # Synchronize section timings from F5-TTS audio timings JSON if present
        timings_path = os.path.join(ROOT_DIR, f"11_AUDIO/EP{ep_num:02d}_audio_timings.json")
        if not os.path.exists(timings_path):
            timings_path = os.path.join(ROOT_DIR, f"11_AUDIO/EP{ep_num}_audio_timings.json")
            
        if os.path.exists(timings_path):
            try:
                with open(timings_path, "r", encoding="utf-8") as tf:
                    tdata = json.load(tf)
                t_sections = tdata.get("sections", [])
                cur_time = 0.0
                for s_i, s_obj in enumerate(sections):
                    if s_i < len(t_sections):
                        s_dur = float(t_sections[s_i].get("duration", 0.0))
                        s_start = cur_time
                        s_end = cur_time + s_dur
                        cur_time = s_end
                        s_obj["start_time_sec"] = round(s_start, 2)
                        s_obj["end_time_sec"] = round(s_end, 2)
                        s_obj["timecode_display"] = f"{int(s_start // 60):02d}:{int(s_start % 60):02d} – {int(s_end // 60):02d}:{int(s_end % 60):02d}"
            except Exception as e:
                pass
        
        # For Episode 1, keep only pilot sections that fit within duration_sec
        if ep_num == 1 and duration_sec < 45.0:
            sections = [s for s in sections if s["start_time_sec"] < duration_sec]
            if sections:
                sections[-1]["end_time_sec"] = duration_sec
                sections[-1]["timecode_display"] = f"00:00 - 00:{int(duration_sec):02d}"

        # Fix last section end time
        if sections and (sections[-1]["end_time_sec"] == 0.0 or sections[-1]["end_time_sec"] < sections[-1]["start_time_sec"]):
            sections[-1]["end_time_sec"] = duration_sec
            
        # Generate WebVTT closed captions for deaf/HoH (only if not already generated by Whisper)
        if not os.path.exists(vtt_abs) or os.path.getsize(vtt_abs) == 0:
            generate_vtt_subtitles(ep_num, sections, duration_sec, vtt_abs)
        
        # Clean em dashes from titles and paragraphs (Antislop R-02 compliance)
        title = title.replace("—", ": ").replace("–", "-")
        if "  " in title:
            title = " ".join(title.split())

        s_num, s_name = get_season_for_ep(ep_num)
        
        ep_entry = {
            "episode_number": ep_num,
            "season_number": s_num,
            "season_name": s_name,
            "surah_number": ep_num,
            "surah_name": SURAH_NAMES.get(ep_num, f"Surah {ep_num}"),
            "title": title,
            "surah_examined": surah_desc.replace("—", ": "),
            "duration_seconds": round(duration_sec, 2),
            "duration_display": f"{int(duration_sec // 60)}:{int(duration_sec % 60):02d}",
            "master_video_url": master_mp4_rel,
            "master_size_mb": round(master_size_mb, 1),
            "short_video_url": short_mp4_rel,
            "short_size_mb": round(short_size_mb, 1),
            "audio_url": audio_mp3_rel,
            "captions_vtt_url": vtt_rel,
            "script_markdown_url": f"08_SCRIPTS/{os.path.basename(script_file)}",
            "sections_count": len(sections),
            "deaf_accessible_transcript": sections
        }
        
        all_episodes.append(ep_entry)
        print(f"  ✓ Ep {ep_num:02d} ({ep_entry['surah_name']}): {ep_entry['title'][:36]}... | {ep_entry['duration_display']} | {len(sections)} sections -> VTT generated")

    manifest = {
        "title": "Huurs Studio: Complete Video Theater & Deaf Accessibility Data Contract",
        "total_episodes": len(all_episodes),
        "seasons_count": len(SEASONS_META),
        "total_master_duration_sec": round(sum(e["duration_seconds"] for e in all_episodes), 1),
        "total_master_storage_mb": round(sum(e["master_size_mb"] for e in all_episodes), 1),
        "episodes": all_episodes
    }

    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    with open(OUTPUT_JS, "w", encoding="utf-8") as f:
        f.write("window.HUURS_SEASONS_DATA = " + json.dumps(manifest, ensure_ascii=False) + ";\n")
        
    print("-" * 72)
    print(f"✅ Generated {len(all_episodes)} accessible episode manifests and WebVTT caption files.")
    print(f"Saved to: {OUTPUT_JSON} and {OUTPUT_JS}")
    print(f"Total Video Runtime: {manifest['total_master_duration_sec'] / 60:.1f} minutes ({manifest['total_master_storage_mb']:.1f} MB)")
    print("=" * 72)

if __name__ == "__main__":
    build_all()
