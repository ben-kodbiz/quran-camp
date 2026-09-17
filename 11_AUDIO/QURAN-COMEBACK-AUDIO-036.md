---
artifact:
  artifact_id: QURAN-COMEBACK-AUDIO-036
  artifact_type: audio_specification
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-6
  title: "Episode 36 Audio Specification: The Pulse of Resurrection"
  description: "Acoustic engineering directive for Episode 36 (Surah Ya-Sin). F5-TTS zero-shot voice cloning, EBU R128 mastering, halal nature foley layers, and Zero Music Policy."
  topic: "Surah Ya-Sin Audio, F5-TTS Synthesis, Halal Nature Foley, EBU R128 Mastering"
  target_lufs: -14.0
  target_true_peak: -1.0
  sample_rate_hz: 48000
  channels: mono
lifecycle:
  status: approved
  created_by: AGENT-11
  created_at: 2026-09-17T14:10:00Z
verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_gate_02
storage:
  repository: huurs-studio
  path: 11_AUDIO/
  filename: QURAN-COMEBACK-AUDIO-036.md
---

# Episode 36 Audio Specification (`QURAN-COMEBACK-AUDIO-036`)

**Campaign:** Come Back to the Qur'an (Season 6 Premiere)  
**Surah:** 36 (*Ya-Sin*)  
**Lead Audio Engineer:** `AGENT-11` (Huurs Studio Sound Directorate)  
**Master Audio File:** `11_AUDIO/EP36_audio.mp3`  
**Timings JSON:** `11_AUDIO/EP36_audio_timings.json`  

---

## 1. Acoustic Profile & Timbre Architecture

- **Narrator Profile:** Huurs Canonical English Narrator (Timbre cloned via F5-TTS from `huurs_narrator_ep02.wav`).
- **Cadence & Speed:** `0.88x` unhurried speed. Contemplative silence cushions: 0.85s between sentences, 1.25s between thematic paragraphs, 2.0s between major sections.
- **Mastering Standard:** EBU R128 (-14.0 LUFS Integrated Loudness, $\pm 0.5$ LUFS tolerance, Maximum True Peak $-1.0$ dBTP).

---

## 2. Halal Foley Atmosphere Bed (Zero Music Mandate)

| Section | Narrative Theme | Primary Foley Layer | Volume / Filtering |
|:---|:---|:---|:---|
| **Sec 1** | Revival of Dead Land | Light desert morning breeze across stone trail | -24 dBFS, warm high-shelf cut |
| **Sec 2** | Symmetry of Created Pairs | Serene forest pool water ripples, distant morning birds | -26 dBFS, low rumble filtered |
| **Sec 3** | Appointed Solar Course | Deep space celestial hum, cosmic resonance | -25 dBFS, smooth high-pass |
| **Sec 4** | Ships of Continuity | Distant ocean swells, creaking wooden timber | -23 dBFS, natural stereo presence |
| **Sec 5** | Sovereign Decree of Kun | Stone alcove quiet, subtle parchment leaf rustle | -27 dBFS, tranquil natural decay |

---

## 3. Engineering & Delivery Protocol

- **Zero Musical Instruments:** 100% compliant with Sunni Islamic guidelines and Huurs Studio Brand Architecture.
- **Murattal Integration:** Recited verses articulated cleanly with proper tajweed, seated comfortably in the acoustic mix.
