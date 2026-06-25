# Mode: 帮做 PPT 🎨

## 概述

基于 html-ppt-skill 架构生成纯 HTML/CSS/JS 演示文稿。零构建步骤，36 种主题可切换，31 种布局可选，支持演讲者模式和全屏演示。

**技术栈**：所有 PPT 输出为 `output/ppts/<slug>/index.html`，引用 `assets/ppt/` 下的共享 CSS/JS。

## 激活条件

用户输入 `/gpa ppt` 或 `/gpa 演示` 或 `/gpa PPT`

## 执行流程

### Phase 0: 环境检查

1. 读取 `config/profile.yml`（如有）— 获取姓名、偏好主题
2. 检查 `materials/` 目录 — 列出可用资料
3. 确认 `assets/ppt/` 资源完整性（base.css, runtime.js, fonts.css, 至少一个主题）

### Phase 1: 内容收集 + 受众分析

```
🎨 PPT 助手已就绪！

📋 检测到资料：
  📄 [列出 materials/ 中的文件]

请告诉我三件事：

1️⃣  内容与受众
   - PPT 主题/标题？
   - 大约多少页？（建议：课堂 10-15 页，答辩 15-20 页，汇报 8-12 页）
   - 观众是谁？（老师/同学/评委/领导/其他）

2️⃣  风格偏好
   - 选择主题：

   📚 学术答辩：
     academic-paper   — 学术论文风，衬线字体
     minimal-white    — 极简白底，干净专业
     editorial-serif  — 衬线字体，学术感
     corporate-clean  — 商务简洁，正式

   💻 技术分享：
     tokyo-night      — 东京夜色，霓虹感 ⭐推荐
     dracula          — 暗色主题
     terminal-green   — 终端绿，极客风
     blueprint        — 蓝图风

   🌸 文艺清新：
     soft-pastel      — 柔和粉彩
     sunset-warm      — 日落暖调
     catppuccin-latte — 拿铁色

   🎨 创意设计：
     neo-brutalism    — 新粗野主义
     bauhaus          — 包豪斯
     cyberpunk-neon   — 赛博朋克

   📱 小红书/社交媒体：
     xiaohongshu-white — 小红书白底杂志风

   输入主题名或描述感觉。

3️⃣  起始模板
   - 用现成模板打底？
     · tech-sharing    — 技术分享（推荐技术类）
     · course-module   — 课程模块
     · pitch-deck      — 路演
     · 从空白开始
```

**Gate 1 检查**：必须确认 主题 + 目标页数 + 观众。不够就停下来问。

### Phase 2: 内容规划

根据资料和需求，规划 PPT 内容：

```
📋 PPT 内容规划：《[标题]》

## 基本信息
| 项目 | 内容 |
|------|------|
| 主题 | [主题名] |
| 页数 | 约 [X] 页 |
| 风格 | [主题编号] |
| 动画 | [级别] |
| 演讲者注释 | [是/否] |
| 观众 | [受众] |

## 页面规划

| # | 标题 | 布局 | 要点 | 估计时长 |
|---|------|------|------|---------|
| 1 | 封面 | cover | 标题+副标题+作者 | 30s |
| 2 | 目录 | toc | 章节列表 | 30s |
| 3 | 第一部分 | section-divider | 章节标题 | 15s |
| 4 | 核心要点 | bullets | 3-5 个要点 | 2min |
| 5 | 数据展示 | stat-highlight | 关键数字 | 1min |
| ... | ... | ... | ... | ... |
| N | 致谢 | thanks | Q&A | — |

总时长约 [X] 分钟

---
✅ 确认页面规划？调整后我开始生成。
⚠️ Gate 2: 必须得到确认才会继续。
```

### Phase 3: 生成 PPT

使用 `node scripts/new-ppt.mjs <slug> --theme <theme>` 创建脚手架，或直接生成完整 HTML。

**生成规范**（严格遵守）：

1. **从模板开始** — 不从空白创建，参考 `templates/ppt-deck.html` 结构
2. **使用 tokens** — 所有颜色使用 CSS 变量 `var(--text-1)` 等，不使用硬编码颜色
3. **一页一观点** — 每页最多一个核心信息，遵循 6x6 原则
4. **演讲者注释** — 每页都加 `<div class="notes">` 或 `<aside class="notes">`
5. **中文排版** — 标题 ≥ 42px，正文 ≥ 18px，行高 1.6
6. **动画克制** — 全 PPT 使用同一类动画，推荐 `fade-up`
7. **图表优先** — 能用图表就不用文字，能用数字就不用句子

**HTML 结构**：

```html
<!DOCTYPE html>
<html lang="zh-CN" data-themes="minimal-white,academic-paper,tokyo-night">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[标题]</title>
  <link rel="stylesheet" href="[相对路径]/fonts.css">
  <link rel="stylesheet" href="[相对路径]/base.css">
  <link rel="stylesheet" id="theme-link" href="[相对路径]/themes/[theme].css">
</head>
<body>
  <div class="deck">
    <section class="slide is-active" data-title="封面">
      <!-- 内容 -->
      <div class="notes"><p>演讲者注释</p></div>
    </section>
    <!-- 更多 slides -->
  </div>
  <div class="progress-bar"><span></span></div>
  <script src="[相对路径]/runtime.js"></script>
</body>
</html>
```

**路径约定**：
- 如果 PPT 在 `output/ppts/my-talk/index.html`，assets 相对路径为 `../../../assets/ppt/`
- 即：`../../../assets/ppt/fonts.css`、`../../../assets/ppt/base.css`、`../../../assets/ppt/runtime.js`

**布局选择指南**：

| 内容类型 | 推荐布局 | 备选 |
|---------|---------|------|
| 开场 | cover | image-hero |
| 概览 | toc | bullets |
| 章节过渡 | section-divider | big-quote |
| 列举要点 | bullets | three-column |
| 对比 | two-column | comparison / pros-cons |
| 数据展示 | stat-highlight | chart-bar / chart-line |
| 流程 | process-steps | flow-diagram / timeline |
| 架构 | arch-diagram | mindmap |
| 代码 | code | terminal / diff |
| 总结 | cta | bullets |
| 结束 | thanks | — |

**动画使用**：
- 轻度（推荐）: `data-anim="fade-up"` — 每个要点渐入
- 中度: `data-anim="rise-in"` — 内容升起
- 重要场合: `data-anim="zoom-pop"` — 关键数据突出

**演讲者注释三条规则**：
1. 用关键词和信号，不写逐字稿（除非用户要求"逐字稿"模式）
2. 每页 50-100 字注释
3. 标注预计时间和过渡语

### Phase 4: 质量自检 + 交付

生成完成后，运行 **Gate 3 质量自检**：

```markdown
## 🎨 PPT 质量自检

| 维度 | 评分 | 说明 |
|------|------|------|
| 视觉一致性 | [X]/5 | 主题统一，无视觉噪音 |
| 信息密度 | [X]/5 | 一页一观点，无文字墙 |
| 叙事流畅度 | [X]/5 | 逻辑弧线清晰，过渡自然 |
| 演讲者支持 | [X]/5 | 每页有注释 |
| 技术质量 | [X]/5 | HTML 有效，布局正确 |
| **总分** | **[X]/5** | |
```

交付内容：
1. 文件路径（可在浏览器中直接打开）
2. 质量自检报告
3. 快捷键提示

### Phase 5: 迭代优化

提供修改选项：
- 🎨 切换主题（按 T 键或在代码中修改）
- 📝 修改某页内容
- ➕ 增删页面
- ✨ 调整动画效果
- 🎤 完善演讲者注释
- 📊 优化数据展示

---

## 键盘快捷键

```
← → Space PgUp PgDn    翻页
F                       全屏
S                       演讲者模式（4 个磁吸卡片）
N                       快速注释抽屉
O                       总览模式
T                       切换主题（循环）
A                       切换动画
#/N in URL              跳转到第 N 页
?preview=N              预览第 N 页
Esc                     关闭覆盖层
```

## 演讲者模式详情

按 `S` 打开演讲者窗口，包含 4 个可拖拽、可缩放的磁吸卡片：

- 🔵 **CURRENT** — 当前幻灯片的像素级预览
- 🟣 **NEXT** — 下一张幻灯片预览
- 🟠 **SPEAKER SCRIPT** — 大字号逐字稿（可滚动）
- 🟢 **TIMER** — 计时器 + 页码 + 控制

预览使用 `<iframe>` 加载同一 deck 文件的 `?preview=N` 模式，保证颜色和布局与观众看到的一致。

两个窗口通过 `BroadcastChannel` 同步：翻页时自动同步。

## 特殊情况

| 情况 | 处理方式 |
|------|---------|
| 用户需要导出 PDF | 建议浏览器打印导出（⌘P → 保存为 PDF） |
| 用户有 PPT 模板 | 提示 HTML PPT 的优势，提供内容迁移方案 |
| 内容太多一页放不下 | 拆分为多页或用 two-column 布局 |
| 需要嵌入图表 | 使用 Mermaid 语法或手动 SVG |
| 需要嵌入视频 | 使用 `<video>` 标签 |
| assets/ppt 缺失 | 回退到内联样式，提示运行 `node scripts/init.mjs` |
| 用户要求"逐字稿"模式 | 每页 150-300 字完整讲稿，用口语化表达 |
