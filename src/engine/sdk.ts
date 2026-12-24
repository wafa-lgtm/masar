// Finds, downloads and caches the compiler files.
export type Kind = 'dart' | 'flutter';
export interface SdkInfo { path: string; dart: string; flutter: string | null; core: [string, number][] }
export type Manifest = Record<Kind, SdkInfo>;

const base = new URL('./', document.baseURI).href;
export const sdkRoot = base + 'sdk/';
export const pageBase = base;

let manifest: Promise<Manifest> | undefined;
export function loadManifest(): Promise<Manifest> {
  manifest ??= fetch(sdkRoot + 'manifest.json').then((r) => {
    if (!r.ok || !r.headers.get('content-type')?.includes('json')) throw new EngineUnavailable('missing');
    return r.json();
  });
  manifest.catch(() => { manifest = undefined; });
  return manifest;
}

/** Why the compiler cannot start here: `missing` (files not deployed) or `browser` (no service worker). */
export class EngineUnavailable extends Error {
  constructor(readonly reason: 'missing' | 'browser') { super(`Compiler unavailable: ${reason}`); }
}

export async function ensureServiceWorker(): Promise<void> {
  if (!('serviceWorker' in navigator) || typeof DecompressionStream === 'undefined') throw new EngineUnavailable('browser');
  await navigator.serviceWorker.register(base + 'sw.js');
  await navigator.serviceWorker.ready;
  if (navigator.serviceWorker.controller) return;
  // First visit: the worker claims this page as it activates.
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new EngineUnavailable('browser')), 8000);
    navigator.serviceWorker.addEventListener('controllerchange', () => { clearTimeout(timer); resolve(); }, { once: true });
    if (navigator.serviceWorker.controller) { clearTimeout(timer); resolve(); }
  });
}

/** Downloads the core files into the cache, reporting bytes, so the first run can show real progress. */
export async function download(kind: Kind, onProgress: (done: number, total: number) => void): Promise<SdkInfo> {
  const info = (await loadManifest())[kind];
  const cache = await caches.open('masar-sdk');
  const total = info.core.reduce((n, [, size]) => n + size, 0);
  let done = 0;
  for (const req of await cache.keys()) {
    // Drop files of older compiler versions.
    const dir = req.url.slice(sdkRoot.length).split('/')[0];
    if (req.url.startsWith(sdkRoot) && dir.startsWith(kind + '-') && dir + '/' !== info.path) await cache.delete(req);
  }
  await Promise.all(info.core.map(async ([file, size]) => {
    const url = sdkRoot + info.path + file + '.z';
    if (await cache.match(url)) { done += size; onProgress(done, total); return; }
    const res = await fetch(url);
    if (!res.ok || !res.body) throw new Error(`Could not download ${file} (HTTP ${res.status})`);
    const count = new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, ctl) { done += chunk.length; onProgress(Math.min(done, total), total); ctl.enqueue(chunk); },
    });
    await cache.put(url, new Response(res.body.pipeThrough(count)));
  }));
  return info;
}

export async function isDownloaded(kind: Kind): Promise<boolean> {
  try {
    const info = (await loadManifest())[kind];
    const cache = await caches.open('masar-sdk');
    const hits = await Promise.all(info.core.map(([f]) => cache.match(sdkRoot + info.path + f + '.z')));
    return hits.every(Boolean);
  } catch { return false; }
}
