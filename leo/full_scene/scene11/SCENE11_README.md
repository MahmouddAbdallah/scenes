# SCENE 11 — LIONEL MESSI | THREE YEARS WITHOUT THE BALLON D'OR

## Drop-in location

Copy the complete `scene11/` folder into:

`leo/full_scene/scene11/`

Main file:

`leo/full_scene/scene11/scene11.html`

The page is a standalone 31-second scene and follows the same full-screen scene contract as the previous Leo scenes. It sends:

```js
window.parent.postMessage({ type: 'CR7_SCENE_ENDED', scene: '11' }, '*');
```

at the end, and listens for / broadcasts `CR7_MUTE`.

## Playback

- Open `scene11.html` in Chrome or Edge and press **Enter**.
- The full-scene wrapper can load it with `?autoplay=1`.
- **Enter** starts/replays, **R** resets, **F** toggles fullscreen, **M** mutes/unmutes, and **C** toggles Egyptian-Arabic captions.
- No transport controls appear over the cinematic frame.

## Narration script used for timing

The scene follows the Scene 11 narration already present in the Leo storyboard:

> بس مفيش لاعب بيعيش فوق طول الوقت. من 2016 لحد 2018، الكرة الذهبية ما راحتش لميسي؛ كريستيانو رونالدو فاز بنسختي 2016 و2017، وبعده لوكا مودريتش في 2018. ومع منتخب الأرجنتين، ميسي كان شايل حلم بلد كاملة، ومرّ بخسارة نهائي كوبا أمريكا مرتين متتاليتين قبل ما يرجع عن قرار اعتزاله الدولي. دي سنين بتفكّرنا إن حتى أعظم النجوم عندهم لحظات شك وضغط. بس ميسي ما اختفاش… كان بيحضّر للرجوع.

## Duration and narration synchronization

The approved storyboard slot is **04:58–05:29 (31 seconds)**.

Place the approved voiceover at:

`leo/full_scene/scene11/scene11.wav`

The HTML first tries the local `scene11.wav`, then the corresponding raw GitHub path:

`https://raw.githubusercontent.com/MahmouddAbdallah/scenes/main/leo/full_scene/scene11/scene11.wav`

When the WAV is available and playable, `voice.currentTime / voice.duration` is the master clock, normalized to the 31-second scene slot. Every shot, image treatment, caption, video insert and sound cue follows that clock. If the WAV is unavailable, the page runs a 31-second preview clock with a quiet original WebAudio bed and timed preview effects. The preview is **not** the spoken narration and its crowd layer is only a sound-design placeholder.

**Final-sync note:** the repository copy available during this build did not include `scene11.wav`, so the cue placements are mapped to the approved 31-second script, not verified against the actual spoken waveform. Once the final WAV is in place, listen through the scene and micro-adjust the `SOUND_CUES` and `CAPTIONS` timestamps for exact syllable-level timing. The narration remains the master clock; do not independently stretch the sound effects.

## Visual timeline · 31 seconds

| Scene time | Spoken beat | Picture / on-screen text |
|---|---|---|
| 00:00–00:03.0 | “بس مفيش لاعب بيعيش فوق طول الوقت” | Messi with five Ballon d'Or trophies. Gold light falls away; **2016 — 2018 / THREE YEARS WITHOUT THE BALLON D'OR**. |
| 00:03.0–00:08.7 | Ronaldo / Modrić / the award years | Three calm archive cards in order: **BALLON D'OR 2016 — RONALDO**, **BALLON D'OR 2017 — RONALDO**, **BALLON D'OR 2018 — MODRIĆ**. Modrić is shown only in a neutral award-history context, never as a personal loss shot for Messi. |
| 00:08.5–00:12.0 | Argentina / first final | Real 2015 Copa América final archive image or an optional cleared video clip. **COPA AMÉRICA 2015 — RUNNER-UP**. |
| 00:11.9–00:16.1 | The second final | 2016 Copa América Centenario final image / optional clip. **COPA AMÉRICA CENTENARIO 2016 — RUNNER-UP**. The holds are longer and subdued. |
| 00:15.8–00:21.4 | International retirement and return | Press coverage of the June 2016 announcement, then **12 AUGUST 2016 — RETURN CONFIRMED**. This is framed as a media announcement after the final, not a staged press conference. |
| 00:21.2–00:25.5 | Pressure and doubt | A longer, quieter Argentina image hold with reduced saturation and no melodramatic effects. |
| 00:25.0–00:28.1 | “بس ميسي ما اختفاش” | The image gradually returns to natural color and reveals Messi back in Barcelona colors in 2019. |
| 00:27.7–00:31.0 | “كان بيحضّر للرجوع” | Camera pushes toward the Barcelona shirt and **10**. **THE STORY ISN'T OVER** resolves for the handoff. Scene 12 should pick up with the sixth award / **06**. |

## Sound design

- The narration WAV is the clock; music and effects stay underneath it.
- Opening: low restrained impact and a soft reverse-air movement. Avoid an aggressive trailer hit.
- Award cards: very small tonal ticks as the years change; no stadium roar over the award names.
- Argentina section: a low, distant crowd bed and restrained drum accents. The intensity rises only around the two final-loss moments.
- After the 2016 final: one distant whistle, then pull the stadium ambience down for the retirement statement.
- Reflection: let the mix breathe; do not push sadness with exaggerated impacts.
- “بس ميسي ما اختفاش”: begin the gentle tonal lift and restore image color.
- Last two seconds: add a low pulse / heartbeat rhythm and open the harmony slightly, then leave a clean picture handoff.

Optional real, cleared sound assets can be placed in `assets/`:

- `argentina-crowd-ambience.wav`
- `low-drum-pulse.wav`
- `distant-final-whistle.wav`

The HTML uses these when present. If they are absent, the page plays a restrained synthesized preview cue. No commercial music or unlicensed crowd recording is embedded in the package.

## Optional real-footage inserts

The still photographs remain visible as fallbacks. Put properly cleared MP4 clips at these exact paths to have them play over the corresponding stills:

- `assets/copa-america-2015-final.mp4`
- `assets/copa-america-centenario-2016-final.mp4`
- `assets/barcelona-messi-2019.mp4`

Use short H.264 MP4 clips, ideally 3–5 seconds, with original match sound removed (the scene mix handles ambience). Keep each clip on the relevant moment; do not use a generic clip as if it were the 2015 or 2016 final. A public YouTube link is a research reference, not permission to download, edit or republish the footage.

## Images and rights

`IMAGE_DOWNLOAD_LINKS.json` lists the image URLs, original source pages / credits where available, and intended use. The page initially uses remote image references so it can be tested without an asset-download step. For stable playback, download cleared images into `assets/` and update the matching image `src` in `scene11.html`.

Several archive photographs are editorial / agency images. A public image URL does **not** grant reuse rights; obtain permission or substitute licensed material before publishing or monetizing the documentary. In particular, check the agency / publisher terms for the Copa América final images and the Ballon d'Or ceremony photos.

## Wrapper handoff to Scene 12

This page emits `scene: '11'` at completion. When Scene 12 is added, make sure the existing wrapper routes Scene 10 → Scene 11 and Scene 11 → Scene 12. A small route example is included in `WRAPPER_PATCH.md`. Scene 12 should open on the sixth Ballon d'Or / **06**; this scene itself ends on the Barcelona number 10 and **THE STORY ISN'T OVER**.

## Visual direction

The scene intentionally changes pace from Scene 10: warmer black / deep brown, ivory, muted champagne gold and a little Argentina blue; longer dissolves; slow camera movement; no continuous hype. Fine grain and dust are restrained. Award photographs are separate chronological records, and Modrić's portrait is not used as a reaction shot or visual symbol of Messi's defeat.
