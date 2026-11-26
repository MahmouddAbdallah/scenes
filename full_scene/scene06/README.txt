CR7 — SCENE 06
===============

Open `scene06.html` directly in a modern desktop browser, or open `../full_scene.html` to play the documentary from Scene 01. The full documentary advances automatically from Scene 05 to Scene 06 when `scene05.wav` ends.

Controls
- Enter: start the WAV and visual timeline together
- R: restart the entire documentary when embedded in full_scene.html; reset this scene when opened on its own
- F: toggle fullscreen
- C: show/hide Arabic captions
- M: mute/unmute playback and synchronize mute state with the documentary player

Audio
- Uses the supplied `scene06.wav` directly.
- Source format: 41.020 seconds, mono PCM, 24 kHz, 16-bit.
- No trimming, re-encoding, speed change, gain processing, or extra audio track is applied to the WAV.
- Visual events and Arabic captions are driven by `audio.currentTime`.
- Synthesized sound effects (WebAudio, same toolkit and style as Scenes 01-05) play underneath the narration: low time-passing bed, year-counter ticks (2012 → 2014), 8 APRIL 2014 hit, match-card swell, score and scorer cues, rising swell + shutter on the photo reveal, phone push-in lock-on + pulse, pull-back sweep, context-panel tones, a model-not-identified tone, and a closing swell. They are generated in code, separate from the WAV, and each cue is timed from `audio.currentTime`. M mutes them together with the narration.

Visual sequence
- A Scene 05-style timeline advances from 2012 through 2013 to 2014, then reveals `8 APRIL 2014`.
- The match card presents Borussia Dortmund 2–0 Real Madrid, UEFA Champions League Quarter-Final, Second Leg, 8 April 2014.
- The scorer cards show Marco Reus (24', 37'). No goal is attributed to Cristiano Ronaldo.
- The match card dissolves into the exact local photograph at `../../assets/3.jpg`.
- The photograph first appears in a wide composition. During the line about Ronaldo using his phone, the camera makes one brief, controlled push toward the phone, holds the detail for a moment, then smoothly pulls back to the full photograph before the next narrative beat. The scene does not remain zoomed in.
- The focus brackets are recomputed every frame from the phone's measured box in the photo (x 247–301, y 116–211 of the 525×348 source), so they stay locked on the phone throughout the push-in, hold, and pull-back; the surroundings are dimmed slightly while they show. They disappear after the close-up. The push-in lands as the narration says "بيستخدم", holds through "موبايله", and eases back in the pause that follows. The model note appears only during the relevant narration; no phone brand or model is inferred.
- The photo file itself is never edited, replaced, or recreated.
- Scene 06 retains the project's 1920×1080 stage and responsive scaling, dark teal/black atmosphere, Cormorant Garamond display typography, gold accents, film grain, dust, Arabic captions, and keyboard controls.

Image and rights note
- The source project index lists `assets/3.jpg` as a Getty Images / Real Madrid photograph dated 8 April 2014 and marked rights-managed.
- Confirm the appropriate licence before public or commercial distribution. This scene does not grant or imply image licensing.
