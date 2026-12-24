// Turns the files under content/ into modules the site can import.
//
//   virtual:course        titles and structure of every module and lesson, both languages
//   virtual:lesson-loaders one lazy loader per lesson and language
//   virtual:search/<lang>  search index
//
// Markdown extras, one per line:
//   @run file.dart        a program the reader can run and edit
//   @show file.dart       the same, but only to read
//   @exercise id          an exercise from the lesson's exercises.yaml
//   :::note|tip|warn|deep Title … :::     a callout
//   :::os windows … :::   text for one operating system; neighbours become tabs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import { parse as parseYaml } from 'yaml';
import type { Plugin } from 'vite';
import { highlight } from './highlight.ts';

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];
type Text = Record<Lang, string>;

export interface QuizItem { id: string; q: Text; options: (Text | string)[]; answer: number; why: Text }
export interface ExerciseFile {
  id: string; kind: 'dart' | 'flutter'; title: Text; task: Text; hints: Text[]; checks: Text[];
  start: string; solution: string; check: string; lesson?: string;
}

const root = join(import.meta.dirname, '..', 'content');
const read = (...p: string[]) => readFileSync(join(root, ...p), 'utf8');
export const isFlutter = (code: string) => /package:(material_ui|cupertino_ui|flutter)\//.test(code);

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      const l = (lang || '').split(' ')[0];
      const body = highlight(text, l);
      return `<figure class="code" dir="ltr" data-lang="${l}"><button class="copy" type="button" aria-label="Copy"></button><pre><code>${body}</code></pre></figure>`;
    },
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      return `<h${depth} id="${slug(inner)}">${inner}</h${depth}>`;
    },
    table(token) {
      const cell = (c: any, tag: string) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`;
      return `<div class="table"><table><thead><tr>${token.header.map((c) => cell(c, 'th')).join('')}</tr></thead><tbody>${token.rows.map((r) => `<tr>${r.map((c) => cell(c, 'td')).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    link({ href, tokens }) {
      const inner = this.parser.parseInline(tokens);
      return href.startsWith('http') ? `<a href="${href}" target="_blank" rel="noopener">${inner}</a>` : `<a href="${href}">${inner}</a>`;
    },
    codespan({ text }) { return `<code dir="ltr">${escape(text)}</code>`; },
  },
});
export const md = (s: string) => marked.parse(s, { async: false }) as string;
export const inline = (s: string) => marked.parseInline(s, { async: false }) as string;

function frontmatter(src: string): [Record<string, any>, string] {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(src);
  return m ? [parseYaml(m[1]), src.slice(m[0].length)] : [{}, src];
}

export function loadExercises(id: string): ExerciseFile[] {
  const file = join(root, 'lessons', id, 'exercises.yaml');
  if (!existsSync(file)) return [];
  return (parseYaml(readFileSync(file, 'utf8')) as any[]).map((e) => readExercise(['lessons', id], e, id));
}
export function loadLab(): (ExerciseFile & { level: number; topic: Text })[] {
  const file = join(root, 'lab', 'lab.yaml');
  if (!existsSync(file)) return [];
  return (parseYaml(readFileSync(file, 'utf8')) as any[]).map((e) => ({ ...readExercise(['lab'], e), level: e.level, topic: e.topic }));
}
function readExercise(dir: string[], e: any, lesson?: string): ExerciseFile {
  const part = (name: string) => read(...dir, `${e.id}.${name}.dart`);
  const start = part('start');
  return {
    id: e.id, kind: isFlutter(part('solution')) ? 'flutter' : 'dart', title: e.title, task: e.task, hints: e.hints ?? [], checks: e.checks,
    start, solution: part('solution'), check: part('check'), lesson,
  };
}
export function loadQuiz(id: string): QuizItem[] {
  const file = join(root, 'lessons', id, 'quiz.yaml');
  if (!existsSync(file)) return [];
  return (parseYaml(readFileSync(file, 'utf8')) as any[]).map((q, i) => ({ id: `${id}/${i + 1}`, ...q }));
}

const local = (t: Text | string, lang: Lang) => (typeof t === 'string' ? t : t[lang]);
export function localExercise(e: ExerciseFile, lang: Lang) {
  return {
    id: e.lesson ? `${e.lesson}/${e.id}` : `lab/${e.id}`, kind: e.kind, title: e.title[lang], task: md(e.task[lang]),
    hints: e.hints.map((h) => md(h[lang])), checks: e.checks.map((c) => inline(c[lang])),
    start: e.start, solution: e.solution, check: e.check,
  };
}
export function localQuiz(items: QuizItem[], lang: Lang) {
  return items.map((q) => ({
    id: q.id, q: inline(q.q[lang]), options: q.options.map((o) => inline(local(o, lang))), answer: q.answer, why: inline(q.why[lang]),
  }));
}

export function compileLesson(id: string, lang: Lang) {
  const [meta, body] = frontmatter(read('lessons', id, `${lang}.md`));
  const exercises = loadExercises(id);
  const blocks: any[] = [];
  let buffer: string[] = [];
  const flush = () => { const html = md(buffer.join('\n')); if (html.trim()) blocks.push({ t: 'html', html }); buffer = []; };
  const lines = body.split('\n');
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('```')) fence = !fence;
    const at = !fence && /^@(run|show|exercise) (\S+)$/.exec(line);
    const box = !fence && /^:::(note|tip|warn|deep|os) ?(.*)$/.exec(line);
    if (at) {
      flush();
      if (at[1] === 'exercise') {
        const ex = exercises.find((e) => e.id === at[2]);
        if (!ex) throw new Error(`${id}: unknown exercise ${at[2]}`);
        blocks.push({ t: 'exercise', ...localExercise(ex, lang) });
      } else {
        const code = read('lessons', id, at[2]).trimEnd() + '\n';
        blocks.push({ t: at[1], id: `${id}/${at[2]}`, code, html: highlight(code.trimEnd(), 'dart'), kind: isFlutter(code) ? 'flutter' : 'dart' });
      }
    } else if (box) {
      flush();
      const inner: string[] = [];
      while (++i < lines.length && lines[i] !== ':::') inner.push(lines[i]);
      if (i >= lines.length) throw new Error(`${id}/${lang}: unclosed :::${box[1]}`);
      const html = md(inner.join('\n'));
      if (box[1] === 'os') {
        const last = blocks.at(-1);
        const tab = { os: box[2], html };
        if (last?.t === 'os') last.tabs.push(tab); else blocks.push({ t: 'os', tabs: [tab] });
      } else blocks.push({ t: 'box', kind: box[1], title: inline(box[2]), html });
    } else buffer.push(line);
  }
  flush();
  return { id, title: meta.title as string, summary: meta.summary as string, blocks, quiz: localQuiz(loadQuiz(id), lang) };
}

export interface CourseModule { id: string; color: string; title: Text; about: Text; lessons: string[] }
/** Lessons without a folder yet are left out; `npm run check:content` reports them. */
export const loadCourse = () => (parseYaml(read('course.yaml')) as CourseModule[])
  .map((m) => ({ ...m, lessons: m.lessons.filter((id) => existsSync(join(root, 'lessons', id, 'en.md'))) })).filter((m) => m.lessons.length);

function courseData() {
  return loadCourse().map((m) => ({
    ...m,
    lessons: m.lessons.map((id) => {
      const metas = LANGS.map((l) => frontmatter(read('lessons', id, `${l}.md`))[0]);
      return {
        id, minutes: metas[0].minutes, title: { en: metas[0].title, ar: metas[1].title }, summary: { en: metas[0].summary, ar: metas[1].summary },
        exercises: loadExercises(id).map((e) => `${id}/${e.id}`), quiz: loadQuiz(id).length,
      };
    }),
  }));
}

function searchIndex(lang: Lang) {
  const plain = (html: string) => html.replace(/<button[\s\S]*?<\/button>/g, '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return loadCourse().flatMap((m) => m.lessons.flatMap((id) => {
    const l = compileLesson(id, lang);
    const html = l.blocks.map((b) => b.t === 'html' ? b.html : b.t === 'box' ? b.html : b.t === 'os' ? b.tabs.map((t: any) => t.html).join('') : '').join('');
    return html.split(/(?=<h2 )/).map((part, i) => {
      const h = /^<h2 id="([^"]*)">([\s\S]*?)<\/h2>/.exec(part);
      return { id, title: l.title, head: h ? plain(h[2]) : '', anchor: h?.[1] ?? '', text: plain(h ? part.slice(h[0].length) : part) || (i === 0 ? l.summary : '') };
    });
  }));
}

export function contentPlugin(): Plugin {
  const ids = ['virtual:course', 'virtual:lesson-loaders', 'virtual:lab-en', 'virtual:lab-ar', 'virtual:search-en', 'virtual:search-ar', 'virtual:quiz-en', 'virtual:quiz-ar', 'virtual:languages', 'virtual:resources'];
  return {
    name: 'masar-content',
    resolveId: (id) => (ids.includes(id) || id.startsWith('virtual:lesson:') ? '\0' + id : undefined),
    load(id) {
      if (!id.startsWith('\0virtual:')) return;
      const name = id.slice(9);
      const json = (v: unknown) => `export default ${JSON.stringify(v)}`;
      const lang = name.slice(-2) as Lang;
      if (name === 'course') return json(courseData());
      if (name === 'languages' || name === 'resources') return json(parseYaml(read(`${name}.yaml`)));
      if (name === 'lesson-loaders') {
        const entries = loadCourse().flatMap((m) => m.lessons).flatMap((l) => LANGS.map((g) => `${JSON.stringify(`${l}/${g}`)}: () => import(${JSON.stringify(`virtual:lesson:${l}:${g}`)})`));
        return `export default {${entries.join(',')}}`;
      }
      if (name.startsWith('lesson:')) { const [, l, g] = name.split(':'); return json(compileLesson(l, g as Lang)); }
      if (name.startsWith('lab-')) return json(loadLab().map((e) => ({ ...localExercise(e, lang), level: e.level, topic: e.topic[lang] })));
      if (name.startsWith('search-')) return json(searchIndex(lang));
      if (name.startsWith('quiz-')) return json(loadCourse().flatMap((m) => m.lessons.flatMap((l) => localQuiz(loadQuiz(l), lang).map((q) => ({ ...q, lesson: l, module: m.id })))));
    },
    configureServer(server) {
      server.watcher.add(root);
      server.watcher.on('all', (_e, file) => {
        if (!file.startsWith(root)) return;
        for (const mod of server.moduleGraph.idToModuleMap.values()) if (mod.id?.startsWith('\0virtual:')) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}
