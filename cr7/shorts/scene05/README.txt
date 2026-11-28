CR7 — SCENE 05  (SHORTS 1080×1920 VERSION)
===============

This version is laid out for a 1080×1920 vertical stage. The stage scales to fit any window; for an exact 1080×1920 capture, open it in a 1080×1920 viewport (or phone / device-emulation mode) and record. Key content is kept above y≈1650 so the Shorts UI (title, buttons) does not cover it. Timing, narration and sound effects are unchanged.

Open `scene05.html` directly in a modern desktop browser, or use `full_scene.html` to play it automatically after Scene 04.

Controls
- Enter: start the WAV and visual timeline together
- R: restart the entire documentary when embedded in full_scene.html; reset this scene when opened on its own
- F: toggle fullscreen
- C: show/hide Arabic captions
- M: mute/unmute playback and synchronize mute state with the documentary player

Audio
- Uses the supplied `scene05.wav` directly.
- The source WAV is 38.220 seconds, mono PCM at 24 kHz. It is copied unchanged.
- No trimming, re-encoding, speed change, gain processing, or extra audio track is applied.
- Visual events and captions are driven by `audio.currentTime`.
- Synthesized sound effects (WebAudio, same toolkit and style as Scenes 01-04) play underneath the narration: low time-passing bed, year-counter ticks (2003 → 2012), rising swell + hit on the Real Madrid crest, photo reveal shutter, phone push-in lock-on + pulse, a camera-shutter click in the pause after "camera", evidence-card tones, and a closing swell on the publication date. They are generated in code, separate from the WAV, and each cue is timed from `audio.currentTime`. M mutes them together with the narration.
- The narration wording and scene metadata are grounded in the `phone_2012` scene entry in the root `index.html`.

Visual direction
- The timeline counts visibly from 2003 through each intervening year to 2012.
- A 2001-design Real Madrid crest is revealed at the spoken Real Madrid reference. The 2001 crest design is the version corresponding to the 2012 era.
- The camera zooms into the phone inside the original RTVE photograph itself, briefly holds on the detail, then zooms back out to the complete photograph. No separate phone image is substituted, and no phone model is named.
- Scene 05 uses a 1080×1920 vertical (YouTube Shorts / Reels / TikTok) stage instead of the 1920×1080 landscape stage used by Scene 04, with the same dark teal/black atmosphere, warm gold accents, Cormorant Garamond display type, film grain, and dust treatment as Scene 04.

Historical source and date distinction
- Original photo page: https://www.rtve.es/deportes/20120517/cristiano-ronaldo-deportista-mas-popular-redes-sociales/527757.shtml
- Original RTVE image URL as documented in the project index.html:
  https://img2.rtve.es/i/?i=https%3A%2F%2Fimg.rtve.es%2Fimagenes%2Fdelantero-portugues-del-real-madrid-cristiano-ronaldo-haciendo-foto-su-telefono-movil%2F1337256852259.jpg&w=1200
- Publication date: 17 May 2012.
- Capture date: not specified in the RTVE source / project record.
- Phone make and model: not identified; no model inference is shown.
- Crest source: Real Madrid CF 2001 crest SVG, distributed by Logos-Download:
  https://i.logos-download.com/5636/1249-0ed6bfb9ebfde4d48d1b655ad1cf3115.svg/Real_Madrid_CF_Logo_2001.svg?dl=

Asset availability
- The RTVE photo and crest are loaded from their documented external source URLs because the uploaded project archive contained the phone_2012 source reference, but no local copy of that photograph or crest. An internet connection is required for those two visuals to load.
- Confirm photo and crest redistribution rights before publishing the documentary. This scene does not grant or imply image licensing.
