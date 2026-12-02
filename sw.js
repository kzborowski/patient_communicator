// Strategia "najpierw sieć, potem pamięć" (network-first):
// - z internetem zawsze pobieramy najnowsze pliki i zapisujemy kopię,
// - bez internetu (lub gdy sieć nie odpowiada w 4 s) używamy zapisanej kopii.
// Dzięki temu nowe wersje docierają automatycznie i nie trzeba tu niczego zmieniać przy wydaniach.

const CACHE = 'komunikator';
const PRECACHE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(v => { clearTimeout(t); resolve(v); }, e => { clearTimeout(t); reject(e); });
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // version.json zawsze z sieci – służy do wykrywania nowych wersji
  if (url.pathname.endsWith('/version.json')) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await withTimeout(fetch(req.url, { cache: 'no-cache' }), NETWORK_TIMEOUT_MS);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (_) {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === 'navigate') return cache.match('./index.html');
      return Response.error();
    }
  })());
});
