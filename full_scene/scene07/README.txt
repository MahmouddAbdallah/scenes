CR7 DOCUMENTARY — SCENE 07
===========================

Open `scene07.html` in a modern desktop browser. Keep this file beside:
- `scene07.wav`
- `assets/4.jpg` (the main AFP / Getty archive photograph)
- `assets/images.jpg` (Ronaldo with the Euro 2016 trophy)
- `assets/portugal-flag.svg`

A local web server is recommended if the browser restricts local audio playback.

PLAYBACK / REVIEW
- The bottom playback-control bar has been removed for a clean cinematic frame.
- Press Enter to play / pause immediately (the centre play symbol is also clickable).
- Press Space to play / pause when the page itself has focus.
- Press R to restart, F for fullscreen, and C to toggle phrase-synced Arabic captions.
- Press M to mute / unmute the narration and the sound effects together (synchronised with the documentary player).
- `?autoplay=1` starts the scene automatically and the scene tells the documentary player when it ends, so full_scene.html moves on to Scene 08.

AUDIO SYNCHRONIZATION
- `scene07.wav` is the original, unchanged narration.
- Its `currentTime` is the single master clock for every visual transition, map animation, photo dissolve, and title reveal.
- No extra music, voice processing, trimming, or replacement audio has been added.
- Synthesized sound effects (WebAudio, same toolkit and style as Scenes 01-06) play underneath the narration: low time-passing bed, 2014 → 2016 ticks and chime, swell + hit on the training-camp slate, flag tick, camera flash + shutter on the photo reveal, map-card whoosh, route-trace tone and Paris pin ping, warm shimmer on the trophy photo, pull-back + soft thud on the return to the original photo, a model-not-identified tone, and a closing note. They are generated in code, separate from the WAV, and each cue is timed from `voice.currentTime`.
- The visual cues are mapped to the supplied narration text and the pauses in the supplied WAV.

VISUAL CUE MAP
- 00:00–00:04 — restrained 2014 → 2016 time transition.
- 00:04–00:09 — Portugal training-camp title and the Arabic line:
  `قبل نهائي يورو 2016 بأيام`
- Around 00:10 — camera-flash transition into the original archive photograph, beginning with the AFP sentence.
- Around 00:15 — Marcoussis appears beside the primary photograph.
- 00:16–00:19 — animated route from Marcoussis to Paris.
- Around 00:19.5 — Ronaldo with the Euro 2016 trophy takes focus during:
  `وكان وقتها على بُعد أيام من واحدة من أهم لحظات مشواره الدولي`
- Around 00:27.4 — dissolve back to the original 4.jpg photograph as:
  `الصورة بتورّينا جانب عادي...`
  begins; the original image remains for the rest of the scene.
- Final seconds — subtle `PHONE MODEL · NOT IDENTIFIED` note.

STYLE
- Follows Scene 02's warm archival palette, restrained gold typography, soft vignetting, gentle camera movement, subtle dust and grain.
- The map is deliberately placed beside the main photograph, not over it.
- The flash now has a matching soft shutter click (cue at 9.92s).

IMAGE / RIGHTS NOTES
- The supplied project identifies `4.jpg` as the AFP / Getty image dated 7 July 2016 and marked rights-managed / editorial use only.
- Check the applicable image licence before publishing or monetizing the finished video.
- The trophy photograph was supplied in the project archive; verify its source and reuse rights separately.

The supplied WAV and original image files are preserved without modification.
