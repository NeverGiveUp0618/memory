// 实战记忆卡片数据（V1 聚焦中小学；后台批量导入考研/考公/中西医后自动显示）
window.MEMORY_PRACTICE_DATA = [
  {
    id: 'card_k12_cn_01',
    track: 'k12',
    subject: '语文',
    grade: '四年级',
    term: '课外拓展经典',
    stage: '小学必背',
    front: '《静夜思》· 李白',
    detail: '床前明月光，疑是地上霜。举头望明月，低头思故乡。',
    methodType: '动作镜头法',
    mnemonic: '4 个连续动作：1. 低看床前白月光 → 2. 以为地上结了白霜 → 3. 抬头看天上圆月 → 4. 低头想念故乡。用“看地→抬头→低头”身体动作锁死顺序。',
    quiz: {
      type: 'choice',
      prompt: '《静夜思》中紧接“床前明月光”的下一句是？',
      options: ['疑是地上霜', '举头望明月', '低头思故乡', '孤帆远影碧空尽'],
      answer: '疑是地上霜',
      explanation: '镜头从月光直接过渡到地上的霜，动作连贯自然。'
    }
  },
  {
    id: 'card_k12_cn_02',
    track: 'k12',
    subject: '语文',
    grade: '初中',
    term: '初中文言实词',
    stage: '初中必背',
    front: '文言实词：走',
    detail: '古义：跑（如“双兔傍地走”“弃甲曳兵而走”）；今义：行走。',
    methodType: '图像对比法',
    mnemonic: '想象古代赛跑场上，两只兔子贴着地面飞奔（双兔傍地走），古代的“走”就是现在的百米冲刺“跑”，而古人说慢慢走用的是“行”。',
    quiz: {
      type: 'choice',
      prompt: '“弃甲曳兵而走”中“走”的准确意思是？',
      options: ['逃跑、奔跑', '散步', '走路去集合', '离开家门'],
      answer: '逃跑、奔跑',
      explanation: '古汉语中“走”指跑，“行”才指慢走。'
    }
  },
  {
    id: 'card_k12_en_01',
    track: 'k12',
    subject: '英语',
    grade: '初中',
    term: '初中核心拓展词',
    stage: '中小学核心词',
    front: 'ambition',
    detail: 'n. 雄心，野心，抱负',
    methodType: '谐音画面法',
    mnemonic: '读音谐音“俺必胜”：想象站在领奖台前握拳大喊“俺必胜（ambition）！”，满腔雄心壮志的画面一下就记牢。',
    quiz: {
      type: 'choice',
      prompt: '单词 ambition 对应的中文含义是？',
      options: ['雄心、抱负', '救护车', '习惯、风俗', '犹豫、迟疑'],
      answer: '雄心、抱负',
      explanation: '谐音锚点“俺必胜”对应雄心与抱负。'
    }
  },
  {
    id: 'card_k12_en_02',
    track: 'k12',
    subject: '英语',
    grade: '初中',
    term: '初中核心拓展词',
    stage: '中小学核心词',
    front: 'hesitate',
    detail: 'v. 犹豫，踌躇',
    methodType: '熟词拆解法',
    mnemonic: '拆成 he（他）+ sit（坐）+ ate（吃）：他坐着一直在吃，犹豫着到底去不去参加比赛。一次同时记住拼写和意思。',
    quiz: {
      type: 'fill',
      prompt: '根据拆解“he + sit + ate”，拼写出“犹豫”对应的英文单词：',
      answer: 'hesitate',
      explanation: 'he + sit + ate = hesitate。'
    }
  },
  {
    id: 'card_k12_his_01',
    track: 'k12',
    subject: '历史',
    grade: '初中',
    term: '初中历史年代',
    stage: '初中历史',
    front: '秦朝建立时间：公元前 221 年',
    detail: '公元前 221 年，嬴政统一六国，建立中国历史上第一个统一的中央集权封建国家——秦朝。',
    methodType: '数字编码法',
    mnemonic: '221 拆为“22（双胞胎）+ 1（小树/筷子）”：想象秦始皇派一对双胞胎（22）拿着一根大筷子（1），把六国地图夹在一起统一起来了。',
    quiz: {
      type: 'fill',
      prompt: '秦朝建立于公元前多少年？（只填数字）',
      answer: '221',
      explanation: '记忆锚点：22（双胞胎）+ 1（大筷子）夹起六国 = 221。'
    }
  },
  {
    id: 'card_k12_his_02',
    track: 'k12',
    subject: '历史',
    grade: '初中',
    term: '初中历史年代',
    stage: '初中历史',
    front: '郑和首次下西洋：1405 年',
    detail: '1405 年（明成祖永乐三年），郑和率庞大船队首次从刘家港出发下西洋。',
    methodType: '数字编码法',
    mnemonic: '14（钥匙）+ 05（老虎）：郑和带着一只大老虎（05），拿着一把金钥匙（14），打开了通往西洋的海上大门。',
    quiz: {
      type: 'choice',
      prompt: '郑和首次下西洋的年份是？',
      options: ['1405 年', '1368 年', '1492 年', '1644 年'],
      answer: '1405 年',
      explanation: '14（钥匙）+ 05（老虎）= 1405 年。'
    }
  }
];

// 自动合并人教版小学(4-6年级) + 初中(7-9年级) + 高中(高1-3)全学科考纲必背题库
(function mergeAllK12Practice() {
  const extra = [
    ...(window.MEMORY_PRACTICE_CN_P46 || []),
    ...(window.MEMORY_PRACTICE_CN_JH || []),
    ...(window.MEMORY_PRACTICE_EN_P46 || []),
    ...(window.MEMORY_PRACTICE_EN_JH || []),
    ...(window.MEMORY_PRACTICE_EN_SYLLABUS || []),
    ...(window.MEMORY_PRACTICE_DAOFA_P46 || []),
    ...(window.MEMORY_PRACTICE_POL_JH || []),
    ...(window.MEMORY_PRACTICE_HIS_JH || []),
    ...(window.MEMORY_PRACTICE_GEOBIO_JH || []),
    ...(window.MEMORY_PRACTICE_PC_JH || []),
    ...(window.MEMORY_PRACTICE_K12_EXT1 || []),
    ...(window.MEMORY_PRACTICE_K12_EXT2 || []),
    ...(window.MEMORY_PRACTICE_GONGKAO || []),
    ...(window.MEMORY_PRACTICE_GONGKAO_EXT || []),
    ...(window.MEMORY_PRACTICE_GONGKAO_IDIOMS || []),
    ...(window.MEMORY_PRACTICE_GONGKAO_DETAIL1 || []),
    ...(window.MEMORY_PRACTICE_GONGKAO_DETAIL2 || []),
    ...(window.MEMORY_PRACTICE_KY_EN || []),
    ...(window.MEMORY_PRACTICE_KY_POL1 || []),
    ...(window.MEMORY_PRACTICE_KY_POL2 || []),
    ...(window.MEMORY_PRACTICE_KY_POL_EXT || []),
    ...(window.MEMORY_PRACTICE_FAKAO1 || []),
    ...(window.MEMORY_PRACTICE_FAKAO2 || []),
    ...(window.MEMORY_PRACTICE_FAKAO3 || []),
    ...(window.MEMORY_PRACTICE_FAKAO4 || []),
    ...(window.MEMORY_PRACTICE_FAKAO5 || []),
    ...(window.MEMORY_PRACTICE_JIAOZI1 || []),
    ...(window.MEMORY_PRACTICE_JIAOZI2 || []),
    ...(window.MEMORY_PRACTICE_JIAOZI3 || []),
    ...(window.MEMORY_PRACTICE_MED1 || []),
    ...(window.MEMORY_PRACTICE_MED2 || []),
    ...(window.MEMORY_PRACTICE_MED3 || []),
    ...(window.MEMORY_PRACTICE_MED4 || [])
  ];
  const rawAll = extra.concat(window.MEMORY_PRACTICE_DATA);
  const seenKey = new Set();
  const all = [];
  rawAll.forEach((c) => {
    if (!c.phase) {
      if (['四年级', '五年级', '六年级'].includes(c.grade)) c.phase = '小学';
      else if (['七年级', '八年级', '九年级', '初中'].includes(c.grade)) c.phase = '初中';
      else if (['高一', '高二', '高三', '高中'].includes(c.grade)) c.phase = '高中';
      else c.phase = '小学';
    }
    // 暂清空旧助记内容，待用户定好统一助记规则后再按规则统一生成
    c.methodType = '';
    c.mnemonic = '';
    // 同赛道同学科同标题去重（保留首次出现的完整版本）
    const dedupeKey = `${c.track}|${c.subject}|${String(c.front || '').trim().toLowerCase()}`;
    if (seenKey.has(dedupeKey)) return;
    seenKey.add(dedupeKey);
    all.push(c);
  });
  window.MEMORY_PRACTICE_DATA = all;
})();
