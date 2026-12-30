# The nebula

One part, `nebula`, after the Qu-Bit Nebulae v2 with its granular looper. It is Marrow's own: the behaviour was read from the module's manual and its open source, and every line that makes sound here was written anew. The names of the module and its maker are theirs. Nobody at Qu-Bit had a hand in this.

A recording goes round and is heard two ways at once: through a **phase vocoder**, which can slow it down, stop it or turn it back without touching its pitch, and as **grains**. `blend` goes from one to the other.

## The switch called blending

- **as the module does**: on what was recorded, blend goes from the vocoder to the dry sound in the middle, and from there to the grains. The vocoder and the grains never sound together. On a file there is no dry sound, and blend goes straight from one to the other.
- **alex t, both at once**: after Alex Thibodeau's change to the module. Blend is only between the vocoder and the grains, so in the middle both sound at full strength together, and the dry sound has a knob of its own, `dry`.

## Which knob is which

| On the module | Here |
| --- | --- |
| Speed, Pitch, Start, Size | `speed` (-4 to 4), `pitch`, `start`, `size` |
| Density, Overlap, Window, Blend | the same names. Density all the way down waits for a blow at `one grain` |
| Record, Freeze, Reset | the same names, as sockets |
| Source | *what it plays*: the recording on it, or what was recorded here |
| The second functions | `wander`, `strew`, `pan`, `late`, `sizes`, `mute` and `fm`, always at hand |

Record into it and the first take sets the length. Open record again and one whole turn is written over, as you hear it, then it stops by itself. With *again* it writes for ever.

## What differs

- The whole blend is written down when you record over it, the dry sound left out.
- The knobs are Marrow's, so a setting copied from the module will not land in exactly the same place.
- The module's other instruments (its own Csound, SuperCollider and Pure Data patches) are not here.

Sources: [the Nebulae's manual](https://www.qubitelectronix.com/shop/p/nebulae), the module's open source (MIT, Qu-Bit Electronix) and [Alex Thibodeau's version of it](https://github.com/alex-thibodeau/QB_Nebulae_V2) (MIT).
