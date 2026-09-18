---
artifact:
  artifact_id: CAMPAIGN-SUBTITLE-ROADMAP-001
  artifact_type: campaign_roadmap
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN
  title: "Engineering Roadmap: Full-Catalog Subtitle Synchronization & Islamic QA Audit"
  description: "Comprehensive technical roadmap to resolve audio-to-video drift, regenerate frame-accurate Whisper subtitles, enforce Islamic domain vocabulary, and re-enable closed captions across all 40 episodes."
  topic: "Closed Caption Synchronization & Multi-Episode QA Roadmap"
  language: en-US
  audience: "Production Engineering, Islamic QA Agents, Campaign Orchestrator"

source_layer:
  source_type: original_synthesis
  primary_sources:
    - "10_VIDEO/seasons_manifest.json"
    - "08_SCRIPTS/QURAN-COMEBACK-SCRIPT-*.md"
    - "scripts/generate_whisper_subtitles.py"
    - "scripts/generate_voiceover_f5.py"
    - "11_AUDIO/EP03_audio_timings.json"

lifecycle:
  status: approved
  created_by: AGENT-00
  created_at: 2026-09-18T10:14:00Z
  updated_at: 2026-09-18T10:14:00Z

provenance:
  parent_artifacts:
    - "file:///mnt/AI/ag/Campaign/13_CAMPAIGNS/QURAN-COMEBACK-CAMPAIGN-001.md"
    - "file:///mnt/AI/ag/Campaign/Brand_Campaign.md"
    - "file:///mnt/AI/ag/Campaign/Artifact_Schema.md"

verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_interim_policy

storage:
  repository: huurs-studio
  path: 13_CAMPAIGNS/
  filename: SUBTITLE_SYNCHRONIZATION_ROADMAP.md
---

# Engineering Roadmap: Full-Catalog Subtitle Synchronization & Islamic QA Audit (`CAMPAIGN-SUBTITLE-ROADMAP-001`)

**Project:** Huurs Studio - *Come Back to the Qur'an*  
**Interim Status:** Closed captions **disabled by default** (`CC OFF`) on video players. Curated Deaf & Hard-of-Hearing Auditory Text active below every video.  
**Target Completion:** Full 40-Episode Catalog Verification  

---

## 1. Executive Summary & Root Cause Analysis

Across user testing of the 40-episode catalog in `theater.html`, multiple episodes exhibited subtitle and scene transition desynchronization against spoken voiceover.

### Key Root Causes Identified (from EP03 Diagnosis):
1. **Static Video Scene Durations vs. Dynamic Narration Cadence:**
   - Early assembly scripts used hardcoded scene durations (e.g., 27.5s, 57s), whereas neural voice generation (F5-TTS) varies slightly based on phoneme speed and contemplative pauses. This caused scene cuts to drift up to 3-7 seconds away from section boundaries.
2. **Phonetic ASR Mishearings of Islamic & Arabic Terms:**
   - Automated Whisper speech recognition phonetically transcribed Arabic names and terms into English homophones when not constrained by domain vocabulary (e.g., *"Imam at-Tirmidhi"* transcribed as *"a marmot, Tirmidhi"*; *"Fa-innī Qarīb"* transcribed as *"Fa, in kaw"*; *"haya'"* transcribed as *"hare"*).
3. **Reference Voice Transcripts in Voice Cloning:**
   - In F5-TTS, any discrepancy between the reference audio file and reference prompt text can cause prompt bleed into subsequent generation chunks.

### Immediate Interim Remediation (Implemented):
- Subtitles are **disabled by default** across all video players (`<track>` default attribute removed).
- The CC button on `theater.html` defaults to **`CC OFF`** (unselected).
- The comprehensive, timestamped **Curated Auditory Text & Soundscape** is prominently featured below each video, ensuring complete accessibility for Deaf and Hard-of-Hearing viewers without exposure to unverified caption timing.

---

## 2. Proven Technical Solution Architecture (The EP03 Standard)

Episode 3 was successfully overhauled to establish the gold standard pipeline:
```text
[08_SCRIPTS] Markdown Script with exact ayah citations
       ↓
[scripts/generate_voiceover_f5.py] (with verified reference audio/text)
       ↓
[11_AUDIO/EPXX_audio.mp3] Master Voiceover (-14 LUFS, 48kHz)
       +
[11_AUDIO/EPXX_audio_timings.json] Exact section duration contract
       ↓
[scripts/assemble_epXX_full_master.py] (dynamic duration-based assembly via minterpolate)
       ↓
[10_VIDEO/renders/QURAN-COMEBACK-EPXX-FULL-MASTER.mp4] 100% synchronized scene cuts
       ↓
[scripts/generate_whisper_subtitles.py] (faster-whisper on GPU + Islamic domain sanitizer)
       ↓
[10_VIDEO/captions/EPXX_subtitles.vtt] Frame-accurate cues (< 2 lines, no em dashes)
       ↓
[AGENT-15 / Human Review] Islamic terminology verification
```

---

## 3. Four-Phase Execution Roadmap

```mermaid
gantt
    title Catalog Subtitle & Audio Realignment Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1: Timing Contracts
    Generate audio_timings.json (EP01-EP10)       :active, p1_1, 2026-09-19, 2d
    Generate audio_timings.json (EP11-EP40)       :p1_2, after p1_1, 3d
    section Phase 2: Master Video Re-Assembly
    Dynamic assembly script overhaul (EP01-EP10)  :p2_1, after p1_1, 3d
    Dynamic assembly script overhaul (EP11-EP40)  :p2_2, after p2_1, 4d
    section Phase 3: Whisper Alignment & Sanitization
    GPU batch forced alignment (EP01-EP40)        :p3_1, after p2_2, 2d
    Domain dictionary expansion                   :p3_2, after p3_1, 1d
    section Phase 4: QA Gate & Full Re-Enablement
    Islamic QA audit (AGENT-15 + Human Gate)      :p4_1, after p3_2, 3d
    Re-enable CC ON button by default in Theater  :milestone, m1, after p4_1, 0d
```

### Phase 1: Audio Timing Contracts & Reference Voice Hygiene
- [x] **EP03:** Verified and generated `11_AUDIO/EP03_audio_timings.json`.
- [ ] **Season 1 (EP01-EP10):** Run timing extraction on master audio files; verify zero prompt bleed.
- [ ] **Season 2 (EP11-EP20):** Extract section boundaries and verify against script sections.
- [ ] **Season 3 (EP21-EP30):** Extract section boundaries and verify against script sections.
- [ ] **Season 4 (EP31-EP40):** Extract section boundaries and verify against script sections.

### Phase 2: Dynamic Video Assembly Script Overhaul
- Standardize all `assemble_epXX_full_master.py` scripts to:
  - Dynamically load `11_AUDIO/EPXX_audio_timings.json`.
  - Use `minterpolate` to gracefully stretch background clips to section timestamps.
  - Export both 16:9 master and 9:16 short cuts with synchronized chapter transitions.

### Phase 3: Whisper Forced-Alignment & Domain Sanitization
- Run `/mnt/AI/ag/Campaign/.venv_f5/bin/python scripts/generate_whisper_subtitles.py --all`.
- Expand `DOMAIN_CORRECTIONS` in `generate_whisper_subtitles.py` for all 40 episodes:
  - Surah names (*Al-Baqarah, Ali 'Imran, An-Nisa, Al-Ma'idah, Al-An'am...*).
  - Scholar attributions (*Ibn Kathir, Al-Tabari, Al-Qurtubi, Al-Sa'di, Imam at-Tirmidhi, Sahih al-Bukhari*).
  - Key Islamic concepts (*taqwa, hudan, haya', tadabbur, dhikr, sabr*).
- Verify zero em dashes (`—`) per Antislop Rule R-02.

### Phase 4: Islamic QA Gate & Catalog-Wide CC Re-Activation
- Conduct claim-level review of each `.vtt` file against the approved `08_SCRIPTS/` markdown text.
- Re-run `scripts/build_video_theater_data.py` to synchronize all manifests.
- **Milestone Gate:** Once all 40 episodes pass acoustic alignment and textual accuracy, change `btnCcToggle` default state back to active `CC ON` in `theater.html`.

---

## 4. Episode Status Tracker (Catalog Progress)

| Episode | Title | Audio Master | Video Assembly | Whisper Subtitles | QA Status | Active CC Mode |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **EP01** | You Don't Need Another Islamic Video | Verified | 38.5s Pilot Cut | Aligned (37.3s) | Passed | OFF (Default) |
| **EP02** | What Is the Qur'an Actually For? | Verified | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP03** | Allah Is Closer Than You Think | Gold Standard | Dynamic Cuts | Gold Standard | Passed | OFF (Default) |
| **EP04** | What If You've Been Away From Allah? | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP05** | When Life Becomes Heavy | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP06** | The Most Important Dua You Say Every Day | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP07** | Why Does Allah Ask Us to Read Slowly? | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP08** | A Qur'an Routine for Someone Who Has No Time | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP09** | The Surah That Explains Why You're Losing Focus | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP10** | 30 Days From Now, You Could Be Different | Master Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |
| **EP11-40**| Seasons 2-4 Master Episodes | Masters Present | Static Cuts | Pending Realignment | In Queue | OFF (Default) |

---

## 5. Architectural Invariants During Interim Period

1. **Subtitles Off By Default:** Browsers must never auto-display subtitles on initial load.
2. **Text-First Accessibility:** The curated auditory text beneath the player remains the source of truth for deaf and hard-of-hearing users.
3. **No Burned Subtitles:** Visual masters must remain clean 1080p/720p footage without hardcoded burned text, allowing clean VTT track overlay once synchronized.
4. **Sunni Source Integrity:** Subtitle text must never distort sacred Qur'anic ayāt, hadith gradings, or scholarly names.
