const BUILD = null /* OFFLINE_BUILD */;

const CACHE_PREFIX = "stezka-app-shell-";
const CACHE_NAME = CACHE_PREFIX + BUILD.version;
const ASSETS = new Set(BUILD.assets);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(BUILD.assets.map((asset) => new Request(asset, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key === "stezka-v3" || (key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME))
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "CHECK_OFFLINE_SHELL" || !event.ports[0]) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await Promise.all(BUILD.assets.map((asset) => cache.match(asset)));
    event.ports[0].postMessage(cached.every(Boolean));
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (/^\/(admin|api|auth|test-upload)(\/|$)/.test(path)) return;
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (![502, 503, 504].includes(response.status)) return response;
      } catch { /* The network is unavailable. */ }
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(BUILD.shell)) ?? new Response(
        'Tato stránka není dostupná bez připojení. <a href="/itinerar">Otevřít itinerář</a>',
        { headers: { "Content-Type": "text/html; charset=utf-8" } },
      );
    })());
  } else if (ASSETS.has(url.pathname) && !url.search) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(request)) ?? fetch(request);
    })());
  }
});
