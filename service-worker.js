/* ============================================================
   Sadhana — Service Worker
   Caches the app shell so it loads instantly and works offline.

   IMPORTANT: bump SADHANA_CACHE_VERSION every time you upload a new
   version of index.html (or any cached file). This forces every
   visitor's browser to fetch the fresh files instead of an old
   cached copy. Forgetting this is the #1 reason a PWA looks "stuck"
   on an old version after an update.
   ============================================================ */
const SADHANA_CACHE_VERSION = "v1";
const CACHE_NAME = "sadhana-shell-" + SADHANA_CACHE_VERSION;

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => { /* if a file 404s, don't block install — app still works online */ })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names.map((name) => (name !== CACHE_NAME ? caches.delete(name) : null))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      // serve cache instantly if we have it, refresh it in the background;
      // fall back to network (and to nothing) if this is the first visit
      return cached || network;
    })
  );
});
