import os
import re
from pathlib import Path

print("=" * 72)
print("HUURS STUDIO - BATCH 7 (EP66–EP70) COMPREHENSIVE DUAL-ENGINE AUDIT")
print("=" * 72)

SURAHS = [
    (66, "At-Tahrim", "DEEPER-THOUGHT-RESEARCH-AT-TAHRIM.md", "AT_TAHRIM_MASTER_MINDMAP.md", "AT_TAHRIM_MASTER_MINDMAP.html", 4),
    (67, "Al-Mulk", "DEEPER-THOUGHT-RESEARCH-AL-MULK.md", "AL_MULK_MASTER_MINDMAP.md", "AL_MULK_MASTER_MINDMAP.html", 3),
    (68, "Al-Qalam", "DEEPER-THOUGHT-RESEARCH-AL-QALAM.md", "AL_QALAM_MASTER_MINDMAP.md", "AL_QALAM_MASTER_MINDMAP.html", 4),
    (69, "Al-Haqqah", "DEEPER-THOUGHT-RESEARCH-AL-HAQQAH.md", "AL_HAQQAH_MASTER_MINDMAP.md", "AL_HAQQAH_MASTER_MINDMAP.html", 3),
    (70, "Al-Maarij", "DEEPER-THOUGHT-RESEARCH-AL-MAARIJ.md", "AL_MAARIJ_MASTER_MINDMAP.md", "AL_MAARIJ_MASTER_MINDMAP.html", 3),
]

all_passed = True

print("\n--- 1. PRIMARY SCHOLARLY RESEARCH DOSSIERS (01_RESEARCH/) ---")
for s_num, s_name, res_file, _, _, _ in SURAHS:
    p = Path("01_RESEARCH") / res_file
    if not p.exists():
        print(f"❌ Missing dossier: {p}")
        all_passed = False
        continue
    text = p.read_text(encoding="utf-8")
    lines = text.strip().splitlines()
    line_count = len(lines)
    
    # Check claim matrix
    claims = re.findall(r'CLM-\d{2}-\d{2}', text)
    unique_claims = sorted(list(set(claims)))
    
    # Check sections
    has_frontmatter = text.startswith("---")
    has_roots = "Arabic Root Analysis" in text
    has_nodes = "64 Thematic Nodes" in text or "64" in text
    has_scenes = "Cinematic 5-Scene" in text or "Scene 5" in text
    has_claims = "Claim-Level Verification Matrix" in text
    
    status = "✓ PASS" if line_count >= 250 and len(unique_claims) >= 8 and has_roots and has_scenes and has_claims else "❌ FAIL"
    if status == "❌ FAIL":
        all_passed = False
    print(f"[{s_num}] {s_name:<12} | Lines: {line_count:<4} | Claims: {len(unique_claims)}/8 | Status: {status}")

print("\n--- 2. MASTER MINDMAPS & COMPILED HTML PORTALS (07_MINDMAP/) ---")
for s_num, s_name, _, mm_file, html_file, _ in SURAHS:
    mp = Path("07_MINDMAP") / mm_file
    hp = Path("07_MINDMAP") / html_file
    
    if not mp.exists():
        print(f"❌ Missing mindmap: {mp}")
        all_passed = False
        continue
    mm_text = mp.read_text(encoding="utf-8")
    plates = len(re.findall(r'^## Plate \d+:', mm_text, re.MULTILINE))
    pillars = len(re.findall(r'^### PILLAR \d+:', mm_text, re.MULTILINE))
    cards = len(re.findall(r'^#### \[\d+\]', mm_text, re.MULTILINE))
    
    html_size = hp.stat().st_size if hp.exists() else 0
    html_kb = html_size / 1024
    
    status = "✓ PASS" if plates == 8 and pillars == 16 and cards == 64 and html_kb >= 75 else "❌ FAIL"
    if status == "❌ FAIL":
        all_passed = False
    print(f"[{s_num}] {s_name:<12} | Plates: {plates}/8 | Pillars: {pillars}/16 | Cards: {cards}/64 | HTML: {html_kb:.1f} KB | Status: {status}")

print("\n--- 3. MINED AUDIO TRANSCRIPTS (01_RESEARCH/transcripts_mined/) ---")
total_mined_files = 0
total_mined_chars = 0
for s_num, s_name, _, _, _, expected_lectures in SURAHS:
    # Match directory pattern e.g. 66_At-Tahrim, 67_Al-Mulk, etc.
    d_match = list(Path("01_RESEARCH/transcripts_mined").glob(f"{s_num}_*"))
    if not d_match:
        print(f"[{s_num}] {s_name:<12} | Directory missing! Expected {expected_lectures} lectures.")
        all_passed = False
        continue
    s_dir = d_match[0]
    txt_files = list(s_dir.glob("*.txt"))
    s_chars = sum(f.stat().st_size for f in txt_files)
    total_mined_files += len(txt_files)
    total_mined_chars += s_chars
    status = "✓ COMPLETE" if len(txt_files) == expected_lectures else f"⏳ IN PROGRESS ({len(txt_files)}/{expected_lectures})"
    if len(txt_files) != expected_lectures:
        all_passed = False
    print(f"[{s_num}] {s_name:<12} | Transcripts: {len(txt_files)}/{expected_lectures} | Chars: {s_chars:,} | Status: {status}")

print("\n" + "=" * 72)
print(f"TOTAL MINED BATCH 7 TRANSCRIPTS: {total_mined_files}/17 files | {total_mined_chars:,} characters")
if all_passed:
    print("🎉 ALL BATCH 7 ARTIFACTS FULLY CONFORMANT AND VERIFIED!")
else:
    print("⚠️ AUDIT NOT YET FULLY COMPLETE - AWAITING REMAINING AUDIO MINING.")
print("=" * 72)
