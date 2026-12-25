// Serves the compiler files under /sdk/ from their gzipped `.z` twins, caches
// them for good, and keeps the site itself readable offline.
const SDK_CACHE = 'masar-sdk';
const APP_CACHE = 'masar-app';
const TYPES = {
  js: 'text/javascript', mjs: 'text/javascript', wasm: 'application/wasm', json: 'application/json',
  html: 'text/html; charset=utf-8', css: 'text/css', otf: 'font/otf', ttf: 'font/ttf', woff2: 'font/woff2',
  svg: 'image/svg+xml', png: 'image/png',
};

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  const scope = new URL(self.registration.scope);
  if (e.request.method !== 'GET' || url.origin !== scope.origin) return;
  const path = url.pathname.slice(scope.pathname.length);
  if (/^sdk\/[^/]+\/.+/.test(path) && !path.endsWith('.z')) {
    e.respondWith(sdkFile(url.origin + url.pathname));
  } else if (!path.startsWith('sdk/') || path === 'sdk/manifest.json') {
    e.respondWith(appFile(e.request));
  }
});

async function sdkFile(url) {
  const cache = await caches.open(SDK_CACHE);
  const key = url + '.z';
  let res = await cache.match(key);
  if (!res) {
    res = await fetch(key);
    if (!res.ok) return res;
    await cache.put(key, res.clone());
  }
  const ext = url.slice(url.lastIndexOf('.') + 1);
  return new Response(res.body.pipeThrough(new DecompressionStream('gzip')), {
    headers: { 'Content-Type': TYPES[ext] ?? 'application/octet-stream' },
  });
}

// Network first, so a new release shows up at once; the cached copy is for offline use.
async function appFile(request) {
  const cache = await caches.open(APP_CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(request, { ignoreSearch: true });
    // A fresh Response has no URL of its own, so a worker or frame keeps the query it was asked for with.
    if (hit) return new Response(hit.body, { status: hit.status, headers: hit.headers });
    throw err;
  }
}
