import { useEffect, useState } from 'preact/hooks';
import { t } from '../i18n';
import { href } from '../router';

export const Waiting = () => <p class="waiting" role="status">{t('loading')}…</p>;
export const Missing = () => <div class="wrap page"><h1>{t('notFound')}</h1><p><a class="btn go" href={href()}>{t('backToMap')}</a></p></div>;

/** Loads a lazy module and starts over when [key] changes. */
export function useLoaded<T>(load: (() => Promise<{ default: T }>) | undefined, key: string) {
  const [state, set] = useState<{ key: string; value?: T; error?: unknown }>({ key: '' });
  useEffect(() => {
    let live = true;
    load?.().then((m) => { if (live) set({ key, value: m.default }); }, (error) => { if (live) set({ key, error }); });
    return () => { live = false; };
  }, [key]);
  return state.key === key ? state : { key };
}
export function PageHead({ title, lead, children }: { title: string; lead: string; children?: any }) {
  useEffect(() => { document.title = `${title} · Masar`; window.scrollTo(0, 0); }, [title]);
  return <header class="page-head"><div class="wrap"><h1>{title}</h1><p class="lead">{lead}</p>{children}</div></header>;
}
