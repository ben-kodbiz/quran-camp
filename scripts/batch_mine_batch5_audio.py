#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Huurs Studio - Batch 5 Audio Mining Engine (Surahs 56 to 60)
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
    ("56_Al-Waqiah", 56, "Al-Waqiah"),
    ("57_Al-Hadid", 57, "Al-Hadid"),
    ("58_Al-Mujadila", 58, "Al-Mujadilah"),
    ("59_Al-Hashr", 59, "Al-Hashr"),
    ("60_Al-Mumtahanah", 60, "Al-Mumtahanah")
]

OUT_DIR = Path("01_RESEARCH/transcripts_mined")
OUT_DIR.mkdir(parents=True, exist_ok=True)

print("=" * 72)
print("HUURS STUDIO - AUDIO LECTURE MINING ENGINE (BATCH 5: SURAHS 56-60)")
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

t0_batch = time.time()
total_lectures = 0
total_chars = 0

for folder_name, surah_num, surah_name in SURAH_MAP:
    src_folder = Path(f"deeperthought/{folder_name}")
    dest_folder = OUT_DIR / folder_name
    dest_folder.mkdir(parents=True, exist_ok=True)
    
    audio_files = sorted(list(src_folder.glob("*.opus")))
    print(f"\n[{surah_num}] Processing Surah {surah_name} ({len(audio_files)} lectures)...")
    
    for audio_path in audio_files:
        out_txt_path = dest_folder / f"{audio_path.stem}.txt"
        
        # Skip if already mined and non-empty
        if out_txt_path.exists() and out_txt_path.stat().st_size > 100:
            print(f"  ⚡ {audio_path.name} already mined ({out_txt_path.stat().st_size} bytes). Skipping.")
            total_lectures += 1
            total_chars += out_txt_path.stat().st_size
            continue
            
        print(f"  🎙️ Transcribing {audio_path.name}...")
        t0 = time.time()
        
        # Convert opus to wav 16kHz mono in temp file for optimal Whisper processing
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=True) as tmp_wav:
            cmd = [
                "ffmpeg", "-y", "-i", str(audio_path),
                "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le",
                tmp_wav.name
            ]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
            
            # Run local GPU whisper pipeline
            result = pipe(tmp_wav.name)
            transcript = result["text"].strip()
            
        dur = time.time() - t0
        chars = len(transcript)
        
        with open(out_txt_path, "w", encoding="utf-8") as f:
            f.write(transcript)
            
        print(f"     -> Done in {dur:.1f}s ({chars} chars)")
        total_lectures += 1
        total_chars += chars

batch_dur = time.time() - t0_batch
print("\n" + "=" * 72)
print(f"BATCH 5 AUDIO MINING COMPLETE! Mined {total_lectures} lectures ({total_chars:,} chars) in {batch_dur:.1f}s")
print("=" * 72)
