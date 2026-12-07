// 艾宾浩斯间隔重复（SRS）调度引擎（与端无关，后期转 App / 小程序直接复用）
window.MemorySRS = (function () {
  const INTERVAL_DAYS = [0, 1, 2, 4, 7, 15, 30];

  function evaluate(prevState, isCorrect, now) {
    const ts = now || Date.now();
    const current = prevState || {
      level: 0,
      nextReviewAt: ts,
      correctCount: 0,
      wrongCount: 0
    };

    if (isCorrect) {
      const nextLevel = Math.min(current.level + 1, INTERVAL_DAYS.length - 1);
      return {
        level: nextLevel,
        nextReviewAt: ts + INTERVAL_DAYS[nextLevel] * 86400 * 1000,
        correctCount: current.correctCount + 1,
        wrongCount: current.wrongCount,
        lastReviewedAt: ts
      };
    }

    return {
      level: 0,
      nextReviewAt: ts + 10 * 60 * 1000,
      correctCount: current.correctCount,
      wrongCount: current.wrongCount + 1,
      lastReviewedAt: ts
    };
  }

  function isDue(state, now) {
    if (!state) return true;
    return (state.nextReviewAt || 0) <= (now || Date.now());
  }

  function formatNext(nextReviewAt, now) {
    const diff = nextReviewAt - (now || Date.now());
    if (diff <= 0) return '现在可复习';
    const hours = Math.round(diff / (3600 * 1000));
    if (hours < 24) return `${Math.max(1, hours)} 小时后复习`;
    const days = Math.round(diff / (86400 * 1000));
    return `${days} 天后复习`;
  }

  // 长期复习表：三强度分级（弱/中/高）与周一至周日排期
  const WEEKLY_PLAN = [
    { day: 1, label: '周一', tier: 'weak', tag: '弱', desc: '攻坚弱强度（无印象）' },
    { day: 2, label: '周二', tier: 'mid', tag: '中', desc: '巩固中强度（提醒3次）' },
    { day: 3, label: '周三', tier: 'weak', tag: '弱', desc: '攻坚弱强度（无印象）' },
    { day: 4, label: '周四', tier: 'weak', tag: '弱', desc: '攻坚弱强度（无印象）' },
    { day: 5, label: '周五', tier: 'mid', tag: '中', desc: '巩固中强度（提醒3次）' },
    { day: 6, label: '周六', tier: 'weak', tag: '弱', desc: '攻坚弱强度（无印象）' },
    { day: 0, label: '周日', tier: 'high', tag: '总', desc: '每周总结与高强度抽查' }
  ];

  // 短期复习表：10 组（①–⑩）滚动阶梯排期
  const SHORT_ROLLING_PLAN = [
    { day: 1, learn: '①', review: '①②' },
    { day: 2, learn: '②', review: '①②' },
    { day: 3, learn: '③', review: '②③' },
    { day: 4, learn: '④', review: '①③④' },
    { day: 5, learn: '⑤', review: '②④⑤' },
    { day: 6, learn: '⑥', review: '③⑤⑥' },
    { day: 7, learn: '⑦', review: '④⑥⑦' },
    { day: 8, learn: '①⑧', review: '⑤⑦⑧' },
    { day: 9, learn: '②⑨', review: '⑥⑧⑨' },
    { day: 10, learn: '③⑩', review: '⑦⑨⑩' }
  ];

  function getStrengthTier(state) {
    if (!state) return 'unseen';
    if (state.level >= 4) return 'high';
    if (state.level >= 2 && (state.wrongCount || 0) === 0) return 'mid';
    if (state.level >= 2) return 'mid';
    return 'weak';
  }

  function getTodayWeeklyTask(now) {
    const d = new Date(now || Date.now()).getDay();
    return WEEKLY_PLAN.find((x) => x.day === d) || WEEKLY_PLAN[0];
  }

  return {
    evaluate,
    isDue,
    formatNext,
    getStrengthTier,
    getTodayWeeklyTask,
    INTERVAL_DAYS,
    WEEKLY_PLAN,
    SHORT_ROLLING_PLAN
  };
})();
