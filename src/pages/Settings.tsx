import { useState } from 'preact/hooks';
import { t, tr } from '../i18n';
import { localDay, store } from '../store';
import { PageHead } from './common';

export function Settings() {
  const [note, setNote] = useState('');
  const [sure, setSure] = useState(false);
  const save = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([store.export()], { type: 'application/json' }));
    a.download = `masar-progress-${localDay()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const load = async (file?: File) => {
    if (!file) return;
    try { store.import(await file.text()); setNote(tr('Progress restored.', 'استُعيد تقدمك.')); } catch { setNote(tr('This file is not a Masar progress file, so nothing changed.', 'هذا ليس ملف تقدم من مسار، ولم يتغير شيء.')); }
  };
  return <>
    <PageHead title={tr('Settings', 'الإعدادات')} lead={tr('Your progress lives in this browser only. Save a file to move it to another device.', 'تقدمك محفوظ في هذا المتصفح فقط. احفظ ملفًا لنقله إلى جهاز آخر.')} />
    <div class="wrap page narrow settings">
      <h2>{t('theme')}</h2>
      <div class="choices">{([['light', t('light')], ['dark', t('dark')], [undefined, t('auto')]] as const).map(([v, label]) =>
        <button type="button" aria-pressed={store.p.settings.theme === v} onClick={() => store.setting('theme', v)}>{label}</button>)}</div>
      <h2>{tr('Progress', 'التقدم')}</h2>
      <p class="hero-actions"><button type="button" class="btn" onClick={save}>{tr('Save to a file', 'حفظ في ملف')}</button>
        <label class="btn plain">{tr('Restore from a file', 'استعادة من ملف')}<input id="restore" type="file" accept="application/json" onChange={(e) => load(e.currentTarget.files?.[0])} /></label>
        {!sure ? <button type="button" class="btn plain" onClick={() => setSure(true)}>{tr('Erase progress', 'محو التقدم')}</button>
          : <button type="button" class="btn danger" onClick={() => { store.reset(); setSure(false); setNote(tr('Progress erased.', 'مُحي تقدمك.')); }}>{tr('Erase everything for good', 'محو كل شيء نهائيًا')}</button>}</p>
      {note && <p role="status">{note}</p>}
      <h2>{tr('Open source', 'المصادر المفتوحة')}</h2>
      <p>{tr('This site runs the official Dart and Flutter tools. It is not made or endorsed by Google.', 'يشغّل هذا الموقع أدوات Dart وFlutter الرسمية، وليس من صنع Google ولا معتمدًا منها.')} <a href="licenses.txt" target="_blank">{tr('Licences', 'التراخيص')}</a></p>
    </div>
  </>;
}
