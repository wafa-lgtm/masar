// Everything the site remembers about the learner.
//
// The rest of the app talks to `store` only. Data goes through a `Backend`, which is
// localStorage today; a server for many users needs one more class with load and save.
import { signal } from '@preact/signals';

export interface CardState { box: number; due: number; right: number; wrong: number }
export interface Profile {
  version: 1;
  lessons: Record<string, { at: number; via: 'read' | 'placement' }>;
  exercises: Record<string, { passed: boolean; attempts: number; hints: number; at: number }>;
  cards: Record<string, CardState>;
  /** How often each compiler or runtime error code came up. */
  mistakes: Record<string, { count: number; at: number }>;
  code: Record<string, string>;
  days: string[];
  last?: string;
  settings: { lang?: 'en' | 'ar'; theme?: 'light' | 'dark'; os?: string };
}

export interface Backend { load(): Promise<Profile | null>; save(p: Profile): Promise<void> }

const KEY = 'masar.profile';
class LocalBackend implements Backend {
  async load() { return this.read(); }
  read(): Profile | null {
    try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { return null; }
  }
  async save(p: Profile) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* private mode or full: keep going in memory */ }
  }
}

const empty = (): Profile => ({ version: 1, lessons: {}, exercises: {}, cards: {}, mistakes: {}, code: {}, days: [], settings: {} });
const backend = new LocalBackend();
const profile = signal<Profile>({ ...empty(), ...backend.read() });

const DAY = 86_400_000;
const INTERVALS = [0, 1, 3, 7, 16, 35]; // days until a question comes back, by box
export const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function update(change: (p: Profile) => Partial<Profile>) {
  const patch = change(profile.value);
  const next = { ...profile.value, ...patch };
  const studied = !('settings' in patch);
  const today = localDay();
  if (studied && next.days.at(-1) !== today) next.days = [...next.days.slice(-400), today];
  profile.value = next;
  void backend.save(next);
}

export const store = {
  get p() { return profile.value; },
  setting<K extends keyof Profile['settings']>(key: K, value: Profile['settings'][K]) { update((p) => ({ settings: { ...p.settings, [key]: value } })); },
  visit(lesson: string) { if (profile.value.last !== lesson) update(() => ({ last: lesson })); },
  finish(lesson: string, via: 'read' | 'placement' = 'read') {
    if (!profile.value.lessons[lesson]) update((p) => ({ lessons: { ...p.lessons, [lesson]: { at: Date.now(), via } } }));
  },
  unfinish(lesson: string) { update((p) => { const { [lesson]: _, ...lessons } = p.lessons; return { lessons }; }); },
  attempt(id: string, passed: boolean) {
    update((p) => {
      const e = p.exercises[id] ?? { passed: false, attempts: 0, hints: 0, at: 0 };
      return { exercises: { ...p.exercises, [id]: { ...e, attempts: e.attempts + 1, passed: e.passed || passed, at: Date.now() } } };
    });
  },
  hint(id: string, used: number) {
    update((p) => {
      const e = p.exercises[id] ?? { passed: false, attempts: 0, hints: 0, at: 0 };
      return { exercises: { ...p.exercises, [id]: { ...e, hints: Math.max(e.hints, used) } } };
    });
  },
  answer(question: string, right: boolean) {
    update((p) => {
      const c = p.cards[question] ?? { box: 0, due: 0, right: 0, wrong: 0 };
      const box = right ? Math.min(c.box + 1, INTERVALS.length - 1) : 0;
      const due = right ? Date.now() + INTERVALS[box] * DAY : Date.now();
      return { cards: { ...p.cards, [question]: { box, due, right: c.right + (right ? 1 : 0), wrong: c.wrong + (right ? 0 : 1) } } };
    });
  },
  mistake(code: string) {
    update((p) => ({ mistakes: { ...p.mistakes, [code]: { count: (p.mistakes[code]?.count ?? 0) + 1, at: Date.now() } } }));
  },
  saveCode(key: string, text: string | null) {
    update((p) => { const code = { ...p.code }; if (text == null) delete code[key]; else code[key] = text; return { code }; });
  },
  due(now = Date.now()) { return Object.entries(profile.value.cards).filter(([, c]) => c.due <= now).map(([id]) => id); },
  /** Days in a row with some study, ending today or yesterday. */
  streak() {
    const days = new Set(profile.value.days);
    const d = new Date();
    if (!days.has(localDay(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (days.has(localDay(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  },
  export() { return JSON.stringify(profile.value, null, 1); },
  import(json: string) {
    const data = JSON.parse(json);
    if (data?.version !== 1 || typeof data.lessons !== 'object') throw new Error('Not a Masar progress file');
    profile.value = { ...empty(), ...data };
    void backend.save(profile.value);
  },
  reset() { profile.value = { ...empty(), settings: profile.value.settings }; void backend.save(profile.value); },
};
