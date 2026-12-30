// Marrow's core: a patch as data (parts, cables, lines) turned into one straight run of code, in JavaScript or in C. No imports but the kit.
//
// A patch: { marrow: 1, name, voices, mono, glide, nodes: [node], cables: [cable] }
// A node:  { id: 'n1', kind, x, y, name?, set: { choice: index or number }, in: { port: number }, data: { name: [numbers] }, once?: 1, modes?: [k], def?: {...}, inside?: { nodes, cables } }
// A cable: { id: 'c1', from: ['n1', 'out'], to: ['n2', 'hz'] or ['cable', 'c3'], amt, curve?: 'line', off?: 1 }
//
// The recipe of a part (kit.js) is written in a small language that is JavaScript and nearly C:
//   $port  what comes in      %out  what goes out      @name  what it remembers (a number, or with [ ] a list)
//   ^name  a choice           &name[ ]  drawn data     let x = ...  a number      var i = ...  a whole number
// Every cable is heard at once; one that closes a loop is heard one sample later.
import { KIT } from './kit.js';

export const CH = 32, MAXV = 16;
const SAFE = /^[A-Za-z][A-Za-z0-9_]*$/;
export const CURVES = {
  line: x => x, abs: x => `abs(${x})`, plus: x => `max(0,${x})`, minus: x => `max(0,-(${x}))`, square: x => `(${x})*abs(${x})`, cube: x => `(${x})*(${x})*(${x})`, soft: x => `sat(3*(${x}))`, fold: x => `sn(0.25*(${x}))`, gate: x => `((${x})>0.5?1:0)`, flip: x => `(1-(${x}))`
};
const WORDS = new Set('let var if else for sin cos tan tanh exp log pow abs floor sqrt min max atan atan2 clamp lerp sat sn exp2 wrap I LCG blep FFT FAR SR ISR TAU STRIKE GATE PITCH VEL PRESS HX HY HS HD LUCK EXTL EXTR'.split(' '));

// what a node is: its ports, outs, memory and code. A cell is opened before this; one with its own recipe (def) uses that
export function defOf(n) {
  let d = n.kind === 'own' ? own(n) : KIT[n.kind]; if (!d) throw new Error(`There is no part called "${n.kind}".`);
  if (d.grow) d = Object.assign({}, d, d.grow(n)); return d;
}
export const setOf = (d, n, k) => { const s = d.set && d.set[k]; if (!s) throw new Error(`"${n.id}" has no choice "${k}".`); const v = n.set && n.set[k] !== undefined ? +n.set[k] : s[0]; return Number.isFinite(v) ? v : s[0]; };
// a recipe that came with a patch may only use this language's words: a patch from somebody else cannot do anything but make sound
function own(n) {
  const d = n.def || {}, bad = m => { throw new Error(`The recipe of "${n.name || n.id}": ${m}`); }, out = { label: 'Own', group: 'Own', in: {}, out: [], st: {}, arr: {}, coef: String(d.coef || ''), run: String(d.run || ''), set: {}, own: 1 };
  for (const k in d.in || {}) { if (!SAFE.test(k)) bad(`"${k}" cannot be a port's name`); const p = d.in[k]; if (!Array.isArray(p)) bad(`port "${k}" is not written rightly`); out.in[k] = [+p[0] || 0, UNITS[p[1]] ? p[1] : 'n', +p[2] || 0, p[3] === undefined ? 1 : +p[3], String(p[4] || k)]; }
  for (const k of d.out || ['out']) { if (!SAFE.test(k)) bad(`"${k}" cannot be an out's name`); out.out.push(k); }
  for (const k in d.st || {}) { if (!SAFE.test(k)) bad(`"@${k}"`); out.st[k] = +d.st[k] || 0; } for (const k in d.arr || {}) { if (!SAFE.test(k)) bad(`"@${k}"`); out.arr[k] = Math.max(1, Math.min(1 << 19, d.arr[k] | 0)); } for (const k in d.set || {}) { if (!SAFE.test(k)) bad(`"^${k}"`); out.set[k] = Array.isArray(d.set[k]) ? [+d.set[k][0] || 0, d.set[k][1]] : [+d.set[k] || 0]; }
  out.data = {}; for (const k in d.data || {}) { if (!SAFE.test(k)) bad(`"&${k}"`); out.data[k] = [Math.max(1, Math.min(4096, d.data[k] | 0)), () => []]; }
  for (const k of ['ctl', 'pass', 'once']) if (d[k]) out[k] = 1; if (Array.isArray(d.show)) out.show = d.show.filter(k => out.arr[k]); out.init = String(d.init || ''); for (const src of [out.init, out.coef, out.run]) check(src, out, bad); return out;
}
function check(src, d, bad) {
  const c = src.replace(/\/\/[^\n]*/g, ''), mine = new Set(), re = /([$@%^#]|(?<!&)&)([A-Za-z_]\w*)(\s*\[)?|(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+(?:e[-+]?\d+)?)|([A-Za-z_]\w*)|(&&|\|\||[-+*\/%<>=!?:;,(){}\[\]&|^\s]|\.)/gy; for (const m of c.matchAll(/\b(?:let|var)\s+([^;]*)/g)) for (const q of m[1].split(',')) { const w = q.trim().match(/^[A-Za-z_]\w*/); if (w) mine.add(w[0]); }
  let at = 0; while (at < c.length) { re.lastIndex = at; const m = re.exec(c); if (!m) bad(`"${c.slice(at, at + 12)}" is not part of the language`); at = re.lastIndex;
    if (m[1]) { const k = m[2], has = { $: d.in, '#': d.in, '@': { ...d.st, ...d.arr, r: 1 }, '^': d.set, '&': d.data }[m[1]]; if (m[1] === '%' ? !d.out.includes(k) : !Object.prototype.hasOwnProperty.call(has, k)) bad(`${m[1]}${k} has not been named`); if (m[3] && !(m[1] === '@' && d.arr[k]) && m[1] !== '&') bad(`${m[1]}${k} is not a list`); if (!m[3] && ((m[1] === '@' && d.arr[k]) || m[1] === '&') && !/FFT\([^()]*$/.test(c.slice(0, m.index))) bad(`${m[1]}${k} is a list and needs [ ]`); }
    else if (m[5] && !WORDS.has(m[5]) && !mine.has(m[5])) bad(`"${m[5]}" is not a word it knows`); else if (m[6] === '.') bad('a full stop stands alone'); else if (m[6] === '[') bad('[ ] only comes after a list'); }
  try { new Function(tr(c.replace(/\bFAR\([^()]*\)\s*\{/g, '{'), 'z', d, {}, 'js', () => 0, () => 0)); } catch (e) { bad(e.message); }
}

// port units. exp: what comes in by cable counts in octaves (or doublings); lin: it is added
export const UNITS = { sig: { lin: 1 }, amt: { lin: 1 }, bi: { lin: 1 }, n: { lin: 1 }, oct: { lin: 1, show: 'oct' }, hzl: { lin: 1, show: 'Hz' }, db: { lin: 1, show: 'dB' }, hz: { exp: 1, show: 'Hz' }, s: { exp: 1, show: 's' }, x: { exp: 1, show: '×' } };

// a Take hears every Send that has its name, wherever either of them is
const nameKey = n => String(n.name || '').trim().toLowerCase();
function air(nodes, cables) { const s = nodes.filter(n => n.kind === 'send'); if (s.length) for (const t of nodes) if (t.kind === 'take') for (const q of s) if (nameKey(q) === nameKey(t)) cables.push({ id: `${t.id}_${q.id}_air`, from: [q.id, 'out'], to: [t.id, 'in'], amt: 1, curve: 'line' }); }
// cells opened, so that only parts are left
export function flatten(patch) {
  const nodes = [], cables = [], go = (P, pre, deep) => { if (deep > 12) throw new Error('Cells are nested too deep.');
    const kinds = new Map((P.nodes || []).map(n => [n.id, n])), nm = id => pre + id, ref = (q, isFrom) => { const n = kinds.get(q[0]); if (!n) throw new Error(`A cable is joined to "${q[0]}", which is not there.`); return n.kind === 'cell' ? [nm(q[0]) + '_' + q[1], isFrom ? 'out' : 'in'] : [nm(q[0]), q[1]]; };
    for (const n of P.nodes || []) { if (!SAFE.test(n.id)) throw new Error('A part has a name that cannot be used.');
      if (n.kind === 'note' && n.off) continue; if (n.kind === 'cell') { go(n.inside || { nodes: [], cables: [] }, nm(n.id) + '_', deep + 1); for (const m of (n.inside || {}).nodes || []) if (m.kind === 'inlet') { const t = nodes.find(q => q.id === nm(n.id) + '_' + m.id); t.in = { in: n.in && n.in[m.id] !== undefined ? n.in[m.id] : (m.in && m.in.in) || 0 }; t.src = [nm(n.id), m.id]; } if (n.once) for (const q of nodes) if (q.id.startsWith(nm(n.id) + '_')) q.once = 1; continue; }
      nodes.push(Object.assign({}, n, { id: nm(n.id) })); }
    for (const c of P.cables || []) { if (c.off) continue; const from = ref(c.from, 1), to = c.to[0] === 'cable' ? ['cable', nm(c.to[1])] : ref(c.to, 0); cables.push({ id: nm(c.id), from, to, amt: Number.isFinite(+c.amt) ? +c.amt : 1, curve: CURVES[c.curve] ? c.curve : 'line' });
      // a thick cable: its movement goes through a syrup of its own first (ink.js)
      if (c.syrup) { const q = cables[cables.length - 1], id = nm(c.id) + '_thick', inn = {}; for (const k in KIT.syrup.in) if (k !== 'in' && Number.isFinite(+c.syrup[k])) inn[k] = +c.syrup[k]; nodes.push({ id, kind: 'syrup', name: 'thick cable', in: inn }); cables.push({ id: nm(c.id) + '_in', from: q.from, to: [id, 'in'], amt: 1, curve: 'line' }); q.from = [id, 'out']; } } };
  go(patch, '', 0); air(nodes, cables); const have = new Set(cables.map(c => c.id)); return { nodes, cables: cables.filter(c => c.to[0] !== 'cable' || have.has(c.to[1])) };
}

// a recipe's text into the running language
function tr(src, id, d, n, lang, lit, wired) {
  let s = src.replace(/\/\/[^\n]*/g, '').replace(/([$@%^#]|(?<!&)&)([A-Za-z_]\w*)/g, (m, c, k) => c === '#' ? wired(k) : c === '$' ? `${id}i_${k}` : c === '@' ? `${id}_${k}` : c === '%' ? `${id}o_${k}` : c === '&' ? `${id}d_${k}` : lit(k));
  if (lang !== 'c') return s.replace(/\bvar\b/g, 'let').replace(/\bEXTL\b/g, '(EL?EL[EXO+i]||0:0)').replace(/\bEXTR\b/g, '(ER?ER[EXO+i]||0:0)'); return toC(s);
}
// whole numbers stay whole only inside [ ] and in var statements; everywhere else C must be told that 1/3 is a third
function toC(s) {
  let out = '', br = 0, ints = 0, par = 0; s = s.replace(/(?<!&)&\s*(\d+)/g, '&(int)$1').replace(/(<<|>>)\s*(\d+)/g, '$1(int)$2').replace(/\b(\d+)(<<|>>)/g, '(int)$1$2'); const re = /([A-Za-z_]\w*)|(\d+\.?\d*(?:e[-+]?\d+)?|\.\d+(?:e[-+]?\d+)?)|([\s\S])/g; let m;
  while ((m = re.exec(s))) { if (m[1]) { const w = m[1]; if (w === 'let' || w === 'const') { out += 'double'; continue; } if (w === 'var') { ints = 1; out += 'int'; continue; } if (w === 'for') { ints = 2; par = 0; out += w; continue; } out += w; continue; }
    if (m[2]) { if (out.endsWith('(int)')) { out += m[2]; continue; } out += /[.e]/.test(m[2]) || br || ints ? m[2] : m[2] + '.0'; continue; } const c = m[3]; if (c === '[') br++; else if (c === ']') br--; else if (ints === 2 && c === '(') par++; else if (ints === 2 && c === ')') { if (--par === 0) ints = 0; } else if (ints === 1 && c === ';') ints = 0; out += c; }
  return out;
}

// FAR(a,b,K){ ... } in a recipe is heavy work done now and then. It becomes a function of its own, so the fast part stays small and quick. It sees the part's lists and what it is handed; a name in capitals is a whole number
function hoist(text, lists, fixed, C, out) { let at; while ((at = text.search(/\bFAR\(/)) >= 0) { const e = text.indexOf(')', at), args = text.slice(at + 4, e).split(',').map(s => s.trim()), b = text.indexOf('{', e); let d = 0, i = b; if (b < 0 || text.slice(e + 1, b).trim() || args.some(k => !/^[A-Za-z_]\w*$/.test(k))) throw new Error('FAR( ) wants names, and { } after it'); do { if (text[i] === '{') d++; else if (text[i] === '}') d--; i++; } while (d); const code = text.slice(b, i), use = [...new Set(code.match(/\b[A-Za-z_]\w*/g))].filter(k => lists.has(k)), name = 'far' + out.length + '_'; if (/\bFAR\(/.test(code)) throw new Error('one FAR( ) cannot stand inside another'); out.push(C ? `static void ${name}(const double SR,const double ISR,${use.map(k => (fixed.has(k) ? 'const ' : '') + 'MEM_*const ' + k + ',').join('')}${args.map(k => (/^[A-Z]/.test(k) ? 'int ' : 'double ') + k).join(',')})${code.replace(/^\{/, '{(void)SR;(void)ISR;')}` : `function ${name}(${[...use, ...args].join(',')})${code}`); text = text.slice(0, at) + `${name}(${[...(C ? ['SR', 'ISR'] : []), ...use, ...args].join(',')});` + text.slice(i); } return text; }
// a clock, a pattern or a button that goes by itself: one for all the notes, deaf to the keys. While a patch has one, a note is always standing by for it to play
function alone(n) { const k = KIT[n.kind === 'own' ? n.from : n.kind] || {}; if (!(k.always || n.runs && k.runs)) return; const f = s => s && s.replace(/\bSTRIKE\b/g, '0').replace(/\bGATE\b/g, '1'); n.free = 1; n.once = 1; n.d = { ...n.d, bus: 1, run: f(n.d.run) }; for (const q of ['coef', 'init']) if (n.d[q]) n.d[q] = f(n.d[q]); if (n.kind === 'func') n.set = { ...n.set, start: 1 }; }
// outs that are a blow or a gate, not a height: a note that is on its way out hears no more of them
export const blow = (n, o) => ['clock', 'moons', 'push'].includes(n.kind) || n.kind === 'beat' && o !== 'step' || n.kind === 'bar' && o === 'one' || /^(gate|tick|end|over)\d?$/.test(o);
export function plan(patch, lang) {
  const { nodes, cables } = flatten(patch), by = new Map(); nodes.forEach((n, i) => { if (n.kind === 'scope' && lang === 'c') n.set = { ...n.set, on: 0 }; if (by.has(n.id)) throw new Error(`Two parts are both called "${n.id}".`); n.d = defOf(n); n.i = i; by.set(n.id, n); }); nodes.forEach(alone);
  const cab = new Map(cables.map(c => [c.id, c])), into = new Map(), onto = new Map(); for (const c of cables) { const f = by.get(c.from[0]); if (!f) throw new Error(`A cable comes from "${c.from[0]}", which is not there.`); if (!f.d.out.includes(c.from[1])) throw new Error(`"${f.name || f.d.label}" has no out called "${c.from[1]}".`);
    if (c.to[0] === 'cable') { (onto.get(c.to[1]) || onto.set(c.to[1], []).get(c.to[1])).push(c); continue; } const t = by.get(c.to[0]); if (!t) throw new Error(`A cable goes to "${c.to[0]}", which is not there.`); if (!t.d.in[c.to[1]]) throw new Error(`"${t.name || t.d.label}" has no port called "${c.to[1]}".`); const k = c.to.join('.'); (into.get(k) || into.set(k, []).get(k)).push(c); }
  // the cables that reach a part, straight or by way of another cable
  const under = (c, seen = new Set()) => { if (seen.has(c.id)) return []; seen.add(c.id); return [c, ...(onto.get(c.id) || []).flatMap(q => under(q, seen))]; };
  const feeds = n => Object.keys(n.d.in).flatMap(p => (into.get(n.id + '.' + p) || []).flatMap(c => under(c)));
  // everything after a part that runs once for all the notes also runs once
  const once = new Set(nodes.filter(n => n.kind === 'out' || (n.once !== undefined ? n.once : n.d.once)).map(n => n.id)); const pulls = id => once.has(id) && !by.get(id).d.bus; for (let go = 1; go;) { go = 0; for (const n of nodes) if (!once.has(n.id) && !n.d.perNote && feeds(n).some(c => pulls(c.from[0]))) { const f = feeds(n); if (f.some(c => pulls(c.from[0]) && !loops(n.id, c.from[0]))) { once.add(n.id); go = 1; } } }
  // a movement that only goes to a part shared by all the notes (Ink) is shared too: one sway for one paper, not one for each note
  { const goes = new Map(nodes.map(n => [n.id, []])); for (const n of nodes) for (const c of feeds(n)) goes.get(c.from[0]).push(n); for (let go = 1; go;) { go = 0; for (const n of nodes) { const t = goes.get(n.id); if (once.has(n.id) || n.d.perNote || !(n.d.ctl || n.d.pass) || n.once !== undefined || !t.length) continue; if (t.every(q => once.has(q.id)) && t.some(q => q.d.bus || q.up) && feeds(n).every(c => { const f = by.get(c.from[0]); return once.has(f.id) || f.d.perNote || f.d.ctl && goes.get(f.id).every(q => q === n || once.has(q.id)); })) { once.add(n.id); n.up = 1; go = 1; } } } }
  function loops(a, b) { const seen = new Set([a]), q = [a]; while (q.length) { const x = q.pop(); for (const n of nodes) if (!seen.has(n.id) && feeds(n).some(c => c.from[0] === x)) { if (n.id === b) return true; seen.add(n.id); q.push(n.id); } } return false; }
  // the order: each after what it hears; what closes a loop is heard one sample late
  const order = [], mark = new Map(), late = new Set(), walk = n => { mark.set(n.id, 1); for (const c of feeds(n)) { const s = by.get(c.from[0]); if (once.has(s.id) !== once.has(n.id)) continue; if (mark.get(s.id) === 1) late.add(c.id); else if (!mark.get(s.id)) walk(s); } mark.set(n.id, 2); order.push(n); }; for (const n of nodes) if (!mark.get(n.id)) walk(n);
  // which parts move slowly enough for their settings to be looked at every sixteenth sample
  const ctl = new Map(), slow = (n, seen) => { if (ctl.has(n.id)) return ctl.get(n.id); if (seen.has(n.id)) return false; seen.add(n.id); const r = n.d.ctl ? true : n.d.pass ? feeds(n).every(c => slow(by.get(c.from[0]), seen)) : false; ctl.set(n.id, r); return r; }; nodes.forEach(n => slow(n, new Set())); nodes.forEach(n => { n.fast = Object.keys(n.d.in).some(p => n.d.in[p][1] !== 'sig' && (into.get(n.id + '.' + p) || []).flatMap(c => under(c)).some(c => !ctl.get(c.from[0]))); });
  return { patch, nodes, cables, by, cab, into, onto, once, order, late };
}

export function compile(patch, lang = 'js') {
  const L = plan(patch, lang), C = lang === 'c', { order, once, into, onto, by } = L, voices = Math.max(1, Math.min(MAXV, patch.voices | 0 || 8));
  // numbers a hand can turn: settings and cable amounts
  const params = [], pid = new Map(), par = (key, v) => { if (!pid.has(key)) { pid.set(key, params.length); params.push([key, Number.isFinite(+v) ? +v : 0]); } return `P[${pid.get(key)}]`; };
  const num = v => { const s = String(v); return C && !/[.e]/.test(s) ? s + '.0' : s; };
  const cross = [], xid = new Map(), back = [], gates = [], bid = new Map();
  const src = (c, here, held) => { const f = by.get(c.from[0]), v = `${f.id}o_${c.from[1]}`; if (once.has(f.id) === here) return v; const k = held ? v + '!' : v; if (here) { if (!xid.has(k)) { xid.set(k, cross.length); cross.push([f, v, held]); } return `X[${xid.get(k)}*${CH}+i]`; } if (!bid.has(k)) { bid.set(k, back.length); back.push(v); gates.push(blow(f, c.from[1])); } return `BV[${bid.get(k)}*${CH}+i]`; };
  const amount = (c, here, seen, held) => { let a = par('cable.' + c.id, c.amt); for (const q of onto.get(c.id) || []) if (!seen.has(q.id)) a += '+' + one(q, here, new Set([...seen, q.id]), held); return a; }, one = (c, here, seen = new Set([c.id]), held = 0) => { const a = amount(c, here, seen, held); return `${fix(CURVES[c.curve](src(c, here, held)))}*(${a})`; }, fix = s => C ? toC(s) : s;
  const S = { v: [], g: [] }, A = { v: [], g: [] }, D = [], body = { v: '', g: '' }, inits = { v: '', g: '' }, tap = { v: [], g: [] }, show = {};
  for (const n of order) {
    const g = once.has(n.id), w = g ? 'g' : 'v', d = n.d, lit = k => num(setOf(d, n, k)), t = s => tr(s, n.id, d, n, lang, lit, k => into.has(n.id + '.' + k) ? '1' : '0');
    for (const o of d.out) S[w].push([`${n.id}o_${o}`, 0]); for (const k in d.st || {}) S[w].push([`${n.id}_${k}`, typeof d.st[k] === 'function' ? d.st[k](k => setOf(d, n, k), n) : d.st[k]]); if (/@r\b/.test(d.run + (d.coef || '') + (d.init || ''))) S[w].push([`${n.id}_r`, 'seed']);
    for (const k in d.arr || {}) A[w].push([`${n.id}_${k}`, typeof d.arr[k] === 'function' ? d.arr[k](k => setOf(d, n, k), n) : d.arr[k], n.id, k]);
    for (const k in d.data || {}) { const [len, def] = d.data[k], a = (n.data && n.data[k]) || def(n), size = len || Math.max(8, a.length); D.push([`${n.id}d_${k}`, size, Array.from({ length: size }, (_, i) => Number.isFinite(+a[i]) ? +a[i] : 0), n.id, k]); }
    if (d.show && !(d.scope && setOf(d, n, 'on') < 0.5)) show[n.id] = d.show.map(k => `${n.id}_${k}`);
    let ins = ''; const all = (d.coef || '') + d.run; for (const p in d.in) { if (!new RegExp('\\$' + p + '\\b').test(all)) continue; const cs = into.get(n.id + '.' + p) || [], u = UNITS[d.in[p][1]] || UNITS.n, key = n.src && p === 'in' ? n.src.join('.') : n.id + '.' + p, b = par(key, n.in && n.in[p] !== undefined ? n.in[p] : d.in[p][0]); const sum = cs.map(c => one(c, g, undefined, g && (d.bus || n.up) ? 1 : 0)).join('+'); ins += `${C ? 'double' : 'const'} ${n.id}i_${p}=${!cs.length ? b : u.exp ? `${b}*exp2(${sum})` : `${b}+${sum}`};`; }
    body[w] += `{/* ${(n.name || d.label || n.kind).replace(/[^\w ]/g, '')} */${ins}${d.coef ? (n.fast ? '{' : `if((i&15)${C ? '==' : '==='}0){`) + t(d.coef) + '}' : ''}${t(d.run)}}\n`; if (d.init) inits[w] += `{${t(d.init)}}\n`; tap[w].push(`${n.id}o_${d.out[0] || 'none'}`);
  }
  const far = [], fixed = new Set(D.map(d => d[0])), lists = new Set([...A.v, ...A.g].map(a => a[0]).concat([...fixed])); for (const w of ['v', 'g']) body[w] = hoist(body[w], lists, fixed, C, far);
  return { far, run: L.nodes.some(n => n.free) ? 1 : 0, gates, L, params, pid, cross, back, S, A, D, body, inits, tap, show, voices, out: order.filter(n => n.kind === 'out') };
}

// ---- JavaScript ------------------------------------------------------------------------------------------------------------------------------
export const HELP = `const {sin,cos,tan,exp,log,pow,abs,floor,sqrt,min,max,atan,atan2,tanh}=Math,TAU=6.283185307179586,ISR=1/SR,clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,wrap=x=>x-floor(x),exp2=x=>exp(0.6931471805599453*(x>20?20:x<-20?-20:x)),I=x=>x|0,LCG=x=>(Math.imul(x|0,1664525)+1013904223)|0;
const sat=x=>x>3?1:x<-3?-1:x*(27+x*x)/(27+9*x*x),sn=p=>{let x=p-floor(p);x=x>0.75?x-1:x>0.25?0.5-x:x;const y=x*x;return x*(6.283185307179586+y*(-41.34170224039975+y*(81.60524927607504+y*(-76.70585975306136+y*(42.05869394489765-y*14.9)))));},blep=(t,d)=>{if(t<d){t/=d;return t+t-t*t-1;}if(t>1-d){t=(t-1)/d;return t*t+t+t+1;}return 0;};
const FFT=(re,im,tw,n)=>{for(let a=1,r=0;a<n;a++){let b=n>>1;for(;r&b;b>>=1)r^=b;r^=b;if(a<r){let t=re[a];re[a]=re[r];re[r]=t;t=im[a];im[a]=im[r];im[r]=t;}}for(let h=1;h<n;h*=2){const s=(n>>1)/h;for(let k=0;k<h;k++){const wr=tw[k*s*2],wi=tw[k*s*2+1];for(let j=k;j<n;j+=h*2){const l=j+h,xr=re[l]*wr-im[l]*wi,xi=re[l]*wi+im[l]*wr;re[l]=re[j]-xr;im[l]=im[j]-xi;re[j]+=xr;im[j]+=xi;}}}return 0;};`;
const pull = (S, A, st, ar) => `${S.length ? 'let ' + S.map((s, i) => `${s[0]}=${st}[${i}]`).join(',') + ';' : ''}${A.length ? 'const ' + A.map((a, i) => `${a[0]}=${ar}[${i}]`).join(',') + ';' : ''}`, push = (S, st) => S.map((s, i) => `${st}[${i}]=${s[0]};`).join('');
const seedOf = (name, salt) => { let h = 2166136261 ^ salt; for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 0x5bd1e995); return (h ^ (h >>> 13)) | 1; };
export function toJS(patch) {
  const Q = compile(patch, 'js'), { S, A, D, body, inits, cross, back, gates, params, voices, out } = Q, RUN = Q.run, heldK = cross.map((c, k) => c[2] ? k : -1).filter(k => k >= 0), seeds = (w, v) => S[w].map(s => s[1] === 'seed' ? seedOf(s[0], v) : s[1]);
  const code = `'use strict';${HELP}
${Q.far.join('\n')}
const NV=${voices},CH=${CH},P=Float64Array.from(${JSON.stringify(params.map(p => p[1]))}),T=Float64Array.from(P),X=new Float64Array(${Math.max(1, cross.length)}*CH),B=new Float64Array(${Math.max(1, back.length)}*CH),XH=new Float64Array(${Math.max(1, cross.length)});
${D.map(d => `let ${d[0]}=Float64Array.from(${JSON.stringify(d[2])});`).join('\n')}
const S0=[${Array.from({ length: voices }, (_, v) => JSON.stringify(seeds('v', v + 1))).join(',')}],G0=${JSON.stringify(seeds('g', 99))};
const VS=S0.map(s=>Float64Array.from(s)),GS=Float64Array.from(G0),VA=S0.map(()=>[${A.v.map(a => `new Float64Array(${a[1]})`).join(',')}]),GA=[${A.g.map(a => `new Float64Array(${a[1]})`).join(',')}];
const V=S0.map((_,i)=>({i,on:0,gate:0,key:-1,to:0,pitch:0,vel:0,hit:0,luck:0,age:0,quiet:0,fade:1,next:null,bye:0}));${RUN ? `
const HB=S0.map(()=>new Float64Array(B.length));function bye(q){q.bye=1;const h=HB[q.i];${back.map((_, k) => gates[k] ? `h.fill(0,${k * CH},${k * CH + CH});` : `h.fill(B[${k * CH + CH - 1}],${k * CH},${k * CH + CH});`).join('')}}
function stand(){const h=gHit,l=gVel,q=V[newest];start(q,{key:-1,vel:0.8,pitch:q.pitch,fresh:1});q.gate=0;q.hit=0;gHit=h;gVel=l;}` : ''}
let PRESS=0,HX=0.5,HY=0.5,HS=0,HD=0,gHit=0,gVel=0,gGate=0,gPitch=0,gLuck=0,clock=0,newest=0,luckR=12345,broke=0,dl=0,dr=0,lx=0,ly=0,lim=1,stop=0,EL=null,ER=null;
const TAPV=new Float32Array(${Math.max(1, Q.tap.v.length)}*256),TAPG=new Float32Array(${Math.max(1, Q.tap.g.length)}*256);let tv=999,tg=999;
function vclear(v){VS[v].set(S0[v]);for(const a of VA[v])a.fill(0);${inits.v ? `${pull(S.v, A.v, 'VS[v]', 'VA[v]')}${inits.v}${push(S.v, 'VS[v]')}` : ''}}
function gclear(){GS.set(G0);for(const a of GA)a.fill(0);${inits.g ? `${pull(S.g, A.g, 'GS', 'GA')}${inits.g}${push(S.g, 'GS')}` : ''}}
for(let v=0;v<NV;v++)vclear(v);gclear();
function voice(q,n){const v=q.i,VSv=VS[v],VAv=VA[v],GATE=q.gate,PITCH=q.pitch,VEL=q.vel,LUCK=q.luck;let STRIKE=q.hit,pk=0;q.hit=0;${pull(S.v, A.v, 'VSv', 'VAv')}
const tap=v===newest,BV=${RUN ? 'q.bye?HB[v]:B' : 'B'};let f=q.fade;const df=q.next?-1/64:q.bye?-1/(SR*${RUN ? 6 : .3}):0;
for(let i=0;i<n;i++){
${body.v}
f=max(0,f+df);${cross.map((c, k) => c[2] ? `if(tap)X[${k * CH}+i]=XH[${k}]=${c[1]};` : `{const y=${c[1]};${c[0].d.ctl ? '' : 'const a=y<0?-y:y;if(a>pk)pk=a;'}X[${k * CH}+i]+=y*f;}`).join('')}
if(tap&&tv<256){${Q.tap.v.map((s, k) => `TAPV[${k * 256}+tv]=${s};`).join('')}tv++;}STRIKE=0;}
${push(S.v, 'VSv')}q.fade=f;
if(!(pk-pk===0)${S.v.length ? `||!((${S.v.map(s => s[0]).join('+')})*0===0)` : ''}){vclear(v);broke++;q.on=0;for(let k=0;k<X.length;k++)if(!(X[k]-X[k]===0))X[k]=0;return;}
q.quiet=pk<0.00002&&!q.gate?q.quiet+n:0;if(q.quiet>SR*0.25${RUN ? '&&v!==newest' : ''}||q.bye&&!q.next&&f<=0)q.on=0;}
function start(q,e){q.bye=0;if(e.fresh){vclear(q.i);q.pitch=e.pitch;}q.fade=1;q.next=null;q.on=1;q.gate=1;q.key=e.key;q.to=e.pitch;q.vel=e.vel;q.hit=e.vel;q.age=clock;q.quiet=0;luckR=LCG(luckR);q.luck=(luckR/2147483648+1)/2;${S.v.some(s=>s[1]==='seed')?`if(e.fresh)for(const k of [${S.v.map((s,i)=>s[1]==='seed'?i:-1).filter(i=>i>=0).join(',')}])VS[q.i][k]=LCG((VS[q.i][k]+luckR)|0);`:''}gHit=gVel=e.vel;gPitch=e.pitch;gLuck=q.luck;newest=q.i;${RUN ? 'for(const z of V)if(z!==q&&z.on&&!z.gate&&!z.bye)bye(z);' : ''}}
return {
on(key,vel,pitch){const e={key,vel:vel<0.001?0.001:vel>1?1:vel,pitch:pitch===undefined?(key-60)/12:pitch,fresh:1};stop=0;clock++;let q=MONO?V[0]:V.find(q=>q.on&&q.key===key)||V.find(q=>!q.on);if(!q){q=V[0];for(const z of V)if((z.gate-q.gate||z.age-q.age)<0)q=z;}
if(MONO&&q.on){e.fresh=0;start(q,e);if(GLIDE<=0)q.pitch=q.to;}else if(q.on)q.next=e;else start(q,e);},
off(key){for(const q of V){if(q.key===key){if(q.next)q.next=null,q.fade=1;q.gate=0;}}${RUN ? 'if(!MONO){const h=V.find(z=>z.on&&z.gate);if(h&&!V[newest].gate)newest=h.i;for(const z of V)if(z.on&&!z.gate&&!z.bye&&z.i!==newest)bye(z);}' : ''}},
go(yes){if(yes)stop=0;else this.quiet();},quiet(){stop=1;for(const q of V){q.gate=0;q.on=0;q.next=null;vclear(q.i);}gclear();},
hand(x,y,s,d){HX=x;HY=y;HS=s;HD=d;},press(x){PRESS=x;},
set(k,v,now){if(+v-+v===0){T[k]=+v;if(now)P[k]=+v;}},
data(k,a){switch(k){${D.map((d, k) => `case ${k}:${d[1] > 4096 ? `${d[0]}=Float64Array.from(a);` : `for(let i=0;i<${d[0]}.length;i++)${d[0]}[i]=+a[i]||0;`}break;`).join('')}}},
ext(l,r){EL=l;ER=r;},
run(L,R,n,o=0){${RUN ? 'if(!stop&&!V.some(q=>q.on&&!q.bye))stand();' : ''}for(let at=0;at<n;at+=CH){const m=min(CH,n-at);X.fill(0);${heldK.map(k => `X.fill(XH[${k}],${k * CH},${k * CH + CH});`).join('')}for(let k=0;k<P.length;k++){const d=T[k]-P[k];if(d!==0)P[k]=abs(d)<1e-9*(1+abs(T[k]))?T[k]:P[k]+d*0.3;}
EXO=at+o;for(const q of V)if(q.on){if(q.next&&q.fade<=0)start(q,q.next);if(q.pitch!==q.to){const g=GLIDE>0?1-exp(-m/(GLIDE*SR*0.3)):1;q.pitch+=(q.to-q.pitch)*g;if(abs(q.to-q.pitch)<1e-5)q.pitch=q.to;}voice(q,m);}
gGate=V.some(q=>q.gate)?1:0;gPitch=V[newest].pitch;{const GATE=gGate,PITCH=gPitch,VEL=gVel,LUCK=gLuck;let STRIKE=gHit;gHit=0;${pull(S.g, A.g, 'GS', 'GA')}
for(let i=0;i<m;i++){
${body.g}
let l=${out.map(n => `${n.id}o_l`).join('+') || '0'},r=${out.map(n => `${n.id}o_r`).join('+') || '0'};if(!(abs(l)<1e6)||!(abs(r)<1e6)){l=r=0;bad=1;}
dl+=(l-dl)*DCK;dr+=(r-dr)*DCK;l-=dl;r-=dr;const p=0.9/(max(abs(l),abs(r))+1e-9);lim+=(1-lim)*LK;if(lim>p)lim=p;L[o+at+i]=l*lim;R[o+at+i]=r*lim;
${back.map((v, k) => `B[${k * CH}+i]=${v};`).join('')}
if(tg<256){${Q.tap.g.map((s, k) => `TAPG[${k * 256}+tg]=${s};`).join('')}tg++;}STRIKE=0;}
${push(S.g, 'GS')}if(bad${S.g.length ? `||!((${S.g.map(s => s[0]).join('+')})*0===0)` : ''}){gclear();broke++;bad=0;dl=dr=0;lim=1;B.fill(0);}}}},
see(){const r={tv:tv>=256?TAPV:null,tg:tg>=256?TAPG:null,vs:VS[newest],gs:GS,live:V.reduce((s,q)=>s+q.on,0),on:V[newest].on,broke,lim,going:${RUN}&&!stop?1:0};return r;},look(){tv=tg=0;},
arr(w,k){return w==='g'?GA[k]:VA[newest][k];},
keep(){return{V:V.map(q=>({...q})),VS,GS,VA,GA,newest,clock,P,T,run:${RUN},stop};},
take(o,map){for(let v=0;v<min(NV,o.V.length);v++){Object.assign(V[v],o.V[v],{i:v});for(const [a,b] of map.v)VS[v][b]=o.VS[v][a];for(const [a,b] of map.va)if(o.VA[v][a].length===VA[v][b].length)VA[v][b].set(o.VA[v][a]);}for(const [a,b] of map.g)GS[b]=o.GS[a];for(const [a,b] of map.ga)if(o.GA[a].length===GA[b].length)GA[b].set(o.GA[a]);newest=min(o.newest,NV-1);clock=o.clock;stop=o.stop&&o.run?1:0;${back.map((v, k) => { const i = S.g.findIndex(s => s[0] === v); return i < 0 ? '' : `B.fill(GS[${i}],${k * CH},${k * CH + CH});`; }).join('')}${RUN ? '' : 'if(o.run)for(const q of V)if(q.on&&!q.gate)q.bye=1;'}}
};`;
  const names = { v: S.v.map(s => s[0]), g: S.g.map(s => s[0]), va: A.v.map(a => a[0]), ga: A.g.map(a => a[0]) };
  const full = code.replace("'use strict';", `'use strict';const MONO=${patch.mono ? 1 : 0},GLIDE=${+patch.glide || 0},DCK=1-Math.exp(-6.2832*5/SR),LK=1-Math.exp(-1/(0.12*SR));let bad=0,EXO=0;`);
  return { code: full, names, params: params.map(p => p[0]), data: D.map(d => d[3] + '.' + d[4]), taps: { v: Q.L.order.filter(n => !Q.L.once.has(n.id)).map(n => n.id), g: Q.L.order.filter(n => Q.L.once.has(n.id)).map(n => n.id) }, show: Q.show, late: [...Q.L.late], once: [...Q.L.once], runs: RUN, order: Q.L.order.map(n => n.id), size: full.length };
}
export const make = (patch, sr = 48000) => { const j = toJS(patch), m = new Function('SR', j.code)(sr); m.info = j; m.put = (key, v, now) => { const k = j.params.indexOf(key); if (k < 0) return false; m.set(k, v, now); return true; }; return m; };
export function carry(a, b) { const f = (x, y) => { const at = new Map(x.map((n, i) => [n, i])), o = []; y.forEach((n, i) => { if (at.has(n)) o.push([at.get(n), i]); }); return o; }; return { v: f(a.v, b.v), g: f(a.g, b.g), va: f(a.va, b.va), ga: f(a.ga, b.ga) }; }
export function render(patch, secs, notes = [[0, 60, 0.8, 0.5]], sr = 48000) { const m = make(patch, sr), n = Math.round(secs * sr), L = new Float32Array(n), R = new Float32Array(n), ev = notes.flatMap(([t, k, v, d]) => [[t, 1, k, v], [t + d, 0, k]]).map(e => [Math.floor(e[0] * sr / CH) * CH, ...e.slice(1)]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); let at = 0; for (const e of [...ev, [n]]) { const to = Math.min(n, e[0]); if (to > at) { m.run(L, R, to - at, at); at = to; } if (e.length > 1) e[1] ? m.on(e[2], e[3]) : m.off(e[2]); } return { L, R, m }; }
export { seedOf };
