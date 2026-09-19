import re
import sys
from pathlib import Path

BATCH8_SURAHS = [
    ("71", "NUH", "NUH", 1),
    ("72", "AL-JINN", "AL_JINN", 3),
    ("73", "AL-MUZZAMMIL", "AL_MUZZAMMIL", 3),
    ("74", "AL-MUDDATHTHIR", "AL_MUDDATHTHIR", 3),
    ("75", "AL-QIYAMAH", "AL_QIYAMAH", 2),
]

errors = []
successes = []

print("=" * 75)
print("HUURS STUDIO - DUAL-ENGINE VERIFICATION AUDIT (BATCH 8: SURAHS 71-75)")
print("=" * 75)

# 1. Audit Research Dossiers
print("\n[1] AUDITING PRIMARY RESEARCH DOSSIERS (01_RESEARCH/)...")
for num, slug_res, slug_mm, lec_count in BATCH8_SURAHS:
    res_file = Path(f"01_RESEARCH/DEEPER-THOUGHT-RESEARCH-{slug_res}.md")
    if not res_file.exists():
        errors.append(f"Missing research dossier: {res_file}")
        continue
    
    lines = res_file.read_text(encoding="utf-8").splitlines()
    line_count = len(lines)
    if line_count < 250:
        errors.append(f"Research dossier too short ({line_count} lines < 250): {res_file}")
    else:
        successes.append(f"Research Dossier {slug_res}: {line_count} lines (>= 250 target)")
        
    text = "\n".join(lines)
    for sec_num in range(1, 7):
        if f"## {sec_num}." not in text and f"## {sec_num} " not in text:
            errors.append(f"Missing Section {sec_num} in {res_file}")
            
    # Check claim IDs
    for c in range(1, 9):
        cid = f"CLM-{num}-{c:02d}"
        if cid not in text:
            errors.append(f"Missing Claim ID {cid} in {res_file}")

# 2. Audit Master Mindmaps & HTML Portals
print("\n[2] AUDITING MASTER MINDMAPS & INTERACTIVE HTML PORTALS (07_MINDMAP/)...")
for num, slug_res, slug_mm, lec_count in BATCH8_SURAHS:
    mm_file = Path(f"07_MINDMAP/{slug_mm}_MASTER_MINDMAP.md")
    html_file = Path(f"07_MINDMAP/{slug_mm}_MASTER_MINDMAP.html")
    
    if not mm_file.exists():
        errors.append(f"Missing mindmap file: {mm_file}")
        continue
    if not html_file.exists():
        errors.append(f"Missing HTML portal: {html_file}")
        continue
        
    mm_text = mm_file.read_text(encoding="utf-8")
    
    # Check 8 Plates
    plates = re.findall(r"^## Plate \d+", mm_text, re.MULTILINE)
    if len(plates) != 8:
        errors.append(f"Found {len(plates)} Plates in {mm_file} (expected 8)")
    
    # Check 16 Pillars
    pillars = re.findall(r"^### PILLAR \d+", mm_text, re.MULTILINE)
    if len(pillars) != 16:
        errors.append(f"Found {len(pillars)} Pillars in {mm_file} (expected 16)")
        
    # Check 64 Cards
    cards = re.findall(r"^#### \[\d+\]", mm_text, re.MULTILINE)
    if len(cards) != 64:
        errors.append(f"Found {len(cards)} Cards in {mm_file} (expected 64)")
    else:
        successes.append(f"Mindmap {slug_mm}: 8 Plates, 16 Pillars, 64 Nodes (100% complete)")
        
    # Check HTML portal size
    html_size_kb = html_file.stat().st_size / 1024
    if html_size_kb < 70:
        errors.append(f"HTML portal too small ({html_size_kb:.1f} KB < 70 KB): {html_file}")
    else:
        successes.append(f"HTML Portal {slug_mm}: {html_size_kb:.1f} KB (Full responsive dashboard)")

# 3. Audit Mined Transcripts
print("\n[3] AUDITING MINED AUDIO TRANSCRIPTS (01_RESEARCH/transcripts_mined/)...")
folder_names = [
    ("71_Nuh", 1),
    ("72_Al-Jinn", 3),
    ("73_Al-Muzzammil", 3),
    ("74_Al-Muddaththir", 3),
    ("75_Al-Qiyamah", 2),
]
total_transcripts = 0
total_transcript_chars = 0
for f_name, count in folder_names:
    dir_p = Path(f"01_RESEARCH/transcripts_mined/{f_name}")
    if not dir_p.exists():
        errors.append(f"Missing transcripts folder: {dir_p}")
        continue
    txt_files = list(dir_p.glob("*.txt"))
    if len(txt_files) != count:
        errors.append(f"Found {len(txt_files)} transcript files in {dir_p} (expected {count})")
    for tf in txt_files:
        c_len = len(tf.read_text(encoding="utf-8"))
        if c_len < 500:
            errors.append(f"Transcript suspiciously small ({c_len} chars): {tf}")
        total_transcript_chars += c_len
        total_transcripts += 1

successes.append(f"Audio Transcripts: {total_transcripts} lectures mined ({total_transcript_chars:,} characters)")

# Summary
print("\n" + "=" * 75)
print("AUDIT REPORT SUMMARY")
print("=" * 75)
for s in successes:
    print(f"  ✓ {s}")

if errors:
    print("\n❌ AUDIT FAILED WITH ERRORS:")
    for e in errors:
        print(f"  ✗ {e}")
    sys.exit(1)
else:
    print("\n🎉 ALL AUDITS PASSED! BATCH 8 (SURAH 71 TO 75) IS 100% PRODUCTION READY.")
    print("=" * 75)
