// Keeps the whole course readable without a network, and forgets files of older releases.
export async function keepOffline() {
  await navigator.serviceWorker.register('sw.js');
  await navigator.serviceWorker.ready;
  if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const base = new URL('./', document.baseURI).href;
  const files: string[] = await (await fetch(base + 'offline.json', { cache: 'no-cache' })).json();
  const cache = await caches.open('masar-app');
  const seen = performance.getEntriesByType('resource').map((r) => r.name).filter((u) => u.startsWith(base) && u.endsWith('.woff2'));
  const want = [base, base + 'icon.svg', base + 'manifest.webmanifest', base + 'tracer/tracer.js', base + 'sdk/manifest.json', base + 'sandbox.html', base + 'engine-worker.js', ...seen, ...files.map((f) => base + f)];
  for (const url of want) {
    if (!url.startsWith(base + 'assets/') || !await cache.match(url)) await cache.add(url).catch(() => {});
  }
  const names = new Set(files.map((f) => base + f));
  for (const { url } of await cache.keys()) if (/\/assets\/.+\.(js|css)$/.test(url) && !names.has(url)) await cache.delete(url);
}
