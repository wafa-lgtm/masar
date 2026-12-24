import { useEffect, useState } from 'preact/hooks';
import loaders from 'virtual:lesson-loaders';
import { isDone, lessonOf, lessons, modules } from '../course';
import { lang, pick, t, tr } from '../i18n';
import { href } from '../router';
import { store } from '../store';
import { Html } from '../text';
import { Icon } from '../components/icons';
import { Runner } from '../components/Runner';
import { ExerciseCard } from '../components/ExerciseCard';
import { QuestionCard } from '../components/Quiz';
import { Missing, Waiting, useLoaded } from './common';

export const OS_NAMES: Record<string, string> = { windows: 'Windows', macos: 'macOS', linux: 'Linux', chromeos: 'ChromeOS', android: 'Android', ios: 'iOS', web: 'Web' };
const detectOs = () => /Win/.test(navigator.userAgent) ? 'windows' : /Mac/.test(navigator.userAgent) ? 'macos' : /CrOS/.test(navigator.userAgent) ? 'chromeos' : 'linux';

function OsTabs({ tabs }: { tabs: { os: string; html: string }[] }) {
  const want = store.p.settings.os ?? detectOs();
  const active = tabs.find((x) => x.os === want) ?? tabs[0];
  return <div class="os-tabs">
    <div role="tablist">{tabs.map((x) => <button type="button" role="tab" aria-selected={x === active} onClick={() => store.setting('os', x.os)}>{OS_NAMES[x.os] ?? x.os}</button>)}</div>
    <Html class="prose" html={active.html} />
  </div>;
}

export function LessonPage({ id, anchor }: { id: string; anchor?: string }) {
  const info = lessonOf(id);
  const load = loaders[`${id}/${lang.value}`];
  const lesson = useLoaded(load, `${id}/${lang.value}`);
  const [quizRight, setQuizRight] = useState(0);
  useEffect(() => { if (info) { store.visit(id); document.title = `${pick(info.title)} · Masar`; } setQuizRight(0); }, [id, lang.value]);
  useEffect(() => {
    if (!lesson.value) return;
    if (anchor) document.getElementById(anchor)?.scrollIntoView(); else window.scrollTo(0, 0);
  }, [lesson.value, anchor]);
  if (!info) return <Missing />;

  const at = lessons.findIndex((l) => l.id === id);
  const prev = lessons[at - 1], next = lessons[at + 1];
  const m = info.module;
  const line = modulesIndex(m.id);
  const done = isDone(id);
  return (
    <article class="lesson" style={{ '--line': `var(--line-${m.color})` }}>
      <header class="lesson-head">
        <div class="wrap">
          <nav class="strip" aria-label={pick(m.title)}>
            <a class="badge" href={href()} aria-label={t('backToMap')}>{line}</a>
            <span class="strip-name">{pick(m.title)}</span>
            <ol>{m.lessons.map((l) => <li class={`${isDone(l.id) ? 'done' : ''}${l.id === id ? ' here' : ''}`}><a href={href('learn', l.id)} title={pick(l.title)} aria-label={pick(l.title)} aria-current={l.id === id ? 'page' : undefined}><span class="dot" /></a></li>)}</ol>
          </nav>
          <h1>{pick(info.title)}</h1>
          <p class="lead">{pick(info.summary)}</p>
          <p class="meta">{info.minutes} {t('minutes')}{info.exercises.length > 0 && <> · {info.exercises.length === 1 ? t('exercise') : tr(`${info.exercises.length} exercises`, `${info.exercises.length} تمارين`)}</>}</p>
        </div>
      </header>
      <div class="wrap lesson-body" key={lang.value + id}>
        {lesson.error ? <p role="alert">{t('loadFailed')}</p> : !lesson.value ? <Waiting /> : <>
          {lesson.value.blocks.map((b, i) => {
            switch (b.t) {
              case 'html': return <Html key={i} class="prose" html={b.html} />;
              case 'box': return <aside key={i} class={`box ${b.kind}`}>{b.title && <strong><Html as="span" html={b.title} /></strong>}<Html class="prose" html={b.html} /></aside>;
              case 'os': return <OsTabs key={i} tabs={b.tabs} />;
              case 'show': return <Html key={i} as="pre" class="listing" html={`<code dir="ltr">${b.html}</code>`} />;
              case 'run': return <Runner key={i} kind={b.kind} code={b.code} html={b.html} storageKey={b.id} />;
              case 'exercise': return <ExerciseCard key={i} ex={b} />;
            }
          })}
          {lesson.value.quiz.length > 0 && <section class="quiz"><h2>{t('quiz')}</h2>
            {lesson.value.quiz.map((q, i) => <QuestionCard key={q.id} q={q} n={i + 1} onDone={(r) => { if (r) setQuizRight((n) => n + 1); if (quizRight + 1 >= lesson.value!.quiz.length && r) store.finish(id); }} />)}
          </section>}
          <footer class="lesson-foot">
            {done ? <p class="done-line"><Icon name="check" /> {t('done')} <button type="button" class="link" onClick={() => store.unfinish(id)}>{t('undo')}</button></p>
              : <button type="button" class="btn go" onClick={() => store.finish(id)}><Icon name="check" size={16} />{t('lessonDone')}</button>}
            <nav class="pager">
              {prev ? <a href={href('learn', prev.id)}><Icon name="prev" /><span><small>{t('previous')}</small>{pick(prev.title)}</span></a> : <span />}
              {next && <a class="fwd" href={href('learn', next.id)} onClick={() => store.finish(id)}><span><small>{t('next')}</small>{pick(next.title)}</span><Icon name="next" /></a>}
            </nav>
          </footer>
        </>}
      </div>
    </article>
  );
}

const modulesIndex = (id: string) => modules.findIndex((m) => m.id === id) + 1;
