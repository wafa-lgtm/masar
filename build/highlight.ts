// Build-time syntax colouring, so reading a lesson never waits for the editor.
import { StreamLanguage } from '@codemirror/language';
import { classHighlighter, highlightCode } from '@lezer/highlight';
import { dart } from '@codemirror/legacy-modes/mode/clike';
import { shell } from '@codemirror/legacy-modes/mode/shell';
import { yaml } from '@codemirror/legacy-modes/mode/yaml';

const languages: Record<string, StreamLanguage<any>> = {
  dart: StreamLanguage.define(dart), bash: StreamLanguage.define(shell), console: StreamLanguage.define(shell), yaml: StreamLanguage.define(yaml),
};
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function highlight(code: string, lang: string): string {
  const language = languages[lang];
  if (!language) return escape(code);
  let out = '';
  highlightCode(code, language.parser.parse(code), classHighlighter,
    (text, classes) => { out += classes ? `<span class="${classes}">${escape(text)}</span>` : escape(text); },
    () => { out += '\n'; });
  return out;
}
