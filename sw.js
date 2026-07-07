/* Service worker — caches the whole app for offline/installed (PWA) use.
   Only active when the app is served over http(s); when opened as a
   local file (file://) the app is inherently offline anyway.
   Bump CACHE_VERSION whenever any file changes. */
const CACHE_VERSION = 'ta-v6';
const ASSETS = [
  './', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png',
  './js/bus.js', './js/storage.js', './js/charts.js', './js/gamification.js', './js/adaptive.js',
  './js/ai.js', './js/chartgen.js', './js/trainer.js', './js/journal.js',
  './js/simulator.js', './js/sfx.js', './js/ui.js', './js/engine.js',
  './data/levels01-04.js', './data/levels05-08.js', './data/levels09-12.js',
  './data/levels13-16.js', './data/levels17-20.js', './data/scenarios.js',
  './data/achievements.js', './data/broker-guide.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Never intercept AI calls (Claude/Gemini cloud or local Ollama) — those must hit the network.
  if (e.request.url.includes('api.anthropic.com') || e.request.url.includes('generativelanguage.googleapis.com') || e.request.url.includes(':11434')) return;
  if (e.request.method !== 'GET') return;
  // Stale-while-revalidate: instant load from cache, silent refresh in the
  // background — so file updates apply on the NEXT visit without version bumps.
  e.respondWith(
    caches.open(CACHE_VERSION).then(cache =>
      cache.match(e.request).then(hit => {
        const refresh = fetch(e.request).then(res => {
          if (res && res.ok && new URL(e.request.url).origin === location.origin) cache.put(e.request, res.clone());
          return res;
        }).catch(() => hit || caches.match('./index.html'));
        return hit || refresh;
      })
    )
  );
});
