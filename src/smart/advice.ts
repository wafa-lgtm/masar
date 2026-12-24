// Picks what to do next from what the learner did so far. Plain rules, no network.
import { lessonOf, lessons, isDone, nextLesson } from '../course';
import { tr, pick } from '../i18n';
import { href } from '../router';
import { store } from '../store';
import { ADVICE } from './coach';

export interface Suggestion { title: string; why: string; to: string }

export function suggestions(): Suggestion[] {
  const out: Suggestion[] = [];
  const due = store.due().length;
  if (due >= 3) out.push({
    title: tr(`Review ${due} questions`, `راجع ${due} من الأسئلة`),
    why: tr('Recalling just before you forget is what makes it stick.', 'استرجاع المعلومة قبل نسيانها هو ما يثبّتها.'), to: href('review'),
  });
  // An error that keeps coming back in the last two weeks points at a lesson worth rereading.
  const recent = Object.entries(store.p.mistakes).filter(([, m]) => m.count >= 3 && Date.now() - m.at < 14 * 86_400_000).sort((a, b) => b[1].count - a[1].count)[0];
  const advice = recent && ADVICE.find((a) => a.id === recent[0]);
  if (advice) out.push({
    title: pick(lessonOf(advice.lesson)!.title),
    why: tr(`You met “${advice.title.en}” ${recent[1].count} times.`, `واجهت «${advice.title.ar}» ${recent[1].count} مرات.`).replaceAll('`', ''), to: href('learn', advice.lesson),
  });
  const open = Object.entries(store.p.exercises).find(([id, e]) => !e.passed && e.attempts >= 2 && !id.startsWith('lab/'));
  const lesson = open && lessonOf(open[0].split('/')[0]);
  if (lesson) out.push({ title: tr('Finish an open exercise', 'أكمل تمرينًا مفتوحًا'), why: pick(lesson.title), to: href('learn', lesson.id) });
  if (out.length < 2 && Object.keys(store.p.lessons).length >= 14) {
    const solved = Object.entries(store.p.exercises).filter(([id, e]) => id.startsWith('lab/') && e.passed).length;
    if (solved < 12) out.push({ title: tr('Fix a broken program', 'أصلح برنامجًا معطّلًا'), why: tr('Debugging is a skill of its own. Train it in the lab.', 'تصحيح الأخطاء مهارة مستقلة. تدرّب عليها في الورشة.'), to: href('lab') });
  }
  return out.slice(0, 3);
}
export const progress = () => ({ done: lessons.filter((l) => isDone(l.id)).length, total: lessons.length, next: nextLesson() });
