// 课程体系数据：按「人生轨迹」组织（底层心法 → 小学/初中/高中 → 大学 → 考研/考公 → 职业考证 → 助记定制）
window.MEMORY_COURSES_DATA = {
  stages: [
    {
      key: 'method',
      group: '通用底座',
      title: '记忆法底层心法',
      sub: '所有阶段通用的图像、定桩与记忆宫殿核心原理',
      icon: 'book',
      fullWidth: true,
      subjects: [
        { key: 'method_core', name: '零基础入门心法', sub: '联想 · 编码 · 宫殿' }
      ]
    },
    {
      key: 'primary',
      group: '学科成长 · 中小学',
      title: '小学阶段',
      sub: '古诗词 · 英语单词 · 道法',
      icon: 'grad',
      subjects: [
        { key: 'p_chinese', name: '语文古诗词', sub: '小学必背古诗与日积月累' },
        { key: 'p_english', name: '英语单词', sub: '小学核心分级词汇' },
        { key: 'p_morality', name: '道德与法治', sub: '高频必背要点' }
      ]
    },
    {
      key: 'junior',
      group: '学科成长 · 中小学',
      title: '初中阶段',
      sub: '语英 · 政史地生化',
      icon: 'grad',
      subjects: [
        { key: 'j_chinese', name: '语文古诗词', sub: '必背古诗文与文言实词' },
        { key: 'j_english', name: '英语单词', sub: '中考核心高频词汇' },
        { key: 'j_politics', name: '政治（道法）', sub: '核心考点与大题模板' },
        { key: 'j_history', name: '历史', sub: '时间轴与重大事件' },
        { key: 'j_geography', name: '地理', sub: '区域特征与必背图谱' },
        { key: 'j_biology', name: '生物', sub: '概念机制与实验要点' },
        { key: 'j_chemistry', name: '化学', sub: '元素化合价与方程式' }
      ]
    },
    {
      key: 'senior',
      group: '学科成长 · 中小学',
      title: '高中阶段',
      sub: '语英 · 政史地生化',
      icon: 'grad',
      subjects: [
        { key: 's_chinese', name: '语文古诗词', sub: '高考必背篇目与实词' },
        { key: 's_english', name: '英语单词', sub: '高考 3500 核心词' },
        { key: 's_politics', name: '政治', sub: '必修选修核心原理' },
        { key: 's_history', name: '历史', sub: '中外通史与阶段特征' },
        { key: 's_geography', name: '地理', sub: '自然人文地理规律' },
        { key: 's_biology', name: '生物', sub: '分子遗传与稳态调节' },
        { key: 's_chemistry', name: '化学', sub: '有机无机反应规律' }
      ]
    },
    {
      key: 'college',
      group: '大学与深造',
      title: '大学阶段',
      sub: '专业课 · 四六级 · 教资',
      icon: 'globe',
      subjects: [
        { key: 'c_major', name: '大学专业课背记', sub: '期末突击与专业核心课' },
        { key: 'c_cet', name: '四六级单词', sub: 'CET-4 / CET-6 高频词' },
        { key: 'c_teacher', name: '教师资格证', sub: '科一科二简答与材料题' }
      ]
    },
    {
      key: 'kaoyan',
      group: '大学与深造',
      title: '考研深造',
      sub: '考研词 · 政治 · 专业课',
      icon: 'target',
      subjects: [
        { key: 'ky_english', name: '考研单词', sub: '考研 5500 核心词' },
        { key: 'ky_politics', name: '考研政治', sub: '马原史纲思修与肖四肖八' },
        { key: 'ky_major', name: '考研专业课', sub: '高分框架与名词解释' }
      ]
    },
    {
      key: 'kaogong',
      group: '公考与职业考证',
      title: '考公 / 事业编',
      sub: '常识 · 公基 · 申论',
      icon: 'clock',
      subjects: [
        { key: 'kg_common', name: '行测常识 / 公基', sub: '时政法律文史科技速记' },
        { key: 'kg_law', name: '法律条文', sub: '宪法民法行政法高频考点' },
        { key: 'kg_shenlun', name: '申论金句素材', sub: '万能案例与高分金句' }
      ]
    },
    {
      key: 'certs',
      group: '公考与职业考证',
      title: '各类职业考证',
      sub: '中西医 · 财会 · 法考等',
      icon: 'leaf',
      subjects: [
        { key: 'cert_tcm', name: '中医执业 / 师承', sub: '中药功效 · 方剂 · 经络' },
        { key: 'cert_wm', name: '西医执业 / 护理', sub: '解剖 · 药理 · 病理机制' },
        { key: 'cert_law_fin', name: '法考 / 财会金融', sub: '法条法理 · 准则公式' },
        { key: 'cert_other', name: '建工 / 行业证书', sub: '一建二建及各类职业资格' }
      ]
    },
    {
      key: 'custom',
      group: '专属服务',
      title: '课程内容助记定制',
      sub: '上传你的专业书、考纲或资料，定制专属记忆拆解方案与题库',
      icon: 'plus',
      fullWidth: true,
      isCustomEntry: true,
      subjects: []
    }
  ],
  courses: [
    {
      id: 'course_basic_01',
      stageKey: 'method',
      subjectKey: 'method_core',
      track: 'method',
      category: '入门心法',
      title: '记忆法零基础入门：从死记硬背到图像记忆',
      subtitle: '3 节图文微课掌握联想出图、数字编码与记忆宫殿核心原理',
      tags: ['免费入门', '图文+随堂测'],
      priceYuan: 0,
      status: 'published',
      sortOrder: 1
    },
    {
      id: 'course_k12_chinese',
      stageKey: 'primary',
      subjectKey: 'p_chinese',
      track: 'k12',
      category: '小学语文古诗词',
      title: '小学必背古诗文图像拆解专栏',
      subtitle: '把难背的古诗转化为连续镜头画面，告别背完就忘',
      tags: ['小学', '第1节试读'],
      priceYuan: 49,
      status: 'published',
      sortOrder: 2
    },
    {
      id: 'course_k12_english',
      stageKey: 'junior',
      subjectKey: 'j_english',
      track: 'k12',
      category: '初中英语单词',
      title: '初中核心单词记忆法实战课',
      subtitle: '词根词缀 + 谐音画面 + 拼写锚点，一节课打通单词记忆底层逻辑',
      tags: ['初中', '第1节试读'],
      priceYuan: 59,
      status: 'published',
      sortOrder: 3
    }
  ],
  lessons: [
    {
      id: 'lesson_b1_1',
      courseId: 'course_basic_01',
      order: 1,
      title: '第 1 讲：为什么大脑记不住文字，却忘不掉画面？',
      isFree: true,
      blocks: [
        {
          type: 'text',
          content: '人类大脑演化了几百万年，对“图像、空间位置、夸张动作”的记忆效率远高于抽象符号。死记硬背之所以痛苦，是因为你在强迫大脑用不擅长的方式反复刷文字。'
        },
        {
          type: 'tip',
          content: '图像联想四原则：1. 画面要具体（别想“交通工具”，想“红色消防车”）；2. 切合生活场景与已有经验；3. 要有清晰的动态交互；4. 调动多感官（声音、色彩、空间感）。'
        },
        {
          type: 'text',
          content: '例如记住“蒲公英 — 消防车”两个无关词：想象消防车高压水枪喷出的不是水，而是漫天飞舞的白色蒲公英，把整条街下成了雪。只需 3 秒，大脑就能锁死这组联系。'
        }
      ],
      quiz: [
        {
          prompt: '在记忆法中，让两个无关词汇形成牢固联系最关键的是？',
          options: [
            '把两个词在草稿纸上抄写二十遍',
            '把词汇转化为具体图像并结合生活场景建立清晰的动态交互画面',
            '大声朗读直到舌头打结',
            '按拼音首字母死背顺序'
          ],
          answerIndex: 1,
          explanation: '大脑对具体图像、生活经验联结与动态交互画面最敏感，静态机械重复效率最低。'
        }
      ]
    },
    {
      id: 'lesson_b1_2',
      courseId: 'course_basic_01',
      order: 2,
      title: '第 2 讲：00–99 数字编码，把抽象数字变成具体图像',
      isFree: true,
      blocks: [
        {
          type: 'text',
          content: '无论是世界脑力锦标赛的随机数字，还是中小学的历史年代、化学原子量，第一步都是把 00–99 两位数固定成自己熟悉的具体图像。'
        },
        {
          type: 'tip',
          content: '操作建议：先去「竞技 → 编码库」浏览默认编码，把不顺手的 10~20 个改成你自己第一反应想到的词，然后每天花 2 分钟做快速数字训练，3 天就能形成条件反射。'
        }
      ],
      quiz: [
        {
          prompt: '建立 00–99 数字编码表时，最合理的做法是？',
          options: [
            '必须一字不差背别人的表，绝对不能改',
            '以一套成熟编码为基础，把不顺手的词改成自己最熟悉的画面',
            '每次记忆时临时现编一套新编码',
            '只背 0 到 9 就够了，两位数没必要'
          ],
          answerIndex: 1,
          explanation: '编码一旦固定就不要频繁变动，但初期微调成自己最顺手的画面能大幅提速。'
        }
      ]
    },
    {
      id: 'lesson_b1_3',
      courseId: 'course_basic_01',
      order: 3,
      title: '第 3 讲：3 分钟建好你的第一座记忆宫殿',
      isFree: true,
      blocks: [
        {
          type: 'text',
          content: '记忆宫殿（地点桩法）是把“你极度熟悉的空间路线”当作衣架，把要背的知识点按顺序挂在每一个具体物体（桩点）上。回忆时只要在脑中沿着路线走一遍，知识点就会按顺序蹦出来。'
        },
        {
          type: 'tip',
          content: '选桩三原则：1. 路线顺时针或单向不交叉；2. 桩点之间距离拉开、互不雷同；3. 优先选自己每天都会经过的家、教室或上学路线。'
        }
      ],
      quiz: [
        {
          prompt: '搭建记忆宫殿路线时，以下哪项容易导致回忆错乱？',
          options: [
            '按进门后的顺时针顺序依次选桩',
            '桩点之间选太相似的物体（比如连续选 5 把一模一样的椅子）',
            '每个桩点只挂 1 组核心信息画面',
            '优先选用自己非常熟悉的客厅路线'
          ],
          answerIndex: 1,
          explanation: '高度雷同的桩点缺乏视觉区分度，回忆时极易串位。'
        }
      ]
    },
    {
      id: 'lesson_k12_cn_1',
      courseId: 'course_k12_chinese',
      order: 1,
      title: '试读：用“场景定桩法” 2 分钟倒背如流《望庐山瀑布》',
      isFree: true,
      blocks: [
        {
          type: 'text',
          content: '背古诗最怕背完上下句串行。把四句诗拆成 4 个连续镜头：1. 太阳照香炉冒紫烟 → 2. 远处瀑布挂在山前 → 3. 垂直冲下三千尺 → 4. 仿佛银河从九天掉下来。'
        },
        {
          type: 'tip',
          content: '关键动作：只抓每句 2 个视觉锚点（日+紫烟 / 遥看+前川 / 飞流+三千尺 / 疑银河+九天），不要逐字死背，画面一出来诗句自然带出。'
        }
      ],
      quiz: [
        {
          prompt: '用图像记忆法背诵古诗时，首要步骤是？',
          options: [
            '先默写十遍再理解意思',
            '提取每句诗的核心视觉画面并按镜头顺序串联',
            '把古诗翻译成英文',
            '打乱诗句顺序背'
          ],
          answerIndex: 1,
          explanation: '先抓视觉锚点建立连贯镜头，能从根源避免串句和漏句。'
        }
      ]
    },
    {
      id: 'lesson_k12_cn_2',
      courseId: 'course_k12_chinese',
      order: 2,
      title: '正课：长篇文言文如何切分“记忆宫殿桩点”？（专栏解锁）',
      isFree: false,
      blocks: [
        {
          type: 'text',
          content: '面对《岳阳楼记》《出师表》这类长文，直接硬背极易中途卡壳。正确做法是先按段落逻辑画“路线图”，每 2~3 句对应记忆宫殿里的 1 个地点桩。'
        },
        {
          type: 'tip',
          content: '实操口诀：先搭骨架（每段首句挂桩）→ 再填血肉（句中实词图像化）→ 最后结合 SRS 间隔复习（第 1、2、4、7 天各过一遍），一学期不忘。'
        }
      ],
      quiz: []
    },
    {
      id: 'lesson_k12_en_1',
      courseId: 'course_k12_english',
      order: 1,
      title: '试读：单词不再字母拼读，用“词根 + 谐音画面”一次记牢',
      isFree: true,
      blocks: [
        {
          type: 'text',
          content: '例如 pest（害虫）：谐音“拍死它”，想象看到一只大害虫举起苍蝇拍大喊“拍死它（pest）”。再比如 hesitate（犹豫）：he（他）+ sit（坐）+ ate（吃）→ 他坐着吃个不停，一直在犹豫要不要出发。'
        },
        {
          type: 'tip',
          content: '注意：谐音法用来记意思，熟词拆解法用来记拼写；高年级和长单词要逐步过渡到“词根词缀法”，效率更高。'
        }
      ],
      quiz: [
        {
          prompt: '用熟词拆解法记 hesitate（犹豫）时，拆成了哪三部分？',
          options: ['he + sit + ate', 'her + site + at', 'he + state + it', 'has + it + ate'],
          answerIndex: 0,
          explanation: 'he（他）+ sit（坐）+ ate（吃），既锁住准确拼写又锁住中文含义。'
        }
      ]
    },
    {
      id: 'lesson_k12_en_2',
      courseId: 'course_k12_english',
      order: 2,
      title: '正课：初中到高中高频词根 30 组批量记忆法（专栏解锁）',
      isFree: false,
      blocks: [
        {
          type: 'text',
          content: '掌握一个词根等于同时记住一串单词。比如 vis / vid = 看：visit（去看→拜访）、visible（看得见的）、television（远距离看→电视）、advise（提前看到并提醒→建议）。'
        }
      ],
      quiz: []
    }
  ]
};

// 自动合并《学科记忆法全套实战课（11 大模块）》至「记忆法底层心法」首位
if (window.MEMORY_SUBJECT_METHOD_COURSE) {
  const sm = window.MEMORY_SUBJECT_METHOD_COURSE;
  if (sm.course && !window.MEMORY_COURSES_DATA.courses.some((c) => c.id === sm.course.id)) {
    window.MEMORY_COURSES_DATA.courses.unshift(sm.course);
  }
  if (Array.isArray(sm.lessons)) {
    window.MEMORY_COURSES_DATA.lessons = sm.lessons.concat(window.MEMORY_COURSES_DATA.lessons);
  }
}
