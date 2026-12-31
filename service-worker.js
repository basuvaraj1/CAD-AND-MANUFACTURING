const CACHE_NAME = "cad-manufacturing-v15";
const APP_FILES = ["./", "./index.html", "./css/site.css", "./fonts/archivo.woff2", "./js/content.js", "./js/calculators.js", "./js/subjects.js", "./js/quiz.js", "./js/videos.js", "./js/app.js", "./js/three.min.js", "./workshop-logo.jpg", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES.map((f) => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});

// Network first, so visitors always get the latest site. The saved copy is used only when offline.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).catch(async () => {
      const saved = await caches.match(event.request, { ignoreSearch: true });
      if (saved) return saved;
      if (event.request.mode === "navigate") return caches.match("./index.html");
      return Response.error();
    })
  );
});
