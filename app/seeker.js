// One of the helpers that look for a nearer sound, away from the page so that nothing stutters.
import { Seeker } from '../src/match.js'; let s = null, on = 0;
const turn = () => { if (!on) return; const t = performance.now(); let hit = 0; while (performance.now() - t < 120) hit |= s.go(); postMessage({ n: s.n, best: s.best, u: hit ? s.u : null, vals: hit ? s.vals(s.u) : null }); s.n = 0; setTimeout(turn, 0); };
onmessage = e => { const d = e.data; try { if (d.start) { s = new Seeker(d.patch, d.knobs, d.target, d.how, d.seed); postMessage({ n: 1, best: s.best, u: s.u, vals: s.vals(s.u), first: 1 }); on = 1; turn(); } else if (d.u && s) s.take(d.u, d.best); } catch (x) { postMessage({ bad: String(x.message || x) }); } };
