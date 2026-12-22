(() => {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  Data
   * ------------------------------------------------------------------ */
  const DEFAULT_VIDEOS = {
    arms: {
      bvid: 'BV1psW465EUY',
      title: '手臂塑形 · 轻哑铃',
      owner: 'Eleni Fit',
      minutes: 10,
      cover: 'covers/arms.jpg',
      desc: '全程站立、低冲击的普拉提风格；新手先用 500 ml–1 L 水瓶，别急着上 2 kg。',
      tags: ['无跳跃', '站姿', '轻哑铃'],
      cues: ['拿两瓶水（500 ml–1 L）', '喘了就暂停 15–30 秒', '发力呼气，不憋气']
    },
    legs: {
      bvid: 'BV15Bn469ETB',
      title: '下肢塑形 · 椅子辅助',
      owner: '帕梅拉',
      minutes: 15,
      cover: 'covers/legs.jpg',
      desc: '不用跳跃、不用大汗淋漓；需要一把椅子和一本厚书，扶稳再做。',
      tags: ['无跳跃', '椅子辅助', '新手'],
      cues: ['椅子稳住，书垫在脚下', '膝盖不舒服就减小幅度', '能说话就行']
    },
    yoga: {
      bvid: 'BV1W85XzCEkw',
      title: '全身温和力量瑜伽',
      owner: '周六野',
      minutes: 30,
      cover: 'covers/yoga.jpg',
      desc: '无器械、无跳跃、新手友好；第 1–2 周只跟 15–20 分钟，别硬撑到 30 分钟。',
      tags: ['无跳跃', '无器械', '温和力量'],
      cues: ['第 1–2 周只跟 15–20 分钟', '喘了就停下来', '动作慢一点更好']
    },
    walk: {
      bvid: 'BV1VQG7zREy8',
      title: '低强度走路有氧',
      owner: 'MIZI',
      minutes: 33,
      cover: 'covers/walk.jpg',
      desc: '无跳跃、无深蹲、无弓步，适合饭后轻走；饭后等 30–50 分钟再开始，前两周只做 10–20 分钟。',
      tags: ['无跳跃', '低强度', '饭后走'],
      cues: ['饭后 30–50 分钟再练', '先跟 10–15 分钟', '不要追求暴汗']
    },
    baduanjin: {
      bvid: 'BV1Hu4y1v7sL',
      title: '八段锦 · 呼吸与恢复',
      owner: '周六野',
      minutes: 13,
      cover: 'covers/baduanjin.jpg',
      desc: '动作慢、带呼吸指导，适合恢复日或不想动的时候；做不到位的动作就小幅度。',
      tags: ['低强度', '呼吸引导', '恢复日'],
      cues: ['动作慢，不憋气', '累了就停，站坐都行', '当作最低任务']
    },
    back: {
      bvid: 'BV1NU411S74F',
      title: '体态 · 背我回天堂',
      owner: '帕梅拉',
      minutes: 10,
      cover: 'covers/back.jpg',
      desc: '脊柱灵活性与背部舒展，适合久坐、低头后放松；在垫子或床上做都可以。',
      tags: ['体态', '拉伸', '久坐舒缓'],
      cues: ['垫子或床上做', '不追求幅度', '腰不舒服就停']
    },
    stretch: {
      bvid: 'BV1Do4y1H725',
      title: '睡前拉伸 · 灵活瑜伽',
      owner: '帕梅拉',
      minutes: 12,
      cover: 'covers/stretch.jpg',
      desc: '全身拉伸，适合睡前或久坐后；做完可以直接洗漱睡觉。',
      tags: ['拉伸', '睡前', '久坐舒缓'],
      cues: ['呼吸慢下来', '不追求柔韧极限', '做完就睡']
    },
    barre: {
      bvid: 'BV1pdgP6mESk',
      title: '备选 · 芭杆普拉提',
      owner: '周六野',
      minutes: 18,
      cover: 'covers/barre.jpg',
      desc: '椅子辅助、低冲击无跑跳；想换动作时替代周四的腿日，或当作臀腿加练。',
      tags: ['无跳跃', '椅子辅助', '备选'],
      cues: ['扶稳椅子', '膝盖不适就减小幅度', '当作腿日替代']
    },
    fb0: {
      bvid: 'BV1VMF5z5Ee2',
      title: '全身哑铃 · 初阶 10 分钟',
      owner: '游书庭',
      minutes: 10,
      cover: 'covers/fb0.jpg',
      desc: '第 1 周入门用：30 秒做、10 秒休，无跳跃、不伤膝。用 2 kg 即可，先跟完一轮，最多两轮。',
      tags: ['无跳跃', '全身', '入门'],
      cues: ['2 kg 哑铃，动作慢一点', '先做 1 轮，状态好再做第 2 轮', '能说短句，不追求力竭']
    },
    fbA: {
      bvid: 'BV1UmXQBdEaR',
      title: '全身哑铃 · 力量 A',
      owner: 'Valerie Logan',
      minutes: 20,
      cover: 'covers/fbA.jpg',
      desc: '20 分钟全身哑铃，无跳跃、无重复，含热身和放松；参考重量 4 kg，你用 2 kg 即可。',
      tags: ['无跳跃', '全身力量', '含热身'],
      cues: ['2 kg 哑铃，先做 2 组', '动作慢、控制住，别甩', '第 4 周减量：少做 1 组']
    },
    fbB: {
      bvid: 'BV1yUcvz8Eox',
      title: '全身哑铃 · 力量 B',
      owner: 'MonikaFit',
      minutes: 20,
      cover: 'covers/fbB.jpg',
      desc: '全程站立、低冲击、无重复的全身塑形；UP 主用 2.5 kg，你用 2 kg 正好。',
      tags: ['站姿', '低冲击', '全身塑形'],
      cues: ['2 kg 哑铃', '全程站立、少量空间', '保持能说短句']
    },
    upper: {
      bvid: 'BV1HiEE6KEcn',
      title: '上肢哑铃 · 体态与肩背',
      owner: 'Bigsis',
      minutes: 25,
      cover: 'covers/upper.jpg',
      desc: '上肢哑铃训练，兼顾肩背和圆肩驼背；第 2 周先跟 15–20 分钟，第 3 周再跟完。',
      tags: ['上肢', '体态', '哑铃'],
      cues: ['2 kg 哑铃', '第 1 次先跟 15 分钟', '肩颈放松，不耸肩']
    },
    lower: {
      bvid: 'BV1rgrXBDESQ',
      title: '臀腿哑铃 · 下肢力量',
      owner: 'ALEX',
      minutes: 20,
      cover: 'covers/lower.jpg',
      desc: '哑铃臀腿跟练，新手到进阶都能做；2 kg 较轻，重点放在慢速、停顿和动作标准。',
      tags: ['臀腿', '哑铃', '新手友好'],
      cues: ['2 kg 哑铃', '下蹲慢一点，膝盖不内扣', '每动作 2 组起步']
    },
    cardio: {
      bvid: 'BV1kts5zoErK',
      title: '站立有氧 · 中等强度',
      owner: 'Eleni Fit',
      minutes: 30,
      cover: 'covers/cardio.jpg',
      desc: '无跳跃、全程站立的燃脂有氧；第 1 周先跟 15–20 分钟，之后逐步加到 25–30 分钟。',
      tags: ['无跳跃', '站姿', '中等强度'],
      cues: ['第 1 周跟 15–20 分钟', '能说短句，咽干就停', '第 3 周可加 2 段 30 秒快走']
    }
  };

  const DEFAULT_DAY_PLAN = [
    { day: 1, key: 'fb0', note: '2 kg；1–2 轮' },
    { day: 2, key: 'cardio', note: '先跟 15–20 分钟' },
    { day: 3, key: 'arms', note: '2 kg；只做 1–2 组' },
    { day: 4, key: 'baduanjin', note: '慢一点，不憋气' },
    { day: 5, key: 'legs', note: '椅子辅助；2 kg 可不拿' },
    { day: 6, key: 'walk', note: '20–30 分钟' },
    { day: 7, key: 'stretch', note: '也可以直接休息' }
  ];

  const DEFAULT_WEEK_DAYS = {
    1: [
      { day: 1, key: 'fb0', note: '2 kg；1–2 轮' },
      { day: 2, key: 'cardio', note: '先跟 15–20 分钟' },
      { day: 3, key: 'arms', note: '2 kg；只做 1–2 组' },
      { day: 4, key: 'baduanjin', note: '慢一点，不憋气' },
      { day: 5, key: 'legs', note: '椅子辅助；2 kg 可不拿' },
      { day: 6, key: 'walk', note: '20–30 分钟' },
      { day: 7, key: 'stretch', note: '也可以直接休息' }
    ],
    2: [
      { day: 1, key: 'fbA', note: '2 kg；跟完，2 组' },
      { day: 2, key: 'cardio', note: '20–25 分钟' },
      { day: 3, key: 'upper', note: '2 kg；先跟 15–20 分钟' },
      { day: 4, key: 'baduanjin', note: '慢一点，不憋气' },
      { day: 5, key: 'lower', note: '2 kg；2 组，慢速' },
      { day: 6, key: 'walk', note: '25–30 分钟' },
      { day: 7, key: 'stretch', note: '也可以直接休息' }
    ],
    3: [
      { day: 1, key: 'fbB', note: '2 kg；2–3 组' },
      { day: 2, key: 'cardio', note: '25–30 分钟；可加 2×30 秒快走' },
      { day: 3, key: 'upper', note: '2 kg；跟完 25 分钟' },
      { day: 4, key: 'baduanjin', note: '慢一点，不憋气' },
      { day: 5, key: 'lower', note: '2 kg；3 组或加停顿' },
      { day: 6, key: 'walk', note: '30 分钟' },
      { day: 7, key: 'stretch', note: '也可以直接休息' }
    ],
    4: [
      { day: 1, key: 'fbA', note: '减量：少做 1 组' },
      { day: 2, key: 'cardio', note: '20 分钟' },
      { day: 3, key: 'arms', alt: 'back', note: '减量：手臂 10 分钟，或换背部拉伸' },
      { day: 4, key: 'baduanjin', note: '慢一点，不憋气' },
      { day: 5, key: 'lower', note: '减量：跟 10–15 分钟' },
      { day: 6, key: 'walk', note: '20 分钟' },
      { day: 7, key: 'stretch', note: '也可以直接休息' }
    ]
  };

  const DEFAULT_WEEK_INFO = {
    1: { range: '10–20 分钟', intensity: '3–4 / 10', focus: '适应：把动作做对', text: '先学动作，2 kg 哑铃；力量日 1–2 组，有氧 15–20 分钟。能说短句即可。' },
    2: { range: '15–25 分钟', intensity: '4–5 / 10', focus: '稳定：把时长跟完', text: '全身、上肢、臀腿各一次；上肢先跟 15–20 分钟，有氧 20–25 分钟。' },
    3: { range: '20–30 分钟', intensity: '5–6 / 10', focus: '加强：加一点', text: '力量日 2–3 组、动作放慢；有氧 25–30 分钟，可加 2 段 30 秒快走（看咽喉反应）。' },
    4: { range: '15–25 分钟', intensity: '4–5 / 10', focus: '减量 + 测试', text: '力量日少做 1 组，有氧 20 分钟；周末测 12RM、量围度、拍照，不拼力竭。' }
  };

  const DEFAULT_CHECK_ITEMS = [
    { key: 'workout', label: '跟练', sub: '今天动一动；只做 5 分钟也算' },
    { key: 'water', label: '喝水', sub: '全天 1.5–2 L' },
    { key: 'protein', label: '早餐有蛋白', sub: '蛋 / 奶 / 豆浆，别只吃碳水' },
    { key: 'walk', label: '餐后走', sub: '10–15 分钟，不喘' },
    { key: 'sleep', label: '睡够', sub: '7–9 小时' }
  ];

  const DEFAULT_STAGE_GUIDE = {
    id: 'stage-2026-12-v2',
    title: '本阶段说明 · 4 周适应与进阶',
    subtitle: '开始前先花 1 分钟看完：这 4 周怎么排、为什么这样排、数据怎么保护。',
    sections: [
      {
        title: '你的目标与边界',
        text: '女生、零基础、室内不扰民；目标是减脂塑形、体态更好，不是练大肌肉。只有一对 2 kg 固定哑铃，膝盖、腰、肩没有旧伤；有轻度慢性咽炎，可以到中等强度，但不追求气喘。'
      },
      {
        title: '每周怎么排',
        text: '3 天哑铃力量 + 2 天中等强度有氧 + 2 天恢复/休息：',
        items: [
          '周一：全身哑铃（逐步从 10 分钟初阶过渡到 20 分钟）',
          '周二：中等强度站立有氧（15–30 分钟，按周递进）',
          '周三：上肢 + 肩背体态（哑铃）',
          '周四：八段锦 / 呼吸恢复（10–15 分钟）',
          '周五：臀腿哑铃（2 kg 固定重量：慢速、停顿、单侧）',
          '周六：低强度走路 / 饭后散步（20–30 分钟）',
          '周日：拉伸或直接休息'
        ]
      },
      {
        title: '4 周怎么递进',
        text: '动作模式保留，刺激每周变一点；不是四周每天完全一样：',
        items: [
          '第 1 周：适应——2 kg、1–2 组、10–20 分钟，先学动作',
          '第 2 周：稳定——力量跟完视频，有氧 20–25 分钟',
          '第 3 周：加强——力量 2–3 组、放慢动作；有氧可加 2 段 30 秒快走',
          '第 4 周：减量 + 测试——力量少做 1 组，有氧 20 分钟；测 12RM、量围度、拍照'
        ]
      },
      {
        title: '为什么这样设计',
        text: '每周 3 次全身/分化力量是最常用的新手频率：既能给肌肉足够刺激，又留出恢复；2 天有氧增加能量消耗、提高心肺；2 天恢复帮助你坚持。哑铃只有 2 kg 时，用慢速下放、底部停顿、增加组数/次数、单腿动作来提高难度，而不是盲目加重量。'
      },
      {
        title: '强度与咽喉',
        text: '目标强度约 4–6/10：能说短句、略微喘，但说到说不出话就停。运动前喝点温水，尽量鼻吸口呼，避免冷风直吹；如果咽干、咳嗽、咽痛明显，就切到轻量版或恢复日。急性咽炎、发热或明显不适时休息。'
      },
      {
        title: '每周会怎么调',
        text: '每次练完记录「轻松 / 刚好 / 太累」和「咽喉呼吸感受」。每周复盘：力量完成 3/3 且多数轻松/刚好 → 按计划进入下一周；有 2 次以上太累或明显不适 → 下周自动建议轻量版；完成 ≤1 次 → 下周先把时长降到 15 分钟。调整会显示在今日页，你也可以按原计划练。'
      },
      {
        title: '数据怎么保护',
        text: '更新内容或页面不会清掉你的打卡、体重和围度。升级前会自动做一份本地备份；「我的 → 数据备份」里可以查看历史备份、导出文件。导入默认合并，同一天以文件为准；恢复备份会先备份当前状态。'
      },
      {
        title: '4 周之后',
        text: '第 4 周结束会显示阶段完成；之后可以先按第 4 周巩固，或从今天重新开始一轮（保留历史数据）。等你有反馈，我们再决定是否进入下一阶段或调整计划。'
      }
    ]
  };

  let VIDEOS = clone(DEFAULT_VIDEOS);
  let WEEK_DAYS = clone(DEFAULT_WEEK_DAYS);
  let DAY_PLAN = clone(DEFAULT_DAY_PLAN);
  let WEEK_INFO = clone(DEFAULT_WEEK_INFO);
  let CHECK_ITEMS = clone(DEFAULT_CHECK_ITEMS);
  let contentMeta = { version: '', stageGuide: null, notice: null };

  const STORAGE_KEY = 'qingying28.v1';
  const BACKUP_KEY = 'qingying28.backups.v1';
  const SCHEMA_VERSION = 2;
  const MAX_BACKUPS = 5;
  const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  const ICON = {
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 6.8"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5h.01"/></svg>'
  };

  /* ------------------------------------------------------------------ *
   *  Small helpers
   * ------------------------------------------------------------------ */
  const pad2 = n => String(n).padStart(2, '0');

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function parseDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
  }

  function addDays(str, n) {
    const d = parseDate(str);
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function diffDays(a, b) {
    return Math.round((parseDate(b) - parseDate(a)) / 86400000);
  }

  function cnDate(str) {
    const d = parseDate(str);
    return `${d.getMonth() + 1} 月 ${d.getDate()} 日 · ${WEEKDAYS[d.getDay()]}`;
  }

  function shortDate(str) {
    const d = parseDate(str);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function numOrNull(value) {
    if (value === '' || value === null || value === undefined) return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 5) return '夜深了';
    if (h < 11) return '早上好';
    if (h < 14) return '中午好';
    if (h < 18) return '下午好';
    return '晚上好';
  }

  function signed(value, digits = 1) {
    return `${value > 0 ? '+' : ''}${value.toFixed(digits)}`;
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function targetNote(key, week) {
    if (key === 'cardio') {
      if (week === 1) return '本周先跟 15–20 分钟';
      if (week === 2) return '本周 20–25 分钟';
      if (week === 3) return '本周 25–30 分钟，可加 2 段快走';
      return '本周 20 分钟';
    }
    if (key === 'upper') {
      if (week <= 2) return '本周先跟 15–20 分钟';
      if (week === 3) return '本周跟完 25 分钟';
      return '本周减量：15 分钟';
    }
    if (key === 'lower' && week === 3) return '本周 3 组或加停顿';
    if (key === 'lower' && week === 4) return '本周减量：10–15 分钟';
    return '';
  }

  function tagClass(i) {
    return ['', 'rose', 'sand'][i] || '';
  }

  function videoUrl(key) {
    return `https://www.bilibili.com/video/${VIDEOS[key].bvid}`;
  }

  function videoScheme(key) {
    return `bilibili://video/${VIDEOS[key].bvid}`;
  }

  /* ------------------------------------------------------------------ *
   *  State
   * ------------------------------------------------------------------ */
  function freshState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      startDate: todayStr(),
      legacyStartDate: null,
      stageGuideId: '',
      checks: {},
      status: {},
      feedback: {},
      weights: [],
      measures: [],
      settings: { reminderTime: '19:30' }
    };
  }

  function dedupeByDate(list) {
    const map = new Map();
    list.forEach(item => { if (item && item.date) map.set(item.date, item); });
    return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  function normalizeState(raw) {
    const base = freshState();
    if (!raw || typeof raw !== 'object') return base;

    let startDate = typeof raw.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.startDate) ? raw.startDate : base.startDate;
    let legacyStartDate = typeof raw.legacyStartDate === 'string' ? raw.legacyStartDate : null;
    const isLegacy = !raw.schemaVersion || Number(raw.schemaVersion) < SCHEMA_VERSION;
    if (isLegacy) {
      const dayDiff = diffDays(startDate, todayStr());
      // 旧计划如果已经走完或过期，新阶段从升级当天开始；旧记录仍按日期保留。
      if (dayDiff > 27) {
        if (!legacyStartDate) legacyStartDate = startDate;
        startDate = todayStr();
      }
    }

    const checks = raw.checks && typeof raw.checks === 'object' ? raw.checks : {};
    const status = raw.status && typeof raw.status === 'object' ? raw.status : {};
    const feedback = raw.feedback && typeof raw.feedback === 'object' ? raw.feedback : {};

    let weights = Array.isArray(raw.weights) ? raw.weights : [];
    weights = weights
      .filter(w => w && typeof w.date === 'string' && Number.isFinite(Number(w.kg)) && Number(w.kg) > 0)
      .map(w => ({ date: w.date, kg: Number(w.kg) }));
    let measures = Array.isArray(raw.measures) ? raw.measures : [];
    measures = measures
      .filter(m => m && typeof m.date === 'string')
      .map(m => ({ date: m.date, waist: numOrNull(m.waist), arm: numOrNull(m.arm), hip: numOrNull(m.hip) }));

    const reminderTime = raw.settings && typeof raw.settings.reminderTime === 'string' && /^\d{2}:\d{2}$/.test(raw.settings.reminderTime)
      ? raw.settings.reminderTime
      : base.settings.reminderTime;

    return {
      ...raw,
      schemaVersion: SCHEMA_VERSION,
      startDate,
      legacyStartDate,
      stageGuideId: typeof raw.stageGuideId === 'string' ? raw.stageGuideId : '',
      checks,
      status,
      feedback,
      weights: dedupeByDate(weights),
      measures: dedupeByDate(measures),
      settings: { reminderTime }
    };
  }

  function mergeStateFromImport(current, incomingRaw) {
    const incoming = normalizeState(incomingRaw);
    const currentHasData = Object.keys(current.checks || {}).length || (current.weights || []).length || (current.measures || []).length;
    const next = {
      ...current,
      checks: { ...(current.checks || {}), ...(incoming.checks || {}) },
      status: { ...(current.status || {}), ...(incoming.status || {}) },
      feedback: { ...(current.feedback || {}), ...(incoming.feedback || {}) },
      weights: dedupeByDate([...(current.weights || []), ...(incoming.weights || [])]),
      measures: dedupeByDate([...(current.measures || []), ...(incoming.measures || [])])
    };
    if (!currentHasData) {
      next.startDate = incoming.startDate;
      next.settings = { ...current.settings, ...incoming.settings };
    }
    return next;
  }

  function readBackups() {
    try {
      const raw = localStorage.getItem(BACKUP_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (err) {
      return [];
    }
  }

  function writeBackups(list) {
    try {
      localStorage.setItem(BACKUP_KEY, JSON.stringify(list.slice(0, MAX_BACKUPS)));
    } catch (err) {
      // Storage full: skip backup rather than break the app.
    }
  }

  function addBackup(label, snapshot) {
    try {
      const data = snapshot || state;
      if (!data) return null;
      const list = readBackups();
      const item = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        label,
        data: JSON.parse(JSON.stringify(data))
      };
      list.unshift(item);
      writeBackups(list);
      return item;
    } catch (err) {
      return null;
    }
  }

  function ensureDailyBackup() {
    try {
      const hasData = Object.keys(state.checks || {}).length || state.weights.length || state.measures.length;
      if (!hasData) return;
      const today = todayStr();
      const exists = readBackups().some(b => b.label === '每日自动备份' && String(b.createdAt || '').slice(0, 10) === today);
      if (!exists) addBackup('每日自动备份', state);
    } catch (err) {
      // Backups are best-effort.
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return freshState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return freshState();
      if (!parsed.schemaVersion || Number(parsed.schemaVersion) < SCHEMA_VERSION) {
        addBackup('升级前自动备份', parsed);
      }
      return normalizeState(parsed);
    } catch (err) {
      return freshState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Private mode or storage full: keep in-memory state for this session.
    }
  }

  let state = loadState();
  ensureDailyBackup();
  saveState();
  let ui = { view: 'today', planWeek: null };
  let deferredPrompt = null;

  function checkOf(date) {
    return state.checks[date] || {};
  }

  function isDone(date) {
    return !!checkOf(date).workout;
  }

  function statusOf(date) {
    return state.status[date] || 'normal';
  }

  function setStatus(date, value) {
    if (!value || value === 'normal') delete state.status[date];
    else state.status[date] = value;
    saveState();
  }

  function isRestDay(date) {
    return statusOf(date) === 'rest';
  }

  function feedbackOf(date) {
    return state.feedback[date] || {};
  }

  function setFeedback(date, key, value) {
    state.feedback[date] = { ...feedbackOf(date), [key]: value };
    saveState();
  }

  function setCheck(date, key, value) {
    const c = { ...checkOf(date) };
    c[key] = value;
    if (key === 'workout') {
      if (!value) c.level = null;
      else if (!c.level) c.level = 'full';
    }
    const any = c.workout || c.water || c.protein || c.walk || c.sleep;
    if (any) state.checks[date] = c;
    else delete state.checks[date];
    saveState();
  }

  function markWorkout(date, level) {
    state.checks[date] = { ...checkOf(date), workout: true, level };
    saveState();
  }

  function undoWorkout(date) {
    const c = { ...checkOf(date) };
    c.workout = false;
    c.level = null;
    if (c.water || c.protein || c.walk || c.sleep) state.checks[date] = c;
    else delete state.checks[date];
    saveState();
  }

  function currentStreak() {
    let date = todayStr();
    if (!isDone(date) && !isRestDay(date)) date = addDays(date, -1);
    let n = 0;
    while (isDone(date) || isRestDay(date)) {
      n += 1;
      date = addDays(date, -1);
    }
    return n;
  }

  function totalWorkouts() {
    return Object.values(state.checks).filter(c => c && c.workout).length;
  }

  function totalRestDays() {
    return Object.values(state.status).filter(v => v === 'rest').length;
  }

  const STRENGTH_KEYS = ['arms', 'legs', 'fb0', 'fbA', 'fbB', 'upper', 'lower'];
  function isStrengthKey(key) {
    return STRENGTH_KEYS.includes(key);
  }

  function stageGuide() {
    return contentMeta.stageGuide || DEFAULT_STAGE_GUIDE;
  }

  function sortedWeights() {
    return [...state.weights].sort((a, b) => a.date.localeCompare(b.date));
  }

  function sortedMeasures() {
    return [...state.measures].sort((a, b) => a.date.localeCompare(b.date));
  }

  function daysForWeek(week) {
    const list = WEEK_DAYS[week];
    return Array.isArray(list) && list.length === 7 ? list : DAY_PLAN;
  }

  function dayFor(week, idx) {
    return { ...(DAY_PLAN[idx] || {}), ...(daysForWeek(week)[idx] || {}) };
  }

  function planInfo(dateStr) {
    const diff = diffDays(state.startDate, dateStr);
    if (diff < 0) return { before: true, daysToStart: -diff, date: dateStr };
    const dayNumber = diff + 1;
    const week = Math.min(4, Math.ceil(dayNumber / 7));
    const idx = (dayNumber - 1) % 7;
    return {
      before: false,
      dayNumber,
      week,
      idx,
      day: dayFor(week, idx),
      finished: dayNumber > 28
    };
  }

  function weekDates(week) {
    return Array.from({ length: 7 }, (_, i) => addDays(state.startDate, (week - 1) * 7 + i));
  }

  function weekStats(week) {
    const days = daysForWeek(week);
    const dates = weekDates(week);
    let strengthPlanned = 0;
    let strengthDone = 0;
    let hard = 0;
    let throatBad = 0;
    let throatMild = 0;
    let easy = 0;
    let ok = 0;
    let rest = 0;
    let feedbackCount = 0;
    days.forEach((day, i) => {
      const date = dates[i];
      const fb = feedbackOf(date);
      if (isStrengthKey(day.key)) {
        strengthPlanned += 1;
        if (isDone(date)) strengthDone += 1;
      }
      if (fb.intensity === 'hard') hard += 1;
      if (fb.intensity === 'easy') easy += 1;
      if (fb.intensity === 'ok') ok += 1;
      if (fb.throat === 'bad') throatBad += 1;
      if (fb.throat === 'mild') throatMild += 1;
      if (fb.intensity) feedbackCount += 1;
      if (isRestDay(date)) rest += 1;
    });
    return { dates, days, strengthPlanned, strengthDone, hard, throatBad, throatMild, easy, ok, rest, feedbackCount };
  }

  function getWeekModifier(week) {
    if (week <= 1) return null;
    const prev = weekStats(week - 1);
    if (prev.strengthDone <= 1) {
      return {
        type: 'lite',
        label: '轻量版',
        text: '上周力量完成较少：本周先把时长降下来，力量日做 1–2 组、有氧 15–20 分钟，先恢复节奏。'
      };
    }
    if (prev.hard >= 2 || prev.throatBad >= 1 || prev.throatMild >= 2) {
      return {
        type: 'lite',
        label: '轻量版',
        text: '上周有太累或咽喉/呼吸不适：本周力量日少做 1 组，有氧不加快速段；如果不舒服继续休息。'
      };
    }
    if (prev.strengthDone >= 3 && prev.feedbackCount >= 2 && prev.hard === 0 && prev.throatBad === 0 && prev.throatMild === 0) {
      return {
        type: 'plus',
        label: '状态不错',
        text: '上周力量 3/3、反馈稳定：本周按计划走；如果觉得轻松，可多做 1 组或每次多 2 次，仍然以能说短句为准。'
      };
    }
    return {
      type: 'normal',
      label: '按计划',
      text: '上周节奏平稳：本周按原计划进入下一周。'
    };
  }

  function stageSummary() {
    const summary = {
      done: 0, rest: 0, strengthDone: 0, strengthPlanned: 0,
      hard: 0, easy: 0, ok: 0, throatBad: 0, throatMild: 0, feedbackCount: 0
    };
    for (let w = 1; w <= 4; w += 1) {
      const s = weekStats(w);
      summary.done += s.dates.filter(d => isDone(d)).length;
      summary.rest += s.rest;
      summary.strengthDone += s.strengthDone;
      summary.strengthPlanned += s.strengthPlanned;
      summary.hard += s.hard;
      summary.easy += s.easy;
      summary.ok += s.ok;
      summary.throatBad += s.throatBad;
      summary.throatMild += s.throatMild;
      summary.feedbackCount += s.feedbackCount;
    }
    return summary;
  }

  let lastRemoteVersion = '';

  function loadRemoteContent(manual = false) {
    if (typeof fetch !== 'function') {
      if (manual) toast('当前浏览器不支持检查更新');
      return Promise.resolve();
    }
    const contentUrl = new URL('content.json', location.href);
    contentUrl.searchParams.set('t', String(Date.now()));
    return fetch(contentUrl.href, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        const nextVideos = clone(DEFAULT_VIDEOS);
        if (data.videos && typeof data.videos === 'object') {
          Object.keys(data.videos).forEach(key => {
            if (nextVideos[key]) nextVideos[key] = { ...nextVideos[key], ...data.videos[key] };
            else nextVideos[key] = data.videos[key];
          });
        }
        VIDEOS = nextVideos;

        if (Array.isArray(data.dayPlan) && data.dayPlan.length === 7) {
          DAY_PLAN = DEFAULT_DAY_PLAN.map((fallback, i) => ({ ...fallback, ...(data.dayPlan[i] || {}) }));
        }

        const nextWeekDays = clone(DEFAULT_WEEK_DAYS);
        if (data.weekDays && typeof data.weekDays === 'object') {
          [1, 2, 3, 4].forEach(w => {
            const days = data.weekDays[w] || data.weekDays[String(w)];
            if (Array.isArray(days) && days.length === 7) {
              nextWeekDays[w] = DEFAULT_WEEK_DAYS[w].map((fallback, i) => ({ ...fallback, ...(days[i] || {}) }));
            }
          });
        }
        WEEK_DAYS = nextWeekDays;

        const nextWeek = clone(DEFAULT_WEEK_INFO);
        if (data.weekInfo && typeof data.weekInfo === 'object') {
          Object.keys(data.weekInfo).forEach(key => {
            if (nextWeek[key]) nextWeek[key] = { ...nextWeek[key], ...data.weekInfo[key] };
          });
        }
        WEEK_INFO = nextWeek;

        if (Array.isArray(data.checkItems) && data.checkItems.length) {
          CHECK_ITEMS = data.checkItems;
        }

        const previous = lastRemoteVersion;
        contentMeta = { version: data.version || '', notice: data.notice || null, stageGuide: data.stageGuide || null };
        lastRemoteVersion = contentMeta.version || '';
        render();
        if (manual) toast('已检查更新');
        else if (previous && contentMeta.version && contentMeta.version !== previous) toast('内容已更新');
      })
      .catch(() => {
        if (manual) toast('检查更新失败，请稍后再试');
      });
  }

  function safeHttpUrl(value) {
    try {
      const url = new URL(value, location.href);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
    } catch (err) {
      return '';
    }
  }

  /* ------------------------------------------------------------------ *
   *  Templates
   * ------------------------------------------------------------------ */
  function renderBeforeStart(info) {
    return `
      <div class="page-head">
        <div class="eyebrow">${cnDate(todayStr())}</div>
        <h1 class="page-title">计划还没开始</h1>
        <p class="page-sub">你定的开始日期是 ${cnDate(state.startDate)}，还有 ${info.daysToStart} 天。</p>
      </div>
      <div class="card card-pad" style="text-align:center;padding:34px 22px">
        <div style="font-size:40px;line-height:1">🌱</div>
        <p class="small-note" style="margin:10px 0 18px">可以先准备好瑜伽垫、一把椅子和两瓶水；也可以现在就开始。</p>
        <button class="btn primary" type="button" data-action="start-today">就从今天开始</button>
      </div>
    `;
  }

  function renderToday() {
    const today = todayStr();
    const info = planInfo(today);
    if (info.before) return renderBeforeStart(info);

    const week = info.week;
    const day = info.day;
    const v = VIDEOS[day.key];
    const c = checkOf(today);
    const status = statusOf(today);
    const rest = status === 'rest';
    const done = !!c.workout;
    const streak = currentStreak();
    const wi = WEEK_INFO[week];
    const dateList = weekDates(week);
    const weekActive = dateList.filter(d => isDone(d) || isRestDay(d)).length;
    const checksDone = CHECK_ITEMS.filter(item => !!c[item.key]).length;
    const target = targetNote(day.key, week);
    const modifier = getWeekModifier(week);
    const fb = feedbackOf(today);
    const pageTitle = rest ? '今天先休息' : info.finished ? '4 周阶段完成，继续保持' : (done ? '今天已经动过了' : '今天，动一动');
    const pageSub = rest ? '不舒服或状态很差时，休息是计划的一部分。' : '先判断今天的状态再开始；能说短句就是好强度。';

    const chips = [];
    if (info.finished) chips.push('<span class="chip rose">4 周阶段完成 🎉</span>');
    else chips.push(`<span class="chip sage">第 ${week} 周 · D${day.day}</span>`);
    chips.push(`<span class="chip">${cnDate(today)}</span>`);
    if (streak > 0) chips.push(`<span class="chip rose">连续 ${streak} 天</span>`);
    if (rest) chips.push('<span class="chip">今天休息</span>');

    const weekDots = dateList.map((d, i) => {
      const doneDay = isDone(d);
      const restDay = isRestDay(d);
      const isToday = d === today;
      return `
        <div class="week-day ${isToday ? 'is-today' : ''}">
          <span class="week-dot ${doneDay ? 'done' : restDay ? 'rest' : ''} ${isToday ? 'today' : ''}">D${i + 1}</span>
          <small>${shortDate(d)}</small>
        </div>`;
    }).join('');

    const checks = CHECK_ITEMS.map(item => {
      const checked = !!c[item.key];
      let sub = item.sub;
      if (item.key === 'workout') {
        if (rest) sub = '今天按休息记录，不用跟练';
        else if (checked) sub = `今天已记录${c.level === 'min' ? '（轻量完成）' : '完成'}`;
      }
      return `
        <button type="button" class="check-row ${item.key === 'workout' && c.level === 'min' ? 'done-min' : ''}"
          role="checkbox" aria-checked="${checked}" data-action="toggle-check" data-key="${item.key}">
          <span class="check-box">${ICON.check}</span>
          <span class="check-text">
            <span class="check-label">${item.label}</span>
            <span class="check-sub">${sub}</span>
          </span>
        </button>`;
    }).join('');

    let noticeHtml = '';
    if (typeof contentMeta.notice === 'string' && contentMeta.notice.trim()) {
      noticeHtml = `<div class="notice-card"><span>${esc(contentMeta.notice)}</span></div>`;
    } else if (contentMeta.notice && typeof contentMeta.notice === 'object' && contentMeta.notice.text) {
      const noticeUrl = contentMeta.notice.url ? safeHttpUrl(contentMeta.notice.url) : '';
      noticeHtml = `<div class="notice-card"><span>${esc(contentMeta.notice.text)}</span>${noticeUrl ? `<a href="${esc(noticeUrl)}" target="_blank" rel="noopener">${esc(contentMeta.notice.label || '查看')}</a>` : ''}</div>`;
    }

    const statusCard = `
      <div class="status-card card">
        <div class="status-q">今天有没有不舒服，或者状态很差、不想做？</div>
        <div class="status-options">
          <button type="button" class="status-opt ${status === 'normal' ? 'active' : ''}" data-action="set-status" data-status="normal">没有，正常练</button>
          <button type="button" class="status-opt ${status === 'light' ? 'active' : ''}" data-action="set-status" data-status="light">有一点，想轻一点</button>
          <button type="button" class="status-opt ${status === 'rest' ? 'active' : ''}" data-action="set-status" data-status="rest">很难受，今天休息</button>
        </div>
      </div>`;

    const lightTip = status === 'light' ? `
      <div class="tip-card light-tip">
        <div class="tip-label">今天按轻量版</div>
        <p class="tip-text">只做原计划的一半：力量 1–2 组、有氧 10–15 分钟，去掉快段；也可以换成八段锦/拉伸 10 分钟。能说短句就好。</p>
      </div>` : '';

    const restCard = `
      <div class="card rest-card">
        <div class="rest-icon">🌿</div>
        <h2 class="rest-title">今天先休息</h2>
        <p class="rest-text">身体不舒服或状态很差的时候，休息是计划的一部分；今天不用跟练，也不会断签。</p>
        <div class="done-row">
          <button class="btn ghost small" type="button" data-action="open-video" data-video="baduanjin">八段锦 13 分钟</button>
          <button class="btn ghost small" type="button" data-action="open-video" data-video="stretch">睡前拉伸 12 分钟</button>
        </div>
        <div class="done-note"><span>想动一动也可以只做拉伸；如果后来状态好了，点上面的“正常练”或“轻一点”。</span></div>
      </div>`;

    const hero = rest ? restCard : `
      <div class="card hero">
        <div class="hero-media">
          <img src="${v.cover}" alt="${esc(v.title)}" loading="lazy">
          <span class="hero-tag ${done ? 'done' : ''}">${done ? '今天已打卡 ✓' : status === 'light' ? '今日轻量版' : '今日跟练'}</span>
        </div>
        <div class="hero-body">
          <div class="hero-title">${v.title}</div>
          <div class="hero-sub">${v.owner} · ${v.minutes} 分钟</div>
          <div class="hero-meta">
            ${target ? `<span class="pill sand">${target}</span>` : ''}
            ${v.tags.map((t, i) => `<span class="pill ${tagClass(i)}">${t}</span>`).join('')}
          </div>
          <p class="hero-desc">${v.desc}</p>
          <div class="cues">${v.cues.map(x => `<span class="cue">${x}</span>`).join('')}</div>
          <button class="btn primary" type="button" data-action="open-video" data-video="${day.key}">▶ 打开视频跟练</button>
          ${day.alt ? `<button class="btn ghost small" type="button" data-action="open-video" data-video="${day.alt}" style="width:100%;margin-top:8px">或者跟：${VIDEOS[day.alt].title}</button>` : ''}
          <button class="link-btn" type="button" data-action="open-video-web" data-video="${day.key}" style="display:block;margin:9px auto 0;font-size:10.5px;color:var(--muted)">打不开？用网页版</button>
          ${done
            ? `<div class="done-note"><span>今天已记录${c.level === 'min' ? '（轻量完成）' : '完成'}，做得很好。</span><button class="link-btn" type="button" data-action="undo-workout">撤销</button></div>`
            : `<div class="done-row"><button class="btn soft small" type="button" data-action="mark-full">✓ 完成了</button><button class="btn ghost small" type="button" data-action="mark-min">只做了 5 分钟</button></div>`}
        </div>
      </div>`;

    const modifierHtml = modifier ? `
      <div class="tip-card modifier-tip">
        <div class="tip-label">本周调整 · ${modifier.label}</div>
        <p class="tip-text">${modifier.text}</p>
      </div>` : '';

    const feedbackHtml = (done && !rest) ? `
      <div class="sec-head">
        <h2 class="sec-title">今天练完感觉</h2>
        <span class="sec-note">点一下，帮我调下周</span>
      </div>
      <div class="card card-pad feedback-card">
        <div class="feedback-row">
          <div class="feedback-label">强度</div>
          <div class="feedback-options">
            <button type="button" class="fb-chip ${fb.intensity === 'easy' ? 'active' : ''}" data-action="set-feedback" data-key="intensity" data-value="easy">轻松</button>
            <button type="button" class="fb-chip ${fb.intensity === 'ok' ? 'active' : ''}" data-action="set-feedback" data-key="intensity" data-value="ok">刚好</button>
            <button type="button" class="fb-chip ${fb.intensity === 'hard' ? 'active' : ''}" data-action="set-feedback" data-key="intensity" data-value="hard">太累</button>
          </div>
        </div>
        <div class="feedback-row">
          <div class="feedback-label">咽喉 / 呼吸</div>
          <div class="feedback-options">
            <button type="button" class="fb-chip ${fb.throat === 'ok' ? 'active' : ''}" data-action="set-feedback" data-key="throat" data-value="ok">舒服</button>
            <button type="button" class="fb-chip ${fb.throat === 'mild' ? 'active' : ''}" data-action="set-feedback" data-key="throat" data-value="mild">干痒微喘</button>
            <button type="button" class="fb-chip ${fb.throat === 'bad' ? 'active' : ''}" data-action="set-feedback" data-key="throat" data-value="bad">明显不适</button>
          </div>
        </div>
      </div>` : '';

    const stage = stageSummary();
    const finishedCard = info.finished ? `
      <div class="card card-pad" style="margin-bottom:14px;background:linear-gradient(135deg,#F2F8F0,#FFFDF8);border-color:#DCE8D9">
        <b style="font-size:13px">4 周阶段完成 🎉</b>
        <div class="small-note" style="margin:5px 0 8px">力量完成 ${stage.strengthDone}/${stage.strengthPlanned} 次；总打卡 ${stage.done}/28 天；太累 ${stage.hard} 次；咽喉不适 ${stage.throatBad} 次。</div>
        <div class="small-note" style="margin:0 0 11px">第 5 周起可以先按第 4 周巩固；想重新开始也可以点下面按钮（历史记录保留）。</div>
        <button class="btn soft small" type="button" data-action="restart-plan">从今天重新开始 4 周</button>
      </div>` : '';

    return `
      <div class="page-head">
        <div class="eyebrow">${greeting()} · 轻盈 28</div>
        <h1 class="page-title">${pageTitle}</h1>
        <p class="page-sub">${pageSub}</p>
        <div class="top-chips">${chips.join('')}</div>
      </div>

      ${noticeHtml}
      ${statusCard}
      ${lightTip}
      ${finishedCard}

      ${hero}

      <div class="tip-card">
        <div class="tip-label">本周提示 · 第 ${week} 周 · ${wi.focus}</div>
        <p class="tip-text">${wi.text}</p>
      </div>
      ${modifierHtml}

      ${!info.finished ? `
      <div class="sec-head">
        <h2 class="sec-title">本周节奏</h2>
        <span class="sec-note">${weekActive}/7 天已记录（含休息）</span>
      </div>
      <div class="card week-strip">${weekDots}</div>` : `
      <div class="card card-pad" style="margin-top:14px">
        <b style="font-size:13px">巩固期怎么练</b>
        <div class="small-note" style="margin:4px 0 0">第 5 周起先按第 4 周的内容继续；保持 3 次力量、2 次走路、2 天恢复。等你有反馈再调整下一阶段。</div>
      </div>`}

      <div class="sec-head">
        <h2 class="sec-title">今日打卡</h2>
        <span class="sec-note">${checksDone}/5 完成</span>
      </div>
      <div class="card card-pad" style="padding-top:8px;padding-bottom:15px">
        <div class="check-list">${checks}</div>
      </div>

      ${feedbackHtml}

      <div class="safety-line">
        ${ICON.info}
        <span>强度底线：能说短句。咽干、咳嗽、胸闷、头晕、气短明显就停；急性咽炎、发热或明显不适时休息。本应用不替代医疗建议。</span>
      </div>
      <p style="text-align:center;margin:14px 0 0">
        <button class="link-btn" type="button" data-action="show-stage-guide" style="font-size:11px;color:var(--muted)">查看本阶段说明与设计依据</button>
      </p>
    `;
  }

  function renderAltCard(key, kicker, meta) {
    const v = VIDEOS[key];
    return `
      <div class="card day-card">
        <div class="day-thumb"><img src="${v.cover}" alt="${esc(v.title)}" loading="lazy"></div>
        <div class="day-info">
          <div class="day-kicker">${kicker}</div>
          <div class="day-title">${v.title}</div>
          <div class="day-meta">${v.owner} · ${v.minutes} 分钟 · ${meta}</div>
        </div>
        <div class="day-actions">
          <button class="btn soft tiny" type="button" data-action="open-video" data-video="${key}">打开</button>
        </div>
      </div>`;
  }

  function renderPlan() {
    const today = todayStr();
    const info = planInfo(today);
    if (!ui.planWeek) ui.planWeek = info.before ? 1 : info.week;
    const week = Math.min(4, Math.max(1, Number(ui.planWeek) || 1));
    const wi = WEEK_INFO[week];
    const modifier = getWeekModifier(week);
    const tabs = [1, 2, 3, 4].map(w => `
      <button type="button" class="week-tab ${w === week ? 'active' : ''}" data-action="switch-plan-week" data-week="${w}">第 ${w} 周</button>
    `).join('');

    const cards = daysForWeek(week).map((day, idx) => {
      const date = addDays(state.startDate, (week - 1) * 7 + idx);
      const v = VIDEOS[day.key];
      const done = isDone(date);
      const restDay = isRestDay(date);
      const isToday = date === today;
      const tn = targetNote(day.key, week);
      return `
        <div class="card day-card ${done || restDay ? 'is-done' : ''} ${isToday ? 'is-today' : ''}">
          <div class="day-thumb"><img src="${v.cover}" alt="${esc(v.title)}" loading="lazy"></div>
          <div class="day-info">
            <div class="day-kicker">
              D${idx + 1} · ${shortDate(date)}
              ${isToday ? '<span class="badge">今天</span>' : ''}
              ${done ? '<span class="badge rose">已完成</span>' : ''}
              ${restDay && !done ? '<span class="badge sand">休息</span>' : ''}
            </div>
            <div class="day-title">${v.title}</div>
            <div class="day-meta">${v.owner} · ${v.minutes} 分钟 · ${day.note}</div>
            ${tn ? `<div class="day-meta" style="color:var(--sage-deep)">${tn}</div>` : ''}
            ${day.alt ? `<div class="day-meta">或跟：${VIDEOS[day.alt].title}</div>` : ''}
          </div>
          <div class="day-actions">
            <button class="btn soft tiny" type="button" data-action="open-video" data-video="${day.key}">打开</button>
            ${day.alt ? `<button class="btn ghost tiny" type="button" data-action="open-video" data-video="${day.alt}">拉伸</button>` : ''}
            ${isToday && !done ? '<button class="btn rose tiny" type="button" data-action="mark-full">打卡</button>' : ''}
          </div>
        </div>`;
    }).join('');

    const progression = [1, 2, 3, 4].map(w => `
      <div class="entry"><strong>第 ${w} 周</strong><span>${WEEK_INFO[w].range} · 强度 ${WEEK_INFO[w].intensity}</span></div>
    `).join('');

    return `
      <div class="page-head">
        <div class="eyebrow">4 周阶段</div>
        <h1 class="page-title">这一周，做什么</h1>
        <p class="page-sub">3 次哑铃 + 2 次中等有氧 + 2 天恢复；2 kg 固定重量，靠组数、节奏和动作变化进阶。</p>
        <div style="margin-top:11px">
          <button class="btn ghost small" type="button" data-action="show-stage-guide">查看本阶段说明与设计依据</button>
        </div>
      </div>
      <div class="week-tabs">${tabs}</div>
      <div class="card card-pad" style="margin-bottom:12px;background:linear-gradient(135deg,#F7F1E6,#FFFDF8)">
        <div style="display:flex;flex-wrap:wrap;gap:7px">
          <span class="pill">${wi.range}</span>
          <span class="pill sand">强度 ${wi.intensity}</span>
          <span class="pill rose">${wi.focus}</span>
        </div>
        <p class="small-note" style="margin:10px 0 0">${wi.text}</p>
      </div>
      ${modifier ? `
      <div class="tip-card modifier-tip" style="margin-top:0;margin-bottom:12px">
        <div class="tip-label">本周调整 · ${modifier.label}</div>
        <p class="tip-text">${modifier.text}</p>
      </div>` : ''}
      ${cards}
      <div class="sec-head"><h2 class="sec-title">备选视频</h2><span class="sec-note">想换动作时</span></div>
      ${renderAltCard('barre', '备选 · 腿 / 臀', '替代腿日，或当臀腿加练')}
      <div class="sec-head"><h2 class="sec-title">4 周进阶</h2><span class="sec-note">不追暴汗，只加一点</span></div>
      <div class="card card-pad">${progression}</div>
      <div class="tip-card">
        <div class="tip-label">给怕变壮的你</div>
        <p class="tip-text">女性睾酮水平低，每周 3 次、2 kg 小哑铃，不会练成“金刚芭比”。哑铃的作用是让线条紧致、体态更好；视频里的“瘦手臂/瘦腿”是塑形，不是局部减脂——脂肪是全身一起下降的。</p>
      </div>
      <div class="safety-line">
        ${ICON.info}
        <span>如果某天很累、睡眠差、喘气明显，只做八段锦/拉伸 10 分钟，或直接休息。休息不算失败。</span>
      </div>
    `;
  }

  function renderDiet() {
    return `
      <div class="page-head">
        <div class="eyebrow">吃对了，就已经赢了一半</div>
        <h1 class="page-title">不用饿，换一种吃法</h1>
        <p class="page-sub">手掌法：不用称、不用算卡路里，用自己的手量。</p>
      </div>

      <div class="card plate-card">
        <div class="plate" aria-hidden="true"></div>
        <div class="legend">
          <div class="legend-row"><span class="legend-dot" style="background:var(--sage)"></span><span><b>蔬菜 1/2</b>：越多越好，先吃菜</span></div>
          <div class="legend-row"><span class="legend-dot" style="background:var(--rose)"></span><span><b>蛋白质 1/4</b>：鱼、鸡、蛋、豆腐</span></div>
          <div class="legend-row"><span class="legend-dot" style="background:var(--sand)"></span><span><b>主食 1/4</b>：饭、面、薯类</span></div>
          <div class="legend-note">每餐再加 1 拇指的油；水果放白天吃，不喝果汁。</div>
        </div>
      </div>

      <div class="sec-head"><h2 class="sec-title">只做 3 步</h2><span class="sec-note">先坚持 4 周</span></div>
      <div class="step-list">
        <div class="step">
          <div class="step-num">1</div>
          <div><h3>先砍掉“液体热量”</h3><p>奶茶、果汁、含糖饮料、酒 → 换成水、茶、黑咖啡。<strong>这一条比多练 30 分钟更有用。</strong></p></div>
        </div>
        <div class="step">
          <div class="step-num">2</div>
          <div><h3>每餐用“手掌法”</h3><p><strong>早餐</strong>：1 掌心蛋白 + 1 拳主食 + 1 杯奶/豆浆 + 1 份水果；<strong>午餐</strong>：1 掌心蛋白 + 2 拳蔬菜 + 1 拳主食；<strong>晚餐</strong>：1 掌心蛋白 + 2 拳蔬菜 + 0.5 拳主食；<strong>加餐</strong>：饿才吃，无糖酸奶 / 水果 / 坚果 10 g。</p></div>
        </div>
        <div class="step">
          <div class="step-num">3</div>
          <div><h3>蛋白质 + 水 + 睡眠</h3><p>每公斤体重约 <strong>1.2–1.6 g 蛋白质</strong>；水 1.5–2 L；睡 7–9 小时；吃到<strong>七到八分饱</strong>，慢慢吃 20 分钟。</p></div>
        </div>
      </div>

      <div class="sec-head"><h2 class="sec-title">一天可以这样吃</h2><span class="sec-note">按自己的手掌加减</span></div>
      <div class="card card-pad">
        <div class="meal-list">
          <div class="meal-row"><div class="meal-time">7:30</div><div class="meal-text"><b>早餐</b>：水煮蛋 1 个 + 无糖豆浆 250 ml + 燕麦 30 g（或全麦面包 2 片）+ 小番茄</div></div>
          <div class="meal-row"><div class="meal-time">12:00</div><div class="meal-text"><b>午餐</b>：米饭 1 拳 + 清蒸鱼/鸡胸 1 掌心 + 青菜 2 拳 + 番茄蛋汤</div></div>
          <div class="meal-row"><div class="meal-time">16:00</div><div class="meal-text"><b>加餐</b>（饿才吃）：无糖酸奶 100 g 或苹果 1 个</div></div>
          <div class="meal-row"><div class="meal-time">18:30</div><div class="meal-text"><b>晚餐</b>：杂粮饭 0.5 拳 + 豆腐/鱼 1 掌心 + 蔬菜 2 拳</div></div>
        </div>
        <p class="small-note">参考：1 个蛋≈6 g 蛋白，250 ml 牛奶≈8 g，100 g 鸡胸≈22 g，100 g 豆腐≈8–12 g。只是模板，不用照抄。</p>
      </div>

      <div class="two-col" style="margin-top:10px">
        <div class="mini-card tint-sage">
          <h3>外食怎么选</h3>
          <ul><li>优先清蒸、白灼、烤、炖</li><li>米饭半份，先吃菜</li><li>油炸、糖醋、浓汤少碰</li><li>酱汁另放，清水涮一下</li></ul>
        </div>
        <div class="mini-card tint-rose">
          <h3>不要做</h3>
          <ul><li>不吃主食 / 只吃水果</li><li>代餐、减肥药、催吐</li><li>跳过三餐、饿到暴食</li><li>天天称体重吓自己</li></ul>
        </div>
      </div>

      <div class="tip-card">
        <div class="tip-label">目标速度</div>
        <p class="tip-text">每周 <b>0.3–0.8 kg</b> 就很好；4 周围度或照片有变化也算成功。经期或不舒服时，保持正常饮食，不硬撑。</p>
      </div>

      <div class="safety-line">
        ${ICON.info}
        <span>如果 4 周体重和腰围都没变，先检查饮料、主食份量、餐后走动和睡眠；不要靠饿来补。有慢性病、孕期或哺乳期，饮食请先问医生/营养师。</span>
      </div>
    `;
  }

  function weightChart(weights) {
    if (weights.length < 2) {
      if (weights.length === 1) {
        return `<div class="empty">已记录 ${weights[0].kg.toFixed(1)} kg；再记录一次就能看到趋势。</div>`;
      }
      return '<div class="empty">还没有体重记录。<br>不用天天称，每周一次就够。</div>';
    }
    const W = 320, H = 150, left = 22, right = 22, top = 22, bottom = 20;
    const vals = weights.map(w => w.kg);
    const min = Math.min(...vals) - 0.4;
    const max = Math.max(...vals) + 0.4;
    const x = i => left + (i * (W - left - right)) / (weights.length - 1);
    const y = v => top + ((max - v) / (max - min)) * (H - top - bottom);
    const points = weights.map((w, i) => `${x(i).toFixed(1)},${y(w.kg).toFixed(1)}`).join(' ');
    const area = `${points} ${x(weights.length - 1).toFixed(1)},${H - bottom} ${x(0).toFixed(1)},${H - bottom}`;
    const dots = weights.map((w, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(w.kg).toFixed(1)}" r="${i === weights.length - 1 ? 4.5 : 2.8}" fill="${i === weights.length - 1 ? '#405A48' : '#FFFDF8'}" stroke="#405A48" stroke-width="1.8"/>`).join('');
    const last = weights[weights.length - 1];
    const labelX = Math.min(x(weights.length - 1), 286);
    const labelY = Math.max(15, y(last.kg) - 12);
    return `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="体重变化趋势图">
        <defs>
          <linearGradient id="weightArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#5E7A66" stop-opacity=".26"/>
            <stop offset="1" stop-color="#5E7A66" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="${left}" y1="${top}" x2="${W - right}" y2="${top}" stroke="#EFE6D8" stroke-width="1"/>
        <line x1="${left}" y1="${(top + H - bottom) / 2}" x2="${W - right}" y2="${(top + H - bottom) / 2}" stroke="#EFE6D8" stroke-width="1"/>
        <line x1="${left}" y1="${H - bottom}" x2="${W - right}" y2="${H - bottom}" stroke="#EFE6D8" stroke-width="1"/>
        <polygon points="${area}" fill="url(#weightArea)"/>
        <polyline points="${points}" fill="none" stroke="#5E7A66" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
        <text x="${labelX}" y="${labelY}" text-anchor="end" font-size="11" font-weight="700" fill="#405A48">${last.kg.toFixed(1)} kg</text>
      </svg>`;
  }

  function renderProgress() {
    const today = todayStr();
    const ws = sortedWeights();
    const ms = sortedMeasures();
    const streak = currentStreak();
    const total = totalWorkouts();
    const stage = stageSummary();
    const firstW = ws[0];
    const lastW = ws[ws.length - 1];
    const wDelta = ws.length >= 2 ? lastW.kg - firstW.kg : null;
    const waistRows = ms.filter(m => m.waist !== null && m.waist !== undefined);
    const waistDelta = waistRows.length >= 2 ? waistRows[waistRows.length - 1].waist - waistRows[0].waist : null;
    const latestM = ms[ms.length - 1] || null;

    let grid = '';
    for (let i = 0; i < 28; i += 1) {
      const d = addDays(state.startDate, i);
      const done = isDone(d);
      const restDay = isRestDay(d);
      const isToday = d === today;
      const future = diffDays(today, d) > 0;
      grid += `<div class="day28 ${done ? 'done' : restDay ? 'rest' : ''} ${isToday ? 'today' : ''} ${future ? 'future' : ''}" title="${d}">${i + 1}</div>`;
    }

    const weightEntries = ws.slice().reverse().slice(0, 4).map(w => `
      <div class="entry">
        <span><strong>${w.kg.toFixed(1)} kg</strong> · ${shortDate(w.date)}</span>
        <button class="del" type="button" data-action="delete-weight" data-date="${w.date}" aria-label="删除这条体重记录">×</button>
      </div>`).join('');

    const measureEntries = ms.slice().reverse().slice(0, 3).map(m => `
      <div class="entry">
        <span><strong>${shortDate(m.date)}</strong> · 腰 ${m.waist ?? '—'} · 臂 ${m.arm ?? '—'} · 臀 ${m.hip ?? '—'} cm</span>
        <button class="del" type="button" data-action="delete-measure" data-date="${m.date}" aria-label="删除这条围度记录">×</button>
      </div>`).join('');

    const latestMeasureText = latestM
      ? `最近：腰围 ${latestM.waist ?? '—'} · 手臂 ${latestM.arm ?? '—'} · 臀围 ${latestM.hip ?? '—'} cm`
      : '还没有围度记录。';

    return `
      <div class="page-head">
        <div class="eyebrow">看见变化</div>
        <h1 class="page-title">不只看体重</h1>
        <p class="page-sub">围度、体态、睡眠、精力，都算进步。</p>
      </div>

      <div class="stat-grid">
        <div class="stat"><div class="stat-label">连续</div><div class="stat-value">${streak}<small>天</small></div><div class="stat-note">今天没打卡就从昨天算</div></div>
        <div class="stat"><div class="stat-label">总跟练</div><div class="stat-value">${total}<small>天</small></div><div class="stat-note">5 分钟也算一次</div></div>
        <div class="stat"><div class="stat-label">体重变化</div><div class="stat-value">${wDelta === null ? '—' : `${signed(wDelta, 1)}<small>kg</small>`}</div><div class="stat-note">${ws.length >= 2 ? `${shortDate(firstW.date)} → ${shortDate(lastW.date)}` : '记录至少 2 次'}</div></div>
        <div class="stat"><div class="stat-label">腰围变化</div><div class="stat-value">${waistDelta === null ? '—' : `${signed(waistDelta, 1)}<small>cm</small>`}</div><div class="stat-note">${waistRows.length >= 2 ? '最近 − 最早' : '记录至少 2 次'}</div></div>
      </div>

      <div class="sec-head"><h2 class="sec-title">28 天足迹</h2><span class="sec-note">已跟练 ${stage.done}/28 天${stage.rest ? ` · 休息 ${stage.rest} 天` : ''}</span></div>
      <div class="card"><div class="grid-28">${grid}</div><div class="small-note" style="padding:0 16px 14px;margin:0">深绿 = 跟练记录；浅沙 = 休息记录。</div></div>

      <div class="sec-head"><h2 class="sec-title">体重</h2><span class="sec-note">每周一次就够</span></div>
      <div class="card">
        <div class="chart-wrap">${weightChart(ws)}</div>
        ${ws.length >= 2 ? `<div class="chart-labels"><span>${shortDate(ws[0].date)}</span><span>${shortDate(ws[ws.length - 1].date)}</span></div>` : ''}
        <div style="padding:0 16px 16px">
          <form id="weightForm">
            <div class="form-grid">
              <div class="field"><label>日期</label><input type="date" name="date" value="${today}"></div>
              <div class="field"><label>体重（kg）</label><input type="number" name="kg" step="0.1" min="20" max="300" placeholder="例如 58.5" inputmode="decimal" required></div>
            </div>
            <div class="form-actions"><button class="btn soft small" type="submit">保存体重</button><span class="small-note" style="margin:0">建议周一早上空腹称</span></div>
          </form>
          <div class="entry-list">${weightEntries}</div>
        </div>
      </div>

      <div class="sec-head"><h2 class="sec-title">腰围 / 手臂 / 臀围</h2><span class="sec-note">每 2 周量一次</span></div>
      <div class="card">
        <div style="padding:16px 16px 14px">
          <form id="measureForm">
            <div class="form-grid">
              <div class="field"><label>日期</label><input type="date" name="date" value="${today}"></div>
              <div class="field"><label>腰围（cm）</label><input type="number" name="waist" step="0.1" min="30" max="200" placeholder="例如 68" inputmode="decimal"></div>
            </div>
            <div class="form-grid" style="margin-top:9px">
              <div class="field"><label>手臂（cm）</label><input type="number" name="arm" step="0.1" min="10" max="100" placeholder="例如 26" inputmode="decimal"></div>
              <div class="field"><label>臀围（cm）</label><input type="number" name="hip" step="0.1" min="50" max="200" placeholder="例如 92" inputmode="decimal"></div>
            </div>
            <div class="form-actions"><button class="btn soft small" type="submit">保存围度</button><span class="small-note" style="margin:0">${latestMeasureText}</span></div>
          </form>
          <div class="entry-list">${measureEntries}</div>
        </div>
      </div>

      <div class="sec-head"><h2 class="sec-title">比体重更重要的</h2></div>
      <div class="card card-pad" style="background:linear-gradient(135deg,#F7F0E5,#FFFDF8)">
        <p class="small-note" style="margin:0 0 9px"><b>拍照：</b>每 2 周一次，同一角度、同一光线、同一套衣服，存进手机相册“轻盈28”。</p>
        <p class="small-note" style="margin:0"><b>平台期：</b>先查含糖饮料、主食份量、餐后走动、蛋白质和睡眠；不要靠饿来补。</p>
      </div>
    `;
  }

  function renderSettings() {
    const standalone = isStandalone();
    const secureNote = window.isSecureContext
      ? ''
      : '<div class="sheet-note">当前是 HTTP 地址：打卡功能正常，但 iPhone 离线安装需要 HTTPS 部署；安装说明里有详细步骤。</div>';
    const backups = readBackups();
    const backupRows = backups.length ? backups.map(b => {
      const d = b.data || {};
      const checkCount = Object.keys(d.checks || {}).length;
      const weightCount = Array.isArray(d.weights) ? d.weights.length : 0;
      const measureCount = Array.isArray(d.measures) ? d.measures.length : 0;
      let timeText = '';
      try {
        const t = new Date(b.createdAt);
        timeText = `${t.getMonth() + 1} 月 ${t.getDate()} 日 ${pad2(t.getHours())}:${pad2(t.getMinutes())}`;
      } catch (err) {
        timeText = '';
      }
      return `
        <div class="entry backup-row">
          <div>
            <strong>${esc(b.label || '备份')}</strong>
            <div class="backup-meta">${timeText} · 打卡 ${checkCount} 天 · 体重 ${weightCount} 条 · 围度 ${measureCount} 条</div>
          </div>
          <button class="btn ghost tiny" type="button" data-action="restore-backup" data-id="${esc(b.id)}">恢复</button>
        </div>`;
    }).join('') : '<div class="small-note" style="margin:8px 0 0">还没有备份。点“立即备份”会保存当前进度；升级、导入、清空前也会自动备份。</div>';
    return `
      <div class="page-head">
        <div class="eyebrow">我的</div>
        <h1 class="page-title">把计划调成你的</h1>
        <p class="page-sub">数据只保存在这台设备里；换手机前记得备份。</p>
      </div>

      <div class="sec-head"><h2 class="sec-title">计划设置</h2><span class="sec-note">随时可以改</span></div>
      <div class="settings-group">
        <div class="setting-row">
          <div><div class="label">本阶段开始日期</div><div class="hint">第 1 天从这一天算起</div></div>
          <input type="date" id="startDateInput" value="${state.startDate}" aria-label="本阶段开始日期">
        </div>
        <div class="setting-row">
          <div><div class="label">日历提醒时间</div><div class="hint">只用于下载 .ics 日历提醒</div></div>
          <input type="time" id="reminderTimeInput" value="${state.settings.reminderTime}" aria-label="日历提醒时间">
        </div>
      </div>
      <div class="btn-row" style="margin-top:10px">
        <button class="btn soft small" type="button" data-action="restart-plan">从今天重新开始</button>
        <button class="btn ghost small" type="button" data-action="show-install">${standalone ? '已安装到主屏幕' : '安装到手机'}</button>
      </div>

      <div class="sec-head"><h2 class="sec-title">提醒与备份</h2></div>
      <div class="data-card card">
        <h3>日历提醒</h3>
        <p>把 28 天的跟练写进手机日历，每天到点提醒；视频链接会放在日程备注里。</p>
        <button class="btn soft small" type="button" data-action="download-ics">下载 .ics 日历提醒</button>
      </div>
      <div class="data-card card" style="margin-top:9px">
        <h3>数据备份</h3>
        <p>更新内容或页面不会清掉打卡、体重和围度。升级、导入、清空前会自动备份；换手机或清缓存前，也建议导出一份文件。</p>
        <div class="btn-row">
          <button class="btn soft small" type="button" data-action="create-backup">立即备份</button>
          <button class="btn ghost small" type="button" data-action="export-data">导出文件</button>
          <button class="btn ghost small" type="button" data-action="import-data">导入文件（合并）</button>
        </div>
        <input type="file" id="importFile" accept="application/json,.json" hidden>
      </div>
      <div class="data-card card" style="margin-top:9px">
        <h3>历史备份</h3>
        <p>自动保留最近 ${MAX_BACKUPS} 份。恢复前会先备份当前状态；恢复会替换当前数据，请确认后再点。</p>
        <div class="entry-list">${backupRows}</div>
      </div>
      <div class="data-card card" style="margin-top:9px">
        <h3>检查更新</h3>
        <p>内容版本：${esc(contentMeta.version || '默认')}。内容更新不用重装，重新打开或点下面按钮即可；页面代码更新后重新打开生效。</p>
        <div class="btn-row">
          <button class="btn ghost small" type="button" data-action="check-update">检查内容更新</button>
          <button class="btn ghost small" type="button" data-action="refresh-app">刷新应用</button>
        </div>
      </div>
      <div class="data-card card" style="margin-top:9px">
        <h3>清空数据</h3>
        <p>会删除打卡、体重、围度、反馈记录；清空前会自动备份，可在“历史备份”里恢复。开始日期会恢复为今天。</p>
        <button class="btn danger small" type="button" data-action="reset-data">清空所有记录</button>
      </div>

      <div class="sec-head"><h2 class="sec-title">安装到手机</h2><span class="sec-note">像 App 一样打开</span></div>
      <div class="data-card card">
        <ol class="install-steps">
          <li><b>iPhone</b>：用 Safari 打开本页 → 底部“分享” → “添加到主屏幕” → “添加”。</li>
          <li><b>Android</b>：用 Chrome 打开 → 右上角 ⋮ → “安装应用”或“添加到主屏幕”。</li>
          <li><b>电脑</b>：Edge / Chrome 地址栏右侧安装图标。</li>
        </ol>
        ${secureNote}
      </div>

      <div class="about-text">
        轻盈 28 是一个本地网页应用，不需要注册，不上传个人数据。点开视频会优先唤起 B 站 App，未安装则打开网页版；视频版权归原作者，链接可能随作者调整而变化。本应用不提供医疗建议；如果喘气是医生诊断过的问题，请先按医嘱确定运动上限。
      </div>
      <p class="footer-note">轻一点，慢一点，也是在向前。</p>
    `;
  }

  /* ------------------------------------------------------------------ *
   *  Render + navigation
   * ------------------------------------------------------------------ */
  const RENDERERS = {
    today: renderToday,
    plan: renderPlan,
    diet: renderDiet,
    progress: renderProgress,
    settings: renderSettings
  };

  function render() {
    const view = RENDERERS[ui.view] ? ui.view : 'today';
    Object.keys(RENDERERS).forEach(name => {
      document.getElementById(`view-${name}`).classList.toggle('active', name === view);
    });
    document.getElementById(`view-${view}`).innerHTML = RENDERERS[view]();
    document.querySelectorAll('.tab').forEach(tab => {
      tab.classList.toggle('is-active', tab.dataset.view === view);
    });
  }

  function switchView(view) {
    if (!RENDERERS[view]) return;
    ui.view = view;
    if (view === 'plan' && !ui.planWeek) {
      const info = planInfo(todayStr());
      ui.planWeek = info.before ? 1 : info.week;
    }
    closeSheet();
    render();
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------ *
   *  Toast / sheet
   * ------------------------------------------------------------------ */
  let toastTimer = null;
  function toast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function openSheet(title, html) {
    document.getElementById('sheetTitle').textContent = title;
    document.getElementById('sheetBody').innerHTML = html;
    document.getElementById('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSheet() {
    const sheet = document.getElementById('sheet');
    if (sheet && !sheet.hidden) {
      sheet.hidden = true;
      document.body.style.overflow = '';
    }
  }

  function stageGuideHtml() {
    const g = stageGuide();
    const sections = (g.sections || []).map(s => `
      <div class="guide-block">
        <h3>${esc(s.title || '')}</h3>
        ${s.text ? `<p>${esc(s.text)}</p>` : ''}
        ${Array.isArray(s.items) && s.items.length ? `<ul>${s.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
      </div>`).join('');
    return `
      <p class="guide-sub">${esc(g.subtitle || '')}</p>
      ${sections}
      <button class="btn primary block" type="button" data-action="accept-guide" style="margin-top:14px">我已知晓，开始训练</button>`;
  }

  function showStageGuide() {
    const g = stageGuide();
    openSheet(g.title || '本阶段说明', stageGuideHtml());
  }

  let guidePrompted = false;
  function maybeShowStageGuide() {
    if (guidePrompted) return;
    const g = stageGuide();
    if (g && g.id && state.stageGuideId !== g.id) {
      guidePrompted = true;
      showStageGuide();
    }
  }

  function showInstallSheet() {
    const secureNote = window.isSecureContext
      ? ''
      : '<div class="sheet-note">当前是 HTTP 地址：打卡可用，但 iPhone 离线安装需要 HTTPS 部署。发布到 HTTPS 后，再按上面的步骤“添加到主屏幕”。</div>';
    openSheet('安装到手机', `
      <p style="margin-top:0">装到主屏幕后，打开就像 App；打卡数据保存在本机。</p>
      <h3>iPhone（Safari）</h3>
      <ol class="install-steps">
        <li>用 <b>Safari</b> 打开本页面（不要在微信/QQ 内置浏览器里打开）。</li>
        <li>点底部中间的“分享”按钮。</li>
        <li>下滑找到“<b>添加到主屏幕</b>”。</li>
        <li>点右上角“添加”。</li>
      </ol>
      <h3>Android</h3>
      <ol class="install-steps">
        <li>用 Chrome 打开本页面。</li>
        <li>右上角 ⋮ → “安装应用”或“添加到主屏幕”。</li>
      </ol>
      <h3>电脑</h3>
      <p>Edge / Chrome 地址栏右侧会出现安装图标，点一下即可。</p>
      ${secureNote}
    `);
  }

  /* ------------------------------------------------------------------ *
   *  Bilibili deep links
   * ------------------------------------------------------------------ */
  function openVideoWeb(key) {
    if (!VIDEOS[key]) return;
    window.open(videoUrl(key), '_blank', 'noopener,noreferrer');
  }

  function openVideo(key) {
    if (!VIDEOS[key]) return;
    const ua = navigator.userAgent || '';
    const mobile = /iPhone|iPad|iPod|Android/i.test(ua);
    if (!mobile) {
      openVideoWeb(key);
      return;
    }
    const web = videoUrl(key);
    const scheme = videoScheme(key);
    let left = false;
    let timer = null;
    const cleanup = () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
    const onVisibility = () => {
      if (document.hidden) {
        left = true;
        cleanup();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    timer = setTimeout(() => {
      cleanup();
      if (!left) window.location.href = web;
    }, 1700);
    window.location.href = scheme;
  }

  /* ------------------------------------------------------------------ *
   *  Calendar (.ics)
   * ------------------------------------------------------------------ */
  function icsEscape(value) {
    return String(value)
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }

  function icsDate(dateStr, timeStr) {
    const [y, m, d] = dateStr.split('-');
    const [hh, mm] = timeStr.split(':');
    return `${y}${m}${d}T${hh}${mm}00`;
  }

  function addMinutesToTime(timeStr, minutes) {
    const [h, m] = timeStr.split(':').map(Number);
    let total = h * 60 + m + minutes;
    total = ((total % 1440) + 1440) % 1440;
    return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
  }

  function foldLine(line) {
    try {
      const encoder = new TextEncoder();
      if (encoder.encode(line).length <= 75) return line;
      const parts = [];
      let current = '';
      let bytes = 0;
      for (const ch of line) {
        const size = encoder.encode(ch).length;
        const limit = parts.length === 0 ? 75 : 74;
        if (bytes + size > limit) {
          parts.push(current);
          current = ` ${ch}`;
          bytes = 1 + size;
        } else {
          current += ch;
          bytes += size;
        }
      }
      parts.push(current);
      return parts.join('\r\n');
    } catch (err) {
      return line;
    }
  }

  function buildICS() {
    const time = state.settings.reminderTime || '19:30';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    const appUrl = location.href.split('#')[0];
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//QingYing28//CN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:轻盈28 · 4周跟练',
      'X-WR-TIMEZONE:Asia/Shanghai'
    ];
    for (let i = 0; i < 28; i += 1) {
      const date = addDays(state.startDate, i);
      const week = Math.floor(i / 7) + 1;
      const day = daysForWeek(week)[i % 7];
      const v = VIDEOS[day.key];
      const label = day.alt ? `${v.title}，或 ${VIDEOS[day.alt].title}` : v.title;
      const desc = [
        `第 ${week} 周 · D${(i % 7) + 1}`,
        v.title,
        videoUrl(day.key),
        '强度底线：能说短句；咽干、咳嗽、胸闷、头晕就停。',
        `打开轻盈28打卡：${appUrl}`
      ].join('\n');
      lines.push(
        'BEGIN:VEVENT',
        `UID:qingying28-${date}-${i}@local`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${icsDate(date, time)}`,
        `DTEND:${icsDate(date, addMinutesToTime(time, 30))}`,
        `SUMMARY:${icsEscape(`轻盈28 · 第${week}周 · ${label}`)}`,
        `DESCRIPTION:${icsEscape(desc)}`,
        `URL:${videoUrl(day.key)}`,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${icsEscape(`该跟练啦：${v.title}`)}`,
        'TRIGGER:-PT10M',
        'END:VALARM',
        'END:VEVENT'
      );
    }
    lines.push('END:VCALENDAR');
    return lines.map(foldLine).join('\r\n') + '\r\n';
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  /* ------------------------------------------------------------------ *
   *  Actions
   * ------------------------------------------------------------------ */
  function handleAction(action, el) {
    switch (action) {
      case 'open-video':
        openVideo(el.dataset.video);
        break;
      case 'open-video-web':
        openVideoWeb(el.dataset.video);
        break;
      case 'mark-full': {
        if (statusOf(todayStr()) === 'rest') setStatus(todayStr(), 'normal');
        markWorkout(todayStr(), 'full');
        render();
        toast('今天完成啦，做得很好');
        break;
      }
      case 'mark-min': {
        if (statusOf(todayStr()) === 'rest') setStatus(todayStr(), 'normal');
        markWorkout(todayStr(), 'min');
        render();
        toast('5 分钟也算，连续性最重要');
        break;
      }
      case 'set-status': {
        const value = el.dataset.status;
        if (!['normal', 'light', 'rest'].includes(value)) break;
        setStatus(todayStr(), value);
        render();
        if (value === 'normal') toast('今天按正常强度来');
        else if (value === 'light') toast('今天按轻量版，少做一点');
        else toast('今天先休息，不算断签');
        break;
      }
      case 'set-feedback': {
        const key = el.dataset.key;
        const value = el.dataset.value;
        if (!['intensity', 'throat'].includes(key)) break;
        setFeedback(todayStr(), key, value);
        render();
        break;
      }
      case 'show-stage-guide':
        showStageGuide();
        break;
      case 'accept-guide': {
        state.stageGuideId = stageGuide().id || '';
        saveState();
        closeSheet();
        render();
        toast('知道了，开始吧');
        break;
      }
      case 'create-backup': {
        const item = addBackup('手动备份', state);
        render();
        toast(item ? '已保存一份备份' : '备份失败，请检查浏览器存储');
        break;
      }
      case 'restore-backup': {
        const backup = readBackups().find(b => b.id === el.dataset.id);
        if (!backup) { toast('没有找到这份备份'); break; }
        if (!window.confirm('恢复会替换当前数据；恢复前会先自动备份当前状态。继续吗？')) break;
        addBackup('恢复前的自动备份', state);
        state = normalizeState(backup.data);
        saveState();
        ui.planWeek = null;
        render();
        window.scrollTo(0, 0);
        toast('已恢复备份');
        break;
      }
      case 'undo-workout': {
        undoWorkout(todayStr());
        render();
        toast('已撤销今天的跟练记录');
        break;
      }
      case 'toggle-check': {
        const key = el.dataset.key;
        const date = todayStr();
        const current = checkOf(date);
        const next = !current[key];
        if (key === 'workout' && next && statusOf(date) === 'rest') setStatus(date, 'normal');
        setCheck(date, key, next);
        render();
        if (next && key === 'workout') toast('已记录今天的跟练');
        if (next && CHECK_ITEMS.every(item => !!checkOf(date)[item.key])) toast('今天的五件小事都完成了 🌿');
        break;
      }
      case 'switch-plan-week':
        ui.planWeek = Number(el.dataset.week) || 1;
        render();
        break;
      case 'start-today':
        state.startDate = todayStr();
        saveState();
        render();
        toast('就从今天开始');
        break;
      case 'restart-plan':
        if (!window.confirm('会把第 1 天设为今天，历史记录会保留。继续吗？')) return;
        state.startDate = todayStr();
        saveState();
        ui.planWeek = 1;
        render();
        toast('已从今天重新开始');
        break;
      case 'download-ics':
        downloadFile('轻盈28-日历提醒.ics', buildICS(), 'text/calendar;charset=utf-8');
        toast('已生成日历文件，导入手机日历即可');
        break;
      case 'export-data':
        downloadFile('轻盈28-数据备份.json', JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2), 'application/json;charset=utf-8');
        toast('备份文件已生成');
        break;
      case 'import-data':
        document.getElementById('importFile')?.click();
        break;
      case 'reset-data':
        if (window.confirm('确定清空所有打卡、体重、围度和反馈记录吗？清空前会自动备份，可在“历史备份”里恢复。')) {
          addBackup('清空前的自动备份', state);
          state = freshState();
          saveState();
          ui.view = 'today';
          ui.planWeek = null;
          render();
          window.scrollTo(0, 0);
          toast('已清空，可在历史备份里恢复');
        }
        break;
      case 'delete-weight': {
        const date = el.dataset.date;
        if (!window.confirm(`删除 ${date} 的体重记录？`)) return;
        state.weights = state.weights.filter(w => w.date !== date);
        saveState();
        render();
        toast('已删除体重记录');
        break;
      }
      case 'delete-measure': {
        const date = el.dataset.date;
        if (!window.confirm(`删除 ${date} 的围度记录？`)) return;
        state.measures = state.measures.filter(m => m.date !== date);
        saveState();
        render();
        toast('已删除围度记录');
        break;
      }
      case 'show-install': {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt = null;
        } else {
          showInstallSheet();
        }
        break;
      }
      case 'check-update':
        loadRemoteContent(true);
        break;
      case 'refresh-app':
        window.location.reload();
        break;
      case 'close-sheet':
        closeSheet();
        break;
      default:
        break;
    }
  }

  /* ------------------------------------------------------------------ *
   *  Event wiring
   * ------------------------------------------------------------------ */
  document.addEventListener('click', event => {
    const tab = event.target.closest('.tab[data-view]');
    if (tab) {
      switchView(tab.dataset.view);
      return;
    }
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) handleAction(actionEl.dataset.action, actionEl);
  });

  document.addEventListener('submit', event => {
    const form = event.target;
    if (form.id === 'weightForm') {
      event.preventDefault();
      const fd = new FormData(form);
      const date = String(fd.get('date') || todayStr());
      const kg = Number(fd.get('kg'));
      if (!Number.isFinite(kg) || kg < 20 || kg > 300) {
        toast('请输入 20–300 之间的体重');
        return;
      }
      const existing = state.weights.find(w => w.date === date);
      if (existing) existing.kg = kg;
      else state.weights.push({ date, kg });
      state.weights = dedupeByDate(state.weights);
      saveState();
      render();
      toast('已记录体重');
    } else if (form.id === 'measureForm') {
      event.preventDefault();
      const fd = new FormData(form);
      const date = String(fd.get('date') || todayStr());
      const waist = numOrNull(fd.get('waist'));
      const arm = numOrNull(fd.get('arm'));
      const hip = numOrNull(fd.get('hip'));
      if (waist === null && arm === null && hip === null) {
        toast('至少填一个围度数字');
        return;
      }
      const existing = state.measures.find(m => m.date === date);
      if (existing) {
        existing.waist = waist;
        existing.arm = arm;
        existing.hip = hip;
      } else {
        state.measures.push({ date, waist, arm, hip });
      }
      state.measures = dedupeByDate(state.measures);
      saveState();
      render();
      toast('已记录围度');
    }
  });

  document.addEventListener('change', event => {
    const target = event.target;
    if (target.id === 'startDateInput') {
      if (!target.value) return;
      state.startDate = target.value;
      saveState();
      ui.planWeek = null;
      render();
      toast('开始日期已更新');
    } else if (target.id === 'reminderTimeInput') {
      state.settings.reminderTime = target.value || '19:30';
      saveState();
      toast('提醒时间已保存，重新下载日历生效');
    } else if (target.id === 'importFile') {
      const file = target.files && target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!window.confirm('导入会合并到当前数据（同一天以文件为准），并先自动备份当前状态。继续吗？')) {
            target.value = '';
            return;
          }
          addBackup('导入前的自动备份', state);
          state = mergeStateFromImport(state, parsed);
          saveState();
          ui.planWeek = null;
          render();
          toast('已合并导入，可在历史备份恢复');
        } catch (err) {
          toast('文件格式不对，导入失败');
        }
        target.value = '';
      };
      reader.readAsText(file);
    }
  });

  document.getElementById('sheet').addEventListener('click', event => {
    if (event.target.id === 'sheet') closeSheet();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSheet();
  });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    toast('已安装到主屏幕');
  });

  /* ------------------------------------------------------------------ *
   *  Boot
   * ------------------------------------------------------------------ */
  if (isStandalone()) {
    const installBtn = document.getElementById('installBtn');
    if (installBtn) installBtn.style.display = 'none';
  }

  function showUpdateBanner() {
    const banner = document.getElementById('updateBanner');
    if (banner) banner.hidden = false;
  }

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(registration => {
        if (registration.waiting && navigator.serviceWorker.controller) showUpdateBanner();
        registration.update().catch(() => {});
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdateBanner();
            }
          });
        });
        setInterval(() => registration.update().catch(() => {}), 60 * 60 * 1000);
      }).catch(() => {});
    });
  }

  render();
  const guideTimer = setTimeout(() => {
    if (!state.stageGuideId) maybeShowStageGuide();
  }, 900);
  loadRemoteContent(false).then(() => {
    clearTimeout(guideTimer);
    maybeShowStageGuide();
  });
})();
