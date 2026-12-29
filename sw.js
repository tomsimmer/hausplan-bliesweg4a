const CACHE = 'hausplan-v27-kalender';
const ASSETS = ['./','./index.html','./winterdienst.js?v=2026-2027-2','./abfuhr2027.js?v=2027-1','./zke-abfuhrtermine-2027.pdf','./manifest.json','./design.css?v=27', './photos.css?v=26','./design.js?v=26','./wohnung.js?v=27','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache:'reload'})))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('hausplan-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  const isPage = e.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  function remember(res) {
    if (res.ok) {
      const clone = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
    }
    return res;
  }
  if (isPage) {
    e.respondWith(fetch(e.request).then(remember).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(remember)));
});
