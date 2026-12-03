// 项目整体框架方案与自绘 SVG 思维导图（后期方案敲定后可直接移除本文件与对应菜单）
window.MEMORY_PLAN_DATA = {
  version: '方案 V1.0 · 2026-12-03',
  positioning: {
    oneLiner: '竞技记忆拓宽脑力上限 + 实战记忆解决真实背诵刚需',
    audience: '面向大众：V1 先打透中小学各科高频背诵，V2 全面覆盖考研、考公及中西医专业考证。',
    loop: ['学方法（图文微课）', '练基本功（客观互动）', '建个人库（编码/宫殿）', '实战背诵（SRS复习）']
  },
  // 纯本地 SVG 思维导图，微信与弱网环境秒开、零外部依赖
  mindmapSvg: `
    <svg viewBox="0 0 860 470" width="860" height="470" xmlns="http://www.w3.org/2000/svg" style="display:block;min-width:760px;height:auto;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif">
      <defs>
        <filter id="sh" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.08"/>
        </filter>
      </defs>
      <!-- 连接线：中心到四大支柱 -->
      <path d="M160,235 C205,235 205,65 255,65" fill="none" stroke="#1E3A5F" stroke-width="2.2"/>
      <path d="M160,235 C205,235 205,180 255,180" fill="none" stroke="#D97706" stroke-width="2.2"/>
      <path d="M160,235 C205,235 205,305 255,305" fill="none" stroke="#0F766E" stroke-width="2.2"/>
      <path d="M160,235 C205,235 205,415 255,415" fill="none" stroke="#4F46E5" stroke-width="2.2"/>

      <!-- 中心根节点 -->
      <rect x="16" y="205" width="144" height="60" rx="14" fill="#1E3A5F" filter="url(#sh)"/>
      <text x="88" y="232" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="700">记忆大师平台</text>
      <text x="88" y="252" text-anchor="middle" fill="#CBD5E1" font-size="11">学 · 练 · 建 · 用闭环</text>

      <!-- 支线 1：体系图文课 -->
      <rect x="255" y="42" width="145" height="46" rx="10" fill="#EFF6FF" stroke="#1E3A5F" stroke-width="1.6"/>
      <text x="327" y="64" text-anchor="middle" fill="#1E3A5F" font-size="14" font-weight="700">一、体系图文课</text>
      <text x="327" y="80" text-anchor="middle" fill="#475569" font-size="11">图文为主 + 随堂客观测</text>
      <path d="M400,65 C430,65 430,36 462,36" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,65 C430,65 430,68 462,68" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,65 C430,65 430,100 462,100" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="462" y="22" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="39" fill="#0F172A" font-size="12">基础心法：图像联想 / 故事锁链 / 定桩法 / 记忆宫殿</text>
      <rect x="462" y="54" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="71" fill="#0F172A" font-size="12">场景专栏：免费试读 + 收费正课（后期后台随时上新）</text>
      <rect x="462" y="86" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="103" fill="#0F172A" font-size="12">学练绑定：每节挂客观单选题/填空，不做纯自评翻卡</text>

      <!-- 支线 2：竞技记忆 -->
      <rect x="255" y="157" width="145" height="46" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
      <text x="327" y="179" text-anchor="middle" fill="#B45309" font-size="14" font-weight="700">二、竞技记忆(10项)</text>
      <text x="327" y="195" text-anchor="middle" fill="#92400E" font-size="11">对标世界脑力锦标赛</text>
      <path d="M400,180 C430,180 430,148 462,148" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,180 C430,180 430,180 462,180" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,180 C430,180 430,212 462,212" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="462" y="134" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#FCD34D"/>
      <text x="474" y="151" fill="#0F172A" font-size="12">V1 已开放4项：快速数字 / 快速扑克 / 随机词语 / 听记数字</text>
      <rect x="462" y="166" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="183" fill="#0F172A" font-size="12">V2 补齐6项：马拉松数字/扑克 · 二进制 · 图形 · 人名 · 历史</text>
      <rect x="462" y="198" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="215" fill="#0F172A" font-size="12">个人工具联动：00-99数字编码 / 52扑克编码 / 记忆宫殿</text>

      <!-- 支线 3：实战背诵 -->
      <rect x="255" y="282" width="145" height="46" rx="10" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.6"/>
      <text x="327" y="304" text-anchor="middle" fill="#0F766E" font-size="14" font-weight="700">三、实战背诵馆</text>
      <text x="327" y="320" text-anchor="middle" fill="#115E59" font-size="11">拆解图文 + 客观测 + SRS</text>
      <path d="M400,305 C430,305 430,270 462,270" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,305 C430,305 430,304 462,304" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,305 C430,305 430,338 462,338" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="462" y="256" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#5EEAD4"/>
      <text x="474" y="273" fill="#0F172A" font-size="12">V1 中小学馆：语文古诗文实词 / 英语高频词 / 史地政生</text>
      <rect x="462" y="290" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="307" fill="#0F172A" font-size="12">V2 成人考证：考研(政英专) / 考公(常识申论)</text>
      <rect x="462" y="324" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="474" y="341" fill="#0F172A" font-size="12">V2 医学专题：中医(中药/方剂/经络) + 西医(解剖/药理)</text>

      <!-- 支线 4：后台与演进 -->
      <rect x="255" y="392" width="145" height="46" rx="10" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.6"/>
      <text x="327" y="414" text-anchor="middle" fill="#4338CA" font-size="14" font-weight="700">四、传课与商业演进</text>
      <text x="327" y="430" text-anchor="middle" fill="#4F46E5" font-size="11">内容与外壳完全解耦</text>
      <path d="M400,415 C430,415 430,396 462,396" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M400,415 C430,415 430,432 462,432" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="462" y="382" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#C7D2FE"/>
      <text x="474" y="399" fill="#0F172A" font-size="12">内容生产：电脑端 admin.html 写图文课 + Excel/CSV 批量导入</text>
      <rect x="462" y="418" width="380" height="26" rx="6" fill="#FFFFFF" stroke="#C7D2FE"/>
      <text x="474" y="435" fill="#0F172A" font-size="12">三步演进：独立网站验证 → 微信小程序收费 → 独立手机App</text>
    </svg>
  `,
  dualTrack: [
    {
      name: '竞技记忆（拓脑力上限）',
      badge: '对标 WMC 10 项',
      points: [
        'V1 已可练（4项）：快速数字、快速扑克、随机词语、听记数字，严格“记忆/回忆分离 + 客观评分”。',
        'V2 补齐（6项）：马拉松数字、马拉松扑克、二进制数字、抽象图形、人名与头像、虚拟历史事件。',
        '核心工具：00–99 数字编码、52 张扑克编码、个人记忆宫殿，均支持用户自定义修改并自动联动出题。'
      ]
    },
    {
      name: '实战记忆（真落地变现）',
      badge: '先中小学 · 后考证',
      points: [
        'V1 中小学馆：聚焦语文古诗文/文言实词、中小学英语高频词、历史年代，后续扩展道法/地理/生物。',
        'V2 成人考证馆：考研（政治/英语/专业课）、考公（常识/法律/申论）、中医（中药/方剂/经络）、西医（解剖/药理）。',
        '统一标准卡片：原文 → 记忆法图文拆解 → 客观小测（选择/填空，拒绝翻卡自评）→ 艾宾浩斯 SRS 间隔复习。'
      ]
    }
  ],
  roadmap: [
    {
      phase: '阶段 1（当前）',
      title: '独立网站打磨内容框架',
      desc: '用纯静态链接随时微信查看与转发；跑顺课程、竞技 4 项、中小学样板与电脑端图文/CSV 导题流程。'
    },
    {
      phase: '阶段 2（内容成型）',
      title: '补齐竞技 10 项 + 扩充中小学与考证库',
      desc: '通过 Excel 批量灌入中小学必背真内容，补齐其余 6 项竞技，启动成人考证（考研/考公/中西医）专题。'
    },
    {
      phase: '阶段 3（商业变现）',
      title: '无痛转微信小程序 / 独立 App',
      desc: '数据与核心引擎 100% 复用；办个体户执照开通微信支付（安卓直付 + iOS 官方 15% 虚拟支付或兑换码过渡）。'
    }
  ],
  decisions: [
    '产品正式名称（目前暂称「记忆大师」，需要定一个好记且过审无风险的名字）。',
    'V1 中小学实战首期内容边界：先打透哪几个学段与科目（例如：小学必背古诗 75 首 + 初中核心英语词 + 初中历史大事年表）？',
    '收费模式设计：单专栏买断 vs 全站年费 VIP，定价梯度大概定在什么区间？',
    '激励与传播：是否需要加入“战绩分享海报 / 21天打卡 / 好友挑战”帮助微信裂变？'
  ]
};
