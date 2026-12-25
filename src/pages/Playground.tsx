import { useEffect, useRef, useState } from 'preact/hooks';
import { sessions } from '../engine/session';
import { sdkRoot } from '../engine/sdk';
import { pick, t, tr } from '../i18n';
import { route } from '../router';
import { store } from '../store';
import { Runner, type RunnerApi } from '../components/Runner';
import { Icon } from '../components/icons';

const files = import.meta.glob<string>('../../content/examples/*.dart', { query: '?raw', import: 'default', eager: true });
const EXAMPLES: { id: string; kind: 'dart' | 'flutter'; title: { en: string; ar: string } }[] = [
  { id: 'counter', kind: 'flutter', title: { en: 'Counter', ar: 'عدّاد' } },
  { id: 'todo', kind: 'flutter', title: { en: 'To-do list', ar: 'قائمة مهام' } },
  { id: 'calculator', kind: 'flutter', title: { en: 'Calculator', ar: 'آلة حاسبة' } },
  { id: 'tictactoe', kind: 'flutter', title: { en: 'Tic-tac-toe', ar: 'لعبة إكس أو' } },
  { id: 'animation', kind: 'flutter', title: { en: 'Drawing and animation', ar: 'الرسم والحركة' } },
  { id: 'arabic', kind: 'flutter', title: { en: 'Arabic and right-to-left', ar: 'واجهة عربية من اليمين لليسار' } },
  { id: 'hello', kind: 'dart', title: { en: 'Hello, Dart', ar: 'أهلًا Dart' } },
  { id: 'fibonacci', kind: 'dart', title: { en: 'Fibonacci (try Step through)', ar: 'فيبوناتشي (جرّب التتبّع)' } },
  { id: 'inventory', kind: 'dart', title: { en: 'Sealed classes and patterns', ar: 'الأصناف المختومة والأنماط' } },
  { id: 'streams', kind: 'dart', title: { en: 'Async and streams', ar: 'العمل غير المتزامن' } },
];
const source = (id: string) => files[`../../content/examples/${id}.dart`] ?? '';
const WIDTHS: [string, number | undefined][] = [['small', 320], ['phone', 393], ['tablet', 768], ['full', undefined]];

// Links carry the program itself: deflate, then URL-safe base64.
async function pack(text: string) {
  const buf = await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();
  return btoa(Array.from(new Uint8Array(buf), (b) => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function unpack(code: string) {
  const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
}

export function Playground() {
  const q = route.value.query;
  const shared = q.get('c');
  const [example, setExample] = useState(EXAMPLES.find((e) => e.id === q.get('e'))?.id ?? 'counter');
  const [opened, setOpened] = useState<{ kind: 'dart' | 'flutter'; code: string } | null>(null);
  const [width, setWidth] = useState('phone');
  const [note, setNote] = useState('');
  const [tools, setTools] = useState(false);
  const api = useRef<RunnerApi | null>(null);
  const devtools = useRef<HTMLDivElement>(null);
  useEffect(() => { document.title = `${t('playground')} · Masar`; }, []);
  useEffect(() => {
    if (!shared) { setOpened(null); return; }
    unpack(shared).then((code) => setOpened({ code, kind: q.get('k') === 'dart' ? 'dart' : 'flutter' }), () => setNote(tr('This link is damaged, so the program could not be read.', 'هذا الرابط تالف ولم يمكن قراءة البرنامج.')));
  }, [shared]);

  const item = EXAMPLES.find((e) => e.id === example)!;
  const kind = opened?.kind ?? item.kind;
  const code = opened?.code ?? source(example);
  const key = opened ? 'play/shared' : `play/${example}`;

  async function share() {
    const url = `${location.origin}${location.pathname}#/playground?k=${kind}&c=${await pack(api.current!.text())}`;
    try { await navigator.clipboard.writeText(url); setNote(t('copied')); } catch { setNote(url); }
  }
  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([api.current!.text()], { type: 'text/plain' }));
    a.download = 'main.dart';
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function openDevTools() {
    setTools(true);
    const info = sessions.flutter.engine?.info;
    if (!info) { setNote(tr('Run a Flutter program first.', 'شغّل برنامج Flutter أولًا.')); setTools(false); return; }
    await new Promise(requestAnimationFrame);
    const frame = document.createElement('iframe');
    frame.title = 'Flutter DevTools';
    frame.src = `${sdkRoot}${info.path}devtools.html?compiler=js`;
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow || e.data?.action !== 'connect') return;
      window.removeEventListener('message', onMessage);
      void sessions.flutter.connectDevTools(e.data.port);
    };
    window.addEventListener('message', onMessage);
    devtools.current!.replaceChildren(frame);
    devtools.current!.parentElement!.scrollIntoView({ block: 'end' });
  }

  return <div class="play">
    <div class="play-bar">
      <h1>{t('playground')}</h1>
      <label class="select"><span>{t('examples')}</span>
        <select id="example" value={opened ? '' : example} onChange={(e) => { setExample(e.currentTarget.value); setOpened(null); setNote(''); if (shared) location.hash = '#/playground'; }}>
          {opened && <option value="">{tr('Shared program', 'برنامج مشارَك')}</option>}
          {(['flutter', 'dart'] as const).map((k) => <optgroup label={k === 'dart' ? 'Dart' : 'Flutter'}>{EXAMPLES.filter((x) => x.kind === k).map((x) => <option value={x.id}>{pick(x.title)}{store.p.code[`play/${x.id}`] ? ' •' : ''}</option>)}</optgroup>)}
        </select></label>
      {kind === 'flutter' && <label class="select"><span>{t('width')}</span>
        <select id="width" value={width} onChange={(e) => setWidth(e.currentTarget.value)}>{WIDTHS.map(([w]) => <option value={w}>{t(w as 'phone')}</option>)}</select></label>}
      <span class="grow" />
      {kind === 'flutter' && <button type="button" class="btn plain" onClick={openDevTools}><Icon name="bug" />{t('devtools')}</button>}
      <button type="button" class="btn plain" onClick={share}><Icon name="share" />{t('share')}</button>
      <button type="button" class="btn plain" onClick={download}><Icon name="download" />{t('download')}</button>
    </div>
    {note && <p class="play-note" role="status" dir="auto">{note}</p>}
    <Runner key={key + code.length + kind} kind={kind} code={code} storageKey={key} open tall apiRef={api} width={WIDTHS.find(([w]) => w === width)![1]} />
    {tools && <div class="devtools"><div class="play-bar"><strong>DevTools</strong><span class="grow" /><button type="button" class="tool" aria-label={t('close')} onClick={() => setTools(false)}><Icon name="x" /></button></div><div class="devtools-frame" ref={devtools} /></div>}
    <p class="play-keys">{tr('Ctrl+Enter runs or reloads. Ctrl+S formats. Ctrl+Space shows suggestions. Your code is kept in this browser.', 'Ctrl+Enter للتشغيل أو إعادة التحميل. Ctrl+S للتنسيق. Ctrl+Space للاقتراحات. يُحفظ كودك في هذا المتصفح.')}</p>
  </div>;
}
