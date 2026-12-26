// Works out the pen's two pictures, at rest and pressed: node tools/art/pen.mjs
import fs from 'node:fs'; import { chromium } from '../lib.mjs'; const b = await chromium.launch({ headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('pageerror', e => console.log(String(e))); await p.goto(new URL('./pen.html', import.meta.url).href);
for (const [n, k] of [['pen', 0], ['pen-down', 1]]) { const u = await p.evaluate(k => window.draw(k), k); fs.writeFileSync(new URL(`../../app/art/${n}.webp`, import.meta.url), Buffer.from(u.split(',')[1], 'base64')); } await b.close();
for (const f of fs.readdirSync(new URL('../../app/art/', import.meta.url))) console.log(f, fs.statSync(new URL('../../app/art/' + f, import.meta.url)).size);
