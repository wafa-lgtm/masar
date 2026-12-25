// Lends the running toolchain to one editor at a time. A page can show many
// runnable programs; the one the reader touched last owns the compiler.
import { signal } from '@preact/signals';
import { Engine, type ConsoleLine, type Sandbox, type Workspace } from './engine';
import { EngineUnavailable, isDownloaded, pageBase, type Kind } from './sdk';
import type { Diagnostic, LanguageClient } from './lsp';
import checkSource from '../../content/harness/check.dart?raw';
import uiSource from '../../content/harness/ui.dart?raw';

export const FILE = 'lib/main.dart';
const RUN = 'lib/run/';

export interface Status { phase: 'idle' | 'download' | 'start' | 'ready' | 'error'; done: number; total: number; error?: string }
export interface Owner { diagnostics(d: Diagnostic[]): void; lost(): void }
export interface RunResult { ok: boolean; compileError?: string; crashed?: boolean }

/**
 * The first look at a Flutter file takes the analyser about ten seconds, and one worker does one thing
 * at a time. Computers with room for it get a second worker, so that running and reloading stay instant.
 * Phones and small tablets analyse only when asked (formatting, suggestions).
 */
const ROOMY = ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) >= 8 && navigator.hardwareConcurrency >= 4 && !matchMedia('(pointer: coarse)').matches;

declare global {
  interface Window {
    masarInstrument?: (s: string) => string; masarGuard?: (s: string) => string;
    masarTraceRuntime?: string; masarGuardRuntime?: string;
  }
}

let tracer: Promise<void> | undefined;
function loadTracer() {
  tracer ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = pageBase + 'tracer/tracer.js';
    s.onload = () => resolve();
    s.onerror = () => { tracer = undefined; reject(new EngineUnavailable('missing')); };
    document.head.append(s);
  });
  return tracer;
}

class Session {
  status = signal<Status>({ phase: 'idle', done: 0, total: 1 });
  engine?: Engine;
  lsp?: LanguageClient;
  private ws?: Workspace;
  private starting?: Promise<void>;
  private owner?: Owner;
  private sandbox?: Sandbox;
  private lspStart?: Promise<LanguageClient>;
  /** False when analysing would hold up the compiler. */
  get eager() { return this.kind === 'dart' || ROOMY || !!this.lsp; }
  private runs = 0;

  constructor(readonly kind: Kind) {}

  start(): Promise<void> {
    this.starting ??= (async () => {
      try {
        const [engine] = await Promise.all([
          Engine.start(this.kind, (phase, done = 0, total = 1) => { if (phase !== 'ready') this.status.value = { phase, done, total }; }),
          loadTracer(),
        ]);
        this.engine = engine;
        this.ws = await engine.workspace();
        await Promise.all([
          this.ws.write(RUN + 'guard.dart', window.masarGuardRuntime!),
          this.ws.write(RUN + 'trace_runtime.dart', window.masarTraceRuntime!),
          this.ws.write(RUN + 'check.dart', checkSource),
          this.kind === 'flutter' && this.ws.write(RUN + 'ui.dart', uiSource),
        ]);
        this.status.value = { phase: 'ready', done: 1, total: 1 };
      } catch (e) {
        this.starting = undefined;
        this.status.value = { phase: 'error', done: 0, total: 1, error: e instanceof EngineUnavailable ? e.reason : String((e as Error).message) };
        throw e;
      }
    })();
    return this.starting;
  }

  /** Gives the toolchain to [owner]; whoever had it before loses its running program. */
  async claim(owner: Owner) {
    await this.start();
    if (this.owner === owner) return;
    this.owner?.lost();
    this.owner = owner;
    await this.stop();
  }
  release(owner: Owner) { if (this.owner === owner) { this.owner = undefined; void this.stop(); } }

  async analyze(owner: Owner, text: string) {
    await this.claim(owner);
    this.lspStart ??= this.analyser().catch((e) => { this.lspStart = undefined; throw e; });
    this.lsp = await this.lspStart;
    if (this.owner !== owner) return;
    this.lsp.onDiagnostics(FILE, (d) => this.owner?.diagnostics(d));
    this.lsp.sync(FILE, text);
  }

  private async analyser() {
    if (this.kind === 'dart' || !ROOMY) return this.ws!.languageClient();
    const second = await Engine.start(this.kind, () => {});
    return (await second.workspace()).languageClient();
  }

  async stop() {
    this.runs++;
    const s = this.sandbox;
    this.sandbox = undefined;
    await s?.close();
  }

  private async launch(owner: Owner, container: HTMLElement, entry: string, files: Record<string, string>, onLine: (l: ConsoleLine) => void): Promise<RunResult> {
    await this.claim(owner);
    await this.stop();
    const run = this.runs;
    for (const [name, text] of Object.entries(files)) await this.ws!.write(RUN + name, text);
    const sandbox = await this.ws!.sandbox(container);
    if (run !== this.runs) { await sandbox.close(); return { ok: false }; }
    this.sandbox = sandbox;
    sandbox.onConsole((l) => { if (this.sandbox === sandbox && !NOISE.test(l.message)) onLine(l); });
    try {
      await sandbox.run(RUN + entry, this.kind === 'flutter' ? 'flutter' : 'console');
      return { ok: true };
    } catch (e: any) {
      if (e.code === 7101) return { ok: false, compileError: e.message };
      if (/Encountered while compiling/.test(e.message)) return { ok: false, crashed: true };
      if (this.sandbox !== sandbox || e.code === 7001) return { ok: false };
      return { ok: true }; // main() threw; the console already has the message.
    }
  }

  run(owner: Owner, container: HTMLElement, code: string, onLine: (l: ConsoleLine) => void) {
    return this.launch(owner, container, 'main.dart', { 'main.dart': window.masarGuard?.(code) ?? code }, onLine);
  }
  async hotReload(code: string): Promise<RunResult> {
    if (!this.sandbox) return { ok: false };
    await this.ws!.write(RUN + 'main.dart', window.masarGuard?.(code) ?? code);
    try { await this.sandbox.hotReload(); return { ok: true }; }
    catch (e: any) {
      if (e.code === 7101) return { ok: false, compileError: e.message };
      await this.sandbox?.hotRestart().catch(() => {}); // Some edits cannot be reloaded in place.
      return { ok: true };
    }
  }
  async hotRestart() { await this.sandbox?.hotRestart(); }
  async connectDevTools(port: MessagePort) { await this.sandbox?.connectService(port); }

  async check(owner: Owner, container: HTMLElement, code: string, check: string, onLine: (l: ConsoleLine) => void): Promise<RunResult> {
    await this.start();
    const main = { 'main.dart': window.masarGuard?.(code) ?? code };
    const r = await this.launch(owner, container, 'test.dart', { ...main, 'test.dart': check }, onLine);
    if (!r.crashed) return r;
    // The compiler gives up without a message when a check uses a class that does not exist.
    // Compile the learner's file alone for its own errors, then look for the missing name.
    const alone = await this.launch(owner, container, 'main.dart', main, () => {});
    await this.stop();
    if (alone.compileError) return alone;
    const missing = [...check.matchAll(/\buser\.(\w+)/g)].map((m) => m[1]).find((name) => !new RegExp(`\\b${name}\\b`).test(code)) ?? '';
    return { ok: false, compileError: `lib/run/test.dart:1:1: Error: Undefined name '${missing}'.` };
  }
  trace(owner: Owner, container: HTMLElement, code: string, onLine: (l: ConsoleLine) => void) {
    return this.launch(owner, container, 'main.dart', { 'main.dart': window.masarInstrument!(code) }, onLine);
  }
}

const NOISE = /^(Starting application from main method in:|Injecting <script> tag|DDC is about to load|\[\.WebGL|Flutter Web Bootstrap)/;

export const sessions: Record<Kind, Session> = { dart: new Session('dart'), flutter: new Session('flutter') };
export { isDownloaded };
export type { Kind };
