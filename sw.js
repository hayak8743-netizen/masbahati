/* عامل الخدمة لمسبحتي الذكية: يخزّن واجهة التطبيق للعمل دون إنترنت.
   لا يخزّن أي طلب خارجي (مثل خدمة المواقيت)؛ تلك تُدار داخل التطبيق مع تاريخها. */
'use strict';
const CACHE = 'masbahati-1.0.0-98a6af1cea';
const ASSETS = ["./", "index.html", "app.js", "app.css", "manifest.webmanifest", "privacy.html", "privacy.css", "fonts/amiri-400.woff2", "fonts/amiri-700.woff2", "fonts/kufi.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/favicon.ico", "icons/icon-192.png", "icons/icon-48.png", "icons/icon-512.png", "icons/icon-96.png", "icons/icon-maskable-192.png", "icons/icon-maskable-512.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('masbahati-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(ws => {
    for (const w of ws) if ('focus' in w) return w.focus();
    return self.clients.openWindow('./');
  }));
});
