// Turns the event stream of an instrumented program into a list of moments to step through.
export interface Value { t: string; s: string; c?: [string, Value][] }
export interface Frame { id: number; name: string; line: number; vars: Record<string, Value> }
export interface Moment { line: number; stack: Frame[]; output: string[]; note?: { kind: 'return' | 'throw'; frame: string; text: string } }
export interface Trace { moments: Moment[]; limited: boolean }

const MARK = '\u0001';
export const isEvent = (s: string) => s.startsWith(MARK);
export const readEvent = (s: string) => JSON.parse(s.slice(1));

export function buildTrace(lines: { level: string; message: string }[]): Trace {
  const frames: Frame[] = [];
  const moments: Moment[] = [];
  let output: string[] = [];
  let note: Moment['note'];
  let limited = false;
  const snap = () => frames.map((f) => ({ ...f }));
  const find = (id: number) => frames.find((f) => f.id === id);
  for (const { level, message } of lines) {
    if (!isEvent(message)) { output = [...output, (level === 'error' ? '⚠ ' : '') + message.split('\nDart stack trace')[0].trimEnd()]; continue; }
    const e = readEvent(message);
    if (e.k === 'in') frames.push({ id: e.f, name: e.n, line: 0, vars: {} });
    if (e.k === 's') {
      const f = find(e.f);
      if (!f) continue;
      // With async code another call may be running: bring it to the top.
      frames.splice(frames.indexOf(f), 1); frames.push(f);
      f.line = e.l; f.vars = e.v;
      moments.push({ line: e.l, stack: snap(), output, note });
      note = undefined;
    }
    if (e.k === 'r') note = { kind: 'return', frame: find(e.f)?.name ?? '', text: show(e.v) };
    if (e.k === 'x') note = { kind: 'throw', frame: find(e.f)?.name ?? '', text: e.v };
    if (e.k === 'out') { const f = find(e.f); if (f && frames.length > 1) frames.splice(frames.indexOf(f), 1); }
    if (e.k === 'limit') limited = true;
  }
  const last = moments.at(-1);
  if (last) moments.push({ ...last, stack: snap(), output, note });
  return { moments, limited };
}

export function show(v: Value, depth = 0): string {
  if (!v) return '';
  if (!v.c) return v.s;
  const map = /^(_?\w*Map|LinkedMap|IdentityMap)/.test(v.t);
  const list = /^(_?\w*List|JSArray|\w*Set)/.test(v.t);
  if (depth > 1) return list ? `[${v.s}]` : map ? `{${v.s}}` : `${v.t}(…)`;
  const inner = v.c.map(([k, x]) => (list ? show(x, depth + 1) : `${k}: ${show(x, depth + 1)}`)).join(', ');
  return list ? `[${inner}]` : map ? `{${inner}}` : `${v.t}(${inner})`;
}
export const typeName = (t: string) => t.replace(/^JSArray|^_GrowableList/, 'List').replace(/^(_|Linked|Identity|JsLinkedHash|JsIdentityLinkedHash)*Map/, 'Map').replace(/^JSString$/, 'String');
