// Reel Stock - service worker band: ye sirf khud ko hata deta hai aur SIRF apna 'reel-stock' cache saaf karta hai.
// (Doosre apps jaise Starish Report Portal ke cache ko haath nahi lagata.)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k.startsWith('reel-stock')).map(k => caches.delete(k)));
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
  })());
});
// koi fetch handler nahi: har request seedha network se