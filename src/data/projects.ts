import catalog from './catalog.generated.json';

export type ProjectCategory = 'quant-kb' | 'field-lab' | 'agent-tools' | 'worlds';

export interface ProjectItem {
  id: string;
  repoName: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  language: string;
  form: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
  priority?: number;
  cloneCmd: string;
  stars: number;
  pushedAt: string;
  autoDiscovered?: boolean;
}

export interface WorkbenchItem {
  id: string;
  label: string;
  repoUrl: string;
  tagline: string;
  command: string;
  output: string;
}

export interface KbRecentCard {
  id: string;
  title: string;
  summary: string;
  domain: string;
  updated: string;
  url: string;
}

export const CATEGORY_LABELS: Record<'all' | ProjectCategory, string> = {
  all: '全部项目',
  'quant-kb': '量化知识与验真',
  'field-lab': '工程治理与评审',
  'agent-tools': '多模型与插件',
  worlds: '科幻与独立游戏',
};

interface CuratedProjectMeta {
  repoName: string;
  id?: string;
  name: string;
  category: ProjectCategory;
  language: string;
  form: string;
  summary: string;
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
  priority: number;
}

const CURATED: CuratedProjectMeta[] = [
  {
    repoName: 'quant-field-notes',
    name: 'Quant Field Notes · 量化实战知识库',
    category: 'quant-kb',
    language: 'Markdown / Python',
    form: '在线知识图谱 + Agent Skill',
    summary: `不卖课，不吹圣杯，先写清怎么会亏钱。${catalog.kb.cardCount} 篇覆盖策略、盘口与暴雷复盘的实战笔记，可在线读图谱，也可 30 秒外挂进 AI 助手。`,
    liveUrl: 'https://liuyejinghong.github.io/quant-field-notes-web/',
    liveLabel: '在线阅读',
    featured: true,
    priority: 100,
  },
  {
    repoName: 'overfit-guard',
    name: 'overfit-guard',
    category: 'quant-kb',
    language: 'Python 标准库',
    form: 'CLI + Agent Skill',
    summary:
      '给“纸面高夏普”测谎。零依赖 6 层统计审计（DSR / PBO / SPA / 参数高原），专抓样本内自欺与参数悬崖。',
    featured: true,
    priority: 95,
  },
  {
    repoName: 'trade-autopsy',
    name: 'trade-autopsy',
    category: 'quant-kb',
    language: 'Python 标准库',
    form: 'CLI + Agent Skill',
    summary:
      '改策略前先做亏损尸检。逐笔算清亏钱到底是因为方向看错、止损被插针，还是被手续费和资金费率磨死的。',
    featured: true,
    priority: 92,
  },
  {
    repoName: 'tripwire-bench-site',
    name: 'Tripwire Bench · 踩雷榜',
    category: 'quant-kb',
    language: 'Benchmark / Web',
    form: '在线评测榜单',
    summary:
      '拿真实交易系统修过的隐蔽大坑考大模型。不看通用跑分，只看谁写出来的实盘代码不会炸。',
    liveUrl: 'https://liuyejinghong.github.io/tripwire-bench-site/',
    liveLabel: '查看榜单',
    featured: true,
    priority: 88,
  },
  {
    repoName: 'field-lab',
    name: 'Field Lab · 实战工坊总集',
    category: 'field-lab',
    language: 'Markdown / Python',
    form: '开源工具索引',
    summary:
      '不造炫技概念，只收真实项目里被逼出来的 AI 编程工具。每个组件都独立可拆、有实证边界。',
    featured: true,
    priority: 86,
  },
  {
    repoName: 'review-standard',
    name: 'review-standard',
    category: 'field-lab',
    language: 'Markdown / Skill',
    form: 'Agent Skill',
    summary:
      '写代码的不能自己审自己。把风险分级、异构交叉核查与两轮停线止损写成可执行的 AI 审查协议。',
    featured: true,
    priority: 84,
  },
  {
    repoName: 'maintainability-scorecard',
    name: 'maintainability-scorecard',
    category: 'field-lab',
    language: 'Python 标准库',
    form: 'CLI + Agent Skill',
    summary:
      '给 Python 代码库做跨提交结构体检，不打模糊总分——直接标出巨型函数、循环依赖、私有越权和兼容残留。',
    featured: true,
    priority: 82,
  },
  {
    repoName: 'agy-pi',
    name: 'Agy Pi',
    category: 'agent-tools',
    language: 'JavaScript',
    form: 'Antigravity 插件',
    summary:
      '不污染主工作区，给 Antigravity 挂一个干净只读的异构模型陪审团与闭卷跑分器。',
    featured: true,
    priority: 80,
  },
  {
    repoName: 'sol-worker-routing-codex',
    name: 'sol-worker-routing-codex',
    category: 'agent-tools',
    language: 'Shell / Skill',
    form: 'Codex 工作流',
    summary:
      '让 Codex 按专长派发子任务并保留各模型原生能力，用有界路由防过度防御和上下文漂移。',
    featured: true,
    priority: 78,
  },
  {
    repoName: 'yudian-universe',
    name: '《余电 · Residual Charge》',
    category: 'worlds',
    language: 'Markdown / Unity',
    form: '科幻小说与独立游戏',
    summary:
      '火星上停运六十七年的硅基前哨，灯还亮着。十二章科幻中篇、世界观档案与同名独立游戏企划。',
    liveUrl: 'https://liuyejinghong.github.io/yudian-universe/',
    liveLabel: '进入余电宇宙',
    featured: true,
    priority: 76,
  },
  {
    repoName: 'agy-hud',
    name: 'Agy HUD',
    category: 'agent-tools',
    language: 'JavaScript',
    form: 'Antigravity 插件',
    summary:
      '停在 Antigravity 侧栏的零依赖实时仪表盘，一眼盯住生成速度、首字延迟、上下文水位与额度池。',
    priority: 74,
  },
  {
    repoName: 'agy-localpilot',
    name: 'Agy LocalPilot',
    category: 'agent-tools',
    language: 'C# / JavaScript',
    form: 'Unity 6 AI 试玩插件',
    summary:
      '给 Unity 6 用的零 GC AI 试玩控制框架，三层决策路由配实时 Sidecar 遥测，把黑盒试玩变成可回放工程。',
    priority: 72,
  },
  {
    repoName: 'Tokly',
    name: 'Tokly',
    category: 'agent-tools',
    language: 'Swift',
    form: 'macOS 原生应用',
    summary:
      '原生 macOS 菜单栏与桌面小组件，实时盯着这台 Mac 上跑掉的本地 AI Token 与真实账单。',
    priority: 70,
  },
  {
    repoName: 'Claude-workflow',
    name: 'Claude-workflow',
    category: 'agent-tools',
    language: 'TypeScript',
    form: '多模型编排',
    summary:
      '在 Claude Code 里把编码、检索和独立复核拆给不同模型，彻底把“写代码”与“验代码”隔开。',
    priority: 68,
  },
  {
    repoName: 'Qporter-Lite',
    name: 'Qporter-Lite',
    category: 'quant-kb',
    language: 'Python',
    form: '本地交易框架',
    summary:
      '面向币安 U 本位永续合约的轻量交易框架，强制沿回测、模拟盘到实盘三条边界递进验证。',
    priority: 66,
  },
  {
    repoName: 'game-design-review',
    name: 'game-design-review',
    category: 'worlds',
    language: 'Python / Skill',
    form: 'Agent Skill',
    summary:
      '站游戏策划而非 QA 视角做黑盒试玩评审：四把尺子加红队挑刺，直接回答玩法本身到底成不成立。',
    priority: 64,
  },
  {
    repoName: 'ai-mud',
    name: 'AI MUD',
    category: 'worlds',
    language: 'TypeScript',
    form: '受控 AI 叙事游戏',
    summary:
      '服务端权威状态的暗黑奇幻 Web MUD，实验如何给 AI 叙事套上硬规则边界而不失自由度。',
    priority: 62,
  },
];

function inferCategory(name: string, description: string, topics: string[]): ProjectCategory {
  const hay = `${name} ${description} ${topics.join(' ')}`.toLowerCase();
  if (/(quant|trade|overfit|backtest|tripwire|qporter|market)/.test(hay)) return 'quant-kb';
  if (/(game|mud|yudian|unity|sci-fi|fiction)/.test(hay)) return 'worlds';
  if (/(review|scorecard|field-lab|standard|audit|lint)/.test(hay)) return 'field-lab';
  return 'agent-tools';
}

const repoByName = new Map(catalog.repos.map((r) => [r.name.toLowerCase(), r]));
const curatedByName = new Map(CURATED.map((c) => [c.repoName.toLowerCase(), c]));

const mergedProjects: ProjectItem[] = [];

// 1. Add curated items enriched with live GitHub stars & pushedAt
for (const c of CURATED) {
  const live = repoByName.get(c.repoName.toLowerCase());
  const repoUrl = live?.htmlUrl || `https://github.com/${catalog.githubUser}/${c.repoName}`;
  mergedProjects.push({
    id: (c.id || c.repoName).toLowerCase(),
    repoName: live?.name || c.repoName,
    name: c.name,
    category: c.category,
    categoryLabel: CATEGORY_LABELS[c.category],
    language: c.language || live?.language || 'Open Source',
    form: c.form,
    summary: c.summary,
    repoUrl,
    liveUrl: c.liveUrl || (live?.homepage ? live.homepage : undefined),
    liveLabel: c.liveLabel || (c.liveUrl ? '访问在线站' : undefined),
    featured: c.featured,
    priority: c.priority,
    cloneCmd: `git clone ${repoUrl}.git`,
    stars: live?.stars ?? 0,
    pushedAt: live?.pushedAt ?? catalog.syncedAt,
  });
}

// 2. Automatically append newly published public repos from GitHub so catalog never goes stale
for (const r of catalog.repos) {
  if (curatedByName.has(r.name.toLowerCase())) continue;
  const cat = inferCategory(r.name, r.description, r.topics);
  mergedProjects.push({
    id: r.name.toLowerCase(),
    repoName: r.name,
    name: r.name,
    category: cat,
    categoryLabel: CATEGORY_LABELS[cat],
    language: r.language || 'Open Source',
    form: 'GitHub 开源仓库',
    summary: r.description || '自动同步自 GitHub 的公开实验仓库。',
    repoUrl: r.htmlUrl,
    liveUrl: r.homepage || undefined,
    liveLabel: r.homepage ? '访问站点' : undefined,
    featured: false,
    priority: 10 + Math.min(r.stars, 40),
    cloneCmd: `git clone ${r.htmlUrl}.git`,
    stars: r.stars,
    pushedAt: r.pushedAt,
    autoDiscovered: true,
  });
}

export const PROJECTS: ProjectItem[] = mergedProjects.sort((a, b) => {
  const pa = a.priority ?? 0;
  const pb = b.priority ?? 0;
  if (pb !== pa) return pb - pa;
  if (b.stars !== a.stars) return b.stars - a.stars;
  return b.pushedAt.localeCompare(a.pushedAt);
});

export const CATALOG_STATS = {
  syncedAt: catalog.syncedAt,
  totalRepos: PROJECTS.length,
  totalStars: catalog.totalStars,
  kbCardCount: catalog.kb.cardCount,
  kbDomainCount: catalog.kb.domainCount,
  recentKbCards: catalog.kb.recentCards as KbRecentCard[],
};

export const WORKBENCH_ITEMS: WorkbenchItem[] = [
  {
    id: 'quant-kb',
    label: 'quant-kb',
    repoUrl: 'https://github.com/liuyejinghong/quant-field-notes',
    tagline: `${catalog.kb.cardCount} 篇量化实战知识库 · 毫秒级按需检索不爆上下文`,
    command: 'quant-kb query "零费率做市 UFR" --top 3',
    output: `[1] 个人小资金零费率高频做市与容量天花板
    ↳ 零挂单费窗口、Lead-Lag 公允价与 UFR 撤单限频边界
[2] 做市核心模型：Avellaneda-Stoikov 与 GLFT 报价
    ↳ 保留价偏移、动态半价差与单边趋势库存灾难
[3] Maker-First 被动限价执行与逆向选择
    ↳ 挂单省费 vs 漏单踏空；全库 ${catalog.kb.cardCount} 篇已同步在线版`,
  },
  {
    id: 'overfit-guard',
    label: 'overfit',
    repoUrl: 'https://github.com/liuyejinghong/overfit-guard',
    tagline: '6 层零依赖回测与参数试验池过拟合体检',
    command:
      'python3 scripts/overfit_guard.py --config examples/overfit-guard.toml --markdown out/audit.md',
    output: `L1 复利与逐笔优势   clear    Δlog=+0.4120  1xΔ=+39.80%  放大=1.42x  Wilcoxon p=0.0018
L2 发现/留出一致性  clear    发现/留出 Δlog=+0.285/+0.127  子周期胜出 6/8 (75.0%)
L3 离群与周期刀切   clear    exTop3=正  exTop5=正  LOPO 5/5 正 (最大单期 29.4%)
L4 多重检验         caution  DSR=0.918  PBO=14.3%  SPA p_c=0.0320  t_HAC=2.74
L5 参数高原与悬崖   clear    PRR=0.89  NPR=100%  最大跌幅=16.2%  悬崖=False
L6 摩擦与跨领域迁移 clear    2x摩擦留存=78.5%  跨领域中位TR=0.68  测谎警报=False`,
  },
  {
    id: 'trade-autopsy',
    label: 'autopsy',
    repoUrl: 'https://github.com/liuyejinghong/trade-autopsy',
    tagline: '改策略之前，先分清亏损来自方向、止损插针还是摩擦磨损',
    command: 'python3 scripts/trade_autopsy.py --trades live_fills.csv --bars 1h.csv --out report/',
    output: `M0 实盘执行落差     fee+funding=-1.42%  滑点缺口=-0.38% (名义额加权)
M1 MAE/MFE 亏损画像 止损插针反转 34% / 方向误判 48% / 持仓回吐 18%
M2 Edge Ratio       1h=0.86  4h=1.24  12h=1.41 (入场择时边际偏弱)
M4 亏损聚集检验     Wald-Wolfowitz z=-2.61 p=0.009 (存在震荡期连亏聚集)
M6 元标签线索       Purged K-Fold AUC=0.64 ± 0.05 (波动挤压期过滤有效)`,
  },
  {
    id: 'agy-pi',
    label: 'agy-pi',
    repoUrl: 'https://github.com/liuyejinghong/agy-pi',
    tagline: '洁净室只读外部模型对抗审查与闭卷基准',
    command: 'node ~/.gemini/config/plugins/agy-pi/bin/agy-pi.mjs review --diff HEAD~1',
    output: `profile_resolver    synced local Magpie catalog (zero hardcoded model IDs)
clean_room_mode     read-only sandbox / no workspace write permissions
review_target       diff + architectural invariants + failure boundary audit
verdict_format      actionable findings with file:line + severity + exit criteria`,
  },
];
