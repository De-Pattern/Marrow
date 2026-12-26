# marrow

A place to build synthesizers from their smallest parts: by cable, by drawn line, by hand, and by code when you want it. It runs in a browser, on a phone too, or as a program for Windows or iPhone. **[Open it here](https://de-pattern.github.io/Marrow/).** Nothing in it is sampled.

- **Parts** are joined by cables. Sound and movement are the same thing, so anything can move anything, at any speed.
- **Every cable has an amount**, and other cables can move that amount, as deep as you like. Loops are allowed.
- **Lines** are movements drawn with points. Each single tone of a body can have its own.
- **Functions** are drawn shapes that go round, from minutes long to a musical pitch, with rise, fall and curve knobs that can themselves be moved.
- **Ink** is a movement made of dots on paper. A sweep crosses them, in a circle, a pendulum or a spiral, and each dot is a tiny blow. The dots are alive: they clump, stretch into strings and break, so the pattern rewrites itself. Tension and snap can move other things.
- **After the Pluto**: three voices built from measurements of the demonstration video of Modern Sounds’ small synthesizer, with none of its sound or code inside: a sine with a saw laid over it, a wave that each pulse sweeps, and both together under five pulses from one clock. Not made by or connected with Modern Sounds.
- **Any cable can be thick**, from oil to tar: what moves in it hangs back, stretches, and lets go.
- **Byte steps, queues, pins and a graph** make sequences out of switches and cords.
- **Cells** are parts made of parts. `three sisters` and `cold survey` are cells: go in and see how they are made.
- **Every part opens** into its recipe, a few lines that can be changed while it sounds.
- **Faces**: a few knobs, faders, pads and lines laid out over a patch turn it into a voice for somebody to play. One knob can move many numbers. Presets go with it.
- **Match** measures a sound of your own, says in words what it is, begins a voice from it and brings it nearer.
- **Percussion**: a beat that is late on purpose, a low drum, found things and shaped hiss that never sound twice the same.
- **Yours** keeps what you save, with the versions before it.
- **A synthesizer on one page**: a voice as one file that plays in any browser.
- **Export** gives a zip: the patch, one JavaScript module, one C file and a note on how to use them.

## Running it

Windows: take `Marrow-win64.zip` from the releases, unpack all of it, run `Marrow.exe`. It is not signed, so Windows asks once.

iPhone and iPad: open the page in Safari, or sideload `Marrow-ios-unsigned.ipa`: [docs/IPHONE.md](docs/IPHONE.md).

From this folder: `Start Marrow.bat`, or `node tools/serve.mjs`, then open http://localhost:4848. There is nothing to install or build.

## More

- [docs/PARTS.md](docs/PARTS.md): every part, its ins and outs.
- [docs/RECIPES.md](docs/RECIPES.md): the small language parts are written in.
- [docs/SHARING.md](docs/SHARING.md): giving a voice to another project or chat.
- [docs/VOICE.md](docs/VOICE.md): what a voice file with a face holds.

## Files

`src/lang.js` turns a patch into code, `src/c.js` into C, `src/kit.js` is every part, `src/host.js` plays it in the page. `app/` is the screen, `patches/voices.js` the voices and cells, `desktop/` the Windows window, `ios/` the iPhone app.

`node tools/test.mjs` checks every part and voice, compares the C with the JavaScript (it wants gcc) and tries 200 random patches. `node tools/ui.mjs` drives the page with a mouse in a hidden, muted browser (it wants Playwright). `node tools/ui2.mjs` does the same for faces, keeping and matching, `node tools/ui3.mjs` for the ink, and `node tools/phone.mjs` for a phone. `node tools/test.mjs 1/4` to `4/4` run side by side. `node tools/art/pen.mjs` works out the pen's pictures again. `node tools/parts.mjs` writes PARTS.md again. `node tools/pack.mjs` makes the Windows zip.

## What the parts come from

Some parts follow ideas from other instruments and say so where they are described: Yamaha's FM and formant synthesizers, Mutable Instruments, Whimsical Raps (Just Friends, Three Sisters, Cold Mac, Mangrove), the XAOC Leibniz system, Rob Hordijk's rungler, and De-Pattern's own Silt, Ravel, Kerf, Fascia and Junction. They are written fresh from how those things behave. They are not copies of the instruments, and have not been compared with them.
