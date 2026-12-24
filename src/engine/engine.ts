// One running Dart or Flutter toolchain: compiler, language server and package cache in a Web Worker.
import { Rpc } from './rpc';
import { download, ensureServiceWorker, pageBase, sdkRoot, type Kind, type SdkInfo } from './sdk';
import { LanguageClient } from './lsp';

export type Phase = 'idle' | 'download' | 'start' | 'ready' | 'error';
export interface ConsoleLine { level: 'debug' | 'log' | 'info' | 'warn' | 'error'; message: string }

const pubspec = (kind: Kind, dart: string) => {
  const sdk = dart.split('.').slice(0, 2).join('.');
  return kind === 'dart'
    ? `name: pad\npublish_to: none\nenvironment:\n  sdk: ^${sdk}.0\n`
    : `name: pad\npublish_to: none\nenvironment:\n  sdk: ^${sdk}.0\ndependencies:\n  flutter:\n    sdk: flutter\n  material_ui: any\n  cupertino_ui: any\nflutter:\n  uses-material-design: true\n`;
};

export class Engine {
  private worker!: Worker;
  rpc!: Rpc;
  info!: SdkInfo;
  private consoles = new Map<number, (line: ConsoleLine) => void>();

  private constructor(readonly kind: Kind) {}

  static async start(kind: Kind, onPhase: (p: Phase, done?: number, total?: number) => void): Promise<Engine> {
    const engine = new Engine(kind);
    onPhase('download', 0, 1);
    await ensureServiceWorker();
    engine.info = await download(kind, (d, t) => onPhase('download', d, t));
    onPhase('start');
    engine.worker = new Worker(`${pageBase}engine-worker.js?sdk=${encodeURIComponent(sdkRoot + engine.info.path)}`, { type: 'module' });
    const port = await new Promise<MessagePort>((resolve, reject) => {
      engine.worker.onmessage = (e) => e.data.action === 'session' ? resolve(e.data.port) : reject(new Error(e.data.message));
      engine.worker.onerror = (e) => reject(new Error(e.message || 'The compiler worker did not start'));
    });
    engine.rpc = new Rpc(port);
    engine.rpc.on('workspace/sandbox/console', (p) => engine.consoles.get(p.sandboxId)?.(p));
    setInterval(() => engine.rpc.request('ping').catch(() => {}), 30_000);
    onPhase('ready');
    return engine;
  }

  async workspace(): Promise<Workspace> {
    const { workspaceId, workspaceFolder } = await this.rpc.request('createWorkspace');
    const ws = new Workspace(this, workspaceId, workspaceFolder);
    await ws.write('pubspec.yaml', pubspec(this.kind, this.info.dart));
    await ws.call('pub', { path: '.', command: 'get', args: ['--offline'] });
    return ws;
  }

  listen(sandboxId: number, fn: (line: ConsoleLine) => void) { this.consoles.set(sandboxId, fn); }
  unlisten(sandboxId: number) { this.consoles.delete(sandboxId); }
}

export class Workspace {
  private written = new Map<string, string>();
  constructor(readonly engine: Engine, readonly id: number, readonly folder: string) {}

  call<T = any>(method: string, params: Record<string, unknown> = {}, extras = {}): Promise<T> {
    return this.engine.rpc.request(`workspace/${method}`, { ...params, workspaceId: this.id }, extras);
  }
  async write(path: string, text: string) {
    if (this.written.get(path) === text) return;
    this.written.set(path, text);
    await this.call('writeFileFromText', { path, text });
  }
  async remove(path: string) {
    this.written.delete(path);
    await this.call('deleteFileSystemEntity', { path });
  }
  async languageClient(): Promise<LanguageClient> {
    const { languageServerId } = await this.call('startLanguageServer');
    const client = new LanguageClient(this, languageServerId);
    await client.initialize();
    return client;
  }
  async sandbox(container: HTMLElement): Promise<Sandbox> {
    const iframe = document.createElement('iframe');
    iframe.title = 'Program output';
    iframe.src = `${pageBase}sandbox.html?sdk=${encodeURIComponent(sdkRoot + this.engine.info.path)}`;
    const port = await new Promise<MessagePort>((resolve, reject) => {
      const timer = setTimeout(() => done(() => reject(new Error('The preview did not start in time'))), 120_000);
      const onMessage = (e: MessageEvent) => {
        if (e.source !== iframe.contentWindow) return;
        if (e.data?.action === 'connect') done(() => resolve(e.data.port));
        if (e.data?.action === 'error') done(() => reject(new Error(e.data.message)));
      };
      const done = (then: () => void) => { clearTimeout(timer); window.removeEventListener('message', onMessage); then(); };
      window.addEventListener('message', onMessage);
      container.replaceChildren(iframe);
    });
    const { sandboxId } = await this.call('connectSandbox', {}, { port });
    return new Sandbox(this, sandboxId, iframe);
  }
  close() { return this.call('close').catch(() => {}); }
}

export class Sandbox {
  running = false;
  constructor(readonly ws: Workspace, readonly id: number, readonly iframe: HTMLIFrameElement) {}
  onConsole(fn: (line: ConsoleLine) => void) { this.ws.engine.listen(this.id, fn); }
  async run(path: string, mode: 'console' | 'flutter') {
    await this.ws.call('sandbox/run', { sandboxId: this.id, path, mode });
    this.running = true;
  }
  hotReload() { return this.ws.call('sandbox/hotReload', { sandboxId: this.id }); }
  hotRestart() { return this.ws.call('sandbox/hotRestart', { sandboxId: this.id }); }
  connectService(port: MessagePort) { return this.ws.call('sandbox/connectServiceProtocol', { sandboxId: this.id }, { port }); }
  async close() {
    this.ws.engine.unlisten(this.id);
    this.iframe.remove();
    await this.ws.call('sandbox/close', { sandboxId: this.id }).catch(() => {});
  }
}
