// INDEX WORLD service worker — install and launch only.
//
// Android Chrome installs the site as a standalone app (no address bar) only when
// the manifest is complete *and* a service worker with a fetch handler is registered.
// This worker handles page navigations only:
//   * navigations: network first, last successful copy kept as an offline fallback
//   * everything else (images, fonts, scripts, data requests): untouched, straight to the network
// Leaving assets alone keeps a freshly collected indicator from ever being served stale.
const CACHE = "index-world-pages-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.mode !== "navigate" || request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request).then((hit) => hit ?? Response.error())),
  );
});
