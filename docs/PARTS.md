# Parts

Written by `node tools/parts.mjs`. The word in code is what a patch file calls it.

## Playing

**Note** `note`. The key that is held: its pitch in octaves from middle C, how hard, for how long.

- in: `tune` Tune
- out: `pitch`, `gate`, `strike`, `vel`, `luck`, `press`

**Hand** `hand`. The pad under the keys: where the hand is, how fast it moves, whether it is down.

- in: `smooth` Smooth
- out: `x`, `y`, `speed`, `down`

**Sound in** `ear`. The microphone or line input, as a source for anything.

- in: `level` Level
- out: `l`, `r`

**Button** `push`. Press it on its face. Join it to anything that is struck, started, opened or restarted. It works with no key down.

- in: `down` Down
- out: `out`, `tick`
- choices: `how` (down while pressed, stays down until pressed again)

**Knob** `knob`. One number to send to many places.

- in: `value` Value
- out: `out`

**Controller** `cc`. A knob, fader, pedal or bend on your midi keyboard, sent wherever you like. A new one listens for the first thing you move.

- in: `value` Value, `low` At the bottom, `high` At the top, `smooth` Smooth
- out: `out`
- choices: `cc` (a number)

## Movement

**Line** `line`. A drawn movement. Points can be dragged, the line between them bent. It has a soft shape and a hard one, and Morph goes from one to the other.

- in: `trig` Start, `rate` Speed, `depth` Depth, `lift` Lift, `morph` Morph, `shake` Shake, `shiver` Shake speed
- out: `out`, `pos`, `end`
- choices: `play` (once, hold at the marked point, go round); `stay` (a number); `from` (a number); `to` (a number)

**Function** `func`. A shape you draw, played round and round at any speed from minutes to a musical pitch. Rise and Fall stretch every climb and every drop, and their curves go from exp to log. Put a sound In: Through is that sound times the shape, Bent is that sound pushed through the shape.

- in: `in` In, `hz` Speed, `rise` Rise, `fall` Fall, `rcurve` Rise, exp to log, `fcurve` Fall, exp to log, `morph` Morph, `vary` Vary, `steps` Steps, `smooth` Smooth, `depth` Depth, `lift` Lift, `fm` FM, `trig` Start
- out: `out`, `through`, `bent`, `end`, `pos`
- choices: `play` (go round, once, wait at the marked point, there and back); `range` (movement, sound); `keep` (rise and fall change the length, the length stays); `start` (from each strike, runs free); `stay` (a number)

**Envelope** `env`. Rise, fall, stay, let go.

- in: `gate` Gate, `rise` Rise, `fall` Fall, `stay` Stay, `away` Let go
- out: `out`, `done`

**Sway** `lfo`. Goes round slowly, or as fast as you like. Shape goes from sine to triangle, saw and pulse.

- in: `hz` Speed, `shape` Shape, `width` Width, `reset` Reset
- out: `out`, `up`
- choices: `start` (free, from each strike)

**Drift** `drift`. A slow wandering that never repeats.

- in: `hz` Speed, `jump` Jump
- out: `out`

**Steps** `steps`. Sixteen drawn heights, one after another.

- in: `clock` Clock, `hz` Speed, `count` How many, `glide` Glide, `reset` Reset
- out: `out`, `tick`, `gate`

**Clock** `clock`. Even beats, or uneven ones.

- in: `hz` Speed, `swing` Swing, `chance` Chance, `width` Width, `reset` Restart
- out: `out`, `half`, `quarter`

**Dice** `dice`. A new random number at each start. Keep makes it repeat the last eight.

- in: `trig` Start, `spread` Spread, `lean` Lean, `keep` Keep, `glide` Glide
- out: `out`

**Follow** `follow`. The loudness of a sound, as a movement.

- in: `in` In, `rise` Rise, `fall` Fall, `gain` Gain
- out: `out`

**Pitch of** `track`. The pitch of a sound, in octaves from middle C.

- in: `in` In, `smooth` Smooth
- out: `pitch`, `sure`

**Slew** `slew`. Cannot move faster than you let it.

- in: `in` In, `rise` Rise, `fall` Fall
- out: `out`

**Weather** `lorenz`. Three movements that pull at each other and never settle. Fast, it is a noise with a pitch.

- in: `hz` Speed, `heat` Heat, `push` Push
- out: `x`, `y`, `z`

**Rungler** `rungler`. Eight switches in a row that pass a bit along: patterns that nearly repeat.

- in: `clock` Clock, `data` Data, `loop` Loop
- out: `out`, `bit`

**Ink** `ink`. Dots of ink on paper, and a sweep that passes over them. Every dot it crosses is a tiny blow, so a thick clot is a roll and bare paper is silence. The dots are alive: they hold on to each other, drift, and pull apart in strings that thin and break. One paper is shared by all the notes, and goes on living between them.

- in: `hz` Sweep speed, `shape` Sweep shape, `turns` Spiral turns, `drag` Drag the sweep, `thick` Viscosity, `life` Restless, `pull` Pull, `home` Remembers, `len` Each lasts, `unlike` Unlike, `again` As first drawn
- out: `out`, `dot`, `dense`, `tension`, `snap`, `x`, `y`
- choices: `go` (always, while a key is held, from each strike)

**Syrup** `syrup`. Makes any movement thick. Thin, it runs after what goes in. Thick, it hangs back and stretches like honey, then lets go all at once and swings into place. Tension climbs as it stretches, Snap is the moment it breaks. Any cable can be made thick this way: right click it.

- in: `in` In, `thick` Viscosity, `reach` Stretches to, `back` Lets go in, `swing` Swings
- out: `out`, `tension`, `snap`

**Six friends** `friends`. After Just Friends: six slopes with one set of controls. Together moves their speeds apart, from all one speed to a harmonic row or its mirror. They are envelopes, movements or six tones.

- in: `hz` Speed, `spread` Together, apart, `ramp` Ramp, `curve` Curve, `fm` FM, `t1` Start 1, `t2` Start 2, `t3` Start 3, `t4` Start 4, `t5` Start 5, `t6` Start 6
- out: `mix`, `one`, `two`, `three`, `four`, `five`, `six`
- choices: `play` (once, while held, go round); `range` (movement, sound)

**Graph** `graph`. After Silt’s sequencer: steps in a ring, and cords that say where to go next. A step can have two cords, and something decides between them each time. Two heads walk the same graph at their own speeds, and can hurry and slow as they go.

- in: `clock` Clock, `hz` Speed, `count` How many, `glide` Glide, `width` Width, `push` Motion, how far, `cycle` Motion, in steps, `ratio` Head two, speed, `start` Head two, start, `pick` Pick, `reset` Reset
- out: `out`, `gate`, `tick`, `two`, `gate2`, `tick2`, `at`
- choices: `fork` (by each step’s odds, in turns, when Pick is open, by the motion); `motion` (steady, rise, fall, arch, decay, swell)

**Phrase** `phrase`. After Ravel’s Chance: makes up a phrase as it goes and remembers it as well as you let it. Memory at 1 is a loop, at 0 it is never the same. Send it to Scale steps to put it in a key.

- in: `clock` Clock, `hz` Speed, `count` How long, `dens` How many sound, `range` Range, `drift` Leaps, `memory` Memory, `base` Middle, `width` Width, `seed` Seed, `reset` Restart
- out: `out`, `gate`, `tick`, `hard`

**Spring** `spring`. After Silt’s mass: a weight on a spring follows what comes in, late, past it and back. Heat makes it tremble. Fast enough, it is a string of one tone.

- in: `in` In, `stiff` Stiffness, `visc` Honey, `heat` Heat, `kick` Kick
- out: `out`, `speed`

**Sediment** `sediment`. After Silt’s memory: slowly builds up while there is sound, and slowly settles away. It remembers across notes how much you have played.

- in: `in` In, `builds` Builds, `settles` Settles, `freeze` Freeze
- out: `out`

**Five pulses** `moons`. One clock, five pulses. Spread to the right: each runs slower than the one before. To the left: each gets its own broken rhythm, another at every notch. Width is how long they stay open.

- in: `hz` Speed, `spread` Spread, `width` Width, `shuffle` Shuffle, `reset` Reset
- out: `a`, `b`, `c`, `d`, `e`

**Bars and beats** `bar`. One tempo for everything: a ramp along each beat and along each bar, and which beat it is.

- in: `tempo` Beats a minute, `beats` Beats in a bar, `reset` Restart
- out: `beat`, `bar`, `tick`, `one`, `count`

**Walk** `walk`. Takes one step at each start, a little up or a little down, and turns back at the walls.

- in: `trig` Start, `step` Longest step, `low` Low wall, `high` High wall, `lean` Lean, `glide` Glide
- out: `out`, `wall`

**Strange map** `chaos`. One small sum fed its own answer. Slow, it is a movement that almost repeats. At the speed of a note it is a tone that breaks into noise.

- in: `hz` Speed, `heat` Heat, `bend` Bend, `glide` Glide, `reset` Reset
- out: `x`, `y`, `tick`
- choices: `how` (logistic, henon, kicked spinner, gingerbread)

## Sources

**Oscillator** `osc`. A plain wave: sine, triangle, saw, pulse and all between. FM goes through zero.

- in: `hz` Pitch, `fm` FM, `pm` Phase, `shape` Shape, `width` Width, `sync` Sync
- out: `out`, `phase`, `turn`

**Operator** `op`. A sine made to be bent: by other operators, by itself, and by leaning its phase over.

- in: `hz` Pitch, `ratio` Ratio, `off` Offset, `pm` Phase in, `back` Feedback, `skew` Skew, `level` Level
- out: `out`

**Partials** `partials`. Sixty-four sines, their heights drawn by hand.

- in: `hz` Pitch, `tilt` Tilt, `even` Even ones, `stretch` Stretch, `reach` Reach, `comb` Comb, `fm` FM
- out: `out`, `odd`, `even`
- choices: `most` (8, 16, 32, 64)

**Sheet** `sheet`. Sixteen waves laid side by side as a surface you carve. Place moves across it.

- in: `hz` Pitch, `place` Place, `fm` FM, `pm` Phase, `warp` Warp, `sync` Tear
- out: `out`, `phase`

**Formant** `formant`. A tone inside a tone: the note is how often it starts, the formant is the pitch within. Five of them can say a vowel.

- in: `hz` Pitch, `at` Formant, `width` Width, `skew` Skew, `breath` Breath, `level` Level
- out: `out`

**Swarm** `swarm`. Eight waves a little apart.

- in: `hz` Pitch, `spread` Spread, `shape` Sine to saw, `count` How many, `fm` FM
- out: `l`, `r`

**Noise** `noise`. Hiss, from dark to thin, and slowed down until it steps.

- in: `colour` Colour, `rate` Rate
- out: `out`, `other`

**Dust** `dust`. Single clicks at random moments.

- in: `hz` How often, `even` Evenness, `spread` Unlike
- out: `out`, `both`

**Recording** `tape`. A recording of your own, played, slowed or scrubbed. Drop a sound file on it.

- in: `trig` Start, `speed` Speed, `tune` Tune, `place` Place, `to` End
- out: `out`, `pos`, `end`
- choices: `rate` (a number); `go` (once, round and round, scrubbed by Place)

**Split tone** `split`. After Mangrove: each cycle starts one rise and one fall, whose length is its own pitch, the formant. When they outlast the cycle they swallow the next one, and the note splits and divides.

- in: `hz` Pitch, `at` Formant, `barrel` Barrel, `air` Air, `fm` FM
- out: `out`, `square`, `slope`
- choices: `keep` (the formant stays put, the formant follows the note)

**Emitters** `emit`. After Silt’s layers: up to six emitters each throw grains of a drawn wave. The pitch is how often, the formant is the wave inside. Coupling makes them pull each other into step, like fireflies; Mask leaves grains out; Scatter makes them unlike.

- in: `hz` Pitch, `at` Formant, `place` Place, `cycles` Waves in a grain, `shape` Block, bell, struck, `count` How many, `spread` Apart, `pull` Coupling, `mask` Mask, `scatter` Scatter, `pm` Phase, `wide` Wide
- out: `l`, `r`, `together`

**Sine and edge** `blend`. A round sine with a saw laid over it in step. Edge is how much saw: the note keeps its full weight and only gains brightness, which no filter does.

- in: `hz` Pitch, `edge` Edge, `hollow` Hollow, `fm` FM, `pm` Phase
- out: `out`, `phase`

**Looper** `loop`. Records while Record is open, then plays it round. Record again and the new goes over the old. Join two buttons to Record and Empty it.

- in: `in` In, `record` Record, `play` Play, `empty` Empty it, `speed` Speed, `keep` Keep the old, `from` From, `to` To, `seam` Seam, `level` Level
- out: `out`, `pos`, `end`, `full`
- choices: `most` (2, 5, 10, 20, 40)

## Touch

**Mallet** `mallet`. Something with weight that meets a surface. Join its Surface to a body’s At and the body pushes back.

- in: `strike` Strike, `time` Softness, `back` Surface, `grit` Grit, `bounce` Bounce, `level` Force
- out: `out`, `touch`

**Bow** `bow`. Sticks and slips. Join Body moves to a body’s Moving, or it has nothing to hold.

- in: `back` Body moves, `speed` Speed, `press` Pressure, `rosin` Rosin, `rough` Roughness
- out: `out`, `slip`

**Breath** `breath`. Blowing. Out goes to a pipe, and the pipe’s Back comes back here.

- in: `press` Pressure, `back` Back, `stiff` Stiffness, `noise` Hiss, `lip` Lips
- out: `out`
- choices: `how` (a reed, an edge, lips)

**Scrape** `scrape`. A tip dragged over a surface that is always the same surface: the same place sounds the same again.

- in: `speed` Speed, `press` Pressure, `fine` Grain, `rough` Roughness, `ridge` Ridges, `from` Surface
- out: `out`, `place`

**Crowd** `crowd`. Many small things knocking: gravel, leaves, sparks, falling rust. Shaking wakes them and they settle.

- in: `shake` Shake, `count` How many, `settle` Settle, `size` Size, `unlike` Unlike, `ring` Ring
- out: `out`, `hits`, `left`

## Bodies

**Body** `body`. A thing that rings: up to sixty-four tones, each of which can be moved by hand, by a cable or by its own line.

- in: `in` Struck here, `hz` Pitch, `ring` Ring, `damp` Highs die, `bright` Brightness, `pos` Place, `pick` Heard at, `turn` Turn into, `stretch` Stretch, `bend` Tension, `hand` Hand on it
- out: `out`, `other`, `at`, `moving`, `left`
- choices: `form` (string, free bar, fixed bar, skin, plate, bell, bowl, pipe wall, cage, rock); `into` (string, free bar, fixed bar, skin, plate, bell, bowl, pipe wall, cage, rock); `most` (4, 8, 16, 24, 32, 48, 64)

**String** `string`. A wave running up and down a string.

- in: `in` Plucked by, `hz` Pitch, `ring` Ring, `damp` Highs die, `stiff` Stiffness, `pos` Place, `buzz` Buzz
- out: `out`, `moving`

**Pipe** `pipe`. A column of air. Blow it with Breath, or put any sound through it.

- in: `in` Blown into, `hz` Pitch, `loss` Loss, `bell` Bell
- out: `out`, `back`
- choices: `end` (closed at one end, open at both)

**Tub** `air`. The air inside a thing: a tub, a chest, a jar. Water makes it smaller and slops about.

- in: `in` In, `hz` Size, `leak` Leak, `water` Water, `slop` Slop speed, `press` Pressure
- out: `out`, `air`
- choices: `most` (a number)

**Circuit** `circuit`. A coil, a capacitor and a diode, kicked: the way old drum machines ring. It sounds higher while it is loud.

- in: `in` Kick, `hz` Pitch, `ring` Ring, `drop` Drop, `diode` Diode, `lean` Lean, `drive` Drive
- out: `out`, `coil`

**Meeting** `meet`. Where three waves meet: strings tied together, or pipes that branch. Each gets back what the others sent and some of its own. Join each In to what comes from a Delay, and each out back into it.

- in: `a` A, `b` B, `c` C, `wa` Weight A, `wb` Weight B, `wc` Weight C, `loss` Loss
- out: `a`, `b`, `c`, `here`

## Percussion

**Beat** `beat`. Six rows of sixteen steps, each out a blow for something to be struck with. What makes it breathe is under it: swing holds back every second step, late is a hand that is never quite on time, spread lets some blows be quieter, ghosts add soft ones nobody wrote.

- in: `clock` Clock, `tempo` Beats a minute, `count` How many, `swing` Swing, `late` Late, `spread` Loud and soft, `odds` Odds, `ghosts` Ghosts, `reset` Reset
- out: `a`, `b`, `c`, `d`, `e`, `f`, `step`

**Thump** `thump`. A low drum: a tone that falls fast and stays. From and Drop are the knock, Hold and Fall are the weight.

- in: `strike` Strike, `hz` Lands on, `from` Falls from, `drop` Drop, `hold` Hold, `fall` Fall, `knock` Knock, `tone` Knock, tone, `drive` Drive, `skin` Skin, `unlike` Unlike
- out: `out`, `env`

**Found thing** `tick`. A small object, tapped: a spoon, a twig, a cup, a lid. Six short tones that are never tuned quite the same twice. Unlike is how much each tap differs.

- in: `strike` Strike, `hz` Tone, `apart` Tones apart, `fall` Fall, `hard` Soft to hard, `grit` Grit, `lean` Low or high, `bend` Bend, `unlike` Unlike, `count` How many tones, `wide` Wide
- out: `l`, `r`

**Shaped hiss** `hiss`. Hats, brushes, shakers, paper, claps: noise in a shape. Crumbs breaks it into single grains. Repeats makes a clap of it.

- in: `strike` Strike, `hz` Tone, `narrow` Narrow, `rise` Rise, `fall` Fall, `crumbs` Crumbs, `times` Repeats, `gap` Gap, `bend` Bend, `unlike` Unlike, `wide` Wide
- out: `l`, `r`

**Punch** `punch`. More or less of the blow, more or less of what follows it. It hears the shape of a sound, not how loud it is.

- in: `in` In, `blow` The blow, `after` What follows, `speed` Speed, `gain` Level
- out: `out`, `gain`

**Duck** `duck`. One sound makes way for another: join the drum to Key and everything else to In.

- in: `in` In, `other` In, right, `key` Key, `depth` How far, `touch` Touch, `hold` Hold, `back` Comes back
- out: `l`, `r`, `way`

## Filters

**Edge** `filter`. A filter built to be tuned at its edge: how steep, how the stages stand apart, how it bites, leans and growls just where it cuts.

- in: `in` In, `hz` Cutoff, `res` Resonance, `type` Low, band, high, `apart` Stages apart, `bite` Bite, `lean` Lean, `growl` Growl, `keep` Keep the lows, `drive` Drive
- out: `out`, `low`, `band`, `high`
- choices: `stages` (1, 2, 3, 4)

**Ladder** `ladder`. Four poles in a ring, each with its own out, so you can mix your own slope.

- in: `in` In, `hz` Cutoff, `res` Resonance, `drive` Drive, `lean` Lean
- out: `out`, `p1`, `p2`, `p3`, `high`

**Throat** `vowel`. Five bands where a voice has them. Vowel goes ah, eh, ee, oh, oo.

- in: `in` In, `vowel` Vowel, `shift` Size, `sharp` Sharpness
- out: `out`

**Low pass gate** `gate`. A lamp and a light cell: louder is also brighter, and it closes slowly.

- in: `in` In, `open` Open, `fall` Fall, `bright` Brightness
- out: `out`, `lamp`

**Comb** `comb`. A very short echo fed back: a row of teeth.

- in: `in` In, `hz` Pitch, `back` Feedback, `damp` Highs die, `mix` Mix
- out: `out`, `wet`

**Phase stages** `phaser`. Turns the phase without touching the level. In a loop it bends pitch; mixed, it cuts notches.

- in: `in` In, `hz` Centre, `apart` Apart, `back` Feedback, `mix` Mix
- out: `out`, `wet`
- choices: `stages` (1, 2, 4, 6, 8, 12)

**Bump** `eq`. Raises or lowers one region.

- in: `in` In, `hz` Where, `gain` Gain, `wide` Width
- out: `out`

**Straight gate** `ramp`. Opens and closes in a straight line, so repeated notes breathe where others click. Darken makes it lose brightness as it closes.

- in: `in` In, `open` Open, `rise` Rise, `fall` Fall, `dark` Darken
- out: `out`, `level`

**Poles and zeros** `roots`. A filter from its bare bones: one frequency it rings at, one it swallows. A few in a row make any filter there is.

- in: `in` In, `pole` Rings at, `ring` For how long, `zero` Swallows, `depth` How well, `gain` Gain
- out: `out`, `poles`, `zeros`

**All through** `through`. Lets every pitch through as loud as it was, but some later than others. One turns a click to a chirp, several blur it into a room.

- in: `in` In, `time` Time, `amt` How much, `mix` Mix
- out: `out`, `wet`

**Sixteen bands** `bank`. Sixteen narrow filters side by side, their heights drawn by hand. Odd and even can go to different ears.

- in: `in` In, `low` Lowest, `high` Highest, `sharp` Sharpness, `tilt` Tilt, `slide` Slide
- out: `out`, `odd`, `even`

## Spectrum

**Vocoder** `vocoder`. One sound speaks through another, band by band. Either can be anything in the patch.

- in: `voice` What speaks, `through` What it speaks through, `low` Lowest, `high` Highest, `sharp` Sharpness, `rise` Rise, `fall` Fall, `shift` Shift bands, `hold` Hold, `hiss` Hiss through
- out: `out`, `other`
- choices: `bands` (8, 12, 16, 24, 32, 40)

**Shift** `shift`. Moves every part of a sound up or down by the same number of Hz, so a chord turns to metal. It goes through zero.

- in: `in` In, `by` By, `back` Feedback
- out: `up`, `down`, `both`

**Smear** `smear`. The sound taken apart into 512 thin bands, held, blurred, stretched and put back.

- in: `in` In, `freeze` Freeze, `blur` Blur, `stretch` Pitch, `slide` Slide, `thin` Thin out, `scatter` Scatter, `mix` Mix
- out: `out`

**Three layers** `bands`. Low, middle and high, which add up to what went in.

- in: `in` In, `low` Low edge, `high` High edge
- out: `low`, `mid`, `high`

**Quarter turn** `quarter`. The same sound twice, one a quarter of a wave behind the other at every pitch. From the two come its true loudness and where it is in its wave, with no ripple.

- in: `in` In, `turn` Turn
- out: `out`, `behind`, `loud`, `where`

**Two into one** `cross`. Two sounds taken apart into 512 bands and joined band by band: the tones of one with the loudness of the other, only what they share, only what they do not.

- in: `a` A, `b` B, `sharp` Fine or broad, `hold` Lags, `even` Flatten A, `mix` Mix, `level` Level
- out: `out`
- choices: `how` (A shaped by B, both at once, the quieter of each, the louder of each, A without B)

**Imprint** `imprint`. Takes a short print of one sound and puts every moment of another through it. Print a tap on a tin and the whole patch is inside the tin.

- in: `in` In, `other` Print this, `take` Take a print, `size` Length, `mix` Mix, `level` Level
- out: `out`, `wet`

## Space and time

**Delay** `delay`. Gives back what went in, later. Moving the time bends the pitch.

- in: `in` In, `time` Time, `back` Feedback, `damp` Highs die, `glide` Glide
- out: `out`
- choices: `most` (0.05, 0.5, 2, 5)

**Grains** `grains`. Keeps the last few seconds and plays small pieces of them back. Hold stops the tape under it.

- in: `in` In, `hold` Hold, `ago` How long ago, `size` Size, `rate` How many, `tune` Tune, `scatter` Scatter, `detune` Detune, `shape` Soft to sharp, `even` Evenness, `back` Feedback
- out: `l`, `r`

**Room** `room`. Eight echoes that feed each other.

- in: `in` In, `other` In, right, `size` Size, `ring` Ring, `damp` Highs die, `sway` Sway, `mix` Mix
- out: `l`, `r`, `wet`

**Microcuts** `cuts`. Now and then grabs a sliver of what has just sounded and stutters it, forward or back.

- in: `in` In, `trig` Cut now, `rate` How often, `size` Size, `times` Repeats, `reach` Reaches back, `back` Backward, `edge` Edge, `shrink` Each one shorter, `duck` In place of
- out: `out`, `cutting`

**Sixteen taps** `taps`. One sound given back sixteen times, each as loud as you draw it. Far apart they are a rhythm. A few samples apart they are a filter you draw.

- in: `in` In, `apart` Apart, `bend` Crowd to one end, `back` Feedback, `damp` Highs die, `wide` Wide, `mix` Mix
- out: `l`, `r`

**Squeeze** `squeeze`. A compressor: what is louder than Touch is pushed down. A ratio of 40 is a wall. Key lets another sound do the pushing.

- in: `in` In, `other` In, right, `key` Key, `touch` Touch, `ratio` Ratio, `knee` Soft corner, `rise` Rise, `fall` Fall, `gain` Gain, `mix` Mix
- out: `l`, `r`, `way`

**Hush** `hush`. Shuts when it is quiet and opens when it is not, so only the blow gets through, or only what is under it.

- in: `in` In, `key` Key, `touch` Opens at, `slack` Slack, `rise` Rise, `hold` Hold, `fall` Fall, `depth` How far shut
- out: `out`, `open`
- choices: `how` (lets the loud through, lets the quiet through)

## Small parts

**One pole** `pole`. The smallest filter there is: one capacitor.

- in: `in` In, `hz` Cutoff
- out: `low`, `high`

**Add** `add`. A and B together.

- in: `a` A, `b` B
- out: `out`

**Times** `times`. A times B. A movement in B makes A louder and softer; a sound in B makes new tones.

- in: `a` A, `b` B
- out: `out`

**Mix** `mix`. From A to B.

- in: `a` A, `b` B, `mix` A to B, `gain` Gain
- out: `out`

**Four in** `sum`. Four sounds and their levels.

- in: `a` A, `b` B, `c` C, `d` D, `la` A level, `lb` B level, `lc` C level, `ld` D level
- out: `out`

**From, to** `scale`. Fits a movement between two numbers.

- in: `in` In, `from` At 0, `to` At 1, `bend` Bend
- out: `out`

**Shaper** `shape`. What a diode, a transformer or a fold does to a wave.

- in: `in` In, `drive` Drive, `lean` Lean, `mix` Mix
- out: `out`
- choices: `how` (soft, hard, fold, sine, diode, half, whole, steps, third)

**Hold** `hold`. Remembers one number until told to look again.

- in: `in` In, `trig` Look
- out: `out`

**One sample** `last`. What came in one sample ago. The smallest memory; every filter is made of it.

- in: `in` In
- out: `out`

**All notes** `gather`. From here on, one copy for all the notes together.

- in: `in` In
- out: `out`

**Bits** `crush`. Fewer steps, less often.

- in: `in` In, `bits` Bits, `rate` Rate, `flip` Flip
- out: `out`

**Scale steps** `quant`. Moves a pitch to the nearest note that is switched on.

- in: `in` In
- out: `out`, `moved`

**Sum** `formula`. Your own arithmetic, one line: a, b, c, d go in; t is the last answer.

- in: `a` a, `b` b, `c` c, `d` d
- out: `out`

**In** `inlet`. A way into a cell. Its name is the port’s name.

- in: `in` Value
- out: `out`

**Cell out** `outlet`. A way out of a cell.

- in: `in` In
- out: `out`

**Least, most** `least`. The lowest, the middle and the highest of what comes in, and how far A and B are apart.

- in: `a` A, `b` B, `c` C
- out: `least`, `most`, `middle`, `apart`

**Halves** `halves`. What is above nothing, what is below it, and both turned upward.

- in: `in` In
- out: `up`, `down`, `both`

**Crease** `crease`. Cuts a wave at nothing and pushes the halves past each other, which tears a jump into the middle of it.

- in: `in` In, `push` Push, `lean` Lean
- out: `out`

**Adds up** `addup`. Keeps adding what comes in. With a steady In and going round it is the heart of an oscillator; stopping at the ends, it is a glide or an envelope.

- in: `in` In, `hz` Speed, `leak` Leak, `low` Low end, `high` High end, `reset` Reset
- out: `out`, `end`
- choices: `ends` (stops at the ends, goes round, turns back)

**Memory** `memory`. A row of numbers you can write in one place and read in another. Loopers, wavetables, shift registers and echoes are all this, with different things moving Write at and Read at.

- in: `in` In, `write` Write, `to` Write at, `from` Read at, `size` How many, `keep` Keep the old
- out: `out`

**Drawn table** `table`. Sixty-four heights you draw; In says where to look. An oscillator’s phase makes it a wave, a slow ramp makes it a movement.

- in: `in` Where, `smooth` Smooth
- out: `out`

**Round to** `steady`. Moves a number to the nearest of so many steps.

- in: `in` In, `steps` Steps in one
- out: `out`, `left`

**Four by four** `grid`. Four in, four out, and a level for every crossing: sixteen of them, each of which can be moved. Feed the outs back to the ins through delays and it is a room.

- in: `a` A, `b` B, `c` C, `d` D, `a1` A to 1, `a2` A to 2, `a3` A to 3, `a4` A to 4, `b1` B to 1, `b2` B to 2, `b3` B to 3, `b4` B to 4, `c1` C to 1, `c2` C to 2, `c3` C to 3, `c4` C to 4, `d1` D to 1, `d2` D to 2, `d3` D to 3, `d4` D to 4
- out: `one`, `two`, `three`, `four`

**Send** `send`. Goes to every Take of the same name with no cable between them, in and out of cells too. Several Sends of one name are added together.

- in: `in` In
- out: `out`

**Take** `take`. Hears every Send of the same name. Change the name of both and they stay together.

- in: `in` And this, `level` Level
- out: `out`

**Keep between** `between`. What goes past the walls stops there, comes in at the other side, or is folded back. On a loud sound the last two make new tones.

- in: `in` In, `low` Low wall, `high` High wall
- out: `out`, `past`
- choices: `how` (stops, comes in at the other side, folds back)

**Turn into** `turn`. One kind of number into another: pitch and hz, decibels and level, seconds and speed.

- in: `in` In, `gain` Times
- out: `out`
- choices: `how` (octaves from middle c, into hz, hz, into octaves, key number, into octaves, octaves, into key number, decibels, into level, level, into decibels, seconds, into hz, octaves, into times)

**Round and across** `polar`. Two numbers as a point on paper: across and up into how far and which way, or the other way about.

- in: `a` Across, or far, `b` Up, or way
- out: `a`, `b`
- choices: `how` (across and up, into far and way, far and way, into across and up)

**Ramp maths** `ramps`. Takes any ramp that climbs from 0 to 1 and makes others in step with it: faster, slower, late, bent. Feed them to a Drawn table, a Function or an Above.

- in: `in` Ramp, `times` Times, `over` Over, `late` Late, `bend` Bend, `reset` Restart
- out: `out`, `tick`, `back`, `tri`

**Middle and sides** `sides`. Two ears into what they share and what they do not, and back, wider or narrower.

- in: `l` Left, `r` Right, `wide` Wide, `turn` Turn
- out: `l`, `r`, `middle`, `side`

**Centre** `centre`. Takes away what does not move, so a sound sits on the middle line again. Put it after anything that leans.

- in: `in` In, `hz` Below
- out: `out`, `lean`

**How it moves** `moved`. How fast something is changing, and whether it goes up, down or stays.

- in: `in` In, `least` Counts as still, `smooth` Smooth
- out: `speed`, `step`, `up`, `down`, `still`

## Logic

**Above** `compare`. Open while A is above B. Slack stops it chattering.

- in: `a` A, `b` B, `slack` Slack
- out: `out`, `not`, `edge`

**Logic** `logic`. And, or, one or the other, and a switch that flips.

- in: `a` A, `b` B
- out: `and`, `or`, `either`, `flip`

**Divide** `divide`. One pulse out for every so many in.

- in: `in` In, `by` By, `reset` Reset
- out: `out`, `ramp`

**Switch** `pick`. One of four, chosen by a number, or faded between.

- in: `a` A, `b` B, `c` C, `d` D, `which` Which, `fade` Fade
- out: `out`

**Moment** `edge`. A tick the moment something opens, shuts, or either.

- in: `in` In
- out: `opens`, `shuts`, `either`

**Pulse** `pulse`. Opens for a set time after each tick. Late waits first.

- in: `in` In, `time` Time, `late` Late
- out: `out`, `done`

**Coin** `coin`. Each gate goes one way or the other, by chance.

- in: `in` In, `chance` Chance of A
- out: `a`, `b`

**Send to** `route`. One sound to one of four places, or between two of them.

- in: `in` In, `which` Which, `fade` Fade
- out: `a`, `b`, `c`, `d`

**Count** `count`. Adds one at each tick, between any two numbers, round and round or there and back. Through is how far along it is, 0 to 1.

- in: `in` Up, `down` Down, `reset` Reset, `low` Lowest, `high` Highest, `by` By
- out: `out`, `through`, `end`
- choices: `how` (round and round, there and back, stops at the end)

**Bag** `bag`. Draws numbers out of a bag without looking, each once, until it is empty. Then all go back in.

- in: `trig` Draw, `count` How many, `refill` Fill it again
- out: `out`, `through`, `end`

**Likely next** `likely`. Four places and how likely it is to go from each to each other. Draw the odds: four bars from the first place, four from the second, and so on.

- in: `trig` Go, `heat` Any way it likes, `reset` Back to the first
- out: `at`, `a`, `b`, `c`, `d`

**Take turns** `turns`. Each blow goes to the next of up to eight: in order, there and back, or by chance but never the same one twice.

- in: `in` In, `count` How many, `reset` Restart
- out: `a`, `b`, `c`, `d`, `e`, `f`, `g`, `h`, `at`
- choices: `how` (in order, there and back, by chance)

**Hand along** `pass`. At each tick A looks at what comes in, and gives what it had to B, B to C, C to D. One tune becomes a round.

- in: `in` In, `clock` Tick
- out: `a`, `b`, `c`, `d`

**Even spread** `spread`. So many hits laid as evenly as they will go over so many steps. Three over eight is a rhythm half the world knows.

- in: `clock` Clock, `hits` Hits, `steps` Over, `turn` Turned by, `reset` Restart
- out: `out`, `rest`, `first`, `at`

**Time between** `since`. A stopwatch: how long between one tick and the next, as seconds and as a speed. Play a beat by hand and send Speed to a clock.

- in: `in` Tick, `most` Give up after
- out: `time`, `speed`, `now`

**Not too often** `patient`. Lets a tick through, then none until the time is up.

- in: `in` In, `time` Wait
- out: `out`, `missed`

## Bits

**Byte steps** `word`. Up to 64 steps, each one a byte: eight switches, worth 128 down to 1. It counts round by any number you like, so counting by 3 or 5 finds other tunes in the same steps. The row under them says which steps sound.

- in: `clock` Clock, `hz` Speed, `count` How many, `by` Count by, `width` Width, `place` Place, `reset` Reset
- out: `out`, `gate`, `tick`

**Byte counter** `counter`. Counts up by any step and starts over after 255. Its bits are the clock divided by 2, 4, 8 and on.

- in: `clock` Clock, `by` Count by, `reset` Reset
- out: `out`, `over`

**To byte** `tobyte`. Listens to a sound or a movement and writes it as a byte, at each beat of a clock, or all the time.

- in: `in` In, `clock` Clock, `gain` Gain, `lift` Lift
- out: `out`
- choices: `from` (from -1 to 1, from 0 to 1)

**Byte apart** `bits8`. A byte in, its eight switches out, each a gate of its own. Joined to Byte together with some crossed over, it is a sound mangler.

- in: `in` In
- out: `b128`, `b64`, `b32`, `b16`, `b8`, `b4`, `b2`, `b1`

**Byte together** `unite`. Eight switches in, one byte out. Sound is the same byte from -1 to 1.

- in: `b128` 128, `b64` 64, `b32` 32, `b16` 16, `b8` 8, `b4` 4, `b2` 2, `b1` 1
- out: `out`, `sound`

**Byte logic** `bytes`. Does things to the eight switches of a byte, in this order: slide them along, turn them round, join them with another byte, flip some, keep only some.

- in: `in` In, `other` Other, `slide` Slide, `turn` Turn
- out: `out`, `sound`
- choices: `how` (one or the other, both, either, added, the larger)

**Byte table** `jena`. Looks a byte up in one of sixteen tables and gives what is written there. After a step it rewrites the tune; after an oscillator’s phase it is a gritty wave of its own.

- in: `in` In, `shift` Shift, `into` Tables on, `fade` Fade to next
- out: `out`, `sound`
- choices: `table` (sine, triangle, straight, square, exp, dome, sine twice, sine three times, half sine, gray, mirror, times 3, times 5, stairs, bent sine, and)

**Byte queue** `queue`. A row of boxes the byte is passed along, one box a beat. Loop puts what falls out back in, so a phrase goes round; Scramble flips a switch now and then; Slip makes the small bits come later than the large ones. With no clock it moves at every sample, and does this to sound.

- in: `in` In, `clock` Clock, `stages` Boxes, `loop` Loop, `scramble` Scramble, `slip` Slip
- out: `out`, `sound`

**Pins** `pins`. A board of pins. Rows are the eight switches of the byte, columns are eight outs. A pin says: when this switch is on, open that out.

- in: `in` In, `gate` While
- out: `a`, `b`, `c`, `d`, `e`, `f`, `g`, `h`

**Byte to pitch** `degree`. Turns a byte into a note of the scale you switch on: 0 is the lowest, 255 the highest.

- in: `in` In, `range` Range, `base` Lowest
- out: `out`, `moved`

## Measuring

**Scope** `scope`. An oscilloscope. Join anything to A and B, press the small square on it to switch it on, and look closer in the strip below. Off, it costs nothing.

- in: `a` A, `b` B, `time` Across
- out: `a`, `b`
- choices: `on` (off, on)

**Measure** `measure`. What a sound is, in numbers that can move other things: how loud, its peak, how far it leans, how bright, how noisy.

- in: `in` In, `over` Over
- out: `loud`, `peak`, `middle`, `bright`, `noisy`

**Hears a blow** `onset`. Ticks when something in a sound begins: a drum, a pluck, a tap on the microphone. Join it to a Mallet and your table is the drum.

- in: `in` In, `touch` Touch, `least` Quieter is nothing, `wait` Wait
- out: `out`, `hard`

## Out

**Pan** `pan`. Between the two ears.

- in: `in` In, `pan` Pan, `level` Level
- out: `l`, `r`

**Out** `out`. To your ears.

- in: `in` Both, `left` Left, `right` Right, `level` Level
- out: `l`, `r`
