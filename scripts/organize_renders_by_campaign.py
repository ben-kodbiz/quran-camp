#!/usr/bin/env python3
"""
scripts/organize_renders_by_campaign.py

Organizes all video renders into structured directories:
  10_VIDEO/renders/COME_BACK_TO_QURAN/EP01/ ... EP50/
  10_VIDEO/renders/VAULT/

Maintains symlinks at 10_VIDEO/renders/<filename> for 100% backward compatibility
so that existing players, scripts, manifests, and database records remain unbroken.
Also updates seasons_manifest.json and seasons_manifest.js to canonical paths.
"""

import os
import sys
import re
import shutil
import json

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
RENDERS_DIR = os.path.join(BASE_DIR, '10_VIDEO', 'renders')
CAMPAIGN_NAME = 'COME_BACK_TO_QURAN'

def classify_entry(name, full_path):
    # Audit directories
    m_audit = re.match(r'ep(\d+)_audit_frames', name)
    if m_audit:
        ep = int(m_audit.group(1))
        return f"{CAMPAIGN_NAME}/EP{ep:02d}/audit_frames"
        
    if os.path.isdir(full_path):
        if name in (CAMPAIGN_NAME, 'VAULT'):
            return None # Skip special top-level folders
        return f"VAULT/{name}"
        
    # Episode matching
    # 1) QURAN-COMEBACK-EP{num} or QURAN-COMEBACK-VEO-{num}
    m = re.search(r'QURAN-COMEBACK-(?:EP|VEO-0*|VEO-)(\d+)', name, re.I)
    if m:
        ep = int(m.group(1))
        if 1 <= ep <= 50:
            return f"{CAMPAIGN_NAME}/EP{ep:02d}/{name}"
            
    # 2) EP{num}_ or ep{num}_ or Ep{num}_
    m = re.search(r'^(?:EP|ep|Ep)0*(\d+)(?:_|-)', name)
    if m:
        ep = int(m.group(1))
        if 1 <= ep <= 50:
            return f"{CAMPAIGN_NAME}/EP{ep:02d}/{name}"
            
    # 3) Special subtitles
    if name in ('scene01_subtitles.ass', 'short01a_subtitles.ass'):
        return f"{CAMPAIGN_NAME}/EP01/{name}"
        
    # Default to VAULT
    return f"VAULT/{name}"

def main():
    dry_run = '--dry-run' in sys.argv
    print(f"=== Organizing 10_VIDEO/renders by Campaign and Episode ===")
    print(f"Base renders dir: {RENDERS_DIR}")
    print(f"Mode: {'DRY RUN' if dry_run else 'EXECUTION'}")
    
    entries = sorted(os.listdir(RENDERS_DIR))
    
    # Pre-map all items
    mapping = {}
    for entry in entries:
        if entry in (CAMPAIGN_NAME, 'VAULT'):
            continue
        p = os.path.join(RENDERS_DIR, entry)
        dest_rel = classify_entry(entry, p)
        if dest_rel:
            mapping[entry] = dest_rel
            
    print(f"Total entries to organize: {len(mapping)}")
    
    # Collect real files vs symlinks
    real_files = []
    symlinks = []
    directories = []
    
    for entry, dest_rel in mapping.items():
        src_path = os.path.join(RENDERS_DIR, entry)
        if os.path.islink(src_path):
            symlinks.append((entry, dest_rel, os.readlink(src_path)))
        elif os.path.isdir(src_path):
            directories.append((entry, dest_rel))
        else:
            real_files.append((entry, dest_rel))
            
    print(f"  Real files: {len(real_files)}")
    print(f"  Symlinks: {len(symlinks)}")
    print(f"  Directories: {len(directories)}")
    
    if dry_run:
        print("\n--- Dry Run Sample Actions ---")
        for item in (real_files[:5] + [(s[0], s[1]) for s in symlinks[:5]] + directories[:3]):
            e, dest = item[0], item[1]
            print(f"MOVE: {e} -> {dest}")
        print("Dry run completed successfully.")
        return

    # Step 1: Create all destination directories
    dest_dirs = set()
    for _, dest_rel in mapping.items():
        full_dest_path = os.path.join(RENDERS_DIR, dest_rel)
        parent_dir = os.path.dirname(full_dest_path)
        dest_dirs.add(parent_dir)
        
    for d in sorted(dest_dirs):
        os.makedirs(d, exist_ok=True)
        
    # Step 2: Move real directories
    for entry, dest_rel in directories:
        src = os.path.join(RENDERS_DIR, entry)
        dst = os.path.join(RENDERS_DIR, dest_rel)
        if os.path.exists(src):
            if os.path.exists(dst):
                shutil.rmtree(dst)
            shutil.move(src, dst)
            # Create symlink at old location
            os.symlink(dest_rel, src)
            print(f"Moved directory: {entry} -> {dest_rel}")
            
    # Step 3: Move real files
    for entry, dest_rel in real_files:
        src = os.path.join(RENDERS_DIR, entry)
        dst = os.path.join(RENDERS_DIR, dest_rel)
        if os.path.exists(src) and not os.path.islink(src):
            shutil.move(src, dst)
            # Create symlink at old location
            os.symlink(dest_rel, src)
            
    print(f"Moved {len(real_files)} real files and established backward-compatible symlinks.")
    
    # Step 4: Handle symlinks
    for entry, dest_rel, old_target in symlinks:
        src = os.path.join(RENDERS_DIR, entry)
        dst = os.path.join(RENDERS_DIR, dest_rel)
        
        # Determine what the old_target maps to
        target_basename = os.path.basename(old_target)
        if target_basename in mapping:
            target_dest_rel = mapping[target_basename]
            target_abs_dst = os.path.join(RENDERS_DIR, target_dest_rel)
            dst_dir = os.path.dirname(dst)
            new_rel_target = os.path.relpath(target_abs_dst, dst_dir)
        else:
            new_rel_target = old_target
            
        # Remove old symlink from RENDERS_DIR temporarily to recreate properly
        if os.path.islink(src):
            os.unlink(src)
            
        # Create symlink at new destination dst
        if os.path.lexists(dst):
            os.unlink(dst)
        os.symlink(new_rel_target, dst)
        
        # Create root symlink pointing to the new destination
        os.symlink(dest_rel, src)
        
    print(f"Re-linked {len(symlinks)} symlinks in their respective episode folders and root.")
    
    # Step 5: Verification check
    broken_links = 0
    missing_files = 0
    for entry, dest_rel in mapping.items():
        root_path = os.path.join(RENDERS_DIR, entry)
        canonical_path = os.path.join(RENDERS_DIR, dest_rel)
        
        if not os.path.exists(canonical_path):
            print(f"ERROR: Missing canonical file: {canonical_path}")
            missing_files += 1
            
        if not os.path.exists(root_path):
            print(f"ERROR: Broken root symlink: {root_path} -> {os.readlink(root_path) if os.path.islink(root_path) else 'NOT A LINK'}")
            broken_links += 1
            
    print(f"\nVerification Results:")
    print(f"  Missing canonical files: {missing_files}")
    print(f"  Broken root symlinks: {broken_links}")
    if missing_files == 0 and broken_links == 0:
        print("  SUCCESS: All items verified with 100% path integrity!")
    else:
        print("  WARNING: Integrity issues detected!")
        
    # Step 6: Update seasons_manifest.json and seasons_manifest.js
    update_manifests()

def update_manifests():
    manifest_json_path = os.path.join(BASE_DIR, '10_VIDEO', 'seasons_manifest.json')
    manifest_js_path = os.path.join(BASE_DIR, '10_VIDEO', 'seasons_manifest.js')
    
    if os.path.exists(manifest_json_path):
        with open(manifest_json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        for ep in data.get('episodes', []):
            ep_num = ep.get('episode_number')
            if ep_num:
                ep_folder = f"{CAMPAIGN_NAME}/EP{ep_num:02d}"
                if 'master_video_url' in ep and not CAMPAIGN_NAME in ep['master_video_url']:
                    fname = os.path.basename(ep['master_video_url'])
                    ep['master_video_url'] = f"10_VIDEO/renders/{ep_folder}/{fname}"
                if 'short_video_url' in ep and not CAMPAIGN_NAME in ep['short_video_url']:
                    fname = os.path.basename(ep['short_video_url'])
                    ep['short_video_url'] = f"10_VIDEO/renders/{ep_folder}/{fname}"
                    
        with open(manifest_json_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
            
        # Write seasons_manifest.js
        with open(manifest_js_path, 'w', encoding='utf-8') as f:
            f.write("// Auto-generated by organize_renders_by_campaign.py\n")
            f.write("window.SEASONS_MANIFEST = ")
            json.dump(data, f, indent=2, ensure_ascii=False)
            f.write(";\n")
            
        print("Updated 10_VIDEO/seasons_manifest.json and 10_VIDEO/seasons_manifest.js with new canonical paths.")

if __name__ == '__main__':
    main()
