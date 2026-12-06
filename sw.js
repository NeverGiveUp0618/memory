// 网络优先策略（Network-First），保证发给别人永远看到最新版，离线时再降级读缓存
const CACHE_NAME = 'memory-web-v57';
const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css?v=57',
  './data/codes.js?v=57',
  './data/arena_data.js?v=57',
  './data/palace_all.js?v=57',
  './data/courses.js?v=57',
  './data/practice_cn_p46.js?v=57',
  './data/practice_cn_jh.js?v=57',
  './data/practice_en_p46.js?v=57',
  './data/practice_en_jh.js?v=57',
  './data/practice_en_syllabus.js?v=57',
  './data/practice_daofa_p46.js?v=57',
  './data/practice_pol_jh.js?v=57',
  './data/practice_his_jh.js?v=57',
  './data/practice_geo_bio_jh.js?v=57',
  './data/practice_pc_jh.js?v=57',
  './data/practice_k12_ext1.js?v=57',
  './data/practice_k12_ext2.js?v=57',
  './data/practice_gongkao.js?v=57',
  './data/practice_gongkao_ext.js?v=57',
  './data/practice_gongkao_idioms.js?v=57',
  './data/practice_gongkao_detail1.js?v=57',
  './data/practice_gongkao_detail2.js?v=57',
  './data/practice_ky_en.js?v=57',
  './data/practice_ky_pol1.js?v=57',
  './data/practice_ky_pol2.js?v=57',
  './data/practice_ky_pol_ext.js?v=57',
  './data/practice_fakao1.js?v=57',
  './data/practice_fakao2.js?v=57',
  './data/practice_fakao3.js?v=57',
  './data/practice_fakao4.js?v=57',
  './data/practice_fakao5.js?v=57',
  './data/practice_jiaozi1.js?v=57',
  './data/practice_jiaozi2.js?v=57',
  './data/practice_jiaozi3.js?v=57',
  './data/practice_med1.js?v=57',
  './data/practice_med2.js?v=57',
  './data/practice_med3.js?v=57',
  './data/practice_med4.js?v=57',
  './data/practice.js?v=57',
  './js/srs.js?v=57',
  './js/store.js?v=57',
  './js/arena.js?v=57',
  './js/app.js?v=57'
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
