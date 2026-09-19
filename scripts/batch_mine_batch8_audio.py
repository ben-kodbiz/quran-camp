#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Huurs Studio - Batch 8 Audio Mining Engine (Surahs 71 to 75)
Extracts spoken Arabic linguistics, rhetorical shifts (Iltifat), and psychological analogies
from deeperthought/ audio using local GPU Whisper.
"""

import os
import sys
import time
import json
import subprocess
import tempfile
import torch
from pathlib import Path
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, pipeline

SURAH_MAP = [
    ("71_Nuh", 71, "Nuh"),
    ("72_Al-Jinn", 72, "Al-Jinn"),
    ("73_Al-Muzzammil", 73, "Al-Muzzammil"),
    ("74_Al-Muddaththir", 74, "Al-Muddaththir"),
    ("75_Al-Qiyamah", 75, "Al-Qiyamah")
]

OUT_DIR = Path("01_RESEARCH/transcripts_mined")
OUT_DIR.mkdir(parents=True, exist_ok=True)

print("=" * 72)
print("HUURS STUDIO - AUDIO LECTURE MINING ENGINE (BATCH 8: SURAHS 71-75)")
print("=" * 72)

device = "cuda:0" if torch.cuda.is_available() else "cpu"
torch_dtype = torch.float16 if torch.cuda.is_available() else torch.float32

print(f"Loading Whisper model locally on {device} ({torch_dtype})...")
model_id = "openai/whisper-tiny"
model = AutoModelForSpeechSeq2Seq.from_pretrained(
    model_id, torch_dtype=torch_dtype, low_cpu_mem_usage=True, local_files_only=True
).to(device)
processor = AutoProcessor.from_pretrained(model_id, local_files_only=True)

pipe = pipeline(
    "automatic-speech-recognition",
    model=model,
    tokenizer=processor.tokenizer,
    feature_extractor=processor.feature_extractor,
    torch_dtype=torch_dtype,
    device=device,
    chunk_length_s=30,
    stride_length_s=5,
    generate_kwargs={
        "task": "transcribe",
        "language": "en",
        "no_repeat_ngram_size": 3
    }
)
print("✓ Whisper model ready.\n")

total_start = time.time()
total_chars = 0
total_files = 0

for folder_name, surah_num, title in SURAH_MAP:
    audio_dir = Path(f"deeperthought/{folder_name}")
    surah_out = OUT_DIR / folder_name
    surah_out.mkdir(parents=True, exist_ok=True)
    
    if not audio_dir.exists():
        print(f"Directory not found: {audio_dir}")
        continue
        
    audio_files = sorted(list(audio_dir.glob("*.opus")) + list(audio_dir.glob("*.mp3")))
    print(f"\n[{surah_num}] Processing Surah {title} ({len(audio_files)} lectures)...")
    
    for a_file in audio_files:
        base_name = a_file.stem
        out_txt = surah_out / f"{base_name}.txt"
        
        # Skip if already exists and non-empty
        if out_txt.exists() and out_txt.stat().st_size > 500:
            print(f"  ⏭️ Already mined: {a_file.name} ({out_txt.stat().st_size} bytes)")
            total_chars += len(out_txt.read_text(encoding="utf-8"))
            total_files += 1
            continue
            
        print(f"  🎙️ Transcribing {a_file.name}...")
        t0 = time.time()
        
        # Convert opus to wav in a temp file for reliable ffmpeg decoding
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=True) as tmp_wav:
            cmd = ["ffmpeg", "-y", "-i", str(a_file), "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", tmp_wav.name]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
            
            result = pipe(tmp_wav.name)
            transcription = result["text"].strip()
            
        out_txt.write_text(transcription, encoding="utf-8")
        dur = time.time() - t0
        chars = len(transcription)
        total_chars += chars
        total_files += 1
        print(f"     -> Done in {dur:.1f}s ({chars} chars)")

elapsed = time.time() - total_start
print("\n" + "=" * 72)
print(f"BATCH 8 AUDIO MINING COMPLETE! Mined {total_files} lectures ({total_chars:,} chars) in {elapsed:.1f}s")
print("=" * 72)
