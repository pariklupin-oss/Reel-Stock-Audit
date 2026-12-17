// Reel Stock (Audit on SQL) - network first; purana 'reel-stock-camera-fix' cache saaf.
const CACHE_NAME = 'reel-stock-sql-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const c = r.clone(); caches.open(CACHE_NAME).then(x => x.put(e.request, c)); return r;
  }).catch(() => caches.match(e.request)));
});
