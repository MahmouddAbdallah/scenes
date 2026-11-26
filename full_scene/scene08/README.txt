CR7 — Scene 08 | Nubia Z17 Mini

This folder contains Scene 08 only:
- scene08.html — standalone scene implementation
- scene08.wav — original supplied narration, copied byte-for-byte without editing or re-encoding
- assets/nubia-2017.svg — historic Nubia red-roundel logo treatment for the 2017 chapter

Run:
1. Keep this folder structure intact.
2. Open scene08.html in a modern browser, preferably through a local web server.
3. Press Enter to play. Press C for captions, M to mute, F for fullscreen, and R to restart (or reset the full documentary when embedded in the main controller).
4. The scene accepts ?autoplay=1&muted=0 when embedded in full_scene.html.

The primary Ronaldo photograph URL is the exact GSMArena image supplied in the brief. If that host does not respond, the scene tries the same promotional photograph from the original social post; it does not substitute an unrelated Ronaldo or phone image.

The audio-led cue points are mapped to the WAV's detected speech groups and clear pause boundaries. The main timeline, year change, brand entrance, logo/date relocation, photograph reveal, official date, dual-camera emphasis, and final clarification are all evaluated from audio.currentTime inside requestAnimationFrame.

To integrate this scene into a full documentary, the parent controller must route Scene 07's ended message to scene08/scene08.html?autoplay=1 and preserve Scene 08's final frame on its ended message. That controller file is intentionally not included because this delivery is Scene 08 only.
