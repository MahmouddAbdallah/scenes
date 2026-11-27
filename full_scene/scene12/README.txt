SCENE 12 — v2 CHANGES (cleaner look + sound effects)

- Look: colours and atmosphere now follow Scene 02 (warm black/amber, gold accents, ivory type, soft vignette, light film grain).
- Date: simplified to 2022 -> 2026, then a Scene-02 style date block: big "13", "FEBRUARY 2026", a thin gold rule and one Arabic line. Al Nassr crest and A Bola mark appear under it as before.
- Clutter removed: timeline rail + dots, light sweep, top kicker/subtitle duplicates, date stamp, brand captions (except "AL NASSR"), photo heading, crosshair lines, detail label, source line + final mark (merged into ONE small line at the bottom), extra glow layers; dust reduced from 72 to 26 particles.
- Photo layout: detail crop no longer overlaps the photo frame; one centered "PHONE MODEL · UNKNOWN" card.
- Sound effects: synthesized (Web Audio) with the same toolkit as Scenes 01-04 - low bed, year-flip ticks, 2026 landing, date thump, crest/A Bola chimes, photo reveal + shutter, phone lock-on, "unknown" landing, closing note. Press M to mute (also synced with the parent via CR7_MUTE).
- scene12.wav is byte-identical to the original. Timing, captions (C), Enter/R/F, auto-advance to Scene 13 are unchanged.

---- ORIGINAL NOTES ----
SCENE 12 — 13 FEBRUARY 2026 · AL NASSR / A BOLA

- scene12.html plays the supplied scene12.wav directly. The WAV is 30.390 seconds, mono 24 kHz, 16-bit PCM. It is not trimmed, re-encoded, replaced, speed-adjusted, or otherwise processed.
- The entire visual timeline is driven by audio.currentTime. The supplied narration remains the master clock for the 2022 → 2026 year transition, the Al Nassr crest, the A Bola publication mark, the original photograph reveal, the handset detail crop, and the final model disclaimer.
- The year changes from 2022 to 2026, then reveals 13 FEBRUARY 2026. The Al Nassr crest appears directly beneath the date, followed by the A Bola newspaper mark before the original photograph is revealed.
- The original photograph is loaded from A Bola's published image asset. A Bola identifies the picture as “Cristiano Ronaldo em viagem” and credits it to Al Nassr/X. The article is dated 13 February 2026:
  https://www.abola.pt/noticias/regresso-a-vista-ronaldo-de-volta-aos-convocados-do-al-nassr-2026021319420756202
  Image asset:
  https://sportal365images.com/process/smp-images-production/abola.pt/13022026/c914be8c-666c-4085-a55f-3911ea1586cf.png?operations=scale%28860%3A574%29
- The photo is not bundled locally; an internet connection is required. If it cannot load, the scene displays a clear fallback and does not substitute another photograph.
- The handset close-up is a crop of the same original photograph. No separate phone image or handset render is inserted. The device model is deliberately labelled UNKNOWN; no manufacturer or model is asserted.
- The Al Nassr crest is loaded from Wikimedia Commons. The A Bola mark uses the publication's Open Graph image, with a typographic fallback if that remote asset fails.
- Confirm the image and trademark permissions required for public or commercial distribution. The editorial image is credited by A Bola to Al Nassr/X; the newspaper and club marks may also be protected marks.
- Scene 11 transitions automatically to Scene 12, and Scene 12 now transitions automatically to the closing Scene 13 when its original WAV ends.
- The shared controls remain available: Enter starts, R restarts the full documentary, F toggles fullscreen, C toggles Arabic captions, and M mutes/unmutes.
