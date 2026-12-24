import modules from 'virtual:course';
import { store } from './store';

export { modules };
export const lessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, module: m })));
export const lessonOf = (id: string) => lessons.find((l) => l.id === id);
export const isDone = (id: string) => !!store.p.lessons[id];
/** The first unfinished lesson after everything already finished in order. */
export const nextLesson = () => {
  const last = store.p.last && lessonOf(store.p.last);
  if (last && !isDone(last.id)) return last;
  return lessons.find((l) => !isDone(l.id));
};
