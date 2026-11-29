LEO — FINAL CTA DELIVERY
========================

This package is prepared for the existing scenes repository.

Files in this package:
- leo/full_scene/cta/cta.html — final CTA screen.
- install_cta.py — safely patches the scene player and the planning index.

Keep the existing audio exactly where it is:
- leo/full_scene/cta/cta.wav

Installation:
1) Copy the `leo` folder from this package into the root of your repository, allowing the new `cta.html` to replace the draft in `leo/full_scene/cta/`.
2) Copy `install_cta.py` into the repository root.
3) Run: `python install_cta.py`
4) Open `leo/full_scene/full_scene.html` to play the full documentary. Scene 16 now advances to CTA scene 17.
5) Open `leo/index.html` to see all scenes and the dedicated CTA filter.

Visual direction:
- Warm black, antique gold, cream and restrained warm-grey, matching the early Messi scenes.
- Eight golden-ball motifs, elegant typography, soft glow and subtle dust.
- Like, Subscribe and notification-bell prompts appear in sequence.
- Final frame contains LEO / FOOTBALL STORIES branding and a locally illustrated recommended-video tile.
- No new remote-image or third-party font dependency is introduced.

Audio synchronization:
The existing cta.wav is not modified. Its PCM data indicates 24 kHz, mono, 16-bit audio and a duration of 19.59 seconds.
The visual timeline uses the audio playback clock. Waveform quiet gaps appear around 3.0–3.4s, 10.5–11.2s and 17.2–17.5s; these are used as natural transitions. The original word timing has not been verified by listening to the WAV, so please audition once after installation for final editorial confirmation.
A short original synthesized musical sting starts only after the narration ends, then the full end card fades to black. No music is placed under the spoken voice.

Controls:
Enter = play/restart; Space = pause/resume; R = reset; M = mute; F = fullscreen.
