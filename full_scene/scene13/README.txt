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

Editorial design (revised)
- Visual language now follows Scene 02: warm black backdrop, one gold accent, thin Cormorant type with Arabic sub-lines in Tahoma,
  text column on the left, one photo frame on the right, same sepia photo grade, one idea on screen at a time.
- Opening: "BACK TO THE SAME PHOTO", then the date of the photograph exactly as in Scene 01:
  15 OCTOBER 2026 · تاريخ نشر الصورة (the old tiny "THE BEGINNING / THE END" tag was removed).
- Montage: one photo + one big year at a time (2003, 2012, 2014, 2016, 2017 Nubia, 2018, 2021, 2022), cut on the narration's pauses.
  Photos are shown at their own aspect ratio (no heavy cropping). The old 9-card strip, heading and year row are gone.
- Statement ("not just a list of phones") now has the screen to itself instead of overlapping the montage.
- Years timeline 2003 -> 2026 (counter + rail), then "what we know / what we estimate", then the same opening photo returns
  with "2003 — 2026", holds in silence after the narration, and the end card fades in.
- Grain and dust were reduced (Scene 02 treatment); the custom cursor circle was removed.

Sound effects (same toolkit as Scenes 01-04, synthesized with Web Audio, independent of the narration WAV)
- Low bed under the title, thud + ticks on the date, rising swell into the montage, camera-shutter clicks on each photo,
  soft chimes on Nubia / know / estimate, year-counter ticks (2004-2026) with a thud on 2026, closing swell and a soft chime on the end card.
- The old continuous drone was replaced by these cue-based effects. M mutes them together with the narration.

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
