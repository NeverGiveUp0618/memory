// 网络优先策略（Network-First），保证发给别人永远看到最新版，离线时再降级读缓存
const CACHE_NAME = 'memory-web-v43';
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=43',
  './data/codes.js?v=43',
  './data/arena_data.js?v=43',
  './data/palace_all.js?v=43',
  './data/courses.js?v=43',
  './data/practice_cn_p46.js?v=43',
  './data/practice_cn_jh.js?v=43',
  './data/practice_en_p46.js?v=43',
  './data/practice_en_jh.js?v=43',
  './data/practice_daofa_p46.js?v=43',
  './data/practice_pol_jh.js?v=43',
  './data/practice_his_jh.js?v=43',
  './data/practice_geo_bio_jh.js?v=43',
  './data/practice_pc_jh.js?v=43',
  './data/practice.js?v=43',
  './js/srs.js?v=43',
  './js/store.js?v=43',
  './js/arena.js?v=43',
  './js/app.js?v=43'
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
