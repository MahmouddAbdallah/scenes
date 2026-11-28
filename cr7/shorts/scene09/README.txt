CR7 — Scene 09 | 21 January 2018

Files:
- scene09.html — standalone Scene 09 implementation
- scene09.wav — supplied narration (existing source file; not modified)

Run:
1. Keep this folder structure intact beside the other scene folders.
2. Open scene09.html in a modern browser, preferably through a local web server.
3. Press Enter to play. Press C for Arabic captions, M to mute, F for fullscreen, and R to restart the full documentary (or reset the scene when standalone).
4. The scene accepts ?autoplay=1&muted=0 when embedded in full_scene.html.

Sound effects (added):
- Synthesized in the page with the same tone()/noise() helpers and levels as Scenes 01-04; no audio file is added or changed.
- Cues are fired from audio.currentTime (SFX table in scene09.html): low bed, 2017 -> 2018 flip, date line, match card, 78' / 84' goals, injury note, photo reveal + shutter, phone lock-on, slow push, closing statement, final swell.
- M mutes them together with the narration.

Opening date:
- The 2017 -> 2018 flip now finishes by 1.15 s, so "2018" is on screen while the narrator says it; "21 JANUARY" lands in the pause right after (1.95 s).
- Removed the small kicker/subtitle/foot/timeline-dots text; the Arabic line is now only the C-key caption.

Clean-up (Scene 02 as reference: few elements, large type):
- Score card: removed HOME/AWAY, date/venue line and "CRISTIANO RONALDO - TWO GOALS" label; fixed the 7-1 scoreline, which sat off-centre on top of the goal pills.
- Photo: removed the top-left label, the "widely shared" tag and the duplicate bottom mark. The phone callout and the closing statement use the left gutter (one at a time) instead of covering the photo. The TMZ / GETTY credit stays.
- Captions are larger (40 px, like Scene 02) and the last one is split in two to match the narration.

Audio and timing:
- scene09.wav is played directly from this folder. It is not trimmed, re-encoded, replaced, or speed-adjusted.
- Visual states and Arabic captions are evaluated from audio.currentTime in requestAnimationFrame; there is no independent scene timeline.
- Caption boundaries follow the narration groups and pauses measured in the supplied 33.42-second, mono 24 kHz PCM WAV.
- When the WAV ends, Scene 09 renders and holds its final frame and sends CR7_SCENE_ENDED to the parent controller.

Story and verification:
- Match: Real Madrid 7–1 Deportivo La Coruña, 21 January 2018.
- Cristiano Ronaldo scored in the 78th and 84th minutes. The facial injury occurred as he scored the second goal (84th minute).
- The exact photo URL referenced by the project's phone_2018 entry in the root index.html is used directly. No alternate photograph or phone image is substituted.
- The phone is identified only as a team medic's phone. Its make/model is not identified, and the scene does not claim that it belonged to Ronaldo.

Sources used for factual checks:
- Match result and scorers: Sky Sports, https://www.skysports.com/football/r-madrid-vs-deportivo/382749
- Match event timeline: DFB data center, https://datencenter.dfb.de/en/data-center/la-liga/2017-2018/20-matchday/real-madrid-deportivo-de-la-coruna-2257222
- Second-goal injury and phone context: TMZ, https://www.tmz.com/2018/01/21/cristiano-ronaldo-checks-bloody-face-phone-head-injury/

Image rights:
- The image is attributed to Getty in the TMZ report and remains an externally loaded editorial photograph. It may be rights-managed; obtain appropriate permission/licensing before public or commercial distribution.

==== Visual simplification pass (Scene 02 as the reference) ====
Only scene09.html changed. scene09.wav, narration timing, captions and the synthesized SFX are untouched.
- Backdrop: Scene 02's warm black/brown gradient + gold light leak. Removed the blue/teal tint, the muddy grey grain (now overlay, like Scene 02) and half of the dust.
- Match beat: card, crests, "LA LIGA" header, goal boxes and injury line removed -> big 7-1, the two team names, one gold line "RONALDO 78' · 84'" (78' then 84' appear on their own beats).
- Photo beat: frame now follows the photograph's own ratio (no black side bars); removed corner brackets, red wash and duplicate labels. Photo sits right, text sits in Scene 02's left column (x=150).
- Notes: one short line at a time ("A TEAM MEDIC'S PHONE" -> "THE PHONE BELONGED TO A TEAM MEDIC" + "NO PROOF IT WAS RONALDO'S").
- Match card now fades out before the photo wipes in (no overlap).

==== Club crests ====
Real Madrid (left) and Deportivo (right) crests sit beside the 7-1.
Put the two logo files in scene09/assets/ with these names:
  real-madrid.svg (or .png)   deportivo.svg (or .png)
If a file is missing the crest is just hidden and the rest of the scene is unchanged.

==== Shorts / vertical version ====
Stage is now 1080 x 1920 (9:16). Same audio, timings, captions and SFX; only the layout was rearranged vertically. Captions sit at y=1480 to stay above the Shorts UI.
