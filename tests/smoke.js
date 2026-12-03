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

loadInSandbox('data/plan.js', sandbox);
loadInSandbox('data/codes.js', sandbox);
loadInSandbox('data/courses.js', sandbox);
loadInSandbox('data/practice.js', sandbox);
loadInSandbox('js/srs.js', sandbox);
loadInSandbox('js/store.js', sandbox);

// 0. 校验项目方案、前缀优势与 SVG 思维导图
const plan = sandbox.MEMORY_PLAN_DATA;
assert.ok(plan && plan.prefix && plan.prefix.summary, '项目方案必须含前缀说明');
assert.ok(Array.isArray(plan.advantages) && plan.advantages.length === 12, '核心优势应有 12 条');
assert.ok(Array.isArray(plan.monetization) && plan.monetization.length === 4, '变现模型应有 4 层');
assert.ok(plan.mindmapSvg && plan.mindmapSvg.includes('<svg'), '项目方案必须含 SVG 思维导图');
assert.ok(Array.isArray(plan.decisions) && plan.decisions.length >= 3, '待拍板清单至少 3 项');

// 1. 校验 00-99、52 扑克与 WMC 10 项完整性
const codes = sandbox.MEMORY_CODES_DATA;
assert.strictEqual(Object.keys(codes.DEFAULT_NUMBER_CODES).length, 100, '数字编码必须满 100 条');
assert.strictEqual(codes.POKER_DECK.length, 52, '扑克牌必须满 52 张');
assert.strictEqual(Object.keys(codes.DEFAULT_CARD_CODES).length, 52, '扑克编码必须满 52 条');
assert.strictEqual(codes.WMC_EVENTS.length, 10, 'WMC 竞技项目必须满 10 项');
assert.strictEqual(codes.WMC_EVENTS.filter((e) => e.enabled).length, 4, 'V1 应开放 4 项竞技');

// 2. 校验人生轨迹课程结构与随堂测验
const cData = sandbox.MEMORY_COURSES_DATA;
assert.ok(Array.isArray(cData.stages) && cData.stages.length === 9, '人生轨迹阶段应有 9 块（含心法与助记定制）');
assert.ok(cData.courses.length >= 3, '至少应有 3 个样板专栏');
assert.ok(cData.lessons.length >= 6, '至少应有 6 节课时');
cData.lessons.forEach((l) => {
  assert.ok(l.id && l.courseId && l.title, `课时字段缺失: ${l.id}`);
  assert.ok(Array.isArray(l.blocks) && l.blocks.length > 0, `课时正文为空: ${l.id}`);
});

// 3. 校验实战卡片客观题与 SRS 调度
const pData = sandbox.MEMORY_PRACTICE_DATA;
assert.ok(pData.length >= 6, '至少应有 6 条中小学实战样板卡');
pData.forEach((card) => {
  assert.ok(card.front && card.mnemonic && card.quiz && card.quiz.answer, `实战卡不完整: ${card.id}`);
});

const s1 = sandbox.MemorySRS.evaluate(null, true, 1000);
assert.strictEqual(s1.level, 1, '首次答对升级为 Lv.1');
const s2 = sandbox.MemorySRS.evaluate(s1, false, 2000);
assert.strictEqual(s2.level, 0, '答错应重置回炉');

// 4. 校验学习计划、活跃统计、兑换码与备份往返
const store = sandbox.MemoryStore;
const sp = store.getStudyPlan();
assert.ok(sp && sp.dailyCards > 0, '默认学习计划应有效');
store.logActivity('cards', 2);
assert.strictEqual(store.getLast7Days().length, 7, '近7天活跃数组必须为7天');
assert.ok(store.getStreakDays() >= 1, '记录活动后连续天数应 >= 1');
const redeemRes = store.redeemCode('VIP2026');
assert.strictEqual(redeemRes.ok, true, '测试兑换码 VIP2026 应核销成功');
const backupJson = store.exportBackup();
const restoreRes = store.importBackup(backupJson);
assert.strictEqual(restoreRes.ok, true, '备份往返恢复应成功');

// 5. 校验 SW 为网络优先且含 ignoreSearch 兜底
const swText = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
assert.ok(swText.includes('fetch(event.request)'), 'SW 必须走网络优先');
assert.ok(swText.includes('ignoreSearch: true'), 'SW 缓存回退必须 ignoreSearch');

console.log('ALL SMOKE CHECKS PASSED: codes(100+52), WMC(10), courses, practice, SRS, backup, SW');
