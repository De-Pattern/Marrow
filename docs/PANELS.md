# Banana panels

Whole modules in the manner of the Serge system, with every jack, knob and switch where the panel has it, drawn in Marrow's own colours and dots. They are in the list on the left under **whole panels** (all the modules side by side) and **banana panels** (one at a time).

They are worked out anew from manuals and public descriptions and tuned by measuring, not against the hardware. No schematic, panel drawing, recording or program of anybody's is in here. They are not made or approved by Serge Tcherepnin, Random\*Source or the owners of the panels they are after.

## Patching them

- Click a whole panel. It stands in the rack with nothing joined, and Marrow turns to the panel view.
- Ways out stand on dark ground. Drag from one to any other jack. One way out can go to many places.
- Collars and cables say what is carried: dark is a sound, green a movement, red a tick, purple something odd (sync, pink noise).
- Drag a knob up or down, double click it to type. Click a switch to turn it over.
- The light at the top of a plate: lit, it goes by itself like a real one. Unlit, it starts and stops with the keys.
- To play one from the keys, add a **note** and join pitch to a 1v/oct jack and gate to a gate.
- Many modules can be joined to themselves: end into trig, or cycle into in, and they go round.

Each whole panel has a voice that shows it cabled: **voice panel, patched**, **paper panel, patched**, **big wall, patched**.

## Which is which

| panel | after | parts |
|---|---|---|
| the voice panel | La Bestia III | `nto` `mixfuzz` `gateosc` `wavem` `gto` `gts` `vcfq` `stereop` |
| the paper panel | Paris Flash | `pslew` `nslew` `ssgp` `envp` `gatep` `pfilt` |
| the big wall | a large system of the seventies | `uepap` `ssgp` `noisep` `pefp`, `dualmix` `xadsr` `ringp` `vcap` `twsp` `bufp` `wavem` `pcop` `pcop`, `dusgp` `xadsr` `vcfq` `vbfp` `cmpp` `nto` `nto` |
| sixteen touch plates | the touch keyboard | `plates` |

What is not as on the originals: the small screens that show a map are left out, as they walk through somebody's recordings. The narrow comparator plate in the big wall is a guess at what its name stands for. The follower follows one note at a time.

`node tools/serge.mjs` checks what each module does, `node tools/plates.mjs` patches them in a browser.
