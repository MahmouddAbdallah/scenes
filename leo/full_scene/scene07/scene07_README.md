# SCENE 07 — LIONEL MESSI | THE THIRD BALLON D'OR

## Drop-in location
Place this folder at:

`leo/full_scene/scene07/`

The page is designed to run with the existing `full_scene.html` wrapper. The wrapper already routes Scene 06 to Scene 07 and Scene 07 to Scene 08 through the `CR7_SCENE_ENDED` message, so no wrapper change is required.

## Playback
- Open `scene07.html` in Chrome or Edge and press **Enter**.
- When loaded by the full documentary wrapper, it starts with `?autoplay=1`.
- **Enter** starts/replays, **R** resets, **F** toggles fullscreen, and **M** toggles mute.
- No visible playback controls are added; keyboard behavior follows the previous scenes.

## Voiceover and exact synchronization
The intended scene slot is **02:54–03:23 (29 seconds)**, as defined in the project's `index.html`.

Place the approved narration recording at:

`leo/full_scene/scene07/scene07.wav`

The narration WAV is the master clock. The visuals and sound cues follow the actual `voice.currentTime`, normalized to the 29-second scene slot. If the file is not present locally, the page tries the matching public GitHub raw path. If neither is available, it starts a 29-second preview clock with a restrained original WebAudio score and preview sound effects. That preview does **not** contain the spoken narration, and word-level sync must be checked against the final WAV before release.

## Visual sequence
1. Two previous gold awards establish continuity; the third arrives with **2011 — THE THIRD ONE**.
2. A single connected four-pass route plays on the pitch graphic, without jump cuts.
3. Messi's receiving, turn, dribble, and decision beats stay on one continuous visual treatment.
4. Wembley is identified as the **UEFA Champions League Final · 28 May 2011**. The goal card marks Messi's **54th-minute** goal and the final score **Barcelona 3–1 Manchester United**.
5. A soft gold-light sweep returns to the Ballon d'Or ceremony. The title remains **BALLON D'OR 2011 / 3-TIME WINNER**.
6. The three-award count resolves to **3 / 8**, then the years tick through 2009, 2010, 2011, and stop at **2012** to hand off to Scene 08.

## Historical date note
The award is the **2011 FIFA Ballon d'Or**, but the ceremony took place in Zurich on **9 January 2012**. The scene keeps the award year in the main title and shows the actual ceremony date in a small supporting line.

## Image assets and rights
The HTML currently uses remote image references. For stable playback, download cleared copies to `assets/` and update the corresponding image `src` values in `scene07.html`. The HTML also supports optional real video inserts; the static archive photos and connected passing-path graphic remain visible as fallbacks when the MP4s are not present.

- `messi-2011-match.jpg` — Lionel Messi in Barcelona action in 2011. Reference: Wikimedia Commons file, photographer M. Caimary, CC BY 2.0 (attribution required): https://commons.wikimedia.org/wiki/File:Lionel_Messi_2,_2011.jpg
- `wembley-messi-2011.jpg` — Barcelona official archive still showing Messi in the 2011 Wembley final. Reference: https://www.fcbarcelona.com/photo-resources/2020/05/22/8c95abd1-8b6a-4ab6-852e-b7bb27cd97db/7-Final-Champions-2011-min.jpg?height=2000&width=3200 . Copyright belongs to FC Barcelona / credited photographer; check permission for publication.
- `ballon-dor-2011-ceremony.jpg` — L'Équipe archive image reference already listed in the project's `index.html`. Copyright belongs to L'Équipe / credited photographer Mounic; check image metadata and obtain permission before publication. The source URL's filename contains a 2011 date string, while the official ceremony date was 9 January 2012, so verify the image's caption/date before final export.

## Sound design
The page time-codes connected pass impacts, a layered crowd-like preview swell at the goal, a ceremony applause preview, and music ducking during the award statement. These WebAudio sounds are placeholders for edit approval. For a final release, use cleared recorded assets where available and balance them against the supplied narration WAV. Keep the voiceover as the master clock and do not stretch individual SFX independently of the scene timeline.

Optional real-footage inserts (place only cleared/licensed clips at these exact paths):
- `assets/barcelona-2011-build-up.mp4` — a continuous 3–4 pass Barcelona possession sequence, ideally 5.3 seconds, trimmed without jump cuts.
- `assets/wembley-2011-goal.mp4` — the Wembley final build-up and Messi's 54th-minute goal, ideally 3–4 seconds.

Suggested local sound files if you want to replace the preview synthesis later:
- `assets/ball-pass-01.wav` through `assets/ball-pass-04.wav`
- `assets/wembley-crowd-goal.wav`
- `assets/ceremony-applause.wav`

## Technical notes
- Standalone responsive 16:9/desktop and mobile layout.
- Uses the same warm black, ivory, champagne-gold palette and font family as Scenes 05–06.
- Sends `window.parent.postMessage({type:'CR7_SCENE_ENDED', scene:'07'}, '*')` at completion.
- Sends/receives the `CR7_MUTE` message used by the wrapper.
