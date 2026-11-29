# SCENE 09 — LIONEL MESSI | THE PAUSE BEFORE THE COMEBACK

## Drop-in location
Copy this folder to:

`leo/full_scene/scene09/`

The main file is `scene09.html`. The existing `full_scene.html` wrapper already contains a route to `scene09/scene09.html?autoplay=1`, and Scene 08 already hands off with `CR7_SCENE_ENDED` / `scene: '08'`. This scene sends `CR7_SCENE_ENDED` / `scene: '09'` at completion, so no wrapper edit is required.

## Playback
- Open `scene09.html` in Chrome or Edge and press **Enter**.
- In the full documentary wrapper, it starts with `?autoplay=1`.
- **Enter** starts/replays, **R** resets, **F** toggles fullscreen, and **M** mutes/unmutes.
- **C** toggles Egyptian-Arabic captions.
- No visible playback controls are added.

## Voiceover is the master clock
Place the approved narration WAV at:

`leo/full_scene/scene09/scene09.wav`

The page tries the local WAV first, then the public GitHub raw path:

`https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/leo/full_scene/scene09/scene09.wav`

When available, the WAV's actual `currentTime` is normalized to the 32-second scene slot and drives every visual phase and sound cue. If the WAV is absent or cannot be played, Enter starts a 32-second preview with original WebAudio placeholder score and cue sounds. That preview is not the spoken narration. Word-level alignment can only be confirmed against the final recorded `scene09.wav`; the timing below is the edit map for that recording.

## Visual sequence · 32 seconds
1. **00:00–00:03.95 — Four in a row, then the pause.** Messi's fourth Ballon d'Or archive portrait holds while the years 2009, 2010, 2011 and 2012 appear. The image gradually loses saturation and light; no dramatic trophy flash.
2. **00:03.95–00:08.55 — The annual award moves on.** Two authentic Cristiano Ronaldo Ballon d'Or archive portraits appear in separate year cards: **2013 — CRISTIANO RONALDO** and **2014 — CRISTIANO RONALDO**. The small lines show the actual ceremony dates in 2014 and 2015; the award editions remain 2013 and 2014.
3. **00:08.55–00:13.50 — Recovery.** Low-saturation archival rehabilitation / return-to-training images of Messi from late 2013. Slow camera push and restrained cuts; the scene stays reflective, not tragic.
4. **00:13.50–00:21.75 — Brazil 2014 final.** Messi in Argentina action, then Germany's decisive celebration. The title reads **WORLD CUP FINAL / ARGENTINA vs GERMANY / 2014**. The final score resolves to **GERMANY 1–0 ARGENTINA**, after extra time; the crowd is deliberately distant and gradually ducks away.
5. **00:21.75–00:27.15 — The tournament award.** Messi receiving the **adidas Golden Ball — Best Player, 2014 FIFA World Cup**. This section deliberately uses neutral blue-grey/ivory grading and no gold shimmer, to distinguish the World Cup tournament award from France Football's annual Ballon d'Or.
6. **00:27.15–00:32 — Handoff to 2015.** The image warms from muted grey to champagne gold and reveals Messi in Barcelona colours with **2015 — THE COMEBACK**, setting up Scene 10.

## Sound design
- Narration remains the master track; the music and SFX are mixed quietly beneath it.
- Opening: one restrained low impact and a soft reverse-air transition.
- 2013/2014: two soft year accents, not stadium hits.
- Recovery: subdued filtered room-tone / low pad, with longer visual holds.
- Before the final: one deep, breath-like filtered noise cue; the stadium layer begins far away and is progressively lowered during the loss beat.
- Golden Ball: no metallic gold sweep or trophy-glitter sound; a neutral, quiet tonal bed and soft applause only.
- Final handoff: the score opens into a gentle hopeful chord, then falls away to leave the next scene clean.

The WebAudio cues are original preview placeholders, not licensed crowd recordings or a licensed music track. Replace them with cleared production audio for final release if required.

## Historical notes
- Messi's late-2013 left hamstring injury required a six-to-eight-week absence; he completed staged recovery work in Argentina before returning to full competition. The images used here are archive references for recovery training.
- Germany defeated Argentina **1–0 after extra time** in the 2014 FIFA World Cup final on **13 July 2014** at the Maracanã; Mario Götze scored in the 113th minute.
- Messi received the **adidas Golden Ball** as the best player of the 2014 FIFA World Cup. It is not the annual France Football Ballon d'Or.
- The 2013 and 2014 annual FIFA Ballon d'Or awards were won by Cristiano Ronaldo; their ceremonies took place on 13 January 2014 and 12 January 2015 respectively.

## Image references and rights
See `IMAGE_DOWNLOAD_LINKS.json` for source pages, direct image references and credits. These are remote references, not bundled images. Some are commercial/editorial photographs; public visibility does not grant reuse rights. Obtain permission or substitute cleared images before publication or monetization. Optional licensed video inserts may be placed in `assets/` and wired into the page if desired; the still-image treatment remains as the fallback.

## Technical notes
- Responsive, full-screen 16:9 composition with mobile layout.
- Uses the established warm-black, ivory, champagne-gold palette and the Cormorant Garamond / El Messiri / DM Sans / Alexandria font family.
- Sends `window.parent.postMessage({type:'CR7_SCENE_ENDED', scene:'09'}, '*')` at completion.
- Sends / receives the `CR7_MUTE` message used by the wrapper.
