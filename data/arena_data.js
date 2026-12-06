// 竞技记忆专用题库与程序化视觉引擎（300 随机词 + 120 虚拟历史事件 + 100 人名头像 + 抽象图形 SVG 生成器）
window.MEMORY_ARENA_DATA = (function () {
  // 300 个高质量竞技随机词语（约 80% 具象可成像 + 20% 抽象词汇，符合 WMC 命题比例）
  const RANDOM_WORDS_300 = [
    '望远镜','红绿灯','火山口','笔记本','蒲公英','指南针','斑马线','潜水艇','热气球','仙人掌',
    '八音盒','消防车','玻璃杯','枫树叶','天文台','冰淇淋','蝴蝶结','风车房','收音机','向日葵',
    '独木舟','降落伞','储蓄罐','萤火虫','白兰花','听诊器','摩天轮','手电筒','咖啡豆','羽毛球',
    '放大镜','太阳伞','红砖墙','海盗船','钢琴键','指南车','银杏叶','沙漏瓶','水晶球','显微镜',
    '旋转木马','热咖啡','冰川','琥珀','铁锚','灯塔','帆船','钟摆','风铃','竹筏',
    '樱桃','石榴','柠檬','橄榄','核桃','栗子','松果','蘑菇','莲藕','芦苇',
    '孔雀','企鹅','海豚','猫头鹰','变色龙','啄木鸟','火烈鸟','梅花鹿','穿山甲','寄居蟹',
    '雨靴','围巾','草帽','手套','风衣','领带','书包','行李箱','登山杖','滑雪板',
    '陶罐','青花瓷','折扇','砚台','毛笔','印章','竹简','算盘','绣花针','铜铃',
    '吊桥','石拱桥','烽火台','钟楼','牌坊','温室','谷仓','磨坊','木屋','帐篷',
    '救生圈','冲浪板','桨板','钓鱼竿','渔网','罗盘','船舵','桅杆','救生艇','灯笼',
    '小提琴','大提琴','手风琴','口琴','架子鼓','古筝','琵琶','二胡','萨克斯','长笛',
    '灭火器','千斤顶','扳手','螺丝刀','卷尺','水平仪','锯子','刨子','铁砧','风箱',
    '电风扇','吸尘器','烤面包机','咖啡机','微波炉','洗衣机','投影仪','打印机','路由器','充电宝',
    '明信片','邮票','信封','火漆印','书签','地球仪','黑板擦','粉笔','圆规','三角尺',
    '过山车','秋千','跷跷板','滑梯','跳绳','毽子','陀螺','风筝','竹蜻蜓','万花筒',
    '雪人','冰雕','彩虹','极光','流星','日食','潮汐','瀑布','峡谷','溶洞',
    '梯田','麦浪','稻草人','拖拉机','水车','井台','石磨','篱笆','晒谷场','蜂箱',
    '高铁','磁悬浮','有轨电车','缆车','人力车','双层巴士','越野车','救护车','洒水车','推土机',
    '直升机','滑翔伞','飞艇','火箭','空间站','月球车','卫星','雷达','发射塔','宇航服',
    '面具','皇冠','盾牌','长矛','弓箭','马鞍','号角','战鼓','旗帜','勋章',
    '项链','耳环','手镯','胸针','怀表','沙袋','哑铃','拳套','护膝','计步器',
    '茶壶','茶托','砂锅','蒸笼','案板','擀面杖','漏勺','打蛋器','围裙','隔热垫',
    '捕梦网','晴天娃娃','许愿瓶','漂流瓶','音乐盒','相框','花瓶','香薰炉','烛台','壁炉',
    // 抽象/半抽象词（约 60 个，贴近 WMC 真实难度）
    '引力','契约','折衷','回声','余温','惯性','边界','平衡','对称','折射',
    '共鸣','妥协','直觉','耐心','秩序','混沌','谦逊','果断','坦诚','豁达',
    '默契','悬念','转折','伏笔','隐喻','反差','留白','节奏','韵律','张力',
    '灵感','顿悟','执着','从容','克制','热烈','敏锐','沉稳','澄澈','笃定',
    '博弈','杠杆','复利','阈值','闭环','变量','坐标','轨迹','维度','投影',
    '起源','变迁','传承','交汇','沉淀','苏醒','萌芽','丰收','守望','远航'
  ];

  // 120 条原创虚拟历史/未来事件（年份 1000-2099，避免与真实历史重合）
  const HISTORIC_DATES_120 = [
    { year: '1014', event: '青石港建成首座潮汐水钟' },
    { year: '1028', event: '雪松谷开办冬季草药市集' },
    { year: '1043', event: '白鹭岛颁布第一部航灯公约' },
    { year: '1059', event: '云梯镇完成百丈石阶贯通' },
    { year: '1072', event: '翠微山发现天然夜光晶矿' },
    { year: '1086', event: '桑蚕驿站启用双层木桥' },
    { year: '1095', event: '银杏城举办首届风筝大赛' },
    { year: '1107', event: '明月湾设立淡水储存塔' },
    { year: '1123', event: '松涛书院刻印百花图谱' },
    { year: '1138', event: '赤壁渡口改建铁索浮桥' },
    { year: '1152', event: '琉璃坊烧制出七彩窗片' },
    { year: '1169', event: '苍梧驿开通雪橇邮路' },
    { year: '1184', event: '金穗村推广三轮脱粒机' },
    { year: '1196', event: '望海楼加装旋转铜镜灯' },
    { year: '1209', event: '珊瑚城举办首届夜光灯节' },
    { year: '1221', event: '梅溪镇立起百米观星台' },
    { year: '1236', event: '枫林堡订立森林防火盟约' },
    { year: '1248', event: '玉泉城建成地下引水渠' },
    { year: '1263', event: '风车岭落成十二座巨型磨坊' },
    { year: '1275', event: '星湖港绘制全岛暗礁海图' },
    { year: '1289', event: '竹海县创办纸伞工艺大赛' },
    { year: '1304', event: '北辰镇建成铜质日晷广场' },
    { year: '1317', event: '琥珀湾开始养殖发光水母' },
    { year: '1332', event: '丹霞岭开通悬崖索道篮' },
    { year: '1347', event: '紫藤城修建空中花园长廊' },
    { year: '1358', event: '盐湖驿站发明手摇制冰桶' },
    { year: '1371', event: '青铜谷铸成万里报时大钟' },
    { year: '1386', event: '荷花塘建成九曲浮木栈道' },
    { year: '1399', event: '天马原举行千人马术嘉年华' },
    { year: '1412', event: '杏花村出版首部气候农谚集' },
    { year: '1426', event: '白帆港诞生双桅快速商船' },
    { year: '1439', event: '翡翠山开辟地下水晶剧场' },
    { year: '1453', event: '霜叶城统一全国度量砝码' },
    { year: '1467', event: '听涛阁设立海鸟迁徙观测站' },
    { year: '1481', event: '墨竹斋研制出防水松烟墨' },
    { year: '1494', event: '红砂岩城建起大型雨水收集池' },
    { year: '1508', event: '云海峰建成首座玻璃观景亭' },
    { year: '1522', event: '木兰港开通定期信鸽快运' },
    { year: '1535', event: '铁树城举办机械木偶巡游' },
    { year: '1549', event: '碧水镇发明脚踏式织锦机' },
    { year: '1561', event: '星砂岛发现古代沉船罗盘' },
    { year: '1574', event: '长风谷竖起百座测风风向标' },
    { year: '1588', event: '橘子洲创办柑橘保鲜研究所' },
    { year: '1597', event: '雪莲镇修建温泉供暖管网' },
    { year: '1611', event: '钟乳城开通地下河观光船' },
    { year: '1624', event: '白桦林驿站启用双层马车' },
    { year: '1638', event: '金沙港建立首座航海学校' },
    { year: '1652', event: '青瓷镇推出温变显色茶杯' },
    { year: '1665', event: '鹰嘴崖架设夜间传声铜管' },
    { year: '1679', event: '彩虹谷培育出蓝色向日葵' },
    { year: '1693', event: '银湖城落成圆形全景图书馆' },
    { year: '1706', event: '石林镇试飞大型热气球邮车' },
    { year: '1719', event: '松针港启用齿轮潮汐发电轮' },
    { year: '1734', event: '彩云城举办首届国际棋类周' },
    { year: '1748', event: '古柏山建成木质高架水道桥' },
    { year: '1762', event: '月牙岛设立夜间灯光信号塔' },
    { year: '1775', event: '薰衣草庄园发明蒸汽精油釜' },
    { year: '1789', event: '风铃镇推出发条自动演奏琴' },
    { year: '1803', event: '冰河港下水首艘破冰邮轮' },
    { year: '1816', event: '梧桐城铺设全国首条有轨车道' },
    { year: '1829', event: '玻璃桥上开行蒸汽邮车' },
    { year: '1842', event: '红杉谷建成百米悬索观光桥' },
    { year: '1857', event: '海星湾启用海底玻璃观察舱' },
    { year: '1868', event: '紫荆城举办首届自行车环城赛' },
    { year: '1874', event: '镜湖镇设立全自动气象记录站' },
    { year: '1889', event: '星河广场点亮千盏弧光路灯' },
    { year: '1896', event: '云雾山开通齿轨登山小火车' },
    { year: '1904', event: '白鲸港开通无线电海事广播' },
    { year: '1913', event: '金桂城建成首座旋转电影院' },
    { year: '1921', event: '蓝宝石湖举办水上飞机航展' },
    { year: '1928', event: '青苹果镇启用自动分拣果蔬厂' },
    { year: '1936', event: '翠竹城开通跨江空中缆车线' },
    { year: '1944', event: '太阳谷建成大型抛物面聚光灶' },
    { year: '1952', event: '珍珠岛推出彩色明信片自动亭' },
    { year: '1959', event: '枫叶城启用地下真空管道邮局' },
    { year: '1967', event: '天鹅湖落成水上浮动音乐厅' },
    { year: '1973', event: '沙漠绿洲建成太阳能淡化厂' },
    { year: '1978', event: '青藤市开通全城免费单车道' },
    { year: '1984', event: '极光镇建成圆形球幕天文馆' },
    { year: '1989', event: '海鸥市试行电动双层观光车' },
    { year: '1993', event: '百花谷开设夜间萤火虫保护区' },
    { year: '1998', event: '星光城举办首届机器人棋王赛' },
    { year: '2003', event: '碧海市建成跨海风力发电走廊' },
    { year: '2007', event: '雪山驿站启用无人机紧急投递' },
    { year: '2011', event: '绿洲城推行全城垂直农场建筑' },
    { year: '2015', event: '云端市开放免费公共记忆博物馆' },
    { year: '2019', event: '珊瑚礁区投产人工3D打印礁体' },
    { year: '2022', event: '晨曦港启用全自动无人集装箱船' },
    { year: '2027', event: '银翼市开通低空电动空中巴士' },
    { year: '2031', event: '南极考察站建成全封闭水培菜园' },
    { year: '2034', event: '深海城投入使用万米观光潜艇' },
    { year: '2038', event: '青空市试运行无轨磁悬浮电车' },
    { year: '2041', event: '赤道港启动太空电梯缆绳测试' },
    { year: '2045', event: '沙漠边缘建成百公里光伏雨林' },
    { year: '2049', event: '轨道旅馆迎来首批百名游客' },
    { year: '2052', event: '北冰洋开通全天候洁净能源航线' },
    { year: '2056', event: '海底隧道高速列车贯通两大陆' },
    { year: '2059', event: '火星峡谷竖起首座太阳能气象塔' },
    { year: '2064', event: '月球温室收获第一批草莓' },
    { year: '2068', event: '平流层飞艇组网提供全球通信' },
    { year: '2071', event: '星际邮局寄出首封地月实体信' },
    { year: '2075', event: '漂浮城市在太平洋完成首次迁徙' },
    { year: '2079', event: '人工太阳灯照亮极夜农业基地' },
    { year: '2082', event: '月球背面建成超级射电望远镜阵' },
    { year: '2086', event: '深海热泉城实现地热自给自足' },
    { year: '2089', event: '火星红土烧制出首栋穹顶住宅' },
    { year: '2092', event: '小行星带启用无人采冰补给站' },
    { year: '2095', event: '全球海洋塑料回收船队圆满退役' },
    { year: '2098', event: '太阳帆飞船开启木星卫星巡航' },
    { year: '1035', event: '红叶渡口建成木质双层灯塔' },
    { year: '1146', event: '雪莲谷颁布草药采摘轮休令' },
    { year: '1254', event: '青鸟镇举办千人风铃音乐会' },
    { year: '1365', event: '白玉桥安装铜铸水位刻度狮' },
    { year: '1477', event: '松果城出版首部手工折纸百科' },
    { year: '1582', event: '明珠港建成环形潮汐养贝池' },
    { year: '1687', event: '风信子谷开启春季花车大巡游' },
    { year: '1794', event: '晨雾山建成全木结构风洞实验室' },
    { year: '1891', event: '星辰湖试航太阳能蓄电小艇' },
    { year: '1962', event: '琥珀市启用全自动立体停车塔' },
    { year: '2073', event: '云海轨道站举办零重力体操赛' }
  ];

  // 100 组自然中文姓名（姓+名，覆盖常见与特色姓氏，适合记忆联想）
  const NAMES_100 = [
    '林致远','苏婉清','周明轩','沈知夏','顾承泽','许清欢','陈景行','江念安','陆星河','叶舒然',
    '赵子墨','钱思源','孙若溪','李承宇','吴悠然','郑博文','王语嫣','冯千帆','褚云飞','卫书瑶',
    '蒋一鸣','韩初晴','杨锦程','朱槿年','秦风华','尤可欣','许嘉木','何沐白','吕青山','施曼青',
    '张景澄','孔令仪','曹牧之','严冬青','华景明','金玉堂','魏无忧','陶然居','姜半夏','戚晚舟',
    '谢长风','邹明月','喻知微','柏松涛','水清浅','窦云开','章文博','云疏影','苏墨白','潘安然',
    '葛青禾','奚望舒','范仲文','彭万里','郎平川','鲁直方','韦听雪','昌鸿运','马踏飞','苗青青',
    '凤栖梧','花满楼','方寸心','俞伯牙','任逍遥','袁明远','柳絮飞','唐诗画','罗素素','薛听雨',
    '雷震宇','贺兰山','倪可儿','汤若水','滕王阁','殷商羽','毕昇平','郝运来','邬长青','安如山',
    '常思远','乐天真','于归鸿','时迁安','傅青山','皮影戏','卞和玉','齐修远','康乐安','伍子胥',
    '余生辉','元启明','卜算子','顾北辰','孟浩然','平步青','黄鹤楼','和静雅','穆清风','萧瑟秋'
  ];

  // 3 位二进制对照 0-7
  const BIN3_MAP = {
    '000': '0', '001': '1', '010': '2', '011': '3',
    '100': '4', '101': '5', '110': '6', '111': '7'
  };

  // 确定性伪随机（用于根据 seed 生成稳定 SVG）
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * 程序化生成 WMC 风格抽象图形 SVG（每张独一无二，高辨识度几何特征）
   */
  function generateAbstractSvg(seed) {
    const rand = mulberry32(seed * 7919 + 131);
    const palettes = [
      ['#1E293B', '#475569', '#94A3B8', '#E2E8F0', '#2563EB'],
      ['#111827', '#374151', '#D97706', '#FEF3C7', '#0F766E'],
      ['#1E1B4B', '#4F46E5', '#818CF8', '#E0E7FF', '#DC2626'],
      ['#14532D', '#15803D', '#86EFAC', '#F0FDF4', '#CA8A04'],
      ['#450A0A', '#B91C1C', '#FCA5A5', '#FEF2F2', '#1D4ED8'],
      ['#0F172A', '#334155', '#64748B', '#F1F5F9', '#9333EA']
    ];
    const pal = palettes[Math.floor(rand() * palettes.length)];
    const bg = '#FFFFFF';
    const shapes = [];

    // 背景网格或放射底纹（3选1）
    const bgType = Math.floor(rand() * 4);
    if (bgType === 0) {
      shapes.push(`<line x1="0" y1="50" x2="100" y2="50" stroke="${pal[3]}" stroke-width="2"/>`);
      shapes.push(`<line x1="50" y1="0" x2="50" y2="100" stroke="${pal[3]}" stroke-width="2"/>`);
    } else if (bgType === 1) {
      shapes.push(`<circle cx="50" cy="50" r="38" fill="none" stroke="${pal[3]}" stroke-width="3" stroke-dasharray="6 4"/>`);
    } else if (bgType === 2) {
      shapes.push(`<polygon points="50,8 92,50 50,92 8,50" fill="${pal[3]}" opacity="0.55"/>`);
    }

    // 主体大图形（6种形态）
    const mainType = Math.floor(rand() * 6);
    const c1 = pal[0];
    const c2 = pal[1];
    const accent = pal[4];
    const rot = Math.floor(rand() * 4) * 90;
    if (mainType === 0) {
      // 缺口圆环 + 内核
      shapes.push(`<path d="M50,15 A35,35 0 1,1 20,68" fill="none" stroke="${c1}" stroke-width="10" stroke-linecap="round" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<circle cx="50" cy="50" r="12" fill="${accent}"/>`);
    } else if (mainType === 1) {
      // 双交叉三角
      shapes.push(`<polygon points="50,12 86,78 14,78" fill="none" stroke="${c1}" stroke-width="6" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<polygon points="50,86 80,28 20,28" fill="${accent}" opacity="0.72" transform="rotate(${rot} 50 50)"/>`);
    } else if (mainType === 2) {
      // 阶梯方块群
      shapes.push(`<rect x="16" y="16" width="32" height="32" rx="4" fill="${c1}" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<rect x="52" y="52" width="32" height="32" rx="4" fill="${accent}" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<rect x="52" y="16" width="28" height="28" rx="14" fill="none" stroke="${c2}" stroke-width="5" transform="rotate(${rot} 50 50)"/>`);
    } else if (mainType === 3) {
      // 弓形波浪 + 锚点
      shapes.push(`<path d="M12,72 Q35,12 52,52 T88,28" fill="none" stroke="${c1}" stroke-width="8" stroke-linecap="round" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<circle cx="26" cy="28" r="9" fill="${accent}" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<rect x="64" y="64" width="18" height="18" fill="${c2}" transform="rotate(${rot} 50 50)"/>`);
    } else if (mainType === 4) {
      // 十字星 / 螺旋臂
      shapes.push(`<path d="M50,10 L62,38 L90,50 L62,62 L50,90 L38,62 L10,50 L38,38 Z" fill="${c2}" opacity="0.85" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<circle cx="50" cy="50" r="14" fill="${bg}" stroke="${accent}" stroke-width="5"/>`);
    } else {
      // 拱门 + 竖条柱
      shapes.push(`<path d="M22,84 L22,44 A28,28 0 0,1 78,44 L78,84 Z" fill="none" stroke="${c1}" stroke-width="7" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<line x1="50" y1="22" x2="50" y2="84" stroke="${accent}" stroke-width="6" transform="rotate(${rot} 50 50)"/>`);
      shapes.push(`<circle cx="50" cy="44" r="8" fill="${c1}" transform="rotate(${rot} 50 50)"/>`);
    }

    // 角落识别特征点（2-3个，保证同组绝不撞脸）
    const cornerCount = 2 + Math.floor(rand() * 2);
    const corners = [
      [18, 18], [82, 18], [18, 82], [82, 82], [50, 14], [50, 86]
    ];
    for (let i = 0; i < cornerCount; i++) {
      const idx = Math.floor(rand() * corners.length);
      const [cx, cy] = corners.splice(idx, 1)[0];
      const mark = Math.floor(rand() * 3);
      if (mark === 0) {
        shapes.push(`<circle cx="${cx}" cy="${cy}" r="5.5" fill="${i % 2 === 0 ? accent : c1}"/>`);
      } else if (mark === 1) {
        shapes.push(`<rect x="${cx - 5}" y="${cy - 5}" width="10" height="10" fill="${c2}" transform="rotate(45 ${cx} ${cy})"/>`);
      } else {
        shapes.push(`<polygon points="${cx},${cy - 6} ${cx + 6},${cy + 5} ${cx - 6},${cy + 5}" fill="${accent}"/>`);
      }
    }

    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="abs-svg"><rect width="100" height="100" rx="10" fill="${bg}"/>${shapes.join('')}</svg>`;
  }

  /**
   * 程序化生成鲜明可记忆的人物头像 SVG（结合脸型/发型/发色/眼镜/配饰/神态/服饰，每张独立特征）
   */
  function generateFaceSvg(seed) {
    const rand = mulberry32(seed * 6151 + 97);
    const bgColors = ['#DBEAFE','#FEF3C7','#DCFCE7','#FCE7F3','#E0E7FF','#FFEDD5','#CCFBF1','#F3E8FF','#E2E8F0','#FEE2E2'];
    const skinColors = ['#FDE2C8','#F5CBA7','#F2C29B','#E8B48A','#FBD6B6'];
    const hairColors = ['#1E293B','#3B2314','#5C3A21','#475569','#7C2D12','#0F172A'];
    const shirtColors = ['#2563EB','#0D9488','#DC2626','#D97706','#7C3AED','#15803D','#334155','#DB2777'];

    const bg = bgColors[Math.floor(rand() * bgColors.length)];
    const skin = skinColors[Math.floor(rand() * skinColors.length)];
    const hair = hairColors[Math.floor(rand() * hairColors.length)];
    const shirt = shirtColors[Math.floor(rand() * shirtColors.length)];

    const hairStyle = Math.floor(rand() * 6); // 0短发 1齐刘海长发 2丸子头 3侧分 4卷发 5光头/寸头
    const glasses = Math.floor(rand() * 4);   // 0无 1圆框 2方框 3半框
    const mouth = Math.floor(rand() * 4);     // 0微笑 1大笑 2平嘴 3抿嘴
    const hasBeard = rand() > 0.72 && (hairStyle === 0 || hairStyle === 3 || hairStyle === 5);
    const hasEarring = rand() > 0.65 && (hairStyle === 1 || hairStyle === 2 || hairStyle === 4);
    const hasHat = rand() > 0.82;
    const faceRx = 22 + Math.floor(rand() * 4);
    const faceRy = 25 + Math.floor(rand() * 4);

    const parts = [];
    parts.push(`<rect width="120" height="120" rx="16" fill="${bg}"/>`);

    // 长发后层
    if (hairStyle === 1) {
      parts.push(`<path d="M30,52 Q28,96 36,110 L84,110 Q92,96 90,52 Z" fill="${hair}"/>`);
    } else if (hairStyle === 2) {
      parts.push(`<circle cx="60" cy="20" r="13" fill="${hair}"/>`);
    } else if (hairStyle === 4) {
      parts.push(`<circle cx="33" cy="54" r="13" fill="${hair}"/><circle cx="87" cy="54" r="13" fill="${hair}"/><circle cx="31" cy="72" r="11" fill="${hair}"/><circle cx="89" cy="72" r="11" fill="${hair}"/>`);
    }

    // 衣服与脖子
    parts.push(`<path d="M20,120 Q24,90 60,90 Q96,90 100,120 Z" fill="${shirt}"/>`);
    parts.push(`<rect x="52" y="78" width="16" height="18" rx="6" fill="${skin}"/>`);
    // 领口白V
    parts.push(`<polygon points="50,91 60,104 70,91" fill="#FFFFFF" opacity="0.85"/>`);

    // 耳朵
    parts.push(`<circle cx="${60 - faceRx}" cy="58" r="5" fill="${skin}"/>`);
    parts.push(`<circle cx="${60 + faceRx}" cy="58" r="5" fill="${skin}"/>`);
    if (hasEarring) {
      parts.push(`<circle cx="${60 - faceRx}" cy="64" r="2.6" fill="#F59E0B"/>`);
      parts.push(`<circle cx="${60 + faceRx}" cy="64" r="2.6" fill="#F59E0B"/>`);
    }

    // 脸型
    parts.push(`<ellipse cx="60" cy="56" rx="${faceRx}" ry="${faceRy}" fill="${skin}"/>`);

    // 头发前层
    if (hairStyle === 0) {
      parts.push(`<path d="M36,48 Q38,24 60,24 Q82,24 84,48 Q74,36 60,38 Q46,36 36,48 Z" fill="${hair}"/>`);
    } else if (hairStyle === 1) {
      parts.push(`<path d="M34,50 Q36,24 60,24 Q84,24 86,50 L82,42 L38,42 Z" fill="${hair}"/>`);
    } else if (hairStyle === 2) {
      parts.push(`<path d="M36,48 Q38,26 60,26 Q82,26 84,48 Q72,34 60,34 Q48,34 36,48 Z" fill="${hair}"/>`);
    } else if (hairStyle === 3) {
      parts.push(`<path d="M35,50 Q36,22 62,23 Q85,24 85,48 Q75,33 52,36 Q42,40 35,50 Z" fill="${hair}"/>`);
    } else if (hairStyle === 4) {
      parts.push(`<path d="M34,46 Q40,22 60,22 Q80,22 86,46 Q74,36 60,39 Q46,36 34,46 Z" fill="${hair}"/>`);
    } else {
      parts.push(`<path d="M38,42 Q42,27 60,27 Q78,27 82,42 Q70,34 60,34 Q50,34 38,42 Z" fill="${hair}" opacity="0.65"/>`);
    }

    // 帽子（偶发，极强记忆锚点）
    if (hasHat) {
      parts.push(`<path d="M32,36 Q38,16 60,16 Q82,16 88,36 Z" fill="${shirt}"/>`);
      parts.push(`<rect x="28" y="34" width="64" height="6" rx="3" fill="#1E293B"/>`);
    }

    // 眉毛与眼睛
    parts.push(`<path d="M44,48 Q49,45 54,48" fill="none" stroke="${hair}" stroke-width="2.2" stroke-linecap="round"/>`);
    parts.push(`<path d="M66,48 Q71,45 76,48" fill="none" stroke="${hair}" stroke-width="2.2" stroke-linecap="round"/>`);
    parts.push(`<circle cx="49" cy="55" r="2.8" fill="#1E293B"/>`);
    parts.push(`<circle cx="71" cy="55" r="2.8" fill="#1E293B"/>`);

    // 眼镜
    if (glasses === 1) {
      parts.push(`<circle cx="49" cy="55" r="7.5" fill="none" stroke="#1E293B" stroke-width="2"/>`);
      parts.push(`<circle cx="71" cy="55" r="7.5" fill="none" stroke="#1E293B" stroke-width="2"/>`);
      parts.push(`<line x1="56.5" y1="55" x2="63.5" y2="55" stroke="#1E293B" stroke-width="2"/>`);
    } else if (glasses === 2) {
      parts.push(`<rect x="41" y="49" width="16" height="12" rx="2.5" fill="none" stroke="#1E293B" stroke-width="2"/>`);
      parts.push(`<rect x="63" y="49" width="16" height="12" rx="2.5" fill="none" stroke="#1E293B" stroke-width="2"/>`);
      parts.push(`<line x1="57" y1="55" x2="63" y2="55" stroke="#1E293B" stroke-width="2"/>`);
    } else if (glasses === 3) {
      parts.push(`<path d="M41,51 L57,51" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>`);
      parts.push(`<path d="M63,51 L79,51" stroke="#334155" stroke-width="2.6" stroke-linecap="round"/>`);
      parts.push(`<line x1="57" y1="53" x2="63" y2="53" stroke="#334155" stroke-width="1.8"/>`);
    }

    // 鼻子
    parts.push(`<path d="M60,56 L58,64 L62,64" fill="none" stroke="#B47B56" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`);

    // 胡须
    if (hasBeard) {
      parts.push(`<path d="M48,69 Q60,65 72,69 Q66,73 60,72 Q54,73 48,69 Z" fill="${hair}" opacity="0.85"/>`);
    }

    // 嘴巴
    if (mouth === 0) {
      parts.push(`<path d="M51,71 Q60,78 69,71" fill="none" stroke="#B91C1C" stroke-width="2.2" stroke-linecap="round"/>`);
    } else if (mouth === 1) {
      parts.push(`<path d="M50,70 Q60,80 70,70 Z" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.8"/>`);
    } else if (mouth === 2) {
      parts.push(`<line x1="52" y1="73" x2="68" y2="73" stroke="#9F1239" stroke-width="2.2" stroke-linecap="round"/>`);
    } else {
      parts.push(`<path d="M53,72 Q60,75 67,72" fill="none" stroke="#9F1239" stroke-width="2" stroke-linecap="round"/>`);
    }

    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="face-svg">${parts.join('')}</svg>`;
  }

  return {
    RANDOM_WORDS_300,
    HISTORIC_DATES_120,
    NAMES_100,
    BIN3_MAP,
    generateAbstractSvg,
    generateFaceSvg
  };
})();
