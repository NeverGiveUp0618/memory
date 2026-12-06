// 本地存储、自定义编码/宫殿、学习进度、兑换码体验与一键备份恢复
window.MemoryStore = (function () {
  const KEYS = {
    TOOLS: 'memweb_tools_v2',
    LEGACY_TOOLS: 'memweb_tools_v1',
    PROGRESS: 'memweb_progress_v1',
    STUDY_PLAN: 'memweb_study_plan_v1',
    FOCUS_SUBJECTS: 'memweb_focus_subjects_v1',
    LAST_BACKUP_AT: 'memweb_last_backup_at'
  };

  function mirrorGuard() {
    if (window.MemoryGuard && typeof window.MemoryGuard.mirror === 'function') {
      window.MemoryGuard.mirror();
    }
  }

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
    const legacy = safeParse(localStorage.getItem(KEYS.LEGACY_TOOLS), null);
    const fresh = {
      numberCodes: JSON.parse(JSON.stringify(base.DEFAULT_NUMBER_CODES)),
      cardCodes:
        legacy && legacy.cardCodes
          ? legacy.cardCodes
          : JSON.parse(JSON.stringify(base.DEFAULT_CARD_CODES)),
      palaces:
        legacy && Array.isArray(legacy.palaces)
          ? legacy.palaces
          : JSON.parse(JSON.stringify(base.DEFAULT_PALACES))
    };
    saveTools(fresh);
    return fresh;
  }

  function saveTools(tools) {
    localStorage.setItem(KEYS.TOOLS, JSON.stringify(tools));
    mirrorGuard();
  }

  function todayStr(ts) {
    const d = new Date(ts || Date.now());
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getStudyPlan() {
    return safeParse(localStorage.getItem(KEYS.STUDY_PLAN), {
      goalName: '中小学核心背诵 + 竞技内功入门',
      dailyCards: 10,
      dailyArena: 1,
      dailyLessons: 1
    });
  }

  function saveStudyPlan(plan) {
    localStorage.setItem(KEYS.STUDY_PLAN, JSON.stringify(plan));
    mirrorGuard();
  }

  function getFocusSubjects() {
    const arr = safeParse(localStorage.getItem(KEYS.FOCUS_SUBJECTS), []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveFocusSubjects(list) {
    const uniq = Array.from(new Set((Array.isArray(list) ? list : []).filter(Boolean)));
    localStorage.setItem(KEYS.FOCUS_SUBJECTS, JSON.stringify(uniq));
    mirrorGuard();
    return uniq;
  }

  function toggleFocusSubject(key) {
    const cur = getFocusSubjects();
    const idx = cur.indexOf(key);
    if (idx >= 0) cur.splice(idx, 1);
    else cur.push(key);
    return saveFocusSubjects(cur);
  }

  function getLastBackupAt() {
    return Number(localStorage.getItem(KEYS.LAST_BACKUP_AT) || 0) || 0;
  }

  function needsBackupReminder() {
    const p = getProgress();
    const totalActivity = Object.values(p.dailyLog || {}).reduce((s, d) => s + (d.total || 0), 0);
    if (totalActivity < 5) return false;
    const last = getLastBackupAt();
    if (!last) return true;
    return Date.now() - last > 3 * 86400 * 1000;
  }

  function getProgress() {
    const p = safeParse(localStorage.getItem(KEYS.PROGRESS), {
      vipExpireAt: 0,
      purchasedCourseIds: [],
      completedLessonIds: [],
      srsMap: {},
      arenaRecords: [],
      usedRedeemCodes: [],
      dailyLog: {}
    });
    if (!p.dailyLog) p.dailyLog = {};
    return p;
  }

  function saveProgress(progress) {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(progress));
    mirrorGuard();
  }

  function logActivity(type, count) {
    const p = getProgress();
    const day = todayStr();
    const entry = p.dailyLog[day] || { cards: 0, arena: 0, lessons: 0, total: 0 };
    const inc = count || 1;
    if (type === 'cards') entry.cards += inc;
    if (type === 'arena') entry.arena += inc;
    if (type === 'lessons') entry.lessons += inc;
    entry.total += inc;
    p.dailyLog[day] = entry;
    saveProgress(p);
    return p;
  }

  function getStreakDays(progress) {
    const log = (progress || getProgress()).dailyLog || {};
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = todayStr(d.getTime());
      if (log[key] && log[key].total > 0) {
        streak += 1;
      } else if (i === 0) {
        continue;
      } else {
        break;
      }
    }
    return streak;
  }

  function getLast7Days(progress) {
    const log = (progress || getProgress()).dailyLog || {};
    const now = new Date();
    const res = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = todayStr(d.getTime());
      const label = `${d.getMonth() + 1}/${d.getDate()}`;
      res.push({
        key,
        label,
        total: (log[key] && log[key].total) || 0,
        isToday: i === 0
      });
    }
    return res;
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
    return logActivity('arena', 1);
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
    localStorage.setItem(KEYS.LAST_BACKUP_AT, String(Date.now()));
    mirrorGuard();
    return JSON.stringify(
      {
        version: 1,
        exportedAt: Date.now(),
        tools: getTools(),
        progress: getProgress(),
        focusSubjects: getFocusSubjects()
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
      if (Array.isArray(parsed.focusSubjects)) {
        saveFocusSubjects(parsed.focusSubjects);
      }
      localStorage.setItem(KEYS.LAST_BACKUP_AT, String(Date.now()));
      mirrorGuard();
      return { ok: true, message: '学习进度与个人编码库已成功恢复' };
    } catch (e) {
      return { ok: false, message: '解析失败，请确认粘贴的是完整的 JSON 备份内容' };
    }
  }

  return {
    todayStr,
    getTools,
    saveTools,
    getStudyPlan,
    saveStudyPlan,
    getFocusSubjects,
    saveFocusSubjects,
    toggleFocusSubject,
    getLastBackupAt,
    needsBackupReminder,
    getProgress,
    saveProgress,
    logActivity,
    getStreakDays,
    getLast7Days,
    hasAccess,
    recordArena,
    redeemCode,
    exportBackup,
    importBackup
  };
})();
