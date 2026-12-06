const CACHE_NAME = "principia-pwa-v5";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./favicon.ico",
  "./gambar/logo.png",
  "./gambar/logo-asli.png",
  "./css/style.css",
  "./css/tantangan.css",
  "./css/sandbox.css",
  "./js/offline-api.js",
  "./js/param-input.js",
  "./js/badges.js",
  "./js/app.js",
  "./js/latihan.js",
  "./js/mindmap.js",
  "./js/tantangan.js",
  "./js/sandbox.js",
  "./data/bab.json",
  "./data/soal.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Jangan cache endpoint /api/* agar offline-api.js bisa menangani fallback localStorage
  if (url.pathname.startsWith("/api/")) return;

  // Untuk aset lokal: Network-first saat online agar selalu dapat pembaruan, jatuh ke Cache saat offline
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
    );
  }
});
