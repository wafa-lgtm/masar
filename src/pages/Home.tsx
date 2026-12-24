import { isDone, modules } from '../course';
import { pick, t, tr } from '../i18n';
import { href } from '../router';
import { progress, suggestions } from '../smart/advice';
import { store } from '../store';
import { Icon } from '../components/icons';
import { RouteMap } from '../components/RouteMap';

export function Home() {
  const { done, total, next } = progress();
  const tips = suggestions();
  const solved = Object.values(store.p.exercises).filter((e) => e.passed).length;
  const streak = store.streak();
  return <>
    <section class="hero">
      <div class="wrap hero-in">
        <div>
          <h1>{done === 0 ? tr('Learn Flutter from zero to a finished app', 'تعلّم Flutter من الصفر حتى تطبيق كامل') : done === total ? tr('You reached the end of the line', 'وصلت إلى آخر الخط') : tr('Welcome back', 'أهلًا بعودتك')}</h1>
          <p class="lead">{done === 0
            ? tr('One route, seven lines. Read a little, then run, break and fix real Dart and Flutter code in the page. Nothing to install until you want to.', 'مسار واحد وسبعة خطوط. اقرأ قليلًا، ثم شغّل كود Dart وFlutter حقيقيًا داخل الصفحة وجرّب إفساده وإصلاحه. لا حاجة لتثبيت أي شيء حتى تريد ذلك.')
            : tr(`${done} of ${total} stations done.`, `أكملت ${done} من ${total} محطة.`)}</p>
          <p class="hero-actions">
            {next && <a class="btn big" href={href('learn', next.id)}><span>{done === 0 && !store.p.last ? t('start') : t('continue')}<small>{pick(next.title)}</small></span><Icon name="next" size={22} /></a>}
            {done === 0 && <a class="hero-link" href={href('placement')}>{tr('I already know some programming: find my station', 'لديّ خبرة في البرمجة: حدّد محطتي')}</a>}
          </p>
        </div>
        <div class="hero-side">
        <RouteMap />
        {done > 0 && <dl class="stats">
          <div><dt>{t('stationsDone')}</dt><dd>{done}</dd></div>
          <div><dt>{t('exercisesSolved')}</dt><dd>{solved}</dd></div>
          {streak > 1 && <div><dt>{t('streak')}</dt><dd>{streak}</dd></div>}
        </dl>}
        </div>
      </div>
    </section>

    {tips.length > 0 && <section class="wrap tips" aria-label={tr('Suggested for you', 'مقترح لك')}>
      {tips.map((s) => <a class="tip" href={s.to}><strong>{s.title}</strong><span>{s.why}</span></a>)}
    </section>}

    <section class="wrap map" aria-label={t('learn')}>
      {modules.map((m, i) => {
        const count = m.lessons.filter((l) => isDone(l.id)).length;
        return <div class="line" style={{ '--line': `var(--line-${m.color})`, '--n': m.lessons.length }} key={m.id}>
          <header>
            <span class="badge">{i + 1}</span>
            <div><h2>{pick(m.title)}</h2><p>{pick(m.about)}</p></div>
            <span class="line-count" dir="ltr">{count}/{m.lessons.length}</span>
          </header>
          <ol class="stations">
            {m.lessons.map((l) => <li key={l.id} class={`${isDone(l.id) ? 'done' : ''}${next?.id === l.id ? ' here' : ''}`}>
              <a href={href('learn', l.id)}><span class="dot">{isDone(l.id) && <Icon name="check" size={13} />}</span><span class="name">{pick(l.title)}</span></a>
            </li>)}
          </ol>
        </div>;
      })}
    </section>

    <section class="wrap sidelines">
      <a href={href('playground')}><Icon name="code" size={22} /><span><strong>{t('playground')}</strong>{tr('Write any Dart or Flutter program and run it here.', 'اكتب أي برنامج Dart أو Flutter وشغّله هنا.')}</span></a>
      <a href={href('lab')}><Icon name="bug" size={22} /><span><strong>{t('lab')}</strong>{tr('Broken programs for you to repair.', 'برامج معطّلة عليك إصلاحها.')}</span></a>
      <a href={href('languages')}><Icon name="share" size={22} /><span><strong>{t('languages')}</strong>{tr('What people use on each operating system.', 'ما يستخدمه المطورون على كل نظام تشغيل.')}</span></a>
      <a href={href('resources')}><Icon name="external" size={22} /><span><strong>{t('resources')}</strong>{tr('Free courses, badges and certificates, with the catches.', 'دورات وشارات وشهادات مجانية، مع توضيح شروطها.')}</span></a>
    </section>
  </>;
}
