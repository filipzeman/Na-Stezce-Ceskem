const BUILD = null /* OFFLINE_BUILD */;
const SHELL_PREFIX = "stezka-guide-shell-";
const LEGACY_PREFIX = "stezka-app-shell-";
const FALLBACK_PREFIX = "stezka-fallback-";
const shellName = SHELL_PREFIX + BUILD.version;
const fallbackName = FALLBACK_PREFIX + BUILD.version;
const manifestKey = "/offline-package-manifest";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(fallbackName);
    await cache.add(new Request(BUILD.fallback, { cache: "reload" }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key === "stezka-v3" || (key.startsWith(FALLBACK_PREFIX) && key !== fallbackName))
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function getShellNames() {
  return (await caches.keys()).filter((key) => key.startsWith(SHELL_PREFIX) || key.startsWith(LEGACY_PREFIX)).reverse();
}

async function completeShell(name) {
  if (!(await caches.has(name))) return null;
  const cache = await caches.open(name);
  const manifest = await cache.match(manifestKey);
  if (!manifest && !name.startsWith(LEGACY_PREFIX)) return null;
  const assets = manifest ? await manifest.json() : [BUILD.shell];
  // Before on-demand downloads, the previous worker installed its whole shell together.
  const entries = await Promise.all(assets.map((asset) => cache.match(asset)));
  return entries.every(Boolean) ? cache : null;
}

async function findShell(guide) {
  const names = await getShellNames();
  if (guide.shellVersion) return completeShell(SHELL_PREFIX + guide.shellVersion);
  // A legacy guide has no shell version. Prefer its previous cache to a staged replacement.
  for (const name of names.filter((key) => key.startsWith(LEGACY_PREFIX))) {
    const cache = await completeShell(name);
    if (cache) return cache;
  }
  return null;
}

async function prepareShell(signal) {
  if (await completeShell(shellName)) return;
  const cache = await caches.open(shellName);
  await cache.addAll(BUILD.assets.map((asset) => new Request(asset, { cache: "reload", signal })));
  signal.throwIfAborted();
  for (const asset of BUILD.assets) {
    const expected = asset.endsWith(".js") ? "javascript" : asset.endsWith(".css") ? "text/css"
      : asset === BUILD.shell ? "text/html" : null;
    const response = await cache.match(asset);
    if (!response || (expected && !response.headers.get("content-type")?.includes(expected))) {
      throw new Error("Invalid offline asset: " + asset);
    }
  }
  await cache.put(manifestKey, Response.json(BUILD.assets));
}

function readSavedGuide() {
  return new Promise((resolve) => {
    const open = indexedDB.open("na-stezce-offline", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("guide");
    open.onerror = () => resolve(null);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction("guide", "readonly");
      const request = tx.objectStore("guide").get("current");
      request.onsuccess = () => resolve(request.result ?? null);
      request.onerror = () => resolve(null);
      db.close();
    };
  });
}

self.addEventListener("message", (event) => {
  const port = event.ports[0];
  const type = event.data?.type;
  if (!port || !["CHECK_OFFLINE_SHELL", "GET_OFFLINE_SHELL_STATUS", "PING_OFFLINE_WORKER", "PREPARE_OFFLINE_SHELL", "CLEAN_GUIDE_SHELLS", "REMOVE_GUIDE_SHELLS"].includes(type)) return;
  const controller = new AbortController();
  port.onmessage = () => controller.abort();
  event.waitUntil((async () => {
    try {
      if (type === "PING_OFFLINE_WORKER") {
        port.postMessage(true);
        return;
      }
      if (type === "PREPARE_OFFLINE_SHELL") {
        await prepareShell(controller.signal);
        port.postMessage(BUILD.version);
        return;
      }
      if (type === "CLEAN_GUIDE_SHELLS") {
        // Keep one previous shell for tabs already rendering that build.
        const older = (await getShellNames()).filter((name) => name !== shellName);
        await Promise.all(older.slice(1).map((name) => caches.delete(name)));
        port.postMessage(true);
        return;
      }
      if (type === "REMOVE_GUIDE_SHELLS") {
        if (!(await readSavedGuide())) await Promise.all((await getShellNames()).map((name) => caches.delete(name)));
        port.postMessage(true);
        return;
      }
      const guide = await readSavedGuide();
      const ready = Boolean(guide && await findShell(guide));
      port.postMessage(type === "CHECK_OFFLINE_SHELL" ? ready
        : ready && (guide.shellVersion === BUILD.version ? "current" : "previous"));
    } catch {
      port.postMessage(false);
    } finally {
      port.close();
    }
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
      const guide = await readSavedGuide();
      if (guide) {
        const shell = await (await findShell(guide))?.match(BUILD.shell);
        if (shell) return shell;
      }
      const fallback = await caches.match(BUILD.fallback, { cacheName: fallbackName });
      return fallback ?? new Response("Tato stránka není dostupná bez připojení.");
    })());
  } else if (!url.search && (BUILD.assets.includes(url.pathname) || url.pathname.startsWith("/_astro/"))) {
    event.respondWith((async () => {
      for (const name of await getShellNames()) {
        if (!name.startsWith(LEGACY_PREFIX) && !(await caches.match(manifestKey, { cacheName: name }))) continue;
        const cached = await caches.match(request, { cacheName: name });
        if (cached) return cached;
      }
      return fetch(request);
    })());
  }
});
