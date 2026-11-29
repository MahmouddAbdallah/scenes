SCENE 16 — THE RECORD THAT WAITS
================================

Files in this delivery
----------------------
- scene16.html: the new final scene.
- full_scene.html: the full-movie player, updated so the sequence runs 01 → 16.
- index_scene16_update.txt: exact changes to make in leo/index.html.

Install paths in the repository
-------------------------------
1) Replace/create:
   leo/full_scene/scene16/scene16.html
2) Keep the existing narration file exactly as it is:
   leo/full_scene/scene16/scene16.wav
3) Replace:
   leo/full_scene/full_scene.html
   with the full_scene.html supplied in this package.
4) Apply the small index changes in index_scene16_update.txt.

Visual direction
----------------
The scene follows the warm-black / antique-gold / cream palette used in the early Leo scenes.
Eight trophy illustrations are generated locally as SVG; Scene 16 has no remote image dependency.
The sequence shows the eight awards, the question, the 8× record card, the exact final Arabic line,
a single isolated 8, blackout, then a temporary LEO / FOOTBALL STORIES end mark that remains on the final frame. Replace that
end mark with the official channel logo when its asset is available.

Audio / synchronization
-----------------------
The narration WAV remains the master clock. Browser audio metadata sets the actual WAV duration;
the cue map scales to that duration, and the end card begins after the narration has ended.
Current cue anchors (seconds on a nominal 28.39-second voice track):
- 0.0–3.8: reflective lead-in; eight trophies reveal one by one.
- 3.1–9.6: the question builds, then clears.
- 9.1–21.85: record reveal; 8×, LIONEL MESSI, ALL-TIME RECORD HOLDER.
- 21.05–25.95: emotional closing line.
- 24.55 onward: all elements clear until only the 8 remains.
- WAV end + 0.55 to +1.24: full black.
- WAV end + 1.72 to +2.42: channel end mark fades in.
- WAV end + 4.35: Scene 16 sends leo_SCENE_ENDED to the full-scene player; the end mark remains visible as the final frame.

Important verification note
---------------------------
The GitHub copy of scene16.wav was visible as a repository asset, but its binary audio bytes were not
available to this editing runtime. Therefore the page reads the actual duration at runtime, but the
word-by-word cue anchors above have not been checked by listening to the recording. Please audition
once after upload; adjust BASE_VOICE and the cue seconds in the scene16.html script if the spoken
pauses differ from the nominal map.

Controls
--------
Enter: play / restart after finish
Space: pause / resume
R: reset
M: mute
F: fullscreen

No music or extra sound effects are added; the provided narration remains untouched.


Rendering smoke-test limitation
-------------------------------
The HTML and JavaScript checks passed. A headless Chromium screenshot could not be completed in this
runner: the browser stalled during DBus/zygote startup before producing a frame. No visual-pass claim
is made from that failed browser launch.
