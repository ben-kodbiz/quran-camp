#!/usr/bin/env python3
"""
Batch F5-TTS Voiceover Generator for Episodes 42 through 50
Uses the authentic Huurs canonical narrator voice (huurs_narrator_ep02.wav)
at speed=0.88 with EBU R128 (-14 LUFS) mastering and section timing JSON exports.
"""

import os
import sys
import time

ROOT_DIR = "/mnt/AI/ag/Campaign"
sys.path.append(os.path.join(ROOT_DIR, "scripts"))

from generate_voiceover_f5 import generate_voiceover, DEFAULT_REF_AUDIO, DEFAULT_REF_TEXT

def main():
    print("=" * 70)
    print("BATCH F5-TTS GENERATION: EPISODES 42 TO 50 (AUTHENTIC HUURS NARRATOR)")
    print("=" * 70)
    
    t_global_start = time.time()
    
    for ep in range(42, 51):
        ep_str = f"{ep:03d}"
        script_path = os.path.join(ROOT_DIR, f"08_SCRIPTS/QURAN-COMEBACK-SCRIPT-{ep_str}.md")
        output_mp3 = os.path.join(ROOT_DIR, f"11_AUDIO/EP{ep:02d}_audio.mp3")
        
        if not os.path.exists(script_path):
            print(f"Error: Script not found: {script_path}")
            continue
            
        print(f"\n>>> Starting F5-TTS Generation for Episode {ep} ({script_path})")
        t0 = time.time()
        generate_voiceover(
            script_path=script_path,
            output_mp3=output_mp3,
            ref_audio=DEFAULT_REF_AUDIO,
            ref_text=DEFAULT_REF_TEXT,
            speed=0.88
        )
        print(f">>> Finished Episode {ep} in {time.time() - t0:.2f}s\n")
        
    print("=" * 70)
    print(f"ALL EPISODES 42-50 COMPLETED IN {time.time() - t_global_start:.2f}s!")
    print("=" * 70)

if __name__ == "__main__":
    main()
