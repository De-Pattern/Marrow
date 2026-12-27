// A helper that plays many small variations of a voice to itself and says what each is like. Away from the page, so nothing stutters.
import { Taster } from '../src/field.js'; let t = null;
onmessage = e => { try { if (e.data.start) t = new Taster(e.data); const go = () => { if (!t) return; const T = performance.now(), o = []; while (performance.now() - T < 140 && t.left) { const d = t.next(); if (d) o.push(d); } postMessage({ dots: o, left: t.left }); if (t.left) setTimeout(go, 0); }; go(); } catch (x) { postMessage({ bad: String(x.message || x) }); } };
