CR7 — SCENE 04
===============

Open `scene04.html` directly in a modern desktop browser.

Controls
- Enter: start the WAV and visual timeline together
- R: restart the entire documentary when embedded in full_scene.html; reset this scene when opened on its own
- F: toggle fullscreen
- C: show/hide Arabic captions
- M: mute/unmute playback and synchronize mute state with the documentary player

Audio
- Uses the original `scene04.wav` directly.
- The WAV remains untouched: no trimming, re-encoding, speed change, or processing.
- All timeline events and captions are driven by the audio element's `currentTime`.
- No extra music or sound-effect track was supplied, so this scene preserves the narrator as the only audible track rather than adding unverified or distracting audio.

Historical match identification
- Newcastle United 1–2 Manchester United
- Saturday, 23 August 2003 · Premiership · St. James' Park
- Goals: Alan Shearer 26'; Ruud van Nistelrooy 51'; Paul Scholes 59'
- Attendance: 52,165
- The score card is explicitly labelled FULL-TIME RESULT so it cannot be mistaken for the score before kick-off.
- Newcastle's historic 1988 crest is the correct era-specific crest for the 2003 scene. The club's official crest history page identifies that crest as introduced in 1988 and used through the club's later era. Manchester United's official crest art is used as the other team identifier. See the source notes below.

Assets and rights
- `assets/phone-2003.jpg` is the existing project image copied from `assets/2.jpg`. The Getty Images watermark/credit is intentionally preserved. Getty imagery is rights-managed/editorial; obtain the appropriate licence before public or commercial distribution.
- The crest primary sources are official club media-host URLs embedded in the HTML. When these images cannot load, local stylized fallback SVG marks in this folder preserve the team colors and identity. The fallback SVGs are original approximations, not official crest artwork.
- Google Fonts is used for the Cormorant Garamond typeface as in earlier scenes; an internet connection is needed for that font unless cached by the browser.

Historical references
- Newcastle United official match report: https://www.nufc.com/html/2003-04html/2003-08-23manunited-h.html
- Manchester United official highlights listing: https://www.manutd.com/en/mutv/videos/detail/newcastle-united-1-man-utd-2-extended-highlights-premier-league-2003-04
- Sky Sports match teams page: https://www.skysports.com/football/newcastle-vs-man-utd/teams/35157
- 11v11 match record: https://www.11v11.com/matches/newcastle-united-v-manchester-united-23-august-2003-16279/
- Newcastle United crest history: https://www.newcastleunited.com/en/club-crest
- Manchester United official site: https://www.manutd.com/en

The 37.870-second narration was retained as supplied. Timeline cues were placed against the narration transcript already contained in the project's root `index.html` for this segment and the WAV's detected speech/pause boundaries. For exact final editorial approval, review the playback once in the target browser/player because visual cue boundaries cannot be verified solely by reading the transcript.

Visual pacing update
--------------------
- Major visual cues now trail the start of their narration by 0.35 seconds.
- The brief intermediate story-card change has been removed; the archive photo and its evidence caption remain on screen for the complete spoken thought.
- The archive image and its blurred background now use a subtle camera push-in driven by audio.currentTime across the full 37.870-second WAV, rather than completing their motion in the opening seconds.
- The original WAV, captions, keyboard controls, and full_scene transition/mute integration remain unchanged.
