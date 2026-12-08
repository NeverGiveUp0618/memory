// 网络优先策略（Network-First），保证发给别人永远看到最新版，离线时再降级读缓存
const CACHE_NAME = 'memory-web-v67';
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=67',
  './data/codes.js?v=67',
  './data/arena_data.js?v=67',
  './data/palace_all.js?v=67',
  './data/courses_subject_method.js?v=67',
  './data/courses.js?v=67',
  './data/practice_manifest.js?v=67',
  './data/practice.js?v=67',
  './js/guard.js?v=67',
  './js/srs.js?v=67',
  './js/store.js?v=67',
  './js/arena.js?v=67',
  './js/app.js?v=67'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone).catch(() => {}));
        }
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
