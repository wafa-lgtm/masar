import { useState } from 'preact/hooks';
import { t } from '../i18n';
import { store } from '../store';
import { Html } from '../text';

export function QuestionCard({ q, onDone, n }: { q: Question; onDone?(right: boolean): void; n?: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === q.answer;
  const choose = (i: number) => { if (picked != null) return; setPicked(i); store.answer(q.id, i === q.answer); onDone?.(i === q.answer); };
  return (
    <fieldset class="question">
      <legend>{n != null && <span class="qn">{n}</span>}<Html as="span" html={q.q} /></legend>
      {q.options.map((o, i) => (
        <button type="button" key={i} disabled={picked != null && i !== picked && i !== q.answer} aria-pressed={picked === i}
          class={`option${picked == null ? '' : i === q.answer ? ' right' : i === picked ? ' wrong' : ''}`} onClick={() => choose(i)}>
          <Html as="span" html={o} />
        </button>))}
      {picked != null && <div class={`why ${right ? 'right' : 'wrong'}`} role="status"><b>{right ? t('right') : t('wrong')}</b> <Html as="span" html={q.why} />{!right && <small>{t('quizLater')}</small>}</div>}
    </fieldset>
  );
}
