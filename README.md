# marrow

A place to build synthesizers from their smallest parts: by cable, by drawn line, by hand, and by code when you want it. It runs in a browser, on a phone too, or as a program for Windows, Mac, Android or iPhone. **[Open it here](https://de-pattern.github.io/Marrow/).** Nothing in it is sampled.

- **Parts** are joined by cables. Sound and movement are the same thing, so anything can move anything, at any speed.
- **Every cable has an amount**, and other cables can move that amount, as deep as you like. Loops are allowed.
- **Lines** are movements drawn with points. Each single tone of a body can have its own.
- **Functions** are drawn shapes that go round, from minutes long to a musical pitch, with rise, fall and curve knobs that can themselves be moved.
- **Radar** is balls rolling on a surface with hills, holes and walls that throw back, and a sweep that finds them. Throw one with the mouse or a finger and it keeps going; where it is, how fast, what it knocks into and what comes close to it can move or strike anything. The surface is after Korg's Kaoss Physics, the sweep after an air traffic screen.
- **Ink** is a movement made of dots on paper. A sweep crosses them, in a circle, a pendulum or a spiral, and each dot is a tiny blow. The dots are alive: they clump, stretch into strings and break, so the pattern rewrites itself. Tension and snap can move other things.
- **Any cable can be thick**, from oil to tar: what moves in it hangs back, stretches, and lets go.
- **Byte steps, queues, pins and a graph** make sequences out of switches and cords.
- **An oscilloscope**, with its own switch: the wave, its spectrum, one sound against another, and its pitch and level in numbers. Off, it costs nothing.
- **Counting, choosing and measuring**: counters, bags, odds, turns, even spreads, ramps in step, a looper, and parts that hear a blow or say how bright a sound is.
- **Slopes, folds and chaos**: forty-one circuits after the Serge system, Random\*Source and Nonlinearcircuits, worked out anew. A slope that can be nearly anything, folds, struck and leaning filters, touch plates, sloths that take hours over one turn. The chaotic ones draw their paths as they go. [Which module is which part](docs/CIRCUITS.md).
- **Spectra, switches and more**: twenty parts after modules by Make Noise, Befaco and Xaoc, worked out anew. A prism that sings the spectrum of whatever it hears, an eight way switch that is also a sequencer, ten noise machines, a spring tank, six hundred sines at once. [docs/MAKERS.md](docs/MAKERS.md) goes from the module you know to the part that does it.
- **Ring light**: six sounds in a ring and a light that goes round them, after the Mannequins Silhouette. What it falls on comes near and throws a late shadow; the rest stands behind you, held down and blurred. [What is Marrow's own in it](docs/MAKERS.md).
- **Whole panels**: three panels after the Serge system, jack for jack, in Marrow's own colours and dots: twenty-seven modules with banana jacks, their collars coloured by what they carry, nothing joined until you join it. One click puts a whole panel in the rack, and each has a voice that shows it cabled.
- **A tip on every part**: point at one in the list, or hold a finger on it, and it says what it is in plain words, like *wavefolder: distortion*.
- **Fields of points**: eleven parts after GRM Tools Atelier, worked out anew. Combs, tape heads, pitch shifters, bands, tones and playheads, up to sixteen in one part, each a point you drag. [Which module is which part](docs/ATELIER.md).
- **Nebula**: a recording that goes round, heard through a phase vocoder and as grains, after the Qu-Bit Nebulae v2, with the Alex T blend as a switch. [How it is laid out](docs/NEBULA.md).
- **Wolves**: seven howls among the voices, worked out from curves, nothing recorded. One gives a different howl each time you press.
- **Rows that grow**: touch a value and it becomes a big fader with a minus and a plus. *look* can stand them up as a desk of faders instead.
- **Memories** for every part, with a slow way from one to the next, and a surprise.
- **Panels**: the same patch as a rack. Every part has a plate: jacks coloured by what they carry, ways out on dark ground, a small jack under each knob, and a drawing for its family. Either end of a cable can be picked up and moved to another jack, or let go in the open to take it away. Not loaded until it is switched on. The earlier plates are under look.
- **Whole pixels**: letters, lines and shading are made of dots that sit exactly on the screen's own, day and night. *look* goes back to smooth, sets how many times a second things move, and can show a level under every part.
- **A game controller** plays: the left stick is the hand, the buttons are notes.
- **A matrix**: the same cables as a table. Click to join, drag for how much.
- **A field of sounds**: about two hundred variations of your voice, laid out by how they sound. Move the ring among them and the voice becomes what lies there.
- **Cells** are parts made of parts. `three sisters` and `cold survey` are cells: go in and see how they are made.
- **Every part opens** into its recipe, a few lines that can be changed while it sounds.
- **Faces**: a few knobs, faders, pads and lines laid out over a patch turn it into a voice for somebody to play. One knob can move many numbers. Presets go with it.
- **Match** measures a sound of your own, says in words what it is, begins a voice from it and brings it nearer.
- **Percussion**: a beat that is late on purpose, a low drum, found things and shaped hiss that never sound twice the same.
- **Yours** keeps what you save, with the versions before it. In the programs for Windows and Mac it is a folder of your own: Documents/Marrow Patches, or any other you choose there. Save writes files into it, and patches you put in it by hand show up.
- **A synthesizer on one page**: a voice as one file that plays in any browser.
- **Export** gives a zip: the patch, one JavaScript module, one C file and a note on how to use them.

## Running it

Windows: take `Marrow-win64.zip` from the releases, unpack all of it, run `Marrow.exe`. It is not signed, so Windows asks once.

Mac: take `Marrow-mac.zip` ([docs/MAC.md](docs/MAC.md)). Android 8 or later: take `Marrow-android.apk` ([docs/ANDROID.md](docs/ANDROID.md)). Neither is signed by a store, so each asks once.

With a finger: tap a dot on the right of a part, then tap where the cable should go, or drag from the dot and let the end snap. Tap a cable or a part for a small bar: take away, how much, join, closer. Closer shows one part alone. Centre brings you back to the middle, and once more shows everything. Below the patch, two fingers spread or slide the picture.

iPhone and iPad: open the page in Safari, or sideload `Marrow-ios-unsigned.ipa`: [docs/IPHONE.md](docs/IPHONE.md).

From this folder: `Start Marrow.bat`, or `node tools/serve.mjs`, then open http://localhost:4848. There is nothing to install or build.

## More

- [docs/PARTS.md](docs/PARTS.md): every part, its ins and outs.
- [docs/CIRCUITS.md](docs/CIRCUITS.md): from a module you know to the part that does it.
- [docs/PANELS.md](docs/PANELS.md): the banana panels, how to patch them, and which is after which.
- [docs/RECIPES.md](docs/RECIPES.md): the small language parts are written in.
- [docs/SHARING.md](docs/SHARING.md): giving a voice to another project or chat.
- [docs/VOICE.md](docs/VOICE.md): what a voice file with a face holds.

## Files

`src/lang.js` turns a patch into code, `src/c.js` into C, `src/kit.js` is every part, `src/host.js` plays it in the page. `app/` is the screen, `patches/voices.js` the voices and cells, `desktop/` the Windows window, `ios/` the iPhone app, `android/` the Android app.

`node tools/test.mjs` checks every part and voice, compares the C with the JavaScript (it wants gcc) and tries 200 random patches. `node tools/ui.mjs` drives the page with a mouse in a hidden, muted browser (it wants Playwright). `node tools/ui2.mjs` does the same for faces, keeping and matching, `node tools/ui3.mjs` for the ink, `node tools/ui5.mjs` for the scope, `node tools/radar.mjs` for the radar and the gritty look, `node tools/phone.mjs` and `node tools/phone2.mjs` do it with fingers on a small screen, `node tools/ui6.mjs` for the matrix and the field, `node tools/look.mjs` for the pixels at five screen scalings, and `node tools/circuits.mjs` for the slopes and chaos. `node tools/more.mjs` measures the parts in `src/more.js`. `node tools/test.mjs 1/4` to `4/4` run side by side. `node tools/art/pen.mjs` works out the pen's pictures again. `node tools/parts.mjs` writes PARTS.md again. `node tools/pack.mjs` makes the Windows zip
