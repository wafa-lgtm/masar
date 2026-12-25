import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { CodeEditor } from '../engine/editor';
import type { Diagnostic } from '../engine/lsp';
import { FILE, isDownloaded, sessions, type Kind, type Owner } from '../engine/session';
import { buildTrace, isEvent, readEvent, type Trace } from '../engine/trace';
import { t, tr } from '../i18n';
import { parseCompileError } from '../smart/coach';
import { store } from '../store';
import { Html } from '../text';
import { AdviceCard, adviceFor } from './Coach';
import { Icon } from './icons';
import { StepView } from './StepView';

interface Line { level: string; message: string }
interface Problem { line: number; column: number; message: string; code?: string; severity: number; raw?: Diagnostic }
export interface CheckResult { ok: boolean; detail: string }

export interface RunnerProps {
  kind: Kind; code: string; html?: string; storageKey: string; label?: string;
  /** Exercise mode: shows the check button and reports results. */
  check?: { source: string; labels: string[]; id: string };
  /** Start as an editor instead of a static listing. */
  open?: boolean; tall?: boolean; width?: number;
  onText?(text: string): void;
  apiRef?: { current: RunnerApi | null };
}
export interface RunnerApi { text(): string; set(text: string): void; run(): void }

type Busy = '' | 'run' | 'check' | 'trace';

export function Runner(p: RunnerProps) {
  const session = sessions[p.kind];
  const saved = store.p.code[p.storageKey];
  const [open, setOpen] = useState(!!p.open);
  const [busy, setBusy] = useState<Busy>('');
  const [lines, setLines] = useState<Line[]>([]);
  const [ran, setRan] = useState(false);
  const [running, setRunning] = useState(false);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [compileErrors, setCompileErrors] = useState<Problem[]>([]);
  const [trace, setTrace] = useState<Trace | null>(null);
  const [results, setResults] = useState<(CheckResult | null)[] | null>(null);
  const [showProblem, setShowProblem] = useState<number | null>(null);
  const [cached, setCached] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hidden = useRef<HTMLDivElement>(null);
  const editor = useRef<CodeEditor | null>(null);
  const text = useRef(saved ?? p.code);
  const timer = useRef(0);
  const alive = useRef(true);
  const actions = useRef({ run: () => {}, format: () => {} });
  const flutter = p.kind === 'flutter';

  const owner = useRef<Owner>({
    diagnostics(d) {
      if (!alive.current) return;
      setProblems(d.filter((x) => x.severity <= 3).map((x) => ({ line: x.range.start.line + 1, column: x.range.start.character + 1, message: x.message, code: x.code, severity: x.severity, raw: x })).sort((a, b) => a.severity - b.severity || a.line - b.line));
      editor.current?.show(d);
    },
    lost() { if (alive.current) { setRunning(false); setBusy(''); } },
  });

  useEffect(() => { void isDownloaded(p.kind).then(setCached); }, []);
  useEffect(() => () => { alive.current = false; clearTimeout(timer.current); session.release(owner.current); editor.current?.destroy(); }, []);

  // The editor and the stage own their children, so the view renders both as empty elements.
  useLayoutEffect(() => {
    if (!open || !host.current || editor.current) return;
    const pre = document.createElement('pre');
    pre.className = 'listing';
    pre.textContent = text.current;
    host.current.replaceChildren(pre);
  }, [open]);

  // Create the editor when the listing opens.
  useEffect(() => {
    if (!open || !host.current || editor.current) return;
    let gone = false;
    void import('../engine/editor').then(({ CodeEditor }) => {
      if (gone || !host.current) return;
      host.current.replaceChildren();
      editor.current = new CodeEditor({
        parent: host.current, doc: text.current, label: p.label ?? t('openCode'),
        onChange: (s) => {
          text.current = s;
          p.onText?.(s);
          if (session.eager) setCompileErrors([]); // The analyser has newer answers in a moment.
          clearTimeout(timer.current);
          timer.current = window.setTimeout(() => {
            store.saveCode(p.storageKey, s === p.code ? null : s);
            analyzeLater();
          }, 350);
        },
        // Analysis starts on its own only when nothing has to be downloaded.
        onFocus: () => { void isDownloaded(p.kind).then((yes) => { if (yes && session.eager) void session.analyze(owner.current, text.current).catch(() => {}); }); },
        onRun: () => actions.current.run(), onFormat: () => actions.current.format(),
        lsp: () => session.lsp,
      });
    });
    return () => { gone = true; };
  }, [open]);

  useEffect(() => {
    if (p.apiRef) p.apiRef.current = {
      text: () => text.current, run: () => actions.current.run(),
      set: (s) => { text.current = s; if (editor.current) editor.current.text = s; clearOutput(); },
    };
  });

  function clearOutput() { setLines([]); setCompileErrors([]); setTrace(null); setShowProblem(null); setRan(false); }
  const push = (l: Line) => setLines((all) => [...all.slice(-400), l]);

  function failCompile(message: string) {
    const errors = parseCompileError(message).filter((e) => e.file === 'main.dart' || e.file === 'test.dart');
    const mine = errors.filter((e) => e.file === 'main.dart');
    const list = mine.length ? mine : errors.length ? [] : [{ file: '', line: 1, column: 1, message }];
    setCompileErrors(list.map((e) => ({ ...e, severity: 1 })).sort((a, b) => a.line - b.line));
    for (const e of list.slice(0, 1)) { const a = adviceFor(e.message); if (a) store.mistake(a.id); }
    return errors.filter((e) => e.file === 'test.dart');
  }
  function noteRuntime(l: Line) {
    if (l.level !== 'error') return;
    const a = adviceFor(l.message);
    if (a) store.mistake(a.id);
  }

  async function begin(kind: Busy) {
    setOpen(true); setBusy(kind); clearOutput(); setResults(null);
    store.saveCode(p.storageKey, text.current === p.code ? null : text.current);
    await session.start();
    setCached(true);
    await new Promise(requestAnimationFrame); // The stage must exist before the program draws into it.
  }

  /** Looks for problems without holding up the program. */
  function analyzeLater() { if (alive.current && session.eager && session.status.value.phase === 'ready') void session.analyze(owner.current, text.current).catch(() => {}); }

  async function run() {
    if (busy) return;
    if (running && flutter) return reload();
    try {
      await begin('run');
      const box = flutter ? stage.current! : hidden.current!;
      const r = await session.run(owner.current, box, text.current, (l) => { push(l); noteRuntime(l); });
      if (r.compileError) failCompile(r.compileError);
      setRunning(r.ok && flutter); setRan(r.ok);
    } catch { /* the status line shows why */ } finally { setBusy(''); analyzeLater(); }
  }
  async function reload() {
    setBusy('run'); setCompileErrors([]);
    try {
      const r = await session.hotReload(text.current);
      if (r.compileError) failCompile(r.compileError);
    } finally { setBusy(''); analyzeLater(); }
  }
  async function stop() { await session.stop(); setRunning(false); setBusy(''); stage.current?.replaceChildren(); }

  async function format() {
    if (!editor.current) return;
    await session.analyze(owner.current, text.current);
    const edits = await session.lsp?.format(FILE);
    if (edits?.length) editor.current.apply(edits);
  }
  actions.current = { run, format: () => { void format().catch(() => {}); } };

  async function step() {
    try {
      await begin('trace');
      const events: Line[] = [];
      let quiet = Date.now();
      const r = await session.trace(owner.current, hidden.current!, text.current, (l) => { events.push(l); quiet = Date.now(); });
      if (r.compileError) { failCompile(r.compileError); return; }
      // Async programs go on after main() returns: wait until nothing new arrives.
      while (Date.now() - quiet < 1300) await new Promise((f) => setTimeout(f, 100));
      const built = buildTrace(events);
      setLines(events.filter((e) => !isEvent(e.message)));
      setRan(true);
      if (built.moments.length) setTrace(built);
    } catch { /* status line */ } finally { setBusy(''); await session.stop(); analyzeLater(); }
  }

  async function check() {
    if (!p.check) return;
    const { source, labels, id } = p.check;
    try {
      await begin('check');
      setRunning(false);
      const found: (CheckResult | null)[] = labels.map(() => null);
      setResults([...found]);
      let finish = () => {};
      const done = new Promise<void>((f) => { finish = f; });
      const r = await session.check(owner.current, flutter ? stage.current! : hidden.current!, text.current, source, (l) => {
        if (!isEvent(l.message)) { push(l); return; }
        const e = readEvent(l.message);
        if (e.k === 'check') { found[e.i] = { ok: e.ok, detail: e.d }; setResults([...found]); }
        if (e.k === 'done') finish();
      });
      if (r.compileError) {
        const outside = failCompile(r.compileError);
        if (outside.length) {
          const name = /'([^']+)'/.exec(outside[0].message)?.[1] ?? '';
          setResults(labels.map(() => ({ ok: false, detail: `${t('missingName')} ${name}` })));
        } else setResults(null);
        store.attempt(id, false);
        return;
      }
      await Promise.race([done, new Promise((f) => setTimeout(f, 30_000))]);
      const passed = found.every((f) => f?.ok);
      setResults(found.map((f) => f ?? { ok: false, detail: '' }));
      store.attempt(id, passed);
      setRunning(flutter);
    } catch { setResults(null); } finally { setBusy(''); analyzeLater(); }
  }

  function reset() { text.current = p.code; if (editor.current) editor.current.text = p.code; store.saveCode(p.storageKey, null); clearOutput(); setResults(null); }

  async function quickFix(problem: Problem) {
    if (!problem.raw || !session.lsp) return false;
    const found: any[] = (await session.lsp.codeActions(FILE, problem.raw.range, [problem.raw])) ?? [];
    const action = found.find((a) => a.edit && a.kind?.startsWith('quickfix') && !/ignore/i.test(a.title));
    const edits = action?.edit.documentChanges?.[0]?.edits ?? Object.values(action?.edit.changes ?? {})[0];
    if (edits?.length) editor.current?.apply(edits);
    return !!edits?.length;
  }

  const status = session.status.value;
  const starting = busy && status.phase !== 'ready' && status.phase !== 'error';
  const errors = compileErrors.length ? compileErrors : problems;
  const errorCount = errors.filter((x) => x.severity === 1).length;
  const runtimeError = lines.find((l) => l.level === 'error');
  const runtimeAdvice = runtimeError && adviceFor(runtimeError.message);
  const active = open || busy || ran;

  return (
    <div class={`runner ${p.kind}${active ? ' open' : ''}${p.tall ? ' tall' : ''}`}>
      <div class="runner-bar" key="bar">
        <span class="runner-kind" dir="ltr">{flutter ? 'Flutter' : 'Dart'}</span>
        <button type="button" class="btn go" disabled={!!busy} onClick={run}>
          <Icon name={running && flutter ? 'reload' : 'play'} size={15} />{running && flutter ? t('reload') : t('run')}
        </button>
        {(running || busy) && <button type="button" class="tool" onClick={stop} title={t('stop')} aria-label={t('stop')}><Icon name="stop" size={15} /></button>}
        {running && flutter && <button type="button" class="tool" onClick={() => session.hotRestart()} title={t('restart')} aria-label={t('restart')}><Icon name="restart" /></button>}
        {!flutter && <button type="button" class="btn plain" disabled={!!busy} onClick={step}><Icon name="step" />{t('step')}</button>}
        <span class="grow" />
        {!open && <button type="button" class="btn plain" onClick={() => setOpen(true)}><Icon name="code" />{t('edit')}</button>}
        {open && <button type="button" class="tool" onClick={() => actions.current.format()} title={`${t('format')} (Ctrl+S)`} aria-label={t('format')}><Icon name="format" /></button>}
        {open && <button type="button" class="tool" onClick={reset} title={t('reset')} aria-label={t('reset')}><Icon name="reset" /></button>}
      </div>

      {starting && <div class="engine-status" role="status">
        <span>{status.phase === 'download' ? t('downloading') : t('starting')}{status.phase === 'download' && status.total > 1 && <b dir="ltr"> {(status.done / 1e6).toFixed(1)} / {(status.total / 1e6).toFixed(1)} MB</b>}</span>
        <progress max={1} {...(status.phase === 'download' ? { value: status.done / status.total } : {})} />
      </div>}
      {busy && status.phase === 'ready' && <div class="engine-status" role="status"><span>{busy === 'trace' ? t('tracing') : busy === 'check' ? t('checking') : t('compiling')}</span><progress /></div>}
      {status.phase === 'error' && !busy && open && <div class="engine-error" role="alert">
        <p>{status.error === 'missing' ? t('engineMissing') : status.error === 'browser' ? t('engineBrowser') : `${t('engineError')} ${status.error ?? ''}`}</p>
        <button type="button" class="btn small" onClick={run}>{t('retry')}</button> <a href="https://dartpad.dev" target="_blank" rel="noopener">{t('openDartpad')}</a>
      </div>}

      <div class="runner-main" key="main">
        <div class="runner-code" key="code">
          {open ? <div class="editor" key="editor" dir="ltr" ref={host} />
            : saved != null ? <pre class="listing" dir="ltr"><code>{saved}</code></pre>
            : <Html as="pre" class="listing" html={`<code dir="ltr">${p.html ?? ''}</code>`} />}
          {errors.length > 0 && !trace && <div class="problems">
            <h4>{t('problems')} {errorCount > 0 && <span class="count">{errorCount}</span>}</h4>
            <ul>{errors.slice(0, 8).map((x, i) => {
              const advice = adviceFor(x.message, x.code);
              const known = x.raw ? x : problems.find((y) => y.line === x.line && y.severity === x.severity); // The analyser's twin of a compiler error can offer a fix.
              const expanded = showProblem === i || (showProblem === null && i === 0 && x.severity === 1);
              return <li key={i} class={`sev${x.severity}`}>
                <button type="button" class="problem" aria-expanded={expanded} onClick={() => { setShowProblem(expanded ? -1 : i); editor.current?.goto(x.line, x.column); }}>
                  <span class="problem-line" dir="ltr">{x.line}</span><span dir="ltr">{x.message.split('\n')[0]}</span>
                </button>
                {expanded && <AdviceCard advice={advice} message={advice ? undefined : x.message} quickFix={known ? () => quickFix(known) : undefined} />}
              </li>;
            })}</ul>
          </div>}
        </div>

        {active && <div class="runner-out" key="out">
          {flutter && <div class="stage" key="stage" style={p.width ? { maxWidth: `${p.width}px` } : undefined}><div class="stage-in" ref={stage} /><p class="quiet">{compileErrors.length ? t('didNotCompile') : t('previewEmpty')}</p></div>}
          {trace ? <StepView trace={trace} onLine={(l) => editor.current?.highlight(l)} onClose={() => setTrace(null)} /> : <>
            {(!flutter || lines.length > 0) && <pre class="console" dir="ltr" tabIndex={0} aria-label={t('output')}>
              {lines.length ? lines.map((l, i) => <span key={i} class={l.level}>{l.message.split('\nDart stack trace')[0]}{'\n'}</span>)
                : <span class="quiet" dir="auto">{compileErrors.length ? t('didNotCompile') : ran ? t('finishedSilent') : t('noOutput')}</span>}
            </pre>}
            {runtimeError && runtimeAdvice && <AdviceCard advice={runtimeAdvice} />}
          </>}
        </div>}
      </div>
      <div class="offstage" key="offstage" ref={hidden} aria-hidden="true" />
      {!cached && !busy && status.phase !== 'ready' && <p class="runner-foot">{flutter ? t('runFlutter') : t('runDart')}</p>}

      {p.check && <div class="checks">
        <div class="checks-head">
          <button type="button" class="btn go" disabled={!!busy} onClick={check}><Icon name="check" size={16} />{t('check')}</button>
          {results && !busy && <strong role="status" class={results.every((r) => r?.ok) ? 'pass' : 'fail'}>{results.every((r) => r?.ok) ? t('allPassed') : t('someFailed')}</strong>}
        </div>
        <ul>{p.check.labels.map((label, i) => {
          const r = results?.[i];
          return <li key={i} class={r ? (r.ok ? 'pass' : 'fail') : ''}>
            <span class="mark" aria-label={r ? (r.ok ? tr('Passed', 'نجح') : tr('Failed', 'فشل')) : t('notRun')}>{r && <Icon name={r.ok ? 'check' : 'x'} size={14} />}</span>
            <span><Html as="span" html={label} />{r && !r.ok && r.detail && <small dir="ltr">{r.detail}</small>}</span>
          </li>;
        })}</ul>
      </div>}
    </div>
  );
}
