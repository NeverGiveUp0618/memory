// 防微信清缓存进度守护：IndexedDB 自动双写镜像 + 异常清库自动补回 + 持久化存储申请
window.MemoryGuard = (function () {
  const DB_NAME = 'memory_web_guard_v1';
  const STORE_NAME = 'kv_mirror';
  const WATCH_KEYS = [
    'memweb_tools_v2',
    'memweb_progress_v1',
    'memweb_study_plan_v1',
    'memweb_focus_subjects_v1',
    'memweb_palace_notes_v1',
    'memweb_last_backup_at',
    'memweb_profile_v1',
    'memweb_bookmarks_v1',
    'memweb_last_studied_v1',
    'memweb_review_mode_v1',
    'memweb_short_plan_v1'
  ];

  let dbPromise = null;

  function openDB() {
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function mirror() {
    if (typeof localStorage === 'undefined') return Promise.resolve(false);
    const snap = {};
    let hasAny = false;
    WATCH_KEYS.forEach((k) => {
      const v = localStorage.getItem(k);
      if (v !== null && v !== undefined) {
        snap[k] = v;
        hasAny = true;
      }
    });
    if (!hasAny) return Promise.resolve(false);
    return openDB().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put({ updatedAt: Date.now(), snap }, 'latest');
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
    });
  }

  function tryRestoreIfEmpty() {
    if (typeof localStorage === 'undefined') return Promise.resolve(false);
    // 只要核心进度 key 还在，就刷新一次镜像，不覆盖当前数据
    const hasProgress = Boolean(localStorage.getItem('memweb_progress_v1'));
    if (hasProgress) {
      mirror();
      return Promise.resolve(false);
    }
    return openDB().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get('latest');
          req.onsuccess = () => {
            const rec = req.result;
            if (!rec || !rec.snap || !rec.snap.memweb_progress_v1) {
              resolve(false);
              return;
            }
            Object.keys(rec.snap).forEach((k) => {
              if (!localStorage.getItem(k)) {
                localStorage.setItem(k, rec.snap[k]);
              }
            });
            resolve(true);
          };
          req.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
    });
  }

  function requestPersist() {
    try {
      if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(() => {});
      }
    } catch (e) {}
  }

  function init(onRestored) {
    requestPersist();
    return tryRestoreIfEmpty().then((restored) => {
      if (restored && typeof onRestored === 'function') onRestored();
      return restored;
    });
  }

  return {
    init,
    mirror,
    WATCH_KEYS
  };
})();
