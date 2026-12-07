// INDEX WORLD service worker — install and launch only, no content cache.
//
// Android Chrome installs a site as a standalone app (no address bar) only when
// the manifest is complete and a service worker with a fetch handler is
// registered. Nothing is pre-cached: every request goes to the network, so a
// freshly collected indicator or a fixed page is never served from a stale shell.
const CACHE = "index-world-shell-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (request.mode === "navigate" && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(request).then((hit) => hit ?? Response.error())),
  );
});
