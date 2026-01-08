const CACHE = "offline-cache-v7";
const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/manifest.json",
  "/icons/icon-192x192.png",
];
////////////////////////////////////////////////////////////////
// PROSTA WERSJA: OFFLINE FIRST
//////////////////////////////////////////////////////////////////

const ASSETS = [
  "/",
  "/index.html",
  "/app.js",
  "/style.css",
  "/manifest.json",
  "/icons/icon-192x192.png",
];

// INSTALL – zapisujemy pliki do cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// ACTIVATE – przejęcie kontroli
self.addEventListener("activate", (event) => {
  self.clients.claim();
});

// FETCH – offline-first (najpierw cache, potem sieć)
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached || fetch(event.request).catch(() => caches.match("/index.html"))
      );
    })
  );
});
