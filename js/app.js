// 记忆大师独立网站主控制器（纯静态、零外部依赖，方便后期无痛迁移至 App / 小程序）
window.MemoryApp = (function () {
  const Store = window.MemoryStore;
  const SRS = window.MemorySRS;
  const Codes = window.MEMORY_CODES_DATA;
  const CoursesData = window.MEMORY_COURSES_DATA;
  const PracticeData = window.MEMORY_PRACTICE_DATA;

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
        studyCardIds: ui.studyView && ui.studyView.cards ? ui.studyView.cards.map((c) => c.id) : [],
        studyIdx: ui.studyView ? ui.studyView.idx : 0,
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
      const defaultSizes = { speed_numbers: 20, speed_cards: 6, random_words: 8, spoken_numbers: 10 };
      ui.arena = {
        eventKey: ctx.arenaEventKey,
        phase: 'setup',
        targetSize: defaultSizes[ctx.arenaEventKey] || 10,
        showHint: true,
        elapsedSec: 0,
        targetDigits: '',
        targetCards: [],
        targetWords: [],
        recallText: '',
        recallWords: [],
        recallCards: [],
        activeSuit: 'S',
        spokenIndex: 0,
        spokenFinished: false,
        score: 0,
        diffRows: []
      };
    }

    render();
    window.scrollTo(0, 0);
    return true;
  }

  function pushHistoryState() {
    navSeq += 1;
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
    ui.tab = tab;
    ui.stack = [];
    pushHistoryState();
    render();
    window.scrollTo(0, 0);
  }

  function pushView(viewName, payload) {
    clearTimers();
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
  function renderHomeDashboard() {
    const plan = Store.getStudyPlan();
    const progress = Store.getProgress();
    const todayKey = Store.todayStr();
    const todayLog = (progress.dailyLog && progress.dailyLog[todayKey]) || { cards: 0, arena: 0, lessons: 0, total: 0 };
    const streak = Store.getStreakDays(progress);
    const srsMap = progress.srsMap || {};
    const dueNow = PracticeData.filter((c) => !srsMap[c.id] || SRS.isDue(srsMap[c.id])).length;

    const gridCards = [
      { title: '每日计划', sub: `今日活跃 ${todayLog.total} 次 · 7天看板`, glow: 'glow-blue', art: ART.calendar, action: `MemoryApp.openHomeSub('homePlan')` },
      { title: '复习提醒', sub: dueNow > 0 ? `${dueNow} 条到期待巩固` : '今日复习已清零', glow: 'glow-green', art: ART.clock, action: `MemoryApp.openHomeSub('homeReview')` },
      { title: '竞技练内功', sub: '世界脑力 10 项训练', glow: 'glow-amber', art: ART.bolt, action: `MemoryApp.switchTab('arena')` },
      { title: '实战背考点', sub: '中小学与考证刚需', glow: 'glow-purple', art: ART.book, action: `MemoryApp.switchTab('practice')` },
      { title: '人生轨迹课', sub: '按阶段系统学方法', glow: 'glow-teal', art: ART.grad, action: `MemoryApp.switchTab('courses')` },
      { title: '编码与宫殿', sub: '00-99 与个人地点桩', glow: 'glow-pink', art: ART.palace, action: `MemoryApp.openCodes()` },
      { title: '专注背诵', sub: `${focusState.minutes} 分钟番茄倒计时`, glow: 'glow-yellow', art: ART.bulb, action: `MemoryApp.openHomeSub('homeFocus')` },
      { title: '助记定制', sub: '专属资料定制拆解', glow: 'glow-indigo', art: ART.spark, action: `MemoryApp.openCourseCustom()` }
    ];

    return `
      <div class="welcome-card">
        <div class="welcome-top">
          <div style="flex:1">
            <div class="welcome-hi">hi，开始高效记忆吧！</div>
            <div class="welcome-desc">竞技记忆练内功，实战记忆为刚需。<br/>当前目标：${esc(plan.goalName)}</div>
          </div>
          <div class="welcome-art">${ART.heroBrain}</div>
        </div>
        <div class="welcome-bar">
          <div>
            <div class="welcome-bar-title">今日待复习 ${dueNow} 条</div>
            <div class="welcome-bar-sub">已连续学习 ${streak} 天 · 随时一键开练</div>
          </div>
          <button class="welcome-cta" onclick="MemoryApp.startAllDuePractice()">开始背诵</button>
        </div>
      </div>

      <div class="section-bar">
        <div class="section-bar-title">智学功能中心</div>
      </div>

      <div class="app-grid">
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

  function renderHomeReviewView() {
    const progress = Store.getProgress();
    const srsMap = progress.srsMap || {};
    const now = Date.now();
    let dueNow = 0;
    let dueSoon = 0;
    let mastered = 0;
    const weakIds = [];
    let earliestFuture = Infinity;

    PracticeData.forEach((c) => {
      const st = srsMap[c.id];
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

    return `
      <div class="card">
        <div class="row" style="margin-bottom:12px">
          <div class="section-title" style="margin:0">艾宾浩斯遗忘曲线提醒</div>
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
        <div class="muted" style="margin-bottom:16px">${esc(nextHint)}</div>
        <div class="row">
          <button class="btn btn-primary" style="flex:1" onclick="MemoryApp.startAllDuePractice()">立刻复习到期</button>
          ${
            weakIds.length > 0
              ? `<button class="btn btn-outline" style="flex:1" onclick="MemoryApp.startWeakPractice()">薄弱回炉（${weakIds.length}）</button>`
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
  function renderCoursesHome() {
    const stages = CoursesData.stages || [];
    const groups = [];
    stages.forEach((s) => {
      if (!groups.includes(s.group)) groups.push(s.group);
    });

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

    const groupsHtml = groups
      .map((g) => {
        const items = stages.filter((s) => s.group === g);
        const isSingleWide = items.length === 1 && items[0].fullWidth;
        if (isSingleWide) {
          const item = items[0];
          const vis = stageVisual[item.key] || { glow: 'glow-blue', art: ART.book };
          const clickFn = item.isCustomEntry
            ? `MemoryApp.openCourseCustom()`
            : `MemoryApp.openCourseStage('${item.key}')`;
          return `
            <div class="group-label">${esc(g)}</div>
            <div class="app-card ${vis.glow}" style="min-height:84px;padding:16px 18px" onclick="${clickFn}">
              <div class="app-card-text">
                <div class="app-card-title">${esc(item.title)}</div>
                <div class="app-card-sub">${esc(item.sub)}</div>
              </div>
              <div class="app-card-art">${vis.art}</div>
            </div>
          `;
        }

        const gridClass =
          items.length === 3
            ? 'app-grid app-grid-3-desk'
            : items.length === 2
            ? 'app-grid app-grid-2-desk'
            : 'app-grid';
        const tilesHtml = items
          .map((item) => {
            const vis = stageVisual[item.key] || { glow: 'glow-blue', art: ART.book };
            return `
              <div class="app-card ${vis.glow}" onclick="MemoryApp.openCourseStage('${item.key}')">
                <div class="app-card-text">
                  <div class="app-card-title">${esc(item.title)}</div>
                  <div class="app-card-sub">${esc(item.sub)}</div>
                </div>
                <div class="app-card-art">${vis.art}</div>
              </div>
            `;
          })
          .join('');

        return `<div class="group-label">${esc(g)}</div><div class="${gridClass}">${tilesHtml}</div>`;
      })
      .join('');

    return `
      <div class="page-lead">按人生学习轨迹组织 · 点击对应阶段进入科目</div>
      ${groupsHtml}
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
    ui.courseView = { course, lessons, activeIdx: 0, quizAnswers: {} };
    pushView('courseDetail');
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
          if (b.type === 'tip') {
            return `<div class="tip-box"><div style="font-weight:700;margin-bottom:4px">核心口诀 / 要点</div><div>${esc(b.content)}</div></div>`;
          }
          if (b.type === 'image') {
            return `<div style="margin:12px 0;text-align:center"><img src="${esc(b.content)}" style="max-width:100%;border-radius:10px" /></div>`;
          }
          return `<p style="margin:0 0 12px;line-height:1.75">${esc(b.content)}</p>`;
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
      bodyHtml = `
        ${blocksHtml}
        ${quizHtml}
        <button class="btn btn-primary" style="margin-top:16px" onclick="MemoryApp.markLessonDone('${current.id}')">
          ${done ? '本讲已完成' : '标记本讲已学完'}
        </button>
      `;
    }

    return `
      <div class="card">
        <span class="tag">${esc(v.course.category)}</span>
        <div style="font-size:17px;font-weight:700;margin:8px 0 4px">${esc(v.course.title)}</div>
        <div class="muted">${esc(v.course.subtitle)}</div>
      </div>
      <div class="card">
        <div class="section-title">课程目录（共 ${v.lessons.length} 讲）</div>
        ${dirHtml}
      </div>
      <div class="card">
        <div class="section-title">${esc(current ? current.title : '')}</div>
        ${bodyHtml}
      </div>
    `;
  }

  function selectLesson(idx) {
    if (!ui.courseView) return;
    ui.courseView.activeIdx = idx;
    ui.courseView.quizAnswers = {};
    render();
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

  /* ==================== 2. 竞技模块（商业 App 彩色图标卡） ==================== */
  function renderArenaHome() {
    const progress = Store.getProgress();
    const bestMap = {};
    (progress.arenaRecords || []).forEach((r) => {
      const prev = bestMap[r.eventKey];
      if (!prev || r.score > prev.score || (r.score === prev.score && r.durationSec < prev.durationSec)) {
        bestMap[r.eventKey] = r;
      }
    });

    const coreMeta = {
      speed_numbers: { glow: 'glow-blue', art: ART.bolt, short: '5分钟数字速记' },
      speed_cards: { glow: 'glow-pink', art: ART.cards, short: '扑克花色顺序' },
      random_words: { glow: 'glow-teal', art: ART.book, short: '随机词汇串联' },
      spoken_numbers: { glow: 'glow-amber', art: ART.audio, short: '1秒/个听觉记忆' }
    };

    const enabled = Codes.WMC_EVENTS.filter((e) => e.enabled);
    const upcoming = Codes.WMC_EVENTS.filter((e) => !e.enabled);

    return `
      <div class="card row" style="padding:14px 16px;margin-bottom:14px">
        <div>
          <div style="font-size:15px;font-weight:700">竞技记忆练内功</div>
          <div class="muted">对标世界脑力锦标赛，拉高脑力上限 · 日常背书考证请进「实战」</div>
        </div>
        <button class="btn btn-outline btn-sm" style="flex-shrink:0" onclick="MemoryApp.switchTab('practice')">去实战</button>
      </div>

      <div class="group-label">个人记忆工具</div>
      <div class="app-grid app-grid-2-desk">
        <div class="app-card glow-indigo" onclick="MemoryApp.openCodes()">
          <div class="app-card-text">
            <div class="app-card-title">编码库</div>
            <div class="app-card-sub">00–99 数字 · 52 扑克</div>
          </div>
          <div class="app-card-art">${ART.palace}</div>
        </div>
        <div class="app-card glow-green" onclick="MemoryApp.openPalace()">
          <div class="app-card-text">
            <div class="app-card-title">记忆宫殿</div>
            <div class="app-card-sub">自定义地点桩路线</div>
          </div>
          <div class="app-card-art">${ART.grad}</div>
        </div>
      </div>

      <div class="group-label">核心竞技（V1 开放 4 项）</div>
      <div class="app-grid">
        ${enabled
          .map((e) => {
            const m = coreMeta[e.key] || { glow: 'glow-blue', art: ART.bolt, short: '' };
            const best = bestMap[e.key];
            const sub = best ? `最佳 ${best.score}/${best.total} · ${best.durationSec}秒` : m.short;
            return `
              <div class="app-card ${m.glow}" onclick="MemoryApp.startArena('${e.key}')">
                <div class="app-card-text">
                  <div class="app-card-title">${esc(e.name)}</div>
                  <div class="app-card-sub">${esc(sub)}</div>
                </div>
                <div class="app-card-art">${m.art}</div>
              </div>
            `;
          })
          .join('')}
      </div>

      <div class="group-label">进阶赛项（V2 陆续开放）</div>
      <div class="tile-grid-3">
        ${upcoming
          .map(
            (e) => `
            <div class="tile tile-compact tile-muted">
              <div class="tile-title" style="font-size:13.5px">${esc(e.name)}</div>
              <div class="tile-sub" style="margin-top:0">即将开放</div>
            </div>
          `
          )
          .join('')}
      </div>
    `;
  }

  function startArena(eventKey) {
    const defaultSizes = {
      speed_numbers: 20,
      speed_cards: 6,
      random_words: 8,
      spoken_numbers: 10
    };
    ui.arena = {
      eventKey,
      phase: 'setup',
      targetSize: defaultSizes[eventKey] || 10,
      showHint: true,
      elapsedSec: 0,
      targetDigits: '',
      targetCards: [],
      targetWords: [],
      recallText: '',
      recallWords: [],
      recallCards: [],
      activeSuit: 'S',
      spokenIndex: 0,
      spokenFinished: false,
      score: 0,
      diffRows: []
    };
    pushView('arenaTrain');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function speakDigit(d) {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(d));
        u.lang = 'zh-CN';
        u.rate = 1.1;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  }

  function renderArenaTrain() {
    const a = ui.arena;
    if (!a) return '';
    const meta = Codes.WMC_EVENTS.find((e) => e.key === a.eventKey) || Codes.WMC_EVENTS[0];
    const tools = Store.getTools();
    const phaseMap = { setup: '准备中', memorize: '记忆阶段', recall: '回忆阶段', result: '客观结算' };

    let body = '';
    if (a.phase === 'setup') {
      const sizes =
        a.eventKey === 'speed_cards'
          ? [6, 12, 26, 52]
          : a.eventKey === 'random_words'
          ? [8, 12, 20]
          : a.eventKey === 'spoken_numbers'
          ? [10, 20, 30]
          : [10, 20, 40];
      const unit = a.eventKey === 'speed_cards' ? '张' : a.eventKey === 'random_words' ? '词' : '位';
      const hintToggle =
        a.eventKey === 'speed_numbers' || a.eventKey === 'speed_cards'
          ? `<label class="row" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);cursor:pointer">
               <span>记忆阶段显示我的编码提示（新手辅助）</span>
               <input type="checkbox" ${a.showHint ? 'checked' : ''} onchange="MemoryApp.toggleArenaHint(this.checked)" />
             </label>`
          : '';
      body = `
        <div class="card">
          <div style="font-weight:600;margin-bottom:10px">选择本轮题量</div>
          <div class="chip-row">
            ${sizes
              .map(
                (n) =>
                  `<button class="chip ${a.targetSize === n ? 'active' : ''}" onclick="MemoryApp.setArenaSize(${n})">${n} ${unit}</button>`
              )
              .join('')}
          </div>
          ${hintToggle}
          <button class="btn btn-primary" style="margin-top:18px" onclick="MemoryApp.beginMemorize()">开始记忆计时</button>
        </div>
      `;
    } else if (a.phase === 'memorize') {
      let content = '';
      if (a.eventKey === 'speed_numbers') {
        const pairs = [];
        for (let i = 0; i < a.targetDigits.length; i += 2) pairs.push(a.targetDigits.slice(i, i + 2));
        content = `<div class="pair-grid">${pairs
          .map((p) => {
            const pk = p.padStart(2, '0');
            const code = Codes.DEFAULT_NUMBER_CODES[pk];
            return `<div class="pair-cell"><div class="pair-num">${p}</div>${
              a.showHint && code
                ? `<img class="pair-thumb" src="./img/num/${pk}.webp?v=38" alt="${esc(code.word)}" loading="lazy" onclick="MemoryApp.openCodeZoom('number', '${pk}')" style="cursor:pointer" /><div class="pair-hint">${esc(code.word)}</div>`
                : ''
            }</div>`;
          })
          .join('')}</div>`;
      } else if (a.eventKey === 'speed_cards') {
        content = `<div class="poker-grid">${a.targetCards
          .map((c, idx) => {
            const code = Codes.DEFAULT_CARD_CODES[c.key];
            return `<div class="poker-tile"><div class="muted" style="font-size:11px">#${idx + 1}</div><img class="arena-poker-img" src="./img/poker/${c.key}.webp?v=38" alt="${c.symbol}${c.rank}" loading="lazy" />${
              a.showHint && code
                ? `<div class="pair-hint" style="cursor:pointer" onclick="MemoryApp.openCodeZoom('card', '${c.key}')">${code.numCode} ${esc(code.word)}</div>`
                : ''
            }</div>`;
          })
          .join('')}</div>`;
      } else if (a.eventKey === 'random_words') {
        content = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${a.targetWords
          .map(
            (w, idx) =>
              `<div style="background:#F8FAFC;padding:9px 12px;border-radius:8px"><strong>${idx + 1}.</strong> ${esc(w)}</div>`
          )
          .join('')}</div>`;
      } else if (a.eventKey === 'spoken_numbers') {
        const digit = a.spokenFinished ? '—' : a.targetDigits[a.spokenIndex];
        content = `
          <div style="text-align:center;padding:24px 10px">
            <div class="muted">${a.spokenFinished ? '播报完成，请进入回忆阶段' : `按 1 秒/个播报中（第 ${a.spokenIndex + 1} / ${a.targetSize} 位）`}</div>
            <div style="font-size:64px;font-weight:800;color:var(--primary);margin:14px 0">${digit}</div>
          </div>
        `;
      }
      body = `
        <div class="card">
          <div class="row" style="margin-bottom:14px">
            <strong style="color:var(--primary)" id="arena-timer">已用时：${a.elapsedSec} 秒</strong>
            <span class="muted">记完后点下方进入回忆</span>
          </div>
          ${content}
          <button class="btn btn-accent" style="margin-top:20px" onclick="MemoryApp.enterRecall()">记忆完成，进入回忆检验</button>
        </div>
      `;
    } else if (a.phase === 'recall') {
      let inputHtml = '';
      if (a.eventKey === 'speed_numbers' || a.eventKey === 'spoken_numbers') {
        inputHtml = `<textarea id="recall-digits" class="textarea" placeholder="请按顺序输入记住的数字，空格会自动忽略">${esc(a.recallText)}</textarea>`;
      } else if (a.eventKey === 'random_words') {
        inputHtml = a.targetWords
          .map(
            (_, idx) =>
              `<div class="row" style="margin-bottom:8px"><strong style="width:28px">${idx + 1}.</strong><input class="input" data-widx="${idx}" value="${esc(a.recallWords[idx] || '')}" placeholder="输入第 ${idx + 1} 个词" /></div>`
          )
          .join('');
      } else if (a.eventKey === 'speed_cards') {
        const suits = [
          { code: 'S', label: '♠ 黑桃' },
          { code: 'H', label: '♥ 红桃' },
          { code: 'C', label: '♣ 梅花' },
          { code: 'D', label: '♦ 方块' }
        ];
        const selected = a.recallCards
          .map(
            (c, idx) =>
              `<span class="tag ${c.isRed ? 'red' : ''}" style="cursor:pointer;background:#fff;border:1px solid #CBD5E1;margin-bottom:6px" onclick="MemoryApp.removeCard(${idx})">${idx + 1}.${c.symbol}${c.rank} ×</span>`
          )
          .join('');
        const suitChips = suits
          .map(
            (s) =>
              `<button class="chip ${a.activeSuit === s.code ? 'active' : ''}" onclick="MemoryApp.setSuit('${s.code}')">${s.label}</button>`
          )
          .join('');
        const pickedKeys = new Set(a.recallCards.map((c) => c.key));
        const deckBtns = Codes.POKER_DECK.filter((c) => c.suit === a.activeSuit)
          .map(
            (c) =>
              `<button class="pick-btn ${c.isRed ? 'red' : ''} ${pickedKeys.has(c.key) ? 'picked' : ''}" onclick="MemoryApp.pickCard('${c.key}')">${c.symbol}${c.rank}</button>`
          )
          .join('');
        inputHtml = `
          <div class="muted" style="margin-bottom:8px">已选 ${a.recallCards.length} / ${a.targetCards.length} 张（点击已选牌可撤销）</div>
          <div style="min-height:42px;padding:10px;background:#F8FAFC;border-radius:10px;margin-bottom:12px">${selected || '<span class="muted">请从下方按顺序点选</span>'}</div>
          <div class="chip-row">${suitChips}</div>
          <div class="poker-grid">${deckBtns}</div>
        `;
      }
      body = `
        <div class="card">
          <div style="font-weight:600;margin-bottom:12px">请按顺序还原（不可回看原题）</div>
          ${inputHtml}
          <button class="btn btn-primary" style="margin-top:18px" onclick="MemoryApp.submitRecall()">提交客观评分</button>
        </div>
      `;
    } else if (a.phase === 'result') {
      const pct = Math.round((a.score / a.targetSize) * 100);
      const rowsHtml = a.diffRows
        .map(
          (r, idx) =>
            `<div class="diff-item ${r.ok ? 'diff-ok' : 'diff-bad'}"><span>#${idx + 1} 答案：${esc(r.expected)}</span><span>你的填写：${esc(r.actual || '（空）')}</span></div>`
        )
        .join('');
      body = `
        <div class="card">
          <div style="text-align:center;font-size:36px;font-weight:800;color:var(--primary)">${a.score} / ${a.targetSize}</div>
          <div class="muted" style="text-align:center;margin-bottom:16px">正确率 ${pct}% · 记忆用时 ${a.elapsedSec} 秒</div>
          <div style="max-height:260px;overflow-y:auto;margin-bottom:16px">${rowsHtml}</div>
          <div class="row">
            <button class="btn btn-outline" onclick="MemoryApp.resetArena()">再来一轮</button>
            <button class="btn btn-primary" onclick="MemoryApp.goBack()">返回大厅</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="card">
        <div class="row">
          <strong style="font-size:16px">${esc(meta.name)}</strong>
          <span class="tag tag-gold">${phaseMap[a.phase]}</span>
        </div>
        <div class="muted" style="margin-top:6px">${esc(meta.desc)}</div>
      </div>
      ${body}
    `;
  }

  function setArenaSize(n) {
    ui.arena.targetSize = n;
    render();
  }

  function toggleArenaHint(val) {
    ui.arena.showHint = Boolean(val);
  }

  function beginMemorize() {
    clearTimers();
    const a = ui.arena;
    a.elapsedSec = 0;
    a.phase = 'memorize';

    if (a.eventKey === 'speed_numbers' || a.eventKey === 'spoken_numbers') {
      let s = '';
      for (let i = 0; i < a.targetSize; i++) s += String(Math.floor(Math.random() * 10));
      a.targetDigits = s;
    } else if (a.eventKey === 'speed_cards') {
      a.targetCards = shuffle(Codes.POKER_DECK).slice(0, a.targetSize);
    } else if (a.eventKey === 'random_words') {
      a.targetWords = shuffle(Codes.RANDOM_WORD_POOL).slice(0, a.targetSize);
    }

    timers.mem = setInterval(() => {
      a.elapsedSec += 1;
      const el = document.getElementById('arena-timer');
      if (el) el.textContent = `已用时：${a.elapsedSec} 秒`;
    }, 1000);

    if (a.eventKey === 'spoken_numbers') {
      a.spokenIndex = 0;
      a.spokenFinished = false;
      speakDigit(a.targetDigits[0]);
      timers.spoken = setInterval(() => {
        if (a.spokenIndex + 1 >= a.targetDigits.length) {
          a.spokenFinished = true;
          clearInterval(timers.spoken);
          timers.spoken = null;
          render();
          return;
        }
        a.spokenIndex += 1;
        speakDigit(a.targetDigits[a.spokenIndex]);
        render();
      }, 1000);
    }

    render();
  }

  function enterRecall() {
    clearTimers();
    const a = ui.arena;
    a.phase = 'recall';
    a.recallText = '';
    a.recallCards = [];
    a.recallWords = new Array(a.targetWords.length).fill('');
    render();
  }

  function setSuit(code) {
    ui.arena.activeSuit = code;
    render();
  }

  function pickCard(key) {
    const a = ui.arena;
    if (a.recallCards.length >= a.targetCards.length) return;
    if (a.recallCards.some((c) => c.key === key)) return;
    const card = Codes.POKER_DECK.find((c) => c.key === key);
    if (card) {
      a.recallCards.push(card);
      render();
    }
  }

  function removeCard(idx) {
    ui.arena.recallCards.splice(idx, 1);
    render();
  }

  function submitRecall() {
    const a = ui.arena;
    const rows = [];
    let score = 0;

    if (a.eventKey === 'speed_numbers' || a.eventKey === 'spoken_numbers') {
      const box = document.getElementById('recall-digits');
      const clean = (box ? box.value : '').replace(/\s+/g, '');
      for (let i = 0; i < a.targetDigits.length; i++) {
        const exp = a.targetDigits[i];
        const act = clean[i] || '';
        const ok = exp === act;
        if (ok) score += 1;
        rows.push({ expected: exp, actual: act, ok });
      }
    } else if (a.eventKey === 'random_words') {
      const inputs = document.querySelectorAll('[data-widx]');
      inputs.forEach((inp) => {
        a.recallWords[Number(inp.dataset.widx)] = inp.value;
      });
      for (let i = 0; i < a.targetWords.length; i++) {
        const exp = a.targetWords[i];
        const act = String(a.recallWords[i] || '').trim();
        const ok = exp === act;
        if (ok) score += 1;
        rows.push({ expected: exp, actual: act, ok });
      }
    } else if (a.eventKey === 'speed_cards') {
      for (let i = 0; i < a.targetCards.length; i++) {
        const expC = a.targetCards[i];
        const actC = a.recallCards[i];
        const exp = `${expC.symbol}${expC.rank}`;
        const act = actC ? `${actC.symbol}${actC.rank}` : '';
        const ok = Boolean(actC && actC.key === expC.key);
        if (ok) score += 1;
        rows.push({ expected: exp, actual: act, ok });
      }
    }

    a.score = score;
    a.diffRows = rows;
    a.phase = 'result';
    Store.recordArena({
      eventKey: a.eventKey,
      score,
      total: a.targetSize,
      durationSec: a.elapsedSec
    });
    render();
  }

  function resetArena() {
    ui.arena.phase = 'setup';
    render();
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
          img: `./img/num/${k}.webp?v=38`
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
        faceImg: `${c.faceImg}?v=38`,
        backImg: `${cardCode.img}?v=38`,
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
      img.src = mode === 'cardFace' ? `${card.faceImg}?v=38` : `${item.img}?v=38`;
      img.alt = mode === 'cardFace' ? `${card.symbol}${card.rank}` : item.word;
      keyEl.textContent = `${card.symbol}${card.rank}`;
      keyEl.classList.toggle('red', !!card.isRed);
      wordEl.textContent = `${item.numCode} ${item.word}`;
    } else {
      const item = Codes.DEFAULT_NUMBER_CODES[key];
      if (!item) return;
      currentZoom = { mode: 'number', key };
      img.src = `./img/num/${key}.webp?v=38`;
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
          const title = !isQuiz || isRev ? l.spot : '点圆点揭晓';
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
              ${
                palaceState.mode === 'learn'
                  ? `<button class="palace-mini-btn" onclick="MemoryApp.togglePalaceAllLabels()">${palaceState.showAllLabels ? '仅显当前' : '全部名称'}</button>`
                  : palaceState.mode === 'quiz'
                  ? `<button class="palace-mini-btn" onclick="MemoryApp.resetPalaceQuiz()">重置</button>`
                  : `<button class="palace-mini-btn" onclick="MemoryApp.fillRandomPalaceDemo()">随机10图</button><button class="palace-mini-btn" onclick="MemoryApp.clearRoomPalaceNotes()">清空</button>`
              }
            </div>
          </div>

          <div class="palace-stage">
            <div id="palace-camera-layer" class="palace-camera-layer ${isZoomed ? 'zoomed' : ''}" style="transform:${camTransform}">
              ${stageInner}
            </div>
            <button type="button" class="palace-stage-float-btn" onclick="MemoryApp.togglePalaceZoom()">${isZoomed ? '全景' : '特写'}</button>
          </div>

          <div class="palace-dock">
            <div class="palace-dock-info" onclick="MemoryApp.openPalaceAttach('${activeLocus.globalNum}', '${esc(activeLocus.spot)}')">
              <div id="palace-inspector-title" class="palace-dock-title">
                ${activeLocus.globalNum} · ${
                  activeVisible ? esc(activeLocus.spot) : '点圆点揭晓'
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
      titleEl.textContent = `${activeLocus.globalNum} · ${activeVisible ? activeLocus.spot : '点圆点揭晓'}`;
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
    palaceState.showAllLabels = !palaceState.showAllLabels;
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
  function renderPracticeHome() {
    const progress = Store.getProgress();
    const srsMap = progress.srsMap || {};
    const totalDue = PracticeData.filter((c) => SRS.isDue(srsMap[c.id])).length;

    const countBy = (track, subject) =>
      PracticeData.filter((c) => c.track === track && c.subject === subject).length;

    const k12Tiles = [
      { subject: '语文', sub: `${countBy('k12', '语文')} 条 · 古诗文实词`, glow: 'glow-pink', art: ART.book },
      { subject: '英语', sub: `${countBy('k12', '英语')} 条 · 核心单词`, glow: 'glow-blue', art: ART.calendar },
      { subject: '历史', sub: `${countBy('k12', '历史')} 条 · 年代事件`, glow: 'glow-amber', art: ART.clock },
      { subject: '政地生', sub: '筹备中', glow: 'glow-green', art: ART.bulb }
    ];

    const adultTiles = [
      { subject: '考研', sub: '政治 · 英语 · 专业课', glow: 'glow-purple', art: ART.grad },
      { subject: '考公', sub: '常识 · 法律 · 申论', glow: 'glow-indigo', art: ART.bolt },
      { subject: '中医', sub: '中药 · 方剂 · 经络', glow: 'glow-teal', art: ART.spark },
      { subject: '西医', sub: '解剖 · 药理 · 病理', glow: 'glow-yellow', art: ART.palace }
    ];

    return `
      <div class="card row" style="padding:14px 16px;margin-bottom:12px">
        <div>
          <div style="font-size:15px;font-weight:700">实战记忆为刚需</div>
          <div class="muted">把方法直接落地到学科与考证背诵 · 练脑力上限请进「竞技」</div>
        </div>
        <button class="btn btn-outline btn-sm" style="flex-shrink:0" onclick="MemoryApp.switchTab('arena')">去练内功</button>
      </div>

      <div class="card row" style="padding:14px 16px">
        <div>
          <div style="font-size:15px;font-weight:700">今日待复习 ${totalDue} 条</div>
          <div class="muted">艾宾浩斯间隔复习队列</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="MemoryApp.startAllDuePractice()">去复习</button>
      </div>

      <div class="group-label">中小学学科（V1 主打）</div>
      <div class="app-grid">
        ${k12Tiles
          .map(
            (t) => `
            <div class="app-card ${t.glow}" onclick="MemoryApp.openPracticeSubject('k12', '${t.subject}')">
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

      <div class="group-label">成人考证（V2 扩展）</div>
      <div class="app-grid">
        ${adultTiles
          .map(
            (t) => `
            <div class="app-card ${t.glow}" onclick="MemoryApp.openPracticeSubject('adult', '${t.subject}')">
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
  }

  function openPracticeSubject(track, subject) {
    ui.practiceTrack = track;
    ui.practiceSubject = subject;
    pushView('practiceList');
  }

  function startAllDuePractice() {
    if (!PracticeData.length) return;
    const srsMap = Store.getProgress().srsMap || {};
    const firstDue = PracticeData.find((c) => SRS.isDue(srsMap[c.id])) || PracticeData[0];
    ui.studyView = {
      cards: PracticeData.slice(),
      idx: Math.max(0, PracticeData.findIndex((c) => c.id === firstDue.id)),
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
    const cards = getCurrentPracticePool();

    if (!cards.length) {
      return `
        <div class="card" style="text-align:center;padding:34px 18px">
          <div style="font-weight:700;font-size:16px;margin-bottom:6px">${esc(ui.practiceSubject)}题库筹备中</div>
          <div class="muted">后期在电脑端后台用 Excel / CSV 一键批量导入后，此处会自动展示全部拆解卡片与客观检测题。</div>
        </div>
      `;
    }

    const dueCount = cards.filter((c) => SRS.isDue(srsMap[c.id])).length;
    return `
      <div class="card row">
        <div>
          <div style="font-size:15px;font-weight:700">待复习 ${dueCount} / 共 ${cards.length} 条</div>
          <div class="muted">点击任意卡片开始拆解与客观检测</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="MemoryApp.startPracticeBatch()">开始背诵</button>
      </div>
      ${cards
        .map((c) => {
          const st = srsMap[c.id];
          const srsText = st ? `Lv.${st.level} · ${SRS.formatNext(st.nextReviewAt)}` : '新知识点';
          return `
            <div class="card" style="cursor:pointer" onclick="MemoryApp.openPracticeCard('${c.id}')">
              <div class="row" style="margin-bottom:6px">
                <span class="tag tag-gold">${esc(c.methodType)}</span>
                <span style="font-size:12px;color:var(--teal);font-weight:600">${srsText}</span>
              </div>
              <div style="font-size:16px;font-weight:700;margin-bottom:4px">${esc(c.front)}</div>
              <div class="muted">${esc(c.detail)}</div>
            </div>
          `;
        })
        .join('')}
    `;
  }

  function getCurrentPracticePool() {
    return PracticeData.filter((c) => {
      if (c.track !== ui.practiceTrack) return false;
      if (ui.practiceTrack === 'k12' && ui.practiceSubject !== '全部' && c.subject !== ui.practiceSubject) {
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
    const idx = Math.max(0, pool.findIndex((c) => c.id === cardId));
    ui.studyView = {
      cards: pool,
      idx,
      step: 'learn',
      chosen: '',
      answered: false,
      isRight: false,
      nextLabel: ''
    };
    pushView('practiceStudy');
  }

  function renderPracticeStudy() {
    const s = ui.studyView;
    const card = s && s.cards[s.idx];
    if (!card) return '<div class="card">暂无知识点</div>';

    let body = '';
    if (s.step === 'learn') {
      body = `
        <div class="card">
          <span class="tag tag-gold">${esc(card.methodType)}</span>
          <div style="font-size:19px;font-weight:700;margin:10px 0">${esc(card.front)}</div>
          <div style="background:#F8FAFC;padding:12px 14px;border-radius:10px;margin-bottom:14px">${esc(card.detail)}</div>
          <div class="tip-box">
            <div style="font-weight:700;margin-bottom:4px">记忆法拆解画面</div>
            <div>${esc(card.mnemonic)}</div>
          </div>
          <button class="btn btn-primary" style="margin-top:16px" onclick="MemoryApp.goStudyQuiz()">记住了，进入客观检测</button>
        </div>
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
          <div style="padding:12px 14px;border-radius:10px;margin-top:14px;background:${s.isRight ? 'var(--ok-soft)' : 'var(--bad-soft)'};color:${s.isRight ? '#166534' : '#991B1B'}">
            <div style="font-weight:700">${s.isRight ? '答对了，已延长间隔复习周期' : '答错了，已安排短期回炉复习'}</div>
            <div style="margin-top:4px">正确答案：${esc(card.quiz.answer)}</div>
            <div style="margin-top:4px">解析：${esc(card.quiz.explanation)}</div>
            <div style="margin-top:6px;font-weight:600">下次复习：${esc(s.nextLabel)}</div>
          </div>
          <button class="btn btn-accent" style="margin-top:16px" onclick="MemoryApp.nextStudyCard()">
            ${s.idx + 1 < s.cards.length ? '下一条知识点' : '完成本组并返回'}
          </button>
        `
        : '';

      body = `
        <div class="card">
          <div class="section-title">客观巩固检测</div>
          <div style="font-weight:600;margin-bottom:14px">${esc(card.quiz.prompt)}</div>
          ${qInput}
          ${fbHtml}
        </div>
      `;
    }

    return `
      <div class="row muted" style="margin-bottom:10px">
        <span>${esc(card.subject)} · ${esc(card.stage)}</span>
        <span>第 ${s.idx + 1} / ${s.cards.length} 条</span>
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
    if (s.idx + 1 < s.cards.length) {
      s.idx += 1;
      s.step = 'learn';
      s.answered = false;
      render();
    } else {
      goBack();
    }
  }

  /* ==================== 4. 我的模块 ==================== */
  function renderMineHome() {
    const p = Store.getProgress();
    const vipActive = (p.vipExpireAt || 0) > Date.now();
    const vipDate = vipActive ? new Date(p.vipExpireAt).toISOString().slice(0, 10) : '';

    return `
      <div class="hero hero-dark">
        <div class="hero-title">记忆训练者</div>
        <div class="hero-sub">${vipActive ? '全站 VIP 有效至 ' + vipDate : '独立网站体验版（本地自动保存全部学习与编码记录）'}</div>
      </div>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-val">${(p.completedLessonIds || []).length}</div><div class="muted">已学课时</div></div>
        <div class="stat-card"><div class="stat-val">${Object.keys(p.srsMap || {}).length}</div><div class="muted">已测实战卡</div></div>
        <div class="stat-card"><div class="stat-val">${(p.arenaRecords || []).length}</div><div class="muted">竞技训练次</div></div>
      </div>

      <div class="card">
        <div class="section-title">兑换码解锁专栏 / VIP</div>
        <div class="muted" style="margin-bottom:10px">体验测试码：输入 <strong>VIP2026</strong> 解锁全站 VIP，或 <strong>K12FREE</strong> 解锁语文专栏。</div>
        <div class="row">
          <input id="redeem-input" class="input" placeholder="输入兑换码" />
          <button class="btn btn-primary btn-sm" style="flex-shrink:0" onclick="MemoryApp.doRedeem()">激活</button>
        </div>
      </div>

      <div class="card">
        <div class="section-title">学习进度与编码库备份</div>
        <div class="muted" style="margin-bottom:12px">微信清理缓存可能清空本地数据，建议定期导出备份 JSON，换手机也能一键恢复。</div>
        <div class="row" style="margin-bottom:10px">
          <button class="btn btn-outline btn-sm" style="flex:1" onclick="MemoryApp.downloadBackup()">导出备份文件</button>
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="MemoryApp.promptImportBackup()">粘贴恢复备份</button>
        </div>
      </div>

      <div class="card">
        <div class="section-title">后期上传新课（电脑端工具）</div>
        <div class="muted">在电脑浏览器打开同目录下的 <strong>admin.html</strong>，可可视化编写图文课、用 Excel/CSV 批量导入中小学或考证知识点，一键导出替换 <code>data/courses.js</code> 与 <code>data/practice.js</code>。</div>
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
    setFocusMin,
    toggleFocusTimer,
    resetFocusTimer,
    openCourseStage,
    openCourseSubject,
    openCourseCustom,
    copyCustomRequest,
    openCourse,
    selectLesson,
    answerLessonQuiz,
    markLessonDone,
    startArena,
    setArenaSize,
    toggleArenaHint,
    beginMemorize,
    enterRecall,
    setSuit,
    pickCard,
    removeCard,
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
    startAllDuePractice,
    startPracticeBatch,
    openPracticeCard,
    goStudyQuiz,
    chooseStudyOpt,
    submitStudyFill,
    nextStudyCard,
    doRedeem,
    downloadBackup,
    promptImportBackup
  };
})();
