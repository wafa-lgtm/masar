import { lang, t, tr } from '../i18n';
import { href } from '../router';
import { store } from '../store';
import { ExerciseCard } from '../components/ExerciseCard';
import { Icon } from '../components/icons';
import { Missing, PageHead, Waiting, useLoaded } from './common';

const loaders = { en: () => import('virtual:lab-en'), ar: () => import('virtual:lab-ar') };
const LEVELS = [['Warm-up', 'إحماء'], ['Real bugs', 'أخطاء حقيقية'], ['Tricky', 'أخطاء ماكرة']];

export function Lab({ id }: { id?: string }) {
  const { value: items } = useLoaded<LabItem[]>(loaders[lang.value], 'lab' + lang.value);
  if (!items) return <div class="wrap page"><Waiting /></div>;
  if (id) {
    const at = items.findIndex((x) => x.id === `lab/${id}`);
    if (at < 0) return <Missing />;
    const next = items[at + 1];
    return <div class="wrap page lesson-body">
      <p><a href={href('lab')}>{t('lab')}</a></p>
      <ExerciseCard key={items[at].id} ex={items[at]} heading="h1" />
      {next && <nav class="pager"><span /><a class="fwd" href={href('lab', next.id.split('/')[1])}><span><small>{t('next')}</small>{next.title}</span><Icon name="next" /></a></nav>}
    </div>;
  }
  return <>
    <PageHead title={t('lab')} lead={tr('Each program here has a real bug. Run it, read what it says, form a guess, test it, then fix the cause.', 'في كل برنامج هنا خطأ حقيقي. شغّله، واقرأ ما يقوله، وضع تخمينًا، واختبره، ثم أصلح السبب.')} />
    <div class="wrap page">
      {[1, 2, 3].map((level) => <section class="lab-level" key={level}>
        <h2>{tr(LEVELS[level - 1][0], LEVELS[level - 1][1])}</h2>
        <ul class="lab-list">{items.filter((x) => x.level === level).map((x) => {
          const s = store.p.exercises[x.id];
          return <li key={x.id} class={s?.passed ? 'done' : ''}><a href={href('lab', x.id.split('/')[1])}>
            <span class="dot">{s?.passed && <Icon name="check" size={13} />}</span>
            <span><strong>{x.title}</strong><small><bdi>{x.kind === 'dart' ? 'Dart' : 'Flutter'}</bdi> · {x.topic}</small></span>
          </a></li>;
        })}</ul>
      </section>)}
    </div>
  </>;
}
