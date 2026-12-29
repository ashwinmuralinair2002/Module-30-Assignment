// Service Worker: handles install, activate, and fetch lifecycle events.

/// <reference lib="webworker" />
export {};
declare const self: ServiceWorkerGlobalScope;

const CACHE_NAME = "sw-demo-cache-v1";
const STATIC_ASSETS = ["/", "/index.html"];

// 1. Install: open the cache and store initial static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  // Activate the new service worker immediately without waiting
  self.skipWaiting();
});

// 2. Activate: remove old caches and take control of open pages
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// 3. Fetch: serve from cache first, fall back to network and cache new same-origin assets
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          // Cache valid same-origin responses (such as compiled JS bundles)
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            new URL(event.request.url).origin === self.location.origin
          ) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // If offline and navigating to a page, return the cached index.html
          if (event.request.mode === "navigate") {
            return caches.match("/index.html") as Promise<Response>;
          }
          return new Response("Offline", { status: 503 });
        });
    })
  );
});
