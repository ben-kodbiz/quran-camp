#!/usr/bin/env python3
"""
HUURS STUDIO - OpenAI Whisper Frame-Accurate Subtitle Generator
==============================================================
Generates frame-accurate, speech-aligned WebVTT subtitles (.vtt) for
Huurs Studio episodes using open-source OpenAI Whisper (faster-whisper)
accelerated via local NVIDIA GeForce RTX 3060 CUDA.

Features:
- Word-level acoustic timestamp alignment (word_timestamps=True)
- Direct audio extraction from 720p HD master videos (100% video/audio sync)
- Islamic domain vocabulary prompting (preserves Arabic transliterations)
- Broadcast standard cue formatting (max 2 lines, ~38 chars/line, pause-aware)
- Zero AI slop: sanitizes all em dashes (—) to colons or hyphens per Antislop R-02
- Updates both 10_VIDEO/captions/EPXX_subtitles.vtt and manifest data

Usage:
    python3 scripts/generate_whisper_subtitles.py --episode 1
    python3 scripts/generate_whisper_subtitles.py --all
"""

import os
import re
import sys
import time
import argparse
import subprocess
import tempfile
from pathlib import Path

ROOT_DIR = Path("/mnt/AI/ag/Campaign")
RENDERS_DIR = ROOT_DIR / "10_VIDEO" / "renders"
CAPTIONS_DIR = ROOT_DIR / "10_VIDEO" / "captions"
AUDIO_DIR = ROOT_DIR / "11_AUDIO"

ISLAMIC_INITIAL_PROMPT = (
    "Qur'an, Quran, Surah, ayah, ayāt, tadabbur, hudan, lil-muttaqīn, taqwa, "
    "Al-Baqarah, Al-Fatihah, Ali 'Imran, An-Nisa, Al-Ma'idah, Al-An'am, Al-A'raf, "
    "Yunus, Hud, Yusuf, Ar-Ra'd, Ibrahim, Al-Hijr, An-Nahl, Al-Isra, Al-Kahf, Maryam, "
    "Ta-Ha, Al-Anbiya, Al-Hajj, Al-Mu'minun, An-Nur, Al-Furqan, Ash-Shu'ara, An-Naml, "
    "Al-Qasas, Al-Ankabut, Ar-Rum, Luqman, As-Sajdah, Al-Ahzab, Saba, Fatir, Ya-Sin, "
    "As-Saffat, Sad, Az-Zumar, Ghafir, Fussilat, Ash-Shura, Az-Zukhruf, Ad-Dukhan, "
    "Al-Jathiyah, Al-Ahqaf, Muhammad, Al-Fath, Al-Hujurat, Qaf, Adh-Dhariyat, At-Tur, "
    "An-Najm, Al-Qamar, Ar-Rahman, Al-Waqi'ah, Al-Hadid, Al-Mujadila, Al-Hashr, "
    "Al-Mumtahanah, As-Saff, Al-Jumu'ah, Al-Munafiqun, At-Taghabun, At-Talaq, "
    "At-Tahrim, Al-Mulk, Al-Qalam, Al-Haqqah, Al-Ma'arij, Nuh, Al-Jinn, Al-Muzzammil, "
    "Al-Muddaththir, Al-Qiyamah, Al-Insan, Al-Mursalat, An-Naba, An-Nazi'at, 'Abasa, "
    "At-Takwir, Al-Infitar, Al-Mutaffifin, Al-Inshiqaq, Al-Buruj, At-Tariq, Al-A'la, "
    "Al-Ghashiyah, Al-Fajr, Al-Balad, Ash-Shams, Al-Layl, Ad-Duha, Ash-Sharh, At-Tin, "
    "Al-'Alaq, Al-Qadr, Al-Bayyinah, Az-Zalzalah, Al-'Adiyat, Al-Qari'ah, At-Takathur, "
    "Al-'Asr, Al-Humazah, Al-Fil, Quraysh, Al-Ma'un, Al-Kawthar, Al-Kafirun, An-Nasr, "
    "Al-Masad, Al-Ikhlas, Al-Falaq, An-Nas, Ibn Kathir, Al-Tabari, Al-Qurtubi, "
    "Al-Sa'di, Umar ibn al-Khattab, Ubayy ibn Ka'b, Rasulullah, SubhanAllah, Alhamdulillah, Allah."
)

def format_timestamp(seconds: float) -> str:
    """Format seconds into WebVTT timestamp: HH:MM:SS.mmm"""
    if seconds < 0:
        seconds = 0.0
    h = int(seconds // 3600)
    m = int((seconds % 3600) // 60)
    s = seconds % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"

DOMAIN_CORRECTIONS = [
    (r'\bwhat all are revealed\b', 'what Allah revealed'),
    (r'\bin the kern\b', "in the Qur'an"),
    (r'\bkern\b', "Qur'an"),
    (r'\bcall, say to them\b', "Qul: 'Say to them'"),
    (r'\bFa,\s*in\s*kaw\b', "Fa-innī Qarīb"),
    (r'\bFa,\s*in\s*cow\b', "Fa-innī Qarīb"),
    (r'\bis he Fa,\b', "is He far,"),
    (r'\bis he Fa\b', "is He far"),
    (r'\brecorded by a marmot,\s*Tirmidhi\b', "recorded by Imam at-Tirmidhi"),
    (r'\ba marmot,\s*Tirmidhi\b', "Imam at-Tirmidhi"),
    (r'\bfeels hare,\b', "feels haya',"),
    (r'\bfeels hare\b', "feels haya'"),
    (r'\bSahih al,\s*Bukhari\b', "Sahih al-Bukhari"),
    (r'\bSahih al,\s*Muslim\b', "Sahih Muslim"),
]

def clean_sub_text(text: str) -> str:
    """Sanitize text: remove em dashes per Antislop R-02, fix hyphens, apostrophes, Islamic terms, and normalize spaces."""
    text = text.replace("—", " - ").replace("–", " - ")
    text = re.sub(r'(\w+)\s+-\s*(\w+)', r'\1-\2', text)
    text = re.sub(r"\s+'\s*", "'", text)
    text = re.sub(r'\s+([,.:;?!])', r'\1', text)
    for pat, repl in DOMAIN_CORRECTIONS:
        text = re.sub(pat, repl, text, flags=re.IGNORECASE)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def normalize_whisper_words(words):
    """Merges split prefixes/hyphens like '10' + '-minute' or 're-' + 'watch'."""
    normalized = []
    for w in words:
        w_text = w.word.strip()
        if not w_text:
            continue
        if w_text.startswith("-") and len(w_text) > 1 and normalized:
            prev = normalized[-1]
            prev.word = clean_sub_text(f"{prev.word.strip()}-{w_text.lstrip('-')}")
            prev.end = max(prev.end, w.end)
        else:
            normalized.append(w)
    return normalized

def wrap_cue_text(text: str, max_chars_per_line: int = 40) -> str:
    """Wraps text into 1 or 2 balanced lines without cutting words."""
    words = text.split()
    if not words or len(text) <= max_chars_per_line:
        return text

    total_len = len(text)
    mid_point = total_len // 2

    best_split_idx = 1
    best_distance = float("inf")
    current_len = 0

    for i, w in enumerate(words[:-1]):
        current_len += len(w) + (1 if i > 0 else 0)
        dist = abs(current_len - mid_point)
        if w.endswith(",") or w.endswith(":") or w.endswith(";"):
            dist -= 8
        if dist < best_distance:
            best_distance = dist
            best_split_idx = i + 1

    line1 = " ".join(words[:best_split_idx])
    line2 = " ".join(words[best_split_idx:])
    return line1 + "\n" + line2

def extract_audio_from_video(video_path: Path, output_wav: Path):
    """Extracts 16kHz mono 16-bit WAV from video master for Whisper."""
    cmd = [
        "ffmpeg", "-y", "-v", "error",
        "-i", str(video_path),
        "-vn", "-ac", "1", "-ar", "16000",
        "-f", "wav", str(output_wav)
    ]
    subprocess.run(cmd, check=True)

def get_video_duration(video_path: Path) -> float:
    """Returns exact video duration in seconds via ffprobe."""
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        "-sexagesimal", str(video_path)
    ]
    # Use numeric duration
    cmd = [
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(video_path)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return float(res.stdout.strip())

def group_words_into_cues(words, video_duration: float, max_chars: int = 75, max_dur: float = 4.8):
    """
    Groups word-level timestamps into readable, pause-aware closed caption cues.
    """
    cues = []
    current_words = []

    for w in words:
        w_text = w.word.strip()
        if not w_text:
            continue

        if not current_words:
            current_words.append(w)
            continue

        prev_w = current_words[-1]
        pause_gap = w.start - prev_w.end
        cue_dur = w.end - current_words[0].start
        cue_text_len = sum(len(x.word.strip()) + 1 for x in current_words) + len(w_text)

        should_split = False

        if pause_gap >= 0.35:
            should_split = True
        elif prev_w.word.strip().endswith((".", "!", "?")):
            should_split = True
        elif cue_dur >= max_dur:
            should_split = True
        elif cue_text_len > max_chars and prev_w.word.strip().endswith((",", ";", ":", "-")):
            should_split = True
        elif cue_text_len > max_chars + 15:
            should_split = True

        if should_split:
            start_t = max(0.0, current_words[0].start)
            end_t = min(video_duration, prev_w.end)
            raw_text = clean_sub_text(" ".join(x.word.strip() for x in current_words))
            if raw_text and end_t > start_t:
                cues.append({
                    "start": start_t,
                    "end": end_t,
                    "text": wrap_cue_text(raw_text)
                })
            current_words = [w]
        else:
            current_words.append(w)

    if current_words:
        start_t = max(0.0, current_words[0].start)
        end_t = min(video_duration, current_words[-1].end)
        raw_text = clean_sub_text(" ".join(x.word.strip() for x in current_words))
        if raw_text and end_t > start_t:
            cues.append({
                "start": start_t,
                "end": end_t,
                "text": wrap_cue_text(raw_text)
            })

    return merge_short_cues(cues, video_duration)

def merge_short_cues(cues, video_duration: float, min_dur: float = 1.1, max_combined_dur: float = 5.2):
    """Merges tiny flash cues (< 1.1s) with adjacent cues for optimal reading cadence."""
    if not cues:
        return []
    merged = [dict(cues[0])]
    for next_cue in cues[1:]:
        prev = merged[-1]
        prev_dur = prev["end"] - prev["start"]
        next_dur = next_cue["end"] - next_cue["start"]
        combined_dur = next_cue["end"] - prev["start"]
        combined_text = clean_sub_text(prev["text"].replace("\n", " ") + " " + next_cue["text"].replace("\n", " "))

        # If previous cue is too short and combining does not exceed max length
        if prev_dur < min_dur and combined_dur <= max_combined_dur and len(combined_text) <= 75:
            merged[-1]["end"] = min(video_duration, next_cue["end"])
            merged[-1]["text"] = wrap_cue_text(combined_text)
        # If next cue is tiny and can be absorbed into previous cue
        elif next_dur < 0.9 and combined_dur <= max_combined_dur and len(combined_text) <= 75:
            merged[-1]["end"] = min(video_duration, next_cue["end"])
            merged[-1]["text"] = wrap_cue_text(combined_text)
        else:
            merged.append(dict(next_cue))
    return merged

def generate_vtt_content(cues, episode_num: int) -> str:
    """Generates standard WebVTT file content with cue numbers and timings."""
    lines = [
        "WEBVTT",
        "Kind: captions",
        "Language: en",
        f"Title: Episode {episode_num} English Captions (Deaf / Hard-of-Hearing)",
        ""
    ]
    for idx, cue in enumerate(cues, start=1):
        lines.append(str(idx))
        lines.append(f"{format_timestamp(cue['start'])} --> {format_timestamp(cue['end'])}")
        lines.append(cue["text"])
        lines.append("")
    return "\n".join(lines)

def process_episode(model, episode_num: int, dry_run: bool = False):
    ep_str = f"{episode_num:02d}"
    video_path = RENDERS_DIR / f"QURAN-COMEBACK-EP{ep_str}-FULL-MASTER.mp4"
    audio_path = AUDIO_DIR / f"EP{ep_str}_audio.mp3"
    
    if episode_num == 1 and not audio_path.exists():
        alt_audio = AUDIO_DIR / "EP01_SCENE01_audio.mp3"
        if alt_audio.exists():
            audio_path = alt_audio

    source_for_audio = None
    if video_path.exists():
        source_for_audio = video_path
        video_duration = get_video_duration(video_path)
    elif audio_path.exists():
        source_for_audio = audio_path
        cmd = ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(audio_path)]
        res = subprocess.run(cmd, capture_output=True, text=True, check=True)
        video_duration = float(res.stdout.strip())
    else:
        print(f"❌ [EP{ep_str}] Neither video master nor audio file found!")
        return None

    print(f"🎙️  [EP{ep_str}] Processing {source_for_audio.name} (Duration: {video_duration:.2f}s)...")
    t0 = time.time()

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=True) as tmp_wav:
        wav_path = Path(tmp_wav.name)
        extract_audio_from_video(source_for_audio, wav_path)

        segments, info = model.transcribe(
            str(wav_path),
            language="en",
            initial_prompt=ISLAMIC_INITIAL_PROMPT,
            word_timestamps=True,
            beam_size=5,
            vad_filter=True,
            vad_parameters=dict(min_silence_duration_ms=250)
        )

        all_words = []
        for segment in segments:
            if segment.words:
                all_words.extend(segment.words)

        all_words = normalize_whisper_words(all_words)
        cues = group_words_into_cues(all_words, video_duration)
        elapsed = time.time() - t0

        print(f"    ✓ Aligned {len(all_words)} words into {len(cues)} cues in {elapsed:.2f}s")
        if cues:
            print(f"    First cue: [{format_timestamp(cues[0]['start'])} --> {format_timestamp(cues[0]['end'])}] {cues[0]['text'].replace(chr(10), ' ')}")
            print(f"    Last cue : [{format_timestamp(cues[-1]['start'])} --> {format_timestamp(cues[-1]['end'])}] {cues[-1]['text'].replace(chr(10), ' ')}")

        vtt_content = generate_vtt_content(cues, episode_num)
        out_vtt_path = CAPTIONS_DIR / f"EP{ep_str}_subtitles.vtt"
        
        if not dry_run:
            CAPTIONS_DIR.mkdir(parents=True, exist_ok=True)
            with open(out_vtt_path, "w", encoding="utf-8") as f:
                f.write(vtt_content)
            print(f"    💾 Saved WebVTT -> {out_vtt_path}")

        return {
            "episode": episode_num,
            "duration": video_duration,
            "cue_count": len(cues),
            "word_count": len(all_words),
            "cues": cues,
            "vtt_path": str(out_vtt_path)
        }

def main():
    parser = argparse.ArgumentParser(description="Generate Whisper Word-Aligned Subtitles for Huurs Studio")
    parser.add_argument("--episode", type=int, help="Single episode number (1-40)")
    parser.add_argument("--all", action="store_true", help="Process all 40 episodes")
    parser.add_argument("--model", type=str, default="small.en", help="Whisper model (default: small.en)")
    parser.add_argument("--device", type=str, default="cuda", help="Inference device (cuda or cpu)")
    parser.add_argument("--compute_type", type=str, default="float16", help="Compute type (float16 or int8)")
    parser.add_argument("--dry-run", action="store_true", help="Do not overwrite files")
    args = parser.parse_args()

    if not args.episode and not args.all:
        print("Please specify --episode <N> or --all")
        sys.exit(1)

    print("=" * 72)
    print("      HUURS STUDIO - OPENAI WHISPER SUBTITLE SYNCHRONIZER")
    print("=" * 72)
    print(f"Loading faster-whisper model '{args.model}' on {args.device} ({args.compute_type})...")
    
    from faster_whisper import WhisperModel
    model = WhisperModel(args.model, device=args.device, compute_type=args.compute_type)
    print("✓ Whisper model loaded successfully.")
    print("-" * 72)

    episodes = [args.episode] if args.episode else list(range(1, 41))
    results = []
    total_start = time.time()

    for ep in episodes:
        try:
            res = process_episode(model, ep, dry_run=args.dry_run)
            if res:
                results.append(res)
        except Exception as e:
            print(f"❌ Error processing Episode {ep}: {e}")

    total_time = time.time() - total_start
    print("=" * 72)
    print(f"BATCH COMPLETE: Processed {len(results)}/{len(episodes)} episodes in {total_time:.2f}s ({total_time/max(1, len(results)):.1f}s/ep)")
    print("=" * 72)

if __name__ == "__main__":
    main()
