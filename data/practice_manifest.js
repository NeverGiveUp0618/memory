// 全站 20 个纯考纲学科轻量目录索引 + 按需懒加载引擎（首屏免加载 4.4MB 题库）
window.MEMORY_PRACTICE_VERSION = '70';

window.MEMORY_PRACTICE_MANIFEST = [
  // K12 中小学 9 科（人教/统编版四年级至高三）
  {
    track: 'k12', subject: '语文', count: 127,
    sub: '127 条 · 小初高必背古诗文', glow: 'glow-pink', art: 'book',
    files: ['data/practice_cn_p46.js', 'data/practice_cn_jh.js']
  },
  {
    track: 'k12', subject: '数学', count: 100,
    sub: '100 条 · 小初高公式与定理', glow: 'glow-indigo', art: 'bolt',
    files: ['data/practice_math_k12.js']
  },
  {
    track: 'k12', subject: '英语', count: 3956,
    sub: '3956 词 · 小初高人教核心词', glow: 'glow-blue', art: 'calendar',
    files: ['data/practice_en_p46.js', 'data/practice_en_jh.js', 'data/practice_en_syllabus.js', 'data/practice_en_scenes.js']
  },
  {
    track: 'k12', subject: '道德与法治', count: 148,
    sub: '148 条 · 小初道法 + 高中政治', glow: 'glow-green', art: 'bulb',
    files: ['data/practice_daofa_p46.js', 'data/practice_pol_jh.js', 'data/practice_k12_ext1.js']
  },
  {
    track: 'k12', subject: '历史', count: 98,
    sub: '98 条 · 初高中年代事件主线', glow: 'glow-amber', art: 'clock',
    files: ['data/practice_his_jh.js', 'data/practice_k12_ext1.js']
  },
  {
    track: 'k12', subject: '地理', count: 74,
    sub: '74 条 · 初高中自然与人文', glow: 'glow-teal', art: 'palace',
    files: ['data/practice_geo_bio_jh.js', 'data/practice_k12_ext1.js', 'data/practice_k12_ext2.js']
  },
  {
    track: 'k12', subject: '生物', count: 73,
    sub: '73 条 · 初高中细胞遗传生态', glow: 'glow-green', art: 'spark',
    files: ['data/practice_geo_bio_jh.js', 'data/practice_k12_ext2.js']
  },
  {
    track: 'k12', subject: '物理', count: 61,
    sub: '61 条 · 初高中公式与定律', glow: 'glow-indigo', art: 'bolt',
    files: ['data/practice_pc_jh.js', 'data/practice_k12_ext2.js']
  },
  {
    track: 'k12', subject: '化学', count: 62,
    sub: '62 条 · 初高中方程式与原理', glow: 'glow-purple', art: 'grad',
    files: ['data/practice_pc_jh.js', 'data/practice_k12_ext2.js']
  },
  {
    track: 'k12', subject: '历史年代', count: 116, featuredFull: true,
    sub: '116 条 · 中外古今全景时间轴 + 00-99编码联想', glow: 'glow-amber', art: 'clock',
    files: ['data/practice_history_dates.js']
  },
  // 成人考证与职业资格 11 大考纲
  {
    track: 'adult', subject: '考公', count: 556,
    sub: '556 条 · 政治理论/法律/公文/常识/申论', glow: 'glow-indigo', art: 'bolt',
    files: [
      'data/practice_gongkao.js',
      'data/practice_gongkao_ext.js',
      'data/practice_gongkao_idioms.js',
      'data/practice_gongkao_detail1.js',
      'data/practice_gongkao_detail2.js'
    ]
  },
  {
    track: 'adult', subject: '考研英语', count: 6702,
    sub: '6702 词 · 完整考研大纲词库', glow: 'glow-blue', art: 'calendar',
    files: ['data/practice_ky_en.js']
  },
  {
    track: 'adult', subject: '考研政治', count: 220,
    sub: '220 条 · 马原/毛中特/习思想/史纲', glow: 'glow-purple', art: 'grad',
    files: ['data/practice_ky_pol1.js', 'data/practice_ky_pol2.js', 'data/practice_ky_pol_ext.js']
  },
  {
    track: 'adult', subject: '四六级', count: 3904,
    sub: '3904 词 · CET-4 / CET-6 核心词库', glow: 'glow-blue', art: 'book',
    files: ['data/practice_cet46.js']
  },
  {
    track: 'adult', subject: '雅思托福', count: 5851,
    sub: '5851 词 · IELTS / TOEFL 高频词库', glow: 'glow-teal', art: 'spark',
    files: ['data/practice_ielts_toefl.js']
  },
  {
    track: 'adult', subject: '法考', count: 460,
    sub: '460 条 · 八科十八法核心考点', glow: 'glow-amber', art: 'book',
    files: [
      'data/practice_fakao1.js',
      'data/practice_fakao2.js',
      'data/practice_fakao3.js',
      'data/practice_fakao4.js',
      'data/practice_fakao5.js'
    ]
  },
  {
    track: 'adult', subject: '教师资格证', count: 282,
    sub: '282 条 · 综素/教育学/心理学/保教', glow: 'glow-teal', art: 'spark',
    files: ['data/practice_jiaozi1.js', 'data/practice_jiaozi2.js', 'data/practice_jiaozi3.js']
  },
  {
    track: 'adult', subject: '中西医', count: 460,
    sub: '460 条 · 执业医师全科考纲', glow: 'glow-green', art: 'palace',
    files: [
      'data/practice_med1.js',
      'data/practice_med2.js',
      'data/practice_med3.js',
      'data/practice_med4.js'
    ]
  },
  {
    track: 'adult', subject: '建工消防', count: 180,
    sub: '180 条 · 一二建法规/管理/实务/消防', glow: 'glow-amber', art: 'bolt',
    files: ['data/practice_jiangong.js']
  },
  {
    track: 'adult', subject: '财会会计', count: 160,
    sub: '160 条 · 初级会计/税法/CPA 核心', glow: 'glow-purple', art: 'grad',
    files: ['data/practice_caikuai.js']
  },
  {
    track: 'adult', subject: '药师护理', count: 150,
    sub: '150 条 · 执业药师/护考临床核心', glow: 'glow-pink', art: 'bulb',
    files: ['data/practice_yaohu.js']
  }
];

window.MemoryPracticeLoader = (function () {
  const loadedFiles = new Set();
  const inflight = {};

  function getMeta(track, subject) {
    return (window.MEMORY_PRACTICE_MANIFEST || []).find(
      (m) => m.track === track && m.subject === subject
    ) || null;
  }

  function isSubjectLoaded(track, subject) {
    const meta = getMeta(track, subject);
    if (!meta) return true;
    // 若在非浏览器测试环境或已同步注入，直接看数据池里是否已有该学科卡片
    const pool = window.MEMORY_PRACTICE_DATA || [];
    if (pool.some((c) => c.track === track && c.subject === subject)) {
      if (meta.files.every((f) => loadedFiles.has(f))) return true;
      // 同步加载模式（如 smoke 测试）下 loadedFiles 为空但数据已满
      if (loadedFiles.size === 0) return true;
    }
    return meta.files.every((f) => loadedFiles.has(f));
  }

  function loadScriptFile(relPath) {
    if (loadedFiles.has(relPath)) return Promise.resolve();
    if (inflight[relPath]) return inflight[relPath];
    if (typeof document === 'undefined' || !document.head) {
      loadedFiles.add(relPath);
      return Promise.resolve();
    }
    inflight[relPath] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      const v = window.MEMORY_PRACTICE_VERSION || '60';
      s.src = `./${relPath}?v=${v}`;
      s.async = true;
      s.onload = () => {
        loadedFiles.add(relPath);
        delete inflight[relPath];
        resolve();
      };
      s.onerror = () => {
        delete inflight[relPath];
        reject(new Error(`加载题库失败: ${relPath}`));
      };
      document.head.appendChild(s);
    });
    return inflight[relPath];
  }

  function loadSubject(track, subject) {
    const meta = getMeta(track, subject);
    if (!meta) return Promise.resolve(0);
    if (isSubjectLoaded(track, subject)) return Promise.resolve(0);
    return Promise.all(meta.files.map((f) => loadScriptFile(f))).then(() => {
      if (typeof window.MemoryPracticeMerge === 'function') {
        return window.MemoryPracticeMerge();
      }
      return 0;
    });
  }

  function loadSubjects(keys) {
    const list = Array.isArray(keys) ? keys : [];
    const tasks = list.map((k) => {
      const [track, subject] = String(k || '').split('|');
      return track && subject ? loadSubject(track, subject).catch(() => 0) : Promise.resolve(0);
    });
    return Promise.all(tasks);
  }

  function getTotalCount() {
    return (window.MEMORY_PRACTICE_MANIFEST || []).reduce((acc, m) => acc + (m.count || 0), 0);
  }

  return {
    getMeta,
    isSubjectLoaded,
    loadSubject,
    loadSubjects,
    getTotalCount
  };
})();
