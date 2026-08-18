// Zad Academy PWA Service Worker (MPA Support)
const CACHE_NAME = 'zad-academy-v1';
const ASSETS_TO_PRECACHE = [
  './',
  './index.html',
  './login.html',
  './dashboard.html',
  './quiz.html',
  './certificate.html',
  './manifest.json',
  './css/main.css',
  './css/auth.css',
  './css/dashboard.css',
  './js/data.js',
  './js/turso.js',
  './js/template-engine.js',
  './js/dashboard.js',
  './js/auth.js',
  './js/quiz.js'
];

// Install Event - Precache Shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Zad SW] Precaching application shell for MPA');
      return cache.addAll(ASSETS_TO_PRECACHE).catch(err => {
        console.warn('[Zad SW] Precache partial error (ignored for non-existent routes yet):', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate Event - Clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log('[Zad SW] Removing outdated cache:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Stale-While-Revalidate with offline fallback
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests and external API streams
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Handle local assets and pages
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch(() => {
          // If offline and request is an HTML navigation, return cached dashboard or index
          if (event.request.mode === 'navigate') {
            return caches.match('./dashboard.html') || caches.match('./index.html');
          }
        });

        return cachedResponse || fetchPromise;
      })
    );
  }
});
