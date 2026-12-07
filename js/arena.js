// 竞技记忆完整训练引擎：WMC 10 项全开放 + 3 项基本功闪电速训 + 客观评分与训练记录
window.MemoryArena = (function () {
  const Codes = window.MEMORY_CODES_DATA;
  const ArenaData = window.MEMORY_ARENA_DATA;

  const DRILL_EVENTS = [
    {
      key: 'drill_num',
      name: '数字编码速反应',
      short: '00–99 看数秒出图词',
      desc: '竞技基本功：看两位数字，极速选出对应编码图像词，统计平均反应毫秒（目标 < 800ms）。',
      glow: 'glow-blue',
      unit: '题',
      isDrill: true
    },
    {
      key: 'drill_card',
      name: '扑克编码速反应',
      short: '52 张牌面秒出编码',
      desc: '竞技基本功：看高清姚记牌面，极速选出对应数字编码与图像词，打通看牌即出图反射。',
      glow: 'glow-pink',
      unit: '题',
      isDrill: true
    },
    {
      key: 'drill_bin',
      name: '二进制转换速训',
      short: '3位/6位直转00–77',
      desc: '竞技基本功：3 位二进制转 0–7 或 6 位二进制直转 00–77 编码词，10 分钟打通二进制项目。',
      glow: 'glow-teal',
      unit: '题',
      isDrill: true
    }
  ];

  const EVENT_CONFIG = {
    speed_numbers: {
      defaultSize: 20,
      sizes: [20, 40, 80, 160, 300],
      unit: '位',
      glow: 'glow-blue',
      short: '5分钟数字速记',
      tip: '建议每 2 位转成 1 个图像词，每 2 个图像放 1 个地点桩。'
    },
    speed_cards: {
      defaultSize: 12,
      sizes: [6, 12, 26, 52],
      unit: '张',
      glow: 'glow-pink',
      short: '1副扑克极速顺序',
      tip: '支持单张/双张翻牌模拟真实赛场，或网格全景速记。'
    },
    random_words: {
      defaultSize: 10,
      sizes: [10, 20, 40, 60, 100],
      unit: '词',
      glow: 'glow-teal',
      short: '300词库随机串联',
      tip: '具象词直接出画面，抽象词用谐音或具体动作替代后挂桩。'
    },
    spoken_numbers: {
      defaultSize: 10,
      sizes: [10, 20, 30, 50, 100],
      unit: '位',
      glow: 'glow-amber',
      short: '纯听觉节奏记忆',
      tip: '可切 1.5s / 1.0s / 0.8s 节奏，建议进阶开启盲听模式。'
    },
    marathon_numbers: {
      defaultSize: 100,
      sizes: [100, 200, 400, 800, 1000],
      unit: '位',
      glow: 'glow-indigo',
      short: '长宫殿耐力挑战',
      tip: '每页 200 位（10 行 × 20 位），点行号可打已记标记，配合千桩宫殿使用最佳。'
    },
    marathon_cards: {
      defaultSize: 2,
      sizes: [1, 2, 3, 5, 10],
      unit: '副',
      glow: 'glow-pink',
      short: '多副扑克连续记忆',
      tip: '每副 52 张独立洗牌，建议每副固定使用 26 个地点桩（1 桩挂 2 张）。'
    },
    binary_digits: {
      defaultSize: 30,
      sizes: [30, 60, 120, 300, 600],
      unit: '位',
      glow: 'glow-green',
      short: '0/1编码极速录入',
      tip: '每 3 位转 1 位十进制（0–7），6 位正好组成 00–77 两位数编码！'
    },
    abstract_images: {
      defaultSize: 3,
      sizes: [3, 5, 10, 20],
      unit: '行',
      glow: 'glow-indigo',
      short: '每行5图打乱标序',
      tip: '抓每张图最突出的 1 个具体意象（像锚、像沙漏、像门），用故事连起 5 张。'
    },
    names_faces: {
      defaultSize: 6,
      sizes: [6, 12, 20, 30],
      unit: '人',
      glow: 'glow-amber',
      short: '面孔特征配姓名',
      tip: '先找脸上最显眼的特征（眼镜/帽子/发色/胡须），把姓名谐音挂在特征上。'
    },
    historic_dates: {
      defaultSize: 10,
      sizes: [10, 20, 35, 50],
      unit: '条',
      glow: 'glow-teal',
      short: '四位年份事件配对',
      tip: '把 4 位年份拆成 2+2 数字编码（如 1829 = 渔网+按钮），与事件主角互动。'
    },
    drill_num: {
      defaultSize: 20,
      sizes: [10, 20, 30, 50],
      unit: '题',
      tip: '选定号段反复刷，直到平均反应时间稳定进入 800ms 以内。'
    },
    drill_card: {
      defaultSize: 20,
      sizes: [10, 20, 30, 52],
      unit: '题',
      tip: '看到花色与点数瞬间出图，先练单花色再合练全副 52 张。'
    },
    drill_bin: {
      defaultSize: 15,
      sizes: [10, 15, 25, 40],
      unit: '题',
      tip: '先熟 3 位二进制（000=0 ~ 111=7），再直接练 6 位转 00–77 图像词。'
    }
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getMeta(eventKey) {
    const drill = DRILL_EVENTS.find((d) => d.key === eventKey);
    if (drill) return drill;
    return Codes.WMC_EVENTS.find((e) => e.key === eventKey) || Codes.WMC_EVENTS[0];
  }

  function isDrillKey(eventKey) {
    return DRILL_EVENTS.some((d) => d.key === eventKey);
  }

  function playBeep(freq, durMs) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq || 660;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        osc.stop();
        ctx.close().catch(() => {});
      }, durMs || 90);
    } catch (e) {}
  }

  function speakText(txt) {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(txt));
        u.lang = 'zh-CN';
        u.rate = 1.15;
        window.speechSynthesis.speak(u);
        return true;
      } catch (e) {}
    }
    playBeep(720, 80);
    return false;
  }

  function createArenaState(eventKey) {
    const cfg = EVENT_CONFIG[eventKey] || { defaultSize: 10 };
    return {
      eventKey,
      phase: 'setup',
      targetSize: cfg.defaultSize,
      showHint: true,
      // 通用选项
      numLayout: 'pair',       // 'pair' | 'table' (快速数字)
      cardViewMode: 'flip',    // 'flip' | 'grid' (扑克)
      cardStep: 1,             // 1 | 2 (每次翻几张)
      cardCursor: 0,
      spokenIntervalMs: 1000,  // 1500 | 1000 | 800
      spokenBlind: false,
      binHintMode: '6bit',     // '3bit' | '6bit'
      drillRange: 'all',       // 数字号段 / 扑克花色 / 二进制3或6位
      // 计时
      elapsedSec: 0,
      // 数据负载
      targetDigits: '',
      targetCards: [],
      targetDecks: [],         // 马拉松扑克: [[card...], ...]
      activeDeckIdx: 0,
      targetWords: [],
      targetBinary: '',
      targetAbstractRows: [],  // [{rowIdx, items:[{id, seed, origPos}]}]
      recallAbstractRows: [],  // [{rowIdx, shuffled:[{id, seed, origPos}], picks:{id: 1..5}}]
      targetFaces: [],         // [{id, seed, name}]
      recallFaces: [],         // 打乱后的顺序
      recallFaceInputs: {},    // {id: string}
      targetDates: [],         // [{year, event}]
      recallDatesOrder: [],    // 打乱后的顺序
      recallDateInputs: {},    // {idx: string}
      // 通用回忆缓冲
      recallText: '',
      recallRows: [],          // 马拉松数字按 20 位分行输入
      recallWords: [],
      recallCards: [],
      recallDecks: [],         // 马拉松扑克每副已选牌
      activeSuit: 'S',
      pageIdx: 0,
      doneRows: {},
      spokenIndex: 0,
      spokenFinished: false,
      // 基本功速训
      drillQueue: [],
      drillIdx: 0,
      drillStartTs: 0,
      drillTimes: [],
      drillLastFeedback: null,
      // 结算
      score: 0,
      totalItems: 0,
      extraSummary: '',
      diffRows: []
    };
  }

  function formatEventArt(eventKey, ART) {
    const map = {
      speed_numbers: ART.bolt,
      speed_cards: ART.cards,
      random_words: ART.book,
      spoken_numbers: ART.audio,
      marathon_numbers: ART.calendar,
      marathon_cards: ART.cards,
      binary_digits: ART.spark,
      abstract_images: ART.palace,
      names_faces: ART.grad,
      historic_dates: ART.clock,
      drill_num: ART.bolt,
      drill_card: ART.cards,
      drill_bin: ART.spark
    };
    return map[eventKey] || ART.bolt;
  }

  /* ==================== 竞技记忆大厅 ==================== */
  function renderArenaHome(deps) {
    const { Store, ART, esc, arenaSeg = 'classic', showRecords = false } = deps;
    const progress = Store.getProgress();
    const records = progress.arenaRecords || [];
    const bestMap = {};
    records.forEach((r) => {
      const prev = bestMap[r.eventKey];
      const pct = r.total ? r.score / r.total : 0;
      const prevPct = prev && prev.total ? prev.score / prev.total : -1;
      if (!prev || r.score > prev.score || (r.score === prev.score && r.durationSec < prev.durationSec) || (prevPct < 0 && pct >= 0)) {
        bestMap[r.eventKey] = r;
      }
    });

    const todayKey = Store.todayStr();
    const todayArena = (progress.dailyLog && progress.dailyLog[todayKey] && progress.dailyLog[todayKey].arena) || 0;
    const trainedEvents = new Set(records.map((r) => r.eventKey)).size;

    const CLASSIC_KEYS = ['speed_numbers', 'speed_cards', 'random_words', 'spoken_numbers'];
    const classicEvents = Codes.WMC_EVENTS.filter((e) => CLASSIC_KEYS.includes(e.key));
    const advancedEvents = Codes.WMC_EVENTS.filter((e) => !CLASSIC_KEYS.includes(e.key));

    const renderWmcList = (list) => {
      const cls = list.length <= 2 ? 'app-grid app-grid-2' : list.length === 3 || list.length === 6 ? 'app-grid app-grid-3' : 'app-grid app-grid-2';
      return `
      <div class="${cls}">
        ${list
          .map((e) => {
            const idx = Codes.WMC_EVENTS.findIndex((x) => x.key === e.key);
            const cfg = EVENT_CONFIG[e.key] || { glow: 'glow-blue', short: e.stdTime };
            const best = bestMap[e.key];
            const sub = best
              ? `最佳 ${best.score}/${best.total} · ${best.durationSec}秒`
              : `${cfg.short} · ${e.masterTarget}`;
            return `
              <div class="app-card ${cfg.glow}" onclick="MemoryApp.startArena('${e.key}')">
                <div class="app-card-text">
                  <div class="app-card-title"><span class="arena-seq">${idx + 1}</span>${esc(e.name)}</div>
                  <div class="app-card-sub">${esc(sub)}</div>
                </div>
                <div class="app-card-art">${formatEventArt(e.key, ART)}</div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
    };

    const drillHtml = `
      <div class="arena-drill-grid">
        ${DRILL_EVENTS.map((d) => {
          const best = bestMap[d.key];
          const sub = best ? `最佳 ${best.score}/${best.total} · ${best.durationSec}秒` : d.short;
          return `
            <div class="app-card ${d.glow}" onclick="MemoryApp.startArena('${d.key}')">
              <div class="app-card-text">
                <div class="app-card-title">${esc(d.name)}</div>
                <div class="app-card-sub">${esc(sub)}</div>
              </div>
              <div class="app-card-art">${formatEventArt(d.key, ART)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const bodyHtml =
      arenaSeg === 'drill'
        ? drillHtml
        : arenaSeg === 'advanced'
        ? renderWmcList(advancedEvents)
        : renderWmcList(classicEvents);

    const recentHtml = records.length
      ? records
          .slice(0, 6)
          .map((r) => {
            const m = getMeta(r.eventKey);
            const pct = r.total ? Math.round((r.score / r.total) * 100) : 0;
            const d = new Date(r.createdAt || Date.now());
            const timeStr = `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
            return `
              <div class="arena-rec-row">
                <div>
                  <strong style="font-size:13.5px">${esc(m.name)}</strong>
                  <span class="muted" style="font-size:11.5px;margin-left:6px">${timeStr}</span>
                </div>
                <div style="text-align:right">
                  <span class="tag ${pct >= 80 ? 'tag-green' : 'tag-gold'}" style="margin:0">${r.score}/${r.total} (${pct}%)</span>
                  <span class="muted" style="font-size:11.5px;margin-left:6px">${r.durationSec}s</span>
                </div>
              </div>
            `;
          })
          .join('')
      : '<div class="muted" style="text-align:center;padding:12px 0">还没有训练记录，先从任意项目开始吧</div>';

    return `
      <div class="app-grid app-grid-2" style="margin-bottom:12px">
        <div class="app-card glow-indigo" onclick="MemoryApp.openCodes()">
          <div class="app-card-text">
            <div class="app-card-title">编码库</div>
            <div class="app-card-sub">00–99 实图 · 52 姚记扑克</div>
          </div>
          <div class="app-card-art">${ART.palace}</div>
        </div>
        <div class="app-card glow-green" onclick="MemoryApp.openPalace()">
          <div class="app-card-text">
            <div class="app-card-title">千桩宫殿</div>
            <div class="app-card-sub">10层100房 · 巡航挂图</div>
          </div>
          <div class="app-card-art">${ART.grad}</div>
        </div>
      </div>

      <div class="seg-tabs" style="margin-bottom:12px">
        <button class="seg-tab ${arenaSeg === 'classic' ? 'active' : ''}" onclick="MemoryApp.setArenaSeg('classic')">经典赛项 (4)</button>
        <button class="seg-tab ${arenaSeg === 'drill' ? 'active' : ''}" onclick="MemoryApp.setArenaSeg('drill')">基本功速训 (3)</button>
        <button class="seg-tab ${arenaSeg === 'advanced' ? 'active' : ''}" onclick="MemoryApp.setArenaSeg('advanced')">进阶全项 (6)</button>
      </div>

      ${bodyHtml}

      <div class="fold-card" style="margin-top:14px">
        <div class="fold-card-head" onclick="MemoryApp.toggleArenaRecords()">
          <div>
            <div class="fold-card-title">训练记录与统计</div>
            <div class="muted" style="font-size:11.5px">今日 ${todayArena} 轮 · 累计 ${records.length} 轮（覆盖 ${trainedEvents} 项）</div>
          </div>
          <span class="prac-arrow">${showRecords ? '▾' : '▸'}</span>
        </div>
        ${showRecords ? `<div class="fold-card-body">${recentHtml}</div>` : ''}
      </div>
    `;
  }

  /* ==================== 生成题库与开始记忆 ==================== */
  function buildDrillQueue(a) {
    const q = [];
    if (a.eventKey === 'drill_num') {
      const rangeMap = {
        all: [0, 99],
        '00-19': [0, 19],
        '20-39': [20, 39],
        '40-59': [40, 59],
        '60-79': [60, 79],
        '80-99': [80, 99]
      };
      const [lo, hi] = rangeMap[a.drillRange] || [0, 99];
      const pool = [];
      for (let i = lo; i <= hi; i++) pool.push(String(i).padStart(2, '0'));
      const allKeys = Object.keys(Codes.DEFAULT_NUMBER_CODES);
      for (let i = 0; i < a.targetSize; i++) {
        const key = pool[Math.floor(Math.random() * pool.length)];
        const item = Codes.DEFAULT_NUMBER_CODES[key];
        const distractors = shuffle(allKeys.filter((k) => k !== key))
          .slice(0, 3)
          .map((k) => Codes.DEFAULT_NUMBER_CODES[k].word);
        q.push({
          promptType: 'num',
          key,
          promptText: key,
          answer: item.word,
          img: `./img/num/${key}.webp?v=41`,
          options: shuffle([item.word, ...distractors])
        });
      }
    } else if (a.eventKey === 'drill_card') {
      const suitFilter = ['S', 'H', 'C', 'D'].includes(a.drillRange) ? a.drillRange : null;
      const pool = suitFilter ? Codes.POKER_DECK.filter((c) => c.suit === suitFilter) : Codes.POKER_DECK;
      const allCards = Codes.POKER_DECK;
      for (let i = 0; i < a.targetSize; i++) {
        const card = pool[Math.floor(Math.random() * pool.length)];
        const code = Codes.DEFAULT_CARD_CODES[card.key];
        const ansLabel = `${code.numCode} ${code.word}`;
        const distractors = shuffle(allCards.filter((c) => c.key !== card.key))
          .slice(0, 3)
          .map((c) => {
            const dc = Codes.DEFAULT_CARD_CODES[c.key];
            return `${dc.numCode} ${dc.word}`;
          });
        q.push({
          promptType: 'card',
          key: card.key,
          promptText: `${card.symbol}${card.rank}`,
          faceImg: `./img/poker/${card.key}.webp?v=41`,
          answer: ansLabel,
          img: `${code.img}?v=41`,
          options: shuffle([ansLabel, ...distractors])
        });
      }
    } else if (a.eventKey === 'drill_bin') {
      const is6 = a.drillRange === '6bit';
      const bin3Keys = Object.keys(ArenaData.BIN3_MAP);
      for (let i = 0; i < a.targetSize; i++) {
        if (!is6) {
          const b = bin3Keys[Math.floor(Math.random() * bin3Keys.length)];
          const d = ArenaData.BIN3_MAP[b];
          const distractors = shuffle(['0', '1', '2', '3', '4', '5', '6', '7'].filter((x) => x !== d)).slice(0, 3);
          q.push({
            promptType: 'bin',
            key: b,
            promptText: b,
            answer: d,
            options: shuffle([d, ...distractors])
          });
        } else {
          const b1 = bin3Keys[Math.floor(Math.random() * bin3Keys.length)];
          const b2 = bin3Keys[Math.floor(Math.random() * bin3Keys.length)];
          const num = ArenaData.BIN3_MAP[b1] + ArenaData.BIN3_MAP[b2];
          const code = Codes.DEFAULT_NUMBER_CODES[num];
          const ansLabel = `${num} ${code.word}`;
          const validNums = [];
          for (let x = 0; x <= 7; x++) for (let y = 0; y <= 7; y++) validNums.push(`${x}${y}`);
          const distractors = shuffle(validNums.filter((n) => n !== num))
            .slice(0, 3)
            .map((n) => `${n} ${Codes.DEFAULT_NUMBER_CODES[n].word}`);
          q.push({
            promptType: 'bin',
            key: `${b1} ${b2}`,
            promptText: `${b1} ${b2}`,
            answer: ansLabel,
            img: `./img/num/${num}.webp?v=41`,
            options: shuffle([ansLabel, ...distractors])
          });
        }
      }
    }
    return q;
  }

  function beginMemorize(a, timers, render) {
    a.elapsedSec = 0;
    a.doneRows = {};
    a.pageIdx = 0;
    a.activeDeckIdx = 0;
    a.cardCursor = 0;

    if (isDrillKey(a.eventKey)) {
      a.phase = 'drill';
      a.drillQueue = buildDrillQueue(a);
      a.drillIdx = 0;
      a.drillTimes = [];
      a.drillLastFeedback = null;
      a.diffRows = [];
      a.score = 0;
      a.drillStartTs = Date.now();
      timers.mem = setInterval(() => {
        a.elapsedSec += 1;
        const el = document.getElementById('arena-timer');
        if (el) el.textContent = `已用时：${a.elapsedSec} 秒`;
      }, 1000);
      render();
      return;
    }

    a.phase = 'memorize';

    if (a.eventKey === 'speed_numbers' || a.eventKey === 'spoken_numbers' || a.eventKey === 'marathon_numbers') {
      let s = '';
      for (let i = 0; i < a.targetSize; i++) s += String(Math.floor(Math.random() * 10));
      a.targetDigits = s;
    } else if (a.eventKey === 'speed_cards') {
      a.targetCards = shuffle(Codes.POKER_DECK).slice(0, a.targetSize);
    } else if (a.eventKey === 'marathon_cards') {
      a.targetDecks = [];
      for (let d = 0; d < a.targetSize; d++) {
        a.targetDecks.push(shuffle(Codes.POKER_DECK));
      }
    } else if (a.eventKey === 'random_words') {
      const pool = (ArenaData && ArenaData.RANDOM_WORDS_300) || Codes.RANDOM_WORD_POOL;
      a.targetWords = shuffle(pool).slice(0, a.targetSize);
    } else if (a.eventKey === 'binary_digits') {
      let b = '';
      for (let i = 0; i < a.targetSize; i++) b += Math.random() < 0.5 ? '0' : '1';
      a.targetBinary = b;
    } else if (a.eventKey === 'abstract_images') {
      const baseSeed = Math.floor(Math.random() * 90000) + 1000;
      a.targetAbstractRows = [];
      for (let r = 0; r < a.targetSize; r++) {
        const items = [];
        for (let c = 0; c < 5; c++) {
          const seed = baseSeed + r * 37 + c * 7 + 1;
          items.push({ id: `r${r}_c${c}`, seed, origPos: c + 1 });
        }
        a.targetAbstractRows.push({ rowIdx: r, items });
      }
    } else if (a.eventKey === 'names_faces') {
      const baseSeed = Math.floor(Math.random() * 50000) + 500;
      const pickedNames = shuffle(ArenaData.NAMES_100).slice(0, a.targetSize);
      a.targetFaces = pickedNames.map((name, i) => ({
        id: `face_${i}`,
        seed: baseSeed + i * 29 + 3,
        name
      }));
    } else if (a.eventKey === 'historic_dates') {
      a.targetDates = shuffle(ArenaData.HISTORIC_DATES_120).slice(0, a.targetSize);
    }

    timers.mem = setInterval(() => {
      a.elapsedSec += 1;
      const el = document.getElementById('arena-timer');
      if (el) el.textContent = `已用时：${a.elapsedSec} 秒`;
    }, 1000);

    if (a.eventKey === 'spoken_numbers') {
      a.spokenIndex = 0;
      a.spokenFinished = false;
      speakText(a.targetDigits[0]);
      timers.spoken = setInterval(() => {
        if (a.spokenIndex + 1 >= a.targetDigits.length) {
          a.spokenFinished = true;
          clearInterval(timers.spoken);
          timers.spoken = null;
          playBeep(880, 160);
          render();
          return;
        }
        a.spokenIndex += 1;
        speakText(a.targetDigits[a.spokenIndex]);
        render();
      }, a.spokenIntervalMs || 1000);
    }

    render();
  }

  function enterRecall(a, render) {
    a.phase = 'recall';
    a.recallText = '';
    a.recallCards = [];
    a.activeDeckIdx = 0;
    a.pageIdx = 0;
    a.recallWords = new Array(a.targetWords.length).fill('');

    if (a.eventKey === 'marathon_numbers') {
      const rowsCount = Math.ceil(a.targetDigits.length / 20);
      a.recallRows = new Array(rowsCount).fill('');
    } else if (a.eventKey === 'marathon_cards') {
      a.recallDecks = a.targetDecks.map(() => []);
    } else if (a.eventKey === 'abstract_images') {
      a.recallAbstractRows = a.targetAbstractRows.map((row) => ({
        rowIdx: row.rowIdx,
        shuffled: shuffle(row.items),
        picks: {} // itemId -> 1..5
      }));
    } else if (a.eventKey === 'names_faces') {
      a.recallFaces = shuffle(a.targetFaces);
      a.recallFaceInputs = {};
    } else if (a.eventKey === 'historic_dates') {
      a.recallDatesOrder = shuffle(a.targetDates);
      a.recallDateInputs = {};
    }
    render();
  }

  /* ==================== 客观评分逻辑 ==================== */
  function submitRecall(a, Store, render) {
    const rows = [];
    let score = 0;
    let totalItems = a.targetSize;
    let extraSummary = '';

    if (a.eventKey === 'speed_numbers' || a.eventKey === 'spoken_numbers') {
      const box = document.getElementById('recall-digits');
      const clean = (box ? box.value : a.recallText || '').replace(/\D+/g, '');
      totalItems = a.targetDigits.length;
      for (let i = 0; i < a.targetDigits.length; i++) {
        const exp = a.targetDigits[i];
        const act = clean[i] || '';
        const ok = exp === act;
        if (ok) score += 1;
        rows.push({ label: `第 ${i + 1} 位`, expected: exp, actual: act, ok });
      }
      if (a.eventKey === 'speed_numbers') {
        let wmcRowPts = 0;
        for (let r = 0; r < a.targetDigits.length; r += 20) {
          const chunkLen = Math.min(20, a.targetDigits.length - r);
          let errs = 0;
          for (let j = 0; j < chunkLen; j++) {
            if (a.targetDigits[r + j] !== (clean[r + j] || '')) errs++;
          }
          if (errs === 0) wmcRowPts += chunkLen;
          else if (errs === 1) wmcRowPts += Math.ceil(chunkLen / 2);
        }
        extraSummary = `WMC 行规则折算分：${wmcRowPts} 分`;
      }
    } else if (a.eventKey === 'marathon_numbers') {
      const inputs = document.querySelectorAll('[data-mnum-row]');
      inputs.forEach((inp) => {
        a.recallRows[Number(inp.dataset.mnumRow)] = inp.value;
      });
      totalItems = a.targetDigits.length;
      let fullRows = 0;
      const totalRows = Math.ceil(a.targetDigits.length / 20);
      for (let r = 0; r < totalRows; r++) {
        const expRow = a.targetDigits.slice(r * 20, (r + 1) * 20);
        const actRow = String(a.recallRows[r] || '').replace(/\D+/g, '');
        let rowOk = 0;
        for (let j = 0; j < expRow.length; j++) {
          if (expRow[j] === (actRow[j] || '')) rowOk++;
        }
        score += rowOk;
        if (rowOk === expRow.length) fullRows++;
        rows.push({
          label: `第 ${r + 1} 行 (${rowOk}/${expRow.length})`,
          expected: expRow.replace(/(\d{2})(?=\d)/g, '$1 '),
          actual: (actRow || '（空）').replace(/(\d{2})(?=\d)/g, '$1 '),
          ok: rowOk === expRow.length
        });
      }
      extraSummary = `整行全对：${fullRows} / ${totalRows} 行`;
    } else if (a.eventKey === 'random_words') {
      const inputs = document.querySelectorAll('[data-widx]');
      inputs.forEach((inp) => {
        a.recallWords[Number(inp.dataset.widx)] = inp.value;
      });
      totalItems = a.targetWords.length;
      for (let i = 0; i < a.targetWords.length; i++) {
        const exp = a.targetWords[i];
        const act = String(a.recallWords[i] || '').trim();
        const ok = exp === act;
        if (ok) score += 1;
        rows.push({ label: `#${i + 1}`, expected: exp, actual: act, ok });
      }
    } else if (a.eventKey === 'speed_cards') {
      totalItems = a.targetCards.length;
      for (let i = 0; i < a.targetCards.length; i++) {
        const expC = a.targetCards[i];
        const actC = a.recallCards[i];
        const exp = `${expC.symbol}${expC.rank}`;
        const act = actC ? `${actC.symbol}${actC.rank}` : '';
        const ok = Boolean(actC && actC.key === expC.key);
        if (ok) score += 1;
        rows.push({ label: `#${i + 1}`, expected: exp, actual: act, ok });
      }
    } else if (a.eventKey === 'marathon_cards') {
      totalItems = a.targetDecks.length * 52;
      let fullDecks = 0;
      a.targetDecks.forEach((deck, dIdx) => {
        const recDeck = a.recallDecks[dIdx] || [];
        let deckOk = 0;
        deck.forEach((expC, i) => {
          const actC = recDeck[i];
          const ok = Boolean(actC && actC.key === expC.key);
          if (ok) deckOk++;
          if (!ok || deck.length <= 52) {
            rows.push({
              label: `第${dIdx + 1}副 #${i + 1}`,
              expected: `${expC.symbol}${expC.rank}`,
              actual: actC ? `${actC.symbol}${actC.rank}` : '',
              ok
            });
          }
        });
        score += deckOk;
        if (deckOk === 52) fullDecks++;
      });
      extraSummary = `整副全对：${fullDecks} / ${a.targetDecks.length} 副`;
    } else if (a.eventKey === 'binary_digits') {
      const clean = (a.recallText || '').replace(/[^01]/g, '');
      totalItems = a.targetBinary.length;
      for (let i = 0; i < a.targetBinary.length; i += 3) {
        const exp = a.targetBinary.slice(i, i + 3);
        const act = clean.slice(i, i + 3);
        let groupOk = 0;
        for (let j = 0; j < exp.length; j++) {
          if (exp[j] === (act[j] || '')) groupOk++;
        }
        score += groupOk;
        rows.push({
          label: `第 ${Math.floor(i / 3) + 1} 组`,
          expected: `${exp} (${ArenaData.BIN3_MAP[exp] || '?'})`,
          actual: act || '（空）',
          ok: exp === act
        });
      }
    } else if (a.eventKey === 'abstract_images') {
      totalItems = a.targetAbstractRows.length * 5;
      let fullRows = 0;
      a.recallAbstractRows.forEach((row) => {
        let rowOk = 0;
        const expOrder = [];
        const actOrder = [];
        row.shuffled.forEach((item, idx) => {
          const picked = Number(row.picks[item.id] || 0);
          if (picked === item.origPos) rowOk++;
          expOrder.push(`图${idx + 1}=原#${item.origPos}`);
          actOrder.push(`填#${picked || '-'}`);
        });
        score += rowOk;
        if (rowOk === 5) fullRows++;
        rows.push({
          label: `第 ${row.rowIdx + 1} 行 (${rowOk}/5)`,
          expected: expOrder.join(' · '),
          actual: actOrder.join(' · '),
          ok: rowOk === 5
        });
      });
      extraSummary = `整行全对：${fullRows} / ${a.targetAbstractRows.length} 行（WMC 每全对 1 行 +5 分）`;
    } else if (a.eventKey === 'names_faces') {
      const inputs = document.querySelectorAll('[data-face-id]');
      inputs.forEach((inp) => {
        a.recallFaceInputs[inp.dataset.faceId] = inp.value;
      });
      totalItems = a.recallFaces.length;
      let surnameHits = 0;
      a.recallFaces.forEach((f, idx) => {
        const act = String(a.recallFaceInputs[f.id] || '').trim();
        const ok = act === f.name;
        if (ok) score += 1;
        if (act && act[0] === f.name[0]) surnameHits++;
        rows.push({ label: `头像 #${idx + 1}`, expected: f.name, actual: act, ok });
      });
      extraSummary = `全名命中 ${score} 人 · 姓氏命中 ${surnameHits} 人`;
    } else if (a.eventKey === 'historic_dates') {
      const inputs = document.querySelectorAll('[data-date-idx]');
      inputs.forEach((inp) => {
        a.recallDateInputs[Number(inp.dataset.dateIdx)] = inp.value;
      });
      totalItems = a.recallDatesOrder.length;
      a.recallDatesOrder.forEach((item, idx) => {
        const act = String(a.recallDateInputs[idx] || '').replace(/\D+/g, '').slice(0, 4);
        const ok = act === item.year;
        if (ok) score += 1;
        rows.push({
          label: item.event,
          expected: item.year,
          actual: act,
          ok
        });
      });
    }

    a.score = score;
    a.totalItems = totalItems;
    a.extraSummary = extraSummary;
    a.diffRows = rows;
    a.phase = 'result';
    Store.recordArena({
      eventKey: a.eventKey,
      score,
      total: totalItems,
      durationSec: a.elapsedSec
    });
    render();
  }

  /* ==================== 基本功速训答题 ==================== */
  function answerDrill(a, optText, Store, clearTimers, render) {
    if (a.phase !== 'drill') return;
    const item = a.drillQueue[a.drillIdx];
    if (!item) return;
    const ms = Math.max(80, Date.now() - (a.drillStartTs || Date.now()));
    a.drillTimes.push(ms);
    const ok = optText === item.answer;
    if (ok) a.score += 1;
    a.diffRows.push({
      label: `${item.promptText} (${ms}ms)`,
      expected: item.answer,
      actual: optText,
      ok
    });
    a.drillLastFeedback = {
      ok,
      prompt: item.promptText,
      expected: item.answer,
      actual: optText,
      ms,
      img: item.img || ''
    };

    if (a.drillIdx + 1 >= a.drillQueue.length) {
      clearTimers();
      a.phase = 'result';
      a.totalItems = a.drillQueue.length;
      const avgMs = Math.round(a.drillTimes.reduce((s, x) => s + x, 0) / Math.max(1, a.drillTimes.length));
      a.extraSummary = `平均反应速度：${avgMs} ms/题${avgMs <= 800 ? '（大师级闪电反射！）' : avgMs <= 1500 ? '（表现优秀，继续提速）' : '（建议回编码库熟记易错项）'}`;
      Store.recordArena({
        eventKey: a.eventKey,
        score: a.score,
        total: a.totalItems,
        durationSec: a.elapsedSec
      });
      render();
      return;
    }

    a.drillIdx += 1;
    a.drillStartTs = Date.now();
    render();
  }

  /* ==================== 渲染各阶段 UI ==================== */
  function renderSetup(a, meta, cfg, esc) {
    const unit = cfg.unit || '项';
    let extraControls = '';

    // 编码提示开关
    if (['speed_numbers', 'speed_cards', 'marathon_numbers', 'marathon_cards', 'historic_dates'].includes(a.eventKey)) {
      extraControls += `
        <label class="row arena-opt-row">
          <span>记忆阶段显示编码提示（新手辅助）</span>
          <input type="checkbox" ${a.showHint ? 'checked' : ''} onchange="MemoryApp.toggleArenaHint(this.checked)" />
        </label>
      `;
    }

    if (a.eventKey === 'speed_numbers') {
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">显示排版模式</div>
          <div class="chip-row" style="margin:0">
            <button class="chip ${a.numLayout === 'pair' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('numLayout','pair')">2 位图词分组</button>
            <button class="chip ${a.numLayout === 'table' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('numLayout','table')">WMC 20位标准行表</button>
          </div>
        </div>
      `;
    }

    if (a.eventKey === 'speed_cards' || a.eventKey === 'marathon_cards') {
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">看牌方式</div>
          <div class="chip-row" style="margin:0">
            <button class="chip ${a.cardViewMode === 'flip' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('cardViewMode','flip')">模拟赛场翻牌</button>
            <button class="chip ${a.cardViewMode === 'grid' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('cardViewMode','grid')">网格全景展开</button>
          </div>
        </div>
        ${
          a.cardViewMode === 'flip'
            ? `<div class="arena-opt-block">
                 <div class="muted" style="margin-bottom:6px">翻牌步长</div>
                 <div class="chip-row" style="margin:0">
                   <button class="chip ${a.cardStep === 1 ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('cardStep',1)">单张翻牌</button>
                   <button class="chip ${a.cardStep === 2 ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('cardStep',2)">双张成对（1桩2张）</button>
                 </div>
               </div>`
            : ''
        }
      `;
    }

    if (a.eventKey === 'spoken_numbers') {
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">播报节奏</div>
          <div class="chip-row" style="margin:0">
            <button class="chip ${a.spokenIntervalMs === 1500 ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('spokenIntervalMs',1500)">1.5 秒/个（入门）</button>
            <button class="chip ${a.spokenIntervalMs === 1000 ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('spokenIntervalMs',1000)">1.0 秒/个（WMC标准）</button>
            <button class="chip ${a.spokenIntervalMs === 800 ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('spokenIntervalMs',800)">0.8 秒/个（提速）</button>
          </div>
        </div>
        <label class="row arena-opt-row">
          <span>纯盲听模式（隐藏屏幕数字，仅听语音）</span>
          <input type="checkbox" ${a.spokenBlind ? 'checked' : ''} onchange="MemoryApp.setArenaOpt('spokenBlind',this.checked)" />
        </label>
      `;
    }

    if (a.eventKey === 'binary_digits') {
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">记忆阶段编码提示</div>
          <div class="chip-row" style="margin:0">
            <button class="chip ${a.showHint && a.binHintMode === '6bit' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('binHintMode','6bit');MemoryApp.toggleArenaHint(true)">6位直转 00–77 图词</button>
            <button class="chip ${a.showHint && a.binHintMode === '3bit' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('binHintMode','3bit');MemoryApp.toggleArenaHint(true)">3位转 0–7</button>
            <button class="chip ${!a.showHint ? 'active' : ''}" onclick="MemoryApp.toggleArenaHint(false)">关闭提示（实战）</button>
          </div>
        </div>
      `;
    }

    if (a.eventKey === 'drill_num') {
      const ranges = [
        { k: 'all', l: '全部 00–99' },
        { k: '00-19', l: '00–19' },
        { k: '20-39', l: '20–39' },
        { k: '40-59', l: '40–59' },
        { k: '60-79', l: '60–79' },
        { k: '80-99', l: '80–99' }
      ];
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">选择训练号段</div>
          <div class="chip-row" style="margin:0">
            ${ranges.map((r) => `<button class="chip ${a.drillRange === r.k ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('drillRange','${r.k}')">${r.l}</button>`).join('')}
          </div>
        </div>
      `;
    } else if (a.eventKey === 'drill_card') {
      const ranges = [
        { k: 'all', l: '全副 52 张' },
        { k: 'S', l: '♠ 黑桃' },
        { k: 'H', l: '♥ 红桃' },
        { k: 'C', l: '♣ 梅花' },
        { k: 'D', l: '♦ 方块' }
      ];
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">选择训练花色</div>
          <div class="chip-row" style="margin:0">
            ${ranges.map((r) => `<button class="chip ${a.drillRange === r.k ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('drillRange','${r.k}')">${r.l}</button>`).join('')}
          </div>
        </div>
      `;
    } else if (a.eventKey === 'drill_bin') {
      extraControls += `
        <div class="arena-opt-block">
          <div class="muted" style="margin-bottom:6px">选择转换模式</div>
          <div class="chip-row" style="margin:0">
            <button class="chip ${a.drillRange !== '6bit' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('drillRange','3bit')">3 位二进制 → 0–7</button>
            <button class="chip ${a.drillRange === '6bit' ? 'active' : ''}" onclick="MemoryApp.setArenaOpt('drillRange','6bit')">6 位二进制 → 00–77 图词</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="card">
        <div style="font-weight:700;margin-bottom:10px">选择本轮题量</div>
        <div class="chip-row">
          ${(cfg.sizes || [10, 20, 40])
            .map(
              (n) =>
                `<button class="chip ${a.targetSize === n ? 'active' : ''}" onclick="MemoryApp.setArenaSize(${n})">${n} ${unit}</button>`
            )
            .join('')}
        </div>
        ${extraControls}
        ${cfg.tip ? `<div class="arena-tip-box"><strong>训练技巧：</strong>${esc(cfg.tip)}</div>` : ''}
        <button class="btn btn-primary" style="margin-top:16px" onclick="MemoryApp.beginMemorize()">${isDrillKey(a.eventKey) ? '开始闪电速训' : '开始记忆计时'}</button>
      </div>
    `;
  }

  function renderMemorize(a, esc) {
    let content = '';

    if (a.eventKey === 'speed_numbers') {
      if (a.numLayout === 'table') {
        const rows = [];
        for (let r = 0; r < a.targetDigits.length; r += 20) {
          const slice = a.targetDigits.slice(r, r + 20);
          const pairs = [];
          for (let j = 0; j < slice.length; j += 2) pairs.push(slice.slice(j, j + 2));
          const rIdx = r / 20;
          const isDone = Boolean(a.doneRows[rIdx]);
          rows.push(`
            <div class="arena-num-row ${isDone ? 'done' : ''}">
              <button class="arena-row-badge" onclick="MemoryApp.toggleArenaRowDone(${rIdx})">行${rIdx + 1}${isDone ? ' ✓' : ''}</button>
              <div class="arena-num-cells">${pairs.map((p) => `<span class="arena-num-pair">${p}</span>`).join('')}</div>
            </div>
          `);
        }
        content = `<div class="arena-num-table">${rows.join('')}</div>`;
      } else {
        const pairs = [];
        for (let i = 0; i < a.targetDigits.length; i += 2) pairs.push(a.targetDigits.slice(i, i + 2));
        content = `<div class="pair-grid">${pairs
          .map((p) => {
            const pk = p.padStart(2, '0');
            const code = Codes.DEFAULT_NUMBER_CODES[pk];
            return `<div class="pair-cell"><div class="pair-num">${p}</div>${
              a.showHint && code
                ? `<img class="pair-thumb" src="./img/num/${pk}.webp?v=41" alt="${esc(code.word)}" loading="lazy" onclick="MemoryApp.openCodeZoom('number', '${pk}')" style="cursor:pointer" /><div class="pair-hint">${esc(code.word)}</div>`
                : ''
            }</div>`;
          })
          .join('')}</div>`;
      }
    } else if (a.eventKey === 'marathon_numbers') {
      const perPage = 200; // 10 行 × 20 位
      const totalPages = Math.max(1, Math.ceil(a.targetDigits.length / perPage));
      const pIdx = Math.min(a.pageIdx, totalPages - 1);
      const start = pIdx * perPage;
      const pageDigits = a.targetDigits.slice(start, start + perPage);
      const rows = [];
      for (let r = 0; r < pageDigits.length; r += 20) {
        const absRow = Math.floor((start + r) / 20);
        const slice = pageDigits.slice(r, r + 20);
        const pairs = [];
        for (let j = 0; j < slice.length; j += 2) pairs.push(slice.slice(j, j + 2));
        const isDone = Boolean(a.doneRows[absRow]);
        rows.push(`
          <div class="arena-num-row ${isDone ? 'done' : ''}">
            <button class="arena-row-badge" onclick="MemoryApp.toggleArenaRowDone(${absRow})">行${absRow + 1}${isDone ? ' ✓' : ''}</button>
            <div class="arena-num-cells">
              ${pairs
                .map((p) => {
                  const code = Codes.DEFAULT_NUMBER_CODES[p];
                  return `<span class="arena-num-pair">${p}${a.showHint && code ? `<em>${esc(code.word)}</em>` : ''}</span>`;
                })
                .join('')}
            </div>
          </div>
        `);
      }
      const pager =
        totalPages > 1
          ? `<div class="row" style="margin-bottom:10px">
               <button class="btn btn-outline btn-sm" ${pIdx <= 0 ? 'disabled' : ''} onclick="MemoryApp.setArenaPage(${pIdx - 1})">上一页</button>
               <span class="muted">第 ${pIdx + 1} / ${totalPages} 页（第 ${start + 1}–${start + pageDigits.length} 位）</span>
               <button class="btn btn-outline btn-sm" ${pIdx >= totalPages - 1 ? 'disabled' : ''} onclick="MemoryApp.setArenaPage(${pIdx + 1})">下一页</button>
             </div>`
          : '';
      content = `${pager}<div class="arena-num-table">${rows.join('')}</div>`;
    } else if (a.eventKey === 'speed_cards' || a.eventKey === 'marathon_cards') {
      const isMarathon = a.eventKey === 'marathon_cards';
      const cards = isMarathon ? a.targetDecks[a.activeDeckIdx] || [] : a.targetCards;
      const deckTabs = isMarathon
        ? `<div class="chip-row" style="margin-bottom:10px">
             ${a.targetDecks
               .map(
                 (_, idx) =>
                   `<button class="chip ${a.activeDeckIdx === idx ? 'active' : ''}" onclick="MemoryApp.setArenaDeck(${idx})">第 ${idx + 1} 副</button>`
               )
               .join('')}
           </div>`
        : '';

      if (a.cardViewMode === 'flip') {
        const step = a.cardStep || 1;
        const cur = Math.min(a.cardCursor || 0, Math.max(0, cards.length - 1));
        const shown = cards.slice(cur, cur + step);
        content = `
          ${deckTabs}
          <div class="arena-flip-stage">
            <div class="muted" style="margin-bottom:8px">第 ${cur + 1}${shown.length > 1 ? `–${cur + shown.length}` : ''} / ${cards.length} 张（点击牌面切下一组）</div>
            <div class="arena-flip-cards" onclick="MemoryApp.flipArenaCard(1)">
              ${shown
                .map((c) => {
                  const code = Codes.DEFAULT_CARD_CODES[c.key];
                  return `
                    <div class="arena-flip-card-box">
                      <img src="./img/poker/${c.key}.webp?v=41" alt="${c.symbol}${c.rank}" class="arena-flip-img" />
                      ${a.showHint && code ? `<div class="arena-flip-hint">${code.numCode} · ${esc(code.word)}</div>` : ''}
                    </div>
                  `;
                })
                .join('')}
            </div>
            <div class="row" style="gap:10px;margin-top:12px">
              <button class="btn btn-outline btn-sm" style="flex:1" ${cur <= 0 ? 'disabled' : ''} onclick="MemoryApp.flipArenaCard(-1)">上一组</button>
              <button class="btn btn-primary btn-sm" style="flex:1" onclick="MemoryApp.flipArenaCard(1)">${cur + step >= cards.length ? '回到第 1 张' : '下一组'}</button>
            </div>
          </div>
        `;
      } else {
        content = `
          ${deckTabs}
          <div class="poker-grid">${cards
            .map((c, idx) => {
              const code = Codes.DEFAULT_CARD_CODES[c.key];
              return `<div class="poker-tile"><div class="muted" style="font-size:11px">#${idx + 1}</div><img class="arena-poker-img" src="./img/poker/${c.key}.webp?v=41" alt="${c.symbol}${c.rank}" loading="lazy" />${
                a.showHint && code
                  ? `<div class="pair-hint" style="cursor:pointer" onclick="MemoryApp.openCodeZoom('card', '${c.key}')">${code.numCode} ${esc(code.word)}</div>`
                  : ''
              }</div>`;
            })
            .join('')}</div>
        `;
      }
    } else if (a.eventKey === 'random_words') {
      content = `<div class="arena-word-grid">${a.targetWords
        .map(
          (w, idx) =>
            `<div class="arena-word-cell"><span class="arena-word-idx">${idx + 1}</span><span>${esc(w)}</span></div>`
        )
        .join('')}</div>`;
    } else if (a.eventKey === 'spoken_numbers') {
      const digit = a.spokenFinished ? '完成' : a.spokenBlind ? '听' : a.targetDigits[a.spokenIndex];
      content = `
        <div style="text-align:center;padding:24px 10px">
          <div class="muted">${
            a.spokenFinished
              ? '播报完成，请进入回忆阶段'
              : `按 ${(a.spokenIntervalMs / 1000).toFixed(1)} 秒/个播报中（第 ${a.spokenIndex + 1} / ${a.targetSize} 位${a.spokenBlind ? ' · 盲听' : ''}）`
          }</div>
          <div style="font-size:64px;font-weight:800;color:var(--primary);margin:14px 0">${digit}</div>
        </div>
      `;
    } else if (a.eventKey === 'binary_digits') {
      const groups = [];
      for (let i = 0; i < a.targetBinary.length; i += 3) {
        groups.push(a.targetBinary.slice(i, i + 3));
      }
      const rows = [];
      for (let r = 0; r < groups.length; r += 10) {
        const rowGroups = groups.slice(r, r + 10);
        const rIdx = r / 10;
        const isDone = Boolean(a.doneRows[rIdx]);
        let cellsHtml = '';
        if (a.showHint && a.binHintMode === '6bit') {
          for (let j = 0; j < rowGroups.length; j += 2) {
            const g1 = rowGroups[j];
            const g2 = rowGroups[j + 1] || '';
            const d1 = ArenaData.BIN3_MAP[g1] || '';
            const d2 = g2 ? ArenaData.BIN3_MAP[g2] || '' : '';
            const codeKey = g2 ? d1 + d2 : '';
            const code = codeKey && Codes.DEFAULT_NUMBER_CODES[codeKey];
            cellsHtml += `
              <div class="arena-bin-pair">
                <div class="arena-bin-bits">${g1}${g2 ? ' ' + g2 : ''}</div>
                <div class="arena-bin-hint">${code ? `${codeKey} ${esc(code.word)}` : d1}</div>
              </div>
            `;
          }
        } else {
          cellsHtml = rowGroups
            .map((g) => {
              const d = ArenaData.BIN3_MAP[g] || '';
              return `<div class="arena-bin-cell"><div class="arena-bin-bits">${g}</div>${a.showHint ? `<div class="arena-bin-hint">${d}</div>` : ''}</div>`;
            })
            .join('');
        }
        rows.push(`
          <div class="arena-num-row ${isDone ? 'done' : ''}">
            <button class="arena-row-badge" onclick="MemoryApp.toggleArenaRowDone(${rIdx})">行${rIdx + 1}${isDone ? ' ✓' : ''}</button>
            <div class="arena-bin-row-cells">${cellsHtml}</div>
          </div>
        `);
      }
      content = `<div class="arena-num-table">${rows.join('')}</div>`;
    } else if (a.eventKey === 'abstract_images') {
      content = a.targetAbstractRows
        .map((row) => {
          const isDone = Boolean(a.doneRows[row.rowIdx]);
          return `
            <div class="arena-abs-row ${isDone ? 'done' : ''}">
              <div class="row" style="margin-bottom:6px">
                <strong style="font-size:13px">第 ${row.rowIdx + 1} 行（按 1 → 5 顺序记忆）</strong>
                <button class="arena-row-badge" onclick="MemoryApp.toggleArenaRowDone(${row.rowIdx})">${isDone ? '已记 ✓' : '标记已记'}</button>
              </div>
              <div class="arena-abs-grid">
                ${row.items
                  .map(
                    (it) => `
                  <div class="arena-abs-card">
                    <span class="arena-abs-num">${it.origPos}</span>
                    ${ArenaData.generateAbstractSvg(it.seed)}
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `;
        })
        .join('');
    } else if (a.eventKey === 'names_faces') {
      content = `<div class="arena-face-grid">${a.targetFaces
        .map(
          (f, idx) => `
          <div class="arena-face-card">
            <div class="arena-face-svg-wrap">${ArenaData.generateFaceSvg(f.seed)}</div>
            <div class="arena-face-name">${esc(f.name)}</div>
            <div class="muted" style="font-size:11px">#${idx + 1}</div>
          </div>
        `
        )
        .join('')}</div>`;
    } else if (a.eventKey === 'historic_dates') {
      content = `<div class="arena-date-list">${a.targetDates
        .map((item, idx) => {
          const p1 = item.year.slice(0, 2);
          const p2 = item.year.slice(2, 4);
          const c1 = Codes.DEFAULT_NUMBER_CODES[p1];
          const c2 = Codes.DEFAULT_NUMBER_CODES[p2];
          return `
            <div class="arena-date-row">
              <div class="arena-date-year">${item.year}</div>
              <div style="flex:1">
                <div style="font-size:14px;font-weight:600">${idx + 1}. ${esc(item.event)}</div>
                ${
                  a.showHint && c1 && c2
                    ? `<div class="muted" style="font-size:11.5px;margin-top:2px">编码提示：${p1} ${esc(c1.word)} + ${p2} ${esc(c2.word)}</div>`
                    : ''
                }
              </div>
            </div>
          `;
        })
        .join('')}</div>`;
    }

    return `
      <div class="card">
        <div class="row" style="margin-bottom:14px">
          <strong style="color:var(--primary)" id="arena-timer">已用时：${a.elapsedSec} 秒</strong>
          <span class="muted">记完后点下方进入回忆</span>
        </div>
        ${content}
        <button class="btn btn-accent" style="margin-top:20px" onclick="MemoryApp.enterRecall()">记忆完成，进入回忆检验</button>
      </div>
    `;
  }

  function renderRecall(a, esc) {
    let inputHtml = '';

    if (a.eventKey === 'speed_numbers' || a.eventKey === 'spoken_numbers') {
      inputHtml = `
        <div class="muted" style="margin-bottom:8px">目标位数：${a.targetDigits.length} 位（空格/换行会自动忽略）</div>
        <textarea id="recall-digits" class="textarea" rows="5" placeholder="请按顺序输入记住的数字">${esc(a.recallText)}</textarea>
      `;
    } else if (a.eventKey === 'marathon_numbers') {
      const totalRows = Math.ceil(a.targetDigits.length / 20);
      inputHtml = `
        <div class="muted" style="margin-bottom:10px">共 ${totalRows} 行，每行 20 位数字</div>
        ${Array.from({ length: totalRows })
          .map(
            (_, r) => `
          <div class="row" style="gap:8px;margin-bottom:8px">
            <strong style="width:44px;font-size:12.5px">行 ${r + 1}</strong>
            <input class="input" style="margin:0;flex:1;font-family:monospace;letter-spacing:1px" data-mnum-row="${r}" maxlength="24" value="${esc(a.recallRows[r] || '')}" placeholder="输入第 ${r * 20 + 1}–${Math.min(a.targetDigits.length, (r + 1) * 20)} 位" />
          </div>
        `
          )
          .join('')}
      `;
    } else if (a.eventKey === 'random_words') {
      inputHtml = `<div class="arena-word-recall-grid">${a.targetWords
        .map(
          (_, idx) =>
            `<div class="row" style="gap:6px"><strong style="width:28px;font-size:12.5px">${idx + 1}.</strong><input class="input" style="margin:0;flex:1" data-widx="${idx}" value="${esc(a.recallWords[idx] || '')}" placeholder="第 ${idx + 1} 词" /></div>`
        )
        .join('')}</div>`;
    } else if (a.eventKey === 'speed_cards' || a.eventKey === 'marathon_cards') {
      const isMarathon = a.eventKey === 'marathon_cards';
      const targetLen = isMarathon ? 52 : a.targetCards.length;
      const curRecall = isMarathon ? a.recallDecks[a.activeDeckIdx] || [] : a.recallCards;
      const deckTabs = isMarathon
        ? `<div class="chip-row" style="margin-bottom:10px">
             ${a.targetDecks
               .map(
                 (_, idx) =>
                   `<button class="chip ${a.activeDeckIdx === idx ? 'active' : ''}" onclick="MemoryApp.setArenaDeck(${idx})">第 ${idx + 1} 副 (${(a.recallDecks[idx] || []).length}/52)</button>`
               )
               .join('')}
           </div>`
        : '';
      const suits = [
        { code: 'S', label: '♠ 黑桃' },
        { code: 'H', label: '♥ 红桃' },
        { code: 'C', label: '♣ 梅花' },
        { code: 'D', label: '♦ 方块' }
      ];
      const selected = curRecall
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
      const pickedKeys = new Set(curRecall.map((c) => c.key));
      const deckBtns = Codes.POKER_DECK.filter((c) => c.suit === a.activeSuit)
        .map(
          (c) =>
            `<button class="pick-btn ${c.isRed ? 'red' : ''} ${pickedKeys.has(c.key) ? 'picked' : ''}" onclick="MemoryApp.pickCard('${c.key}')">${c.symbol}${c.rank}</button>`
        )
        .join('');
      inputHtml = `
        ${deckTabs}
        <div class="muted" style="margin-bottom:8px">已选 ${curRecall.length} / ${targetLen} 张（点击已选牌可撤销）</div>
        <div style="min-height:44px;padding:10px;background:var(--bg);border-radius:10px;margin-bottom:12px">${selected || '<span class="muted">请从下方按顺序点选</span>'}</div>
        <div class="chip-row">${suitChips}</div>
        <div class="poker-grid">${deckBtns}</div>
      `;
    } else if (a.eventKey === 'binary_digits') {
      const clean = (a.recallText || '').replace(/[^01]/g, '');
      const formatted = clean.replace(/([01]{3})(?=[01])/g, '$1 ');
      inputHtml = `
        <div class="muted" style="margin-bottom:8px">已录入 ${clean.length} / ${a.targetBinary.length} 位（手机点下方大键，电脑也可直接敲 0 / 1）</div>
        <div class="arena-bin-display">${formatted || '<span class="muted">等待输入 0 / 1 ...</span>'}</div>
        <div class="arena-bin-pad">
          <button class="btn btn-primary arena-bin-key" onclick="MemoryApp.arenaBinInput('0')">0</button>
          <button class="btn btn-primary arena-bin-key" onclick="MemoryApp.arenaBinInput('1')">1</button>
          <button class="btn btn-outline arena-bin-key-sm" onclick="MemoryApp.arenaBinBackspace()">退格</button>
          <button class="btn btn-outline arena-bin-key-sm" onclick="MemoryApp.arenaBinClear()">清空</button>
        </div>
      `;
    } else if (a.eventKey === 'abstract_images') {
      inputHtml = `
        <div class="muted" style="margin-bottom:10px">每行 5 张图已随机打乱，依次点击它们在记忆时的原始位置（1 → 5），再点已标图可撤销</div>
        ${a.recallAbstractRows
          .map(
            (row) => `
          <div class="arena-abs-row">
            <div style="font-size:13px;font-weight:600;margin-bottom:6px">第 ${row.rowIdx + 1} 行（已标 ${Object.keys(row.picks).length}/5）</div>
            <div class="arena-abs-grid">
              ${row.shuffled
                .map((it) => {
                  const picked = row.picks[it.id] || '';
                  return `
                    <div class="arena-abs-card clickable ${picked ? 'picked' : ''}" onclick="MemoryApp.pickAbstractOrder(${row.rowIdx}, '${it.id}')">
                      ${picked ? `<span class="arena-abs-num active">${picked}</span>` : '<span class="arena-abs-num empty">?</span>'}
                      ${ArenaData.generateAbstractSvg(it.seed)}
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
          )
          .join('')}
      `;
    } else if (a.eventKey === 'names_faces') {
      inputHtml = `
        <div class="muted" style="margin-bottom:10px">头像顺序已随机打乱，请填入对应的完整姓名</div>
        <div class="arena-face-grid">${a.recallFaces
          .map(
            (f, idx) => `
          <div class="arena-face-card">
            <div class="arena-face-svg-wrap">${ArenaData.generateFaceSvg(f.seed)}</div>
            <input class="input arena-face-input" data-face-id="${f.id}" value="${esc(a.recallFaceInputs[f.id] || '')}" placeholder="输入姓名 #${idx + 1}" />
          </div>
        `
          )
          .join('')}</div>
      `;
    } else if (a.eventKey === 'historic_dates') {
      inputHtml = `
        <div class="muted" style="margin-bottom:10px">事件顺序已随机打乱，请为每条事件填入 4 位年份</div>
        <div class="arena-date-list">${a.recallDatesOrder
          .map(
            (item, idx) => `
          <div class="arena-date-row">
            <input class="input arena-date-input" type="tel" maxlength="4" data-date-idx="${idx}" value="${esc(a.recallDateInputs[idx] || '')}" placeholder="年份" />
            <div style="flex:1;font-size:13.5px">${idx + 1}. ${esc(item.event)}</div>
          </div>
        `
          )
          .join('')}</div>
      `;
    }

    return `
      <div class="card">
        <div style="font-weight:700;margin-bottom:12px">请按规则还原（不可回看原题）</div>
        ${inputHtml}
        <button class="btn btn-primary" style="margin-top:18px" onclick="MemoryApp.submitRecall()">提交客观评分</button>
      </div>
    `;
  }

  function renderDrill(a, esc) {
    const item = a.drillQueue[a.drillIdx];
    if (!item) return '';
    const fb = a.drillLastFeedback;
    const fbHtml = fb
      ? `<div class="arena-drill-fb ${fb.ok ? 'ok' : 'bad'}">
           ${fb.img ? `<img src="${fb.img}" class="arena-drill-fb-img" alt="" />` : ''}
           <div>
             <strong>${fb.ok ? '秒杀命中！' : '记混了'}</strong>
             <span>上一题 ${esc(fb.prompt)} → <strong>${esc(fb.expected)}</strong>（${fb.ms}ms）</span>
           </div>
         </div>`
      : '';

    const promptHtml =
      item.promptType === 'card'
        ? `<img src="${item.faceImg}" alt="${esc(item.promptText)}" class="arena-drill-card-img" />`
        : `<div class="arena-drill-prompt">${esc(item.promptText)}</div>`;

    return `
      <div class="card">
        <div class="row" style="margin-bottom:10px">
          <strong style="color:var(--primary)" id="arena-timer">已用时：${a.elapsedSec} 秒</strong>
          <span class="tag tag-gold" style="margin:0">第 ${a.drillIdx + 1} / ${a.drillQueue.length} 题 · 对 ${a.score}</span>
        </div>
        ${fbHtml}
        <div class="arena-drill-stage">
          ${promptHtml}
        </div>
        <div class="arena-drill-opts">
          ${item.options
            .map(
              (opt) =>
                `<button class="btn btn-outline arena-drill-opt-btn" onclick="MemoryApp.answerArenaDrill('${esc(opt).replace(/'/g, "\\'")}')">${esc(opt)}</button>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderResult(a, esc) {
    const total = a.totalItems || a.targetSize || 1;
    const pct = Math.round((a.score / total) * 100);
    const rowsHtml = a.diffRows
      .slice(0, 120)
      .map(
        (r, idx) =>
          `<div class="diff-item ${r.ok ? 'diff-ok' : 'diff-bad'}"><span>${esc(r.label || `#${idx + 1}`)} · 答案：${esc(r.expected)}</span><span>填写：${esc(r.actual || '（空）')}</span></div>`
      )
      .join('');
    const moreNote =
      a.diffRows.length > 120
        ? `<div class="muted" style="text-align:center;font-size:12px;margin-top:6px">仅展示前 120 条明细（共 ${a.diffRows.length} 条）</div>`
        : '';

    return `
      <div class="card">
        <div style="text-align:center;font-size:36px;font-weight:800;color:var(--primary)">${a.score} / ${total}</div>
        <div class="muted" style="text-align:center;margin-bottom:6px">正确率 ${pct}% · 用时 ${a.elapsedSec} 秒</div>
        ${a.extraSummary ? `<div style="text-align:center;font-size:13px;font-weight:600;color:var(--text);margin-bottom:14px">${esc(a.extraSummary)}</div>` : ''}
        <div style="max-height:280px;overflow-y:auto;margin-bottom:16px">${rowsHtml}${moreNote}</div>
        <div class="row" style="gap:10px">
          <button class="btn btn-outline" style="flex:1" onclick="MemoryApp.resetArena()">再来一轮</button>
          <button class="btn btn-primary" style="flex:1" onclick="MemoryApp.goBack()">返回竞技大厅</button>
        </div>
      </div>
    `;
  }

  function renderArenaTrain(a, deps) {
    if (!a) return '';
    const { esc } = deps;
    const meta = getMeta(a.eventKey);
    const cfg = EVENT_CONFIG[a.eventKey] || {};
    const phaseMap = { setup: '准备中', memorize: '记忆阶段', drill: '闪电速训', recall: '回忆阶段', result: '客观结算' };

    let body = '';
    if (a.phase === 'setup') body = renderSetup(a, meta, cfg, esc);
    else if (a.phase === 'memorize') body = renderMemorize(a, esc);
    else if (a.phase === 'drill') body = renderDrill(a, esc);
    else if (a.phase === 'recall') body = renderRecall(a, esc);
    else if (a.phase === 'result') body = renderResult(a, esc);

    return `
      <div class="card">
        <div class="row">
          <strong style="font-size:16px">${esc(meta.name)}</strong>
          <span class="tag tag-gold" style="margin:0">${phaseMap[a.phase] || '训练中'}</span>
        </div>
        <div class="muted" style="margin-top:6px">${esc(meta.desc || '')}${meta.masterTarget ? ` · 大师标杆：${esc(meta.masterTarget)}` : ''}</div>
      </div>
      ${body}
    `;
  }

  return {
    DRILL_EVENTS,
    EVENT_CONFIG,
    getMeta,
    isDrillKey,
    createArenaState,
    renderArenaHome,
    renderArenaTrain,
    beginMemorize,
    enterRecall,
    submitRecall,
    answerDrill
  };
})();
