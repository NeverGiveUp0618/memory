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

  return { evaluate, isDue, formatNext, INTERVAL_DAYS };
})();
