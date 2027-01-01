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

**Radar** `radar`. Balls rolling on a surface, and a sweep that finds them. Throw one and it keeps going: over hills, round holes, off the walls and off the others. Each one it finds is a blow, two that come close are a warning, and where they are and how fast they go can move anything.

- in: `launch` Throw, `tiltx` Tilt across, `tilty` Tilt up, `rub` Friction, `time` Time, `hz` Sweep speed, `hill` Hills, `bounce` Bounce, `pull` Pull together, `near` Warns within, `every` Throws again, s, `len` Pulse length
- out: `x`, `y`, `speed`, `far`, `angle`, `x2`, `y2`, `x3`, `y3`, `ping`, `where`, `hit`, `near`, `zone`
- choices: `start` (each key throws them, only throw does, they roll while a key is held); `sweep` (a line that turns, a ring that grows, a line that crosses); `edge` (walls, out one side, in the other); `meet` (they knock, they pass)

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

**Sample by steps** `taker`. After the Befaco Sampling Modulator. A tone or a slow beat that takes samples of what comes in, and eight steps that say which beats count. A step drawn up ticks, one near the middle keeps silent, and one drawn down starts the row again. With nothing joined it samples a noise of its own.

- in: `in` In, `clock` Clock, `hz` Speed, `reset` Restart, `which` Only on ticks, `glide` Glide
- out: `out`, `tick`, `square`, `step`

**Eight chances** `chances`. After the Befaco Random8. Eight random values change at every beat, and each can be told to repeat itself: draw its bar up and it goes round what it has, draw it down and it is new every time. Each has a row of its own length, so the eight never line up for long.

- in: `clock` Clock, `hz` Speed, `count` How long a row, `apart` Lengths apart, `reset` Restart, `glide` Glide, `tone` Whole steps
- out: `tick`, `o1`, `o2`, `o3`, `o4`, `o5`, `o6`, `o7`, `o8`

**Four sways** `sways`. After the Xaoc Batumi. Four slow waves that can each go their own way, or stay a set part of a turn behind the first, or go a whole number of times slower or faster than it. Two, Three and Four say how far apart, how late or how many times.

- in: `hz` Speed, `two` Two, `three` Three, `four` Four, `reset` Restart, `size` Size
- out: `a`, `b`, `c`, `d`, `gateA`, `gateB`, `gateC`, `gateD`
- choices: `how` (each its own, a turn behind, times slower, times faster); `wave` (sine, triangle, saw up, saw down, random steps, random glides)

**Contours** `contours`. After the Xaoc Zadar. Sixteen drawn-out shapes for a blow to set off, from a pluck to a bouncing ball to a torn sheet. Any of them can be stretched toward one end, turned over, turned round, made late, repeated smaller and smaller, or gone round for ever. End sets off the next one.

- in: `go` Start, `time` Time, `into` Shapes on, `bend` Stretch, `again` Times, `fade` Each smaller, `late` Late, `round` Backwards, `over` Upside down, `size` Size
- out: `out`, `end`, `open`
- choices: `shape` (rise and fall, pluck, swell, backwards, two blows, stairs down, stairs up and down, shiver, bouncing, thumb, late, three hills, breath, gate, crumbs, tear); `how` (once, while held, go round)

## Slopes and folds

**Slope** `slope`. After the Serge slope generator, one half of it. A climb and a drop that can be nearly anything: an envelope, a follower, a slur, a movement, a tone, a delay for a tick. While it is on its way a new trigger is not heard, so a fast clock comes out divided.

- in: `in` In, `trig` Trigger, `rise` Rise, `fall` Fall, `both` Both faster, `bend` Bend
- out: `out`, `under`, `climbs`, `end`
- choices: `go` (once, go round, wait at the top while held)

**Smooth and stepped** `smooth`. After the Serge smooth and stepped generator: one half slides, the other takes a value and keeps it. With nothing joined, the smooth half swings by itself and the stepped half samples it at every turn. Coupler says which of them is higher.

- in: `in` Smooth in, `rate` Smooth, time, `hold` Hold, `step` Stepped in, `take` Take, `slide` Stepped, time
- out: `smooth`, `stepped`, `coupler`, `hot`, `turn`
- choices: `a` (slides after what comes in, swings by itself); `b` (keeps what it takes, climbs by what it takes)

**Folds** `multiply`. After the Serge wave multipliers, its three sections in one. Square up leans a sound toward a square. Odd folds turn it back on itself up to eleven times, which adds odd overtones. Even folds stand its lower half up, three times over.

- in: `in` In, `fold` How far, `second` Second in, `soft` Soft corners
- out: `out`, `square`
- choices: `how` (square up, odd folds, even folds)

**Three bends** `bends`. After the Serge triple waveshaper. Each one lets a sound climb, then lets it fall back the harder it is pushed, so a saw comes out nearly a sine, and further on something else. They follow each other unless you join something to the second or third.

- in: `in` In, `one` First, `two` Second, `three` Third, `lean` Lean, `in2` Second in, `in3` Third in
- out: `out`, `first`, `second`

**Timbral oscillator** `timbral`. After the Serge new timbral oscillator. One wave that turns from sine through triangle and saw to pulse, with each plain wave beside it, a slur on its pitch, and FM that goes through zero.

- in: `hz` Pitch, `wave` Wave, `slur` Slur, `fm` FM, `sync` Sync, `width` Width
- out: `out`, `sine`, `triangle`, `saw`, `pulse`

**Ten resonances** `tenband`. After the Serge resonant equalizer. Ten bands at uneven places, from 29 hz to 11 khz, so that they never sound like a chord. Each can be drawn up until it rings or down until it is gone. What leaves can go round again.

- in: `in` In, `back` Go round, `ring` Ring, `much` How much
- out: `out`, `odd`, `even`

**Struck filter** `struck`. After the Serge variable Q filter. Four ways out at once, and a strike that rings it like a small drum with no sound going in. Keep level stops a high resonance from shouting. Near the top it sings by itself.

- in: `in` In, `hz` Pitch, `ring` Resonance, `strike` Strike, `level` Keep level, `drive` Drive
- out: `out`, `low`, `high`, `notch`

**Inclining filter** `incline`. After the Serge variable slope filter. The steepness of the cut is itself a movement, from nothing at all to a sharp edge, on three ways out at once.

- in: `in` In, `hz` Cutoff, `steep` Steepness, `ring` Resonance, `second` Second in
- out: `low`, `band`, `high`

**Window** `window`. After the Serge variable bandwidth filter. Lets one stretch of a sound through, as wide as you like, without any ringing of its own. Rest is everything outside the window.

- in: `in` In, `hz` Middle, `wide` Width
- out: `out`, `rest`

**Ring** `ring`. After the Serge ring modulator. Slides from the first sound alone, through one shaking the other, to only their sums and differences. Leak is what a real one lets past.

- in: `a` A, `b` B, `depth` Depth, `leak` Leak, `bite` Bite
- out: `out`, `shaken`

**Every so many** `stairs`. After the Serge divide by N comparator. Counts each time A climbs over B, ticks at every so many, and climbs a stair of whole tones as it counts, which is a melody.

- in: `a` A, `b` B, `by` Every, `slack` Slack, `reset` Reset
- out: `stair`, `tick`, `above`

**By two to eight** `divisions`. After the pulse dividers Ken Stone drew for the Serge, and Divide and Conquer. One clock in, seven slower ones out, all counted from the same first beat.

- in: `in` In, `width` Stay open, `reset` Reset
- out: `by2`, `by3`, `by4`, `by5`, `by6`, `by7`, `by8`

**Long envelope** `long`. After the Serge extended ADSR: wait, rise, fall, stay, let go, one knob that hurries all of it, and a trigger that begins it again without letting go.

- in: `gate` Gate, `again` Again, `wait` Wait, `rise` Rise, `fall` Fall, `stay` Stay, `away` Let go, `both` All faster, `bend` Bend
- out: `out`, `under`, `end`

**Random source** `random`. After the Serge random source: everything it calls random, side by side. A voltage that wanders, one that jumps, ticks at no fixed time, two noises, and a dirty saw that cannot hold its pitch.

- in: `hz` Speed, `take` Take, `loose` Uneven, `saw` Dirty saw
- out: `wander`, `jump`, `ticks`, `white`, `pink`, `dirty`, `taken`

**Touch plates** `plates`. After the Serge touch keyboard sequencer. Sixteen plates with four drawn values each. A clock walks over them, or a key you press jumps to its plate and the walk goes on from there. All reads the four rows one after another, sixty-four in line.

- in: `clock` Clock, `hz` Speed, `count` How many, `glide` Glide on a, `hold` Hold, `reset` Reset
- out: `a`, `b`, `c`, `d`, `all`, `key`, `gate`, `press`
- choices: `way` (forward, backward, there and back, any); `keys` (keys do not touch it, keys touch the plates)

**Crossfade** `fade`. After the Serge crossfaders: from one to the other, evenly loud or in a straight line. Other is what you are not hearing.

- in: `a` A, `b` B, `at` From a to b
- out: `out`, `other`
- choices: `how` (evenly loud, straight)

**Flip** `flip`. After the flip-flop in the Serge active processor. Turns over at every tick, or is set and let go by two different ones.

- in: `in` Turn over, `set` Set, `clear` Clear
- out: `out`, `not`

**Twenty stages** `twenty`. After the long phaser in the Random*Source panels. Twenty stages with a slow sweep of their own, a different one for each ear, and a way back that turns it from a swirl to a pipe.

- in: `in` In, `hz` Centre, `speed` Sweep, `depth` Sweep, far, `back` Go round, `apart` Ears apart
- out: `l`, `r`
- choices: `how` (swirl, only the pitch shakes)

**Bucket flanger** `bucket`. After the bucket brigade flanger in the Random*Source panels. A very short memory that sweeps by itself, or bounces like a dropped ball. The slower its buckets, the darker they carry.

- in: `in` In, `time` Time, `speed` Sweep, `depth` Sweep, far, `bounce` Bounce, `back` Go round, `mix` Mix
- out: `out`, `wet`

**Five cell folder** `timbre`. After the folder in a complex oscillator of the Buchla kind, as it is in the Random*Source low pass gate and timbre panel. Five cells wake up one after another as the sound gets stronger, and each cuts a new valley into it.

- in: `in` In, `fold` Fold, `lean` Lean, `tone` Darken
- out: `out`

**Ten steps** `ten`. After the double ten-step oscillator Ian Fritz drew. One wave of ten drawn heights, read by two dividers of the same fast clock, so the two are always in a simple ratio. Ring is one times the other.

- in: `hz` Pitch, `one` First, slower by, `two` Second, slower by, `mix` Mix, `ring` Ring, `fm` FM
- out: `out`, `first`, `second`, `ring`

**Five edges** `five`. After a shaper Ian Fritz drew: five thresholds that travel through one saw, so one voice comes out as five that drift against each other.

- in: `in` In, `move` Move, `apart` Apart, `hard` Hard, `speed` Drift
- out: `out`, `saws`

**Coupling** `coupler`. In a real case the modules lean on each other through the wires they share. Join the end of your patch to In and these three to a pitch, a fold and a filter: each pass leaves a mark on the next, and the longer it plays the more it has changed.

- in: `in` In, `much` How much, `mark` Leaves a mark, `forget` Forgets in
- out: `pitch`, `fold`, `filter`, `warm`

**Twin slopes** `twin`. After the Befaco Rampage. Two slopes that are envelopes, slurs or loops, and what comes of comparing them: which is higher, the higher of the two, the lower, and a mix that leans from one to the other. Two loops of unlike length make a rhythm in More.

- in: `inA` A in, `goA` A start, `riseA` A rise, `fallA` A fall, `inB` B in, `goB` B start, `riseB` B rise, `fallB` B fall, `bend` Bend, `lean` A to B
- out: `a`, `b`, `mix`, `more`, `high`, `low`, `climbsA`, `climbsB`, `endA`, `endB`
- choices: `how` (once, go round)

**Folds and chops** `kinky`. After the Befaco Chopping Kinky. Two sounds are folded back on themselves, and then a third way out jumps between them: whenever Chop opens, or whenever the second one is above nothing. Chopped at a pitch of its own it tears.

- in: `a` A, `b` B, `foldA` Fold A, `foldB` Fold B, `leanA` Lean A, `leanB` Lean B, `chop` Chop
- out: `out`, `a`, `b`

## Chaos

**Jerk** `jerk`. After the jerk circuits of Nonlinearcircuits: three slow sums in a ring with one bent place in it. It goes round and, once it is hot enough, never the same way twice: cold, it finds a loop and stays in it. At a few hz it is a hand that will not repeat itself, at a few hundred a rough tone.

- in: `hz` Speed, `heat` Heat, `push` Push
- out: `x`, `y`, `z`
- choices: `how` (a crease, two wells, a bowl)

**Three sloths** `sloth`. After the Sloths of Nonlinearcircuits. Three beings that circle two places and cannot decide, the first in the time you set, the others much slower. One turn can last ten hours. Up and down are what is left when they pull against each other. They begin somewhere else each time they are made.

- in: `turn` One turn, `apart` Speeds apart, `heat` Heat
- out: `a`, `b`, `c`, `up`, `down`

**Swirl** `swirl`. Three more ways of never settling: a coil that throws itself out and falls back in, a double scroll like the one in Chua's circuit, and a wanderer that walks through a lattice. Join a sound to Push and it stumbles.

- in: `hz` Speed, `heat` Heat, `push` Push
- out: `x`, `y`, `z`
- choices: `how` (coil, double scroll, lattice)

**Four at once** `hyper`. After the hyperchaos modules of Nonlinearcircuits and Ian Fritz. A fourth sum in the ring makes it come apart in two directions at once, so it is harder to foresee than any of the others. Four outs that belong together.

- in: `hz` Speed, `heat` Heat, `push` Push
- out: `x`, `y`, `z`, `w`
- choices: `how` (thrown out and caught, four in a ring)

**Neuron** `neuron`. After the Neuron of Nonlinearcircuits. Adds up three things and turns over when they come to more than it can stand. A little of what it answers comes back, so it hangs on. With a sound in, it tears; with movements, it decides.

- in: `a` A, `b` B, `c` C, `sense` Can stand, `answer` Answer, `hang` Hangs on, `slow` Slow
- out: `out`, `not`

**Difference** `apart`. After the difference rectifier of Nonlinearcircuits. Two sounds pull up, two pull down. What is left over comes out of one side or the other, never both.

- in: `a` Up, `b` Up too, `c` Down, `d` Down too
- out: `up`, `down`, `both`, `raw`

**Three neurons** `genie`. After GENiE of Nonlinearcircuits. Three neurons that listen to each other and to themselves. Without anything joined they argue. Lay a sound on one and all three answer.

- in: `a` A, `b` B, `c` C, `hz` Speed, `sense` Can stand, `tangle` Tangle
- out: `a`, `b`, `c`, `up`, `down`

**Splash** `splash`. After Let's Splosh of Nonlinearcircuits. Four sounds go in, eight different leftovers come out: every way of setting two against two, and one against the rest.

- in: `a` A, `b` B, `c` C, `d` D
- out: `o1`, `o2`, `o3`, `o4`, `o5`, `o6`, `o7`, `o8`

**Squid** `squid`. After the Squid Axon of Nonlinearcircuits. Four places that hand a value along at every tick. The last comes back to the first twice, once plain and once bent, which is enough to keep it going for ever.

- in: `clock` Clock, `hz` Speed, `in` In, `back` Comes back, `bent` Comes back bent, `slur` Slur
- out: `a`, `b`, `c`, `d`

**Eight doors** `doors`. After Statues of Nonlinearcircuits. One sound, eight ways out, and three gates that spell which door is open. A door that closes can keep the last thing it saw.

- in: `in` In, `one` One, `two` Two, `four` Four
- out: `a`, `b`, `c`, `d`, `e`, `f`, `g`, `h`
- choices: `keep` (shut is nothing, shut keeps the last)

**Four gates, sixteen** `sixteen`. After Numberwang of Nonlinearcircuits. Four gates or plain waves go in, and exactly one of sixteen is open at any moment. Join four slow waves of different speeds and it becomes a drummer.

- in: `a` A, `b` B, `c` C, `d` D, `over` Counts above
- out: `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `g10`, `g11`, `g12`, `g13`, `g14`, `g15`

**Up, none, down** `three`. After Signum of Nonlinearcircuits: says only whether something is above, below or near nothing. Near is as wide as you like. Turned is the second sound, made positive, silent or negative by the first.

- in: `in` In, `near` Near, `other` Second
- out: `out`, `turned`, `above`, `below`

**Halvings** `halvings`. After Divine CMOS of Nonlinearcircuits. A tone or a clock is halved, and halved again, five times. Draw how much of each you want: with a tone it is a rough organ below it, with a clock a stair that repeats after thirty-two.

- in: `in` In, `slur` Slur, `reset` Reset
- out: `out`, `h2`, `h4`, `h8`, `h16`, `h32`

**Two locks** `locks`. After the Mobius PiLL of Nonlinearcircuits: two tones that each try to catch the other. With a light grip they beat, with a firm one they agree, and between the two they quarrel. Join a sound to In and the first chases that instead.

- in: `hz` Pitch, `apart` Second, apart, `grip` Grip, `slow` Slow to follow, `in` In
- out: `out`, `a`, `b`, `word`

**Six at once** `cluster`. After the clusters of Nonlinearcircuits: six rough tones on one chip that hear each other through its walls. Spread takes them from one beating tone to a chord nobody chose.

- in: `hz` Pitch, `spread` Spread, `walls` Hear each other, `round` Round, `unlike` Unlike
- out: `l`, `r`

**Murky echo** `murk`. After Delay No More of Nonlinearcircuits: an echo with too little memory. The longer you ask it to remember, the worse it does: darker, noisier, torn into steps.

- in: `in` In, `time` Time, `back` Go round, `murk` Murk, `mix` Mix
- out: `out`, `wet`

**Little world** `automaton`. After the cellular automata sequencer of Nonlinearcircuits. Sixteen cells in a ring; at each tick every one looks at its two neighbours and one rule out of 256 says whether it lives. 30 and 110 never settle, 90 draws triangles, 184 is traffic.

- in: `clock` Clock, `hz` Speed, `rule` Rule, `stir` Stir, `again` Begin again
- out: `out`, `a`, `b`, `c`, `d`, `alive`

**Inside out** `inside`. After the reverse sigmoid of Nonlinearcircuits. The opposite of soft clipping: the middle is pressed flat and the edges are thrown outward, so a quiet sound almost goes and a loud one snaps.

- in: `in` In, `drive` Drive, `amt` How much
- out: `out`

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

**Even wave** `evens`. After the Befaco Even VCO. Five waves at once from one pitch, and one of them is the reason for it: the note itself with only even harmonics above, hollow and full at the same time.

- in: `hz` Pitch, `fm` FM, `width` Width, `sync` Sync
- out: `even`, `sine`, `tri`, `saw`, `pulse`

**Noise garden** `garden`. After the Befaco Noise Plethora. Ten machines that make noise, each with two things to turn, and a filter behind them. Some hiss, some gnaw, some nearly sing. Grit is single crumbs, from a few a second to a roar.

- in: `x` One, `y` Two, `hz` Filter, `ring` Resonance, `crumbs` Crumbs
- out: `out`, `raw`, `grit`, `white`
- choices: `how` (six radios, crossed sines, rings, held hiss, pinged, worn bits, feedback, teeth, wanderers, blips); `type` (low, band, high, no filter)

**Pocket voice** `pocket`. After the Befaco Pony VCO. Everything a small voice needs in one part: a wave whose FM runs backward past nothing, a fold that makes it brighter, and a level at the end. With nothing in Level it follows the key.

- in: `hz` Pitch, `fm` FM, `index` How much FM, `fold` Fold, `width` Width, `sync` Sync, `level` Level
- out: `out`, `plain`
- choices: `wave` (sine, triangle, saw, pulse)

**Six octaves** `octaves`. After the Befaco Octaves. Six pulse waves, each an octave above the last, their heights drawn by hand. A blow opens all six; Higher dies sooner lets the top ones go first, like a struck pipe organ. With nothing in Blow it stays open while a key is down.

- in: `hz` Pitch, `width` Width, `sway` Widths apart, `blow` Blow, `fall` Fall, `sooner` Higher dies sooner, `fm` FM
- out: `out`, `odd`, `even`

**Throng of sines** `throng`. After the Xaoc Odessa. Up to six hundred and forty sines at once: a row of them, evenly spaced however far you like, tilted, and combed so that some stand out. Warp bends the comb and Slide draws it through the row, which sounds like a tape machine being held by the reel. Up to five rows sing together, a little apart.

- in: `hz` Pitch, `fm` FM, `space` Spacing, `tilt` Tilt, `comb` Comb, `teeth` Teeth, `warp` Warp, `slide` Slide, `apart` Rows apart, `gate` Level
- out: `out`, `odd`, `even`
- choices: `rows` (1, 3, 5); `most` (16, 32, 64, 128)

**Ripples** `ripples`. After the Xaoc Sofia. A plain wave, and in every turn of it two bursts of ripples that begin loud and die away. They start afresh with each turn, so however many there are they stay in tune and sound like a body, a throat or a bell on the note. Warp makes them crowd at one end.

- in: `hz` Pitch, `fm` FM, `base` Plain wave, `one` First, `many1` First, how many, `die1` First, dies, `two` Second, `many2` Second, how many, `die2` Second, dies, `warp` Warp, `sync` Sync
- out: `out`, `plain`, `first`, `second`
- choices: `shape` (round, square, folded)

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

**Four peaks** `chimes`. After the Xaoc Oradea. Four sharp peaks that move together or apart, each with its own blow, its own level and either way up. However long they ring they stay equally loud. Put a sound through them, or strike them and they are four bells.

- in: `in` In, `hz` Pitch, `ring` Ring, `at1` Peak 1, `at2` Peak 2, `at3` Peak 3, `at4` Peak 4, `go1` Blow 1, `go2` Blow 2, `go3` Blow 3, `go4` Blow 4, `level1` Level 1, `level2` Level 2, `level3` Level 3, `level4` Level 4, `all` Blow all
- out: `out`, `o1`, `o2`, `o3`, `o4`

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

**Four strikes** `four`. After the Befaco Percall. Four doors that open at a blow and close in their own time, mixed at the end. A blow in Two shuts One when they are tied, as a closed hat shuts an open one. Two hears One, and Four hears Three, unless you join something else.

- in: `in1` In 1, `in2` In 2, `in3` In 3, `in4` In 4, `go1` Blow 1, `go2` Blow 2, `go3` Blow 3, `go4` Blow 4, `fall1` Fall 1, `fall2` Fall 2, `fall3` Fall 3, `fall4` Fall 4, `hard` Strength, `tieA` Two shuts one, `tieB` Four shuts three
- out: `out`, `o1`, `o2`, `o3`, `o4`, `e1`, `e2`, `e3`, `e4`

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

**Two peaks** `peaks2`. After the Xaoc Belgrad. Two filters in one body, their cutoffs held a set distance apart, in ten ways of joining them. The two peaks can shout equally or one over the other, and Cross lets each one shake the other’s cutoff.

- in: `in` In, `hz` Cutoff, `span` Apart, `ring` Resonance, `lean` Which peak, `drive` Drive, `cross` Cross
- out: `out`, `first`, `second`
- choices: `how` (low, then low, high, then high, one stretch, two stretches, two stretches, one turned over, one hole, two holes, low and stretch, high and stretch, low and high)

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

**Prism** `prism`. After the Make Noise Spectraphon, one side of it. It listens to a sound, splits it into thirty-two harmonics, and sings them back at the pitch you play. Keep writes the spectrum of the moment into a row of thirty-two, and Live to kept plays from that row, where Slide moves along it. Noise and chaos are its other two natures.

- in: `in` In, `hz` Pitch, `fm` FM, `partials` Partials, `slide` Slide, `focus` Focus, `from` Live to kept, `keep` Keep, `down` Even ones move, `sync` Sync
- out: `out`, `odd`, `even`, `sine`, `sub`, `loud`
- choices: `how` (spectrum, noise, chaos)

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

**Nebula** `nebula`. After the Qu-Bit Nebulae v2. A recording goes round and is heard two ways: by a phase vocoder, which can slow it, stop it or turn it back without changing its pitch, and as grains. Blend goes from one to the other. With the Alex T blend both can sound together and the dry sound has its own knob. Drop a recording on it, or open Record and it keeps what comes in; open it again and one whole turn is written down as you hear it.

- in: `in` In, `other` In, right, `record` Record, `blend` Blend, `speed` Speed, `pitch` Pitch, `start` Start, `size` Size, `density` Density, `overlap` Overlap, `window` Window, soft to hard, `dry` Dry, for alex t, `freeze` Freeze, `reset` Reset, `grain` One grain, `empty` Empty it, `wander` Grains, pitch by chance, `strew` Grains, place by chance, `pan` Grains, side by chance, `late` Grains, late by chance, `sizes` Grains, length by chance, `mute` Grains left out, `fm` Grains bent by in, `gain` Gain
- out: `l`, `r`, `pos`, `end`
- choices: `source` (the recording on it, what was recorded here); `blending` (as the module does, alex t, both at once); `again` (one turn, then stop, goes on for ever); `leap` (to any pitch, by whole octaves); `rate` (a number); `most` (5, 10, 20, 40)

**Coil spring** `coil`. After the Befaco Spring Reverb: two coiled springs in a tin tray. Low sounds run along a coil faster than high ones, so every knock comes back as a small falling chirp, again and again. Kick bumps the tray.

- in: `in` In, `kick` Kick, `drip` Drip, `long` How long, `size` Coil, `tone` Dull above, `drive` Drive, `mix` Mix
- out: `out`, `left`, `right`, `wet`

**Ring light** `ringlight`. After the Mannequins Silhouette. Six sounds stand in a ring and a light goes round them. What it falls on comes forward: as it is at Light, late and darkened at Shadow. All the rest stands behind, left and right of the light, and turns as the light turns. Lens says how the back is held: by its level, pressed down by the front, or with its tails cut short. Blur smears the back in time. Nothing feeds back inside: join Shadow to one of the six and it does.

- in: `i1` In 1, `i2` In 2, `i3` In 3, `i4` In 4, `i5` In 5, `i6` In 6, `all` All six, `spot` Spot, once round is 1, `wide` How many it lights, `pull` Pulled to the six, `roam` Roams, `pace` Roams, speed, `focus` Focus: how late, `open` Lens, `blur` Blur, `gain` Gain
- out: `left`, `right`, `light`, `shadow`, `place`, `held`
- choices: `lens` (level, chain: the front ducks it, expand: tails cut short); `mix` (front and back apart, all in left and right)

## Fields of points

**Comb field** `combs`. After Comb of GRM Atelier. Up to sixteen strings with no body, each a very short echo that feeds itself. Across is pitch, up is how long it rings; past twenty seconds it never stops. Warp bends the overtones away from each other, Phase listens in the middle of the string.

- in: `in` In, `other` In, right, `shift` Transposition, `scale` Decay scale, `damp` Damp, `warp` Warp, `phase` Phase, `pre` Predelay, to half a second, `spread` Spread, `gain` Gain, `mix` Mix, `stir` Stir, `pace` Stir speed, `ease` Stir, late to sudden
- out: `l`, `r`
- choices: `moves` (pitch, decay, gain, predelay)

**Tape heads** `heads`. After Time of GRM Atelier. Ten seconds of tape and up to sixteen heads that read it, each with a filter of its own. Slow the tape and it holds more, but worse. Fade: at nothing, moving a head bends the pitch; with some, it slips across without bending.

- in: `in` In, `other` In, right, `scale` Delay scale, `shift` Cutoff, transposed, `back` Feedback, `rotate` Rotate, `band` Bandpass, `fade` Repitch, fade, `speed` Tape speed, `clear` Wipe the tape, `spread` Spread, `gain` Gain, `mix` Mix, `stir` Stir, `pace` Stir speed, `ease` Stir, late to sudden
- out: `l`, `r`
- choices: `moves` (delay, cutoff, gain)

**Shifter field** `shifters`. After Pitch of GRM Atelier. Each point is a pitch shifter with its own memory: two grains that take turns, read faster or slower than they were written. Across is how late, up is how far it is moved. Small grains with Detect off growl; frozen ones can be walked through by hand.

- in: `in` In, `other` In, right, `freeze` Freeze, `scale` Delay ratio, `rate` Rate, `back` Feedback, `window` Window, `detect` Detect, `rotate` Rotate, `clear` Wipe the memory, `spread` Spread, `gain` Gain, `mix` Mix, `stir` Stir, `pace` Stir speed, `ease` Stir, late to sudden
- out: `l`, `r`
- choices: `most` (2, 4, 8); `moves` (delay, pitch, gain)

**Band field** `strips`. After Band of GRM Atelier. Each point lets one stretch of the sound through, or, with its width below nothing, takes one out; all of them are added up. As steep as you like. At the far left a point is a low pass or a high pass. It is forty milliseconds late.

- in: `in` In, `other` In, right, `shift` Transposition, `slope` Slope, in semitones, `bump` Bump, `spread` Spread, `gain` Gain, `mix` Mix, `stir` Stir, `pace` Stir speed, `ease` Stir, late to sudden
- out: `l`, `r`
- choices: `moves` (pitch, width, gain)

**Tone field** `tones`. After Gen of GRM Atelier. Up to sixteen tones that share one wave, mixed from a sine, a triangle, a pulse and a filtered noise. They sound until they are stopped. Put a sound in and each can follow it, or make way for it; with Select up, each hears only its own pitch, which is a vocoder.

- in: `in` In, `other` In, right, `gate` Gate, `ratio` Ratio, `shift` Transposition, `sine` Sine, `sbend` Sine, bent, `tri` Triangle, `tbend` Saw to triangle, `rect` Pulse, `rbend` Square to click, `noise` Noise, `nbend` Noise, low to narrow, `follow` Makes way, follows, `react` React, `select` Select, `spread` Spread, `gain` Gain, `mix` Mix, `stir` Stir, `pace` Stir speed, `ease` Stir, late to sudden
- out: `l`, `r`
- choices: `moves` (pitch, gain, timbre)

**Playheads** `reels`. After Play of GRM Atelier. Drop a recording on it, or open Record and it keeps what comes in. Up to sixteen playheads go round one region of it, each at its own pitch and from its own place. A tiny region with much fade is a cloud of grains; slant at the left makes a drone into blows.

- in: `in` In, `other` In, right, `trig` From the start, `play` Play, `record` Record, `rate` Rate, `shift` Transposition, `place` Position, `dur` Duration, `fade` Fade, `slant` Slant, `bend` Ease, `click` Declick, `spread` Spread, `gain` Gain, `mix` Mix, `stir` Stir, `pace` Stir speed, `ease` Stir, late to sudden
- out: `l`, `r`, `pos`
- choices: `rate` (a number); `loop` (once, round and round); `most` (5, 20, 60); `moves` (position, pitch, gain, duration)

**Distance** `remote`. After Gain of GRM Atelier. A fader that takes a sound away instead of only down: the further, the duller, the later, and the more of the room comes with it. Move it quickly and the pitch bends, as when something drives past.

- in: `in` In, `other` In, right, `gain` Gain, `trim` Trim, `muffle` Muffle, `far` Distance, `gain2` Right, nearer or further
- out: `l`, `r`

**Meters** `meters`. After Viz of GRM Atelier. How loud each ear is, its highest peak, and how alike the two are: a line that stands up is one sound in both, a cloud is two, and a line that lies down is one that will vanish in mono. The picture of its waves and pitches is under scope.

- in: `in` In, `other` In, right, `over` Over
- out: `l`, `r`, `loud`, `alike`

**Agitation** `agitate`. After Agitation of GRM Atelier. Picks a new height at every step and goes there. Its six outs share the knobs, but each wanders by itself. From a drift nobody hears to a plain up and down, from slow to a rattle.

- in: `amp` Amplitude, `hz` Frequency, `ease` Ease, late to sudden, `slant` Slant, `cyclic` Cyclic, `jitter` Jitter, `runs` Running
- out: `a`, `b`, `c`, `d`, `e`, `f`
- choices: `as` (each by itself, all together)

**Tamer** `tame`. After Control of GRM Atelier. One value to steer many things with: it can follow slowly, arrive late, and go on repeating what you did with it. Join a movement to Value and it is a filter for movements.

- in: `value` Value, `smooth` Smoothing time, `slant` Slant, `late` Delay, s, `loop` Loop
- out: `out`

**Peaks** `peaks`. After Peak of GRM Atelier. A rise and a fall, set off by a key or a gate, or going round. Chance decides each time and for each of the four outs separately whether anything happens, so four tones on four outs make their own rhythm.

- in: `trig` Trigger, `time` Time, `slant` Slant, `ease` Ease, log to exp, `wait` Delay, s, `again` Repeat, `chance` Chance, `amp` Amplitude
- out: `a`, `b`, `c`, `d`, `end`
- choices: `hold` (falls at once, waits at the top while held); `round` (once, round and round)

## Banana panels

**Timbral oscillator, panel** `nto`. After the Serge new timbral oscillator, whole. Saw, triangle, sine and pulse side by side, and Variable, which turns from sine through triangle and saw to pulse. Two pitch jacks at once, two more that glide, FM through zero, and a switch that makes all of it a hundred times slower.

- in: `wvc` VC wave, `v1` 1v/oct, `v2` 1v/oct 2, `wamt` VC wave, `fm` In FM, `p1` VC porta, `wave` Wave, `fmvc` VC FM, `p2` Porta 2, `sync` Sync, `lin` Lin FM, `porta` Porta, `fvc` VC F, `fine` Fine, `famt` VC F, `hz` Pitch
- out: `saw`, `tri`, `sine`, `vary`, `pulse`
- choices: `range` (high, low)

**Mixer and fuzz, panel** `mixfuzz`. After the Serge mixer with a fuzz in it. Mix is clean. Fuzz is not, not even with Drive all the way down: pushed further, the top of the wave jumps over to the other side. The second knob adds to the right and takes away to the left.

- in: `drive` Drive, `aux` Aux in, `in1` In 1, `l1` In 1, `in2` In 2, `l2` In 2
- out: `mix`, `fuzz`

**Gate and two oscillators, panel** `gateosc`. After the Serge gate with two sine oscillators under it. The gate opens straight or lets go slowly and goes dull as it shuts, and multiplies by whatever is at Mod. The two sines are quiet partners for FM; the second also gives itself a quarter turn later.

- in: `in` In, `lin` Lin, `log` Log, `gain` Gain, `mod` Mod, `v1` 1v/oct 1, `v2` 1v/oct 2, `both` 1v/o both, `vc1` VC 1, `vc2` VC 2, `a1` VC 1, `a2` VC 2, `f1` Freq 1, `f2` Freq 2
- out: `out`, `sine1`, `sine2`, `cos`
- choices: `how` (straight, soft)

**Wave multipliers, panel** `wavem`. After the Serge wave multipliers: three different ones on one plate. The top one opens like a gate and squares the sound up. The middle one folds it back on itself again and again: the first jack both halves, the second only one. The last stands the lower half up, once, twice, three times.

- in: `in1` In 1, `c1` VC 1, `l1` VC, `in2` In 2, `one2` Half 2, `c2` VC 2, `a2` VC 2, `f2` Fold 2, `in3` In 3, `one3` Also 3, `c3` VC 3, `a3` VC 3, `f3` Fold 3
- out: `o1`, `o2`, `sq3`, `o3`
- choices: `hard` (low, high)

**Smooth, stepped and noise, panel** `gto`. After the Serge smooth and stepped generator with its noises beside it. Smooth slides after what comes in; join Cycle to In and it swings by itself. Stepped takes a new value at each Sample and keeps it: give it the crooked saw at S/H and it is random. Coupler says which of the two is higher.

- in: `rvc` VC smooth, `in1` In, smooth, `ramt` VC rate, `ro` 1v/o smooth, `rate` Rate, `hold` Hold, `take` Sample, `svc` VC stepped, `in2` In, stepped, `samt` VC rate 2, `so` 1v/o step, `srate` Rate 2
- out: `smooth`, `cyc1`, `coupler`, `hot`, `cyc2`, `stepped`, `white`, `pink`, `sh`
- choices: `how` (a step, free, stops)

**Two slopes, panel** `gts`. After the Serge dual slopes. Each climbs and falls once at every Trigger, or follows what comes in as slowly as it is told. Join End to its own Trigger and it goes round, slow as a tide or fast enough to be a note. A clock too fast for it comes out divided.

- in: `t1` Trig 1, `t2` Trig 2, `in1` In 1, `in2` In 2, `o1` 1v/o 1, `o2` 1v/o 2, `vc1` VC 1, `vc2` VC 2, `a1` VC 1, `a2` VC 2, `r1` Rise 1, `r2` Rise 2, `f1` Fall 1, `f2` Fall 2
- out: `out1`, `out2`, `end1`, `end2`
- choices: `to1` (rise, both, fall); `to2` (rise, both, fall)

**Variable Q filter, panel** `vcfq`. After the Serge variable Q filter. Four ways out at once. A tick at Trig strikes it, and it rings like a small drum with nothing going in. The second way in holds itself back as the ring grows, so that it never shouts.

- in: `in1` In, `agc` AGC in, `lev` In, `trig` Trig in, `in2` In 2, `voct` 1v/oct, `qvc` VC Q, `fvc` VC F, `qa` VC Q, `fa` VC F, `q` Q, `hz` Freq
- out: `band`, `high`, `notch`, `low`
- choices: `range` (high, low)

**Stereo mixer, panel** `stereop`. After the Serge stereo mixer. Two ways in, each with its own loudness and place, and a jack to move either. What comes in at Aux goes straight through to its side.

- in: `auxl` Aux l, `auxr` Aux r, `in1` In 1, `in2` In 2, `pc1` VC pan 1, `pc2` VC pan 2, `p1` Pan 1, `p2` Pan 2, `gc1` VC gain 1, `gc2` VC gain 2, `g1` Gain 1, `g2` Gain 2
- out: `left`, `right`

**Positive slews, panel** `pslew`. After the paper-faced Serge positive slew, two of them. The way up takes its time, the way down does not. Start sends it up once; join the lower tick to Start and it goes round, from seconds to a note. Sustain holds it at the top.

- in: `vc1` VC 1, `in1` In 1, `o1` 1v/o 1, `a1` VC 1, `go1` Start 1, `r1` Rate 1, `sus1` Sustain 1, `vc2` VC 2, `in2` In 2, `o2` 1v/o 2, `a2` VC 2, `go2` Start 2, `r2` Rate 2, `sus2` Sustain 2
- out: `out1`, `on1`, `off1`, `out2`, `on2`, `off2`

**Negative slews, panel** `nslew`. After the paper-faced Serge negative slew, two of them. Up at once, down in its own time: a tick at In is a blow that dies away. The tick out says when it is nearly gone.

- in: `vc1` VC 1, `in1` In 1, `o1` 1v/o 1, `a1` VC 1, `r1` Rate 1, `vc2` VC 2, `in2` In 2, `o2` 1v/o 2, `a2` VC 2, `r2` Rate 2
- out: `gone1`, `out1`, `gone2`, `out2`

**Smooth and stepped, panel** `ssgp`. After the paper-faced Serge smooth and stepped generator. One half slides, the other takes a value at each Sample and keeps it. Join Cycle to In and either swings by itself. Coupler says which of them is higher: feed it back and it stops repeating itself.

- in: `rvc` VC smooth, `in1` In, smooth, `ramt` VC rate, `ro` 1v/o smooth, `rate` Rate, `hold` Hold, `take` Sample, `svc` VC stepped, `in2` In, stepped, `samt` VC rate 2, `so` 1v/o step, `srate` Rate 2
- out: `smooth`, `cyc1`, `coupler`, `hot`, `cyc2`, `stepped`
- choices: `how` (a step, free, stops)

**Envelope, panel** `envp`. After the paper-faced Serge envelope generator. It climbs, waits as long as its window is open, and falls. Start sends it off, Cycle keeps it going round, Hold stops it where it is. Size is how high, and Duration stretches the whole of it.

- in: `oct` 1v/oct, `go` Start, `round` Cycle, `size` Size, `hold` Hold, `win` Window, `dur` Duration, `rise` Rise, `da` Duration, `fall` Fall
- out: `end`, `out`, `gate`

**Two gates, panel** `gatep`. After the paper-faced Serge dual gate. Each is opened by its knob, in a straight line at Lin or as the ear hears at Log. Switched to Mod it turns over instead of shutting, so two sounds become their sums and differences.

- in: `in1` In 1, `l1` Gain 1, `lin1` Lin 1, `log1` Log 1, `mod1` Mod 1, `in2` In 2, `l2` Gain 2, `lin2` Lin 2, `log2` Log 2, `mod2` Mod 2
- out: `out1`, `out2`
- choices: `how1` (dc, ac, mod); `how2` (dc, ac, mod)

**Filter, panel** `pfilt`. After the paper-faced Serge filter: low, band and high at once, soft in what it takes in, with a ring that grows slowly and only whistles at the very end. The jack at the top is a plain way through to the outside.

- in: `thru` In, through, `in` In, `fvc` VC freq, `lev` Gain, `fa` VC freq, `hz` Freq, `q` Q
- out: `bal`, `high`, `band`, `low`
- choices: `range` (high, low)

**Equal power processor, panel** `uepap`. After the Serge universal equal power audio processor: four gates in two pairs. The knob at the bottom of a pair fades or pans between its two, evenly loud all the way. Everything can be moved by a jack, and the two at the top are the pairs mixed.

- in: `i12` In 1+2, `i34` In 3+4, `i1` In 1, `i2` In 2, `i3` In 3, `i4` In 4, `c1` VC 1, `c2` VC 2, `c3` VC 3, `c4` VC 4, `g12` Gain 1+2, `c12` VC 1+2, `c34` VC 3+4, `g34` Gain 3+4, `f12` VC pan 1, `p12` Pan 1 2, `p34` Pan 3 4, `f34` VC pan 3
- out: `m13`, `m12`, `m34`, `m24`, `o1`, `o2`, `o3`, `o4`

**Noise source, panel** `noisep`. After the Serge noise source: white, pink, and a crooked saw made to be sampled. Every tick at Sample, or every press, takes a new chance value and keeps it: one from nothing up, one to both sides.

- in: `down` Press, `take` Sample
- out: `white`, `pink`, `sh`, `shb`, `step`, `stepb`

**Pitch and envelope follower, panel** `pefp`. After a pitch and envelope follower of the seventies, as it was built into large Serge systems. Give it any sound: it hears how high it is, how loud it is, and when it begins. Preamp and Compress are the sound itself, PW the same sound as a square.

- in: `in` Line in, `lev` Level, `sens` Trigger, `sens2` Again, `tune` Tuning
- out: `pre`, `comp`, `pw`, `trig`, `gate`, `lin`, `log`, `oct`
- choices: `keep` (track, hold)

**Two mixers, panel** `dualmix`. After the Serge dual audio mixer. Three ways in with a knob each, a fourth that goes straight in, twice over.

- in: `a1` a in 1, `la1` a level 1, `a2` a in 2, `la2` a level 2, `a3` a in 3, `la3` a level 3, `a4` a in 4, `b1` b in 1, `lb1` b level 1, `b2` b in 2, `lb2` b level 2, `b3` b in 3, `lb3` b level 3, `b4` b in 4
- out: `outa`, `outb`

**Extended envelope, panel** `xadsr`. After the Serge extended ADSR: wait, climb, fall, stay, let go, and every one of the five can be moved by its own jack. Trig begins it again without letting go. 1v/oct hurries all of it, as a small thing is quicker than a large one.

- in: `gate` Gate, `trig` Trig, `waitc` VC Delay, `wait` Delay, `risec` VC Attack, `rise` Attack, `fallc` VC Decay, `fall` Decay, `stayc` VC Sustain, `stay` Sustain, `awayc` VC Release, `away` Release, `oct` 1v/oct
- out: `out`, `end`
- choices: `reach` (short, middle, long)

**Ring, panel** `ringp`. After the Serge ring modulator. X and Y each have a jack that makes them louder, and the knob goes from X alone to only their sums and differences.

- in: `y` Y, `yc` VC Y, `x` X, `xc` VC X, `mode` X to X by Y
- out: `out`

**VCA, panel** `vcap`. After the Serge voltage controlled amplifier. One way in that forgets what stands still and one that keeps it, opened in a straight line or as the ear hears.

- in: `ac` AC in, `dc` DC in, `lin` Lin, `log` Log, `gain` Gain
- out: `out`

**Triple waveshaper, panel** `twsp`. After the Serge triple waveshaper. Each lets a wave climb and then turns it over the further it is pushed, so a saw comes out nearly a sine, and further on something new. With the switch at All, what comes in at the first goes into every one that has nothing of its own.

- in: `i1` In 1, `w1` Shape 1, `c1` VC1 1, `d1` VC2 1, `i2` In 2, `w2` Shape 2, `c2` VC1 2, `d2` VC2 2, `i3` In 3, `w3` Shape 3, `c3` VC1 3, `d3` VC2 3
- out: `o1`, `o2`, `o3`
- choices: `all` (apart, all)

**Scaling buffers, panel** `bufp`. After the Serge scaling buffers, two of them. The first knob says how much and which way up, the second lifts or lowers it all.

- in: `sa` Scale a, `oa` Offset a, `ina` In a, `sb` Scale b, `ob` Offset b, `inb` In b
- out: `outa`, `outb`

**Precision oscillator, panel** `pcop`. After the Serge precision oscillator. A plain one that keeps its tune: saw, triangle and a sine, two pitch jacks, and FM.

- in: `fm` FM in, `v1` 1v/oct, `lin` FM in, `v2` 1v/oct 2, `fvc` VC F, `sync` Sync, `fa` VC F, `fine` Fine, `hz` Pitch
- out: `saw`, `sine`, `tri`
- choices: `range` (high, low)

**Universal slopes, panel** `dusgp`. After the Serge dual universal slope generator: one shape with a hundred uses. An envelope, a follower, a slur, a clock, a divider, a slow wave, a tone. VC moves the climb, the fall or both. Join End to Trig and it goes round.

- in: `r1` Rise 1, `in1` In 1, `a1` VC 1, `vc1` VC in 1, `f1` Fall 1, `v1` 1v/oct 1, `t1` Trig 1, `r2` Rise 2, `in2` In 2, `a2` VC 2, `vc2` VC in 2, `f2` Fall 2, `v2` 1v/oct 2, `t2` Trig 2
- out: `end1`, `out1`, `inv1`, `end2`, `out2`, `inv2`
- choices: `to1` (rise, both, fall); `to2` (rise, both, fall)

**Variable bandwidth filter, panel** `vbfp`. After the Serge variable bandwidth filter. A window with two soft edges and no ring of its own: where its middle is and how wide it stands are two knobs and four jacks. Each edge can also be had alone.

- in: `in` In, `wo` 1v/oct width, `fo` 1v/oct freq, `wvc` VC width, `fvc` VC F, `wa` VC width, `fa` VC F, `wide` Width, `hz` Freq
- out: `lo`, `width`, `hib`, `hi`, `lob`

**Two comparators, panel** `cmpp`. Two comparators on a narrow plate. Each says whether what comes in is above its knob, and gives the opposite beside it. A sound becomes a square, a slow movement becomes a tick.

- in: `ina` In a, `ta` Above a, `inb` In b, `tb` Above b
- out: `a`, `na`, `b`, `nb`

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

**Eight ways** `eight`. After the Befaco Muxlicer. A switch that steps through eight places: eight sounds into one, one sound out to eight, or, with nothing joined, a row of eight drawn values. Address picks the step by hand. Gates a step goes from none, whole and half to eight quick ones. Stopped, a Restart plays the row once.

- in: `clock` Clock, `hz` Speed, `play` Play, `reset` Restart, `address` Address, `gates` Gates a step, `soft` Soften, `one` One to eight, `all` All eight, `i1` In 1, `i2` In 2, `i3` In 3, `i4` In 4, `i5` In 5, `i6` In 6, `i7` In 7, `i8` In 8
- out: `out`, `gate`, `end`, `tick`, `o1`, `o2`, `o3`, `o4`, `o5`, `o6`, `o7`, `o8`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`

**Burst** `burst`. After the Befaco Burst. One blow becomes a handful: how many, how quick, whether they hurry or tire, how evenly they fall and how many go missing. Fading goes down with each, to strike softer. Round, it begins again by itself.

- in: `go` Start, `many` How many, `hz` Speed, `hurry` Hurry, `loose` Uneven, `chance` Chance, `fade` Fade
- out: `out`, `fading`, `open`, `end`
- choices: `how` (once, go round)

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

**Counted tone** `counted`. After the Xaoc Berlin. An oscillator that is only a counter: Byte climbs from 0 to 255 once in every turn. Send Byte through any of the byte parts and back into Return, and what they do to numbers becomes the shape of the wave.

- in: `hz` Pitch, `fm` FM, `sync` Sync, `back` Return, `turn` Counts round
- out: `byte`, `out`, `saw`, `square`, `over`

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
