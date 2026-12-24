import { useEffect, useRef, useState } from 'preact/hooks';
import { lang, pick, t, tr } from '../i18n';
import { go, href } from '../router';
import { ADVICE } from '../smart/coach';
import { Icon } from './icons';

const loaders = { en: () => import('virtual:search-en'), ar: () => import('virtual:search-ar') };
interface Hit { title: string; sub: string; to: string; score: number }

/** Lower case, no Arabic vowel marks, one form for alef, ya and ta marbuta, no article. */
export const normalize = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/(^|\s)(وال|بال|كال|فال|ال)(?=\S{2})/g, '$1');

function find(query: string, entries: SearchEntry[]): Hit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const score = (title: string, head: string, text: string) => {
    let sum = 0;
    const [a, b, c] = [normalize(title), normalize(head), normalize(text)];
    for (const w of words) {
      const s = (a.startsWith(w) ? 12 : a.includes(w) ? 8 : 0) + (b.startsWith(w) ? 9 : b.includes(w) ? 6 : 0) + (c.includes(w) ? 1 + Math.min(c.split(w).length - 1, 4) : 0);
      if (!s) return 0;
      sum += s;
    }
    return sum;
  };
  const snippet = (text: string) => {
    const at = normalize(text).indexOf(words[0]);
    const from = Math.max(0, at - 30);
    return (from ? '…' : '') + text.slice(from, from + 110) + (text.length > from + 110 ? '…' : '');
  };
  const hits: Hit[] = entries.map((e) => ({ title: e.head || e.title, sub: e.head ? `${e.title} · ${snippet(e.text)}` : snippet(e.text), to: href('learn', e.id, e.anchor), score: score(e.head ? '' : e.title, e.head, e.text) }));
  for (const a of ADVICE) hits.push({
    title: pick(a.title).replaceAll('`', ''), sub: `${t('errors')} · ${pick(a.fix).replaceAll('`', '').slice(0, 100)}`, to: href('errors', a.id),
    score: score(pick(a.title), `${a.title.en} ${a.id}`, `${pick(a.what)} ${pick(a.fix)} ${(a.codes ?? []).join(' ')} ${a.re?.source ?? ''}`) + (a.re?.test(query) ? 40 : 0),
  });
  const pages: [string, string, string][] = [[t('playground'), 'playground compiler مترجم', 'playground'], [t('lab'), 'debug bugs أخطاء', 'lab'], [t('languages'), 'kotlin swift react native c# android ios windows linux لغات', 'languages'], [t('resources'), 'certificate certification badge free course شهادة شهادات دورات مجانية مصادر', 'resources'], [t('review'), 'review quiz مراجعة', 'review']];
  for (const [title, keys, page] of pages) hits.push({ title, sub: '', to: href(page), score: score(title, '', keys) * 2 });
  return hits.filter((h) => h.score > 0).sort((a, b) => b.score - a.score).slice(0, 12);
}

export function Search({ onClose }: { onClose(): void }) {
  const [entries, setEntries] = useState<SearchEntry[]>([]);
  const [query, setQuery] = useState('');
  const [at, setAt] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialog.current?.showModal(); void loaders[lang.value]().then((m) => setEntries(m.default)); }, []);
  const hits = find(query, entries);
  const open = (h?: Hit) => { if (h) { go(h.to); onClose(); } };
  return (
    <dialog class="search" ref={dialog} onClose={onClose} onClick={(e) => { if (e.target === dialog.current) onClose(); }} aria-label={t('search')}>
      <form onSubmit={(e) => { e.preventDefault(); open(hits[at]); }}>
        <Icon name="search" />
        <input id="search-input" type="search" dir="auto" autoFocus autoComplete="off" value={query} placeholder={t('searchHint')} aria-label={t('searchHint')}
          onInput={(e) => { setQuery(e.currentTarget.value); setAt(0); }}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { setAt(Math.min(at + 1, hits.length - 1)); e.preventDefault(); } if (e.key === 'ArrowUp') { setAt(Math.max(at - 1, 0)); e.preventDefault(); } }} />
        <button type="button" class="tool" aria-label={t('close')} onClick={onClose}><Icon name="x" /></button>
      </form>
      {query.trim() && (hits.length ? <ul>{hits.map((h, i) => <li key={h.to + i}><a href={h.to} class={i === at ? 'active' : ''} onClick={onClose}><strong>{h.title}</strong><small>{h.sub}</small></a></li>)}</ul> : <p class="quiet">{t('noResults')}</p>)}
      {!query && <p class="quiet">{tr('You can paste an error message here too.', 'يمكنك لصق رسالة خطأ هنا أيضًا.')}</p>}
    </dialog>
  );
}
