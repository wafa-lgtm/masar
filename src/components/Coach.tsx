import { useState } from 'preact/hooks';
import type { Advice } from '../smart/coach';
import { explain } from '../smart/coach';
import { inlineCode } from '../text';
import { pick, t, tr } from '../i18n';
import { href } from '../router';

export function AdviceCard({ advice, message, line, onLine, quickFix }: {
  advice?: Advice; message?: string; line?: number; onLine?: () => void; quickFix?: () => Promise<boolean>;
}) {
  const [noFix, setNoFix] = useState(false);
  return (
    <div class="advice">
      <div class="advice-head">
        <strong>{advice ? inlineCode(pick(advice.title)) : <span dir="ltr">{message?.split('\n')[0]}</span>}</strong>
        {line != null && <button type="button" class="link" onClick={onLine}>{t('line')} {line}</button>}
      </div>
      {message && <pre class="advice-msg" dir="ltr">{message.trim()}</pre>}
      {advice && <dl>
        <dt>{t('what')}</dt><dd>{inlineCode(pick(advice.what))}</dd>
        <dt>{t('fix')}</dt><dd>{inlineCode(pick(advice.fix))}</dd>
      </dl>}
      {(advice || quickFix) && <p class="advice-actions">
        {quickFix && (noFix ? <span role="status">{tr('There is no automatic fix for this one.', 'لا يوجد إصلاح تلقائي لهذه.')}</span>
          : <button type="button" class="btn small" onClick={() => { void quickFix().then((done) => setNoFix(!done), () => setNoFix(true)); }}>{t('quickFix')}</button>)}
        {advice && <a href={href('learn', advice.lesson)}>{t('readLesson')}</a>}
      </p>}
    </div>
  );
}
export const adviceFor = explain;
