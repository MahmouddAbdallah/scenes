# SCENE 08 — LIONEL MESSI | 91 GOALS · THE FOURTH BALLON D'OR

## Drop-in location

Place this folder at:

`leo/full_scene/scene08/`

The main file is `scene08.html`. The existing `full_scene.html` wrapper already routes Scene 07 to `scene08/scene08.html?autoplay=1` and routes Scene 08 to Scene 09 when it receives `CR7_SCENE_ENDED` with `scene: '08'`. No wrapper change is required.

## Playback

- Open `scene08.html` in Chrome or Edge and press **Enter**.
- In the full documentary wrapper, the page starts with `?autoplay=1`.
- **Enter** starts/replays, **R** resets, **F** toggles fullscreen, and **M** mutes/unmutes.
- **C** toggles the optional Egyptian-Arabic caption line.
- No visible playback controls are added.

## Voiceover is the master clock

Place the approved narration recording at:

`leo/full_scene/scene08/scene08.wav`

The HTML first tries the local WAV, then the matching public GitHub raw path. When the audio is available, every visual phase and timed sound cue is driven by the WAV's actual `currentTime`, normalized to this 32-second scene slot. If neither file is available, Enter starts a 32-second preview timeline with a restrained original WebAudio score and generated preview effects. The preview is **not** the spoken narration.

The cue points below are mapped to the 32-second project slot and the approved script in `leo/index.html`. The final WAV was not present in the project files available during this build, so the beat placements have not been verified against the exact syllables of the recorded take. Once `scene08.wav` is in place, listen through the narration and make any final micro-adjustments to `SOUND_CUES` and `CAPTIONS` in the script.

## Visual sequence · 32 seconds

1. **00:00–00:04.4 — The number.** Warm gold dial and an animated 7 → 9 → 91 reveal, anchored to **JANUARY–DECEMBER 2012**. The supporting line states that this is the full calendar year.
2. **00:04.4–00:08.35 — The split.** Two separate, clean stat panels: **79 — BARCELONA** and **12 — ARGENTINA**. Their labels explicitly say official club / national-team goals in 2012.
3. **00:08.35–00:14.75 — The year in motion.** Genuine 2012 archive photographs of Messi with Barcelona and Argentina; the large total **91** resolves beside the match imagery. Optional licensed clips are wired to `assets/barcelona-2012-highlights.mp4` and `assets/argentina-2012-highlights.mp4`; when present, each clip plays over its corresponding still during its part of the montage. The stills remain as fallbacks.
4. **00:14.75–00:20.35 — The fourth award.** Music ducks, the ceremony image is revealed with a soft gold-light pass, and the date line distinguishes the **2012 award** from the **7 January 2013 Zurich ceremony**.
5. **00:20.35–00:25.65 — Four in a row.** The archive cards light up one by one: **2009, 2010, 2011, 2012**, followed by **FOUR CONSECUTIVE BALLON D'OR AWARDS**.
6. **00:25.65–00:32 — The fourth one.** A final portrait holds with **THE FOURTH ONE** and **04 / 08**. The camera pulls back and the score falls away to make room for the difficult years that follow.

## Sound design

The narration WAV is the clock. Preview effects are intentionally restrained so they do not compete with the voice:

- Short, low impacts mark the opening number steps and the split totals.
- Crowd-like swells and ball impacts accent the 2012 montage.
- The score ducks before the award announcement; a brief near-silent pocket precedes the four-consecutive-years reveal.
- Soft applause and gold-toned notes support the award sequence.
- The final music level drops sharply during the pull-away, leaving the transition into Scene 09 clear.

The WebAudio layer is a timing / mix placeholder, not a licensed music or crowd recording. Replace it with cleared production audio for final publication if required.

## Image references and rights

`IMAGE_DOWNLOAD_LINKS.json` records the direct image URLs, source pages and credits used by the page. The images are remote references, not bundled assets. For stable playback, download approved copies into `assets/` and update the matching `src` values in `scene08.html`.

Several image references are editorial / copyrighted archive photographs (including L'Équipe, FC Barcelona and La Voz de Galicia). A publicly viewable URL does **not** grant reuse rights. Obtain permission or substitute properly licensed images before publishing or monetizing the documentary. The Argentina / Barcelona match photos should be cleared separately as well.

## Historical accuracy

- **91** is Messi's official-goal total for the **2012 calendar year**, not one club season.
- Breakdown: **79 for FC Barcelona + 12 for Argentina**.
- The fourth Ballon d'Or was awarded for the 2012 achievement at the Zurich ceremony on **7 January 2013**. The screen therefore uses “BALLON D'OR 2012” for the award edition and “07 JANUARY 2013” for the ceremony date.

## Technical notes

- Responsive 16:9 / desktop and mobile layout.
- Uses the established Messi documentary palette: warm black, deep brown, ivory, champagne gold, muted beige, with the same Cormorant Garamond / El Messiri / DM Sans / Alexandria font family.
- Sends `window.parent.postMessage({type:'CR7_SCENE_ENDED', scene:'08'}, '*')` at completion so the wrapper can continue to Scene 09.
- Sends / receives the `CR7_MUTE` message used by the wrapper.
