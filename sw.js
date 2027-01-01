const CACHE = "myitalian-v1.4-shared-data-1";
const APP = [
  "./",
  "./index.html",
  "./style.css",
  "./app.mjs",
  "./engine.mjs",
  "./offline-expansion.mjs",
  "./offline-tenses.mjs",
  "./offline-coverage.mjs",
  "./manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(APP))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("myitalian-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin)
    return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
        return res;
      })
      .catch(
        async () =>
          (await caches.match(req)) ||
          (req.mode === "navigate"
            ? await caches.match("./index.html")
            : Response.error()),
      ),
  );
});
