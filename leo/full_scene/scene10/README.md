# SCENE 10 — LIONEL MESSI | THE COMEBACK · THE FIFTH BALLON D’OR

Replace `leo/full_scene/scene10/scene10.html` with this file. `scene10.wav` and the wrapper stay as they are.

## What changed
- Same format as scenes 1–9: the narration WAV is the only sound (the synthesized music/effects and the captions toggle were removed).
- No Arabic subtitle-style lines on screen, only short English titles like the other scenes.
- Real photos are never cropped or stretched. A true 16:9 photo fills the background; every other shape (portrait, square, 3:2…) is shown whole in its own proportions in a frame, over a blurred copy of itself.
- The end message was fixed to `leo_SCENE_ENDED` (it was `CR7_SCENE_ENDED`, so the wrapper would have stopped after scene 10). `leo_START` / `leo_MUTE` are handled too.
- Keys: **Enter** play · **Space** pause · **R** reset · **M** mute · **F** fullscreen.

## Timing
Beats are written for a 31-unit slot and stretched to the real length of `scene10.wav`. If a beat lands early or late against the voice, change its number in `T` (top of the script).

## Photos
Same sources as before. To use local copies, drop them in `full_scene/assets/` as `s10-loss`, `s10-bou0`, `s10-liga`, `s10-copa`, `s10-ucl`, `s10-msn`, `s10-bou`, `s10-cer`, `s10-five` (jpg/jpeg/png/webp). A local file is tried first. Check reuse rights for each editorial image before publishing.
