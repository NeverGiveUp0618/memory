// 本地存储、自定义编码/宫殿、学习进度、兑换码体验与一键备份恢复
window.MemoryStore = (function () {
  const KEYS = {
    TOOLS: 'memweb_tools_v1',
    PROGRESS: 'memweb_progress_v1'
  };

  const DEMO_CODES = {
    VIP2026: { grantType: 'vip_days', grantValue: 365, label: '全站年费 VIP（测试体验）' },
    K12FREE: { grantType: 'course', grantValue: 'course_k12_chinese', label: '中小学语文必背古诗拆解专栏' }
  };

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function getTools() {
    const saved = safeParse(localStorage.getItem(KEYS.TOOLS), null);
    if (saved) return saved;
    const base = window.MEMORY_CODES_DATA;
    return {
      numberCodes: JSON.parse(JSON.stringify(base.DEFAULT_NUMBER_CODES)),
      cardCodes: JSON.parse(JSON.stringify(base.DEFAULT_CARD_CODES)),
      palaces: JSON.parse(JSON.stringify(base.DEFAULT_PALACES))
    };
  }

  function saveTools(tools) {
    localStorage.setItem(KEYS.TOOLS, JSON.stringify(tools));
  }

  function getProgress() {
    return safeParse(localStorage.getItem(KEYS.PROGRESS), {
      vipExpireAt: 0,
      purchasedCourseIds: [],
      completedLessonIds: [],
      srsMap: {},
      arenaRecords: [],
      usedRedeemCodes: []
    });
  }

  function saveProgress(progress) {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
  }

  function hasAccess(course, progress) {
    if (!course || !course.priceYuan || course.priceYuan <= 0) return true;
    const p = progress || getProgress();
    if ((p.vipExpireAt || 0) > Date.now()) return true;
    return (p.purchasedCourseIds || []).includes(course.id);
  }

  function recordArena(rec) {
    const p = getProgress();
    p.arenaRecords = [{ ...rec, createdAt: Date.now() }, ...(p.arenaRecords || [])].slice(0, 100);
    saveProgress(p);
    return p;
  }

  function redeemCode(raw) {
    const code = String(raw || '').trim().toUpperCase();
    if (!code) return { ok: false, message: '请输入兑换码' };
    const hit = DEMO_CODES[code];
    if (!hit) return { ok: false, message: '兑换码无效。体验可输入 VIP2026 或 K12FREE' };

    const p = getProgress();
    const now = Date.now();
    if (hit.grantType === 'vip_days') {
      p.vipExpireAt = Math.max(p.vipExpireAt || 0, now) + hit.grantValue * 86400 * 1000;
    } else if (hit.grantType === 'course') {
      const set = new Set(p.purchasedCourseIds || []);
      set.add(hit.grantValue);
      p.purchasedCourseIds = Array.from(set);
    }
    const used = new Set(p.usedRedeemCodes || []);
    used.add(code);
    p.usedRedeemCodes = Array.from(used);
    saveProgress(p);
    return { ok: true, message: `兑换成功：已解锁 ${hit.label}` };
  }

  function exportBackup() {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: Date.now(),
        tools: getTools(),
        progress: getProgress()
      },
      null,
      2
    );
  }

  function importBackup(jsonStr) {
    try {
      const parsed = JSON.parse(jsonStr);
      if (!parsed || !parsed.tools || !parsed.progress) {
        return { ok: false, message: '备份文件格式不正确' };
      }
      saveTools(parsed.tools);
      saveProgress(parsed.progress);
      return { ok: true, message: '学习进度与个人编码库已成功恢复' };
    } catch (e) {
      return { ok: false, message: '解析失败，请确认粘贴的是完整的 JSON 备份内容' };
    }
  }

  return {
    getTools,
    saveTools,
    getProgress,
    saveProgress,
    hasAccess,
    recordArena,
    redeemCode,
    exportBackup,
    importBackup
  };
})();
