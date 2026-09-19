#!/usr/bin/env python3
"""
Huurs Studio - Batch 1 Audio Mining Engine (Surahs 36 to 40)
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
    ("36_Yasin", 36, "Ya-Sin"),
    ("37_As-Saffat", 37, "As-Saffat"),
    ("38_Sad", 38, "Sad"),
    ("39_Az-Zumar", 39, "Az-Zumar"),
    ("40_Ghafir", 40, "Ghafir")
]

OUT_DIR = Path("01_RESEARCH/transcripts_mined")
OUT_DIR.mkdir(parents=True, exist_ok=True)

print("=" * 72)
print("HUURS STUDIO - AUDIO LECTURE MINING ENGINE (BATCH 1: SURAHS 36-40)")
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

for folder, surah_num, surah_name in SURAH_MAP:
    surah_dir = Path("deeperthought") / folder
    if not surah_dir.exists():
        print(f"Directory not found: {surah_dir}")
        continue
        
    audio_files = sorted([f for f in surah_dir.iterdir() if f.suffix == ".opus"])
    surah_out = OUT_DIR / f"{surah_num:02d}_{surah_name}"
    surah_out.mkdir(exist_ok=True)
    
    print(f"\n[{surah_num:02d}] Processing Surah {surah_name} ({len(audio_files)} lectures)...")
    
    for f in audio_files:
        txt_file = surah_out / f"{f.stem}.txt"
        if txt_file.exists() and txt_file.stat().st_size > 100:
            print(f"  ✓ {f.name} (Already transcribed)")
            continue
            
        print(f"  🎙️ Transcribing {f.name}...")
        t0 = time.time()
        with tempfile.NamedTemporaryFile(suffix=".wav") as tmp_wav:
            # Convert opus to 16kHz mono wav
            cmd = ["ffmpeg", "-y", "-v", "error", "-i", str(f), "-ar", "16000", "-ac", "1", tmp_wav.name]
            subprocess.run(cmd, check=True)
            
            try:
                res = pipe(tmp_wav.name)
                text = res.get("text", "").strip()
                with open(txt_file, "w", encoding="utf-8") as out_f:
                    out_f.write(text)
                dur = time.time() - t0
                print(f"     -> Done in {dur:.1f}s ({len(text)} chars)")
            except Exception as e:
                print(f"     ❌ Error transcribing {f.name}: {e}")

print("\n" + "=" * 72)
print("BATCH 1 AUDIO MINING COMPLETE!")
print("=" * 72)
