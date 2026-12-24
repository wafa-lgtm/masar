import { useEffect, useState } from 'preact/hooks';
import { show, typeName, type Trace } from '../engine/trace';
import { t } from '../i18n';
import { Icon } from './icons';

/** Replays a recorded run. The editor above it marks the line through onLine. */
export function StepView({ trace, onLine, onClose }: { trace: Trace; onLine(line: number | null): void; onClose(): void }) {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = trace.moments.length - 1;
  const now = trace.moments[at];
  const before = trace.moments[at - 1];
  const move = (n: number) => setAt((i) => Math.min(Math.max(i + n, 0), last));

  useEffect(() => { onLine(now.line); }, [at]);
  useEffect(() => () => onLine(null), []);
  useEffect(() => {
    if (!playing) return;
    if (at >= last) { setPlaying(false); return; }
    const timer = setTimeout(() => move(1), 700);
    return () => clearTimeout(timer);
  }, [playing, at]);

  const frame = now.stack.at(-1);
  const old = before?.stack.find((f) => f.id === frame?.id)?.vars ?? {};
  const vars = Object.entries(frame?.vars ?? {}).filter(([k]) => k !== 'args');
  return (
    <div class="steps" onKeyDown={(e) => { if (e.key === 'ArrowRight') { move(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { move(-1); e.preventDefault(); } }}>
      <div class="steps-bar" dir="ltr">
        <button type="button" class="tool" aria-label={t('first')} title={t('first')} disabled={at === 0} onClick={() => setAt(0)}><Icon name="first" fixed /></button>
        <button type="button" class="tool" aria-label={t('stepBack')} title={t('stepBack')} disabled={at === 0} onClick={() => move(-1)}><Icon name="prev" fixed /></button>
        <button type="button" class="tool" aria-label={playing ? t('pause') : t('play')} title={playing ? t('pause') : t('play')} disabled={at === last} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} /></button>
        <button type="button" class="tool strong" aria-label={t('stepNext')} title={t('stepNext')} disabled={at === last} onClick={() => move(1)}><Icon name="next" fixed /></button>
        <button type="button" class="tool" aria-label={t('lastStep')} title={t('lastStep')} disabled={at === last} onClick={() => setAt(last)}><Icon name="last" fixed /></button>
        <input type="range" min={0} max={last} value={at} aria-label={t('stepOf')} onInput={(e) => setAt(+e.currentTarget.value)} />
        <span class="steps-count">{at + 1} / {last + 1}</span>
      </div>
      {now.note && <p class={`steps-note ${now.note.kind}`} dir="ltr"><code>{now.note.frame}</code> {now.note.kind === 'return' ? t('returned') : t('threw')} <code>{now.note.text}</code></p>}
      {trace.limited && at === last && <p class="steps-note throw">{t('stepLimit')}</p>}
      <div class="steps-panels">
        <section>
          <h4>{t('variables')}</h4>
          {vars.length === 0 ? <p class="quiet">{t('noVariables')}</p> : (
            <table class="vars" dir="ltr"><tbody>
              {vars.map(([name, v]) => {
                const text = show(v);
                const changed = !old[name] || show(old[name]) !== text;
                return <tr key={name} class={changed ? 'changed' : ''}><th scope="row">{name}</th><td>{text}</td><td class="type">{typeName(v.t)}</td></tr>;
              })}
            </tbody></table>)}
        </section>
        <section>
          <h4>{t('callStack')}</h4>
          <ol class="stack" dir="ltr">{[...now.stack].reverse().map((f) => <li key={f.id}><code>{f.name}</code> <span>{f.line}</span></li>)}</ol>
          <h4>{t('output')}</h4>
          <pre class="console mini" dir="ltr">{now.output.join('\n')}</pre>
        </section>
      </div>
      <p><button type="button" class="btn small" onClick={onClose}>{t('closeSteps')}</button></p>
    </div>
  );
}
