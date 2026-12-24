import { useState } from 'preact/hooks';
import { t, tr, pick } from '../i18n';
import { ADVICE } from '../smart/coach';
import { inlineCode } from '../text';
import { AdviceCard } from '../components/Coach';
import { store } from '../store';
import { PageHead } from './common';

export function Errors({ id }: { id?: string }) {
  const [text, setText] = useState('');
  const hit = text.trim() ? ADVICE.find((a) => a.re?.test(text) || a.codes?.some((c) => text.includes(c))) : undefined;
  return <>
    <PageHead title={t('errors')} lead={tr('Paste an error message, or browse the ones that everybody meets.', 'ألصق رسالة الخطأ، أو تصفّح الأخطاء التي يواجهها الجميع.')} />
    <div class="wrap page narrow">
      <label class="field"><span>{tr('Error message', 'رسالة الخطأ')}</span>
        <textarea id="error-text" dir="ltr" rows={4} value={text} onInput={(e) => setText(e.currentTarget.value)} placeholder="A RenderFlex overflowed by 42 pixels on the right." /></label>
      {text.trim() && (hit ? <AdviceCard advice={hit} /> : <p role="status">{tr('This message is not in the guide yet. Look for the first line that names one of your own files: that is where to start.', 'هذه الرسالة ليست في الدليل بعد. ابحث عن أول سطر يذكر أحد ملفاتك أنت: فمن هناك تبدأ.')}</p>)}
      <div class="error-list">{ADVICE.map((a) => <details key={a.id} open={a.id === id}>
        <summary>{inlineCode(pick(a.title))}{store.p.mistakes[a.id] && <span class="count">{store.p.mistakes[a.id].count}</span>}</summary>
        <AdviceCard advice={a} />
        {a.bad && <pre class="listing" dir="ltr"><code>{`// ${a.id}\n${a.bad}\n\n// fixed\n${a.good}`}</code></pre>}
      </details>)}</div>
    </div>
  </>;
}
