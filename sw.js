/* Service worker — makes the game work with no internet at all. */

const CACHE = "unicorn-story-time-v7";

const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./data/words.js",
  "./data/rewards.js",
  "./data/story.js",
  "./js/unicorn.js",
  "./js/extras.js",
  "./js/engine.js",
  "./js/ui.js",
  "./fonts/andika-latin-400-normal.woff2",
  "./fonts/andika-latin-400-italic.woff2",
  "./fonts/andika-latin-700-normal.woff2",
  "./fonts/caprasimo-latin-400-normal.woff2",
  "./fonts/caveat-latin-700-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "https://az-build.github.io/playground/back.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("unicorn-story-time-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network first, so a freshly published update shows up — but give up after
   a few seconds and use the saved copy, so a weak signal in the car or a hotel
   never leaves her staring at a blank screen. Only this app's own files are
   handled; anything from another site is left alone. */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cached = await caches.match(e.request, { ignoreSearch: e.request.mode === "navigate" });
    const net = fetch(e.request).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    });
    if (!cached) {
      return net.catch(() => caches.match("./index.html"));
    }
    const slow = new Promise(r => setTimeout(() => r(cached), 3000));
    return Promise.race([net.catch(() => cached), slow]);
  })());
});
