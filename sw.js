/* 轻盈 28 · offline-first service worker */
const CACHE = 'qingying28-v7';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './content.json',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-64.png',
  './covers/arms.jpg',
  './covers/legs.jpg',
  './covers/yoga.jpg',
  './covers/walk.jpg',
  './covers/baduanjin.jpg',
  './covers/back.jpg',
  './covers/stretch.jpg',
  './covers/barre.jpg',
  './covers/fb0.jpg',
  './covers/fbA.jpg',
  './covers/fbB.jpg',
  './covers/upper.jpg',
  './covers/lower.jpg',
  './covers/cardio.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Content/config is network-first so remote edits show up on the next open,
  // while the cached copy keeps the app usable offline.
  if (url.pathname.endsWith('/content.json')) {
    const contentUrl = new URL('./content.json', self.location.href).href;
    event.respondWith(
      fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(contentUrl, copy));
        }
        return response;
      }).catch(() => caches.match(contentUrl))
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match('./index.html').then(cached => cached || fetch(request))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
