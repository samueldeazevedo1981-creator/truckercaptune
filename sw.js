const CACHE_NAME = 'trucker-cap-tune-offline-v8-corrigida-2';
const ASSETS = ['./','index.html','manifest.json','logo.png','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(resp => { const copy = resp.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, copy)); return resp; }).catch(() => caches.match('index.html')))); });
