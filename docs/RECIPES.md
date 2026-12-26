# Recipes

Choose a part, then *open its recipe*. What you change is heard at once and stays with that patch.

| written | means |
|---|---|
| `$in` | what comes in at a port, cables included |
| `%out` | what goes out. It keeps its value until you change it |
| `@p` | something the part remembers |
| `@b[k]` | a list it remembers |
| `^shape` | a choice, as a number from 0 |
| `&pts[k]` | drawn data |
| `#clock` | 1 if a cable is joined to that port |
| `let x = ...` | a number for now |
| `var k = ...` | a whole number for now |

At the top, name everything it uses, one to a line:

- `in cutoff 800 hz 20 18000 cutoff`: a port, its value, its unit, lowest, highest, and what the screen calls it. Units are `hz`, `s`, `oct`, `amt` (0 to 1), `bi` (-1 to 1), `sig` (a sound) and `n` (a plain number).
- `out out`
- `keep y 0` a number it remembers, `list b 512` a list, `choice how 0 soft, hard`, `drawn tab 64`
- `slow` marks a movement, `one for all notes` a part that all keys share.

Then up to three pieces, each under its own heading: `at the start:`, `now and then:` (every 16 samples, for slow sums such as a filter's settings) and `every sample:`.

Words it knows: `sin cos tan tanh exp log pow abs floor sqrt min max atan atan2 clamp lerp wrap sat exp2 sn I`. `sn(x)` is a sine where 1 is once round. `SR` is samples in a second, `ISR` one over that. `GATE VEL STRIKE PITCH PRESS LUCK` are the note, `HX HY HS HD` the hand.

An oscillator:

```
in hz 261.6 hz 1 20000 pitch
out out
keep p 0

every sample:
@p += $hz * ISR;
@p -= floor(@p);
%out = sn(@p);
```

A low pass filter:

```
in in 0 sig -1 1 in
in cutoff 800 hz 20 18000 cutoff
out out
keep y 0

every sample:
@y += ($in - @y) * min(1, TAU * $cutoff * ISR);
%out = @y;
```

Things that catch you out:

- Bit operators need a space after `&`: `a& 7`. Without it, it reads as drawn data.
- `i` is taken; use another letter to count.
- Put `I( )` round anything used with a bit operator.
- Anything else, such as `window` or a made-up word, is refused. A shared patch cannot run code outside this language.
