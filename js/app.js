// 记忆大师独立网站主控制器（纯静态、零外部依赖，方便后期无痛迁移至 App / 小程序）
window.MemoryApp = (function () {
  const Store = window.MemoryStore;
  const SRS = window.MemorySRS;
  const Codes = window.MEMORY_CODES_DATA;
  const Arena = window.MemoryArena;
  const CoursesData = window.MEMORY_COURSES_DATA;
  const PracticeData = window.MEMORY_PRACTICE_DATA;
  const PracticeLoader = window.MemoryPracticeLoader;
  const Guard = window.MemoryGuard;

  // 彩色立体多层渐变自绘 SVG 图标库（对标商业 App 视觉，48x48）
  const ART = {
    heroBrain: '<svg viewBox="0 0 80 80" width="74" height="74" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hb1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4C78FF"/><stop offset="100%" stop-color="#2D4EC7"/></linearGradient><linearGradient id="hb2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/><stop offset="100%" stop-color="#DBEAFE" stop-opacity="0.88"/></linearGradient></defs><circle cx="40" cy="40" r="34" fill="url(#hb1)" opacity="0.14"/><circle cx="40" cy="40" r="25" fill="url(#hb1)"/><path d="M31 37c0-5 4-9 9-9s9 4 9 9c0 3.5-2 6.5-4.5 8v4.5a2.5 2.5 0 0 1-2.5 2.5h-4a2.5 2.5 0 0 1-2.5-2.5V45C33 43.5 31 40.5 31 37z" fill="url(#hb2)"/><rect x="36" y="53" width="8" height="3" rx="1.5" fill="#FFFFFF" opacity="0.9"/><circle cx="62" cy="19" r="5" fill="#F59E0B"/><circle cx="18" cy="58" r="4" fill="#60A5FA"/></svg>',
    calendar: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gcal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60A5FA"/><stop offset="100%" stop-color="#2563EB"/></linearGradient></defs><rect x="6" y="10" width="36" height="32" rx="9" fill="#DBEAFE"/><rect x="6" y="10" width="36" height="12" rx="6" fill="url(#gcal)"/><rect x="14" y="6" width="4" height="8" rx="2" fill="#1D4ED8"/><rect x="30" y="6" width="4" height="8" rx="2" fill="#1D4ED8"/><rect x="13" y="27" width="6" height="6" rx="2" fill="#3B82F6"/><rect x="21" y="27" width="6" height="6" rx="2" fill="#93C5FD"/><rect x="29" y="27" width="6" height="6" rx="2" fill="#93C5FD"/></svg>',
    clock: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gclk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4ADE80"/><stop offset="100%" stop-color="#16A34A"/></linearGradient></defs><circle cx="24" cy="25" r="18" fill="#DCFCE7"/><circle cx="24" cy="25" r="14" fill="url(#gclk)"/><path d="M24 17v8l5 3" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="20" y="5" width="8" height="3.5" rx="1.7" fill="#15803D"/></svg>',
    bolt: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gblt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#EA580C"/></linearGradient></defs><rect x="6" y="6" width="36" height="36" rx="12" fill="#FFEDD5"/><path d="M26 10L14 26h9l-2 12 13-17h-9l1-11z" fill="url(#gblt)"/></svg>',
    book: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gbk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#A78BFA"/><stop offset="100%" stop-color="#6D28D9"/></linearGradient></defs><rect x="7" y="10" width="34" height="28" rx="8" fill="#EDE9FE"/><path d="M10 14c5-2 10-1 14 2 4-3 9-4 14-2v20c-5-2-10-1-14 2-4-3-9-4-14-2V14z" fill="url(#gbk)"/><path d="M24 16v20" stroke="#EDE9FE" stroke-width="2"/></svg>',
    grad: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="ggrd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2DD4BF"/><stop offset="100%" stop-color="#0D9488"/></linearGradient></defs><rect x="6" y="6" width="36" height="36" rx="12" fill="#CCFBF1"/><path d="M24 13L9 20.5 24 28l15-7.5L24 13z" fill="url(#ggrd)"/><path d="M15 24v7c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-7l-9 4.5L15 24z" fill="#0F766E" opacity="0.85"/></svg>',
    palace: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gplc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F472B6"/><stop offset="100%" stop-color="#DB2777"/></linearGradient></defs><rect x="6" y="6" width="36" height="36" rx="12" fill="#FCE7F3"/><rect x="13" y="13" width="10" height="10" rx="3" fill="url(#gplc)"/><rect x="25" y="13" width="10" height="10" rx="3" fill="#F9A8D4"/><rect x="13" y="25" width="10" height="10" rx="3" fill="#F9A8D4"/><rect x="25" y="25" width="10" height="10" rx="3" fill="url(#gplc)"/></svg>',
    bulb: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gblb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FDE047"/><stop offset="100%" stop-color="#F59E0B"/></linearGradient></defs><circle cx="24" cy="22" r="15" fill="#FEF9C3"/><path d="M16 21a8 8 0 1 1 13.4 5.9c-1.1 1.1-1.9 2.4-1.9 4.1h-7c0-1.7-.8-3-1.9-4.1A8 8 0 0 1 16 21z" fill="url(#gblb)"/><rect x="20" y="33" width="8" height="3.5" rx="1.7" fill="#D97706"/></svg>',
    spark: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gspk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#818CF8"/><stop offset="100%" stop-color="#4F46E5"/></linearGradient></defs><rect x="6" y="6" width="36" height="36" rx="12" fill="#E0E7FF"/><path d="M24 10l3.2 10.8L38 24l-10.8 3.2L24 38l-3.2-10.8L10 24l10.8-3.2L24 10z" fill="url(#gspk)"/></svg>',
    cards: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gcrd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#E11D48"/></linearGradient></defs><rect x="9" y="8" width="24" height="32" rx="6" fill="#FFE4E6" transform="rotate(-6 21 24)"/><rect x="15" y="9" width="24" height="32" rx="6" fill="url(#gcrd)"/><path d="M27 19l5 6-5 6-5-6 5-6z" fill="#FFFFFF"/></svg>',
    audio: '<svg viewBox="0 0 48 48" width="46" height="46" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gaud" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0284C7"/></linearGradient></defs><rect x="6" y="6" width="36" height="36" rx="12" fill="#E0F2FE"/><path d="M14 20h6l8-6v20l-8-6h-6v-8z" fill="url(#gaud)"/><path d="M32 19a6 6 0 0 1 0 10" stroke="#0284C7" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>'
  };

  const ICONS = {
    book: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    grad: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    target: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    plus: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
    grid: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    home: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>',
    hash: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/></svg>',
    card: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M12 8l3 4-3 4-3-4z"/></svg>',
    words: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h12M4 17h8"/></svg>',
    audio: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>',
    clock: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    globe: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    leaf: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 5-6"/></svg>'
  };

  const ui = {
    tab: 'home',
    stack: [],
    courseStageKey: '',
    courseSubjectKey: '',
    courseCategoryTitle: '',
    courseTrack: '',
    practiceTrack: 'k12',
    practiceSubject: '语文',
    practicePhase: '全部',
    practiceGrade: '全部',
    practiceSearch: '',
    practiceOpenGroups: {},
    practiceLoading: false,
    practiceShowAll: false,
    focusPickerOpen: false,
    studyShowCodes: false,
    studyHidePoem: false,
    backupDismissed: false,
    quickPalaceModal: null,
    practiceSeg: 'auto',
    adultCatOpen: 'lang',
    arenaSeg: 'classic',
    arenaRecordsOpen: false,
    courseSeg: 'method',
    mineIdentityOpen: false,
    mineRedeemOpen: false,
    shortPlanOpen: true,
    codeTab: 'number',
    codeSearch: '',
    arena: null,
    courseView: null,
    studyView: null
  };

  let timers = { mem: null, spoken: null, focus: null };
  const focusState = { minutes: 15, remainingSec: 15 * 60, running: false };

  function clearTimers() {
    if (timers.mem) clearInterval(timers.mem);
    if (timers.spoken) clearInterval(timers.spoken);
    timers.mem = null;
    timers.spoken = null;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2200);
  }

  function setHeader(title, showBack) {
    document.getElementById('topbar-title').textContent = title;
    document.getElementById('back-btn').style.display = showBack ? 'inline-flex' : 'none';
  }

  function updateTabBar() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === ui.tab && ui.stack.length === 0);
    });
  }

  let navSeq = 0;

  function captureNavSnapshot() {
    return {
      seq: navSeq,
      tab: ui.tab,
      stack: ui.stack.map((x) => ({ viewName: x.viewName, payload: x.payload || null })),
      ctx: {
        courseStageKey: ui.courseStageKey,
        courseSubjectKey: ui.courseSubjectKey,
        courseCategoryTitle: ui.courseCategoryTitle,
        practiceTrack: ui.practiceTrack,
        practiceSubject: ui.practiceSubject,
        codeTab: ui.codeTab,
        codeSearch: ui.codeSearch,
        courseId: ui.courseView && ui.courseView.course ? ui.courseView.course.id : '',
        lessonIdx: ui.courseView ? ui.courseView.activeIdx : 0,
        studyCardIds: ui.studyView && ui.studyView.cards ? ui.studyView.cards.slice(0, 60).map((c) => c.id) : [],
        studyIdx: ui.studyView ? Math.min(ui.studyView.idx || 0, 59) : 0,
        arenaEventKey: ui.arena ? ui.arena.eventKey : ''
      }
    };
  }

  function restoreNavSnapshot(state) {
    if (!state || !state.tab) return false;
    clearTimers();
    ui.tab = state.tab;
    ui.stack = Array.isArray(state.stack)
      ? state.stack.map((x) => ({ viewName: x.viewName, payload: x.payload || null }))
      : [];
    const ctx = state.ctx || {};
    ui.courseStageKey = ctx.courseStageKey || '';
    ui.courseSubjectKey = ctx.courseSubjectKey || '';
    ui.courseCategoryTitle = ctx.courseCategoryTitle || '';
    ui.practiceTrack = ctx.practiceTrack || 'k12';
    ui.practiceSubject = ctx.practiceSubject || '语文';
    ui.codeTab = ctx.codeTab || 'number';
    ui.codeSearch = ctx.codeSearch || '';

    const top = ui.stack[ui.stack.length - 1];
    if (top && top.viewName === 'courseDetail' && ctx.courseId) {
      const course = CoursesData.courses.find((c) => c.id === ctx.courseId);
      const lessons = CoursesData.lessons
        .filter((l) => l.courseId === ctx.courseId)
        .sort((a, b) => a.order - b.order);
      ui.courseView = { course, lessons, activeIdx: ctx.lessonIdx || 0, quizAnswers: {} };
    } else if (top && top.viewName === 'practiceStudy' && ctx.studyCardIds && ctx.studyCardIds.length) {
      const cards = ctx.studyCardIds
        .map((id) => PracticeData.find((c) => c.id === id))
        .filter(Boolean);
      if (cards.length) {
        ui.studyView = {
          cards,
          idx: Math.min(ctx.studyIdx || 0, cards.length - 1),
          step: 'learn',
          chosen: '',
          answered: false,
          isRight: false,
          nextLabel: ''
        };
      }
    } else if (top && top.viewName === 'arenaTrain' && ctx.arenaEventKey && (!ui.arena || ui.arena.eventKey !== ctx.arenaEventKey)) {
      ui.arena = Arena.createArenaState(ctx.arenaEventKey);
    }

    render();
    window.scrollTo(0, 0);
    return true;
  }

  let pendingRootTab = null;

  function replaceHistoryState() {
    navSeq = ui.stack.length;
    const snap = captureNavSnapshot();
    const top = ui.stack[ui.stack.length - 1];
    const hash = top ? `#/${ui.tab}/${top.viewName}` : `#/${ui.tab}`;
    if (typeof history !== 'undefined' && history.replaceState) {
      try {
        history.replaceState(snap, '', hash);
      } catch (e) {}
    }
  }

  function pushHistoryState() {
    navSeq = ui.stack.length;
    const snap = captureNavSnapshot();
    const top = ui.stack[ui.stack.length - 1];
    const hash = top ? `#/${ui.tab}/${top.viewName}` : `#/${ui.tab}`;
    if (typeof history !== 'undefined' && history.pushState) {
      try {
        history.pushState(snap, '', hash);
      } catch (e) {}
    }
  }

  function switchTab(tab) {
    if (ui.tab === tab && ui.stack.length === 0) {
      window.scrollTo(0, 0);
      return;
    }
    clearTimers();
    const depth =
      typeof history !== 'undefined' && history.state && typeof history.state.seq === 'number'
        ? history.state.seq
        : 0;
    // 顶层 Tab 切换绝不向浏览器历史栈叠新记录：在首页（及任一顶层 Tab）按系统返回时直接退出网站
    if (depth > 0 && typeof history !== 'undefined' && typeof history.go === 'function') {
      pendingRootTab = tab;
      ui.tab = tab;
      ui.stack = [];
      navSeq = 0;
      render();
      window.scrollTo(0, 0);
      try {
        history.go(-depth);
      } catch (e) {
        pendingRootTab = null;
        replaceHistoryState();
      }
      return;
    }
    pendingRootTab = null;
    ui.tab = tab;
    ui.stack = [];
    replaceHistoryState();
    render();
    window.scrollTo(0, 0);
  }

  function pushView(viewName, payload) {
    clearTimers();
    pendingRootTab = null;
    ui.stack.push({ viewName, payload });
    pushHistoryState();
    render();
    window.scrollTo(0, 0);
  }

  function popViewInternal() {
    clearTimers();
    if (ui.stack.length > 0) {
      ui.stack.pop();
    }
    navSeq = ui.stack.length;
    render();
    window.scrollTo(0, 0);
  }

  function goBack() {
    if (ui.stack.length === 0) return;
    if (typeof history !== 'undefined' && history.state && typeof history.state.seq === 'number' && history.state.seq > 0) {
      history.back();
    } else {
      popViewInternal();
    }
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('popstate', function (e) {
      if (pendingRootTab) {
        const targetTab = pendingRootTab;
        pendingRootTab = null;
        clearTimers();
        ui.tab = targetTab;
        ui.stack = [];
        replaceHistoryState();
        render();
        window.scrollTo(0, 0);
        return;
      }
      if (e && e.state && e.state.tab) {
        restoreNavSnapshot(e.state);
      } else if (ui.stack.length > 0) {
        popViewInternal();
      }
    });
  }

  function render() {
    updateTabBar();
    const container = document.getElementById('main-view');
    const top = ui.stack[ui.stack.length - 1];

    if (!top) {
      if (ui.tab === 'home') {
        setHeader('学习首页', false);
        container.innerHTML = renderHomeDashboard();
      } else if (ui.tab === 'courses') {
        setHeader('记忆法课程', false);
        container.innerHTML = renderCoursesHome();
      } else if (ui.tab === 'arena') {
        setHeader('竞技记忆', false);
        container.innerHTML = renderArenaHome();
      } else if (ui.tab === 'practice') {
        setHeader('实战背诵', false);
        container.innerHTML = renderPracticeHome();
      } else {
        setHeader('我的', false);
        container.innerHTML = renderMineHome();
      }
      return;
    }

    if (top.viewName === 'homePlan') {
      setHeader('每日计划与看板', true);
      container.innerHTML = renderHomePlanView();
    } else if (top.viewName === 'homeReview') {
      setHeader('艾宾浩斯复习提醒', true);
      container.innerHTML = renderHomeReviewView();
    } else if (top.viewName === 'homeFocus') {
      setHeader('专注背诵计时', true);
      container.innerHTML = renderHomeFocusView();
    } else if (top.viewName === 'courseStage') {
      const stage = (CoursesData.stages || []).find((s) => s.key === ui.courseStageKey);
      setHeader(stage ? stage.title : '选择科目', true);
      container.innerHTML = renderCourseStage();
    } else if (top.viewName === 'courseCustom') {
      setHeader('课程内容助记定制', true);
      container.innerHTML = renderCourseCustom();
    } else if (top.viewName === 'courseList') {
      setHeader(ui.courseCategoryTitle || '专栏列表', true);
      container.innerHTML = renderCourseList();
    } else if (top.viewName === 'courseDetail') {
      setHeader('课程学习', true);
      container.innerHTML = renderCourseDetail();
    } else if (top.viewName === 'arenaTrain') {
      setHeader('竞技训练场', true);
      container.innerHTML = renderArenaTrain();
    } else if (top.viewName === 'codes') {
      setHeader('我的编码库', true);
      container.innerHTML = renderCodesView();
    } else if (top.viewName === 'palace') {
      setHeader('我的记忆宫殿', true);
      container.innerHTML = renderPalaceView();
      syncPalaceRoomBarScroll();
    } else if (top.viewName === 'practiceList') {
      setHeader(ui.practiceSubject || '实战背诵', true);
      container.innerHTML = renderPracticeList();
    } else if (top.viewName === 'practiceStudy') {
      setHeader('拆解记忆与检测', true);
      container.innerHTML = renderPracticeStudy();
    }
  }

  /* ==================== 0. 项目方案（苹果四段清爽排版） ==================== */
  function renderPlanHome() {
    const plan = window.MEMORY_PLAN_DATA;
    if (!plan) return '<div class="card">方案加载中</div>';

    const segs = [
      { key: 'overview', label: '概览' },
      { key: 'advantages', label: '12大优势' },
      { key: 'money', label: '怎么赚钱' },
      { key: 'blueprint', label: '蓝图导图' }
    ];

    const segBar = `
      <div class="seg-bar">
        ${segs
          .map(
            (s) =>
              `<button class="seg-btn ${ui.planSeg === s.key ? 'active' : ''}" onclick="MemoryApp.setPlanSeg('${s.key}')">${s.label}</button>`
          )
          .join('')}
      </div>
    `;

    let body = '';

    if (ui.planSeg === 'overview') {
      const loopHtml = plan.positioning.loop
        .map(
          (s, idx) =>
            `<div class="tile tile-compact" style="min-height:74px;align-items:flex-start;text-align:left;padding:12px 14px">
               <div style="font-size:11px;font-weight:700;color:var(--primary)">STEP 0${idx + 1}</div>
               <div style="font-size:14px;font-weight:700;color:var(--text)">${esc(s)}</div>
             </div>`
        )
        .join('');

      body = `
        <div class="hero hero-dark" style="padding:24px 20px">
          <div class="tag" style="background:rgba(255,255,255,0.16);color:#fff;margin-bottom:10px">${esc(plan.version)}</div>
          <div class="hero-title" style="font-size:22px">${esc(plan.prefix.headline)}</div>
          <div class="hero-sub" style="margin-top:10px;font-size:14px;line-height:1.65">${esc(plan.prefix.summary)}</div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-box"><div class="kpi-num">10 项</div><div class="kpi-label">竞技脑力标准</div></div>
          <div class="kpi-box"><div class="kpi-num">全学科</div><div class="kpi-label">中小学 + 考证</div></div>
          <div class="kpi-box"><div class="kpi-num">全线上</div><div class="kpi-label">轻资产自由交付</div></div>
        </div>

        <div class="group-label">核心闭环</div>
        <div class="tile-grid">${loopHtml}</div>

        <div class="card" style="margin-top:14px">
          <div style="font-weight:700;font-size:15px;margin-bottom:4px">推进策略</div>
          <div class="muted" style="line-height:1.65">${esc(plan.prefix.mission)}</div>
          <button class="btn btn-primary" style="margin-top:14px" onclick="MemoryApp.setPlanSeg('advantages')">查看 12 大核心优势</button>
        </div>
      `;
    } else if (ui.planSeg === 'advantages') {
      const groups = ['产品与壁垒', '流量与获客', '变现与自由'];

      let globalIdx = 0;
      const groupsHtml = groups
        .map((g) => {
          const items = plan.advantages.filter((a) => a.group === g);
          const cards = items
            .map((a) => {
              const idx = ++globalIdx;
              const lines = String(a.desc || '')
                .split('\n')
                .filter(Boolean)
                .map((line) => `<div class="adv-line">${esc(line)}</div>`)
                .join('');
              return `
                <div class="adv-card">
                  <div class="adv-card-head">
                    <div class="adv-card-title">${idx}. ${esc(a.title)}</div>
                    <span class="tag" style="margin-right:0">${esc(a.tag)}</span>
                  </div>
                  <div class="adv-card-lines">${lines}</div>
                </div>
              `;
            })
            .join('');
          return `<div class="group-label">${esc(g)}</div><div class="adv-grid">${cards}</div>`;
        })
        .join('');

      body = `
        <div class="page-lead">按产品、流量、变现三大维度分点直出，无需点击展开</div>
        ${groupsHtml}
      `;
    } else if (ui.planSeg === 'money') {
      const moneyHtml = plan.monetization
        .map(
          (m) => `
          <div class="money-card">
            <div class="money-step">${esc(m.step)}</div>
            <div style="flex:1">
              <div class="row" style="margin-bottom:4px">
                <strong style="font-size:16px">${esc(m.level)}</strong>
                <span class="tag tag-gold" style="margin-right:0">${esc(m.priceTag)}</span>
              </div>
              <div style="font-size:14px;font-weight:600;color:var(--text);margin-bottom:4px">${esc(m.short)}</div>
              <div class="muted" style="line-height:1.6">${esc(m.desc)}</div>
            </div>
          </div>
        `
        )
        .join('');

      body = `
        <div class="page-lead">从免费流量到高客单协议班，四层层层放大收益</div>
        <div class="money-grid">${moneyHtml}</div>
      `;
    } else {
      const roadHtml = plan.roadmap
        .map(
          (r) => `
          <div class="phase-row">
            <div style="font-weight:700;color:var(--text)">${esc(r.phase)} · ${esc(r.title)}</div>
            <div class="muted" style="margin-top:3px">${esc(r.desc)}</div>
          </div>
        `
        )
        .join('');

      const decHtml = plan.decisions
        .map(
          (d, idx) => `
          <div class="decision-item">
            <span class="decision-num">${idx + 1}</span>
            <span>${esc(d)}</span>
          </div>
        `
        )
        .join('');

      body = `
        <div class="card">
          <div class="row" style="margin-bottom:8px">
            <div class="section-title" style="margin:0">全局框架思维导图</div>
            <span class="muted">左右滑动查看</span>
          </div>
          <div class="mindmap-wrap">${plan.mindmapSvg}</div>
        </div>

        <div class="card">
          <div class="section-title">三阶段推进路线</div>
          ${roadHtml}
        </div>

        <div class="card">
          <div class="section-title">待沟通拍板（4 件事）</div>
          ${decHtml}
        </div>
      `;
    }

    return `${segBar}${body}`;
  }

  function setPlanSeg(seg) {
    ui.planSeg = seg;
    ui.openAdvIdx = -1;
    render();
    window.scrollTo(0, 0);
  }

  function toggleAdv(idx) {
    ui.openAdvIdx = ui.openAdvIdx === idx ? -1 : idx;
    render();
  }

  /* ==================== 0.5 首页（商业 App 门面主卡 + 8 格大图标功能矩阵） ==================== */
  function getTimeGreeting() {
    const h = new Date().getHours();
    if (h < 9) return '早安';
    if (h < 12) return '上午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }

  function selectIdentityPreset(key) {
    const preset = Store.applyIdentityPreset(key);
    if (!preset) return;
    ui.mineIdentityOpen = false;
    toast(`已切换身份：${preset.label}`);
    if (preset.focus && preset.focus.length && PracticeLoader) {
      PracticeLoader.loadSubjects(preset.focus).then(() => render());
    }
    render();
  }

  function resumeLastStudied() {
    const last = Store.getLastStudied();
    if (!last || !last.track || !last.subject) {
      switchTab('practice');
      return;
    }
    openPracticeSubject(last.track, last.subject);
  }

  function gridClassFor(count) {
    if (count <= 1) return 'app-grid app-grid-1';
    if (count === 2) return 'app-grid app-grid-2';
    if (count === 3 || count === 6) return 'app-grid app-grid-3';
    return 'app-grid app-grid-4';
  }

  function renderHomeDashboard() {
    const plan = Store.getStudyPlan();
    const progress = Store.getProgress();
    const profile = Store.getProfile();
    const todayKey = Store.todayStr();
    const todayLog = (progress.dailyLog && progress.dailyLog[todayKey]) || { cards: 0, arena: 0, lessons: 0, total: 0 };
    const streak = Store.getStreakDays(progress);
    const srsMap = progress.srsMap || {};
    const focusKeys = Store.getFocusSubjects();
    const scopedCards = focusKeys.length
      ? PracticeData.filter((c) => focusKeys.includes(`${c.track}|${c.subject}`))
      : PracticeData;
    const dueNow = scopedCards.filter((c) => !srsMap[c.id] || SRS.isDue(srsMap[c.id])).length;
    const goalTarget = Math.max(1, Number(plan.dailyCards) || 15);
    const doneToday = Number(todayLog.cards) || 0;
    const pct = Math.min(100, Math.round((doneToday / goalTarget) * 100));
    const ringR = 26;
    const ringC = 2 * Math.PI * ringR;
    const ringOff = ringC * (1 - pct / 100);
    const reviewMode = Store.getReviewMode();
    const todayTask = SRS.getTodayWeeklyTask();
    const dueHint =
      reviewMode === 'tiered'
        ? `${todayTask.label}：${todayTask.desc}`
        : dueNow > 0
        ? `待复习 ${dueNow} 条`
        : focusKeys.length
        ? '今日主攻已清零'
        : '20 学科按需秒开';
    const welcomeSubLine =
      reviewMode === 'tiered'
        ? `强弱分级模式 · 连续打卡 ${streak} 天（可切艾宾浩斯）`
        : `连续打卡 ${streak} 天 · 艾宾浩斯排程`;

    const backupBanner =
      Store.needsBackupReminder() && !ui.backupDismissed
        ? `
          <div class="card row backup-remind-card" style="padding:11px 14px;margin-bottom:12px">
            <div style="flex:1;min-width:0">
              <div style="font-size:13px;font-weight:700">学习进度守护提醒</div>
              <div class="muted" style="font-size:11.5px">本地双写镜像已开启，建议顺手导出备份防微信清缓存</div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0">
              <button class="btn btn-primary btn-sm" onclick="MemoryApp.downloadBackup()">导出</button>
              <button class="btn btn-outline btn-sm" onclick="MemoryApp.dismissBackupReminder()">稍后</button>
            </div>
          </div>
        `
        : '';

    const lastStudied = Store.getLastStudied();
    const resumeStripHtml = lastStudied
      ? `
        <div class="resume-strip" onclick="MemoryApp.resumeLastStudied()">
          <div class="resume-strip-left">
            <span class="resume-dot"></span>
            <div>
              <div class="resume-title">继续上次：${esc(lastStudied.subject)}${lastStudied.term ? ` · ${esc(lastStudied.term)}` : ''}</div>
              <div class="muted" style="font-size:11px">一键回到上次背诵进度</div>
            </div>
          </div>
          <span class="resume-go">继续 →</span>
        </div>
      `
      : '';

    const onboardHtml = !profile.identityKey
      ? `
        <div class="card onboard-card" style="margin-bottom:12px;padding:14px 16px;text-align:center">
          <div style="font-size:14px;font-weight:700;margin-bottom:4px">1 秒设定你的备考身份</div>
          <div class="muted" style="font-size:11.5px;margin-bottom:10px">自动为你置顶常用学科与每日背诵目标，随时可改</div>
          <div class="chip-row chip-row-center" style="margin:0">
            ${Store.IDENTITY_PRESETS.map(
              (pr) => `<button class="chip" onclick="MemoryApp.selectIdentityPreset('${pr.key}')">${esc(pr.label)}</button>`
            ).join('')}
          </div>
        </div>
      `
      : '';

    const gridCards = [
      { title: '每日计划', sub: `今日活跃 ${todayLog.total} 次 · 7天看板`, glow: 'glow-blue', art: ART.calendar, action: `MemoryApp.openHomeSub('homePlan')` },
      { title: '复习提醒', sub: dueNow > 0 ? `${dueNow} 条到期待巩固` : '查看间隔复习队列', glow: 'glow-green', art: ART.clock, action: `MemoryApp.openHomeSub('homeReview')` },
      { title: '专注背诵', sub: `${focusState.minutes} 分钟番茄倒计时`, glow: 'glow-yellow', art: ART.bulb, action: `MemoryApp.openHomeSub('homeFocus')` },
      { title: '编码与宫殿', sub: '00-99 与千桩记忆大楼', glow: 'glow-pink', art: ART.palace, action: `MemoryApp.openCodes()` }
    ];

    const manifest = window.MEMORY_PRACTICE_MANIFEST || [];
    const focusShortcutHtml = focusKeys.length
      ? `
        <div class="section-bar" style="margin-top:16px">
          <div class="section-bar-title">我的主攻学科</div>
          <button class="btn btn-outline btn-sm" onclick="MemoryApp.goPickFocusFromHome()">管理</button>
        </div>
        <div class="focus-pills-row">
          ${focusKeys
            .map((k) => {
              const [tr, su] = k.split('|');
              const m = manifest.find((x) => x.track === tr && x.subject === su);
              return `<button class="focus-pill-btn" onclick="MemoryApp.openPracticeSubject('${tr}', '${su}')"><span>${esc(su)}</span><small>${m ? m.count : ''}</small></button>`;
            })
            .join('')}
        </div>
      `
      : '';

    return `
      ${backupBanner}
      <div class="welcome-card">
        <div class="welcome-top">
          <div style="flex:1;min-width:0">
            <div class="welcome-hi">${getTimeGreeting()}，专注记忆！</div>
            <div class="welcome-desc">${profile.identityLabel ? `${esc(profile.identityLabel)} · ` : ''}${esc(plan.goalName)}</div>
          </div>
          <div class="goal-ring-box" onclick="MemoryApp.openHomeSub('homePlan')" title="点击调整每日目标">
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="${ringR}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="5" />
              <circle cx="32" cy="32" r="${ringR}" fill="none" stroke="${pct >= 100 ? '#4ADE80' : '#FFFFFF'}" stroke-width="5" stroke-linecap="round"
                stroke-dasharray="${ringC.toFixed(1)}" stroke-dashoffset="${ringOff.toFixed(1)}"
                transform="rotate(-90 32 32)" style="transition:stroke-dashoffset 0.5s ease" />
            </svg>
            <div class="goal-ring-text">
              <strong>${doneToday}/${goalTarget}</strong>
              <span>今日</span>
            </div>
          </div>
        </div>
        <div class="welcome-bar">
          <div>
            <div class="welcome-bar-title">${dueHint}</div>
            <div class="welcome-bar-sub">${welcomeSubLine}</div>
          </div>
          <button class="welcome-cta" onclick="MemoryApp.startAllDuePractice()">开始背诵</button>
        </div>
      </div>

      ${resumeStripHtml}
      ${onboardHtml}

      <div class="section-bar">
        <div class="section-bar-title">常用工具</div>
      </div>

      <div class="app-grid app-grid-2">
        ${gridCards
          .map(
            (c) => `
            <div class="app-card ${c.glow}" onclick="${c.action}">
              <div class="app-card-text">
                <div class="app-card-title">${esc(c.title)}</div>
                <div class="app-card-sub">${esc(c.sub)}</div>
              </div>
              <div class="app-card-art">${c.art}</div>
            </div>
          `
          )
          .join('')}
      </div>

      ${focusShortcutHtml}
    `;
  }

  function openHomeSub(viewName) {
    pushView(viewName);
  }

  function renderHomePlanView() {
    const plan = Store.getStudyPlan();
    const progress = Store.getProgress();
    const todayKey = Store.todayStr();
    const todayLog = (progress.dailyLog && progress.dailyLog[todayKey]) || { cards: 0, arena: 0, lessons: 0, total: 0 };
    const streak = Store.getStreakDays(progress);
    const last7 = Store.getLast7Days(progress);
    const maxBar = Math.max(1, ...last7.map((d) => d.total));
    const srsMap = progress.srsMap || {};
    const pct = (done, goal) => Math.min(100, Math.round((done / Math.max(1, goal)) * 100));

    const tasks = [
      { title: '实战背诵与复习', done: todayLog.cards, goal: plan.dailyCards, unit: '条', btnText: '去背诵', action: `MemoryApp.switchTab('practice')` },
      { title: '竞技记忆练内功', done: todayLog.arena, goal: plan.dailyArena, unit: '轮', btnText: '去训练', action: `MemoryApp.switchTab('arena')` },
      { title: '记忆法 / 学科图文课', done: todayLog.lessons, goal: plan.dailyLessons, unit: '讲', btnText: '去学课', action: `MemoryApp.switchTab('courses')` }
    ];

    const tasksHtml = tasks
      .map((t) => {
        const p = pct(t.done, t.goal);
        const doneFlag = t.done >= t.goal;
        return `
          <div class="task-row">
            <div style="flex:1">
              <div class="row">
                <strong style="font-size:14.5px">${esc(t.title)}</strong>
                <span style="font-size:12.5px;font-weight:600;color:${doneFlag ? 'var(--ok)' : 'var(--muted)'}">
                  ${t.done} / ${t.goal} ${t.unit}${doneFlag ? ' · 已达标' : ''}
                </span>
              </div>
              <div class="task-bar"><div class="task-bar-fill" style="width:${p}%;background:${doneFlag ? 'var(--ok)' : 'var(--primary)'}"></div></div>
            </div>
            <button class="btn ${doneFlag ? 'btn-outline' : 'btn-primary'} btn-sm" style="flex-shrink:0" onclick="${t.action}">${t.btnText}</button>
          </div>
        `;
      })
      .join('');

    const barsHtml = last7
      .map((d) => {
        const h = d.total > 0 ? Math.max(18, Math.round((d.total / maxBar) * 76)) : 8;
        return `
          <div class="bar-col">
            <div class="bar-num">${d.total > 0 ? d.total : ''}</div>
            <div class="bar-pillar ${d.isToday ? 'today' : ''}" style="height:${h}px"></div>
            <div class="bar-day">${d.isToday ? '今日' : d.label}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="hero hero-dark">
        <div class="row" style="margin-bottom:8px">
          <span class="tag" style="background:rgba(255,255,255,0.16);color:#fff">当前学习计划</span>
          <button class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff" onclick="MemoryApp.editStudyPlan()">调整计划</button>
        </div>
        <div class="hero-title">${esc(plan.goalName)}</div>
        <div class="hero-sub">每日目标：实战 ${plan.dailyCards} 条 · 竞技 ${plan.dailyArena} 轮 · 课程 ${plan.dailyLessons} 讲</div>
      </div>

      <div class="kpi-grid-4">
        <div class="kpi-box"><div class="kpi-num">${streak} 天</div><div class="kpi-label">连续学习</div></div>
        <div class="kpi-box"><div class="kpi-num">${(progress.completedLessonIds || []).length}</div><div class="kpi-label">已学课时</div></div>
        <div class="kpi-box"><div class="kpi-num">${Object.keys(srsMap).length}</div><div class="kpi-label">实战已测</div></div>
        <div class="kpi-box"><div class="kpi-num">${(progress.arenaRecords || []).length}</div><div class="kpi-label">竞技训练</div></div>
      </div>

      <div class="dash-grid">
        <div class="card">
          <div class="row" style="margin-bottom:12px">
            <div class="section-title" style="margin:0">今日学习任务</div>
            <span class="muted">今日活跃 ${todayLog.total} 次</span>
          </div>
          ${tasksHtml}
        </div>
        <div class="card">
          <div class="row" style="margin-bottom:4px">
            <div class="section-title" style="margin:0">近 7 天学习活跃</div>
            <span class="muted">按每日完成次数统计</span>
          </div>
          <div class="bar-chart">${barsHtml}</div>
        </div>
      </div>
    `;
  }

  function setReviewMode(mode) {
    const m = Store.setReviewMode(mode);
    toast(m === 'tiered' ? '已切换：强弱分级周规划模式' : '已切换：艾宾浩斯间隔曲线模式');
    render();
  }

  function toggleShortPlanOpen() {
    ui.shortPlanOpen = !ui.shortPlanOpen;
    render();
  }

  function toggleShortPlanDay(dayNum) {
    Store.toggleShortPlanDay(dayNum);
    render();
  }

  function editShortPlanGroup(slotNum) {
    const sp = Store.getShortPlan();
    const cur = (sp.groupNotes && sp.groupNotes[String(slotNum)]) || '';
    const circles = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
    const val = window.prompt(`填写第 ${circles[slotNum - 1] || slotNum} 组背诵内容（如：《出师表》第1段 / 民法合同编）：`, cur);
    if (val === null) return;
    Store.setShortPlanNote(slotNum, val);
    toast('已更新分组内容');
    render();
  }

  function resetShortPlanConfirm() {
    if (!window.confirm('确认重置 10 组短期滚动复习表，开始新一轮打卡吗？')) return;
    Store.resetShortPlan();
    toast('已重置为新一轮 10 组滚动复习');
    render();
  }

  function startTieredPractice(tier) {
    const focusKeys = Store.getFocusSubjects();
    const launch = () => {
      const pool = focusKeys.length
        ? PracticeData.filter((c) => focusKeys.includes(`${c.track}|${c.subject}`))
        : PracticeData;
      if (!pool.length) {
        toast('请先进入任意学科开始背诵');
        switchTab('practice');
        return;
      }
      const srsMap = Store.getProgress().srsMap || {};
      let picked = pool.filter((c) => SRS.getStrengthTier(srsMap[c.id]) === tier);
      if (!picked.length && tier === 'weak') {
        picked = pool.filter((c) => !srsMap[c.id]);
      }
      if (!picked.length) {
        toast('该强度分组暂无卡片，先去新学一组或切换其他强度吧');
        return;
      }
      ui.studyView = createStudySession(picked.slice(0, 40), 0);
      pushView('practiceStudy');
    };
    if (focusKeys.length && PracticeLoader) {
      const unloaded = focusKeys.filter((k) => {
        const [tr, su] = k.split('|');
        return !PracticeLoader.isSubjectLoaded(tr, su);
      });
      if (unloaded.length) {
        toast('正在按需加载主攻学科题库...');
        PracticeLoader.loadSubjects(unloaded).then(launch);
        return;
      }
    } else if (!PracticeData.length && PracticeLoader) {
      PracticeLoader.loadSubject('k12', '语文').then(launch);
      return;
    }
    launch();
  }

  function renderHomeReviewView() {
    const progress = Store.getProgress();
    const srsMap = progress.srsMap || {};
    const reviewMode = Store.getReviewMode();
    const focusKeys = Store.getFocusSubjects();
    const scopedPool = focusKeys.length
      ? PracticeData.filter((c) => focusKeys.includes(`${c.track}|${c.subject}`))
      : PracticeData;
    const now = Date.now();

    let dueNow = 0;
    let dueSoon = 0;
    let mastered = 0;
    let weakCnt = 0;
    let midCnt = 0;
    let highCnt = 0;
    const weakIds = [];
    let earliestFuture = Infinity;

    scopedPool.forEach((c) => {
      const st = srsMap[c.id];
      const tier = SRS.getStrengthTier(st);
      if (tier === 'weak') weakCnt += 1;
      else if (tier === 'mid') midCnt += 1;
      else if (tier === 'high') highCnt += 1;

      if (!st || SRS.isDue(st, now)) {
        dueNow += 1;
      } else {
        if (st.nextReviewAt < earliestFuture) earliestFuture = st.nextReviewAt;
        if (st.nextReviewAt - now <= 86400 * 1000) dueSoon += 1;
        if (st.level >= 3) mastered += 1;
      }
      if (st && st.wrongCount > 0) weakIds.push(c.id);
    });

    const nextHint =
      dueNow > 0
        ? `现在有 ${dueNow} 条知识点到期，建议立刻花 3 分钟巩固`
        : earliestFuture < Infinity
        ? `当前已全部复习完，下一次复习：${SRS.formatNext(earliestFuture, now)}`
        : '所有知识点已进入巩固周期';

    const modeTabsHtml = `
      <div class="seg-tabs seg-tabs-2" style="margin-bottom:14px">
        <button class="seg-tab ${reviewMode === 'ebbinghaus' ? 'active' : ''}" onclick="MemoryApp.setReviewMode('ebbinghaus')">艾宾浩斯曲线</button>
        <button class="seg-tab ${reviewMode === 'tiered' ? 'active' : ''}" onclick="MemoryApp.setReviewMode('tiered')">强弱分级规划</button>
      </div>
    `;

    if (reviewMode === 'ebbinghaus') {
      return `
        <div class="course-reading-wrap">
          ${modeTabsHtml}
          <div class="card">
            <div class="row" style="margin-bottom:12px">
              <div class="section-title" style="margin:0">艾宾浩斯间隔曲线</div>
              <span class="tag">${dueNow > 0 ? '有到期' : '已清零'}</span>
            </div>
            <div class="review-pill-row">
              <div class="review-pill">
                <div class="review-pill-val" style="color:${dueNow > 0 ? 'var(--primary)' : 'var(--ok)'}">${dueNow}</div>
                <div class="muted">现在到期</div>
              </div>
              <div class="review-pill">
                <div class="review-pill-val">${dueSoon}</div>
                <div class="muted">24小时内</div>
              </div>
              <div class="review-pill">
                <div class="review-pill-val" style="color:var(--ok)">${mastered}</div>
                <div class="muted">长时稳固</div>
              </div>
            </div>
            <div class="muted" style="margin-bottom:14px">${esc(nextHint)}<br/>间隔阶梯：1天 → 2天 → 4天 → 7天 → 15天 → 30天</div>
            <div class="action-bar-center">
              <button class="btn btn-primary" onclick="MemoryApp.startAllDuePractice()">立刻复习到期</button>
              ${
                weakIds.length > 0
                  ? `<button class="btn btn-outline" onclick="MemoryApp.startWeakPractice()">薄弱回炉 (${weakIds.length})</button>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    }

    // 模式二：强弱分级周规划 + 短期 10 组滚动复习表（完整融合《复习规划.xls》）
    const todayTask = SRS.getTodayWeeklyTask(now);
    const sp = Store.getShortPlan();
    const doneSet = new Set(sp.doneDays || []);
    const circles = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

    const weekStripHtml = SRS.WEEKLY_PLAN.map((d) => {
      const isToday = d.day === todayTask.day;
      return `
        <div class="week-cell ${isToday ? 'today' : ''} tier-${d.tier}">
          <div class="week-cell-day">${d.label}</div>
          <div class="week-cell-tag">${d.tag}</div>
        </div>
      `;
    }).join('');

    const rollingGridHtml = SRS.SHORT_ROLLING_PLAN.map((item) => {
      const done = doneSet.has(item.day);
      return `
        <button class="roll-cell ${done ? 'done' : ''}" onclick="MemoryApp.toggleShortPlanDay(${item.day})">
          <div class="roll-day">第 ${item.day} 天 ${done ? '✓' : ''}</div>
          <div class="roll-line">新学 <b>${item.learn}</b></div>
          <div class="roll-line">复习 <b>${item.review}</b></div>
        </button>
      `;
    }).join('');

    const slotsHtml = circles
      .map((sym, idx) => {
        const note = (sp.groupNotes && sp.groupNotes[String(idx + 1)]) || '';
        return `
          <button class="slot-pill ${note ? 'filled' : ''}" onclick="MemoryApp.editShortPlanGroup(${idx + 1})">
            <b>${sym}</b>
            <span>${note ? esc(note) : '点击填写本组内容'}</span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="course-reading-wrap">
        ${modeTabsHtml}

        <div class="card" style="margin-bottom:12px">
          <div class="row" style="margin-bottom:10px">
            <div class="section-title" style="margin:0">长期复习表 · 三强度周规划</div>
            <span class="tag tag-green">今日：${todayTask.label}</span>
          </div>
          <div class="muted" style="font-size:12px;margin-bottom:12px">因材施教不盲目刷题：弱强度每周 4 次（一三四六），中强度每周 2 次（二五），高强度周日总结抽查。</div>

          <div class="week-strip">${weekStripHtml}</div>

          <div class="tier-grid">
            <button class="tier-box tier-weak" onclick="MemoryApp.startTieredPractice('weak')">
              <div class="tier-num">${weakCnt}</div>
              <div class="tier-name">弱强度</div>
              <div class="tier-sub">无印象 · 4次/周</div>
            </button>
            <button class="tier-box tier-mid" onclick="MemoryApp.startTieredPractice('mid')">
              <div class="tier-num">${midCnt}</div>
              <div class="tier-name">中强度</div>
              <div class="tier-sub">提醒3次 · 2次/周</div>
            </button>
            <button class="tier-box tier-high" onclick="MemoryApp.startTieredPractice('high')">
              <div class="tier-num">${highCnt}</div>
              <div class="tier-name">高强度</div>
              <div class="tier-sub">提醒1次 · 抽查</div>
            </button>
          </div>

          <button class="btn btn-primary" style="margin-top:14px" onclick="MemoryApp.startTieredPractice('${todayTask.tier}')">
            按今日规划开练（${todayTask.label} · ${todayTask.desc}）
          </button>
        </div>

        <div class="fold-card">
          <div class="fold-card-head" onclick="MemoryApp.toggleShortPlanOpen()">
            <div>
              <div class="fold-card-title">短期复习表 · ①–⑩ 滚动打卡（${doneSet.size}/10 天）</div>
              <div class="muted" style="font-size:11.5px">把新内容拆成 10 组，按 10 天滚雪球式强化巩固</div>
            </div>
            <span class="prac-arrow">${ui.shortPlanOpen ? '▾' : '▸'}</span>
          </div>
          ${
            ui.shortPlanOpen
              ? `
                <div class="fold-card-body">
                  <div class="roll-grid">${rollingGridHtml}</div>
                  <div class="row" style="margin:12px 0 8px">
                    <span class="muted" style="font-size:12px;font-weight:700">①–⑩ 分组内容备注（点击可编辑）</span>
                    <button class="btn btn-outline btn-sm" onclick="MemoryApp.resetShortPlanConfirm()">重置新一轮</button>
                  </div>
                  <div class="slot-grid">${slotsHtml}</div>
                </div>
              `
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderHomeFocusView() {
    const fMin = String(Math.floor(focusState.remainingSec / 60)).padStart(2, '0');
    const fSec = String(focusState.remainingSec % 60).padStart(2, '0');
    return `
      <div class="card" style="text-align:center;padding:32px 20px">
        <div class="muted" style="margin-bottom:14px">选择专注时长，一鼓作气完成本轮背诵</div>
        <div style="display:flex;justify-content:center;gap:10px;margin-bottom:24px">
          ${[5, 15, 25]
            .map(
              (m) =>
                `<button class="chip ${focusState.minutes === m ? 'active' : ''}" onclick="MemoryApp.setFocusMin(${m})">${m} 分钟</button>`
            )
            .join('')}
        </div>
        <div id="focus-clock" class="focus-display" style="font-size:52px;margin-bottom:26px">${fMin}:${fSec}</div>
        <div class="row" style="max-width:300px;margin:0 auto">
          <button class="btn btn-primary" style="flex:1" onclick="MemoryApp.toggleFocusTimer()">${focusState.running ? '暂停' : '开始专注'}</button>
          <button class="btn btn-outline" style="flex:1" onclick="MemoryApp.resetFocusTimer()">重置</button>
        </div>
      </div>
    `;
  }

  function editStudyPlan() {
    const cur = Store.getStudyPlan();
    const goal = window.prompt('输入你当前阶段的学习目标（如：初中历史必背 / 考研政治）：', cur.goalName);
    if (goal === null) return;
    const cards = window.prompt('每日实战背诵目标（条）：', String(cur.dailyCards));
    if (cards === null) return;
    const arena = window.prompt('每日竞技内功训练目标（轮）：', String(cur.dailyArena));
    if (arena === null) return;
    Store.saveStudyPlan({
      goalName: goal.trim() || cur.goalName,
      dailyCards: Math.max(1, Number(cards) || cur.dailyCards),
      dailyArena: Math.max(1, Number(arena) || cur.dailyArena),
      dailyLessons: cur.dailyLessons || 1
    });
    toast('学习计划已更新');
    render();
  }

  function startWeakPractice() {
    const srsMap = Store.getProgress().srsMap || {};
    const weakCards = PracticeData.filter((c) => srsMap[c.id] && srsMap[c.id].wrongCount > 0);
    if (!weakCards.length) {
      toast('目前没有错题薄弱项');
      return;
    }
    ui.studyView = {
      cards: weakCards,
      idx: 0,
      step: 'learn',
      chosen: '',
      answered: false,
      isRight: false,
      nextLabel: ''
    };
    pushView('practiceStudy');
  }

  function setFocusMin(m) {
    if (timers.focus) {
      clearInterval(timers.focus);
      timers.focus = null;
    }
    focusState.minutes = m;
    focusState.remainingSec = m * 60;
    focusState.running = false;
    render();
  }

  function toggleFocusTimer() {
    if (focusState.running) {
      clearInterval(timers.focus);
      timers.focus = null;
      focusState.running = false;
      render();
      return;
    }
    if (focusState.remainingSec <= 0) focusState.remainingSec = focusState.minutes * 60;
    focusState.running = true;
    timers.focus = setInterval(() => {
      focusState.remainingSec -= 1;
      if (focusState.remainingSec <= 0) {
        clearInterval(timers.focus);
        timers.focus = null;
        focusState.running = false;
        focusState.remainingSec = 0;
        toast('本轮专注背诵完成，干得漂亮！');
        render();
        return;
      }
      const el = document.getElementById('focus-clock');
      if (el) {
        const mm = String(Math.floor(focusState.remainingSec / 60)).padStart(2, '0');
        const ss = String(focusState.remainingSec % 60).padStart(2, '0');
        el.textContent = `${mm}:${ss}`;
      }
    }, 1000);
    render();
  }

  function resetFocusTimer() {
    setFocusMin(focusState.minutes);
  }

  /* ==================== 1. 课程模块（按人生轨迹 · 商业 App 彩色图标卡） ==================== */
  function setCourseSeg(seg) {
    ui.courseSeg = seg || 'method';
    render();
  }

  function renderCoursesHome() {
    const stages = CoursesData.stages || [];
    const stageVisual = {
      method: { glow: 'glow-blue', art: ART.book },
      primary: { glow: 'glow-green', art: ART.grad },
      junior: { glow: 'glow-teal', art: ART.grad },
      senior: { glow: 'glow-blue', art: ART.grad },
      college: { glow: 'glow-purple', art: ART.calendar },
      kaoyan: { glow: 'glow-amber', art: ART.bolt },
      kaogong: { glow: 'glow-pink', art: ART.clock },
      certs: { glow: 'glow-indigo', art: ART.bulb },
      custom: { glow: 'glow-yellow', art: ART.spark }
    };

    const segMap = {
      method: ['method', 'custom'],
      k12: ['primary', 'junior', 'senior'],
      adult: ['college', 'kaoyan', 'kaogong', 'certs']
    };
    const keys = segMap[ui.courseSeg] || segMap.method;
    const list = stages.filter((s) => keys.includes(s.key));

    const cardsHtml = list
      .map((item) => {
        const vis = stageVisual[item.key] || { glow: 'glow-blue', art: ART.book };
        const clickFn = item.isCustomEntry
          ? `MemoryApp.openCourseCustom()`
          : `MemoryApp.openCourseStage('${item.key}')`;
        return `
          <div class="app-card ${vis.glow}" onclick="${clickFn}">
            <div class="app-card-text">
              <div class="app-card-title">${esc(item.title)}</div>
              <div class="app-card-sub">${esc(item.sub)}</div>
            </div>
            <div class="app-card-art">${vis.art}</div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="seg-tabs" style="margin-bottom:14px">
        <button class="seg-tab ${ui.courseSeg === 'method' ? 'active' : ''}" onclick="MemoryApp.setCourseSeg('method')">心法与定制</button>
        <button class="seg-tab ${ui.courseSeg === 'k12' ? 'active' : ''}" onclick="MemoryApp.setCourseSeg('k12')">中小学成长</button>
        <button class="seg-tab ${ui.courseSeg === 'adult' ? 'active' : ''}" onclick="MemoryApp.setCourseSeg('adult')">大学与考证</button>
      </div>
      <div class="${gridClassFor(list.length)}">
        ${cardsHtml}
      </div>
    `;
  }

  function openCourseStage(stageKey) {
    const stage = (CoursesData.stages || []).find((s) => s.key === stageKey);
    if (!stage) return;
    ui.courseStageKey = stageKey;
    if (stage.subjects && stage.subjects.length === 1) {
      ui.courseSubjectKey = stage.subjects[0].key;
      ui.courseCategoryTitle = stage.title;
      pushView('courseList');
      return;
    }
    pushView('courseStage');
  }

  function renderCourseStage() {
    const stage = (CoursesData.stages || []).find((s) => s.key === ui.courseStageKey);
    if (!stage) return '<div class="card">阶段不存在</div>';

    const tiles = (stage.subjects || [])
      .map((sub) => {
        const cnt = CoursesData.courses.filter((c) => c.subjectKey === sub.key).length;
        const statusText = cnt > 0 ? `${cnt} 门已上架` : sub.sub;
        return `
          <div class="tile ${cnt > 0 ? 'tint-blue' : 'tint-slate'}" onclick="MemoryApp.openCourseSubject('${sub.key}', '${esc(stage.title)} · ${esc(sub.name)}')">
            <div class="row" style="margin-bottom:10px">
              <div class="tile-icon" style="margin-bottom:0;width:34px;height:34px">${ICONS[stage.icon] || ICONS.book}</div>
              ${cnt > 0 ? '<span class="tag tag-green" style="margin-right:0">可学</span>' : ''}
            </div>
            <div>
              <div class="tile-title" style="font-size:15px">${esc(sub.name)}</div>
              <div class="tile-sub">${esc(statusText)}</div>
            </div>
          </div>
        `;
      })
      .join('');

    return `
      <div class="page-lead">${esc(stage.sub)} · 选择要记忆的科目</div>
      <div class="tile-grid">${tiles}</div>
      <div class="card" style="margin-top:14px">
        <div class="row">
          <div>
            <div style="font-weight:700;font-size:14.5px">没找到你想背的细分教材？</div>
            <div class="muted">支持提交专属资料，定制记忆法拆解与题库</div>
          </div>
          <button class="btn btn-outline btn-sm" style="flex-shrink:0" onclick="MemoryApp.openCourseCustom()">去定制</button>
        </div>
      </div>
    `;
  }

  function openCourseSubject(subjectKey, title) {
    ui.courseSubjectKey = subjectKey;
    ui.courseCategoryTitle = title;
    pushView('courseList');
  }

  function openCourseCustom() {
    pushView('courseCustom');
  }

  function renderCourseCustom() {
    return `
      <div class="hero hero-dark">
        <div class="tag" style="background:rgba(255,255,255,0.16);color:#fff;margin-bottom:8px">专属定制服务</div>
        <div class="hero-title">课程内容助记定制</div>
        <div class="hero-sub">把你难背的专业书、考纲、冷门证书或演讲稿交给我们，定制专属记忆法拆解图文 + 配套客观训练题库。</div>
      </div>

      <div class="group-label">定制三步流程</div>
      <div class="card">
        <div class="phase-row"><strong>01. 提交背诵范围</strong><div class="muted" style="margin-top:3px">告知科目、考证名称、教材版本或具体要背的文字量</div></div>
        <div class="phase-row"><strong>02. 记忆法拆解与建库</strong><div class="muted" style="margin-top:3px">由实战老师定制图像/谐音/宫殿拆解方案，并导入客观检测题库</div></div>
        <div class="phase-row" style="margin-bottom:0"><strong>03. 交付学习或真人带背</strong><div class="muted" style="margin-top:3px">交付专属资源包自主刷题复习，也可叠加社群真人带背与复习计划</div></div>
      </div>

      <div class="group-label">快速生成定制需求单</div>
      <div class="card">
        <div style="margin-bottom:10px">
          <div class="muted" style="margin-bottom:4px">所在阶段 / 考试类型</div>
          <input id="custom-stage" class="input" placeholder="如：初中历史 / 考研政治 / 中医方剂 / 某专业课" />
        </div>
        <div style="margin-bottom:10px">
          <div class="muted" style="margin-bottom:4px">想定制助记的具体内容与数量</div>
          <textarea id="custom-desc" class="textarea" placeholder="例如：需要背诵 80 首古诗或 150 个中药方剂，希望在 30 天内掌握"></textarea>
        </div>
        <button class="btn btn-primary" onclick="MemoryApp.copyCustomRequest()">一键复制需求单（发微信对接）</button>
      </div>
    `;
  }

  function copyCustomRequest() {
    const st = (document.getElementById('custom-stage') || {}).value || '';
    const desc = (document.getElementById('custom-desc') || {}).value || '';
    if (!st.trim() && !desc.trim()) {
      toast('请先填写需要定制的科目或内容');
      return;
    }
    const text = `【记忆法课程助记定制需求】\n阶段/考种：${st.trim() || '待定'}\n定制内容：${desc.trim() || '待沟通'}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => toast('需求单已复制，直接粘贴发微信即可'),
        () => window.prompt('请长按复制下方需求单：', text)
      );
    } else {
      window.prompt('请长按复制下方需求单：', text);
    }
  }

  function renderCourseList() {
    const progress = Store.getProgress();
    const list = CoursesData.courses
      .filter((c) => c.status === 'published' && c.subjectKey === ui.courseSubjectKey)
      .sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

    if (!list.length) {
      return `
        <div class="card" style="text-align:center;padding:34px 18px">
          <div style="font-weight:700;font-size:16px;margin-bottom:6px">${esc(ui.courseCategoryTitle)} · 内容筹备中</div>
          <div class="muted" style="margin-bottom:18px">该科目资源包与图文拆解课正在陆续上架中；如果急需背诵，可直接预约专属助记定制。</div>
          <button class="btn btn-primary" onclick="MemoryApp.openCourseCustom()">预约本科目助记定制</button>
        </div>
      `;
    }

    return list
      .map((c) => {
        const unlocked = Store.hasAccess(c, progress);
        const badge = unlocked
          ? '<span class="tag tag-green">已解锁</span>'
          : `<span class="tag tag-gold">¥${c.priceYuan} · 试读</span>`;
        return `
          <div class="card" style="cursor:pointer" onclick="MemoryApp.openCourse('${c.id}')">
            <div class="row" style="margin-bottom:6px">
              <span class="tag">${esc(c.category)}</span>
              ${badge}
            </div>
            <div style="font-size:16px;font-weight:700;margin-bottom:4px">${esc(c.title)}</div>
            <div class="muted">${esc(c.subtitle)}</div>
          </div>
        `;
      })
      .join('');
  }

  function openCourse(courseId) {
    const course = CoursesData.courses.find((c) => c.id === courseId);
    const lessons = CoursesData.lessons
      .filter((l) => l.courseId === courseId)
      .sort((a, b) => a.order - b.order);
    ui.courseView = { course, lessons, activeIdx: 0, quizAnswers: {}, dirOpen: lessons.length <= 5 };
    pushView('courseDetail');
  }

  function toggleCourseDir() {
    if (!ui.courseView) return;
    ui.courseView.dirOpen = !ui.courseView.dirOpen;
    render();
  }

  function renderCourseDetail() {
    const v = ui.courseView;
    if (!v || !v.course) return '<div class="card">课程不存在</div>';
    const progress = Store.getProgress();
    const unlocked = Store.hasAccess(v.course, progress);
    const current = v.lessons[v.activeIdx];
    const canRead = current && (current.isFree || unlocked);

    const dirHtml = v.lessons
      .map((l, idx) => {
        const done = (progress.completedLessonIds || []).includes(l.id);
        const statusTag = done
          ? '<span class="tag tag-green">已学</span>'
          : l.isFree || unlocked
          ? '<span class="tag">可读</span>'
          : '<span class="tag tag-gold">需解锁</span>';
        const activeStyle =
          idx === v.activeIdx ? 'background:#EFF6FF;border:1px solid #93C5FD;' : 'background:#F8FAFC;';
        return `
          <div class="row" style="padding:10px 12px;border-radius:10px;margin-bottom:8px;cursor:pointer;${activeStyle}" onclick="MemoryApp.selectLesson(${idx})">
            <div style="font-size:14px">${esc(l.title)}</div>
            <div style="flex-shrink:0">${statusTag}</div>
          </div>
        `;
      })
      .join('');

    let bodyHtml = '';
    if (!canRead) {
      bodyHtml = `
        <div style="text-align:center;padding:24px 8px">
          <div style="font-size:16px;font-weight:700;margin-bottom:8px">本讲为完整专栏内容</div>
          <div class="muted" style="margin-bottom:18px">当前为独立网站体验版，可前往「我的 → 兑换码激活」输入测试码 VIP2026 免费解锁体验全部章节。</div>
          <button class="btn btn-accent" onclick="MemoryApp.switchTab('mine')">前往兑换码解锁</button>
        </div>
      `;
    } else {
      const blocksHtml = (current.blocks || [])
        .map((b) => {
          if (b.type === 'heading') {
            return `<h4 class="lesson-h">${esc(b.content)}</h4>`;
          }
          if (b.type === 'case') {
            return `<div class="lesson-case">${b.title ? `<div class="lesson-case-title">${esc(b.title)}</div>` : ''}<div class="lesson-case-body">${esc(b.content)}</div></div>`;
          }
          if (b.type === 'tip') {
            return `<div class="tip-box"><div style="font-weight:700;margin-bottom:4px">核心口诀 / 要点</div><div style="white-space:pre-line;line-height:1.75">${esc(b.content)}</div></div>`;
          }
          if (b.type === 'image') {
            return `<div style="margin:12px 0;text-align:center"><img src="${esc(b.content)}" style="max-width:100%;border-radius:10px" /></div>`;
          }
          return `<p class="lesson-para">${esc(b.content)}</p>`;
        })
        .join('');

      const quizHtml =
        current.quiz && current.quiz.length
          ? `
          <div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border)">
            <div class="section-title" style="color:var(--primary)">随堂客观检验</div>
            ${current.quiz
              .map((q, qIdx) => {
                const chosen = v.quizAnswers[qIdx];
                const opts = q.options
                  .map((o, oIdx) => {
                    let cls = '';
                    if (chosen !== undefined) {
                      if (oIdx === q.answerIndex) cls = 'opt-right';
                      else if (oIdx === chosen) cls = 'opt-wrong';
                    }
                    return `<div class="opt-item ${cls}" onclick="MemoryApp.answerLessonQuiz(${qIdx}, ${oIdx})">${esc(o)}</div>`;
                  })
                  .join('');
                const exp =
                  chosen !== undefined
                    ? `<div class="muted" style="background:#F1F5F9;padding:10px 12px;border-radius:8px;margin-top:6px">${chosen === q.answerIndex ? '回答正确。' : '回答有误。'}${esc(q.explanation)}</div>`
                    : '';
                return `<div style="margin-bottom:14px"><div style="font-weight:600;margin-bottom:10px">${qIdx + 1}. ${esc(q.prompt)}</div>${opts}${exp}</div>`;
              })
              .join('')}
          </div>`
          : '';

      const done = (progress.completedLessonIds || []).includes(current.id);
      const hasPrev = v.activeIdx > 0;
      const hasNext = v.activeIdx + 1 < v.lessons.length;
      bodyHtml = `
        ${blocksHtml}
        ${quizHtml}
        <button class="btn btn-primary" style="margin-top:16px" onclick="MemoryApp.markLessonDone('${current.id}')">
          ${done ? '本讲已完成' : '标记本讲已学完'}
        </button>
        ${
          v.lessons.length > 1
            ? `
              <div class="lesson-nav-bar">
                <button class="btn btn-outline btn-sm" ${hasPrev ? `onclick="MemoryApp.selectLesson(${v.activeIdx - 1})"` : 'disabled style="opacity:0.45"'}>← 上一讲</button>
                <span class="muted" style="font-size:12px">${v.activeIdx + 1} / ${v.lessons.length}</span>
                <button class="btn btn-outline btn-sm" ${hasNext ? `onclick="MemoryApp.selectLesson(${v.activeIdx + 1})"` : 'disabled style="opacity:0.45"'}>下一讲 →</button>
              </div>
            `
            : ''
        }
      `;
    }

    const doneCount = v.lessons.filter((l) => (progress.completedLessonIds || []).includes(l.id)).length;
    const isDirOpen = v.dirOpen !== false;

    return `
      <div class="course-reading-wrap">
        <div class="card">
          <span class="tag">${esc(v.course.category)}</span>
          <div style="font-size:17px;font-weight:700;margin:8px 0 4px">${esc(v.course.title)}</div>
          <div class="muted">${esc(v.course.subtitle)}</div>
        </div>
        <div class="fold-card" style="margin-bottom:12px">
          <div class="fold-card-head" onclick="MemoryApp.toggleCourseDir()">
            <div>
              <div class="fold-card-title">课程目录（共 ${v.lessons.length} 讲 · 已学 ${doneCount} 讲）</div>
              <div class="muted" style="font-size:11.5px">当前：${esc(current ? current.title : '')}</div>
            </div>
            <span class="prac-arrow">${isDirOpen ? '▾' : '▸'}</span>
          </div>
          ${isDirOpen ? `<div class="fold-card-body">${dirHtml}</div>` : ''}
        </div>
        <div class="card">
          <div class="section-title">${esc(current ? current.title : '')}</div>
          ${bodyHtml}
        </div>
      </div>
    `;
  }

  function selectLesson(idx) {
    if (!ui.courseView) return;
    ui.courseView.activeIdx = idx;
    ui.courseView.quizAnswers = {};
    if (ui.courseView.lessons.length > 5) ui.courseView.dirOpen = false;
    render();
    if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0);
  }

  function answerLessonQuiz(qIdx, oIdx) {
    if (!ui.courseView || ui.courseView.quizAnswers[qIdx] !== undefined) return;
    ui.courseView.quizAnswers[qIdx] = oIdx;
    render();
  }

  function markLessonDone(lessonId) {
    const p = Store.getProgress();
    const set = new Set(p.completedLessonIds || []);
    set.add(lessonId);
    p.completedLessonIds = Array.from(set);
    Store.saveProgress(p);
    Store.logActivity('lessons', 1);
    toast('已记录本讲学习进度');
    render();
  }

  /* ==================== 2. 竞技模块（WMC 全 10 项 + 基本功速训） ==================== */
  function setArenaSeg(seg) {
    ui.arenaSeg = seg || 'classic';
    render();
  }

  function toggleArenaRecords() {
    ui.arenaRecordsOpen = !ui.arenaRecordsOpen;
    render();
  }

  function renderArenaHome() {
    return Arena.renderArenaHome({
      Store,
      ART,
      esc,
      arenaSeg: ui.arenaSeg,
      showRecords: ui.arenaRecordsOpen
    });
  }

  function startArena(eventKey) {
    clearTimers();
    ui.arena = Arena.createArenaState(eventKey);
    pushView('arenaTrain');
  }

  function renderArenaTrain() {
    return Arena.renderArenaTrain(ui.arena, { esc });
  }

  function setArenaSize(n) {
    if (!ui.arena) return;
    ui.arena.targetSize = n;
    render();
  }

  function setArenaOpt(key, val) {
    if (!ui.arena) return;
    ui.arena[key] = val;
    render();
  }

  function toggleArenaHint(val) {
    if (!ui.arena) return;
    ui.arena.showHint = Boolean(val);
    render();
  }

  function beginMemorize() {
    clearTimers();
    if (!ui.arena) return;
    Arena.beginMemorize(ui.arena, timers, render);
  }

  function enterRecall() {
    clearTimers();
    if (!ui.arena) return;
    Arena.enterRecall(ui.arena, render);
  }

  function toggleArenaRowDone(rowIdx) {
    if (!ui.arena) return;
    ui.arena.doneRows[rowIdx] = !ui.arena.doneRows[rowIdx];
    render();
  }

  function setArenaPage(pageIdx) {
    if (!ui.arena) return;
    ui.arena.pageIdx = Math.max(0, pageIdx);
    render();
  }

  function setArenaDeck(deckIdx) {
    if (!ui.arena) return;
    ui.arena.activeDeckIdx = Math.max(0, deckIdx);
    ui.arena.cardCursor = 0;
    render();
  }

  function flipArenaCard(delta) {
    const a = ui.arena;
    if (!a) return;
    const cards = a.eventKey === 'marathon_cards' ? a.targetDecks[a.activeDeckIdx] || [] : a.targetCards;
    if (!cards.length) return;
    const step = a.cardStep || 1;
    let next = (a.cardCursor || 0) + delta * step;
    if (next >= cards.length) next = 0;
    if (next < 0) next = 0;
    a.cardCursor = next;
    render();
  }

  function setSuit(code) {
    if (!ui.arena) return;
    ui.arena.activeSuit = code;
    render();
  }

  function pickCard(key) {
    const a = ui.arena;
    if (!a) return;
    const isMarathon = a.eventKey === 'marathon_cards';
    const list = isMarathon ? (a.recallDecks[a.activeDeckIdx] || (a.recallDecks[a.activeDeckIdx] = [])) : a.recallCards;
    const limit = isMarathon ? 52 : a.targetCards.length;
    if (list.length >= limit) return;
    if (list.some((c) => c.key === key)) return;
    const card = Codes.POKER_DECK.find((c) => c.key === key);
    if (card) {
      list.push(card);
      render();
    }
  }

  function removeCard(idx) {
    const a = ui.arena;
    if (!a) return;
    const list = a.eventKey === 'marathon_cards' ? a.recallDecks[a.activeDeckIdx] || [] : a.recallCards;
    list.splice(idx, 1);
    render();
  }

  function arenaBinInput(bit) {
    const a = ui.arena;
    if (!a || a.phase !== 'recall' || a.eventKey !== 'binary_digits') return;
    const clean = (a.recallText || '').replace(/[^01]/g, '');
    if (clean.length >= a.targetBinary.length) return;
    a.recallText = clean + String(bit);
    render();
  }

  function arenaBinBackspace() {
    const a = ui.arena;
    if (!a || a.phase !== 'recall' || a.eventKey !== 'binary_digits') return;
    a.recallText = (a.recallText || '').slice(0, -1);
    render();
  }

  function arenaBinClear() {
    const a = ui.arena;
    if (!a || a.phase !== 'recall' || a.eventKey !== 'binary_digits') return;
    a.recallText = '';
    render();
  }

  function pickAbstractOrder(rowIdx, itemId) {
    const a = ui.arena;
    if (!a || a.phase !== 'recall' || a.eventKey !== 'abstract_images') return;
    const row = a.recallAbstractRows.find((r) => r.rowIdx === rowIdx);
    if (!row) return;
    if (row.picks[itemId]) {
      delete row.picks[itemId];
    } else {
      const used = new Set(Object.values(row.picks));
      for (let n = 1; n <= 5; n++) {
        if (!used.has(n)) {
          row.picks[itemId] = n;
          break;
        }
      }
    }
    render();
  }

  function answerArenaDrill(optText) {
    if (!ui.arena) return;
    Arena.answerDrill(ui.arena, optText, Store, clearTimers, render);
  }

  function submitRecall() {
    if (!ui.arena) return;
    Arena.submitRecall(ui.arena, Store, render);
  }

  function resetArena() {
    clearTimers();
    if (!ui.arena) return;
    ui.arena.phase = 'setup';
    render();
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('keydown', function (ev) {
      if (!ui.arena || ui.arena.phase !== 'recall' || ui.arena.eventKey !== 'binary_digits') return;
      if (ev.key === '0' || ev.key === '1') {
        ev.preventDefault();
        arenaBinInput(ev.key);
      } else if (ev.key === 'Backspace') {
        ev.preventDefault();
        arenaBinBackspace();
      }
    });
  }

  /* ==================== 编码库与记忆宫殿 ==================== */
  function openCodes() {
    ui.codeTab = 'number';
    ui.codeSearch = '';
    pushView('codes');
  }

  const flippedPokerSet = new Set();

  function renderCodesView() {
    const kw = ui.codeSearch.trim().toLowerCase();
    if (ui.codeTab === 'number') {
      const list = Object.keys(Codes.DEFAULT_NUMBER_CODES)
        .sort()
        .map((k) => ({
          key: k,
          label: k,
          word: Codes.DEFAULT_NUMBER_CODES[k].word,
          img: `./img/num/${k}.webp?v=41`
        }))
        .filter((x) => !kw || x.label.includes(kw) || x.word.toLowerCase().includes(kw));

      return `
        <div class="card">
          <div class="chip-row">
            <button class="chip active" onclick="MemoryApp.setCodeTab('number')">00–99 数字编码</button>
            <button class="chip" onclick="MemoryApp.setCodeTab('card')">52 张扑克编码</button>
          </div>
          <input class="input" value="${esc(ui.codeSearch)}" placeholder="搜索编码或图像词（如 14、钥匙、03、大山）" oninput="MemoryApp.setCodeSearch(this.value)" />
          <div class="muted" style="margin-top:8px">点击任意数字编码图片即可放大查看。</div>
        </div>
        <div class="code-grid">
          ${list
            .map(
              (x) =>
                `<div class="code-cell" onclick="MemoryApp.openCodeZoom('number', '${x.key}')"><img class="code-thumb" src="${x.img}" alt="${esc(x.word)}" loading="lazy" /><div class="code-key">${esc(x.label)}</div><div class="code-word">${esc(x.word)}</div></div>`
            )
            .join('')}
        </div>
      `;
    }

    const list = Codes.POKER_DECK.map((c) => {
      const cardCode = Codes.DEFAULT_CARD_CODES[c.key] || {};
      return {
        seq: c.seq,
        key: c.key,
        label: `${c.symbol}${c.rank}`,
        numCode: c.numCode || '',
        isRed: c.isRed,
        word: cardCode.word || '',
        faceImg: `${c.faceImg}?v=41`,
        backImg: `${cardCode.img}?v=41`,
        search: `${c.seq} ${c.suitName}${c.rank} ${c.symbol}${c.rank} ${c.numCode || ''} ${cardCode.word || ''}`.toLowerCase()
      };
    }).filter((x) => !kw || x.search.includes(kw));

    const allFlipped = list.length > 0 && list.every((x) => flippedPokerSet.has(x.key));

    return `
      <div class="card">
        <div class="chip-row">
          <button class="chip" onclick="MemoryApp.setCodeTab('number')">00–99 数字编码</button>
          <button class="chip active" onclick="MemoryApp.setCodeTab('card')">52 张扑克编码</button>
        </div>
        <input class="input" value="${esc(ui.codeSearch)}" placeholder="搜索序号、花色或编码词（如 1、黑桃A、71、奇异果）" oninput="MemoryApp.setCodeSearch(this.value)" />
        <div class="row" style="margin-top:10px;gap:8px;align-items:center">
          <div class="muted" style="margin:0;flex:1">单击扑克牌放大查看，双击翻面查看对应数字编码。</div>
          <button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleAllPokerFlip()">${allFlipped ? '全部翻回正面' : '全部翻到背面'}</button>
        </div>
      </div>
      <div class="poker-code-grid">
        ${list
          .map((x) => {
            const isFlipped = flippedPokerSet.has(x.key);
            return `
              <div class="poker-flip-card ${isFlipped ? 'flipped' : ''}" data-card-key="${x.key}" onclick="MemoryApp.handlePokerCardTap('${x.key}', this)">
                <div class="poker-flip-inner">
                  <div class="poker-flip-front">
                    <span class="poker-seq-badge">${esc(x.numCode)}</span>
                    <img class="poker-face-img" src="${x.faceImg}" alt="${esc(x.label)}" loading="lazy" />
                  </div>
                  <div class="poker-flip-back">
                    <div class="poker-back-top">
                      <span class="poker-back-seq">${esc(x.numCode)}</span>
                      <span class="poker-back-suit ${x.isRed ? 'red' : ''}">${esc(x.label)}</span>
                    </div>
                    <img class="poker-back-thumb" src="${x.backImg}" alt="${esc(x.word)}" loading="lazy" />
                    <div class="poker-back-code">${esc(x.numCode)}</div>
                    <div class="poker-back-word">${esc(x.word)}</div>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  let pokerTapTimer = null;
  let pokerLastTapKey = null;
  let pokerLastTapAt = 0;

  function handlePokerCardTap(key, el) {
    const now = Date.now();
    if (pokerLastTapKey === key && now - pokerLastTapAt < 280) {
      if (pokerTapTimer) {
        clearTimeout(pokerTapTimer);
        pokerTapTimer = null;
      }
      pokerLastTapKey = null;
      pokerLastTapAt = 0;
      togglePokerFlip(key, el);
      return;
    }
    pokerLastTapKey = key;
    pokerLastTapAt = now;
    if (pokerTapTimer) clearTimeout(pokerTapTimer);
    pokerTapTimer = setTimeout(() => {
      pokerTapTimer = null;
      pokerLastTapKey = null;
      const isFlipped = flippedPokerSet.has(key);
      openCodeZoom(isFlipped ? 'card' : 'cardFace', key);
    }, 260);
  }

  function togglePokerFlip(key, el) {
    if (flippedPokerSet.has(key)) {
      flippedPokerSet.delete(key);
      if (el) el.classList.remove('flipped');
    } else {
      flippedPokerSet.add(key);
      if (el) el.classList.add('flipped');
    }
  }

  function toggleAllPokerFlip() {
    const allFlipped = Codes.POKER_DECK.every((c) => flippedPokerSet.has(c.key));
    if (allFlipped) {
      flippedPokerSet.clear();
    } else {
      Codes.POKER_DECK.forEach((c) => flippedPokerSet.add(c.key));
    }
    render();
  }

  let currentZoom = null;

  function openCodeZoom(mode, key) {
    if (key === undefined) {
      key = mode;
      mode = 'number';
    }
    const mask = document.getElementById('code-lightbox');
    const img = document.getElementById('code-lightbox-img');
    const keyEl = document.getElementById('code-lightbox-key');
    const wordEl = document.getElementById('code-lightbox-word');
    if (!mask || !img || !keyEl || !wordEl) return;

    if (mode === 'card' || mode === 'cardFace') {
      const card = Codes.POKER_DECK.find((c) => c.key === key);
      const item = Codes.DEFAULT_CARD_CODES[key];
      if (!card || !item) return;
      currentZoom = { mode, key };
      img.src = mode === 'cardFace' ? `${card.faceImg}?v=41` : `${item.img}?v=41`;
      img.alt = mode === 'cardFace' ? `${card.symbol}${card.rank}` : item.word;
      keyEl.textContent = `${card.symbol}${card.rank}`;
      keyEl.classList.toggle('red', !!card.isRed);
      wordEl.textContent = `${item.numCode} ${item.word}`;
    } else {
      const item = Codes.DEFAULT_NUMBER_CODES[key];
      if (!item) return;
      currentZoom = { mode: 'number', key };
      img.src = `./img/num/${key}.webp?v=41`;
      img.alt = item.word;
      keyEl.textContent = key;
      keyEl.classList.remove('red');
      wordEl.textContent = item.word;
    }
    mask.classList.add('open');
  }

  function stepCodeZoom(delta) {
    if (!currentZoom) return;
    if (currentZoom.mode === 'card' || currentZoom.mode === 'cardFace') {
      const idx = Codes.POKER_DECK.findIndex((c) => c.key === currentZoom.key);
      if (idx < 0) return;
      const nextIdx = (idx + delta + Codes.POKER_DECK.length) % Codes.POKER_DECK.length;
      openCodeZoom(currentZoom.mode, Codes.POKER_DECK[nextIdx].key);
    } else {
      const nextNum = (Number(currentZoom.key) + delta + 100) % 100;
      openCodeZoom('number', String(nextNum).padStart(2, '0'));
    }
  }

  function closeCodeZoom() {
    currentZoom = null;
    const mask = document.getElementById('code-lightbox');
    if (mask) mask.classList.remove('open');
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('keydown', (e) => {
      if (!currentZoom) return;
      if (e.key === 'Escape') closeCodeZoom();
      else if (e.key === 'ArrowLeft') stepCodeZoom(-1);
      else if (e.key === 'ArrowRight') stepCodeZoom(1);
    });
  }

  function setCodeTab(t) {
    ui.codeTab = t;
    render();
  }

  function setCodeSearch(v) {
    ui.codeSearch = v;
    render();
  }

  function editCode(key, label) {
    const tools = Store.getTools();
    const cur = ui.codeTab === 'number' ? tools.numberCodes[key].word : tools.cardCodes[key].word;
    const val = window.prompt(`修改编码 ${label} 对应的图像词：`, cur);
    if (!val || !val.trim()) return;
    if (ui.codeTab === 'number') {
      tools.numberCodes[key] = { word: val.trim(), hint: `数字 ${key} → ${val.trim()}` };
    } else {
      tools.cardCodes[key] = { word: val.trim(), hint: `${label} → ${val.trim()}` };
    }
    Store.saveTools(tools);
    toast('编码已保存');
    render();
  }

  function resetCodes() {
    if (!window.confirm('确定将数字和扑克编码恢复为默认推荐表吗？')) return;
    const tools = Store.getTools();
    tools.numberCodes = JSON.parse(JSON.stringify(Codes.DEFAULT_NUMBER_CODES));
    tools.cardCodes = JSON.parse(JSON.stringify(Codes.DEFAULT_CARD_CODES));
    Store.saveTools(tools);
    toast('已恢复默认编码');
    render();
  }

  function openPalace() {
    pushView('palace');
  }

  const palaceState = {
    tab: 'ai', // 'ai' | 'custom'
    floor: 1,
    roomId: 'f1_r01',
    mode: 'learn', // 'learn' | 'quiz' | 'memo'
    activeNum: 1,
    showAllLabels: false,
    hidePins: false,
    zoomFocus: false,
    cruising: false,
    cruiseMs: 1500,
    cruiseTimer: null,
    attachTarget: null, // { globalNum, spot }
    attachTab: 'number',
    revealed: {} // { 'f1_r01': Set([1, 2]) }
  };

  function stopPalaceCruise() {
    if (palaceState.cruiseTimer) {
      clearInterval(palaceState.cruiseTimer);
      palaceState.cruiseTimer = null;
    }
    palaceState.cruising = false;
  }

  function normalizePalaceNote(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') return { text: raw, img: '', codeLabel: '' };
    if (typeof raw === 'object') return raw;
    return null;
  }

  function calcPalaceCameraTransform(locus, zoomed) {
    if (!zoomed || !locus) return 'scale(1) translate(0%, 0%)';
    const scale = 1.85;
    const maxShift = 50 * (1 - 1 / scale) - 0.5; // ~22.47%
    const tx = Math.max(-maxShift, Math.min(maxShift, 50 - locus.x));
    const ty = Math.max(-maxShift, Math.min(maxShift, 50 - locus.y));
    return `scale(${scale}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`;
  }

  function loadPalaceNotes() {
    try {
      return JSON.parse(localStorage.getItem('memweb_palace_notes_v1') || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function savePalaceNotes(notes) {
    try {
      localStorage.setItem('memweb_palace_notes_v1', JSON.stringify(notes));
      if (Guard && typeof Guard.mirror === 'function') Guard.mirror();
    } catch (e) {}
  }

  function getAllPalaceFloors() {
    if (Array.isArray(window.MEMORY_PALACE_FLOORS) && window.MEMORY_PALACE_FLOORS.length) {
      return window.MEMORY_PALACE_FLOORS;
    }
    return window.MEMORY_PALACE_F1 ? [window.MEMORY_PALACE_F1] : [];
  }

  function getCurrentPalaceFloorAndRoom() {
    const floors = getAllPalaceFloors();
    const fl = floors.find((f) => f.floor === palaceState.floor) || floors[0];
    if (!fl) return { floors, floorObj: null, room: null };
    const room = fl.rooms.find((r) => r.id === palaceState.roomId) || fl.rooms[0];
    return { floors, floorObj: fl, room };
  }

  function renderPalaceView() {
    const { floors, floorObj, room } = getCurrentPalaceFloorAndRoom();
    const totalLoci = floors.reduce((sum, f) => sum + (f.rooms ? f.rooms.length * 10 : 0), 0);
    const tabBar = `
      <div class="palace-seg-bar">
        <button class="palace-seg-btn ${palaceState.tab === 'ai' ? 'active' : ''}" onclick="MemoryApp.setPalaceTab('ai')">千桩宫殿（${totalLoci} 桩）</button>
        <button class="palace-seg-btn ${palaceState.tab === 'custom' ? 'active' : ''}" onclick="MemoryApp.setPalaceTab('custom')">我的自定义宫殿</button>
      </div>
    `;

    if (palaceState.tab === 'ai' && floorObj && room) {
      const notes = loadPalaceNotes();
      const revSet = palaceState.revealed[room.id] || new Set();
      const activeLocus = room.loci.find((l) => l.num === palaceState.activeNum) || room.loci[0];
      const activeNoteObj = normalizePalaceNote(notes[activeLocus.globalNum]);
      const isQuiz = palaceState.mode === 'quiz';
      const isMemo = palaceState.mode === 'memo';
      const activeVisible = !isQuiz || revSet.has(activeLocus.num);
      const isZoomed = palaceState.zoomFocus || palaceState.cruising;
      const camTransform = calcPalaceCameraTransform(activeLocus, isZoomed);

      const floorPills =
        floors.length > 1
          ? `<div class="palace-floor-bar">${floors
              .map(
                (f) => `
              <button class="palace-floor-pill ${f.floor === floorObj.floor ? 'active' : ''}" onclick="MemoryApp.selectPalaceFloor(${f.floor})">
                ${f.floor}层
              </button>`
              )
              .join('')}</div>`
          : '';

      const roomPills = floorObj.rooms
        .map(
          (r) => `
          <button class="palace-room-pill ${r.id === room.id ? 'active' : ''}" onclick="MemoryApp.selectPalaceRoom('${r.id}')">
            ${r.index} ${esc(r.name)}
          </button>`
        )
        .join('');

      const pathPoints = room.loci.map((l) => `${l.x},${l.y}`).join(' ');
      const pinsHtml = room.loci
        .map((l) => {
          const isActive = l.num === palaceState.activeNum;
          const isRev = revSet.has(l.num);
          const noteObj = normalizePalaceNote(notes[l.globalNum]);
          const hasNote = !!(noteObj && (noteObj.text || noteObj.img));
          const showLabel =
            (!isQuiz && (palaceState.showAllLabels || isActive)) ||
            (isQuiz && isRev);
          const labelRight = l.x > 72;
          return `
            <button type="button"
              id="palace-pin-${l.num}"
              class="palace-pin ${isActive ? 'active' : ''} ${isQuiz && isRev ? 'revealed' : ''} ${hasNote ? 'has-note' : ''}"
              style="left:${l.x}%;top:${l.y}%;${labelRight ? 'flex-direction:row-reverse;' : ''}"
              onclick="MemoryApp.selectPalacePin(${l.num})">
              <span class="palace-pin-dot">${l.num}</span>
              ${noteObj && noteObj.img ? `<img class="palace-pin-bubble" src="${noteObj.img}?v=37" alt="${esc(noteObj.text || '')}" />` : ''}
              ${showLabel ? `<span class="palace-pin-label">${esc(l.spot)}</span>` : ''}
            </button>
          `;
        })
        .join('');

      const stageInner = room.img
        ? `<img class="palace-stage-img" src="${room.img}?v=37" alt="${esc(room.name)}" />${pinsHtml}`
        : `
          <div class="palace-blueprint-bg"></div>
          <svg class="palace-blueprint-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline points="${pathPoints}" fill="none" stroke="rgba(59,102,245,0.45)" stroke-width="0.9" stroke-dasharray="2.2,1.6" />
          </svg>
          ${pinsHtml}
        `;

      const lociGrid = room.loci
        .map((l) => {
          const isActive = l.num === palaceState.activeNum;
          const isRev = revSet.has(l.num);
          const noteObj = normalizePalaceNote(notes[l.globalNum]);
          const memoText = noteObj ? [noteObj.codeLabel, noteObj.text].filter(Boolean).join(' ') : '';
          const title = !isQuiz || isRev ? l.spot : (palaceState.hidePins ? '点击揭晓' : '点圆点揭晓');
          return `
            <button type="button" id="palace-chip-${l.num}" class="palace-locus-chip ${isActive ? 'active' : ''}" onclick="MemoryApp.selectPalacePin(${l.num})">
              <span class="palace-locus-num">${l.num}</span>
              ${noteObj && noteObj.img ? `<img src="${noteObj.img}?v=37" style="width:24px;height:24px;border-radius:6px;object-fit:cover;flex:0 0 auto" />` : ''}
              <div style="min-width:0;flex:1">
                <div style="font-size:13px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(title)}</div>
                ${memoText ? `<div class="muted" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(memoText)}</div>` : ''}
              </div>
              <span class="muted" style="font-size:11px;flex:0 0 auto">${l.globalNum}</span>
            </button>
          `;
        })
        .join('');

      const activeNoteSummary = activeNoteObj
        ? [activeNoteObj.codeLabel, activeNoteObj.text].filter(Boolean).join(' ')
        : '';
      const speedLabel = palaceState.cruiseMs === 600 ? '0.6s' : palaceState.cruiseMs === 2500 ? '2.5s' : '1.5s';

      return `
        ${tabBar}
        ${floorPills}
        <div class="palace-room-bar">${roomPills}</div>
        <div class="palace-workspace">
          <div class="palace-mode-row">
            <div class="palace-mode-seg">
              <button class="palace-mode-btn ${palaceState.mode === 'learn' ? 'active' : ''}" onclick="MemoryApp.setPalaceMode('learn')">看桩</button>
              <button class="palace-mode-btn ${palaceState.mode === 'quiz' ? 'active' : ''}" onclick="MemoryApp.setPalaceMode('quiz')">自测 ${revSet.size}/10</button>
              <button class="palace-mode-btn ${palaceState.mode === 'memo' ? 'active' : ''}" onclick="MemoryApp.setPalaceMode('memo')">挂图</button>
            </div>
            <div class="palace-mode-actions">
              <button type="button" id="palace-pins-btn" class="palace-mini-btn ${palaceState.hidePins ? 'active' : ''}" aria-pressed="${palaceState.hidePins ? 'true' : 'false'}" onclick="MemoryApp.togglePalacePins()">${palaceState.hidePins ? '显示序号' : '隐藏序号'}</button>
              ${
                palaceState.mode === 'learn'
                  ? `<button type="button" class="palace-mini-btn" onclick="MemoryApp.togglePalaceAllLabels()">${palaceState.showAllLabels ? '仅显当前' : '全部名称'}</button>`
                  : palaceState.mode === 'quiz'
                  ? `<button type="button" class="palace-mini-btn" onclick="MemoryApp.resetPalaceQuiz()">重置</button>`
                  : `<button type="button" class="palace-mini-btn" onclick="MemoryApp.fillRandomPalaceDemo()">随机10图</button><button type="button" class="palace-mini-btn" onclick="MemoryApp.clearRoomPalaceNotes()">清空</button>`
              }
            </div>
          </div>

          <div class="palace-stage">
            <div id="palace-camera-layer" class="palace-camera-layer ${isZoomed ? 'zoomed' : ''} ${palaceState.hidePins ? 'pins-hidden' : ''}" style="transform:${camTransform}">
              ${stageInner}
            </div>
            <button type="button" class="palace-stage-float-btn" onclick="MemoryApp.togglePalaceZoom()">${isZoomed ? '全景' : '特写'}</button>
          </div>

          <div class="palace-dock">
            <div class="palace-dock-info" onclick="MemoryApp.openPalaceAttach('${activeLocus.globalNum}', '${esc(activeLocus.spot)}')">
              <div id="palace-inspector-title" class="palace-dock-title">
                ${activeLocus.globalNum} · ${
                  activeVisible ? esc(activeLocus.spot) : (palaceState.hidePins ? '点击揭晓' : '点圆点揭晓')
                }
              </div>
              <div id="palace-inspector-sub" class="palace-dock-sub">${
                activeNoteSummary ? '已挂：' + esc(activeNoteSummary) : isMemo ? '点此给当前桩位挂图或文字' : floorObj.floor + '层 ' + room.index + ' ' + esc(room.name) + ' · 点此挂图'
              }</div>
            </div>
            <div class="palace-dock-btns">
              <button class="palace-icon-btn" title="上一桩" onclick="MemoryApp.stepPalacePin(-1)">‹</button>
              <button id="palace-cruise-btn" class="palace-play-btn ${palaceState.cruising ? 'playing' : ''}" onclick="MemoryApp.togglePalaceCruise()">${palaceState.cruising ? '暂停' : '▶ 走桩'}</button>
              <button class="palace-icon-btn" title="下一桩" onclick="MemoryApp.stepPalacePin(1)">›</button>
              <button class="palace-speed-pill" title="切换速度" onclick="MemoryApp.cyclePalaceSpeed()">${speedLabel}</button>
            </div>
          </div>
        </div>

        <div class="palace-loci-grid">${lociGrid}</div>
      `;
    }

    const tools = Store.getTools();
    const palacesHtml = tools.palaces
      .map((p, pIdx) => {
        const lociHtml = p.loci
          .map(
            (l, lIdx) => `
            <div class="row" style="padding:10px 6px;border-bottom:1px solid #F1F5F9;cursor:pointer" onclick="MemoryApp.editLocus(${pIdx}, ${lIdx})">
              <div style="display:flex;align-items:center;gap:10px">
                <span style="width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:var(--primary-soft);color:var(--primary);font-weight:700;font-size:13px">${l.index}</span>
                <div>
                  <div style="font-weight:600">${esc(l.spot)}</div>
                  <div class="muted">${l.item ? '挂载内容：' + esc(l.item) : '点击挂载要背诵的内容'}</div>
                </div>
              </div>
            </div>
          `
          )
          .join('');
        return `
          <div class="card">
            <div class="row" style="margin-bottom:10px">
              <strong>${esc(p.name)}</strong>
              <button class="btn btn-outline btn-sm" onclick="MemoryApp.addLocus(${pIdx})">+ 加桩点</button>
            </div>
            ${lociHtml}
          </div>
        `;
      })
      .join('');

    return `
      ${tabBar}
      <div class="card">
        <div class="row">
          <div class="section-title" style="margin:0">我的自定义宫殿（${tools.palaces.length} 座）</div>
          <button class="btn btn-primary btn-sm" onclick="MemoryApp.addPalace()">+ 新建宫殿</button>
        </div>
        <div class="muted" style="margin-top:8px">用最熟悉的房间或上学路线建立地点桩，把要背的古诗、考点按顺序挂上去。</div>
      </div>
      ${palacesHtml}
    `;
  }

  function updatePalaceCameraDOM() {
    const { floorObj, room } = getCurrentPalaceFloorAndRoom();
    const cam = document.getElementById('palace-camera-layer');
    if (!room || !cam) return false;
    const activeLocus = room.loci.find((l) => l.num === palaceState.activeNum) || room.loci[0];
    const isZoomed = palaceState.zoomFocus || palaceState.cruising;
    cam.classList.toggle('zoomed', isZoomed);
    cam.classList.toggle('pins-hidden', !!palaceState.hidePins);
    cam.style.transform = calcPalaceCameraTransform(activeLocus, isZoomed);

    room.loci.forEach((l) => {
      const pinEl = document.getElementById(`palace-pin-${l.num}`);
      const chipEl = document.getElementById(`palace-chip-${l.num}`);
      const active = l.num === palaceState.activeNum;
      if (pinEl) pinEl.classList.toggle('active', active);
      if (chipEl) chipEl.classList.toggle('active', active);
    });

    const notes = loadPalaceNotes();
    const activeNoteObj = normalizePalaceNote(notes[activeLocus.globalNum]);
    const activeNoteSummary = activeNoteObj
      ? [activeNoteObj.codeLabel, activeNoteObj.text].filter(Boolean).join(' ')
      : '';
    const revSet = palaceState.revealed[room.id] || new Set();
    const isQuiz = palaceState.mode === 'quiz';
    const activeVisible = !isQuiz || revSet.has(activeLocus.num);

    const titleEl = document.getElementById('palace-inspector-title');
    const subEl = document.getElementById('palace-inspector-sub');
    if (titleEl) {
      titleEl.textContent = `${activeLocus.globalNum} · ${activeVisible ? activeLocus.spot : (palaceState.hidePins ? '点击揭晓' : '点圆点揭晓')}`;
    }
    if (subEl) {
      subEl.textContent = activeNoteSummary
        ? '已挂：' + activeNoteSummary
        : `${floorObj ? floorObj.floor + '层 ' : ''}${room.index} ${room.name} · 点此挂图`;
    }
    // Keep only active pin label visible if showAllLabels is off
    if (!isQuiz && !palaceState.showAllLabels) {
      room.loci.forEach((l) => {
        const pinEl = document.getElementById(`palace-pin-${l.num}`);
        if (!pinEl) return;
        let lbl = pinEl.querySelector('.palace-pin-label');
        if (l.num === palaceState.activeNum) {
          if (!lbl) {
            lbl = document.createElement('span');
            lbl.className = 'palace-pin-label';
            lbl.textContent = l.spot;
            pinEl.appendChild(lbl);
          }
        } else if (lbl) {
          lbl.remove();
        }
      });
    }
    return true;
  }

  function syncPalaceRoomBarScroll() {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return;
    [
      ['.palace-floor-bar', '.palace-floor-pill.active'],
      ['.palace-room-bar', '.palace-room-pill.active']
    ].forEach(([barSel, pillSel]) => {
      const bar = document.querySelector(barSel);
      if (!bar || typeof bar.querySelector !== 'function') return;
      const active = bar.querySelector(pillSel);
      if (!active) return;
      bar.scrollLeft = Math.max(0, active.offsetLeft - (bar.clientWidth - active.clientWidth) / 2);
    });
  }

  function selectPalaceFloor(floorNum) {
    stopPalaceCruise();
    const floors = getAllPalaceFloors();
    const fl = floors.find((f) => f.floor === floorNum);
    if (!fl || !fl.rooms || !fl.rooms.length) return;
    palaceState.floor = floorNum;
    palaceState.roomId = fl.rooms[0].id;
    palaceState.activeNum = 1;
    render();
  }

  function setPalaceTab(t) {
    stopPalaceCruise();
    palaceState.tab = t;
    render();
  }

  function selectPalaceRoom(roomId) {
    stopPalaceCruise();
    palaceState.roomId = roomId;
    palaceState.activeNum = 1;
    render();
  }

  function setPalaceMode(mode) {
    stopPalaceCruise();
    palaceState.mode = mode;
    render();
  }

  function togglePalaceAllLabels() {
    if (palaceState.hidePins) {
      palaceState.hidePins = false;
      palaceState.showAllLabels = true;
    } else {
      palaceState.showAllLabels = !palaceState.showAllLabels;
    }
    render();
  }

  function togglePalacePins() {
    palaceState.hidePins = !palaceState.hidePins;
    if (palaceState.cruising) {
      const cam = document.getElementById('palace-camera-layer');
      const btn = document.getElementById('palace-pins-btn');
      if (cam && btn) {
        cam.classList.toggle('pins-hidden', palaceState.hidePins);
        btn.classList.toggle('active', palaceState.hidePins);
        btn.setAttribute('aria-pressed', palaceState.hidePins ? 'true' : 'false');
        btn.textContent = palaceState.hidePins ? '显示序号' : '隐藏序号';
        return;
      }
    }
    render();
  }

  function togglePalaceZoom() {
    if (palaceState.cruising) stopPalaceCruise();
    palaceState.zoomFocus = !palaceState.zoomFocus;
    render();
  }

  function setPalaceSpeed(ms) {
    palaceState.cruiseMs = ms;
    if (palaceState.cruising) {
      stopPalaceCruise();
      togglePalaceCruise();
    } else {
      render();
    }
  }

  function cyclePalaceSpeed() {
    const order = [1500, 2500, 600];
    const idx = order.indexOf(palaceState.cruiseMs);
    setPalaceSpeed(order[(idx + 1) % order.length]);
  }

  function togglePalaceCruise() {
    if (palaceState.cruising) {
      stopPalaceCruise();
      render();
      return;
    }
    palaceState.cruising = true;
    palaceState.zoomFocus = true;
    render();
    palaceState.cruiseTimer = setInterval(() => {
      if (ui.subView !== 'palace' || palaceState.tab !== 'ai') {
        stopPalaceCruise();
        return;
      }
      palaceState.activeNum = (palaceState.activeNum % 10) + 1;
      if (palaceState.mode === 'quiz') {
        if (!palaceState.revealed[palaceState.roomId]) {
          palaceState.revealed[palaceState.roomId] = new Set();
        }
        palaceState.revealed[palaceState.roomId].add(palaceState.activeNum);
        render();
      } else {
        if (!updatePalaceCameraDOM()) render();
      }
    }, palaceState.cruiseMs);
  }

  function selectPalacePin(num) {
    palaceState.activeNum = num;
    if (palaceState.mode === 'quiz') {
      if (!palaceState.revealed[palaceState.roomId]) {
        palaceState.revealed[palaceState.roomId] = new Set();
      }
      palaceState.revealed[palaceState.roomId].add(num);
      render();
      return;
    }
    if (palaceState.mode === 'memo') {
      const { room } = getCurrentPalaceFloorAndRoom();
      const l = room && room.loci.find((x) => x.num === num);
      if (!updatePalaceCameraDOM()) render();
      if (l) openPalaceAttach(l.globalNum, l.spot);
      return;
    }
    if (!palaceState.showAllLabels) {
      render();
      return;
    }
    if (!updatePalaceCameraDOM()) render();
  }

  function stepPalacePin(delta) {
    const next = ((palaceState.activeNum - 1 + delta + 10) % 10) + 1;
    selectPalacePin(next);
  }

  function resetPalaceQuiz() {
    stopPalaceCruise();
    palaceState.revealed[palaceState.roomId] = new Set();
    render();
  }

  function openPalaceAttach(globalNum, spot) {
    stopPalaceCruise();
    palaceState.attachTarget = { globalNum, spot };
    const mask = document.getElementById('palace-attach-mask');
    const titleEl = document.getElementById('palace-attach-title');
    const textEl = document.getElementById('palace-attach-text');
    const searchEl = document.getElementById('palace-attach-search');
    if (!mask) return;
    const notes = loadPalaceNotes();
    const cur = normalizePalaceNote(notes[globalNum]);
    if (titleEl) titleEl.textContent = `${globalNum} 号桩「${spot}」挂图/词`;
    if (textEl) textEl.value = (cur && cur.text) || '';
    if (searchEl) searchEl.value = '';
    setPalaceAttachTab(palaceState.attachTab);
    mask.classList.add('open');
  }

  function closePalaceAttach() {
    const mask = document.getElementById('palace-attach-mask');
    if (mask) mask.classList.remove('open');
  }

  function setPalaceAttachTab(t) {
    palaceState.attachTab = t;
    const bNum = document.getElementById('pa-tab-num');
    const bCard = document.getElementById('pa-tab-card');
    if (bNum) bNum.classList.toggle('active', t === 'number');
    if (bCard) bCard.classList.toggle('active', t === 'card');
    const searchEl = document.getElementById('palace-attach-search');
    renderPalaceAttachGrid(searchEl ? searchEl.value : '');
  }

  function renderPalaceAttachGrid(kw) {
    const grid = document.getElementById('palace-attach-grid');
    if (!grid) return;
    const q = (kw || '').trim().toLowerCase();
    let items = [];
    if (palaceState.attachTab === 'number') {
      items = Object.keys(Codes.DEFAULT_NUMBER_CODES)
        .sort()
        .map((k) => ({
          type: 'number',
          key: k,
          label: k,
          word: Codes.DEFAULT_NUMBER_CODES[k].word,
          img: `./img/num/${k}.webp`
        }))
        .filter((x) => !q || x.label.includes(q) || x.word.toLowerCase().includes(q));
    } else {
      items = Codes.POKER_DECK.map((c) => {
        const cc = Codes.DEFAULT_CARD_CODES[c.key] || {};
        return {
          type: 'card',
          key: c.key,
          label: `${c.symbol}${c.rank}`,
          word: cc.word || '',
          img: cc.img || `./img/num/${c.numCode}.webp`,
          search: `${c.suitName}${c.rank} ${c.symbol}${c.rank} ${c.numCode} ${cc.word || ''}`.toLowerCase()
        };
      }).filter((x) => !q || x.search.includes(q));
    }
    grid.innerHTML = items
      .map(
        (x) => `
        <div class="palace-attach-item" onclick="MemoryApp.pickPalaceAttachCode('${x.type}', '${x.key}')">
          <img src="${x.img}?v=33" alt="${esc(x.word)}" loading="lazy" />
          <div class="pa-key">${esc(x.label)}</div>
          <div class="pa-word">${esc(x.word)}</div>
        </div>`
      )
      .join('');
  }

  function pickPalaceAttachCode(type, key) {
    if (!palaceState.attachTarget) return;
    const notes = loadPalaceNotes();
    const { globalNum } = palaceState.attachTarget;
    if (type === 'number') {
      const item = Codes.DEFAULT_NUMBER_CODES[key];
      if (!item) return;
      notes[globalNum] = { codeLabel: key, text: item.word, img: `./img/num/${key}.webp` };
    } else {
      const card = Codes.POKER_DECK.find((c) => c.key === key);
      const cc = Codes.DEFAULT_CARD_CODES[key];
      if (!card || !cc) return;
      notes[globalNum] = { codeLabel: `${card.symbol}${card.rank}(${cc.numCode})`, text: cc.word, img: cc.img };
    }
    savePalaceNotes(notes);
    closePalaceAttach();
    toast('已将编码图挂到桩位');
    render();
  }

  function savePalaceAttachText() {
    if (!palaceState.attachTarget) return;
    const textEl = document.getElementById('palace-attach-text');
    const val = textEl ? textEl.value.trim() : '';
    const notes = loadPalaceNotes();
    const { globalNum } = palaceState.attachTarget;
    const prev = normalizePalaceNote(notes[globalNum]) || { codeLabel: '', text: '', img: '' };
    if (!val && !prev.img) {
      delete notes[globalNum];
    } else {
      notes[globalNum] = { codeLabel: prev.codeLabel || '', text: val, img: prev.img || '' };
    }
    savePalaceNotes(notes);
    closePalaceAttach();
    toast('桩位内容已保存');
    render();
  }

  function clearPalaceAttach() {
    if (!palaceState.attachTarget) return;
    const notes = loadPalaceNotes();
    delete notes[palaceState.attachTarget.globalNum];
    savePalaceNotes(notes);
    closePalaceAttach();
    toast('已清除该桩挂载');
    render();
  }

  function fillRandomPalaceDemo() {
    const { room } = getCurrentPalaceFloorAndRoom();
    if (!room) return;
    const notes = loadPalaceNotes();
    const pool = Object.keys(Codes.DEFAULT_NUMBER_CODES);
    const used = new Set();
    room.loci.forEach((l) => {
      let k = pool[Math.floor(Math.random() * pool.length)];
      while (used.has(k)) k = pool[Math.floor(Math.random() * pool.length)];
      used.add(k);
      const item = Codes.DEFAULT_NUMBER_CODES[k];
      notes[l.globalNum] = { codeLabel: k, text: item.word, img: `./img/num/${k}.webp` };
    });
    savePalaceNotes(notes);
    toast('已为本房随机挂满 10 张数字编码图，点巡航试试！');
    render();
  }

  function clearRoomPalaceNotes() {
    const { room } = getCurrentPalaceFloorAndRoom();
    if (!room) return;
    const notes = loadPalaceNotes();
    room.loci.forEach((l) => {
      delete notes[l.globalNum];
    });
    savePalaceNotes(notes);
    toast('已清空本房挂载');
    render();
  }

  function editPalaceNote(globalNum, spot) {
    openPalaceAttach(globalNum, spot);
  }

  function addPalace() {
    const name = window.prompt('输入新记忆宫殿名称（如：教室路线 / 上学路 10 桩）：');
    if (!name || !name.trim()) return;
    const tools = Store.getTools();
    tools.palaces.push({
      id: 'palace_' + Date.now(),
      name: name.trim(),
      loci: [
        { index: 1, spot: '第 1 号桩点', item: '' },
        { index: 2, spot: '第 2 号桩点', item: '' },
        { index: 3, spot: '第 3 号桩点', item: '' }
      ]
    });
    Store.saveTools(tools);
    render();
  }

  function addLocus(pIdx) {
    const spot = window.prompt('输入新地点桩（具体物体，如：黑板擦 / 窗台绿植）：');
    if (!spot || !spot.trim()) return;
    const tools = Store.getTools();
    const list = tools.palaces[pIdx].loci;
    list.push({ index: list.length + 1, spot: spot.trim(), item: '' });
    Store.saveTools(tools);
    render();
  }

  function editLocus(pIdx, lIdx) {
    const tools = Store.getTools();
    const locus = tools.palaces[pIdx].loci[lIdx];
    const item = window.prompt(`桩点 ${locus.index}（${locus.spot}）要挂载什么背诵内容？`, locus.item || '');
    if (item === null) return;
    locus.item = item.trim();
    Store.saveTools(tools);
    toast('已更新桩点挂载');
    render();
  }

  /* ==================== 3. 实战背诵模块（商业 App 学科彩色图标卡） ==================== */
  function dismissBackupReminder() {
    ui.backupDismissed = true;
    render();
  }

  function toggleFocusPicker() {
    ui.focusPickerOpen = !ui.focusPickerOpen;
    render();
  }

  function togglePracticeShowAll() {
    ui.practiceShowAll = !ui.practiceShowAll;
    render();
  }

  function toggleFocusSubject(key) {
    const list = Store.toggleFocusSubject(key);
    if (PracticeLoader && list.includes(key)) {
      const [track, subject] = key.split('|');
      PracticeLoader.loadSubject(track, subject).then(() => render()).catch(() => {});
    }
    render();
  }

  function goPickFocusFromHome() {
    ui.focusPickerOpen = true;
    ui.practiceSeg = 'focus';
    switchTab('practice');
  }

  function setPracticeSeg(seg) {
    ui.practiceSeg = seg || 'k12';
    render();
  }

  function toggleAdultCat(catKey) {
    ui.adultCatOpen = ui.adultCatOpen === catKey ? '' : catKey;
    render();
  }

  function renderPracticeHome() {
    const progress = Store.getProgress();
    const srsMap = progress.srsMap || {};
    const focusKeys = Store.getFocusSubjects();
    const manifest = window.MEMORY_PRACTICE_MANIFEST || [];

    const scopedCards = focusKeys.length
      ? PracticeData.filter((c) => focusKeys.includes(`${c.track}|${c.subject}`))
      : PracticeData;
    const totalDue = scopedCards.filter((c) => SRS.isDue(srsMap[c.id])).length;

    const toTile = (m) => {
      const loadedCnt = PracticeData.filter((c) => c.track === m.track && c.subject === m.subject).length;
      const cnt = loadedCnt || m.count || 0;
      const unit = ['英语', '考研英语', '四六级', '雅思托福'].includes(m.subject) ? '词' : '条';
      const tail = (m.sub || '').split('·')[1] ? (m.sub || '').split('·')[1].trim() : '';
      return {
        track: m.track,
        subject: m.subject,
        key: `${m.track}|${m.subject}`,
        countText: `${cnt}${unit}`,
        shortSub: tail,
        sub: `${cnt} ${unit}${tail ? ' · ' + tail : ''}`,
        featuredFull: Boolean(m.featuredFull),
        glow: m.glow,
        art: ART[m.art] || ART.book
      };
    };

    const allTiles = manifest.map(toTile);
    const k12Tiles = allTiles.filter((t) => t.track === 'k12');
    const k12CoreTiles = k12Tiles.filter((t) => !t.featuredFull);
    const k12FeaturedTiles = k12Tiles.filter((t) => t.featuredFull);
    const adultTiles = allTiles.filter((t) => t.track === 'adult');
    const focusTiles = focusKeys
      .map((k) => allTiles.find((t) => t.key === k))
      .filter(Boolean);

    const activeSeg =
      ui.practiceSeg === 'auto' ? (focusTiles.length ? 'focus' : 'k12') : ui.practiceSeg;

    const renderTileGrid = (tiles) => `
      <div class="${gridClassFor(tiles.length)}">
        ${tiles
          .map(
            (t) => `
            <div class="app-card ${t.glow}" onclick="MemoryApp.openPracticeSubject('${t.track}', '${t.subject}')">
              <div class="app-card-text">
                <div class="app-card-title">${esc(t.subject)}</div>
                <div class="app-card-sub">${esc(t.sub)}</div>
              </div>
              <div class="app-card-art">${t.art}</div>
            </div>
          `
          )
          .join('')}
      </div>
    `;

    // 中小学 9 科保持严格对称 3×3 九宫格，专题（如历史年代）居中通栏置底，绝无孤儿卡片
    const k12GridHtml = `
      <div class="compact-subj-grid">
        ${k12CoreTiles
          .map(
            (t) => `
            <button class="compact-subj-tile ${t.glow}" onclick="MemoryApp.openPracticeSubject('${t.track}', '${t.subject}')">
              <div class="compact-subj-icon">${t.art}</div>
              <div class="compact-subj-name">${esc(t.subject)}</div>
              <div class="compact-subj-cnt">${esc(t.countText)}</div>
            </button>
          `
          )
          .join('')}
      </div>
      ${k12FeaturedTiles
        .map(
          (t) => `
          <div class="featured-subj-banner ${t.glow}" onclick="MemoryApp.openPracticeSubject('${t.track}', '${t.subject}')">
            <div class="app-card-text">
              <div class="app-card-title">${esc(t.subject)} <span class="tag tag-gold" style="margin-left:6px;vertical-align:middle">含编码联想</span></div>
              <div class="app-card-sub">${esc(t.sub)}</div>
            </div>
            <div class="app-card-art">${t.art}</div>
          </div>
        `
        )
        .join('')}
    `;

    // 成人考证 11 大考纲按 3 个清晰考证大类手风琴收纳（一次只展开 1 类，清晰不乱）
    const adultGroups = [
      { key: 'lang', title: '英语考级与留学词库', sub: '考研英语 · 四六级 · 雅思托福', subjects: ['考研英语', '四六级', '雅思托福'] },
      { key: 'exam', title: '公考 · 考研政治 · 法考 · 教资', sub: '高含金量国家统考考纲', subjects: ['考公', '考研政治', '法考', '教师资格证'] },
      { key: 'pro', title: '医学 · 建工消防 · 财会 · 药护', sub: '国家执业资格考试考纲', subjects: ['中西医', '建工消防', '财会会计', '药师护理'] }
    ];

    const adultAccordionHtml = adultGroups
      .map((grp) => {
        const items = grp.subjects
          .map((s) => adultTiles.find((t) => t.subject === s))
          .filter(Boolean);
        const isOpen = ui.adultCatOpen === grp.key;
        return `
          <div class="fold-card ${isOpen ? 'open' : ''}" style="margin-bottom:10px">
            <div class="fold-card-head" onclick="MemoryApp.toggleAdultCat('${grp.key}')">
              <div>
                <div class="fold-card-title">${esc(grp.title)} <span class="muted" style="font-weight:500">(${items.length}科)</span></div>
                <div class="muted" style="font-size:11.5px">${esc(grp.sub)}</div>
              </div>
              <span class="prac-arrow">${isOpen ? '▾' : '▸'}</span>
            </div>
            ${isOpen ? `<div class="fold-card-body">${renderTileGrid(items)}</div>` : ''}
          </div>
        `;
      })
      .join('');

    const focusPickerHtml = ui.focusPickerOpen
      ? `
        <div class="card" style="margin-bottom:12px;padding:12px 14px">
          <div class="row" style="margin-bottom:8px">
            <strong style="font-size:13.5px">勾选你的主攻学科</strong>
            <button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleFocusPicker()">完成</button>
          </div>
          <div class="muted" style="font-size:11.5px;margin-bottom:6px">中小学 9 科</div>
          <div class="chip-row" style="margin-bottom:8px">
            ${k12Tiles
              .map((t) => `<button class="chip ${focusKeys.includes(t.key) ? 'active' : ''}" onclick="MemoryApp.toggleFocusSubject('${t.key}')">${esc(t.subject)}</button>`)
              .join('')}
          </div>
          <div class="muted" style="font-size:11.5px;margin-bottom:6px">成人考证 11 大考纲</div>
          <div class="chip-row" style="margin:0">
            ${adultTiles
              .map((t) => `<button class="chip ${focusKeys.includes(t.key) ? 'active' : ''}" onclick="MemoryApp.toggleFocusSubject('${t.key}')">${esc(t.subject)}</button>`)
              .join('')}
          </div>
        </div>
      `
      : '';

    const focusPaneHtml = focusTiles.length
      ? renderTileGrid(focusTiles)
      : `
        <div class="card" style="text-align:center;padding:28px 16px">
          <div style="font-weight:700;font-size:14.5px;margin-bottom:6px">暂未设置主攻学科</div>
          <div class="muted" style="margin-bottom:14px">勾选 1–3 个你正在备考的学科，日常打开直接进入，远离干扰</div>
          <button class="btn btn-primary btn-sm" onclick="MemoryApp.toggleFocusPicker()">立即勾选主攻学科</button>
        </div>
      `;

    const segBodyHtml =
      activeSeg === 'focus'
        ? focusPaneHtml
        : activeSeg === 'adult'
        ? adultAccordionHtml
        : k12GridHtml;

    return `
      <div class="card row prac-top-bar" style="padding:13px 15px;margin-bottom:12px">
        <div>
          <div style="font-size:15px;font-weight:700">${
            focusTiles.length ? `主攻待复习 ${totalDue} 条` : totalDue > 0 ? `已加载待复习 ${totalDue} 条` : '20 学科纯考纲 · 按需秒开'
          }</div>
          <div class="muted" style="font-size:11.5px;margin-top:2px">艾宾浩斯间隔复习 · 点选下方频道切换</div>
        </div>
        <div class="prac-top-actions" style="display:flex;gap:8px;flex-shrink:0">
          <button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleFocusPicker()">${focusTiles.length ? '主攻' : '选主攻'}</button>
          <button class="btn btn-primary btn-sm" onclick="MemoryApp.startAllDuePractice()">去复习</button>
        </div>
      </div>

      ${focusPickerHtml}

      <div class="seg-tabs" style="margin-bottom:12px">
        <button class="seg-tab ${activeSeg === 'focus' ? 'active' : ''}" onclick="MemoryApp.setPracticeSeg('focus')">我的主攻${focusTiles.length ? ` (${focusTiles.length})` : ''}</button>
        <button class="seg-tab ${activeSeg === 'k12' ? 'active' : ''}" onclick="MemoryApp.setPracticeSeg('k12')">中小学 (${k12Tiles.length})</button>
        <button class="seg-tab ${activeSeg === 'adult' ? 'active' : ''}" onclick="MemoryApp.setPracticeSeg('adult')">成人考证 (11)</button>
      </div>

      ${segBodyHtml}
    `;
  }

  function openPracticeSubject(track, subject) {
    ui.practiceTrack = track;
    ui.practiceSubject = subject;
    ui.practicePhase = '全部';
    ui.practiceGrade = '全部';
    ui.practiceSearch = '';
    ui.practiceOpenGroups = {};
    Store.setLastStudied({ track, subject, term: '' });
    const needLoad = PracticeLoader && !PracticeLoader.isSubjectLoaded(track, subject);
    ui.practiceLoading = Boolean(needLoad);
    pushView('practiceList');
    if (needLoad) {
      PracticeLoader.loadSubject(track, subject)
        .then(() => {
          ui.practiceLoading = false;
          render();
        })
        .catch(() => {
          ui.practiceLoading = false;
          toast('题库加载失败，请检查网络后重试');
          render();
        });
    }
  }

  function setPracticePhase(phase) {
    ui.practicePhase = phase || '全部';
    ui.practiceGrade = '全部';
    ui.practiceOpenGroups = {};
    render();
  }

  function setPracticeGrade(grade) {
    ui.practiceGrade = grade || '全部';
    ui.practiceOpenGroups = {};
    render();
  }

  function setPracticeSearch(val) {
    ui.practiceSearch = String(val || '');
    render();
  }

  function togglePracticeGroup(termKey) {
    ui.practiceOpenGroups[termKey] = !ui.practiceOpenGroups[termKey];
    render();
  }

  function createStudySession(cards, idx) {
    const first = cards[idx] || cards[0];
    if (first) {
      Store.setLastStudied({ track: first.track, subject: first.subject, term: first.term || '' });
    }
    ui.studyShowCodes = false;
    ui.studyHidePoem = false;
    return {
      cards,
      idx: idx || 0,
      step: 'learn',
      chosen: '',
      answered: false,
      isRight: false,
      nextLabel: '',
      sessionRight: 0,
      sessionWrong: 0,
      sessionSkipped: 0,
      sessionWrongIds: [],
      completed: false
    };
  }

  function startPracticeGroup(termKey) {
    const pool = getCurrentPracticePool().filter((c) => (c.term || c.stage || '默认分组') === termKey);
    if (!pool.length) return;
    const srsMap = Store.getProgress().srsMap || {};
    const firstDue = pool.find((c) => SRS.isDue(srsMap[c.id])) || pool[0];
    const idx = Math.max(0, pool.findIndex((c) => c.id === firstDue.id));
    ui.studyView = createStudySession(pool, idx);
    pushView('practiceStudy');
  }

  function startSubjectBookmarkPractice() {
    const bmSet = new Set(Store.getBookmarks());
    const saved = getCurrentPracticePool().filter((c) => bmSet.has(c.id));
    if (!saved.length) {
      toast('本学科暂无收藏的知识点');
      return;
    }
    ui.studyView = createStudySession(saved, 0);
    pushView('practiceStudy');
  }

  function startAllDuePractice() {
    const focusKeys = Store.getFocusSubjects();
    const launch = () => {
      const pool = focusKeys.length
        ? PracticeData.filter((c) => focusKeys.includes(`${c.track}|${c.subject}`))
        : PracticeData;
      if (!pool.length) {
        toast('请先点进一个学科开始背诵');
        switchTab('practice');
        return;
      }
      const srsMap = Store.getProgress().srsMap || {};
      const due = pool.filter((c) => SRS.isDue(srsMap[c.id]));
      const batch = (due.length ? due : pool).slice(0, 50);
      ui.studyShowCodes = false;
    ui.studyHidePoem = false;
      ui.studyView = {
        cards: batch,
        idx: 0,
        step: 'learn',
        chosen: '',
        answered: false,
        isRight: false,
        nextLabel: ''
      };
      pushView('practiceStudy');
    };
    if (focusKeys.length && PracticeLoader) {
      const unloaded = focusKeys.filter((k) => {
        const [tr, su] = k.split('|');
        return !PracticeLoader.isSubjectLoaded(tr, su);
      });
      if (unloaded.length) {
        toast('正在按需加载主攻学科题库...');
        PracticeLoader.loadSubjects(unloaded).then(launch);
        return;
      }
    } else if (!PracticeData.length && PracticeLoader) {
      toast('正在加载默认题库...');
      PracticeLoader.loadSubject('k12', '语文').then(launch);
      return;
    }
    launch();
  }

  function startSubjectWrongPractice() {
    const srsMap = Store.getProgress().srsMap || {};
    const wrongs = getCurrentPracticePool().filter(
      (c) => srsMap[c.id] && srsMap[c.id].wrongCount > 0
    );
    if (!wrongs.length) {
      toast('本学科暂无错题记录');
      return;
    }
    ui.studyShowCodes = false;
    ui.studyHidePoem = false;
    ui.studyView = {
      cards: wrongs,
      idx: 0,
      step: 'learn',
      chosen: '',
      answered: false,
      isRight: false,
      nextLabel: ''
    };
    pushView('practiceStudy');
  }

  function renderPracticeList() {
    const progress = Store.getProgress();
    const srsMap = progress.srsMap || {};
    const allSubjectCards = getCurrentPracticePool();

    if (ui.practiceLoading && !allSubjectCards.length) {
      return `
        <div class="card" style="text-align:center;padding:42px 18px">
          <div style="font-weight:700;font-size:15px;margin-bottom:6px">正在按需加载「${esc(ui.practiceSubject)}」考纲题库...</div>
          <div class="muted">首次加载后将自动离线缓存，后续打开秒开</div>
        </div>
      `;
    }

    if (!allSubjectCards.length) {
      return `
        <div class="card" style="text-align:center;padding:34px 18px">
          <div style="font-weight:700;font-size:16px;margin-bottom:6px">${esc(ui.practiceSubject)}题库筹备中</div>
          <div class="muted">后期在电脑端后台用 Excel / CSV 一键批量导入后，此处会自动展示全部拆解卡片与客观检测题。</div>
        </div>
      `;
    }

    const phaseOrder = ['小学', '初中', '高中'];
    const phaseSet = new Set(allSubjectCards.map((c) => c.phase || '小学'));
    const phases = ['全部'].concat(
      Array.from(phaseSet).sort((a, b) => {
        const ia = phaseOrder.indexOf(a);
        const ib = phaseOrder.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      })
    );
    if (!phases.includes(ui.practicePhase)) ui.practicePhase = '全部';

    const phaseCards =
      ui.practicePhase === '全部'
        ? allSubjectCards
        : allSubjectCards.filter((c) => (c.phase || '小学') === ui.practicePhase);

    const gradeOrder = ['四年级', '五年级', '六年级', '七年级', '八年级', '九年级', '初中', '高一', '高二', '高三', '高中', '其他'];
    const gradeSet = new Set(phaseCards.map((c) => c.grade || '其他'));
    const grades = ['全部'].concat(
      Array.from(gradeSet).sort((a, b) => {
        const ia = gradeOrder.indexOf(a);
        const ib = gradeOrder.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      })
    );
    if (!grades.includes(ui.practiceGrade)) ui.practiceGrade = '全部';

    const kw = (ui.practiceSearch || '').trim().toLowerCase();
    const filtered = phaseCards.filter((c) => {
      if (ui.practiceGrade !== '全部' && (c.grade || '其他') !== ui.practiceGrade) return false;
      if (kw) {
        const hay = `${c.front || ''} ${c.detail || ''} ${c.term || ''}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    // 按学期/单元分组（保持原顺序：四上→四下→五上→五下→六上→六下）
    const groupOrder = [];
    const groupMap = {};
    filtered.forEach((c) => {
      const key = c.term || c.stage || '默认分组';
      if (!groupMap[key]) {
        groupMap[key] = [];
        groupOrder.push(key);
      }
      groupMap[key].push(c);
    });

    // 若尚未手动操作过折叠，默认只展开第一个分组；搜索时自动展开全部命中分组
    const hasManualToggle = Object.keys(ui.practiceOpenGroups || {}).length > 0;
    const dueCount = filtered.filter((c) => SRS.isDue(srsMap[c.id])).length;

    const groupsHtml = groupOrder.length
      ? groupOrder
          .map((termKey, gIdx) => {
            const items = groupMap[termKey];
            const gDue = items.filter((c) => SRS.isDue(srsMap[c.id])).length;
            const gMastered = items.filter((c) => srsMap[c.id] && srsMap[c.id].level >= 2).length;
            const isOpen = kw
              ? true
              : hasManualToggle
              ? Boolean(ui.practiceOpenGroups[termKey])
              : gIdx === 0;
            const safeKey = esc(termKey).replace(/'/g, "\\'");

            const cardsHtml = isOpen
              ? `<div class="prac-group-body">${items
                  .map((c) => {
                    const st = srsMap[c.id];
                    const srsText = st ? `Lv.${st.level} · ${SRS.formatNext(st.nextReviewAt)}` : '待学';
                    const previewHtml = isPoemCard(c)
                      ? formatPoemLines(c.detail)
                          .slice(0, 2)
                          .map((ln) => `<div class="prac-poem-line">${esc(ln)}</div>`)
                          .join('')
                      : `<div class="prac-item-preview">${esc(String(c.detail || '').replace(/\*\*/g, '').replace(/`/g, ''))}</div>`;
                    return `
                      <div class="prac-item" onclick="MemoryApp.openPracticeCard('${c.id}')">
                        <div class="prac-item-head">
                          <div class="prac-item-title">${esc(c.front)}</div>
                          <span class="prac-item-srs ${st ? 'learned' : ''}">${srsText}</span>
                        </div>
                        ${previewHtml}
                      </div>
                    `;
                  })
                  .join('')}</div>`
              : '';

            return `
              <div class="prac-group ${isOpen ? 'open' : ''}">
                <div class="prac-group-head" onclick="MemoryApp.togglePracticeGroup('${safeKey}')">
                  <div class="prac-group-left">
                    <span class="prac-arrow">${isOpen ? '▾' : '▸'}</span>
                    <div>
                      <div class="prac-group-title">${esc(termKey)}</div>
                      <div class="muted" style="font-size:11.5px">共 ${items.length} 条 · 待复习 ${gDue} · 已掌握 ${gMastered}</div>
                    </div>
                  </div>
                  <button class="btn btn-outline btn-sm" style="flex-shrink:0" onclick="event.stopPropagation();MemoryApp.startPracticeGroup('${safeKey}')">本册开背</button>
                </div>
                ${cardsHtml}
              </div>
            `;
          })
          .join('')
      : '<div class="card" style="text-align:center;padding:24px"><div class="muted">没有找到匹配的知识点，换个关键词试试</div></div>';

    const wrongCount = allSubjectCards.filter((c) => srsMap[c.id] && srsMap[c.id].wrongCount > 0).length;
    const bmSet = new Set(Store.getBookmarks());
    const bmCount = allSubjectCards.filter((c) => bmSet.has(c.id)).length;
    const subjKey = `${ui.practiceTrack}|${ui.practiceSubject}`;
    const isFocused = Store.getFocusSubjects().includes(subjKey);

    return `
      <div class="card" style="margin-bottom:10px;padding:13px 15px">
        <div class="row">
          <div>
            <div style="font-size:15.5px;font-weight:700">${esc(ui.practiceSubject)} <span class="muted" style="font-weight:500;font-size:12.5px">共 ${filtered.length} 条 · 待复习 ${dueCount}</span></div>
            <div class="muted">${ui.practiceTrack === 'adult' ? '考纲高频必背 · 点击专题标题可折叠/展开' : '人教版考纲必背（四年级起至高三）· 点击学期标题可折叠/展开'}</div>
          </div>
          <button class="btn btn-primary btn-sm" style="flex-shrink:0" onclick="MemoryApp.startPracticeBatch()">开始背诵</button>
        </div>
        <div class="action-bar-center" style="margin-top:10px">
          <button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleFocusSubject('${subjKey}')">${isFocused ? '已设为首页主攻' : '设为主攻学科'}</button>
          ${
            wrongCount > 0
              ? `<button class="btn btn-outline btn-sm" style="color:#DC2626;border-color:rgba(220,38,38,0.35)" onclick="MemoryApp.startSubjectWrongPractice()">错题本 (${wrongCount})</button>`
              : ''
          }
          ${
            bmCount > 0
              ? `<button class="btn btn-outline btn-sm" style="color:#D97706;border-color:rgba(217,119,6,0.35)" onclick="MemoryApp.startSubjectBookmarkPractice()">收藏本 (${bmCount})</button>`
              : ''
          }
        </div>
      </div>

      ${
        phases.length > 2
          ? `<div class="chip-row chip-row-scroll" style="margin-bottom:8px">
               ${phases
                 .map((ph) => {
                   const cnt = ph === '全部' ? allSubjectCards.length : allSubjectCards.filter((c) => (c.phase || '小学') === ph).length;
                   return `<button class="chip ${ui.practicePhase === ph ? 'active' : ''}" onclick="MemoryApp.setPracticePhase('${esc(ph)}')">${esc(ph)} (${cnt})</button>`;
                 })
                 .join('')}
             </div>`
          : ''
      }

      ${
        grades.length > 2
          ? `<div class="chip-row chip-row-scroll" style="margin-bottom:10px">
               ${grades
                 .map((g) => {
                   const cnt = g === '全部' ? phaseCards.length : phaseCards.filter((c) => (c.grade || '其他') === g).length;
                   return `<button class="chip ${ui.practiceGrade === g ? 'active' : ''}" onclick="MemoryApp.setPracticeGrade('${esc(g)}')">${esc(g)} (${cnt})</button>`;
                 })
                 .join('')}
             </div>`
          : ''
      }

      ${ui.practiceTrack === 'k12' && ui.practiceSubject === '英语'
        ? `<div class="card" style="margin-bottom:12px;text-align:center;padding:14px">
             <div style="font-weight:700;margin-bottom:6px">小学 · 初中 · 高中核心词场景助记</div>
             <a class="btn btn-outline btn-sm" href="./english-scenes.html">集中查看与检查助记</a>
           </div>` : ''}

      <input class="input" style="margin-bottom:12px" value="${esc(ui.practiceSearch)}" placeholder="搜索本学科诗名、单词或考点关键词..." oninput="MemoryApp.setPracticeSearch(this.value)" />

      ${groupsHtml}
    `;
  }

  function getCurrentPracticePool() {
    return PracticeData.filter((c) => {
      if (c.track !== ui.practiceTrack) return false;
      if (ui.practiceSubject !== '全部' && c.subject !== ui.practiceSubject) {
        return false;
      }
      return true;
    });
  }

  function startPracticeBatch() {
    const pool = getCurrentPracticePool();
    if (!pool.length) return;
    const srsMap = Store.getProgress().srsMap || {};
    const firstDue = pool.find((c) => SRS.isDue(srsMap[c.id])) || pool[0];
    openPracticeCard(firstDue.id);
  }

  function openPracticeCard(cardId) {
    const pool = getCurrentPracticePool();
    const target = pool.find((c) => c.id === cardId) || pool[0];
    if (!target) return;
    const sameTerm = pool.filter((c) => (c.term || c.stage) === (target.term || target.stage));
    let subPool = sameTerm.length ? sameTerm : pool;
    let idx = Math.max(0, subPool.findIndex((c) => c.id === target.id));
    if (subPool.length > 60) {
      const start = Math.max(0, idx - 25);
      subPool = subPool.slice(start, start + 60);
      idx = Math.max(0, subPool.findIndex((c) => c.id === target.id));
    }
    ui.studyView = {
      cards: subPool,
      idx,
      step: 'learn',
      chosen: '',
      answered: false,
      isRight: false,
      nextLabel: ''
    };
    pushView('practiceStudy');
  }

  function isPoemCard(card) {
    if (!card || card.subject !== '语文') return false;
    const f = String(card.front || '');
    const d = String(card.detail || '');
    if (!f.includes('《')) return false;
    // 文言散文/名句摘录走左对齐分句排版，不居中（《木兰诗》等真古诗除外）
    if (/(?:论语|铭|说|记|表|序|赋|传|劝学|六国论)/.test(f) && !/诗|词|歌|行|谣|曲|吟/.test(f)) {
      return false;
    }
    if (d.length > 160) return false;
    return /[，。！？；]/.test(d);
  }

  function formatPoemLines(raw) {
    const text = String(raw || '').trim();
    if (!text) return [];
    const lines = [];
    const sections = text.split(/\n+|\s*[｜|]\s*/).map((s) => s.trim()).filter(Boolean);
    sections.forEach((sec, sIdx) => {
      if (sIdx > 0) lines.push('---');
      const rawSents = sec.match(/[^。！？；]+[。！？；]?/g) || [sec];
      const merged = [];
      for (let i = 0; i < rawSents.length; i++) {
        const cur = rawSents[i].trim();
        if (!cur) continue;
        const next = rawSents[i + 1] ? rawSents[i + 1].trim() : '';
        if (
          /[？！]$/.test(cur) &&
          !cur.includes('，') &&
          cur.length <= 10 &&
          next &&
          /[。！？]$/.test(next) &&
          !next.includes('，') &&
          next.length <= 10
        ) {
          merged.push(cur + next);
          i += 1;
        } else {
          merged.push(cur);
        }
      }
      merged.forEach((m) => lines.push(m));
    });
    return lines;
  }

  function renderInlineRich(text) {
    let s = esc(String(text || ''));
    // 将遗留的 **加粗** 和 `代码` 转为干净 HTML，绝不显示裸星号/反引号
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong class="study-key">$1</strong>');
    s = s.replace(/`([^`]+)`/g, '<code class="study-code">$1</code>');
    return s;
  }

  function highlightLeadKey(text) {
    const raw = String(text || '');
    const m = raw.match(/^([^：:]{2,16}[：:])\s*(.+)$/);
    if (m && !m[1].includes('**')) {
      return `<strong class="study-key">${esc(m[1])}</strong>${renderInlineRich(m[2])}`;
    }
    return renderInlineRich(raw);
  }

  function formatStudyDetail(card) {
    const raw = String((card && card.detail) || '').trim();
    if (!raw) return '';

    // 1. 古诗词专属宋体居中精排（五言成联一行、七言/词按逗号优雅折成两半句，绝不中途乱断行）
    if (isPoemCard(card)) {
      const lines = formatPoemLines(raw);
      return `<div class="study-poem">${lines
        .map((ln) => {
          if (ln === '---') return '<div class="poem-sep"></div>';
          if (ln.length > 13 && ln.includes('，')) {
            const halves = ln.split(/(?<=，)/).map((s) => s.trim()).filter(Boolean);
            return `<div class="poem-line poem-line-split">${halves.map((h) => `<span class="poem-half">${esc(h)}</span>`).join('')}</div>`;
          }
          return `<div class="poem-line">${esc(ln)}</div>`;
        })
        .join('')}</div>`;
    }

    // 2. 英语单词专属对齐排版（释义 / 搭配分行对齐）
    if (card && ['英语', '考研英语', '四六级', '雅思托福'].includes(card.subject)) {
      const parts = raw.split(/\s*[｜|]\s*/).map((s) => s.trim()).filter(Boolean);
      return `<div class="study-prose">${parts
        .map((p, idx) => {
          if (idx === 0 && !/^常用搭配/.test(p)) {
            return `<div class="study-kv"><span class="study-kv-label">释义</span><span class="study-kv-val">${renderInlineRich(p)}</span></div>`;
          }
          const clean = p.replace(/^常用搭配[：:]\s*/, '');
          return `<div class="study-kv"><span class="study-kv-label">搭配</span><span class="study-kv-val">${renderInlineRich(clean)}</span></div>`;
        })
        .join('')}</div>`;
    }

    // 3. 通用考点：全部严格左对齐，自动识别编号列表、时间轴箭头、公式对照表与长段分句
    const chunks = raw
      .split(/\n+|\s*[｜|]\s*/)
      .map((s) => s.trim())
      .filter(Boolean);

    const htmlParts = [];
    chunks.forEach((seg, cIdx) => {
      if (cIdx > 0 && card && card.subject === '语文') {
        htmlParts.push('<div class="study-divider"></div>');
      }

      // 3a. 等式对照表（如 百化分 1/6=16.7%、1/7=14.3%...）
      const eqItems = seg.replace(/[。！]$/, '').split('、').map((s) => s.trim()).filter(Boolean);
      if (eqItems.length >= 4 && eqItems.filter((x) => x.includes('=')).length >= 4) {
        htmlParts.push(
          `<div class="study-grid-2">${eqItems.map((it) => `<div class="study-grid-cell">${renderInlineRich(it)}</div>`).join('')}</div>`
        );
        return;
      }

      // 3b. ①②③ / 1、2、3、 / （1）（2） 编号列表 → 严格双列网格对齐
      const hasCircled = /[①②③④⑤⑥⑦⑧⑨⑩]/.test(seg);
      const hasNumEnum = /(?:^|[\s；。：:])[1-9]、/.test(seg) && /[2-9]、/.test(seg);
      const hasParenEnum = /（1）/.test(seg) && /（2）/.test(seg);
      if (hasCircled || hasNumEnum || hasParenEnum) {
        const splitRe = hasCircled
          ? /(?=[①②③④⑤⑥⑦⑧⑨⑩])/
          : hasParenEnum
          ? /(?=（[1-9]）)/
          : /(?=(?:^|[\s；。：:])[1-9]、)/;
        const itemRe = hasCircled
          ? /^([①②③④⑤⑥⑦⑧⑨⑩])\s*(.+)$/
          : hasParenEnum
          ? /^(（[1-9]）)\s*(.+)$/
          : /^[；。：:\s]*([1-9]、)\s*(.+)$/;

        const parts = seg.split(splitRe).map((s) => s.trim()).filter(Boolean);
        const listItems = [];
        parts.forEach((p) => {
          const m = p.match(itemRe);
          if (m) {
            listItems.push(
              `<div class="study-ol-item"><span class="study-ol-num">${esc(m[1])}</span><span class="study-ol-txt">${highlightLeadKey(m[2])}</span></div>`
            );
          } else {
            if (listItems.length) {
              htmlParts.push(`<div class="study-ol">${listItems.join('')}</div>`);
              listItems.length = 0;
            }
            htmlParts.push(`<p class="study-para">${highlightLeadKey(p)}</p>`);
          }
        });
        if (listItems.length) {
          htmlParts.push(`<div class="study-ol">${listItems.join('')}</div>`);
        }
        return;
      }

      // 3c. 多步箭头时间轴/流程（>=3 个 → 且较长）→ 严格双列对齐步骤
      if ((seg.match(/→/g) || []).length >= 3 && seg.length > 55) {
        const steps = seg.split(/\s*→\s*/).map((s) => s.trim()).filter(Boolean);
        htmlParts.push(
          `<div class="study-ol">${steps
            .map((st, idx) => `<div class="study-ol-item"><span class="study-ol-num">${idx + 1}.</span><span class="study-ol-txt">${highlightLeadKey(st)}</span></div>`)
            .join('')}</div>`
        );
        return;
      }

      // 3d. 分号并列要点
      if (seg.includes('；') && seg.split('；').filter((x) => x.trim()).length >= 2) {
        const parts = seg.split('；').map((s) => s.trim()).filter(Boolean);
        parts.forEach((p, i) => {
          const ended = /[。！？.]$/.test(p) ? p : p + (i === parts.length - 1 ? '' : '；');
          htmlParts.push(`<p class="study-para">${highlightLeadKey(ended)}</p>`);
        });
        return;
      }

      // 3e. 多句长段按句号/问号/叹号分行
      if (seg.length > 42 && /[。！？]/.test(seg)) {
        const sents = seg.match(/[^。！？]+[。！？]?/g) || [seg];
        sents.map((s) => s.trim()).filter(Boolean).forEach((p) => {
          htmlParts.push(`<p class="study-para">${highlightLeadKey(p)}</p>`);
        });
        return;
      }

      // 3f. 超长排比单句（>85字无句号/分号，有多个逗号）按逗号分行
      if (seg.length > 85 && (seg.match(/，/g) || []).length >= 3) {
        const clauses = seg.split(/(?<=，)/).map((s) => s.trim()).filter(Boolean);
        clauses.forEach((p) => htmlParts.push(`<p class="study-para">${highlightLeadKey(p)}</p>`));
        return;
      }

      htmlParts.push(`<p class="study-para">${highlightLeadKey(seg)}</p>`);
    });

    return `<div class="study-prose">${htmlParts.join('')}</div>`;
  }

  let ttsAudio = null;
  let ttsRequestId = 0;
  function speakEnglishWord(rawWord) {
    const clean = String(rawWord || '').replace(/\/[^/]+\//g, '').trim();
    if (!clean) return;
    const requestId = ++ttsRequestId;
    let usedFallback = false;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    const tryWebSpeech = (error) => {
      if (requestId !== ttsRequestId || usedFallback || (error && error.name === 'AbortError')) return;
      usedFallback = true;
      try {
        if (typeof window !== 'undefined' && window.speechSynthesis && typeof SpeechSynthesisUtterance !== 'undefined') {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(clean);
          u.lang = 'en-US';
          u.rate = 0.92;
          window.speechSynthesis.speak(u);
          return;
        }
      } catch (e) {}
      toast('当前浏览器暂不支持离线朗读');
    };
    try {
      if (typeof Audio !== 'undefined') {
        if (ttsAudio) {
          ttsAudio.onerror = null;
          ttsAudio.pause();
          ttsAudio.currentTime = 0;
        }
        const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
        ttsAudio = new Audio(url);
        ttsAudio.onerror = tryWebSpeech;
        const p = ttsAudio.play();
        if (p && typeof p.catch === 'function') p.catch(tryWebSpeech);
        return;
      }
    } catch (e) {}
    tryWebSpeech();
  }

  function extractCardNumberCodes(card) {
    const text = `${(card && card.front) || ''} ${(card && card.detail) || ''}`;
    const matches = text.match(/\d{2,4}/g) || [];
    const seen = new Set();
    const nums = [];
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      if (!seen.has(m)) {
        seen.add(m);
        nums.push(m);
      }
      if (nums.length >= 6) break;
    }
    if (!nums.length) return [];
    const numCodes = (Store.getTools() && Store.getTools().numberCodes) || Codes.DEFAULT_NUMBER_CODES;
    return nums.map((numStr) => {
      const pairs = [];
      let s = numStr;
      if (s.length % 2 === 1) s = '0' + s;
      for (let i = 0; i < s.length; i += 2) {
        const pair = s.slice(i, i + 2);
        const info = numCodes[pair] || Codes.DEFAULT_NUMBER_CODES[pair] || { word: pair };
        pairs.push({ code: pair, word: info.word || pair, img: `./img/num/${pair}.webp` });
      }
      return { raw: numStr, pairs };
    });
  }

  function toggleStudyNumberCodes() {
    ui.studyShowCodes = !ui.studyShowCodes;
    render();
  }

  function toggleStudyHidePoem() {
    ui.studyHidePoem = !ui.studyHidePoem;
    render();
  }

  function openPoemZoom(src, title) {
    const mask = document.getElementById('code-lightbox');
    const img = document.getElementById('code-lightbox-img');
    const keyEl = document.getElementById('code-lightbox-key');
    const wordEl = document.getElementById('code-lightbox-word');
    if (!mask || !img || !keyEl || !wordEl) return;
    currentZoom = null;
    img.src = src;
    img.alt = title || '教材插图';
    keyEl.textContent = '教材原图';
    keyEl.classList.remove('red');
    wordEl.textContent = title || '';
    mask.classList.add('open');
  }

  function openQuickPalaceMount() {
    const s = ui.studyView;
    const card = s && s.cards[s.idx];
    if (!card) return;
    const floors = getAllPalaceFloors();
    if (!floors.length) {
      toast('记忆宫殿数据未加载');
      return;
    }
    ui.quickPalaceModal = {
      floor: palaceState.floor || 1,
      roomIdx: palaceState.roomIdx || 0,
      text: String(card.front || '').replace(/\/[^/]+\//g, '').trim()
    };
    render();
  }

  function closeQuickPalaceMount() {
    ui.quickPalaceModal = null;
    render();
  }

  function setQuickPalaceFloor(fl) {
    if (!ui.quickPalaceModal) return;
    ui.quickPalaceModal.floor = Number(fl) || 1;
    ui.quickPalaceModal.roomIdx = 0;
    render();
  }

  function setQuickPalaceRoom(rIdx) {
    if (!ui.quickPalaceModal) return;
    ui.quickPalaceModal.roomIdx = Number(rIdx) || 0;
    render();
  }

  function confirmQuickPalaceMount(locusIdx) {
    if (!ui.quickPalaceModal) return;
    const floors = getAllPalaceFloors();
    const fl = floors.find((f) => f.floor === ui.quickPalaceModal.floor) || floors[0];
    const room = fl && fl.rooms[ui.quickPalaceModal.roomIdx];
    const locus = room && room.loci[locusIdx];
    if (!room || !locus) return;
    const globalNum = (fl.floor - 1) * 100 + ui.quickPalaceModal.roomIdx * 10 + (locusIdx + 1);
    const notes = loadPalaceNotes();
    notes[globalNum] = {
      codeLabel: `${fl.floor}F·${room.name}`,
      text: ui.quickPalaceModal.text,
      img: ''
    };
    const spotName = locus.spot || locus.name || `第${locusIdx + 1}桩`;
    savePalaceNotes(notes);
    ui.quickPalaceModal = null;
    toast(`已挂入 ${fl.floor}F ${room.name} 第 ${locusIdx + 1} 桩（${spotName}）`);
    render();
  }

  function renderQuickPalaceModal() {
    const m = ui.quickPalaceModal;
    if (!m) return '';
    const floors = getAllPalaceFloors();
    const fl = floors.find((f) => f.floor === m.floor) || floors[0];
    if (!fl) return '';
    const room = fl.rooms[m.roomIdx] || fl.rooms[0];
    const notes = loadPalaceNotes();
    return `
      <div class="theme-mask show" onclick="MemoryApp.closeQuickPalaceMount()">
        <div class="theme-sheet" style="max-height:82vh;overflow-y:auto" onclick="event.stopPropagation()">
          <div class="row" style="margin-bottom:8px">
            <strong style="font-size:15px">挂入千桩记忆宫殿</strong>
            <button class="btn btn-outline btn-sm" onclick="MemoryApp.closeQuickPalaceMount()">关闭</button>
          </div>
          <div class="muted" style="font-size:12px;margin-bottom:10px">挂载内容：<strong>${esc(m.text)}</strong></div>
          <div class="muted" style="font-size:11.5px;margin-bottom:4px">1. 选择楼层</div>
          <div class="chip-row" style="margin-bottom:8px">
            ${floors
              .map((f) => `<button class="chip ${f.floor === fl.floor ? 'active' : ''}" onclick="MemoryApp.setQuickPalaceFloor(${f.floor})">${f.floor}F</button>`)
              .join('')}
          </div>
          <div class="muted" style="font-size:11.5px;margin-bottom:4px">2. 选择房间</div>
          <div class="chip-row" style="margin-bottom:10px">
            ${fl.rooms
              .map((r, idx) => `<button class="chip ${idx === m.roomIdx ? 'active' : ''}" onclick="MemoryApp.setQuickPalaceRoom(${idx})">${esc(r.name)}</button>`)
              .join('')}
          </div>
          <div class="muted" style="font-size:11.5px;margin-bottom:6px">3. 点击桩位直接挂载</div>
          <div class="quick-loci-grid">
            ${room.loci
              .map((loc, idx) => {
                const gNum = (fl.floor - 1) * 100 + m.roomIdx * 10 + (idx + 1);
                const existing = normalizePalaceNote(notes[gNum]);
                const spotName = loc.spot || loc.name || `第${idx + 1}桩`;
                return `
                  <button class="quick-locus-btn ${existing ? 'has-note' : ''}" onclick="MemoryApp.confirmQuickPalaceMount(${idx})">
                    <span class="quick-locus-idx">${idx + 1}. ${esc(spotName)}</span>
                    <span class="quick-locus-sub">${existing ? esc(existing.text || existing.codeLabel || '已挂') : '空桩 · 点击挂载'}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderStudyHeader(card) {
    const front = String(card.front || '').trim();
    // 古诗词：《标题》· 作者 拆成居中标题 + 作者行
    if (isPoemCard(card)) {
      const m = front.match(/^(.+?)\s*[·・]\s*(.+)$/);
      if (m) {
        return `
          <div class="study-poem-head">
            <div class="study-poem-title">${esc(m[1])}</div>
            <div class="study-poem-author">${esc(m[2])}</div>
          </div>
        `;
      }
      return `<div class="study-poem-head"><div class="study-poem-title">${esc(front)}</div></div>`;
    }
    // 英语单词：word /phonetic/ 拆成单词 + 音标 + 真人朗读按钮
    if (['英语', '考研英语', '四六级', '雅思托福'].includes(card.subject)) {
      const m = front.match(/^([^\s/]+)\s+(\/[^/]+\/)$/);
      const wordText = m ? m[1] : front;
      const phoneticText = m ? m[2] : '';
      const safeWord = esc(wordText).replace(/'/g, "\\'");
      return `
        <div class="study-en-head">
          <div class="study-en-top">
            <div class="study-title" style="margin-bottom:0">${esc(wordText)}</div>
            <button class="en-speak-btn" onclick="MemoryApp.speakEnglishWord('${safeWord}')" aria-label="朗读单词">
              ${ICONS.audio}
              <span>发音</span>
            </button>
          </div>
          ${phoneticText ? `<div class="study-phonetic">${esc(phoneticText)}</div>` : ''}
        </div>
      `;
    }
    return `<div class="study-title">${esc(front)}</div>`;
  }

  function toggleStudyBookmark() {
    const s = ui.studyView;
    const card = s && s.cards[s.idx];
    if (!card) return;
    const added = Store.toggleBookmark(card.id);
    toast(added ? '已加入收藏本' : '已取消收藏');
    render();
  }

  function markStudyMastered() {
    const s = ui.studyView;
    const card = s && s.cards[s.idx];
    if (!card) return;
    const p = Store.getProgress();
    const cur = (p.srsMap || {})[card.id] || {};
    const nextAt = Date.now() + 7 * 86400 * 1000;
    p.srsMap = {
      ...(p.srsMap || {}),
      [card.id]: {
        level: Math.max(3, cur.level || 0),
        reviews: (cur.reviews || 0) + 1,
        wrongCount: cur.wrongCount || 0,
        lastReviewAt: Date.now(),
        nextReviewAt: nextAt
      }
    };
    Store.saveProgress(p);
    Store.logActivity('cards', 1);
    s.sessionSkipped = (s.sessionSkipped || 0) + 1;
    toast('已标熟（7天后再复查）');
    nextStudyCard();
  }

  function reviewSessionWrongs() {
    const s = ui.studyView;
    if (!s || !s.sessionWrongIds || !s.sessionWrongIds.length) return;
    const wrongSet = new Set(s.sessionWrongIds);
    const wrongCards = s.cards.filter((c) => wrongSet.has(c.id));
    if (!wrongCards.length) return;
    ui.studyView = createStudySession(wrongCards, 0);
    render();
  }

  function renderPracticeStudy() {
    const s = ui.studyView;
    if (!s || !s.cards || !s.cards.length) return '<div class="card">暂无知识点</div>';

    // 本轮完成结算页（正向反馈 + 错题立刻复盘闭环）
    if (s.completed) {
      const tested = (s.sessionRight || 0) + (s.sessionWrong || 0);
      const acc = tested > 0 ? Math.round(((s.sessionRight || 0) / tested) * 100) : 100;
      const streak = Store.getStreakDays();
      const wrongCnt = (s.sessionWrongIds || []).length;
      return `
        <div class="card study-summary-card">
          <div class="summary-badge">${acc >= 85 ? '表现优秀' : '稳步推进'}</div>
          <div class="summary-title">本轮背诵已完成！</div>
          <div class="muted" style="margin-bottom:18px">已同步更新艾宾浩斯间隔复习计划 · 连续打卡 ${streak} 天</div>
          <div class="kpi-grid" style="margin-bottom:18px">
            <div class="kpi-box"><div class="kpi-num">${s.cards.length}</div><div class="kpi-label">本轮完成</div></div>
            <div class="kpi-box"><div class="kpi-num">${acc}%</div><div class="kpi-label">检测正确率</div></div>
            <div class="kpi-box"><div class="kpi-num">${s.sessionSkipped || 0}</div><div class="kpi-label">已熟跳过</div></div>
          </div>
          ${
            wrongCnt > 0
              ? `<button class="btn btn-primary" style="margin-bottom:10px" onclick="MemoryApp.reviewSessionWrongs()">立刻复盘本轮错题 (${wrongCnt} 条)</button>`
              : ''
          }
          <button class="btn ${wrongCnt > 0 ? 'btn-outline' : 'btn-primary'}" onclick="MemoryApp.goBack()">返回学科目录</button>
        </div>
      `;
    }

    const card = s.cards[s.idx];
    if (!card) return '<div class="card">暂无知识点</div>';
    const isStarred = Store.isBookmarked(card.id);
    const progPct = Math.round(((s.idx + (s.answered ? 1 : 0)) / s.cards.length) * 100);

    let body = '';
    if (s.step === 'learn') {
      const metaLabel = [card.grade, card.term].filter(Boolean).join(' · ');
      const poemCls = isPoemCard(card) ? 'is-poem' : '';
      const numGroups = extractCardNumberCodes(card);
      const numCodesHtml =
        numGroups.length && ui.studyShowCodes
          ? `
            <div class="study-num-panel">
              <div class="study-num-title">数字 → 00–99 个人编码拆解</div>
              ${numGroups
                .map(
                  (g) => `
                  <div class="study-num-row">
                    <span class="study-num-raw">${esc(g.raw)}</span>
                    <div class="study-num-chips">
                      ${g.pairs
                        .map(
                          (p) => `
                          <span class="study-num-chip">
                            <img src="${p.img}" alt="${p.code}" loading="lazy" />
                            <span><b>${p.code}</b> ${esc(p.word)}</span>
                          </span>
                        `
                        )
                        .join('')}
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          `
          : '';

      const scene = card.sceneMnemonic && card.sceneMnemonic.ready === true ? card.sceneMnemonic : null;
      const mnemonicHtml = scene
        ? `<div class="study-mnemonic-box">
            <div class="study-mnemonic-head">${esc({'word-parts':'构词拆解','causal-sound':'因果谐音','word-family':'词族串记','letter-shape':'字母象形'}[scene.kind] || '记忆助记')}</div>
            ${scene.cue ? `<div class="study-scene-cue">${esc(scene.cue)}</div>` : ''}
            <div class="study-mnemonic-txt">${esc(scene.scene)}</div>
            ${scene.link ? `<div class="study-scene-link">${esc(scene.link)}</div>` : ''}
            ${scene.recall ? `<details class="study-scene-recall"><summary>情景回想</summary><p>${esc(scene.recall)}</p></details>` : ''}
            ${scene.kind === 'causal-sound' ? '<div class="muted study-scene-note">大白话钩子只帮联想；标准读音请点上方发音。</div>' : ''}
          </div>`
        : card.mnemonic
        ? `
          <div class="study-mnemonic-box">
            <div class="study-mnemonic-head">${esc(card.methodType || '联想助记')}</div>
            <div class="study-mnemonic-txt">${esc(card.mnemonic)}</div>
          </div>
        `
        : '';

      const poemFigHtml = card.poemImg
        ? `
          <div class="study-poem-fig">
            <img
              src="${esc(card.poemImg)}"
              alt="${esc(card.front)} 教材插图"
              class="study-poem-img"
              loading="lazy"
              onclick="MemoryApp.openPoemZoom('${esc(card.poemImg)}', '${esc(card.front)}')"
            />
            <div class="study-poem-fig-bar">
              <span class="muted" style="font-size:11.5px">统编教材高清原图 · 点击放大</span>
              <button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleStudyHidePoem()">${ui.studyHidePoem ? '显示诗句' : '看图背诗'}</button>
            </div>
          </div>
        `
        : '';

      const studyBodyHtml =
        card.poemImg && ui.studyHidePoem
          ? `<div class="study-poem-mask" onclick="MemoryApp.toggleStudyHidePoem()">
              <div class="study-poem-mask-title">看图背诵模式</div>
              <div class="muted" style="font-size:12.5px">盯着上方教材配图，按画面顺序背出全诗；背完点这里或「显示诗句」核对</div>
            </div>`
          : `<div class="study-body">${formatStudyDetail(card)}</div>`;

      body = `
        <div class="card study-card ${poemCls}">
          ${metaLabel ? `<div class="study-meta">${esc(metaLabel)}</div>` : ''}
          ${renderStudyHeader(card)}
          ${poemFigHtml}
          ${studyBodyHtml}
          ${card.poemImg && ui.studyHidePoem ? '' : mnemonicHtml}
          <div class="study-tools-bar">
            ${
              numGroups.length
                ? `<button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleStudyNumberCodes()">${ui.studyShowCodes ? '收起数字编码' : `数字转编码 (${numGroups.length})`}</button>`
                : ''
            }
            <button class="btn btn-outline btn-sm" onclick="MemoryApp.openQuickPalaceMount()">挂入宫殿</button>
            <button class="btn btn-outline btn-sm" onclick="MemoryApp.markStudyMastered()">已熟·跳过</button>
          </div>
          ${numCodesHtml}
          <button class="btn btn-primary" style="margin-top:16px" onclick="MemoryApp.goStudyQuiz()">记住了，进入客观检测</button>
        </div>
        ${renderQuickPalaceModal()}
      `;
    } else {
      let qInput = '';
      if (card.quiz.type === 'choice') {
        qInput = card.quiz.options
          .map((opt) => {
            let cls = '';
            if (s.answered) {
              if (opt === card.quiz.answer) cls = 'opt-right';
              else if (opt === s.chosen) cls = 'opt-wrong';
            }
            return `<div class="opt-item ${cls}" onclick="MemoryApp.chooseStudyOpt('${esc(opt).replace(/'/g, "\\'")}')">${esc(opt)}</div>`;
          })
          .join('');
      } else {
        qInput = `
          <input id="study-fill-input" class="input" placeholder="请输入准确答案（忽略大小写与空格）" ${s.answered ? 'disabled' : ''} />
          ${!s.answered ? '<button class="btn btn-primary" style="margin-top:12px" onclick="MemoryApp.submitStudyFill()">提交校验</button>' : ''}
        `;
      }

      const fbHtml = s.answered
        ? `
          <div class="study-fb ${s.isRight ? 'ok' : 'bad'}">
            <div class="study-fb-head">${s.isRight ? '答对了，已延长间隔复习周期' : '答错了，已安排短期回炉复习'}</div>
            <div class="study-fb-row"><strong>正确答案：</strong>${esc(card.quiz.answer)}</div>
            <div class="study-fb-row"><strong>解析：</strong>${esc(card.quiz.explanation)}</div>
            <div class="study-fb-next">下次复习：${esc(s.nextLabel)}</div>
          </div>
          <button class="btn btn-accent" style="margin-top:16px" onclick="MemoryApp.nextStudyCard()">
            ${s.idx + 1 < s.cards.length ? '下一条知识点' : '查看本轮结算'}
          </button>
        `
        : '';

      body = `
        <div class="card study-card">
          <div class="study-meta">客观巩固检测</div>
          <div class="study-quiz-prompt">${esc(card.quiz.prompt)}</div>
          ${qInput}
          ${fbHtml}
        </div>
      `;
    }

    return `
      <div class="study-top-bar">
        <div class="row" style="margin-bottom:6px">
          <span class="muted" style="font-size:12px">${esc(card.subject)} · 第 ${s.idx + 1} / ${s.cards.length} 条</span>
          <button class="star-btn ${isStarred ? 'starred' : ''}" onclick="MemoryApp.toggleStudyBookmark()">${isStarred ? '已收藏 ★' : '收藏 ☆'}</button>
        </div>
        <div class="study-prog-track"><div class="study-prog-fill" style="width:${progPct}%"></div></div>
      </div>
      ${body}
    `;
  }

  function goStudyQuiz() {
    ui.studyView.step = 'quiz';
    ui.studyView.chosen = '';
    ui.studyView.answered = false;
    render();
  }

  function finishStudyAnswer(correct) {
    const s = ui.studyView;
    const card = s.cards[s.idx];
    s.answered = true;
    s.isRight = correct;
    if (correct) {
      s.sessionRight = (s.sessionRight || 0) + 1;
    } else {
      s.sessionWrong = (s.sessionWrong || 0) + 1;
      if (!s.sessionWrongIds) s.sessionWrongIds = [];
      if (!s.sessionWrongIds.includes(card.id)) s.sessionWrongIds.push(card.id);
    }
    const p = Store.getProgress();
    const updated = SRS.evaluate((p.srsMap || {})[card.id], correct);
    p.srsMap = { ...(p.srsMap || {}), [card.id]: updated };
    Store.saveProgress(p);
    Store.logActivity('cards', 1);
    s.nextLabel = SRS.formatNext(updated.nextReviewAt);
    render();
  }

  function chooseStudyOpt(opt) {
    if (ui.studyView.answered) return;
    ui.studyView.chosen = opt;
    finishStudyAnswer(opt === ui.studyView.cards[ui.studyView.idx].quiz.answer);
  }

  function submitStudyFill() {
    const el = document.getElementById('study-fill-input');
    const ans = String(el ? el.value : '').trim().toLowerCase();
    const exp = String(ui.studyView.cards[ui.studyView.idx].quiz.answer || '').trim().toLowerCase();
    finishStudyAnswer(ans === exp);
  }

  function nextStudyCard() {
    const s = ui.studyView;
    ui.studyShowCodes = false;
    ui.studyHidePoem = false;
    if (s.idx + 1 < s.cards.length) {
      s.idx += 1;
      s.step = 'learn';
      s.answered = false;
      render();
    } else {
      s.completed = true;
      render();
    }
  }

  /* ==================== 4. 我的模块 ==================== */
  function toggleMineIdentity() {
    ui.mineIdentityOpen = !ui.mineIdentityOpen;
    render();
  }

  function toggleMineRedeem() {
    ui.mineRedeemOpen = !ui.mineRedeemOpen;
    render();
  }

  function renderMineHome() {
    const p = Store.getProgress();
    const profile = Store.getProfile();
    const streak = Store.getStreakDays(p);
    const srsVals = Object.values(p.srsMap || {});
    const masteredCnt = srsVals.filter((x) => x && x.level >= 2).length;
    const bmCnt = Store.getBookmarks().length;
    const vipActive = (p.vipExpireAt || 0) > Date.now();
    const vipDate = vipActive ? new Date(p.vipExpireAt).toISOString().slice(0, 10) : '';
    const lastBk = Store.getLastBackupAt();
    const bkText = lastBk ? `上次导出：${new Date(lastBk).toISOString().slice(0, 10)}` : '本地 IndexedDB 自动双写守护中';
    const curThemeObj = THEMES.find((t) => t.key === currentTheme) || THEMES[0];

    return `
      <div class="hero hero-dark" style="margin-bottom:12px">
        <div class="row">
          <div>
            <div class="hero-title">${profile.identityLabel ? esc(profile.identityLabel) : '记忆训练者'}</div>
            <div class="hero-sub">${vipActive ? 'VIP 有效至 ' + vipDate : `连续打卡 ${streak} 天 · 本地进度守护中`}</div>
          </div>
          <button class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#FFF;border:1px solid rgba(255,255,255,0.28)" onclick="MemoryApp.toggleMineIdentity()">切换身份</button>
        </div>
      </div>

      ${
        ui.mineIdentityOpen
          ? `
            <div class="card" style="margin-bottom:12px;padding:12px 14px">
              <div class="row" style="margin-bottom:8px">
                <strong style="font-size:13.5px">选择备考身份（一键配置主攻与每日目标）</strong>
                <button class="btn btn-outline btn-sm" onclick="MemoryApp.toggleMineIdentity()">收起</button>
              </div>
              <div class="chip-row chip-row-center" style="margin:0">
                ${Store.IDENTITY_PRESETS.map(
                  (pr) => `<button class="chip ${profile.identityKey === pr.key ? 'active' : ''}" onclick="MemoryApp.selectIdentityPreset('${pr.key}')">${esc(pr.label)}</button>`
                ).join('')}
              </div>
            </div>
          `
          : ''
      }

      <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px">
        <div class="stat-card"><div class="stat-val">${streak}</div><div class="muted">连续天</div></div>
        <div class="stat-card"><div class="stat-val">${masteredCnt}</div><div class="muted">已掌握</div></div>
        <div class="stat-card"><div class="stat-val">${bmCnt}</div><div class="muted">收藏本</div></div>
        <div class="stat-card"><div class="stat-val">${(p.arenaRecords || []).length}</div><div class="muted">竞技轮</div></div>
      </div>

      <div class="mine-list-card">
        <div class="mine-row" onclick="MemoryApp.openThemePicker()">
          <div>
            <div class="mine-row-title">外观主题风格</div>
            <div class="muted" style="font-size:11.5px">当前：${esc(curThemeObj.name)}（10 套风格可选）</div>
          </div>
          <span class="mine-arrow">›</span>
        </div>
        <div class="mine-row" onclick="MemoryApp.openHomeSub('homePlan')">
          <div>
            <div class="mine-row-title">每日学习计划</div>
            <div class="muted" style="font-size:11.5px">自定义每日背诵条数与 7 天活跃看板</div>
          </div>
          <span class="mine-arrow">›</span>
        </div>
        <div class="mine-row" onclick="MemoryApp.toggleMineRedeem()">
          <div>
            <div class="mine-row-title">兑换码解锁</div>
            <div class="muted" style="font-size:11.5px">输入体验码（VIP2026 / K12FREE）</div>
          </div>
          <span class="mine-arrow">${ui.mineRedeemOpen ? '▾' : '›'}</span>
        </div>
        ${
          ui.mineRedeemOpen
            ? `
              <div style="padding:0 14px 12px">
                <div class="row">
                  <input id="redeem-input" class="input" style="margin:0" placeholder="输入兑换码" />
                  <button class="btn btn-primary btn-sm" style="flex-shrink:0" onclick="MemoryApp.doRedeem()">激活</button>
                </div>
              </div>
            `
            : ''
        }
      </div>

      <div class="card" style="margin-top:12px">
        <div class="section-title">数据守护与备份</div>
        <div class="muted" style="margin-bottom:12px">${bkText}。建议定期导出备份文件，换设备也能一键恢复。</div>
        <div class="row">
          <button class="btn btn-outline btn-sm" style="flex:1" onclick="MemoryApp.downloadBackup()">导出备份</button>
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="MemoryApp.promptImportBackup()">恢复备份</button>
        </div>
      </div>
    `;
  }

  function doRedeem() {
    const inp = document.getElementById('redeem-input');
    const res = Store.redeemCode(inp ? inp.value : '');
    toast(res.message);
    if (res.ok) render();
  }

  function downloadBackup() {
    const json = Store.exportBackup();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `memory-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    toast('备份文件已导出');
  }

  function promptImportBackup() {
    const raw = window.prompt('请粘贴之前导出的 JSON 备份内容：');
    if (!raw) return;
    const res = Store.importBackup(raw);
    toast(res.message);
    if (res.ok) render();
  }

  const THEMES = [
    { key: 'neumorphism', name: '物理新拟态', desc: '默认 · 冷瓷浮雕钴蓝', bg: '#E8EDF3', accent: '#3B66F5' },
    { key: 'apple-light', name: '苹果极简白', desc: '大圆角 · 轻留白', bg: '#F5F5F7', accent: '#0071E3' },
    { key: 'apple-dark', name: '苹果深空黑', desc: 'OLED暗黑 · 高对比', bg: '#1C1C1E', accent: '#0A84FF' },
    { key: 'brutalism', name: '新粗野漫画', desc: '粗黑框 · 硬投影', bg: '#FFFBEB', accent: '#FF5722' },
    { key: 'glass', name: '液态毛玻璃', desc: '流光背景 · 磨砂卡', bg: '#E0E7FF', accent: '#4F46E5' },
    { key: 'guofeng', name: '国风宣纸', desc: '宋体书卷 · 朱砂印', bg: '#F5EFE2', accent: '#9E2A2B' },
    { key: 'cyberpunk', name: '赛博霓虹', desc: '科技发光 · 电竞感', bg: '#070B14', accent: '#00F0FF' },
    { key: 'swiss', name: '瑞士网格', desc: '零圆角 · 报刊极简', bg: '#FFFFFF', accent: '#E60012' },
    { key: 'app-clean', name: '清透薄荷', desc: '薄荷柔光 · 轻盈感', bg: '#E2F5F0', accent: '#2BB673' },
    { key: 'luxury', name: '商务黑金', desc: '丝绒黑 · 香槟金边', bg: '#101012', accent: '#D4AF37' }
  ];

  let currentTheme = localStorage.getItem('memweb_theme_v4') || 'neumorphism';

  function applyTheme(key, save) {
    const valid = THEMES.find((t) => t.key === key) || THEMES[0];
    currentTheme = valid.key;
    if (valid.key === 'app-clean') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', valid.key);
    }
    const label = document.getElementById('theme-pill-label');
    if (label) label.textContent = valid.name;
    if (save) {
      localStorage.setItem('memweb_theme_v4', valid.key);
      toast(`已切换：${valid.name}`);
    }
    renderThemeGrid();
  }

  function renderThemeGrid() {
    const grid = document.getElementById('theme-grid');
    if (!grid) return;
    grid.innerHTML = THEMES.map(
      (t) => `
        <button class="theme-opt ${currentTheme === t.key ? 'active' : ''}" onclick="MemoryApp.selectTheme('${t.key}')">
          <span class="theme-swatch" style="background:${t.bg}">
            <span class="theme-swatch-accent" style="background:${t.accent}"></span>
          </span>
          <div>
            <div style="font-size:13.5px;font-weight:700;color:var(--text)">${esc(t.name)}</div>
            <div style="font-size:11px;color:var(--muted)">${esc(t.desc)}</div>
          </div>
        </button>
      `
    ).join('');
  }

  function openThemePicker() {
    renderThemeGrid();
    const mask = document.getElementById('theme-mask');
    if (mask) mask.classList.add('open');
  }

  function closeThemePicker() {
    const mask = document.getElementById('theme-mask');
    if (mask) mask.classList.remove('open');
  }

  function selectTheme(key) {
    applyTheme(key, true);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(currentTheme, false);
    if (typeof history !== 'undefined' && history.replaceState) {
      try {
        history.replaceState(captureNavSnapshot(), '', `#/${ui.tab}`);
      } catch (e) {}
    }
    render();
    if (Guard && typeof Guard.init === 'function') {
      Guard.init(() => {
        toast('检测到缓存被清空，已从本地镜像自动恢复学习进度');
        render();
      });
    }
    const focusKeys = Store.getFocusSubjects();
    if (focusKeys.length && PracticeLoader && typeof PracticeLoader.loadSubjects === 'function') {
      PracticeLoader.loadSubjects(focusKeys).then(() => render());
    }
  });

  return {
    switchTab,
    goBack,
    openThemePicker,
    closeThemePicker,
    selectTheme,
    openHomeSub,
    editStudyPlan,
    startWeakPractice,
    setReviewMode,
    startTieredPractice,
    toggleShortPlanOpen,
    toggleShortPlanDay,
    editShortPlanGroup,
    resetShortPlanConfirm,
    setFocusMin,
    toggleFocusTimer,
    resetFocusTimer,
    openCourseStage,
    setCourseSeg,
    openCourseSubject,
    openCourseCustom,
    copyCustomRequest,
    openCourse,
    toggleCourseDir,
    selectLesson,
    answerLessonQuiz,
    markLessonDone,
    startArena,
    setArenaSeg,
    toggleArenaRecords,
    setArenaSize,
    setArenaOpt,
    toggleArenaHint,
    toggleArenaRowDone,
    setArenaPage,
    setArenaDeck,
    flipArenaCard,
    beginMemorize,
    enterRecall,
    setSuit,
    pickCard,
    removeCard,
    arenaBinInput,
    arenaBinBackspace,
    arenaBinClear,
    pickAbstractOrder,
    answerArenaDrill,
    submitRecall,
    resetArena,
    openCodes,
    setCodeTab,
    setCodeSearch,
    handlePokerCardTap,
    togglePokerFlip,
    toggleAllPokerFlip,
    openCodeZoom,
    stepCodeZoom,
    closeCodeZoom,
    editCode,
    resetCodes,
    openPalace,
    setPalaceTab,
    selectPalaceFloor,
    selectPalaceRoom,
    setPalaceMode,
    togglePalaceAllLabels,
    togglePalacePins,
    togglePalaceZoom,
    setPalaceSpeed,
    cyclePalaceSpeed,
    togglePalaceCruise,
    selectPalacePin,
    stepPalacePin,
    resetPalaceQuiz,
    openPalaceAttach,
    closePalaceAttach,
    setPalaceAttachTab,
    renderPalaceAttachGrid,
    pickPalaceAttachCode,
    savePalaceAttachText,
    clearPalaceAttach,
    fillRandomPalaceDemo,
    clearRoomPalaceNotes,
    editPalaceNote,
    addPalace,
    addLocus,
    editLocus,
    openPracticeSubject,
    setPracticePhase,
    setPracticeGrade,
    setPracticeSearch,
    togglePracticeGroup,
    startPracticeGroup,
    startAllDuePractice,
    startSubjectWrongPractice,
    startSubjectBookmarkPractice,
    startPracticeBatch,
    openPracticeCard,
    dismissBackupReminder,
    selectIdentityPreset,
    resumeLastStudied,
    goPickFocusFromHome,
    setPracticeSeg,
    toggleAdultCat,
    toggleFocusPicker,
    togglePracticeShowAll,
    toggleFocusSubject,
    speakEnglishWord,
    toggleStudyNumberCodes,
    toggleStudyHidePoem,
    openPoemZoom,
    toggleStudyBookmark,
    markStudyMastered,
    reviewSessionWrongs,
    openQuickPalaceMount,
    closeQuickPalaceMount,
    setQuickPalaceFloor,
    setQuickPalaceRoom,
    confirmQuickPalaceMount,
    toggleMineIdentity,
    toggleMineRedeem,
    goStudyQuiz,
    chooseStudyOpt,
    submitStudyFill,
    nextStudyCard,
    doRedeem,
    downloadBackup,
    promptImportBackup
  };
})();
