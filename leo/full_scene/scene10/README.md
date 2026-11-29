# SCENE 10 — LIONEL MESSI | THE COMEBACK · THE FIFTH BALLON D'OR

## Drop-in location
Copy this `scene10/` folder into:

`leo/full_scene/scene10/`

The main file is `scene10.html`. The existing `full_scene.html` wrapper already has a Scene 10 route (`scene10/scene10.html?autoplay=1`). This page sends `CR7_SCENE_ENDED` with `scene: '10'` at completion, so the next scene can start without changing the wrapper.

## Playback
- Open `scene10.html` in Chrome or Edge and press **Enter**.
- In the documentary wrapper it starts through `?autoplay=1`.
- **Enter** starts/replays, **R** resets, **F** toggles fullscreen, **M** mutes/unmutes, and **C** toggles Egyptian-Arabic captions.
- No visible transport controls are added to the cinematic frame.

## Duration and narration sync
The storyboard slot is **04:27–04:58 (31 seconds)**.

Place the approved narration recording at:

`leo/full_scene/scene10/scene10.wav`

The local WAV is attempted first; the page then tries the matching repository raw URL. When the WAV is available and playable, its `currentTime` becomes the master clock. Every visual phase, caption and sound cue follows that clock, normalized to the 31-second scene slot. If the WAV is unavailable, the page runs a 31-second visual/audio preview with an original synthesized score and placeholder sound cues.

**Important:** `scene10.wav` was not present in the supplied project files when this scene was built. The timing below follows the storyboard's 31-second slot and narration sequence, but word-level/frame-accurate alignment must be checked against the final approved WAV before export. The preview is not the spoken narration.

## Visual timeline · 31 seconds

| Scene time | Beat | Visual / on-screen text |
|---|---|---|
| 00:00–00:03.15 | The return | Begin with Messi after the 2014 World Cup final loss; dissolve into his 2015 Barcelona action image. **THE COMEBACK / 2015** |
| 00:03.15–00:09.45 | The treble | Three fast, distinct title beats: **LA LIGA**, **COPA DEL REY**, **UEFA CHAMPIONS LEAGUE**. Resolve into **THE TREBLE / 2014–15**. |
| 00:09.45–00:15.15 | The front three | Real 2015 MSN trio photograph, with **MESSI – SUÁREZ – NEYMAR / THE ICONIC TRIO**. |
| 00:15.15–00:20.55 | Decisive moments | Messi's famous dribble past Jérôme Boateng in the 2015 Champions League semi-final. |
| 00:20.55–00:27.10 | Fifth Ballon d'Or | Transition to the ceremony, show **JANUARY 2016**, then **BALLON D'OR 2015 / 5-TIME WINNER**. The support line shows the actual ceremony date: **11 JANUARY 2016 · ZURICH**. |
| 00:27.10–00:31.00 | Count and handoff | Resolve to the exact count **5 OUT OF 8**, over the authentic FC Barcelona archive photograph of Messi with five Ballon d’Or trophies. Five small gold markers reinforce the count. Then move the year rail **2015 → 2016 → 2017 → 2018** and hold on the next chapter. |

## Sound design
The HTML includes an original WebAudio preview bed (low sports-documentary pulse), three rising trophy impacts, a synthetic crowd swell at the Champions League beat, a transition whoosh, and a synthesized applause-like layer at the award reveal. The effects are locked to the same scene clock as the narration. They are **preview sound design**, not authentic stadium or ceremony recordings. For final publication, replace them with properly licensed stadium crowd, cup-lift and ceremony-applause recordings, retaining the existing cue positions and voice-first mix.

## Optional real video inserts
The page has high-resolution archival stills as fallbacks so the scene remains viewable immediately. To use moving footage, export cleared/licensed clips and place them in `assets/` with these exact names. The HTML already has muted, inline video layers for these paths; each clip automatically takes over from its still-image fallback during the matching beat when the file is present:

- `assets/la-liga-champions-2015.mp4`
- `assets/copa-del-rey-2015.mp4`
- `assets/champions-league-final-lift-2015.mp4`
- `assets/msn-build-up-2015.mp4`
- `assets/messi-boateng-2015.mp4`
- `assets/ballon-dor-2015-ceremony.mp4`

The official FC Barcelona Champions League final highlights are a useful reference for the real 2015 final and trophy lift: https://www.youtube.com/watch?v=ftecBmF1vH4

## Image references and rights
The HTML loads archive stills from their source hosts; it does not bundle copyrighted images. Verify that you have permission to use each editorial / club image in a public or commercial upload, and download licensed copies to `assets/` for stable playback.

- **2014 final / opening loss:** Agência Brasil, “Lionel Messi in tears after the final”, Wikimedia Commons, CC BY 3.0 Brazil. Source page: https://commons.wikimedia.org/wiki/File:Lionel_Messi_in_tears_after_the_final.jpg . Credit the photographer/agency and retain the CC BY attribution when reusing this still.
- **Barcelona 2015 title / treble visual:** LALIGA official celebration image: https://assets.laliga.com/assets/2020/01/22/xlarge/2cf4c2758223214344bar-dep-966.jpeg . The LALIGA article identifies the image with the official 2014–15 league-title celebration; follow its credit/rights requirements.
- **Copa del Rey 2015:** De Morgen image reference: https://image.demorgen.be/58724341/feature-crop/1200/1200/circusact . Editorial image; confirm credit and rights.
- **Champions League treble celebration:** UEFA editorial image: https://editorial.uefa.com/resources/025b-0f0589e38eec-3f555634a1cc-1000/celebration_barcelona_.jpeg . Editorial image; confirm credit and rights.
- **MSN trio:** FC Barcelona official photo resource: https://www.fcbarcelona.com/photo-resources/2019/03/12/207b15e5-b752-4651-8818-66a3f2958a3b/ixfCoiAn.jpg?height=750&width=1200 . Official club archive still; verify reuse terms.
- **Messi vs Jérôme Boateng, 2015:** FOX Sports / Getty editorial image reference: https://statics.foxsports.com/www.foxsports.com/content/uploads/2020/02/679872cb-Messi-Boateng-Barcelona-Bayern.jpg . Editorial image; confirm credit and rights.
- **Fifth Ballon d'Or ceremony:** RTL image reference: https://images.rtl.fr/~c/770v513/rtl/www/1137277-lionel-messi-recevant-son-cinquieme-ballon-d-or-a-zurich-le-11-janvier-2016.jpg . Editorial image; confirm credit and rights.
- **Messi with all five Ballon d'Or trophies:** FC Barcelona official archive still: https://www.fcbarcelona.com/photo-resources/fcbarcelona/photo/2019/02/26/f47c8be0-4c97-4d2f-8273-8e1b49b622bd/iANcgZyW.jpg?height=750&width=1200 . Verify reuse terms.

## Historical date note
The award title is **FIFA Ballon d'Or 2015**. Messi received it at the ceremony in Zurich on **Monday, 11 January 2016**. The page keeps both dates visible so the award edition is not confused with the event date. The ceremony reveal is intentionally staged: first the music drops and the month card appears, then the Ballon d’Or title, then the fifth-win stamp and applause.

## Controls / handoff contract
`window.__scene10` exposes `start`, `reset`, `render`, and `duration` for local debugging. The page listens for the wrapper's `CR7_MUTE` message and posts its own `CR7_MUTE` state when M is pressed. On completion it emits:

`window.parent.postMessage({type: 'CR7_SCENE_ENDED', scene: '10'}, '*')`
