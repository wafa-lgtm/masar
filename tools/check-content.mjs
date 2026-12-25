// Checks the course files: structure, both languages, and every line of Dart.
//
//   npm run check:content             structure, then `flutter analyze` on all programs
//   npm run check:content -- --quick  structure only, no Flutter SDK needed
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { compileLesson, isFlutter, loadExercises, loadLab, loadQuiz } from '../build/content.ts';

const root = join(import.meta.dirname, '..');
const content = join(root, 'content');
const problems = [];
const report = (where, what) => problems.push(`${where}: ${what}`);
const both = (where, t) => { if (!t?.en?.toString().trim() || !t?.ar?.toString().trim()) report(where, 'text missing in one language'); const extra = Object.keys(t ?? {}).filter((k) => k !== 'en' && k !== 'ar'); if (extra.length) report(where, `a comma cut this text short, put it in quotes: ${extra[0]}`); };

const course = parse(readFileSync(join(content, 'course.yaml'), 'utf8'));
const lessons = course.flatMap((m) => m.lessons);
const listed = new Set(lessons);
for (const id of readdirSync(join(content, 'lessons'))) if (!listed.has(id)) report(id, 'folder is not listed in course.yaml');

const programs = []; // [path in the analysis project, source, may contain errors]
function exercise(e, where) {
  both(`${where} title`, e.title); both(`${where} task`, e.task);
  e.hints.forEach((h, i) => both(`${where} hint ${i + 1}`, h));
  e.checks.forEach((c, i) => both(`${where} check ${i + 1}`, c));
  const closures = (e.check.match(/^ {2}\(\) /gm) ?? []).length;
  if (closures !== e.checks.length) report(where, `${e.checks.length} check labels but ${closures} checks in the Dart file`);
  const dir = 'x_' + where.replace(/\W/g, '_');
  programs.push([`${dir}/main.dart`, e.solution, false], [`${dir}/test.dart`, e.check, false], [`${dir}_start/main.dart`, e.start, true]);
}
for (const id of lessons) {
  if (!existsSync(join(content, 'lessons', id, 'en.md'))) { report(id, 'lesson not written'); continue; }
  try {
    const [en, ar] = ['en', 'ar'].map((l) => compileLesson(id, l));
    for (const l of [en, ar]) if (!l.title || !l.summary) report(id, 'title or summary missing');
    const shape = (l) => l.blocks.map((b) => (b.t === 'os' ? 'os:' + b.tabs.map((t) => t.os) : b.t === 'html' ? 'html:' + (b.html.match(/<h2|<pre|<table/g) ?? []).join('') : b.t + (b.id ?? b.kind))).join('\n');
    if (shape(en) !== shape(ar)) report(id, `English and Arabic have a different structure\n--- en\n${shape(en)}\n--- ar\n${shape(ar)}`);
    for (const b of en.blocks) if (b.t === 'run' || b.t === 'show') programs.push([`l_${b.id.replace(/\W/g, '_')}.dart`, b.code, false]);
    for (const l of [en, ar]) for (const b of l.blocks) for (const [, to] of (b.html ?? b.tabs?.map((t) => t.html).join() ?? '').matchAll(/href="#\/learn\/([\w-]+)/g)) if (!listed.has(to)) report(id, `link to unknown lesson ${to}`);
    const used = new Set(en.blocks.filter((b) => b.t === 'exercise').map((b) => b.id));
    for (const e of loadExercises(id)) { if (!used.has(`${id}/${e.id}`)) report(id, `exercise ${e.id} is not shown`); exercise(e, `${id}/${e.id}`); }
    const quiz = loadQuiz(id);
    if (!quiz.length) report(id, 'no quiz');
    for (const q of quiz) {
      both(q.id, q.q); both(q.id, q.why);
      for (const o of q.options) if (typeof o !== 'string') both(q.id, o);
      if (!(q.answer >= 0 && q.answer < q.options.length)) report(q.id, 'answer is out of range');
    }
  } catch (e) { report(id, e.message); }
}
for (const e of loadLab()) { both(`lab/${e.id} topic`, e.topic); exercise(e, `lab/${e.id}`); }
for (const f of readdirSync(join(content, 'examples'))) programs.push([`e_${f}`, readFileSync(join(content, 'examples', f), 'utf8'), false]);

console.log(`${lessons.length} lessons, ${programs.length} programs`);
if (!process.argv.includes('--quick')) {
  const dir = join(root, '.cache/analyze');
  rmSync(join(dir, 'lib'), { recursive: true, force: true });
  mkdirSync(join(dir, 'lib'), { recursive: true });
  writeFileSync(join(dir, 'pubspec.yaml'), `name: course\npublish_to: none\nenvironment:\n  sdk: ^3.14.0\ndependencies:\n  flutter:\n    sdk: flutter\n  material_ui: any\n  cupertino_ui: any\n`);
  writeFileSync(join(dir, 'analysis_options.yaml'), 'analyzer:\n  errors:\n    unused_local_variable: ignore\n    dead_code: ignore\n');
  const loose = new Set();
  for (const [path, source, mayFail] of programs) {
    const file = join(dir, 'lib', path);
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, source);
    if (mayFail) loose.add('lib/' + path);
    if (path.endsWith('/test.dart')) for (const h of ['check.dart', 'ui.dart']) if (h === 'check.dart' || isFlutter(source) || source.includes("'ui.dart'")) writeFileSync(join(file, '..', h), readFileSync(join(content, 'harness', h), 'utf8'));
  }
  const flutter = process.env.FLUTTER_ROOT ? join(process.env.FLUTTER_ROOT, 'bin/flutter') : 'flutter';
  const dart = process.env.FLUTTER_ROOT ? join(process.env.FLUTTER_ROOT, 'bin/dart') : 'dart';
  if (!existsSync(join(dir, '.dart_tool/package_config.json'))) execFileSync(flutter, ['pub', 'get'], { cwd: dir, stdio: 'inherit' });
  let out = '';
  try { out = execFileSync(dart, ['analyze', '--format=machine'], { cwd: dir, encoding: 'utf8', maxBuffer: 1e8 }); } catch (e) { out = `${e.stdout ?? ''}${e.stderr ?? ''}`; }
  for (const line of out.split('\n')) {
    const [severity, , code, file, row, , , message] = line.split('|');
    if (!file || severity === 'INFO') continue;
    const name = file.split('/analyze/')[1] ?? file;
    if (!loose.has(name)) report(`${name}:${row}`, `${code} ${message}`);
  }
}
if (problems.length) { console.log(problems.join('\n')); console.log(`\n${problems.length} problems`); process.exit(1); }
console.log('Everything is in order.');
