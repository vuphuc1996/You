// Service worker v16 — bản rút gọn sạch (app.css + engine.js + tuvi.js + app.js)
const PHIEN_BAN = 'menh-ly-v19';
const LOI = [
  './', 'index.html', 'app.css', 'engine.js', 'tuvi.js', 'app.js',
  'manifest.webmanifest', 'favicon.ico', 'favicon.svg',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(PHIEN_BAN).then(c => c.addAll(LOI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== PHIEN_BAN).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) {
      const cp = res.clone();
      caches.open(PHIEN_BAN).then(c => c.put(e.request, cp));
    }
    return res;
  }).catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});
