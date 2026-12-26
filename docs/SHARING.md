# Giving a voice to another project or chat

Press *export*. The zip holds:

- `name.marrow.json`, the patch. Marrow opens it.
- `name.js`, the voice as one module with no imports.
- `name.h`, the same voice in C99, using no memory of its own and only the math library.
- a note with working code for both and a table of every knob.

Give the other chat the whole zip and say: *read the note first, then use the .js (or .h) as it is. If the sound should change, tell me, and I will change it in Marrow.*

The C works in double precision. On a desktop plug-in that is fine. On a small chip such as a synthesizer's processor it will usually be too slow as it stands, so expect that chat to simplify it for the machine. That has not been tried yet.

To make a voice without the screen, a chat can write the JSON itself. `src/lang.js` describes it at the top, `docs/PARTS.md` lists the ports, and `patches/voices.js` has examples. `render(patch, seconds, [[start, key, loudness, length]])` in `src/lang.js` gives the samples back, which makes it easy to measure.
