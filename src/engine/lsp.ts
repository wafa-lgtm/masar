// The small part of the Language Server Protocol the editor needs.
import type { Workspace } from './engine';

export interface Position { line: number; character: number }
export interface Range { start: Position; end: Position }
export interface Diagnostic {
  range: Range; severity: 1 | 2 | 3 | 4; code?: string; message: string;
  codeDescription?: { href: string }; relatedInformation?: { message: string }[];
}
export interface TextEdit { range: Range; newText: string }

export class LanguageClient {
  private nextId = 1;
  private pending = new Map<number, (v: any) => void>();
  private versions = new Map<string, number>();
  private listeners = new Map<string, (d: Diagnostic[]) => void>();
  private root: string;

  constructor(private ws: Workspace, private id: number) {
    this.root = 'file://' + ws.folder;
    LanguageClient.route(ws).set(id, (m) => this.receive(m));
  }

  // One notification handler per engine, shared by every language client on it.
  private static routes = new WeakMap<object, Map<number, (m: any) => void>>();
  private static route(ws: Workspace) {
    const rpc = ws.engine.rpc;
    let map = this.routes.get(rpc);
    if (!map) {
      map = new Map();
      this.routes.set(rpc, map);
      const routes = map;
      rpc.on('workspace/languageServer/message', (p) => routes.get(p.languageServerId)?.(p.message));
    }
    return map;
  }

  async initialize() {
    await this.request('initialize', {
      processId: null, rootUri: this.root, workspaceFolders: [{ uri: this.root, name: 'pad' }],
      capabilities: {
        textDocument: {
          publishDiagnostics: { codeDescriptionSupport: true, relatedInformation: true },
          completion: { completionItem: { documentationFormat: ['markdown'], snippetSupport: false, insertReplaceSupport: false } },
          hover: { contentFormat: ['markdown'] },
          codeAction: { codeActionLiteralSupport: { codeActionKind: { valueSet: ['quickfix', 'refactor', 'source'] } } },
        },
        workspace: { workspaceEdit: { documentChanges: true }, applyEdit: false, configuration: false },
      },
      initializationOptions: { onlyAnalyzeProjectsWithOpenFiles: true, suggestFromUnimportedLibraries: true },
    });
    this.notify('initialized', {});
  }

  uri(path: string) { return `${this.root}/${path}`; }

  sync(path: string, text: string) {
    const uri = this.uri(path);
    const version = (this.versions.get(uri) ?? 0) + 1;
    this.versions.set(uri, version);
    if (version === 1) this.notify('textDocument/didOpen', { textDocument: { uri, languageId: 'dart', version, text } });
    else this.notify('textDocument/didChange', { textDocument: { uri, version }, contentChanges: [{ text }] });
  }
  onDiagnostics(path: string, fn: (d: Diagnostic[]) => void) { this.listeners.set(this.uri(path), fn); }

  completion(path: string, position: Position) {
    return this.request('textDocument/completion', { textDocument: { uri: this.uri(path) }, position, context: { triggerKind: 1 } });
  }
  resolve(item: any) { return this.request('completionItem/resolve', item); }
  hover(path: string, position: Position) { return this.request('textDocument/hover', { textDocument: { uri: this.uri(path) }, position }); }
  format(path: string): Promise<TextEdit[] | null> {
    return this.request('textDocument/formatting', { textDocument: { uri: this.uri(path) }, options: { tabSize: 2, insertSpaces: true } });
  }
  codeActions(path: string, range: Range, diagnostics: Diagnostic[]) {
    return this.request('textDocument/codeAction', { textDocument: { uri: this.uri(path) }, range, context: { diagnostics } });
  }

  private request(method: string, params: any): Promise<any> {
    const id = this.nextId++;
    return new Promise((resolve) => {
      this.pending.set(id, resolve);
      this.send({ jsonrpc: '2.0', id, method, params });
    });
  }
  private notify(method: string, params: any) { this.send({ jsonrpc: '2.0', method, params }); }
  private send(message: any) {
    this.ws.engine.rpc.notify('workspace/languageServer/message', { workspaceId: this.ws.id, languageServerId: this.id, message });
  }
  private receive(m: any) {
    if (m.id != null && !m.method) { this.pending.get(m.id)?.(m.error ? null : m.result); this.pending.delete(m.id); return; }
    if (m.id != null) { this.send({ jsonrpc: '2.0', id: m.id, result: null }); return; } // server-to-client requests we do not use
    if (m.method === 'textDocument/publishDiagnostics') this.listeners.get(m.params.uri)?.(m.params.diagnostics);
  }
}
