---
artifact:
  artifact_id: QURAN-COMEBACK-AUDIO-038
  artifact_type: audio_specification
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-6
  title: "Episode 38 Audio Specification: The Art of Returning"
  description: "Acoustic engineering directive for Episode 38 (Surah Sad). F5-TTS zero-shot voice cloning, EBU R128 mastering, halal nature foley layers, and Zero Music Policy."
  topic: "Surah Sad Audio, F5-TTS Synthesis, Halal Nature Foley, EBU R128 Mastering"
  target_lufs: -14.0
  target_true_peak: -1.0
  sample_rate_hz: 48000
  channels: mono
lifecycle:
  status: approved
  created_by: AGENT-11
  created_at: 2026-09-18T02:37:00Z
verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_gate_02
storage:
  repository: huurs-studio
  path: 11_AUDIO/
  filename: QURAN-COMEBACK-AUDIO-038.md
---

# Episode 38 Audio Specification (`QURAN-COMEBACK-AUDIO-038`)

**Campaign:** Come Back to the Qur'an (Season 6)  
**Surah:** 38 (*Sad*)  
**Lead Audio Engineer:** `AGENT-11` (Huurs Studio Sound Directorate)  
**Master Audio File:** `11_AUDIO/EP38_audio.mp3`  
**Timings JSON:** `11_AUDIO/EP38_audio_timings.json`  

---

## 1. Acoustic Profile & Timbre Architecture

- **Narrator Profile:** Huurs Canonical English Narrator (Timbre cloned via F5-TTS from `huurs_narrator_ep02.wav`).
- **Cadence & Speed:** `0.88x` unhurried speed. Contemplative silence cushions: 0.85s between sentences, 1.25s between thematic paragraphs, 2.0s between major sections.
- **Mastering Standard:** EBU R128 (-14.0 LUFS Integrated Loudness, $\pm 0.5$ LUFS tolerance, Maximum True Peak $-1.0$ dBTP).

---

## 2. Halal Foley Atmosphere Bed (Zero Music Mandate)

| Section | Narrative Theme | Primary Foley Layer | Volume / Filtering |
|:---|:---|:---|:---|
| **Sec 1** | Mountain Choirs of Dawud | Resonant mountain waterfall roar, distant bird wings | -24 dBFS, warm high-shelf cut |
| **Sec 2** | Sunset Inspection of Steeds | Soft golden evening breeze, quiet plains atmosphere | -26 dBFS, low rumble filtered |
| **Sec 3** | Cooling Spring of Ayyub | Crisp freshwater stream bubbling, gentle water droplets | -25 dBFS, smooth presence band |
| **Sec 4** | Clay & Divine Breath | Subtle earthen desert wind, warm dry atmosphere | -23 dBFS, natural stereo presence |
| **Sec 5** | Universal Reminder | Quiet study room silence, delicate paper page turn | -27 dBFS, tranquil natural decay |

---

## 3. Engineering & Delivery Protocol

- **Zero Musical Instruments:** 100% compliant with Sunni Islamic guidelines and Huurs Studio Brand Architecture.
- **Murattal Integration:** Recited verses articulated cleanly with proper tajweed, seated comfortably in the acoustic mix.
