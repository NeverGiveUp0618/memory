// 千桩记忆大楼 · 第一层（10 房间 × 10 桩 = 100 桩，原创写实实景互动版）
window.MEMORY_PALACE_F1 = {
  id: 'ai_floor_1',
  name: '千桩记忆大楼 · 第一层（100 桩）',
  routeHint: '顺时针行走：客厅 → 阳台 → 书房 → 主卧 → 卫生间 → 次卧 → 儿童房 → 洗漱室 → 餐厅 → 厨房',
  rooms: [
    {
      id: 'f1_r01',
      index: 1,
      name: '客厅',
      range: '001–010',
      img: './img/palace/f1_r01.webp',
      loci: [
        { num: 1, globalNum: '001', spot: '坐垫', x: 13, y: 80 },
        { num: 2, globalNum: '002', spot: '小熊', x: 14, y: 63 },
        { num: 3, globalNum: '003', spot: '绿树', x: 25, y: 45 },
        { num: 4, globalNum: '004', spot: '台灯', x: 34, y: 53 },
        { num: 5, globalNum: '005', spot: '沙发', x: 55, y: 62 },
        { num: 6, globalNum: '006', spot: '木桌', x: 60, y: 77 },
        { num: 7, globalNum: '007', spot: '铁质吊灯', x: 65, y: 20 },
        { num: 8, globalNum: '008', spot: '挂画', x: 88, y: 31 },
        { num: 9, globalNum: '009', spot: '壁炉', x: 88, y: 63 },
        { num: 10, globalNum: '010', spot: '盆栽', x: 94, y: 76 }
      ]
    },
    {
      id: 'f1_r02',
      index: 2,
      name: '阳台',
      range: '011–020',
      img: './img/palace/f1_r02.webp',
      loci: [
        { num: 1, globalNum: '011', spot: '青石板', x: 56, y: 82 },
        { num: 2, globalNum: '012', spot: '木地板', x: 22, y: 88 },
        { num: 3, globalNum: '013', spot: '椅子', x: 19, y: 66 },
        { num: 4, globalNum: '014', spot: '布伞', x: 33, y: 20 },
        { num: 5, globalNum: '015', spot: '路灯', x: 58, y: 10 },
        { num: 6, globalNum: '016', spot: '合欢树', x: 66, y: 28 },
        { num: 7, globalNum: '017', spot: '绿草地', x: 70, y: 66 },
        { num: 8, globalNum: '018', spot: '木栏杆', x: 94, y: 46 },
        { num: 9, globalNum: '019', spot: '大缸', x: 87, y: 70 },
        { num: 10, globalNum: '020', spot: '红花', x: 87, y: 42 }
      ]
    },
    {
      id: 'f1_r03',
      index: 3,
      name: '书房',
      range: '021–030',
      img: './img/palace/f1_r03.webp',
      loci: [
        { num: 1, globalNum: '021', spot: '椅子', x: 23, y: 72 },
        { num: 2, globalNum: '022', spot: '书', x: 47, y: 61 },
        { num: 3, globalNum: '023', spot: '台灯', x: 8, y: 50 },
        { num: 4, globalNum: '024', spot: '欧式吊灯', x: 50, y: 10 },
        { num: 5, globalNum: '025', spot: '罐子', x: 35, y: 46 },
        { num: 6, globalNum: '026', spot: '玻璃', x: 5, y: 25 },
        { num: 7, globalNum: '027', spot: '冠军杯', x: 65, y: 54 },
        { num: 8, globalNum: '028', spot: '地毯', x: 50, y: 92 },
        { num: 9, globalNum: '029', spot: '老式电话', x: 38, y: 60 },
        { num: 10, globalNum: '030', spot: '桌子', x: 52, y: 72 }
      ]
    },
    {
      id: 'f1_r04',
      index: 4,
      name: '主卧',
      range: '031–040',
      img: './img/palace/f1_r04.webp',
      loci: [
        { num: 1, globalNum: '031', spot: '灯罩', x: 5, y: 56 },
        { num: 2, globalNum: '032', spot: '雕像', x: 6, y: 74 },
        { num: 3, globalNum: '033', spot: '枕头', x: 18, y: 63 },
        { num: 4, globalNum: '034', spot: '靠椅', x: 35, y: 55 },
        { num: 5, globalNum: '035', spot: '玻璃墙', x: 50, y: 45 },
        { num: 6, globalNum: '036', spot: '吊灯', x: 50, y: 15 },
        { num: 7, globalNum: '037', spot: '挂画', x: 91, y: 38 },
        { num: 8, globalNum: '038', spot: '艺术品', x: 83, y: 56 },
        { num: 9, globalNum: '039', spot: '床前凳', x: 58, y: 77 },
        { num: 10, globalNum: '040', spot: '鲜花', x: 79, y: 48 }
      ]
    },
    {
      id: 'f1_r05',
      index: 5,
      name: '卫生间',
      range: '041–050',
      img: './img/palace/f1_r05.webp',
      loci: [
        { num: 1, globalNum: '041', spot: '水龙头', x: 5, y: 59 },
        { num: 2, globalNum: '042', spot: '白花', x: 18, y: 44 },
        { num: 3, globalNum: '043', spot: '壁灯', x: 11, y: 31 },
        { num: 4, globalNum: '044', spot: '玻璃', x: 20, y: 25 },
        { num: 5, globalNum: '045', spot: '吊灯', x: 51, y: 16 },
        { num: 6, globalNum: '046', spot: '窗户', x: 51, y: 42 },
        { num: 7, globalNum: '047', spot: '浴池', x: 51, y: 68 },
        { num: 8, globalNum: '048', spot: '毛巾', x: 90, y: 52 },
        { num: 9, globalNum: '049', spot: '毛巾架', x: 70, y: 48 },
        { num: 10, globalNum: '050', spot: '马桶', x: 88, y: 84 }
      ]
    },
    {
      id: 'f1_r06',
      index: 6,
      name: '次卧',
      range: '051–060',
      img: './img/palace/f1_r06.webp',
      loci: [
        { num: 1, globalNum: '051', spot: '门把手', x: 38, y: 54 },
        { num: 2, globalNum: '052', spot: '花瓶', x: 6, y: 66 },
        { num: 3, globalNum: '053', spot: '窗帘', x: 15, y: 38 },
        { num: 4, globalNum: '054', spot: '铜鹤', x: 25, y: 34 },
        { num: 5, globalNum: '055', spot: '白花', x: 25, y: 48 },
        { num: 6, globalNum: '056', spot: '枕头', x: 80, y: 65 },
        { num: 7, globalNum: '057', spot: '毛绒灯罩', x: 93, y: 48 },
        { num: 8, globalNum: '058', spot: '相框', x: 93, y: 75 },
        { num: 9, globalNum: '059', spot: '床头柜', x: 88, y: 84 },
        { num: 10, globalNum: '060', spot: '木墙', x: 86, y: 26 }
      ]
    },
    {
      id: 'f1_r07',
      index: 7,
      name: '儿童房',
      range: '061–070',
      img: './img/palace/f1_r07.webp',
      loci: [
        { num: 1, globalNum: '061', spot: '竹篮', x: 5, y: 86 },
        { num: 2, globalNum: '062', spot: '椅子', x: 23, y: 67 },
        { num: 3, globalNum: '063', spot: '台灯', x: 6, y: 42 },
        { num: 4, globalNum: '064', spot: '挂钟', x: 5, y: 7 },
        { num: 5, globalNum: '065', spot: '蚊帐', x: 75, y: 28 },
        { num: 6, globalNum: '066', spot: '玩具熊', x: 73, y: 54 },
        { num: 7, globalNum: '067', spot: '镜子', x: 95, y: 28 },
        { num: 8, globalNum: '068', spot: '花瓶', x: 95, y: 44 },
        { num: 9, globalNum: '069', spot: '裙子', x: 84, y: 74 },
        { num: 10, globalNum: '070', spot: '丝带', x: 61, y: 52 }
      ]
    },
    {
      id: 'f1_r08',
      index: 8,
      name: '洗漱室',
      range: '071–080',
      img: './img/palace/f1_r08.webp',
      loci: [
        { num: 1, globalNum: '071', spot: '洗脸池', x: 18, y: 70 },
        { num: 2, globalNum: '072', spot: '石膏像', x: 5, y: 66 },
        { num: 3, globalNum: '073', spot: '鲜花', x: 23, y: 56 },
        { num: 4, globalNum: '074', spot: '壁灯', x: 17, y: 26 },
        { num: 5, globalNum: '075', spot: '孔雀图', x: 49, y: 40 },
        { num: 6, globalNum: '076', spot: '吊灯', x: 50, y: 12 },
        { num: 7, globalNum: '077', spot: '镜子', x: 9, y: 28 },
        { num: 8, globalNum: '078', spot: '毛巾', x: 47, y: 77 },
        { num: 9, globalNum: '079', spot: '酒瓶', x: 73, y: 73 },
        { num: 10, globalNum: '080', spot: '椅子', x: 84, y: 82 }
      ]
    },
    {
      id: 'f1_r09',
      index: 9,
      name: '餐厅',
      range: '081–090',
      img: './img/palace/f1_r09.webp',
      loci: [
        { num: 1, globalNum: '081', spot: '门', x: 5, y: 56 },
        { num: 2, globalNum: '082', spot: '火焰', x: 25, y: 81 },
        { num: 3, globalNum: '083', spot: '盆栽', x: 17, y: 47 },
        { num: 4, globalNum: '084', spot: '镜子', x: 26, y: 34 },
        { num: 5, globalNum: '085', spot: '书橱', x: 48, y: 46 },
        { num: 6, globalNum: '086', spot: '相框', x: 76, y: 47 },
        { num: 7, globalNum: '087', spot: '壁灯', x: 82, y: 28 },
        { num: 8, globalNum: '088', spot: '椅子', x: 86, y: 88 },
        { num: 9, globalNum: '089', spot: '桌子', x: 72, y: 78 },
        { num: 10, globalNum: '090', spot: '花瓶', x: 61, y: 68 }
      ]
    },
    {
      id: 'f1_r10',
      index: 10,
      name: '厨房',
      range: '091–100',
      img: './img/palace/f1_r10.webp',
      loci: [
        { num: 1, globalNum: '091', spot: '抽屉', x: 11, y: 88 },
        { num: 2, globalNum: '092', spot: '案板', x: 6, y: 74 },
        { num: 3, globalNum: '093', spot: '水壶', x: 6, y: 59 },
        { num: 4, globalNum: '094', spot: '菜谱', x: 26, y: 58 },
        { num: 5, globalNum: '095', spot: '门', x: 50, y: 48 },
        { num: 6, globalNum: '096', spot: '香蕉', x: 68, y: 26 },
        { num: 7, globalNum: '097', spot: '瓷鹅', x: 95, y: 56 },
        { num: 8, globalNum: '098', spot: '水龙头', x: 83, y: 51 },
        { num: 9, globalNum: '099', spot: '碗', x: 92, y: 28 },
        { num: 10, globalNum: '100', spot: '烤箱', x: 79, y: 82 }
      ]
    }
  ]
};
