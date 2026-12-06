// 00-99 数字编码、52 张扑克编码、示范记忆宫殿与世界脑力锦标赛（WMC）十项元数据
window.MEMORY_CODES_DATA = (function () {
  // 与八字日练知识速查完全一致的标准 00-99 数字编码
  const RAW_NUMBER_WORDS = [
    '望远镜','衣服','耳朵','大山','寺庙','老虎','哨子','镰刀','葫芦','啤酒',
    '棒球','筷子','鱼儿','医生','钥匙','鹦鹉','石榴','仪器','渔网','药酒',
    '按铃','鳄鱼','双胞胎','乔丹','闹钟','二胡','河流','耳机','恶霸','按钮',
    '山洞','山药','哪吒','蝴蝶','扇子','珊瑚','山路','山鸡','妇女','三角',
    '司令','司仪','试卷','雪山','狮子','水壶','饲料','司机','蜘蛛','死狗',
    '武林高手','工人','木耳','午餐','武士','火车','五楼','大炮','电脑','武警',
    '榴莲','儿童','驴儿','硫酸','螺丝','锣鼓','绿豆','楼梯','喇叭','鹿角',
    '冰激凌','洗衣机','企鹅','旗杆','骑士','鸡毛掸子','汽油','鹊桥','西瓜','气球',
    '巴黎铁塔','蚂蚁','白鹅','耙子','巴士','宝物盒','八路','热带雨林','爸爸','芭蕉叶',
    '精灵','救生衣','球儿','旧伞','酒刺','酒壶','旧炉','香港脚','球拍','舅舅'
  ];

  const DEFAULT_NUMBER_CODES = {};
  RAW_NUMBER_WORDS.forEach((word, idx) => {
    const key = String(idx).padStart(2, '0');
    DEFAULT_NUMBER_CODES[key] = {
      word,
      img: `./img/num/${key}.webp`,
      hint: `数字 ${key} → ${word}`
    };
  });

  const SUITS = [
    { code: 'S', num: 1, symbol: '♠', name: '黑桃', prefix: '黑' },
    { code: 'H', num: 2, symbol: '♥', name: '红桃', prefix: '红' },
    { code: 'C', num: 3, symbol: '♣', name: '梅花', prefix: '梅' },
    { code: 'D', num: 4, symbol: '♦', name: '方块', prefix: '方' }
  ];

  const RANKS = [
    { code: 'A', label: 'A', rankNum: 1 },
    { code: '2', label: '2', rankNum: 2 },
    { code: '3', label: '3', rankNum: 3 },
    { code: '4', label: '4', rankNum: 4 },
    { code: '5', label: '5', rankNum: 5 },
    { code: '6', label: '6', rankNum: 6 },
    { code: '7', label: '7', rankNum: 7 },
    { code: '8', label: '8', rankNum: 8 },
    { code: '9', label: '9', rankNum: 9 },
    { code: '10', label: '10', tensPrefix: 5 },
    { code: 'J', label: 'J', tensPrefix: 6 },
    { code: 'Q', label: 'Q', tensPrefix: 7 },
    { code: 'K', label: 'K', tensPrefix: 8 }
  ];

  const POKER_DECK = [];
  const DEFAULT_CARD_CODES = {};
  let pokerSeq = 0;
  SUITS.forEach((s) => {
    RANKS.forEach((r) => {
      pokerSeq += 1;
      const key = `${s.code}-${r.code}`;
      const numCode = r.tensPrefix ? `${r.tensPrefix}${s.num}` : `${s.num}${r.rankNum}`;
      const isSpecial71 = numCode === '71';
      const word = isSpecial71 ? '奇异果' : DEFAULT_NUMBER_CODES[numCode].word;
      const img = isSpecial71 ? './img/card/71.webp' : `./img/num/${numCode}.webp`;
      const faceImg = `./img/poker/${key}.webp`;
      POKER_DECK.push({
        seq: pokerSeq,
        key,
        numCode,
        suit: s.code,
        symbol: s.symbol,
        suitName: s.name,
        rank: r.label,
        isRed: s.code === 'H' || s.code === 'D',
        faceImg
      });
      DEFAULT_CARD_CODES[key] = {
        seq: pokerSeq,
        numCode,
        word,
        img,
        faceImg,
        hint: `${s.name}${r.label}（${numCode}）→ ${word}`
      };
    });
  });

  const DEFAULT_PALACES = [
    {
      id: 'palace_home_01',
      name: '我家客厅（10 桩标准路线）',
      loci: [
        { index: 1, spot: '入户防盗门', item: '' },
        { index: 2, spot: '玄关鞋柜', item: '' },
        { index: 3, spot: '客厅大沙发', item: '' },
        { index: 4, spot: '玻璃茶几', item: '' },
        { index: 5, spot: '电视背景墙', item: '' },
        { index: 6, spot: '落地阳台窗', item: '' },
        { index: 7, spot: '餐桌主位', item: '' },
        { index: 8, spot: '双开门冰箱', item: '' },
        { index: 9, spot: '立式空调', item: '' },
        { index: 10, spot: '客厅大吊灯', item: '' }
      ]
    }
  ];

  const WMC_EVENTS = [
    {
      key: 'speed_numbers',
      name: '快速数字',
      enName: 'Speed Numbers',
      stdTime: '记忆 5 分钟',
      masterTarget: '5 分钟 200+ 位',
      desc: '短时高强度数字编码与定桩还原，竞技与日常记数字核心基本功。',
      enabled: true
    },
    {
      key: 'speed_cards',
      name: '快速扑克',
      enName: 'Speed Cards',
      stdTime: '1 副（52张）计时',
      masterTarget: '120 秒内全对',
      desc: '打乱顺序的扑克牌限时记忆并精确还原花色与顺序。',
      enabled: true
    },
    {
      key: 'random_words',
      name: '随机词语',
      enName: 'Random Words',
      stdTime: '记忆 15 分钟',
      masterTarget: '15 分钟 100+ 词',
      desc: '无逻辑关联词汇串联记忆，直接训练图像转化与故事锁链能力。',
      enabled: true
    },
    {
      key: 'spoken_numbers',
      name: '听记数字',
      enName: 'Spoken Numbers',
      stdTime: '1 秒/个播报',
      masterTarget: '连续听记 50+ 位',
      desc: '脱离视觉辅助，纯听觉快速出图与定桩，强力提升专注力。',
      enabled: true
    },
    {
      key: 'marathon_numbers',
      name: '马拉松数字',
      enName: 'Random Numbers',
      stdTime: '记忆 60 分钟',
      masterTarget: '1 小时 1000+ 位',
      desc: '世界记忆大师核心达标项，考验大容量记忆宫殿与长时专注耐力。',
      enabled: true
    },
    {
      key: 'marathon_cards',
      name: '马拉松扑克',
      enName: 'Random Cards',
      stdTime: '记忆 60 分钟',
      masterTarget: '1 小时 10 副牌',
      desc: '多副扑克连续记忆，检验长宫殿路线与 52 编码切换稳定性。',
      enabled: true
    },
    {
      key: 'binary_digits',
      name: '二进制数字',
      enName: 'Binary Digits',
      stdTime: '记忆 30 分钟',
      masterTarget: '30 分钟 1000+ 位',
      desc: '由 0 和 1 组成的二进制串，通过 3 位/6 位编码直接映射 00–77 图词。',
      enabled: true
    },
    {
      key: 'abstract_images',
      name: '抽象图形',
      enName: 'Abstract Images',
      stdTime: '记忆 15 分钟',
      masterTarget: '15 分钟 200+ 图',
      desc: '每行 5 个抽象图形记顺序，回忆时打乱重排标序号，训练抓特征能力。',
      enabled: true
    },
    {
      key: 'names_faces',
      name: '人名与头像',
      enName: 'Names & Faces',
      stdTime: '记忆 15 分钟',
      masterTarget: '15 分钟 60+ 人',
      desc: '记陌生人面孔特征与姓名，回忆时打乱头像填姓名，社交实用度极高。',
      enabled: true
    },
    {
      key: 'historic_dates',
      name: '虚拟历史事件',
      enName: 'Historic/Future Dates',
      stdTime: '记忆 5 分钟',
      masterTarget: '5 分钟 50+ 条',
      desc: '四位年份与虚拟事件精准配对，与中学历史年代背诵完全同源。',
      enabled: true
    }
  ];

  const RANDOM_WORD_POOL = [
    '望远镜','红绿灯','火山口','笔记本','蒲公英','指南针','斑马线','潜水艇','热气球','仙人掌',
    '八音盒','消防车','玻璃杯','枫树叶','天文台','冰淇淋','蝴蝶结','风车房','收音机','向日葵',
    '独木舟','降落伞','储蓄罐','萤火虫','白兰花','听诊器','摩天轮','手电筒','咖啡豆','羽毛球',
    '放大镜','太阳伞','红砖墙','海盗船','钢琴键','指南车','银杏叶','沙漏瓶','指南鱼','水晶球'
  ];

  return {
    DEFAULT_NUMBER_CODES,
    POKER_DECK,
    DEFAULT_CARD_CODES,
    DEFAULT_PALACES,
    WMC_EVENTS,
    RANDOM_WORD_POOL
  };
})();
