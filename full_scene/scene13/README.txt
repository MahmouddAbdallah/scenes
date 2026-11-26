CR7 — SCENE 13 · THE JOURNEY / FINAL CHAPTER
==============================================

Files
- scene13.html — standalone cinematic closing scene
- scene13.wav — original supplied narration, kept byte-for-byte unchanged

Playback
- Open `scene13.html` in a modern browser, preferably through a local web server.
- Press Enter to start audio and visuals together.
- R: restart the full documentary when embedded; reset this scene when standalone.
- F: fullscreen; C: Arabic captions; M: mute/unmute.
- The full documentary controller now advances automatically from Scene 12 to Scene 13.
- Scene 13 is the documentary endpoint and holds its final end card.

Editorial design
- Returns to the exact opening photograph in `../../assets/1.jpg`.
- Runs a chronological montage across 2003, 2012, 2014, 2016, 2017, 2018, 2021, 2022 and 2026.
- Reintroduces the emotional reflection, then separates documented appearances from model estimates.
- Returns to the opening photograph for the final line, holds it after narration ends, then reveals the final title card.
- A restrained original ambient tone is generated with Web Audio; it swells gently near the ending and fades to silence. It is independent of the narration WAV and follows the scene's audio clock.

Audio synchronization
- `scene13.wav` is 55.100 seconds, mono PCM, 24 kHz, 16-bit.
- The supplied narration WAV is used directly: no trimming, re-encoding, speed change, or processing.
- Every visual state and caption is evaluated against `audio.currentTime`, so playback pauses/resumes without timeline drift.
- Caption and visual cue boundaries were placed against the WAV's detected pause/speech groups. These are editorial cue estimates; review once in the target browser/player for final word-level picture lock.

Images and rights
- The 2003, 2014 and 2016 images use the project's local assets.
- Other historical montage images load from the source URLs already documented in the preceding scene files. An internet connection is required for those remote images.
- If a remote image fails, its card remains as a dark visual placeholder; no unrelated replacement is inserted.
- Verify image permissions/licensing with the respective publishers and rights holders before public or commercial distribution.
