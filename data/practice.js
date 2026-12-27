// 实战记忆卡片数据（统一汇总人教/统编版 K12 九科与大陆成人考证/职业资格全考纲题库，支持按需增量合并）
window.MEMORY_PRACTICE_DATA = window.MEMORY_PRACTICE_DATA || [];

window.MemoryPracticeMerge = (function () {
  const SOURCE_KEYS = [
    'MEMORY_PRACTICE_CN_P46',
    'MEMORY_PRACTICE_CN_JH',
    'MEMORY_PRACTICE_EN_P46',
    'MEMORY_PRACTICE_EN_JH',
    'MEMORY_PRACTICE_EN_SYLLABUS',
    'MEMORY_PRACTICE_MATH_K12',
    'MEMORY_PRACTICE_DAOFA_P46',
    'MEMORY_PRACTICE_POL_JH',
    'MEMORY_PRACTICE_HIS_JH',
    'MEMORY_PRACTICE_HISTORY_DATES',
    'MEMORY_PRACTICE_GEOBIO_JH',
    'MEMORY_PRACTICE_PC_JH',
    'MEMORY_PRACTICE_K12_EXT1',
    'MEMORY_PRACTICE_K12_EXT2',
    'MEMORY_PRACTICE_GONGKAO',
    'MEMORY_PRACTICE_GONGKAO_EXT',
    'MEMORY_PRACTICE_GONGKAO_IDIOMS',
    'MEMORY_PRACTICE_GONGKAO_DETAIL1',
    'MEMORY_PRACTICE_GONGKAO_DETAIL2',
    'MEMORY_PRACTICE_KY_EN',
    'MEMORY_PRACTICE_KY_POL1',
    'MEMORY_PRACTICE_KY_POL2',
    'MEMORY_PRACTICE_KY_POL_EXT',
    'MEMORY_PRACTICE_CET46',
    'MEMORY_PRACTICE_IELTS_TOEFL',
    'MEMORY_PRACTICE_FAKAO1',
    'MEMORY_PRACTICE_FAKAO2',
    'MEMORY_PRACTICE_FAKAO3',
    'MEMORY_PRACTICE_FAKAO4',
    'MEMORY_PRACTICE_FAKAO5',
    'MEMORY_PRACTICE_JIAOZI1',
    'MEMORY_PRACTICE_JIAOZI2',
    'MEMORY_PRACTICE_JIAOZI3',
    'MEMORY_PRACTICE_MED1',
    'MEMORY_PRACTICE_MED2',
    'MEMORY_PRACTICE_MED3',
    'MEMORY_PRACTICE_MED4',
    'MEMORY_PRACTICE_JIANGONG',
    'MEMORY_PRACTICE_CAIKUAI',
    'MEMORY_PRACTICE_YAOHU'
  ];

  // 移除非考纲应试套话/答题模板/忘词急救/穿搭技巧类条目，保持纯考纲知识点
  const DROP_IDS = new Set([
    'ext_geo_12_08',
    'gk_sk_11', 'gk_sk_17', 'gk_sk_20', 'gk_dp_40',
    'jz_nl_11', 'jz_nl_12', 'jz_nl_13', 'jz_nl_15',
    'jz_yj_09',
    'jz_ms_02', 'jz_ms_03', 'jz_ms_04', 'jz_ms_05', 'jz_ms_06', 'jz_ms_07',
    'jz_ms_08', 'jz_ms_09', 'jz_ms_10', 'jz_ms_11', 'jz_ms_12', 'jz_ms_13', 'jz_ms_15'
  ]);

  // 规整过碎或带硬编码条数的专题分组名（消灭 1–2 条孤儿分组）
  function normalizeTerm(c) {
    let t = String(c.term || c.stage || '').replace(/[(\uff08]\d+\s*[条词题][)\uff09]/g, '').trim();
    if (c.subject === '考公') {
      if (t.startsWith('公基法律·') && !t.includes('刑法分则')) return '公基法律·核心法条';
      if (t.startsWith('公文常识·') || t.startsWith('党政管理·')) return '公文写作与党政管理';
      if (t.startsWith('经济金融·')) return '经济与金融常识';
      if (t.startsWith('文史常识·')) return '文史艺术常识';
      if (t.startsWith('地理国情·')) return '地理与国情常识';
      if (t.startsWith('科技生活·')) return '科技与生活常识';
      if (t.startsWith('判断推理·') || t.startsWith('言语理解·') || t.startsWith('数量关系·') || t.startsWith('申论必背·')) {
        return '行测核心公式与申论规范';
      }
    }
    if (c.subject === '教师资格证' && (t.startsWith('小幼·') || t.startsWith('面试·'))) {
      return '小幼·保教与面试考纲';
    }
    if (c.track === 'k12') {
      if (c.subject === '语文' && c.grade === '高一') return '高一·必修上下册';
      if (c.subject === '化学' && c.grade === '高一') return '高一·必修第一、二册';
      if (c.subject === '道德与法治' && c.grade === '九年级') return '九年级全册';
      if (c.subject === '道德与法治' && c.grade === '高二') return '高二·必修政治与哲学文化';
      if (c.subject === '道德与法治' && c.grade === '高三') return '高三·选必国际、法律与逻辑';
      if (c.subject === '地理' && c.grade === '高二') return '高二·选必自然与区域地理';
      if (c.subject === '化学' && c.grade === '高三') return '高三·有机化学与实验综合';
      if (c.subject === '化学' && c.grade === '高二') return '高二·反应原理与物质结构';
      if (c.subject === '物理' && c.grade === '高三') return '高三·热光波与原子物理';
      if (c.subject === '生物' && c.grade === '高二') return '高二·稳态调节与遗传生态';
      if (c.subject === '生物' && c.grade === '高三') return '高三·生态与生物技术工程';
    }
    return t;
  }

  // 消除选择题“唯独正确选项带长括号补充说明”的长度泄题隐患，将括号说明移入解析
  const VOCAB_SUBJECTS = new Set(['英语', '考研英语', '四六级', '雅思托福']);
  function sanitizeCardQuiz(c) {
    if (!c.quiz || c.quiz.type !== 'choice' || !Array.isArray(c.quiz.options) || VOCAB_SUBJECTS.has(c.subject)) return;
    const ans = String(c.quiz.answer || '');
    const others = c.quiz.options.filter((o) => o !== ans).map(String);
    if (others.length !== 3) return;
    const maxOther = Math.max(...others.map((o) => o.length));
    const m = ans.match(/^(.+?)（([^（）]{4,})）$/);
    if (!m) return;
    const core = m[1].trim();
    const note = m[2].trim();
    const othersHaveParen = others.some((o) => /（.+）/.test(o));
    if (
      !core.includes('（') &&
      !othersHaveParen &&
      ans.length >= maxOther + 6 &&
      ans.length >= maxOther * 1.5 &&
      core.length >= 2 &&
      !others.includes(core) &&
      !/分别|依次|哪两/.test(String(c.quiz.prompt || ''))
    ) {
      c.quiz.options = c.quiz.options.map((o) => (o === ans ? core : o));
      c.quiz.answer = core;
      const exp = String(c.quiz.explanation || '');
      if (note && !exp.includes(note)) {
        c.quiz.explanation = exp ? `${exp.replace(/[。.]$/, '')}（${note}）。` : `${core}（${note}）。`;
      }
    }
  }

  const mergedSources = new Set();
  const seenKey = new Set();

  function mergeAll() {
    const target = window.MEMORY_PRACTICE_DATA;
    let added = 0;
    SOURCE_KEYS.forEach((k) => {
      if (mergedSources.has(k)) return;
      const list = window[k];
      if (!Array.isArray(list)) return;
      // 其他学科也可能触发合并：英语数据必须等场景字典一起到齐，
      // 避免先被标为已合并、后到的新助记永远无法回填。
      if (['MEMORY_PRACTICE_EN_P46', 'MEMORY_PRACTICE_EN_JH', 'MEMORY_PRACTICE_EN_SYLLABUS'].includes(k)
          && !window.MEMORY_EN_SCENE_MNEMONICS) return;
      mergedSources.add(k);
      list.forEach((c) => {
        if (!c || DROP_IDS.has(c.id)) return;
        if (!c.phase) {
          if (['四年级', '五年级', '六年级'].includes(c.grade)) c.phase = '小学';
          else if (['七年级', '八年级', '九年级', '初中'].includes(c.grade)) c.phase = '初中';
          else if (['高一', '高二', '高三', '高中'].includes(c.grade)) c.phase = '高中';
          else c.phase = '小学';
        }
        c.term = normalizeTerm(c);
        sanitizeCardQuiz(c);
        // 仅接入按词义审核的新情景助记、历史年代编码联想与小学古诗词教材配图图像记忆法。
        if (c.subject !== '历史年代' && !c.poemImg) {
          c.methodType = '';
          c.mnemonic = '';
          if (c.track === 'k12' && c.subject === '英语') {
            const word = String(c.front || '').trim().toLowerCase();
            const scene = (window.MEMORY_EN_SCENE_MNEMONICS || {})[word];
            if (scene) {
              c.sceneMnemonic = scene;
              // 审核后的近音、真实构词和情境用词均进入学习卡。
              if (scene.ready === true) {
                c.methodType = {'phonics':'自然拼读','word-parts':'构词拆解','word-family':'词族串记','letter-shape':'字母象形','causal-sound':'因果谐音'}[scene.kind] || '分龄助记';
                c.mnemonic = scene.scene;
              }
            }
            // 旧助记仍曾藏在检测解析中，避免新旧内容相互冲突。
            if (c.quiz && c.quiz.explanation) {
              c.quiz.explanation = c.quiz.explanation.replace(/。?\s*记忆法[：:][\s\S]*$/, '。');
            }
          }
        }
        // 同赛道同学科同标题去重（保留首次出现的完整版本）
        const dedupeKey = `${c.track}|${c.subject}|${String(c.front || '').trim().toLowerCase()}`;
        if (seenKey.has(dedupeKey)) return;
        seenKey.add(dedupeKey);
        target.push(c);
        added += 1;
      });
    });
    return added;
  }

  mergeAll();
  return mergeAll;
})();
