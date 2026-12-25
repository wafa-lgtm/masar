import data from 'virtual:languages';
import { pick, tr } from '../i18n';
import { inlineCode } from '../text';
import { Icon } from '../components/icons';
import { PageHead } from './common';

const COLUMNS = [['web', 'Web'], ['android', 'Android'], ['ios', 'iOS'], ['windows', 'Windows'], ['macos', 'macOS'], ['linux', 'Linux']] as const;

export function Languages() {
  const label = { yes: tr('Yes', 'نعم'), part: tr('Partly', 'جزئيًا'), no: tr('No', 'لا') };
  return <>
    <PageHead title={tr('Other languages, by operating system', 'لغات أخرى حسب نظام التشغيل')}
      lead={tr('Flutter covers every system on this page from one code base. Each system also has its own first choice. Know the names, so that you can choose on purpose.', 'يغطي Flutter كل الأنظمة في هذه الصفحة بكود واحد. ولكل نظام أيضًا خياره الأول. اعرف الأسماء لتختار عن قصد.')}>
      <nav class="jump" aria-label={tr('Operating systems', 'أنظمة التشغيل')}>{data.systems.map((s) => <button type="button" onClick={() => document.getElementById(`os-${s.id}`)?.scrollIntoView()}>{pick(s.name).split(' (')[0]}</button>)}</nav>
    </PageHead>
    <div class="wrap page">
      <h2>{tr('One code base, many systems', 'كود واحد لأنظمة كثيرة')}</h2>
      <div class="table matrix" tabIndex={0}><table>
        <thead><tr><th>{tr('Tool', 'الأداة')}</th>{COLUMNS.map(([, n]) => <th dir="ltr">{n}</th>)}</tr></thead>
        <tbody>{data.matrix.map((m) => <tr class={m.name === 'Flutter' ? 'ours' : ''}>
          <th scope="row"><a href={m.url} target="_blank" rel="noopener" dir="ltr">{m.name}</a><small><bdi>{m.lang}</bdi></small></th>
          {COLUMNS.map(([c]) => <td><span class={`can ${m[c]}`}>{m[c] === 'yes' ? <Icon name="check" size={16} /> : null}<span class={m[c] === 'yes' ? 'sr' : ''}>{label[m[c]]}</span></span></td>)}
        </tr>)}</tbody>
      </table></div>
      <p class="meta">{tr('“Partly” means beta, or kept by a separate project. Tauri and Electron wrap a web page into an app. A web app can be installed from the browser, but it does not get every device feature.', '«جزئيًا» تعني نسخة تجريبية أو مشروعًا منفصلًا. ويغلّف Tauri وElectron صفحة ويب داخل تطبيق. أما تطبيق الويب فيُثبَّت من المتصفح لكنه لا يصل إلى كل ميزات الجهاز.')}</p>

      {data.systems.map((s) => <section class="system" id={`os-${s.id}`} key={s.id}>
        <h2>{pick(s.name)}</h2>
        <dl class="facts">
          <div><dt>{tr('First choice', 'الخيار الأول')}</dt><dd>{inlineCode(pick(s.first))}</dd></div>
          <div><dt>{tr('You build it on', 'تبنيه على')}</dt><dd>{inlineCode(pick(s.need))}</dd></div>
          <div class="ours"><dt>{tr('And Flutter?', 'وماذا عن Flutter؟')}</dt><dd>{inlineCode(pick(s.flutter))}</dd></div>
        </dl>
        <ul class="options">{s.options.map((o) => <li>
          <a href={o.url} target="_blank" rel="noopener" dir="ltr">{o.name}</a>{o.lang && <span class="tag" dir="ltr">{o.lang}</span>}
          <p>{pick(o.what)}</p>
        </li>)}</ul>
      </section>)}
    </div>
  </>;
}
