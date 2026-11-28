CR7 — SCENE 04
===============

Open `scene04.html` directly in a modern desktop browser, or use `full_scene.html` to play it automatically after Scene 03.

Controls
- Enter: start the original WAV and visual timeline together
- R: restart the entire documentary when embedded in full_scene.html; reset this scene when opened on its own
- F: toggle fullscreen
- C: show/hide Arabic captions
- M: mute/unmute playback and synchronize mute state with the documentary player

Audio and synchronization
- Uses the supplied `scene04.wav` directly: mono, 24 kHz, 16-bit PCM, 39.910 seconds.
- The WAV remains untouched: no trimming, re-encoding, speed change, gain processing, or replacement.
- All visual cues and optional Arabic captions are driven by the WAV audio element's `currentTime`.
- Synthesized sound effects (WebAudio, same toolkit and style as Scenes 01-03) play underneath the narration: low atmosphere bed, day-counter ticks, archive-photo shutter, date chime, match-card stadium swell, phone push-in lock-on + pulse, "unknown" tone, and a closing swell. They are generated in code, separate from the WAV, and each cue is timed from the WAV's currentTime. M mutes them together with the narration.

Visual direction
- The opening timeline advances accurately from Cristiano Ronaldo’s Manchester United debut on 16 August 2003 to the archive photo date, 23 August 2003: seven calendar days. It uses a fast date progression, not an invented clock time.
- The original archive photograph is revealed when the narration says the important archive photograph has appeared.
- The photograph remains visible while a cinematic, clearly labelled FULL-TIME RESULT card presents Newcastle United 1–2 Manchester United.
- Goal details: Alan Shearer 26'; Ruud van Nistelrooy 51'; Paul Scholes 59'. Cristiano Ronaldo did not score; he entered as a substitute for Ole Gunnar Solskjaer in the 77th minute.
- On the narration's reference to the oldest documented phone image, the camera performs a restrained push-in to the phone within the same original photograph, then returns to the full image.
- The closing evidence panel identifies the make and model as unknown. No manufacturer or model is guessed from appearance.
- The stage now uses the vertical Shorts layout 1080×1920 (was 1920×1080), dark teal/black atmosphere, warm gold accents, Cormorant Garamond display type, film grain, and dust treatment.

Historical match details
- Newcastle United 1–2 Manchester United, Saturday 23 August 2003, Premiership, St James' Park.
- Attendance: 52,165.
- Ronaldo's 77th-minute substitution and the goals/goal times are verified against the Newcastle United match report and the match record:
  https://www.nufc.com/html/2003-04html/2003-08-23manunited-h.html
  https://www.mufcinfo.com/manupag/match_data/match_sql.php?my_match_date=2003-08-23
- Manchester United confirms Ronaldo’s debut took place on 16 August 2003:
  https://www.manutd.com/en/mutv/videos/detail/man-utd-4-bolton-wanderers-0-extended-highlights-premier-league-2003-04

Assets and rights
- `assets/phone-2003.jpg` is the supplied project photograph copied from `assets/2.jpg`. It is retained as provided; no handset or player details are replaced or retouched.
- The photograph is identified in the project source as Getty Images / Mark Leech and is rights-managed/editorial. Obtain the appropriate licence before public or commercial distribution.
- The score panel shows each team's crest next to its name (assets/newcastle-crest-fallback.svg and assets/manutd-crest.svg, the latter being the Manchester United crest with its white background removed). Check crest usage rights before public or commercial distribution.
- Google Fonts is used for Cormorant Garamond when available; system serif fallbacks remain in place when offline.

Editorial QA note
- The visual cue points are aligned to the supplied narration's detected speech and pause boundaries. Review once in the target browser/player before final export, especially if a different voice file replaces `scene04.wav`.
