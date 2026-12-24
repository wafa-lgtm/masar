import data from 'virtual:resources';
import { lang, pick, tr } from '../i18n';
import { inlineCode } from '../text';
import { PageHead } from './common';

export function Resources() {
  const tiers = [
    ['flutter', tr('For Flutter and Dart', 'في Flutter وDart')],
    ['general', tr('For programming in general', 'في البرمجة عمومًا')],
    ['student', tr('Free for students', 'مجانية للطلاب')],
  ] as const;
  const date = new Date(data.checked).toLocaleDateString(lang.value === 'ar' ? 'ar' : 'en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return <>
    <PageHead title={tr('Free certificates and resources', 'شهادات ومصادر مجانية')}
      lead={tr('What each certificate really gives you, how to get it, and the catch.', 'ما تمنحك إياه كل شهادة فعلًا، وكيف تحصل عليها، وما ينبغي الانتباه له.')} />
    <div class="wrap page">
      <aside class="box note"><strong>{tr('There is no official Google exam for Flutter', 'لا يوجد امتحان رسمي من Google في Flutter')}</strong>
        <p>{tr('We found none. Employers look at apps, so finish the capstone, put it on GitHub, and add one or two of these as support.', 'لم نجد أي امتحان. ينظر أصحاب العمل إلى التطبيقات، لذا أكمل المشروع الختامي وانشره على GitHub، ثم أضف شهادة أو اثنتين دعمًا له.')}</p></aside>
      {tiers.map(([tier, title]) => <section key={tier}>
        <h2>{title}</h2>
        <div class="certs">{data.certificates.filter((c) => c.tier === tier).map((c) => <article class="cert">
          <h3><a href={lang.value === 'ar' && c.url_ar || c.url} target="_blank" rel="noopener">{pick(c.name)}</a></h3>
          <p class="meta"><bdi>{c.by}</bdi></p>
          <dl>
            <dt>{tr('You get', 'تحصل على')}</dt><dd>{pick(c.gives)}</dd>
            <dt>{tr('How', 'الطريقة')}</dt><dd>{pick(c.how)}</dd>
            <dt>{tr('The catch', 'انتبه')}</dt><dd>{pick(c.catch)}</dd>
          </dl>
        </article>)}</div>
      </section>)}
      <section><h2>{tr('Free until you want the paper', 'مجانية حتى تطلب الشهادة')}</h2>
        <ul class="traps">{data.traps.map((x) => <li>{inlineCode(pick(x))}</li>)}</ul></section>
      <h2>{tr('Learn more, for free', 'تعلّم المزيد مجانًا')}</h2>
      <div class="learn">{data.learn.map((g) => <section>
        <h3>{pick(g.title)}</h3>
        <ul>{g.items.map((i) => <li><a href={i.url} target="_blank" rel="noopener"><bdi>{i.name}</bdi></a><span>{pick(i.what)}</span></li>)}</ul>
      </section>)}</div>
      <p class="meta">{tr(`Checked in ${date}. Offers change, so read the provider’s page before you start.`, `روجعت في ${date}. العروض تتغير، فاقرأ صفحة الجهة المانحة قبل أن تبدأ.`)}</p>
    </div>
  </>;
}
