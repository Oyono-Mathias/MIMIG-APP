const VERSION = "mimig-pwa-v62";
const SHELL = [
  "./",
  "./index.html",
  "./presentation.html",
  "./activites.html",
  "./guides.html",
  "./photos.html",
  "./horaires.html",
  "./contacts.html",
  "./dons.html",
  "./styles.css?v=56",
  "./script.js?v=56",
  "./pwa.js?v=56",
  "./manifest.webmanifest",
  "./assets/logo-mimig-officiel.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./espace-client.html",
  "./client.css?v=62",
  "./client.js?v=62",
  "./styles.css?v=40"
];
const STATIC_CACHE = VERSION + "-static";
const IMAGE_CACHE = VERSION + "-images";
const PAGE_CACHE = VERSION + "-pages";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);
    await cache.addAll(SHELL.map(path => new Request(path, {cache:"reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("mimig-pwa-") && ![STATIC_CACHE,IMAGE_CACHE,PAGE_CACHE].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  // L'espace administrateur est servi depuis le réseau puis conservé localement.
  if (url.origin === self.location.origin && /\/espace-client\.html$/.test(url.pathname) && request.mode === "navigate") {
    event.respondWith((async () => {
      const key = new Request(url.origin + url.pathname);
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(PAGE_CACHE);
          await cache.put(key, fresh.clone());
        }
        return fresh;
      } catch {
        const cached = await caches.match(key);
        return cached || new Response("Ouvre d'abord l'espace client avec Internet sur ce téléphone.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
      }
    })());
    return;
  }
  if (/firestore\.googleapis\.com|identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com/.test(url.hostname)) return;

  // Les modules Firebase nécessaires aux pages publiques sont conservés localement.
  if (url.hostname === "www.gstatic.com" && url.pathname.includes("/firebasejs/")) {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match(request);
      const refresh = fetch(request).then(response => { if (response && response.ok) cache.put(request,response.clone()); return response; }).catch(() => null);
      return cached || await refresh || new Response("", {status:504});
    })());
    return;
  }

  if (url.origin === self.location.origin) {
    if (request.mode === "navigate") {
      event.respondWith((async () => {
        try {
          const fresh = await fetch(request);
          if (fresh && fresh.ok) {
            const cache = await caches.open(PAGE_CACHE);
            await cache.put(new Request(url.origin + url.pathname), fresh.clone());
          }
          return fresh;
        } catch {
          const pageKey = new Request(url.origin + url.pathname);
          const cached = await caches.match(pageKey) || await caches.match("./index.html");
          return cached || new Response("MIMIG est hors ligne. Ouvrez une page déjà visitée lorsque la connexion revient.", {status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
        }
      })());
      return;
    }

    event.respondWith((async () => {
      const cached = await caches.match(request);
      const network = fetch(request).then(async response => {
        if (response && response.ok) {
          const cache = await caches.open(STATIC_CACHE);
          await cache.put(request, response.clone());
        }
        return response;
      }).catch(() => null);
      return cached || await network || new Response("", {status:504});
    })());
    return;
  }

  // Images déjà consultées (notamment Cloudinary) : cache durable, puis réseau.
  if (request.destination === "image" || /res\.cloudinary\.com|images\.unsplash\.com/.test(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(IMAGE_CACHE);
      const cached = await cache.match(request);
      if (cached) {
        fetch(request).then(response => { if (response && (response.ok || response.type === "opaque")) cache.put(request,response); }).catch(()=>{});
        return cached;
      }
      try {
        const response = await fetch(request);
        if (response && (response.ok || response.type === "opaque")) await cache.put(request,response.clone());
        return response;
      } catch {
        return new Response("", {status:504});
      }
    })());
  }
});