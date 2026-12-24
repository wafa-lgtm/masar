import { useRef, useState } from 'preact/hooks';
import { t } from '../i18n';
import { store } from '../store';
import { Html } from '../text';
import { Icon } from './icons';
import { Runner, type RunnerApi } from './Runner';

export function ExerciseCard({ ex, heading = 'h2' }: { ex: Exercise; heading?: 'h1' | 'h2' }) {
  const state = store.p.exercises[ex.id];
  const [hints, setHints] = useState(0);
  const [solution, setSolution] = useState(false);
  const api = useRef<RunnerApi | null>(null);
  const H = heading;
  const more = () => { setHints(hints + 1); store.hint(ex.id, hints + 1); };
  return (
    <section class={`exercise${state?.passed ? ' passed' : ''}`} id={ex.id.split('/')[1]}>
      <header><span class="tag">{t('exercise')}</span><H>{ex.title}</H>{state?.passed && <span class="passed-mark"><Icon name="check" size={15} />{t('done')}</span>}</header>
      <Html class="prose" html={ex.task} />
      <Runner kind={ex.kind} code={ex.start} storageKey={ex.id} open apiRef={api} check={{ source: ex.check, labels: ex.checks, id: ex.id }} />
      <div class="help">
        {hints > 0 && <ol class="hints">{ex.hints.slice(0, hints).map((h, i) => <li key={i}><Html html={h} /></li>)}</ol>}
        {hints < ex.hints.length && <button type="button" class="btn plain" onClick={more}><Icon name="hint" />{hints ? t('nextHint') : t('hint')}</button>}
        {(hints >= ex.hints.length || state?.passed || (state?.attempts ?? 0) >= 3) && <button type="button" class="btn plain" onClick={() => setSolution(!solution)}>{solution ? t('hideSolution') : t('solution')}</button>}
        {solution && <pre class="listing solution" dir="ltr"><code>{ex.solution}</code></pre>}
      </div>
    </section>
  );
}
