// Демо-копия: свой кэш «barber-demo-…», чужие кэши не трогает.
// Офлайн-кэш приложения. При каждом обновлении кода увеличивайте VERSION.
const VERSION = 'barber-demo-v2';
const CORE = ['./', 'index.html', 'seed.js', '../app.css', '../app.js', 'manifest.webmanifest',
  '../icons/icon-192.png', '../icons/icon-512.png', '../icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('barber-demo-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Сначала из кэша (работает без интернета), в фоне обновляем кэш из сети.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => hit || caches.match('index.html'));
    return hit || net;
  }));
});
