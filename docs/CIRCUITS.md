# From modules to parts

Which part to reach for when you know a module from the Serge system, Random\*Source or Nonlinearcircuits. The parts are Marrow's own: each does what the module is known for, worked out again from public descriptions, not from anybody's schematic or program, and tuned by measuring, not against the hardware. They are not made or approved by the people named here, whose names belong to them.

The parts menu finds these too: type `serge`, `random source`, `nonlinearcircuits`, `chua` or a module's name.

## Serge and Random\*Source

| module | in marrow |
|---|---|
| Dual Universal Slope Generator, DUSG XL, Dual Slopes, DTG, Positive and Negative Slew | two of **slope** `slope`; also **slew**, **follow** |
| Smooth and Stepped Generator, Noise and stepped | **smooth and stepped** `smooth`, with its coupler |
| Random Source, Noise Source, Random Voltage Generator | **random source** `random`; also **noise**, **dice**, **drift** |
| Triple Comparator, Schmitt trigger | **above** `compare`, **every so many** `stairs` with every set to 1 |
| N Comparator, Pulse Divider, Divide by N | **every so many** `stairs`, **by two to eight** `divisions`, **divide** |
| Boolean Logic, Active Processor's flip-flop | **logic**, **flip** `flip` |
| Peak and Trough | **least, most** `least` |
| Touch Keyboard Sequencer (TKB), 8-stage and 16-stage Sequencers, Programmer | **touch plates** `plates`; also **steps** |
| Dual Analog Shift Register | **hand along** `pass` |
| Extended ADSR, Envelope Generator | **long envelope** `long`; also **envelope** |
| New Timbral Oscillator (NTO), Precision VCO | **timbral oscillator** `timbral`; also **oscillator** |
| Triple Waveshaper (TWS) | **three bends** `bends` |
| Wave Multipliers (VCM) | three of **folds** `multiply`, one for each section |
| Ring Modulator, New Ring | **ring** `ring`; also **times** |
| Resonant Equalizer (EQ, RES) | **ten resonances** `tenband` |
| Variable Q Filter (VCFQ), its big sisters | **struck filter** `struck` |
| Variable Slope Filter (VCFS) | **inclining filter** `incline` |
| Variable Bandwidth Filter (VCF2) | **window** `window` |
| Cross Fader, Dual Universal Audio Processor, Stereo Mixer, Panners | **crossfade** `fade`; also **pan**, **mix**, **sum** |
| Bi-directional Router, Send and Return | **send to** `route` |
| CV Processors, Scaling and Inverting Mixers | **sum**, **from, to** `scale`, **shaper** |
| Frequency Shifter | **shift** |
| Tau Pipe Phaser, 20-stage Phaser | **twenty stages** `twenty`; also **phaser** |
| Wilson Analog Delay (WAD), Bucket Brigade Flanger | **bucket flanger** `bucket`; also **delay** |
| Quantizer | **scale steps** `quant` |
| Low Pass Gate and Timbre, Timbre | **gate**, **five cell folder** `timbre` |
| Benjolin | **rungler**, with two of **oscillator** |
| Preamp and envelope detector | **sound in**, **follow**, **hears a blow** `onset` |
| Reverb | **room** |
| DoubleDeka, 5Pulser, Wavolver, Teezer, Threeler (after Ian Fritz) | **ten steps** `ten`, **five edges** `five`, **folds**, **timbral oscillator** with FM, **struck filter** |
| Hypster, Chaos (after Ian Fritz) | **four at once** `hyper`, **swirl** |
| The panel as a whole, leaning on itself | **coupling** `coupler` |

## Nonlinearcircuits

| module | in marrow |
|---|---|
| Sloth, Triple Sloth | **three sloths** `sloth` |
| Jerkoff, Circle Jerk | **jerk** `jerk` |
| Brain Custard, Chua and other double scroll circuits | **swirl** `swirl`; also **weather** |
| Hypster, Primal Hyperchaos, Hyperchaos Deluxe | **four at once** `hyper` |
| Signum Hyperchaos, Signum | **up, none, down** `three` |
| Neuron and Difference Rectifier, Dual Neuron | **neuron** `neuron`, **difference** `apart` |
| GENiE | **three neurons** `genie` |
| Let's Splosh, Let's Splish | **splash** `splash` |
| Squid Axon | **squid** `squid` |
| Statues, Router | **eight doors** `doors`, **send to** |
| Numberwang, Beat Freqs | **four gates, sixteen** `sixteen` |
| Divide and Conquer | **by two to eight** `divisions` |
| Divine CMOS | **halvings** `halvings` |
| BOOLs, Coupled Comparators | **logic**, **neuron** joined back into itself |
| 8 Bit Cipher | **byte steps** `word` and the bit parts |
| 4Seq, De-Escalate, Segue | **steps**, **slew**, **crossfade** |
| Cellular Automata sequencer | **little world** `automaton` |
| Mobius PiLL, PiLLs | **two locks** `locks` |
| Cluster and other rough oscillators | **six at once** `cluster`; also **swarm** |
| Delay No More | **murky echo** `murk` |
| Shat-noir and the 329 phaser and flanger | **phaser**, **twenty stages**, **bucket flanger** |
| Reverse Sigmoid, Null-A and other shapers | **inside out** `inside`, **shaper** |
| Timbre, wave folders | **five cell folder** `timbre`, **folds** |
| 555 resonators, resonant filters | **struck filter**, **ten resonances**, **body** |
| bong0, drum modules, vactrol gates | **thump**, **tick**, **hiss**, **gate** |

## What is not here

I found no public description of what these do inside, so nothing here claims to be them: from Nonlinearcircuits, Winnits, How's the Serenity, Frisson, STOCHAOS, Big Jobs, Stooges, Helvetica Scenario and SPASM; from Random\*Source, Medusa, GTO, GTS, STO, SEQQ, Pont-Neuf, Mirage and Carnivore. Power supplies, buffers and jack panels have no part, since nothing here needs them. If you know what one of these does, it can probably be built from what is here, as a cell.

## Cold and hot

Each chaotic part has **heat**. Cold, most of them find a loop and stay in it; hot, they never repeat. In between there are islands where they settle for a while. `node tools/circuits.mjs` measures this and everything else the parts above claim.
