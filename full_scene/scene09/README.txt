CR7 — Scene 09 | 21 January 2018

Files:
- scene09.html — standalone Scene 09 implementation
- scene09.wav — supplied narration (existing source file; not modified)

Run:
1. Keep this folder structure intact beside the other scene folders.
2. Open scene09.html in a modern browser, preferably through a local web server.
3. Press Enter to play. Press C for Arabic captions, M to mute, F for fullscreen, and R to restart the full documentary (or reset the scene when standalone).
4. The scene accepts ?autoplay=1&muted=0 when embedded in full_scene.html.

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
