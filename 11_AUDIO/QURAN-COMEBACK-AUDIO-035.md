---
artifact:
  artifact_id: QURAN-COMEBACK-AUDIO-035
  artifact_type: audio_specification
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-5
  title: "Episode 35 Audio Specification: The Architecture of Creation"
  description: "Acoustic engineering directive for Episode 35 (Surah Fatir). F5-TTS zero-shot voice cloning, EBU R128 mastering, halal nature foley layers, and Zero Music Policy."
  topic: "Surah Fatir Audio, F5-TTS Synthesis, Halal Nature Foley, EBU R128 Mastering"
  target_lufs: -14.0
  target_true_peak: -1.0
  sample_rate_hz: 48000
  channels: mono
lifecycle:
  status: approved
  created_by: AGENT-11
  created_at: 2026-09-17T14:00:00Z
verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_gate_02
storage:
  repository: huurs-studio
  path: 11_AUDIO/
  filename: QURAN-COMEBACK-AUDIO-035.md
---

# Episode 35 Audio Specification (`QURAN-COMEBACK-AUDIO-035`)

**Campaign:** Come Back to the Qur'an (Season 5 Finale)  
**Surah:** 35 (*Fatir* — The Originator)  
**Lead Audio Engineer:** `AGENT-11` (Huurs Studio Sound Directorate)  
**Master Audio File:** `11_AUDIO/EP35_audio.mp3`  
**Timings JSON:** `11_AUDIO/EP35_audio_timings.json`  

---

## 1. Acoustic Profile & Timbre Architecture

- **Narrator Profile:** Huurs Canonical English Narrator (Timbre cloned via F5-TTS from `huurs_narrator_ep02.wav`).
- **Cadence & Speed:** `0.88x` unhurried speed. Contemplative silence cushions: 0.85s between sentences, 1.25s between thematic paragraphs, 2.0s between major sections.
- **Mastering Standard:** EBU R128 (-14.0 LUFS Integrated Loudness, $\pm 0.5$ LUFS tolerance, Maximum True Peak $-1.0$ dBTP).

---

## 2. Halal Foley Atmosphere Bed (Zero Music Mandate)

| Section | Narrative Theme | Primary Foley Layer | Volume / Filtering |
|:---|:---|:---|:---|
| **Sec 1** | Winds of Resurrection | Rolling sea mist, ocean breeze, distant surf | -24 dBFS, warm high-shelf cut |
| **Sec 2** | Ascent of Pure Speech | Rustling olive grove canopy, gentle breeze | -26 dBFS, low rumble filtered |
| **Sec 3** | Contrasting Waters | Flowing fresh river stream meeting sea swell | -22 dBFS, natural stereo presence |
| **Sec 4** | Multicolored Mountains | High-altitude mountain wind, loose shale quiet | -25 dBFS, wide spatial stereo |
| **Sec 5** | Abode Where Fatigue Ceases | Serene secluded courtyard garden, gentle leaves | -27 dBFS, tranquil natural decay |

---

## 3. Engineering & Delivery Protocol

- **Zero Musical Instruments:** 100% compliant with Sunni Islamic guidelines and Huurs Studio Brand Architecture.
- **Murattal Integration:** Recited verses articulated cleanly with proper tajweed, seated comfortably in the acoustic mix.
