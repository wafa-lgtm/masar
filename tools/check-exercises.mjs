// Runs the course in a real browser with the site's own compiler:
//   every exercise: the solution passes all checks, the starting code does not
//   every sample program: compiles, and throws nothing unless the lesson is about that error
//
//   npm run check:exercises [-- filter] [--base=http://localhost:5173]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import { compileLesson, isFlutter, loadCourse, loadExercises, loadLab } from '../build/content.ts';

const filter = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? '';
let base = process.argv.find((a) => a.startsWith('--base='))?.slice(7);
let server;
if (!base) { server = await createServer({ server: { port: 0, hmr: false, watch: null }, logLevel: 'error' }); await server.listen(); base = server.resolvedUrls.local[0]; }

const jobs = [];
const lessons = loadCourse().flatMap((m) => m.lessons);
const add = (e, id) => jobs.push({ id, kind: e.kind, check: e.check, solution: e.solution, start: e.start, n: e.checks.length });
for (const id of lessons) {
  for (const e of loadExercises(id)) add(e, `${id}/${e.id}`);
  for (const b of compileLesson(id, 'en').blocks) if (b.t === 'run') jobs.push({ id: b.id, kind: b.kind, code: b.code });
}
for (const e of loadLab()) add(e, `lab/${e.id}`);
const examples = join(import.meta.dirname, '../content/examples');
for (const f of readdirSync(examples)) { const code = readFileSync(join(examples, f), 'utf8'); jobs.push({ id: `examples/${f}`, kind: isFlutter(code) ? 'flutter' : 'dart', code }); }

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, channel: process.env.CHROMIUM_PATH ? undefined : process.env.CHROMIUM_CHANNEL });
const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
await page.goto(base);
await page.evaluate(() => import('/src/engine/session.ts')).catch(() => {});
await page.waitForTimeout(2500); // The first visit may reload once while Vite prepares its packages.
await page.evaluate(async () => {
  const { sessions } = await import('/src/engine/session.ts');
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;top:0;left:0;width:393px;height:700px;z-index:99;background:#fff';
  const style = document.createElement('style');
  style.textContent = '.check-stage iframe{width:100%;height:100%;border:0}';
  box.className = 'check-stage';
  document.head.append(style);
  document.body.append(box);
  const owner = { diagnostics() {}, lost() {} };
  window.job = async (kind, code, check) => {
    const lines = [], results = [];
    let finish; const done = new Promise((f) => { finish = f; });
    const onLine = (l) => {
      if (!l.message.startsWith('\u0001')) { lines.push(l); return; }
      const e = JSON.parse(l.message.slice(1));
      if (e.k === 'check') results[e.i] = e;
      if (e.k === 'done') finish();
    };
    const s = sessions[kind];
    const r = check ? await s.check(owner, box, code, check, onLine) : await s.run(owner, box, code, onLine);
    if (!r.compileError) await Promise.race([done, new Promise((f) => setTimeout(f, check ? 45000 : kind === 'flutter' ? 1800 : 2500))]);
    return { compileError: r.compileError, results, lines };
  };
});

let bad = 0;
const fail = (id, text) => { bad++; console.log(`FAIL ${id}\n  ${text.replaceAll('\n', '\n  ')}`); };
for (const j of jobs.filter((x) => x.id.includes(filter))) {
  const say = (r) => r.compileError ?? r.results.filter((x) => !x?.ok).map((x) => `check ${x?.i}: ${x?.d}`).concat(r.lines.filter((l) => l.level === 'error').map((l) => l.message.slice(0, 400))).join('\n');
  if (j.check) {
    const good = await page.evaluate(([k, c, t]) => job(k, c, t), [j.kind, j.solution, j.check]);
    const passed = !good.compileError && good.results.length === j.n && good.results.every((x) => x?.ok);
    if (!passed) fail(`${j.id} (solution)`, say(good) || `only ${good.results.length} of ${j.n} results`);
    const start = await page.evaluate(([k, c, t]) => job(k, c, t), [j.kind, j.start, j.check]);
    const failed = start.compileError || start.results.some((x) => !x?.ok);
    if (!failed) fail(`${j.id} (start)`, `the starting code already passes\n${JSON.stringify(start).slice(0, 600)}`);
    if (passed && failed) console.log(`ok   ${j.id}  start: ${start.compileError ? 'does not compile' : `${start.results.filter((x) => x?.ok).length}/${j.n}`}`);
  } else {
    const r = await page.evaluate(([k, c]) => job(k, c), [j.kind, j.code]);
    const errors = r.lines.filter((l) => l.level === 'error');
    if (r.compileError || (errors.length && !/\/\/ expect: error/.test(j.code))) fail(j.id, say(r));
    else console.log(`ok   ${j.id}  ${j.kind === 'dart' ? JSON.stringify(r.lines.map((l) => l.message).join('\n').slice(0, 160)) : ''}`);
  }
}
await browser.close();
await server?.close();
console.log(bad ? `${bad} problems` : 'All programs behave.');
process.exit(bad ? 1 : 0);
