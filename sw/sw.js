/* ==========================================================================
   ORBIT — Service Worker
   Caches every page, stylesheet, and script on first visit so the site
   keeps working with no connection. Fonts and Three.js load from Google
   Fonts / esm.sh CDNs and are cached opportunistically as they're used
   (see the runtime fetch handler below) — see docs/05-offline-guide.txt
   for how to customize this.
   ========================================================================== */

const CACHE_NAME = 'orbit-v1';

const urlsToCache = [
  '/',
  '404.html',
  'about.html',
  'coming-soon.html',
  'contact.html',
  'dashboard.html',
  'data-center.html',
  'edtech.html',
  'index.html',
  'live-tracker.html',
  'missions.html',
  'news.html',
  'observatory.html',
  'startup.html',
  'subscribe.html',

  'css/base/animations.css',
  'css/base/reset.css',
  'css/base/typography.css',
  'css/base/utilities.css',
  'css/base/variables.css',
  'css/components/buttons.css',
  'css/components/content-pages.css',
  'css/components/dashboard.css',
  'css/components/data-center.css',
  'css/components/footer.css',
  'css/components/hero.css',
  'css/components/i18n.css',
  'css/components/live-badge.css',
  'css/components/live-tracker.css',
  'css/components/navbar.css',
  'css/components/news-card.css',
  'css/components/page-elements.css',
  'css/components/sky-map.css',
  'css/components/special-pages.css',
  'css/components/tabs.css',
  'css/layouts/grid.css',
  'css/layouts/responsive.css',
  'css/layouts/sections.css',

  'js/main.js',
  'js/dashboard/dashboard.js',
  'js/dashboard/kp-chart.js',
  'js/dashboard/mini-earth-widget.js',
  'js/dashboard/particle-stream.js',
  'js/data-center/charts.js',
  'js/data-center/sat-table.js',
  'js/i18n/engine.js',
  'js/i18n/en.json',
  'js/i18n/ar.json',
  'js/i18n/zh.json',
  'js/i18n/fr.json',
  'js/i18n/de.json',
  'js/interactions/accordion.js',
  'js/interactions/countdown.js',
  'js/interactions/forms.js',
  'js/interactions/funding-chart.js',
  'js/interactions/live-clock.js',
  'js/interactions/navbar.js',
  'js/interactions/scroll-reveal.js',
  'js/interactions/sky-map.js',
  'js/interactions/tabs.js',
  'js/interactions/typewriter.js',
  'js/three/core/scene.js',
  'js/three/live-tracker-scene.js',
  'js/three/main-three.js',
  'js/three/objects/earth.js',
  'js/three/objects/satellites.js',
  'js/three/objects/starfield.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((response) => {
          // Opportunistically cache same-origin responses (e.g. new news
          // articles, fonts, or the Three.js CDN bundle) as they're used.
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Offline and not cached: fall back to the home page for
          // navigations so the user always lands somewhere useful.
          if (event.request.mode === 'navigate') return caches.match('index.html');
        });
    })
  );
});
