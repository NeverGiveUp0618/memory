// 网络优先策略（Network-First），保证发给别人永远看到最新版，离线时再降级读缓存
const CACHE_NAME = 'memory-web-v50';
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=50',
  './data/codes.js?v=50',
  './data/arena_data.js?v=50',
  './data/palace_all.js?v=50',
  './data/courses.js?v=50',
  './data/practice_cn_p46.js?v=50',
  './data/practice_cn_jh.js?v=50',
  './data/practice_en_p46.js?v=50',
  './data/practice_en_jh.js?v=50',
  './data/practice_daofa_p46.js?v=50',
  './data/practice_pol_jh.js?v=50',
  './data/practice_his_jh.js?v=50',
  './data/practice_geo_bio_jh.js?v=50',
  './data/practice_pc_jh.js?v=50',
  './data/practice_gongkao.js?v=50',
  './data/practice_gongkao_ext.js?v=50',
  './data/practice_gongkao_idioms.js?v=50',
  './data/practice_gongkao_detail1.js?v=50',
  './data/practice_gongkao_detail2.js?v=50',
  './data/practice_ky_en.js?v=50',
  './data/practice_ky_pol1.js?v=50',
  './data/practice_ky_pol2.js?v=50',
  './data/practice_fakao1.js?v=50',
  './data/practice_fakao2.js?v=50',
  './data/practice.js?v=50',
  './js/srs.js?v=50',
  './js/store.js?v=50',
  './js/arena.js?v=50',
  './js/app.js?v=50'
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
