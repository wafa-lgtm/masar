// The code editor: CodeMirror wired to the Dart language server.
import { EditorState, StateEffect, StateField, type Extension } from '@codemirror/state';
import { Decoration, EditorView, drawSelection, highlightActiveLine, highlightSpecialChars, hoverTooltip, keymap, lineNumbers } from '@codemirror/view';
import { StreamLanguage, bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap, type CompletionContext, type CompletionResult } from '@codemirror/autocomplete';
import { lintGutter, lintKeymap, setDiagnostics, type Diagnostic as CmDiagnostic } from '@codemirror/lint';
import { highlightSelectionMatches, searchKeymap } from '@codemirror/search';
import { dart } from '@codemirror/legacy-modes/mode/clike';
import { classHighlighter } from '@lezer/highlight';
import { marked } from 'marked';
import type { Diagnostic, LanguageClient, Position, TextEdit } from './lsp';
import { FILE } from './session';

const dartLanguage = StreamLanguage.define(dart);

const setLine = StateEffect.define<number | null>();
const lineMark = StateField.define({
  create: () => Decoration.none,
  update(value, tr) {
    for (const e of tr.effects) if (e.is(setLine)) {
      value = e.value == null || e.value > tr.state.doc.lines ? Decoration.none
        : Decoration.set([Decoration.line({ class: 'cm-step' }).range(tr.state.doc.line(e.value).from)]);
    }
    return value.map(tr.changes);
  },
  provide: (f) => EditorView.decorations.from(f),
});

export interface EditorOptions {
  parent: HTMLElement; doc: string; label: string;
  onChange(text: string): void; onFocus(): void; onRun(): void; onFormat(): void;
  lsp(): LanguageClient | undefined;
}

export class CodeEditor {
  view: EditorView;
  constructor(private o: EditorOptions) { this.view = new EditorView({ parent: o.parent, state: this.state(o.doc) }); }

  private state(doc: string) { return EditorState.create({ doc, extensions: this.extensions() }); }
  private extensions(): Extension[] {
    const { o } = this;
    return [
      lineNumbers(), highlightSpecialChars(), history(), drawSelection(), indentOnInput(), indentUnit.of('  '), bracketMatching(), closeBrackets(),
      highlightActiveLine(), highlightSelectionMatches(), lintGutter(), lineMark,
      dartLanguage, syntaxHighlighting(classHighlighter),
      autocompletion({ override: [(c) => complete(c, o.lsp())], icons: false }),
      hoverTooltip((view, pos) => hover(view, pos, o.lsp())),
      keymap.of([
        { key: 'Mod-Enter', run: () => { o.onRun(); return true; } },
        { key: 'Mod-s', run: () => { o.onFormat(); return true; }, preventDefault: true },
        ...closeBracketsKeymap, ...completionKeymap, ...lintKeymap, ...searchKeymap, ...historyKeymap, ...defaultKeymap, indentWithTab,
      ]),
      EditorView.contentAttributes.of({ 'aria-label': o.label, spellcheck: 'false', autocapitalize: 'off', autocorrect: 'off', dir: 'ltr' }),
      EditorView.updateListener.of((u) => { if (u.docChanged) o.onChange(u.state.doc.toString()); }),
      EditorView.domEventHandlers({ focus: () => { o.onFocus(); } }),
    ];
  }

  get text() { return this.view.state.doc.toString(); }
  set text(t: string) { if (t !== this.text) this.view.dispatch({ changes: { from: 0, to: this.view.state.doc.length, insert: t } }); }
  focus() { this.view.focus(); }
  destroy() { this.view.destroy(); }

  goto(line: number, column = 1) {
    const l = this.view.state.doc.line(Math.min(Math.max(line, 1), this.view.state.doc.lines));
    this.view.dispatch({ selection: { anchor: Math.min(l.from + column - 1, l.to) }, scrollIntoView: true });
    this.view.focus();
  }
  highlight(line: number | null) {
    const effects: StateEffect<unknown>[] = [setLine.of(line)];
    if (line && line <= this.view.state.doc.lines) effects.push(EditorView.scrollIntoView(this.view.state.doc.line(line).from, { y: 'nearest', yMargin: 60 }));
    this.view.dispatch({ effects });
  }
  show(diagnostics: Diagnostic[]) {
    const { doc } = this.view.state;
    const list = diagnostics.map((d): CmDiagnostic => ({
      from: offset(this.view, d.range.start), to: Math.max(offset(this.view, d.range.end), offset(this.view, d.range.start)),
      severity: d.severity === 1 ? 'error' : d.severity === 2 ? 'warning' : 'info', message: d.message,
    })).filter((d) => d.from <= doc.length);
    this.view.dispatch(setDiagnostics(this.view.state, list));
  }
  apply(edits: TextEdit[]) {
    this.view.dispatch({ changes: edits.map((e) => ({ from: offset(this.view, e.range.start), to: offset(this.view, e.range.end), insert: e.newText })) });
  }
}

const offset = (view: EditorView, p: Position) => {
  const { doc } = view.state;
  if (p.line >= doc.lines) return doc.length;
  const l = doc.line(p.line + 1);
  return Math.min(l.from + p.character, l.to);
};
const position = (view: { state: EditorState }, pos: number): Position => {
  const l = view.state.doc.lineAt(pos);
  return { line: l.number - 1, character: pos - l.from };
};

async function complete(c: CompletionContext, lsp?: LanguageClient): Promise<CompletionResult | null> {
  const word = c.matchBefore(/\w*/);
  const before = c.state.sliceDoc(Math.max(0, (word?.from ?? c.pos) - 1), word?.from ?? c.pos);
  if (!lsp || (!c.explicit && !word?.text && before !== '.')) return null;
  const result = await lsp.completion(FILE, position(c, c.pos));
  const items: any[] = result?.items ?? result ?? [];
  if (!items.length || c.aborted) return null;
  const query = word?.text.toLowerCase() ?? '';
  return {
    from: word?.from ?? c.pos, validFor: /^\w*$/,
    options: items.filter((i) => (i.filterText ?? i.label).toLowerCase().includes(query)).slice(0, 80).map((i, n) => ({
      label: i.filterText ?? i.label, displayLabel: i.label, detail: i.detail?.split('\n')[0]?.slice(0, 40), boost: -n / 2,
      apply: i.textEdit?.newText ?? i.insertText ?? i.label,
    })),
  };
}

async function hover(view: EditorView, pos: number, lsp?: LanguageClient) {
  const h = await lsp?.hover(FILE, position(view, pos));
  const value: string | undefined = h?.contents?.value;
  if (!value) return null;
  const from = h.range ? offset(view, h.range.start) : pos;
  return {
    pos: from, end: h.range ? offset(view, h.range.end) : pos, above: true,
    create() {
      const dom = document.createElement('div');
      dom.className = 'hover-doc';
      dom.dir = 'ltr';
      dom.innerHTML = marked.parse(value.split('\n---\n').slice(0, 2).join('\n\n').slice(0, 1200), { async: false }) as string;
      return { dom };
    },
  };
}
