import '@fontsource-variable/readex-pro/index.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource-variable/jetbrains-mono/index.css';
import './styles.css';
import { render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { Icon } from './components/icons';
import { Search } from './components/Search';
import { lang, t } from './i18n';
import { Errors } from './pages/Errors';
import { Home } from './pages/Home';
import { Lab } from './pages/Lab';
import { Languages } from './pages/Languages';
import { LessonPage } from './pages/LessonPage';
import { Playground } from './pages/Playground';
import { Resources } from './pages/Resources';
import { Placement, Review } from './pages/Review';
import { Settings } from './pages/Settings';
import { Missing } from './pages/common';
import { href, route } from './router';
import { store } from './store';

function Page() {
  const { page, id, anchor } = route.value;
  useEffect(() => { if (!page) { document.title = `Masar · ${t('tagline')}`; window.scrollTo(0, 0); } }, [page, lang.value]);
  switch (page) {
    case '': return <Home />;
    case 'learn': return id ? <LessonPage key={id} id={id} anchor={anchor} /> : <Home />;
    case 'playground': return <Playground />;
    case 'lab': return <Lab id={id} />;
    case 'languages': return <Languages />;
    case 'resources': return <Resources />;
    case 'review': return <Review />;
    case 'placement': return <Placement />;
    case 'errors': return <Errors key={id} id={id} />;
    case 'settings': return <Settings />;
    default: return <Missing />;
  }
}

function App() {
  const [searching, setSearching] = useState(false);
  const [menu, setMenu] = useState(false);
  const { page } = route.value;
  const due = store.due().length;
  useEffect(() => setMenu(false), [route.value]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((e.target as Element).tagName) && !(e.target as HTMLElement).isContentEditable)) { e.preventDefault(); setSearching(true); }
    };
    const onCopy = (e: MouseEvent) => {
      const button = (e.target as Element).closest?.('.copy');
      const code = button?.parentElement?.querySelector('code')?.textContent;
      if (!button || !code) return;
      void navigator.clipboard.writeText(code).then(() => { button.classList.add('ok'); setTimeout(() => button.classList.remove('ok'), 1200); });
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onCopy);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onCopy); };
  }, []);
  const links: [string, string][] = [['', t('learn')], ['playground', t('playground')], ['lab', t('lab')], ['review', t('review')], ['errors', t('errors')], ['languages', t('languages')], ['resources', t('resources')]];
  const active = page === 'learn' || page === 'placement' ? '' : page;
  return <>
    <a class="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{t('skip')}</a>
    <header class="top">
      <a class="logo" href={href()} aria-label="Masar"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 25V13a5 5 0 0 1 10 0v6a5 5 0 0 0 10 0V7" fill="none" stroke="currentColor" stroke-width="4.5" /><circle cx="25" cy="7" r="4" class="logo-stop" /></svg><span>{lang.value === 'ar' ? 'مسار' : 'Masar'}</span></a>
      <nav class={menu ? 'open' : ''} id="menu">{links.map(([p, name]) => <a href={href(p)} aria-current={active === p ? 'page' : undefined}>{name}{p === 'review' && due > 0 && <span class="count">{due}</span>}</a>)}</nav>
      <span class="grow" />
      <button type="button" class="tool" aria-label={t('search')} title={`${t('search')} (Ctrl+K)`} onClick={() => setSearching(true)}><Icon name="search" /></button>
      <button type="button" class="lang" lang={lang.value === 'ar' ? 'en' : 'ar'} onClick={() => store.setting('lang', lang.value === 'ar' ? 'en' : 'ar')}>{lang.value === 'ar' ? 'English' : 'العربية'}</button>
      <a class="tool" href={href('settings')} aria-label={t('theme')} title={t('theme')}><Icon name="sun" /></a>
      <button type="button" class="tool menu-button" aria-expanded={menu} aria-controls="menu" aria-label={t('more')} onClick={() => setMenu(!menu)}><Icon name={menu ? 'x' : 'menu'} /></button>
    </header>
    <main id="main" tabIndex={-1}><Page /></main>
    {searching && <Search onClose={() => setSearching(false)} />}
  </>;
}

render(<App />, document.getElementById('app')!);
if (import.meta.env.PROD && 'serviceWorker' in navigator) setTimeout(() => { void import('./offline').then((m) => m.keepOffline()).catch(() => {}); }, 3000);
