# A voice as a file

A patch with a `panel` is a voice: Marrow opens it on its face. The file is ordinary JSON, `name.marrow-voice.json`.

```
panel:   { w, h, ground: paper | cream | shade | ink, items: [item] }
item:    { id, t, x, y, w, h, name, tone: ink | maroon | green | brown | purple, to: [target], ... }
  t:     knob, fader, button, steps (a choice), pad, line (a drawn line, data: its key), meter, text, rule
  more:  look: 'ring', hold: 1 (button), n and labels (steps), up: [target] (pad), cc: a midi controller, v and v2: where it stands, 0 to 1, when it moves many
target:  { k, lo, hi, u, log, bend }    k is a knob's key as in the note, u its unit; log means equal steps multiply; bend is -1 to 1
presets: [{ name, v: { key: number }, pos: { item: [v, v2] }, data: { key: points } }]
```

A control goes from 0 to 1. Each target gets `lo + (hi - lo) * x`, or with `log`, `lo * (hi / lo) ^ x`. `bend` first turns x into `(e^(-5bx) - 1) / (e^(-5b) - 1)`. `reach` in `src/face.js` is exactly this.

## The one page

*A synthesizer on one page* writes a single `.html`: the voice's code, `src/host.js`, `src/face.js`, keys and MIDI (`src/page.js` puts them together). It asks the network for nothing. The recording on a *recording* part, if there is one, goes with it.

## Other formats

VST, AU, CLAP and hardware are not made yet. What they would need is in the export zip now: the same voice in C with no memory of its own, and this panel, which says what the controls are and what each one moves.
