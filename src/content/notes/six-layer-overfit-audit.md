---
title: "回测高收益不等于真优势：用六层统计检验拆穿参数过拟合"
summary: "复利曲线很容易把一次运气放大成惊人的收益率。拆解 overfit-guard 如何用六层零依赖统计检测把路径放大、离群主导与多重检验偏差逐层剥离。"
date: "2026-11-26"
topic: "量化统计审计"
readingMinutes: 7
relatedRepo: "https://github.com/liuyejinghong/overfit-guard"
relatedRepoName: "liuyejinghong/overfit-guard"
---

量化策略迭代到中期，最危险的错觉不是策略亏钱，而是“**加了一个过滤条件，六年复利收益从 +800% 飙到了 +1600%**”。如果不拆解增量来源，极易把单次极端行情的复利滚雪球误判为稳健的结构性优势。

[overfit-guard](https://github.com/liuyejinghong/overfit-guard) 用纯 Python 标准库把回测过拟合拆成 **6 个正交层级**，不给单一综合评分，而是逐层给出带文献出处的风险红黄绿灯。

## 六层统计检测架构

| 层级 | 检验目标 | 核心统计量 |
| --- | --- | --- |
| L1 复利与逐笔优势 | 区分复利放大幻觉与真实逐笔超额 | 对数财富增量 $\Delta\log$、1x 加性增量、配对 Wilcoxon 检验 |
| L2 发现/留出与子周期 | 检验时间切分留存与跨行情广度 | 发现期 vs 留出期 $\Delta\log$、留出夏普留存比、滚动子周期胜率 |
| L3 离群与周期刀切 | 排查少数暴利单或单一牛熊年主导 | 剔除前 1/3/5 笔后收益、留一周期法 LOPO 与最大单期占比 |
| L4 多重检验校正 | 修正试验池规模、相关性与非正态尾分布 | 谱有效独立试验数 $N_{\text{eff}}$、PSR/DSR、边界清洗 CSCV/PBO、Hansen SPA |
| L5 参数高原与悬崖 | 识别孤立尖峰与网格贴边 | 1D/2D 邻域留存比 PRR、邻域达标率 NPR、最大悬崖跌幅 |
| L6 摩擦与跨领域迁移 | 验证成本韧性与零重调泛化 | 2x 摩擦留存比、盈亏平衡成本倍率、未触碰资产中位迁移比 TR |

## 为什么必须同时看 L1、L4 和 L6

在连续复利下，账户终值满足：

$$
W_T = W_0 \prod_{t=1}^{T} (1 + r_t), \qquad \Delta \log W = \sum_{t=1}^{T} \log(1 + r_t^{\text{cand}}) - \sum_{t=1}^{T} \log(1 + r_t^{\text{base}})
$$

即使逐笔 1x 加性超额很微弱，只要正好踩在净值高点或低回撤起点，复利乘数也能把终值放大数倍。L1 先把复利放大倍数剥离出来，强制对齐到逐笔对数增量。

当你在同一个历史数据集上尝试了 $K$ 组候选参数时，相关性会导致真实独立试错次数小于 $K$，但远大于 $1$。L4 通过收益相关矩阵的特征值谱计算有效独立试验数 $N_{\text{eff}}$，并在计算非年化 Deflated Sharpe Ratio (DSR) 与 Combinatorially Symmetric Cross-Validation (PBO) 时纳入边界清洗，防止信息通过跨边界持仓泄漏。

最后一层 L6 是最直白的“**零重调测谎仪**”：把候选规则原封不动（不改任何参数）丢到从未参与调参的其他流动品种上，观察迁移比：

$$
\text{TR}_m = \frac{\Delta \text{Sharpe}_m^{\text{target}}}{\Delta \text{Sharpe}^{\text{discovery}}}
$$

如果在主品种上漂亮无比，换到同市场其他主流品种立刻翻负，那十有八九是在给历史噪音过拟合，而不是发现了真正的市场结构。

## 命令行快速接入

```bash
python3 scripts/overfit_guard.py \
  --config examples/overfit-guard.toml \
  --json out/overfit-audit.json \
  --markdown out/overfit-audit.md
```

运行后会同时产出机器可读的 JSON（附每项指标的公式定义与原始论文引用）和一页中文 Markdown 审计摘要，方便人和智能体共同复核。
