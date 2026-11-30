export type ProjectCategory = 'field-lab' | 'benchmarks' | 'agent-tools' | 'worlds';

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  language: string;
  form: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
  cloneCmd: string;
}

export interface WorkbenchItem {
  id: string;
  label: string;
  repoUrl: string;
  tagline: string;
  command: string;
  output: string;
}

export const CATEGORY_LABELS: Record<'all' | ProjectCategory, string> = {
  all: '全部项目',
  'field-lab': '实战工坊与评审',
  benchmarks: '量化与基准评测',
  'agent-tools': '多模型协作与插件',
  worlds: '科幻与独立游戏',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'field-lab',
    name: '实战工坊 / Field Lab',
    category: 'field-lab',
    categoryLabel: '实战工坊与评审',
    language: 'Markdown / Python',
    form: '工具索引',
    summary:
      '给 AI 编程智能体用的实战工具总集。每个工具都源自真实项目里反复踩过的坑，强调通用、有实证依据且小而独立。',
    repoUrl: 'https://github.com/liuyejinghong/field-lab',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/field-lab.git',
  },
  {
    id: 'overfit-guard',
    name: 'overfit-guard',
    category: 'field-lab',
    categoryLabel: '实战工坊与评审',
    language: 'Python 标准库',
    form: 'CLI + Agent Skill',
    summary:
      '零第三方依赖的 6 层回测与参数试验池过拟合审计工具：覆盖复利放大偏差、发现/留出切分、刀切检验、PSR/DSR、CSCV/PBO、Hansen SPA 与跨资产零重调测谎仪。',
    repoUrl: 'https://github.com/liuyejinghong/overfit-guard',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/overfit-guard.git',
  },
  {
    id: 'maintainability-scorecard',
    name: 'maintainability-scorecard',
    category: 'field-lab',
    categoryLabel: '实战工坊与评审',
    language: 'Python 标准库',
    form: 'CLI + Agent Skill',
    summary:
      '面向 Python 代码库的结构体检记分卡：跨多个 Git 提交并行量测巨型函数、圈复杂度分布、循环依赖三视图、跨文件私有访问与兼容残留。',
    repoUrl: 'https://github.com/liuyejinghong/maintainability-scorecard',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/maintainability-scorecard.git',
  },
  {
    id: 'review-standard',
    name: 'review-standard',
    category: 'field-lab',
    categoryLabel: '实战工坊与评审',
    language: 'Markdown / Skill',
    form: 'Agent Skill',
    summary:
      '面向智能体协作的代码审查标准与多审查者编排规范：按风险分级分配审查者与分路，规定发现的准入证据、独立核实与何时停机。',
    repoUrl: 'https://github.com/liuyejinghong/review-standard',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/review-standard.git',
  },
  {
    id: 'game-design-review',
    name: 'game-design-review',
    category: 'field-lab',
    categoryLabel: '实战工坊与评审',
    language: 'Python / Skill',
    form: 'Agent Skill',
    summary:
      '以游戏策划而非 QA 视角做的黑盒试玩评审工具：围绕四把尺子、文字期到像素期阶段校准与红队挑刺，回答设计本身是否成立。',
    repoUrl: 'https://github.com/liuyejinghong/game-design-review',
    cloneCmd: 'git clone https://github.com/liuyejinghong/game-design-review.git',
  },
  {
    id: 'tripwire-bench-site',
    name: 'Tripwire Bench · 踩雷榜',
    category: 'benchmarks',
    categoryLabel: '量化与基准评测',
    language: 'Benchmark / Web',
    form: '在线评测榜单',
    summary:
      '量化交易系统编程评测榜单。题目全部脱敏还原自真实项目中反复发生并已修复的隐蔽故障，闭卷对比哪个模型更适合构建与维护交易系统。',
    repoUrl: 'https://github.com/liuyejinghong/tripwire-bench-site',
    liveUrl: 'https://liuyejinghong.github.io/tripwire-bench-site/',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/tripwire-bench-site.git',
  },
  {
    id: 'qporter-lite',
    name: 'Qporter-Lite',
    category: 'benchmarks',
    categoryLabel: '量化与基准评测',
    language: 'Python',
    form: '本地交易工作台',
    summary:
      '面向币安 U 本位永续合约的轻量级本地与私网交易框架，固定沿回测、模拟盘到实盘三条递进路径推进策略验证。',
    repoUrl: 'https://github.com/liuyejinghong/Qporter-Lite',
    cloneCmd: 'git clone https://github.com/liuyejinghong/Qporter-Lite.git',
  },
  {
    id: 'sol-worker-routing-codex',
    name: 'sol-worker-routing-codex',
    category: 'agent-tools',
    categoryLabel: '多模型协作与插件',
    language: 'Shell / Skill',
    form: 'Codex 工作流',
    summary:
      '由 Codex 统筹分工并保留各模型原生能力的多智能体路由方案，内置反过度防御约束与有界任务派发协议。',
    repoUrl: 'https://github.com/liuyejinghong/sol-worker-routing-codex',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/sol-worker-routing-codex.git',
  },
  {
    id: 'claude-workflow',
    name: 'Claude-workflow',
    category: 'agent-tools',
    categoryLabel: '多模型协作与插件',
    language: 'TypeScript',
    form: '多模型编排',
    summary:
      '在 Claude Code 主会话内按岗位把编码、检索与独立复核委托给不同模型子代理，让写代码与验代码彻底分离。',
    repoUrl: 'https://github.com/liuyejinghong/Claude-workflow',
    cloneCmd: 'git clone https://github.com/liuyejinghong/Claude-workflow.git',
  },
  {
    id: 'agy-pi',
    name: 'Agy Pi',
    category: 'agent-tools',
    categoryLabel: '多模型协作与插件',
    language: 'JavaScript',
    form: 'Antigravity 插件',
    summary:
      '面向 Antigravity 的零外部依赖外部模型侧栏管理、洁净室只读对抗审查与闭卷多模型基准运行器，自动同步本地 Magpie 目录。',
    repoUrl: 'https://github.com/liuyejinghong/agy-pi',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/agy-pi.git',
  },
  {
    id: 'agy-hud',
    name: 'Agy HUD',
    category: 'agent-tools',
    categoryLabel: '多模型协作与插件',
    language: 'JavaScript',
    form: 'Antigravity 插件',
    summary:
      '停靠在 Antigravity 右侧辅助栏的本地实时监控插件，零外部依赖，直观展示各模型生成速度、首字延迟与上下文窗口水位。',
    repoUrl: 'https://github.com/liuyejinghong/agy-hud',
    cloneCmd: 'git clone https://github.com/liuyejinghong/agy-hud.git',
  },
  {
    id: 'tokly',
    name: 'Tokly',
    category: 'agent-tools',
    categoryLabel: '多模型协作与插件',
    language: 'Swift',
    form: 'macOS 原生应用',
    summary:
      '开源原生 macOS 应用，在菜单栏与桌面小组件里实时汇总这台 Mac 的本地 AI Token 用量与预估开销。',
    repoUrl: 'https://github.com/liuyejinghong/Tokly',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/Tokly.git',
  },
  {
    id: 'yudian-universe',
    name: '《余电 · Residual Charge》',
    category: 'worlds',
    categoryLabel: '科幻与独立游戏',
    language: 'Markdown / Unity',
    form: '科幻小说与独立游戏',
    summary:
      '关于火星硅基文明的十二章中篇科幻小说、正典设定档案与同名火星前哨生存建造独立游戏企划。六十七年后，灯依然亮着。',
    repoUrl: 'https://github.com/liuyejinghong/yudian-universe',
    liveUrl: 'https://liuyejinghong.github.io/yudian-universe/',
    featured: true,
    cloneCmd: 'git clone https://github.com/liuyejinghong/yudian-universe.git',
  },
];

export const WORKBENCH_ITEMS: WorkbenchItem[] = [
  {
    id: 'overfit-guard',
    label: 'overfit-guard',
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
    id: 'maintainability-scorecard',
    label: 'scorecard',
    repoUrl: 'https://github.com/liuyejinghong/maintainability-scorecard',
    tagline: '跨 Git 快照的 Python 项目结构体检',
    command: 'python3 scripts/scorecard.py --repo . --revs HEAD~20 HEAD --format markdown',
    output: `生产代码规模        191 files / 120,050 LOC (不含空行与注释)
复杂度 >= 25 函数   281 个函数占全部函数代码 42.0%
超 500 行文件       46 个文件占全部生产代码 81.0%
循环依赖与耦合      最大强连通环 45 文件 (模块加载期 9 文件) / 跨文件私有访问 465 处
异常与兼容残留      broad except 616 处 / legacy & deprecated 残留 415 处`,
  },
  {
    id: 'review-standard',
    label: 'review-standard',
    repoUrl: 'https://github.com/liuyejinghong/review-standard',
    tagline: '按风险分级编排多审查者的智能体审查契约',
    command: 'git clone https://github.com/liuyejinghong/review-standard.git ~/.claude/skills/review-standard',
    output: `风险分级            低风险单审 / 中风险双路并行 / 高风险异构复核与实盘边界终审
发现准入规则        每条结论必须给出精确文件行号、可达失败路径与最小复现依据
读写彻底分离        实现者不自审；审查者只读出裁定，由主控核实后派发修复与复审
止损与退出条件      两轮修复仍冒新缺陷时停线重查设计流程，不无限打补丁`,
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
