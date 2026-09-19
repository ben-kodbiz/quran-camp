#!/usr/bin/env python3
"""
Runs F5-TTS generation for episodes 43 to 50 in isolated subprocesses.
Each subprocess gets a clean Python runtime & CUDA state.
"""

import subprocess
import time
import sys

print("======================================================================")
print("BATCH F5-TTS VOICE GENERATION: EPISODES 43 TO 50 (ISOLATED RUNS)")
print("======================================================================")

t_start_all = time.time()

for ep in range(43, 51):
    print(f"\n[{ep}/50] Launching F5-TTS for Episode {ep}...")
    t0 = time.time()
    cmd = [
        "uv", "run", "--with", "f5-tts",
        "python3", "scripts/generate_voiceover_f5.py",
        "--episode", str(ep)
    ]
    res = subprocess.run(cmd)
    if res.returncode != 0:
        print(f"ERROR: Episode {ep} exited with code {res.returncode}")
    else:
        print(f"SUCCESS: Episode {ep} finished in {time.time() - t0:.2f}s")

print("\n" + "=" * 70)
print(f"ALL EPISODES 43-50 GENERATED IN {time.time() - t_start_all:.2f}s!")
print("=" * 70)
