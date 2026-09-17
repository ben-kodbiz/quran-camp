---
artifact:
  artifact_id: QURAN-COMEBACK-AUDIO-040
  artifact_type: audio_specification
  artifact_version: 1.0.0
  project_id: HUURS-QURAN
  campaign_id: COME-BACK-TO-QURAN-SEASON-6
  title: "Episode 40 Audio Specification: The Architecture of Divine Grace"
  description: "Acoustic engineering directive for Episode 40 (Surah Ghafir). F5-TTS zero-shot voice cloning, EBU R128 mastering, halal nature foley layers, and Zero Music Policy."
  topic: "Surah Ghafir Audio, F5-TTS Synthesis, Halal Nature Foley, EBU R128 Mastering"
  target_lufs: -14.0
  target_true_peak: -1.0
  sample_rate_hz: 48000
  channels: mono
lifecycle:
  status: approved
  created_by: AGENT-11
  created_at: 2026-09-18T03:12:00Z
verification:
  verification_status: verified
  verified_by: AGENT-03
  qa_status: passed
  human_review_status: approved_gate_02
storage:
  repository: huurs-studio
  path: 11_AUDIO/
  filename: QURAN-COMEBACK-AUDIO-040.md
---

# Episode 40 Audio Specification (`QURAN-COMEBACK-AUDIO-040`)

**Campaign:** Come Back to the Qur'an (Season 6 Finale)  
**Surah:** 40 (*Ghafir*)  
**Lead Audio Engineer:** `AGENT-11` (Huurs Studio Sound Directorate)  
**Master Audio File:** `11_AUDIO/EP40_audio.mp3`  
**Timings JSON:** `11_AUDIO/EP40_audio_timings.json`  

---

## 1. Acoustic Profile & Timbre Architecture

- **Narrator Profile:** Huurs Canonical English Narrator (Timbre cloned via F5-TTS from `huurs_narrator_ep02.wav`).
- **Cadence & Speed:** `0.88x` unhurried speed. Contemplative silence cushions: 0.85s between sentences, 1.25s between thematic paragraphs, 2.0s between major sections.
- **Mastering Standard:** EBU R128 (-14.0 LUFS Integrated Loudness, $\pm 0.5$ LUFS tolerance, Maximum True Peak $-1.0$ dBTP).

---

## 2. Halal Foley Atmosphere Bed (Zero Music Mandate)

| Section | Narrative Theme | Primary Foley Layer | Volume / Filtering |
|:---|:---|:---|:---|
| **Sec 1** | Five Sovereign Attributes | Rain trickling on carved stone basin, delicate water ripples | -24 dBFS, warm high-shelf cut |
| **Sec 2** | Provision from Sky Vault | Gentle highland wind, soft cloud breeze | -26 dBFS, low rumble filtered |
| **Sec 3** | Deceitful Glance & Chest | Deep forest pond stillness, subtle underwater resonance | -25 dBFS, smooth presence band |
| **Sec 4** | Cosmos Eclipsing Pride | Alpine mountain wind, high altitude crisp atmosphere | -23 dBFS, natural stereo presence |
| **Sec 5** | Resting Place & Beautiful Form | River valley water current, morning bird song (distant, natural) | -27 dBFS, tranquil natural decay |

---

## 3. Engineering & Delivery Protocol

- **Inference Hardware:** NVIDIA GeForce RTX 3060 12GB (Local zero-cost generation).
- **Master Normalization:** Single-pass FFmpeg `loudnorm=I=-14:TP=-1.0:LRA=7`.
- **SRT/VTT Export:** Decoupled subtitle tracks generated with zero burned-in visual text.
