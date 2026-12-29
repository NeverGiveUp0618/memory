const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');

function loadInSandbox(relPath, sandbox) {
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInContext(code, sandbox, { filename: relPath });
}

const memStorage = {};
const sandbox = vm.createContext({
  window: {},
  localStorage: {
    getItem: (k) => (k in memStorage ? memStorage[k] : null),
    setItem: (k, v) => { memStorage[k] = String(v); }
  },
  Date,
  Math,
  JSON,
  Set,
  Array,
  Object,
  String,
  Number
});
sandbox.window = sandbox;

loadInSandbox('data/codes.js', sandbox);
loadInSandbox('data/arena_data.js', sandbox);
loadInSandbox('data/palace_all.js', sandbox);
loadInSandbox('data/courses_subject_method.js', sandbox);
loadInSandbox('data/courses.js', sandbox);
loadInSandbox('data/practice_cn_p46.js', sandbox);
loadInSandbox('data/practice_cn_jh.js', sandbox);
loadInSandbox('data/practice_en_p46.js', sandbox);
loadInSandbox('data/practice_en_jh.js', sandbox);
loadInSandbox('data/practice_en_syllabus.js', sandbox);
loadInSandbox('data/practice_en_scenes.js', sandbox);
loadInSandbox('data/practice_math_k12.js', sandbox);
loadInSandbox('data/practice_daofa_p46.js', sandbox);
loadInSandbox('data/practice_pol_jh.js', sandbox);
loadInSandbox('data/practice_his_jh.js', sandbox);
loadInSandbox('data/practice_history_dates.js', sandbox);
loadInSandbox('data/practice_geo_bio_jh.js', sandbox);
loadInSandbox('data/practice_pc_jh.js', sandbox);
loadInSandbox('data/practice_k12_ext1.js', sandbox);
loadInSandbox('data/practice_k12_ext2.js', sandbox);
loadInSandbox('data/practice_gongkao.js', sandbox);
loadInSandbox('data/practice_gongkao_ext.js', sandbox);
loadInSandbox('data/practice_gongkao_idioms.js', sandbox);
loadInSandbox('data/practice_gongkao_detail1.js', sandbox);
loadInSandbox('data/practice_gongkao_detail2.js', sandbox);
loadInSandbox('data/practice_ky_en.js', sandbox);
loadInSandbox('data/practice_ky_pol1.js', sandbox);
loadInSandbox('data/practice_ky_pol2.js', sandbox);
loadInSandbox('data/practice_ky_pol_ext.js', sandbox);
loadInSandbox('data/practice_cet46.js', sandbox);
loadInSandbox('data/practice_ielts_toefl.js', sandbox);
loadInSandbox('data/practice_fakao1.js', sandbox);
loadInSandbox('data/practice_fakao2.js', sandbox);
loadInSandbox('data/practice_fakao3.js', sandbox);
loadInSandbox('data/practice_fakao4.js', sandbox);
loadInSandbox('data/practice_fakao5.js', sandbox);
loadInSandbox('data/practice_jiaozi1.js', sandbox);
loadInSandbox('data/practice_jiaozi2.js', sandbox);
loadInSandbox('data/practice_jiaozi3.js', sandbox);
loadInSandbox('data/practice_med1.js', sandbox);
loadInSandbox('data/practice_med2.js', sandbox);
loadInSandbox('data/practice_med3.js', sandbox);
loadInSandbox('data/practice_med4.js', sandbox);
loadInSandbox('data/practice_jiangong.js', sandbox);
loadInSandbox('data/practice_caikuai.js', sandbox);
loadInSandbox('data/practice_yaohu.js', sandbox);
loadInSandbox('data/practice_manifest.js', sandbox);
loadInSandbox('data/practice.js', sandbox);
loadInSandbox('js/guard.js', sandbox);
loadInSandbox('js/srs.js', sandbox);
loadInSandbox('js/store.js', sandbox);
loadInSandbox('js/arena.js', sandbox);

// 1. 校验 00-99、52 扑克与 WMC 10 项完整性
const codes = sandbox.MEMORY_CODES_DATA;
assert.strictEqual(Object.keys(codes.DEFAULT_NUMBER_CODES).length, 100, '数字编码必须满 100 条');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['01'].word, '衣服');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['05'].word, '老虎');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['23'].word, '乔丹');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['50'].word, '武林高手');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['70'].word, '冰激凌');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['97'].word, '香港脚');
assert.strictEqual(codes.DEFAULT_NUMBER_CODES['99'].word, '舅舅');
for (let i = 0; i < 100; i++) {
  const k = String(i).padStart(2, '0');
  assert.ok(fs.existsSync(path.join(ROOT, `img/num/${k}.webp`)), `缺少数字编码图片: img/num/${k}.webp`);
}
assert.strictEqual(codes.DEFAULT_CARD_CODES['S-A'].numCode, '11');
assert.strictEqual(codes.DEFAULT_CARD_CODES['S-A'].word, '筷子');
assert.strictEqual(codes.DEFAULT_CARD_CODES['H-A'].numCode, '21');
assert.strictEqual(codes.DEFAULT_CARD_CODES['H-A'].word, '鳄鱼');
assert.strictEqual(codes.DEFAULT_CARD_CODES['S-10'].numCode, '51');
assert.strictEqual(codes.DEFAULT_CARD_CODES['S-Q'].numCode, '71');
assert.strictEqual(codes.DEFAULT_CARD_CODES['S-Q'].word, '奇异果');
assert.strictEqual(codes.DEFAULT_CARD_CODES['D-K'].numCode, '84');
codes.POKER_DECK.forEach((c) => {
  const item = codes.DEFAULT_CARD_CODES[c.key];
  assert.ok(item && item.img && item.faceImg, `缺少扑克编码配图配置: ${c.key}`);
  const relBack = item.img.replace(/^\.\//, '');
  const relFace = item.faceImg.replace(/^\.\//, '');
  assert.ok(fs.existsSync(path.join(ROOT, relBack)), `缺少扑克背面编码图片: ${relBack}`);
  assert.ok(fs.existsSync(path.join(ROOT, relFace)), `缺少扑克正面牌面图片: ${relFace}`);
});
const palaceFloors = sandbox.MEMORY_PALACE_FLOORS;
assert.ok(Array.isArray(palaceFloors) && palaceFloors.length === 10, 'AI 互动记忆宫殿必须满 10 层');
let totalPalaceLoci = 0;
palaceFloors.forEach((fl) => {
  assert.strictEqual(fl.rooms.length, 10, `第 ${fl.floor} 层必须满 10 间房`);
  fl.rooms.forEach((r) => {
    assert.strictEqual(r.loci.length, 10, `房间 ${r.id} 必须满 10 桩`);
    const spots = r.loci.map((l) => l.spot);
    assert.strictEqual(new Set(spots).size, 10, `房间 ${r.id} 存在重复或空桩名: ${spots}`);
    totalPalaceLoci += r.loci.length;
    assert.ok(r.img && fs.existsSync(path.join(ROOT, r.img.replace(/^\.\//, ''))), `缺少宫殿场景图: ${r.img}`);
  });
});
assert.strictEqual(totalPalaceLoci, 1000, '千桩记忆大楼总桩数必须满 1000 桩');
assert.strictEqual(codes.POKER_DECK.length, 52, '扑克牌必须满 52 张');
assert.strictEqual(Object.keys(codes.DEFAULT_CARD_CODES).length, 52, '扑克编码必须满 52 条');
assert.strictEqual(codes.WMC_EVENTS.length, 10, 'WMC 竞技项目必须满 10 项');
assert.strictEqual(codes.WMC_EVENTS.filter((e) => e.enabled).length, 10, 'WMC 全部 10 项应已开放');
const arenaData = sandbox.MEMORY_ARENA_DATA;
assert.ok(arenaData.RANDOM_WORDS_300.length >= 300, '随机词库应满 300 词');
assert.ok(arenaData.HISTORIC_DATES_120.length >= 120, '虚拟历史事件应满 120 条');
assert.ok(arenaData.NAMES_100.length >= 100, '人名库应满 100 组');
assert.ok(arenaData.generateAbstractSvg(42).includes('<svg'), '抽象图形 SVG 生成应正常');
assert.ok(arenaData.generateFaceSvg(42).includes('<svg'), '人物头像 SVG 生成应正常');

// 2. 校验人生轨迹课程结构与随堂测验
const cData = sandbox.MEMORY_COURSES_DATA;
assert.ok(Array.isArray(cData.stages) && cData.stages.length === 9, '人生轨迹阶段应有 9 块（含心法与助记定制）');
assert.ok(cData.courses.length >= 4, '至少应有 4 个专栏（含学科记忆法全套实战课）');
assert.ok(cData.lessons.filter((l) => l.courseId === 'course_subject_memory_full').length === 11, '学科记忆法全套实战课应满 11 大模块');
assert.ok(cData.lessons.length >= 6, '至少应有 6 节课时');
cData.lessons.forEach((l) => {
  assert.ok(l.id && l.courseId && l.title, `课时字段缺失: ${l.id}`);
  assert.ok(Array.isArray(l.blocks) && l.blocks.length > 0, `课时正文为空: ${l.id}`);
});

// 3. 校验实战卡片客观题（含人教版小初高全 8 科全量校验）与 SRS 调度
const pData = sandbox.MEMORY_PRACTICE_DATA;
assert.ok(pData.length >= 680, `实战卡总数应 >= 680，当前 ${pData.length}`);
const pIdSet = new Set();
pData.forEach((card) => {
  assert.ok(card.id && !pIdSet.has(card.id), `实战卡 ID 缺失或重复: ${card.id}`);
  pIdSet.add(card.id);
  assert.ok(card.phase && card.grade && card.term, `实战卡学段/年级/学期缺失: ${card.id}`);
  assert.ok(card.front && card.detail && card.quiz && card.quiz.answer, `实战卡不完整: ${card.id}`);
  if (card.quiz.type === 'choice') {
    assert.ok(Array.isArray(card.quiz.options) && card.quiz.options.includes(card.quiz.answer), `选择题答案不在选项中: ${card.id}`);
  }
});
['语文', '数学', '英语', '道德与法治'].forEach((subj) => {
  ['小学', '初中', '高中'].forEach((ph) => {
    const cnt = pData.filter((c) => c.subject === subj && c.phase === ph).length;
    assert.ok(cnt >= 18, `${subj} ${ph} 题量不足: ${cnt}`);
  });
});
['历史', '地理', '生物', '物理', '化学'].forEach((subj) => {
  ['初中', '高中'].forEach((ph) => {
    const cnt = pData.filter((c) => c.subject === subj && c.phase === ph).length;
    assert.ok(cnt >= 12, `${subj} ${ph} 题量不足: ${cnt}`);
  });
});
assert.ok(pData.filter((c) => c.track === 'adult' && c.subject === '考公').length >= 550, '考公完整题库应 >= 550 条');
assert.ok(pData.filter((c) => c.track === 'adult' && c.subject === '考研英语').length >= 5500, '考研英语应覆盖完整 5500+ 大纲词库');
const kyPolCards = pData.filter((c) => c.track === 'adult' && c.subject === '考研政治');
assert.ok(kyPolCards.length >= 220, `考研政治考点应 >= 220 条，当前 ${kyPolCards.length}`);
['马原', '毛中特', '习思想', '史纲', '思修法基', '当代与时政'].forEach((mod) => {
  assert.ok(kyPolCards.some((c) => c.grade === mod), `考研政治缺少模块: ${mod}`);
});
const fakaoCards = pData.filter((c) => c.track === 'adult' && c.subject === '法考');
assert.strictEqual(fakaoCards.length, 460, `法考八科完整考点应满 460 条，当前 ${fakaoCards.length}`);
['民法', '刑法', '民诉法', '刑诉法', '行政法', '商经知', '理论法', '三国法'].forEach((mod) => {
  assert.ok(fakaoCards.some((c) => c.grade === mod), `法考缺少学科模块: ${mod}`);
});
const jiaoziCards = pData.filter((c) => c.track === 'adult' && c.subject === '教师资格证');
assert.ok(jiaoziCards.length >= 280, `教师资格证完整考点应 >= 280 条，当前 ${jiaoziCards.length}`);
['综合素质', '教育学与教学', '教育心理学', '保教与面试'].forEach((mod) => {
  assert.ok(jiaoziCards.some((c) => c.grade === mod), `教师资格证缺少模块: ${mod}`);
});
const medCards = pData.filter((c) => c.track === 'adult' && c.subject === '中西医');
assert.strictEqual(medCards.length, 460, `中西医执业医师全考纲应满 460 条，当前 ${medCards.length}`);
['中基中诊', '中药学', '方剂学', '针灸与中医内科', '中医外妇儿', '生理与生化', '病理与药理', '西医内科', '外科妇儿与诊断', '医学人文与法规', '解剖微免'].forEach((mod) => {
  assert.ok(medCards.some((c) => c.grade === mod), `中西医缺少模块: ${mod}`);
});
assert.ok(pData.filter((c) => c.track === 'adult' && c.subject === '四六级').length >= 3800, '四六级词库应 >= 3800 词');
assert.ok(pData.filter((c) => c.track === 'adult' && c.subject === '雅思托福').length >= 5500, '雅思托福词库应 >= 5500 词');
const jgCards = pData.filter((c) => c.track === 'adult' && c.subject === '建工消防');
assert.ok(jgCards.length >= 175, `建工消防考点应 >= 175 条，当前 ${jgCards.length}`);
['工程法规', '项目管理', '建筑实务', '消防技术'].forEach((mod) => {
  assert.ok(jgCards.some((c) => c.grade === mod), `建工消防缺少模块: ${mod}`);
});
const ckCards = pData.filter((c) => c.track === 'adult' && c.subject === '财会会计');
assert.ok(ckCards.length >= 155, `财会会计考点应 >= 155 条，当前 ${ckCards.length}`);
['初级会计实务', '经济法基础', '税法与税率', '财管与审计'].forEach((mod) => {
  assert.ok(ckCards.some((c) => c.grade === mod), `财会会计缺少模块: ${mod}`);
});
const yhCards = pData.filter((c) => c.track === 'adult' && c.subject === '药师护理');
assert.ok(yhCards.length >= 145, `药师护理考点应 >= 145 条，当前 ${yhCards.length}`);
['药事管理法规', '临床药物核心', '基础护理核心', '临床专科护理'].forEach((mod) => {
  assert.ok(yhCards.some((c) => c.grade === mod), `药师护理缺少模块: ${mod}`);
});

// 核心词情景覆盖、去重与范围：不能误给中高考大纲扩展词加助记。
const sceneMap = sandbox.MEMORY_EN_SCENE_MNEMONICS;
const coreWords = new Set([
  ...sandbox.MEMORY_PRACTICE_EN_P46, ...sandbox.MEMORY_PRACTICE_EN_JH
].map(c => c.front.toLowerCase()));
assert.strictEqual(coreWords.size, 291, '按年级核心词去重后应为291个');
assert.strictEqual(Object.keys(sceneMap).length, coreWords.size, '每个核心词必须有独立情景');
const primaryWords = new Set(sandbox.MEMORY_PRACTICE_EN_P46.map(c => c.front.toLowerCase()));
Object.entries(sceneMap).forEach(([word, m]) => {
  assert.ok(coreWords.has(word), `助记超出核心词范围: ${word}`);
  assert.ok(['word-parts','word-family','letter-shape','causal-sound'].includes(m.kind), `助记类型不合法（已淘汰自然拼读与普通例句）: ${word} (${m.kind})`);
  assert.ok(m.scene.length >= 12 && m.cue && m.recall, `助记缺少记忆钩子、画面或回想题: ${word}`);
  assert.strictEqual(m.ready, true, `核心词不能遗留未审核草稿: ${word}`);
  assert.ok(!m.recall.toLowerCase().includes(word), `回想题不能泄露目标英文: ${word}`);
  assert.notStrictEqual(m.recall, '盖住上方英文，回想这幅情景，试着说出要记的英文单词。', `回想题应针对本词场景: ${word}`);
});
const coreSceneCards = pData.filter(c => c.track === 'k12' && c.subject === '英语' && coreWords.has(c.front.toLowerCase()));
assert.strictEqual(coreSceneCards.length, coreWords.size, '合并后的核心词必须全部保留');
assert.ok(coreSceneCards.every(c => c.sceneMnemonic && c.sceneMnemonic.ready && c.mnemonic === c.sceneMnemonic.scene), '291词的已完成助记必须全部进入学习卡');
assert.ok(coreSceneCards.filter(c => c.sceneMnemonic.kind === 'causal-sound').every(c => c.mnemonic === c.sceneMnemonic.scene), '全学段因果谐音必须保留在学习卡');
assert.ok(coreSceneCards.some(c => c.phase === '小学' && c.sceneMnemonic.kind === 'causal-sound'), '小学核心词应已启用好记优先的因果谐音');

assert.ok(pData.filter(c => c.subject === '英语' && !coreWords.has(c.front.toLowerCase())).every(c => !c.sceneMnemonic && !c.mnemonic), '本次不能扩展到中高考大纲词');
assert.ok(pData.filter(c => c.track === 'adult').every(c => !c.sceneMnemonic), '不能扩展到成人词库');
assert.ok(pData.filter(c => c.subject === '英语').every(c => !/记忆法[：:]/.test(c.quiz.explanation)), '检测解析不能残留旧助记');

// 交错加载：另一个学科不能把先到的英语source提前合并，导致场景字典漏挂。
const delayedSceneSandbox = vm.createContext({window:{}, Set, Array, Object, String, Number});
delayedSceneSandbox.window = delayedSceneSandbox;
loadInSandbox('data/practice.js', delayedSceneSandbox);
loadInSandbox('data/practice_en_p46.js', delayedSceneSandbox);
loadInSandbox('data/practice_history_dates.js', delayedSceneSandbox);
delayedSceneSandbox.MemoryPracticeMerge();
assert.ok(delayedSceneSandbox.MEMORY_PRACTICE_DATA.some(c => c.subject === '历史年代'), '其他学科仍应正常合并');
assert.ok(!delayedSceneSandbox.MEMORY_PRACTICE_DATA.some(c => c.subject === '英语'), '字典到齐前英语source应延后合并');
loadInSandbox('data/practice_en_scenes.js', delayedSceneSandbox);
loadInSandbox('data/practice_en_jh.js', delayedSceneSandbox);
loadInSandbox('data/practice_en_syllabus.js', delayedSceneSandbox);
delayedSceneSandbox.MemoryPracticeMerge();
const delayedEnglish = delayedSceneSandbox.MEMORY_PRACTICE_DATA.filter(c => c.subject === '英语');
assert.strictEqual(delayedEnglish.length, 3956, '交错加载后词库条数不变');
assert.strictEqual(delayedEnglish.filter(c => c.sceneMnemonic).length, 291, '字典后到时仍须完整接入核心情景');
assert.strictEqual(delayedSceneSandbox.MemoryPracticeMerge(), 0, '重复合并不能重复加卡');

// 校验按需懒加载目录索引完整性
const manifest = sandbox.MEMORY_PRACTICE_MANIFEST;
assert.strictEqual(manifest.length, 21, `懒加载目录应有 21 个学科，当前 ${manifest.length}`);
const hdateCards = pData.filter((c) => c.subject === '历史年代');
assert.strictEqual(hdateCards.length, 116, `历史年代专题应满 116 条，当前 ${hdateCards.length}`);
assert.ok(hdateCards.every((c) => c.mnemonic && c.mnemonic.length >= 6), '历史年代专题每条均应含编码联想助记');
manifest.forEach((m) => {
  assert.ok(Array.isArray(m.files) && m.files.length > 0, `学科缺少文件列表: ${m.subject}`);
  m.files.forEach((f) => {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `懒加载文件不存在: ${f}`);
  });
});
assert.strictEqual(sandbox.MemoryPracticeLoader.getTotalCount(), pData.length, '懒加载目录总数应与全库净条数完全一致');
manifest.forEach((m) => {
  const actualCnt = pData.filter((c) => c.track === m.track && c.subject === m.subject).length;
  assert.strictEqual(actualCnt, m.count, `目录计数不匹配 ${m.subject}: manifest=${m.count} vs actual=${actualCnt}`);
});
pData.forEach((c) => {
  const txt = `${c.front} ${c.detail} ${c.quiz.prompt} ${c.quiz.explanation} ${(c.quiz.options || []).join(' ')}`;
  assert.ok(!txt.includes('**') && !txt.includes('`'), `卡片残留裸 Markdown: ${c.id}`);
  if (!/^(null|undefined)\b/i.test(c.front)) {
    assert.ok(!/\bundefined\b/i.test(txt), `卡片含 undefined 脏数据: ${c.id}`);
  }
});

const s1 = sandbox.MemorySRS.evaluate(null, true, 1000);
assert.strictEqual(s1.level, 1, '首次答对升级为 Lv.1');
const s2 = sandbox.MemorySRS.evaluate(s1, false, 2000);
assert.strictEqual(s2.level, 0, '答错应重置回炉');
assert.strictEqual(sandbox.MemorySRS.WEEKLY_PLAN.length, 7, '长期周规划应覆盖周一至周日');
assert.strictEqual(sandbox.MemorySRS.SHORT_ROLLING_PLAN.length, 10, '短期滚动复习表应满 10 天');
assert.strictEqual(sandbox.MemorySRS.getStrengthTier(s2), 'weak', 'Lv.0 应归入弱强度');

// 4. 校验学习计划、活跃统计、兑换码与备份往返
const store = sandbox.MemoryStore;
const sp = store.getStudyPlan();
assert.ok(sp && sp.dailyCards > 0, '默认学习计划应有效');
store.logActivity('cards', 2);
assert.strictEqual(store.getLast7Days().length, 7, '近7天活跃数组必须为7天');
assert.ok(store.getStreakDays() >= 1, '记录活动后连续天数应 >= 1');
const redeemRes = store.redeemCode('VIP2026');
assert.strictEqual(redeemRes.ok, true, '测试兑换码 VIP2026 应核销成功');
store.toggleFocusSubject('adult|法考');
assert.ok(store.getFocusSubjects().includes('adult|法考'), '主攻学科勾选应持久化');
const backupJson = store.exportBackup();
const restoreRes = store.importBackup(backupJson);
assert.strictEqual(restoreRes.ok, true, '备份往返恢复应成功');
store.saveFocusSubjects([]);

// 5. 校验 SW 为网络优先且含 ignoreSearch 兜底
const swText = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
assert.ok(swText.includes('fetch(event.request)'), 'SW 必须走网络优先');
assert.ok(swText.includes('ignoreSearch: true'), 'SW 缓存回退必须 ignoreSearch');

// 6. 全站菜单点击与逐级返回（含浏览器 history.back + 页内 goBack）回归测试
(async function testNavigationAndBack() {
  const domNodes = {
    'topbar-title': { textContent: '' },
    'back-btn': { style: { display: 'none' } },
    'main-view': { innerHTML: '' },
    'theme-pill-label': { textContent: '' },
    'theme-grid': { innerHTML: '' },
    'theme-mask': { classList: { add() {}, remove() {} } },
    'toast': { textContent: '', classList: { add() {}, remove() {} } }
  };
  const listeners = {};
  const histStack = [];
  let histIdx = -1;

  const mockHistory = {
    get state() {
      return histIdx >= 0 ? histStack[histIdx].state : null;
    },
    replaceState(state, _, url) {
      if (histIdx < 0) {
        histStack.push({ state, url });
        histIdx = 0;
      } else {
        histStack[histIdx] = { state, url };
      }
    },
    pushState(state, _, url) {
      histStack.splice(histIdx + 1);
      histStack.push({ state, url });
      histIdx = histStack.length - 1;
    },
    back() {
      assert.ok(histIdx > 0, '不应在站内返回时退到历史栈之外');
      histIdx -= 1;
      const fn = listeners.popstate;
      if (fn) fn({ state: histStack[histIdx].state });
    },
    go(delta) {
      const next = histIdx + delta;
      assert.ok(next >= 0 && next < histStack.length, `history.go(${delta}) 越界`);
      histIdx = next;
      const fn = listeners.popstate;
      if (fn) fn({ state: histStack[histIdx].state });
    }
  };

  const navBox = vm.createContext({
    window: null,
    history: mockHistory,
    location: { hash: '' },
    scrollTo() {},
    setTimeout() {},
    setInterval() { return 1; },
    clearInterval() {},
    addEventListener(ev, fn) { listeners[ev] = fn; },
    localStorage: {
      getItem: (k) => (k in memStorage ? memStorage[k] : null),
      setItem: (k, v) => { memStorage[k] = String(v); }
    },
    document: {
      documentElement: { setAttribute() {}, removeAttribute() {} },
      getElementById: (id) => domNodes[id] || null,
      querySelectorAll: () => [],
      addEventListener(ev, fn) { listeners[ev] = fn; }
    },
    Date, Math, JSON, Set, Array, Object, String, Number
  });
  navBox.window = navBox;

  loadInSandbox('data/codes.js', navBox);
  loadInSandbox('data/arena_data.js', navBox);
  loadInSandbox('data/palace_all.js', navBox);
  loadInSandbox('data/courses_subject_method.js', navBox);
  loadInSandbox('data/courses.js', navBox);
  loadInSandbox('data/practice_cn_p46.js', navBox);
  loadInSandbox('data/practice_cn_jh.js', navBox);
  loadInSandbox('data/practice_en_p46.js', navBox);
  loadInSandbox('data/practice_en_jh.js', navBox);
  loadInSandbox('data/practice_en_syllabus.js', navBox);
  loadInSandbox('data/practice_en_scenes.js', navBox);
  loadInSandbox('data/practice_math_k12.js', navBox);
  loadInSandbox('data/practice_daofa_p46.js', navBox);
  loadInSandbox('data/practice_pol_jh.js', navBox);
  loadInSandbox('data/practice_his_jh.js', navBox);
  loadInSandbox('data/practice_history_dates.js', navBox);
  loadInSandbox('data/practice_geo_bio_jh.js', navBox);
  loadInSandbox('data/practice_pc_jh.js', navBox);
  loadInSandbox('data/practice_k12_ext1.js', navBox);
  loadInSandbox('data/practice_k12_ext2.js', navBox);
  loadInSandbox('data/practice_gongkao.js', navBox);
  loadInSandbox('data/practice_gongkao_ext.js', navBox);
  loadInSandbox('data/practice_gongkao_idioms.js', navBox);
  loadInSandbox('data/practice_gongkao_detail1.js', navBox);
  loadInSandbox('data/practice_gongkao_detail2.js', navBox);
  loadInSandbox('data/practice_ky_en.js', navBox);
  loadInSandbox('data/practice_ky_pol1.js', navBox);
  loadInSandbox('data/practice_ky_pol2.js', navBox);
  loadInSandbox('data/practice_ky_pol_ext.js', navBox);
  loadInSandbox('data/practice_cet46.js', navBox);
  loadInSandbox('data/practice_ielts_toefl.js', navBox);
  loadInSandbox('data/practice_fakao1.js', navBox);
  loadInSandbox('data/practice_fakao2.js', navBox);
  loadInSandbox('data/practice_fakao3.js', navBox);
  loadInSandbox('data/practice_fakao4.js', navBox);
  loadInSandbox('data/practice_fakao5.js', navBox);
  loadInSandbox('data/practice_jiaozi1.js', navBox);
  loadInSandbox('data/practice_jiaozi2.js', navBox);
  loadInSandbox('data/practice_jiaozi3.js', navBox);
  loadInSandbox('data/practice_med1.js', navBox);
  loadInSandbox('data/practice_med2.js', navBox);
  loadInSandbox('data/practice_med3.js', navBox);
  loadInSandbox('data/practice_med4.js', navBox);
  loadInSandbox('data/practice_jiangong.js', navBox);
  loadInSandbox('data/practice_caikuai.js', navBox);
  loadInSandbox('data/practice_yaohu.js', navBox);
  loadInSandbox('data/practice_manifest.js', navBox);
  loadInSandbox('data/practice.js', navBox);
  loadInSandbox('js/guard.js', navBox);
  loadInSandbox('js/srs.js', navBox);
  loadInSandbox('js/store.js', navBox);
  loadInSandbox('js/arena.js', navBox);
  loadInSandbox('js/app.js', navBox);

  // 触发初始 DOMContentLoaded
  listeners.DOMContentLoaded();
  const App = navBox.MemoryApp;
  const title = () => domNodes['topbar-title'].textContent;
  const hasBack = () => domNodes['back-btn'].style.display !== 'none';

  assert.strictEqual(title(), '学习首页');
  assert.strictEqual(hasBack(), false);

  // 路径 1: 顶层 Tab 切换不堆叠历史栈（在首页按系统返回直接退出网站），二级页返回正常回上一级
  App.openHomeSub('homePlan');
  assert.strictEqual(title(), '每日计划与看板');
  assert.strictEqual(hasBack(), true);
  assert.strictEqual(histIdx, 1);
  App.switchTab('practice');
  assert.strictEqual(title(), '实战背诵');
  assert.strictEqual(hasBack(), false);
  assert.strictEqual(histIdx, 0, '从二级页切到底栏 Tab 必须回退到根历史位，避免返回乱跳');
  App.switchTab('home');
  assert.strictEqual(title(), '学习首页');
  assert.strictEqual(histIdx, 0, '在首页时历史栈位必须为 0，按系统返回直接退出网站');
  App.openHomeSub('homePlan');
  assert.strictEqual(title(), '每日计划与看板');
  mockHistory.back();
  assert.strictEqual(title(), '学习首页');
  assert.strictEqual(histIdx, 0);

  // 路径 2: 首页 -> 复习提醒 -> 立刻复习到期 -> 逐级返回
  App.openHomeSub('homeReview');
  assert.strictEqual(title(), '艾宾浩斯复习提醒');
  App.startAllDuePractice();
  assert.strictEqual(title(), '拆解记忆与检测');
  App.goBack();
  assert.strictEqual(title(), '艾宾浩斯复习提醒');
  App.goBack();
  assert.strictEqual(title(), '学习首页');

  // 路径 3: 首页 -> 编码与宫殿 / 助记定制 -> 返回首页
  App.openCodes();
  assert.strictEqual(title(), '我的编码库');
  App.goBack();
  assert.strictEqual(title(), '学习首页');
  App.openCourseCustom();
  assert.strictEqual(title(), '课程内容助记定制');
  App.goBack();
  assert.strictEqual(title(), '学习首页');

  // 路径 4: 课程 -> 初中阶段 -> 英语单词 -> 课程详情 -> 逐级返回到课程首页
  App.switchTab('courses');
  assert.strictEqual(title(), '记忆法课程');
  App.openCourseStage('junior');
  assert.strictEqual(title(), '初中阶段');
  App.openCourseSubject('j_english', '初中阶段 · 英语单词');
  assert.strictEqual(title(), '初中阶段 · 英语单词');
  App.openCourse('course_k12_english');
  assert.strictEqual(title(), '课程学习');
  App.goBack();
  assert.strictEqual(title(), '初中阶段 · 英语单词');
  App.goBack();
  assert.strictEqual(title(), '初中阶段');
  App.goBack();
  assert.strictEqual(title(), '记忆法课程');

  // 路径 5: 竞技 -> 全 10 项 WMC + 3 项基本功速训端到端跑通 + 记忆宫殿返回
  App.switchTab('arena');
  assert.strictEqual(title(), '竞技记忆');
  const allWmcKeys = codes.WMC_EVENTS.map((e) => e.key);
  allWmcKeys.forEach((k) => {
    App.startArena(k);
    assert.strictEqual(title(), '竞技训练场');
    App.beginMemorize();
    assert.ok(domNodes['main-view'].innerHTML.includes('记忆完成，进入回忆检验'), `${k} 记忆阶段渲染异常`);
    App.enterRecall();
    assert.ok(domNodes['main-view'].innerHTML.includes('提交客观评分'), `${k} 回忆阶段渲染异常`);
    if (k === 'binary_digits') {
      App.arenaBinInput('1');
      App.arenaBinInput('0');
      App.arenaBinBackspace();
    }
    App.submitRecall();
    assert.ok(domNodes['main-view'].innerHTML.includes('再来一轮'), `${k} 客观结算渲染异常`);
    App.goBack();
    assert.strictEqual(title(), '竞技记忆');
  });
  ['drill_num', 'drill_card', 'drill_bin'].forEach((dk) => {
    App.startArena(dk);
    App.setArenaSize(1);
    App.beginMemorize();
    assert.ok(domNodes['main-view'].innerHTML.includes('闪电速训'), `${dk} 速训阶段渲染异常`);
    App.answerArenaDrill('任意选项');
    assert.ok(domNodes['main-view'].innerHTML.includes('平均反应速度'), `${dk} 速训结算渲染异常`);
    App.goBack();
    assert.strictEqual(title(), '竞技记忆');
  });
  App.openPalace();
  assert.strictEqual(title(), '我的记忆宫殿');
  assert.ok(domNodes['main-view'].innerHTML.includes('隐藏序号'), '记忆宫殿默认应显示「隐藏序号」按钮');
  assert.ok(!domNodes['main-view'].innerHTML.includes('pins-hidden'), '记忆宫殿默认应显示序号桩点');
  App.togglePalacePins();
  assert.ok(domNodes['main-view'].innerHTML.includes('pins-hidden'), '点击隐藏序号后应切到纯图隐藏模式');
  assert.ok(domNodes['main-view'].innerHTML.includes('显示序号'), '隐藏序号后按钮文案应切换为「显示序号」');
  App.selectPalaceRoom('f1_r02');
  assert.ok(domNodes['main-view'].innerHTML.includes('pins-hidden'), '切换房间后应保持隐藏序号状态');
  App.togglePalaceAllLabels();
  assert.ok(!domNodes['main-view'].innerHTML.includes('pins-hidden'), '隐藏序号时点「全部名称」应自动恢复序号显示');
  App.togglePalaceAllLabels();
  App.togglePalacePins();
  assert.ok(domNodes['main-view'].innerHTML.includes('pins-hidden'), '再次点击应隐藏序号');
  App.togglePalacePins();
  assert.ok(!domNodes['main-view'].innerHTML.includes('pins-hidden'), '再次点击应恢复显示序号');
  App.goBack();
  assert.strictEqual(title(), '竞技记忆');

  // 好记优先助记必须在真实学习卡呈现，而不是只出现在检查页。
  App.switchTab('practice');
  App.openPracticeSubject('k12','英语');
  App.openPracticeCard('en_4a_01');
  assert.ok(domNodes['main-view'].innerHTML.includes('构词拆解'), 'classroom应呈现构词拆解');
  assert.ok(domNodes['main-view'].innerHTML.includes('情景回想'), '学习卡应可展开回想问题');
  App.goBack();
  const primaryCausalCard = pData.find(c => c.subject === '英语' && c.phase === '小学' && c.sceneMnemonic && c.sceneMnemonic.kind === 'causal-sound');
  assert.ok(primaryCausalCard, '小学应含零负担因果谐音助记');
  App.openPracticeCard(primaryCausalCard.id);
  assert.ok(domNodes['main-view'].innerHTML.includes('因果谐音'), '小学因果谐音应在学习卡实际显示');
  assert.ok(!domNodes['main-view'].innerHTML.includes('待打磨'), '成稿页面不能再显示旧草稿标签');
  App.goBack();
  App.goBack();

  // 路径 6: 实战 -> 语文/道德与法治 -> 年级筛选与学期折叠 -> 拆解检测 -> 逐级返回
  App.switchTab('practice');
  App.openPracticeSubject('k12', '语文');
  assert.strictEqual(title(), '语文');
  assert.ok(domNodes['main-view'].innerHTML.includes('四年级上册'), '语文应显示人教版四年级上册分组');
  App.setPracticePhase('高中');
  assert.ok(domNodes['main-view'].innerHTML.includes('高一·必修上下册'), '语文切高中应显示高一·必修上下册');
  App.setPracticePhase('全部');
  App.setPracticeGrade('五年级');
  assert.ok(domNodes['main-view'].innerHTML.includes('五年级上册'), '语文切五年级应显示五年级上册');
  App.togglePracticeGroup('五年级下册');
  App.setPracticeGrade('全部');
  App.openPracticeCard('cn_4a_01');
  assert.strictEqual(title(), '拆解记忆与检测');
  assert.ok(domNodes['main-view'].innerHTML.includes('study-poem'), '古诗词详情页应使用居中逐联排版');
  assert.ok(domNodes['main-view'].innerHTML.includes('./img/poems/cn_4a_01.webp'), '小学古诗词应加载统编教材原版配图');
  assert.ok(domNodes['main-view'].innerHTML.includes('看图背诗'), '小学古诗词应提供看图背诗按钮');
  assert.strictEqual((domNodes['main-view'].innerHTML.match(/class="poem-line"/g) || []).length, 2, '《鹿柴》应整齐拆成 2 联独立行');
  assert.ok(!domNodes['main-view'].innerHTML.includes('记忆法拆解画面'), '实战学习页应已移除旧助记模块');
  App.toggleStudyHidePoem();
  assert.ok(domNodes['main-view'].innerHTML.includes('看图背诵模式'), '开启看图背诗应遮住诗句保留配图');
  assert.ok(!domNodes['main-view'].innerHTML.includes('空山不见人'), '开启看图背诗时不应泄露诗句原文');
  App.toggleStudyHidePoem();
  assert.ok(domNodes['main-view'].innerHTML.includes('空山不见人'), '关闭看图背诗应恢复诗句原文');
  const p46Poems = pData.filter(c => c.subject === '语文' && c.phase === '小学');
  assert.strictEqual(p46Poems.length, 55, '小学古诗词应为 55 首');
  p46Poems.forEach(c => {
    assert.ok(c.poemImg && fs.existsSync(path.join(ROOT, c.poemImg.replace(/^\.\//, '').replace(/\?.*$/, ''))), `小学古诗词缺少配图文件: ${c.id}`);
    assert.ok(c.mnemonic && c.mnemonic.length >= 12, `小学古诗词缺少图像记忆引导: ${c.id}`);
  });
  App.goBack();
  assert.strictEqual(title(), '语文');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('k12', '道德与法治');
  assert.strictEqual(title(), '道德与法治');
  assert.ok(domNodes['main-view'].innerHTML.includes('四年级上册'), '道法应显示四年级上册');
  App.startPracticeGroup('六年级上册');
  assert.strictEqual(title(), '拆解记忆与检测');
  App.goBack();
  assert.strictEqual(title(), '道德与法治');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('adult', '考公');
  assert.strictEqual(title(), '考公');
  assert.ok(domNodes['main-view'].innerHTML.includes('政治理论'), '考公应显示政治理论模块');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('adult', '考研英语');
  assert.strictEqual(title(), '考研英语');
  assert.ok(domNodes['main-view'].innerHTML.includes('大纲 A–D'), '考研英语应显示大纲 A–D 分组');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('adult', '考研政治');
  assert.strictEqual(title(), '考研政治');
  assert.ok(domNodes['main-view'].innerHTML.includes('马原·导论与唯物论'), '考研政治应显示马原模块分组');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('adult', '法考');
  assert.strictEqual(title(), '法考');
  assert.ok(domNodes['main-view'].innerHTML.includes('民法·总则与民事权利'), '法考应显示民法模块分组');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('adult', '教师资格证');
  assert.strictEqual(title(), '教师资格证');
  assert.ok(domNodes['main-view'].innerHTML.includes('综素·职业理念（三观）'), '教资应显示综合素质职业理念分组');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  App.openPracticeSubject('adult', '中西医');
  assert.strictEqual(title(), '中西医');
  assert.ok(domNodes['main-view'].innerHTML.includes('中基·阴阳五行与藏象经络'), '中西医应显示中基模块分组');
  App.goBack();
  assert.strictEqual(title(), '实战背诵');
  // 主站发音同样要防止切词导致旧Promise降级读出旧词。
  const audioPlayers = [], spokenWords = [];
  navBox.Audio = class {
    constructor() { audioPlayers.push(this); }
    play() { return new Promise((resolve,reject) => { this.reject=reject; }); }
    pause() { if (this.reject) this.reject(Object.assign(new Error('paused'),{name:'AbortError'})); }
  };
  navBox.speechSynthesis = {cancel(){},speak(u){spokenWords.push(u.text);}};
  navBox.SpeechSynthesisUtterance = function(text){this.text=text;};
  App.speakEnglishWord('window');
  App.speakEnglishWord('doctor');
  await Promise.resolve(); await Promise.resolve();
  assert.deepStrictEqual(spokenWords,[], '切词不能降级读出旧词');
  audioPlayers[1].reject(new Error('network failed'));
  await Promise.resolve(); await Promise.resolve();
  assert.deepStrictEqual(spokenWords,['doctor'], '当前词网络失败才降级朗读');
  audioPlayers[1].onerror(new Error('repeat error'));
  assert.deepStrictEqual(spokenWords,['doctor'], '同词不能重复降级朗读');
})().then(() => {
console.log(`ALL SMOKE CHECKS PASSED: codes(100+52), WMC(10/10+3drills), practice(${pData.length}: K12 8-subjects p4-g12), courses, SRS, backup, SW, navBack(6 routes)`);
}).catch(error => { console.error(error); process.exitCode = 1; });
