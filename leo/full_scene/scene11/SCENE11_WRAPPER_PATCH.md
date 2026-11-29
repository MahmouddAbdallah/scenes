# Optional full-scene wrapper handoff patch

`scene11.html` sends `CR7_SCENE_ENDED` with `scene: '11'` when its 31-second timeline ends. Once Scene 12 exists, the wrapper should route through it.

In the wrapper's scene-path map, add:

```js
'11': 'scene11/scene11.html?autoplay=1',
'12': 'scene12/scene12.html?autoplay=1'
```

In the wrapper's `message` handler, add the next two links in the existing chain:

```js
else if (data.type === 'CR7_SCENE_ENDED' && data.scene === '10' && activeScene === '10') swapTo('11');
else if (data.type === 'CR7_SCENE_ENDED' && data.scene === '11' && activeScene === '11') swapTo('12');
```

Keep the wrapper's existing mute forwarding and transition logic. Scene 12 should begin with the sixth Ballon d'Or / `06`. The Scene 11 page itself ends on the Barcelona `10` shirt, as requested.
