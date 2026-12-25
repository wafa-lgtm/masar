import { useMemo, useState } from 'preact/hooks';
import { lessonOf, lessons, modules } from '../course';
import { lang, pick, t, tr } from '../i18n';
import { href } from '../router';
import { store } from '../store';
import { QuestionCard } from '../components/Quiz';
import { PageHead, Waiting, useLoaded } from './common';

const banks = { en: () => import('virtual:quiz-en'), ar: () => import('virtual:quiz-ar') };
const useBank = () => useLoaded<BankQuestion[]>(banks[lang.value], 'quiz' + lang.value).value;

export function Review() {
  const bank = useBank();
  const [due] = useState(() => store.due());
  const ids = useMemo(() => bank ? due.filter((id) => bank.some((x) => x.id === id)).slice(0, 20) : [], [bank]); // A question may have been removed from the course.
  const [at, setAt] = useState(0);
  const [answered, setAnswered] = useState(false);
  const q = bank?.find((x) => x.id === ids[at]);
  const later = Object.values(store.p.cards).map((c) => c.due).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];
  return <>
    <PageHead title={t('review')} lead={tr('Questions return after 1, 3, 7, 16 and 35 days. A wrong answer starts again.', 'تعود الأسئلة بعد 1 و3 و7 و16 و35 يومًا. والإجابة الخاطئة تعيد العدّ من البداية.')} />
    <div class="wrap page narrow">
      {!bank ? <Waiting /> : q ? <>
        <p class="meta"><bdi>{at + 1} / {ids.length}</bdi> · <a href={href('learn', q.lesson)}>{pick(lessonOf(q.lesson)!.title)}</a></p>
        <QuestionCard key={q.id} q={q} onDone={() => setAnswered(true)} />
        {answered && <button type="button" class="btn go" onClick={() => { setAt(at + 1); setAnswered(false); }}>{t('next')}</button>}
      </> : <div class="empty">
        <h2>{ids.length ? tr('That is all for now', 'هذا كل شيء الآن') : tr('Nothing to review yet', 'لا شيء للمراجعة بعد')}</h2>
        <p>{later ? tr(`Next questions: ${new Date(later).toLocaleDateString('en')}.`, `الأسئلة القادمة: ${new Date(later).toLocaleDateString('ar')}.`) : tr('Answer the questions at the end of a lesson and they will come back here.', 'أجب عن الأسئلة في نهاية أي درس وستعود إليك هنا.')}</p>
        <a class="btn go" href={href()}>{t('backToMap')}</a>
      </div>}
    </div>
  </>;
}

/** Asks two questions per lesson group, and stops when the learner starts to miss them. */
export function Placement() {
  const bank = useBank();
  const [asked, setAsked] = useState<{ q: BankQuestion; right: boolean }[]>([]);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);
  // Spread over the lines that can be tested: Dart, UI, data and debugging.
  const plan = useMemo(() => {
    if (!bank) return [];
    return modules.filter((m) => ['dart', 'ui', 'data', 'debug'].includes(m.id)).flatMap((m) => {
      const groups = m.lessons.filter((l) => l.quiz > 0);
      return groups.map((l) => { const qs = bank.filter((q) => q.lesson === l.id); return qs[qs.length - 1]; });
    });
  }, [bank]);
  const misses = asked.filter((a) => !a.right).length;
  const current = plan[asked.length + (answered == null ? 0 : -1)];
  const next = () => {
    if (misses >= 3 || asked.length >= plan.length) setFinished(true);
    setAnswered(null);
  };
  const firstMiss = asked.find((a) => !a.right)?.q.lesson;
  const known = asked.filter((a) => a.right).map((a) => a.q.lesson);
  const startAt = firstMiss ?? (asked.length ? plan[asked.length]?.lesson ?? 'cap-plan' : 'variables');
  const apply = () => {
    for (const id of known) if (lessons.findIndex((l) => l.id === id) < lessons.findIndex((l) => l.id === startAt)) store.finish(id, 'placement');
    location.hash = href('learn', startAt);
  };
  return <>
    <PageHead title={tr('Find your station', 'حدّد محطتك')} lead={tr('Answer until it gets hard. Three misses end the test. Topics you know are marked as done, and you can still open them.', 'أجب حتى تصعب الأسئلة. ينتهي الاختبار بعد ثلاثة أخطاء. المواضيع التي تعرفها تُعلَّم كمكتملة، ويمكنك فتحها دائمًا.')} />
    <div class="wrap page narrow">
      {!bank ? <Waiting /> : finished || !current ? <div class="empty">
        <h2>{tr('Start at', 'ابدأ من')}: {pick(lessonOf(startAt)!.title)}</h2>
        <p>{tr(`You answered ${known.length} of ${asked.length} correctly.`, `أجبت عن ${known.length} من ${asked.length} إجابة صحيحة.`)} {tr('New to Flutter itself? The first line is short and worth reading.', 'إن كنت جديدًا على Flutter نفسه فالخط الأول قصير ويستحق القراءة.')}</p>
        <p class="hero-actions"><button type="button" class="btn go" onClick={apply}>{tr('Go to my station', 'اذهب إلى محطتي')}</button> <a href={href('learn', 'what-is-flutter')}>{tr('Start from the first line', 'ابدأ من الخط الأول')}</a></p>
      </div> : <>
        <p class="meta">{pick(lessonOf(current.lesson)!.title)}</p>
        <QuestionCard key={current.id} q={current} onDone={(right) => { setAsked([...asked, { q: current, right }]); setAnswered(right); }} />
        {answered != null && <button type="button" class="btn go" onClick={next}>{t('next')}</button>}
      </>}
    </div>
  </>;
}
