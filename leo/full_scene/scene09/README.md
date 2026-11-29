# Scene 09 — Lionel Messi | The Pause Before the Comeback

Copy `scene09/scene09.html` over `leo/full_scene/scene09/scene09.html` (keep your existing `scene09.wav` next to it).
No wrapper change needed: it now ends with `leo_SCENE_ENDED` / `scene: '09'` (the old file used `CR7_...`, which the wrapper ignores) and answers `leo_START` / `leo_MUTE`.

- Same look as Scenes 01–08: warm-black, champagne gold, 1600x900 canvas, blur-in Arabic lines.
- The 9 real photos are the backgrounds (only dimmed so text reads). Optional local copies: `full_scene/assets/s09-<name>.jpg`.
- Only sound = scene09.wav (no generated SFX/music). Enter = play, Space = pause, R = reset, M = mute, F = fullscreen.
- Timing follows the same 6-phase map as before, stretched to the wav length. To fine-tune, edit the `T` object at the top of the script.
