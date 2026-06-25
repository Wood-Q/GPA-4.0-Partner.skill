# GPA 4.0 Partner 🎓

> AI-powered academic companion for university students — built on Claude Code

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**GPA 4.0 Partner** 是一个基于 Claude Code 的学术助手系统，帮助大学生高效完成四项核心学术任务：

- 📝 **帮写报告** — 3-gate 质量系统，多轮确认，学术写作规范
- 🎨 **帮做 PPT** — 集成 html-ppt-skill，36 主题，31 布局，演讲者模式
- 📚 **考前复习** — 🔴🟡🟢 重点标注，废话最少，考前速览
- 🏆 **备赛规划** — WebSearch 调研，时间线，风险评估，分阶段计划

## ✨ 特性

### 质量系统
每个模式都有 **3-gate 质量门控**：
1. **Gate 1**: 资料就绪检查 — 没有最低限度资料不开始
2. **Gate 2**: 大纲确认 — 必须用户确认才填充内容
3. **Gate 3**: 质量自检 — 5 维度评分，≥4.0 才交付

### PPT 系统（集成 html-ppt-skill）
- 🎨 36 种主题（academic-paper, tokyo-night, xiaohongshu-white...）
- 📐 31 种布局（cover, bullets, stat-highlight, process-steps...）
- 🎤 演讲者模式（S 键，4 个磁吸卡片）
- ⌨️ 键盘快捷键（←→ 翻页，F 全屏，O 总览，T 切换主题）
- 🚫 零构建步骤 — 纯 HTML/CSS/JS，浏览器直接打开

### 复习资料系统
- 🔴 必考 / 🟡 高频 / 🟢 了解 三级标注
- 课本 × 老师 × 考题 交叉分析算法
- 考前速览（一页纸速查）
- 易错陷阱表 + 记忆口诀

### 备赛规划系统
- WebSearch 3 轮搜索验证
- 信息来源标注（未确认标 ⚠️）
- 竞赛等级分类（A+/A/B/C/D）
- 风险评估 + 应对方案

## 快速开始

```bash
# 克隆项目
git clone https://github.com/your-username/GPA-4.0-Partner.skill.git
cd GPA-4.0-Partner.skill

# 初始化
npm run init

# 编辑个人信息
cp config/profile.example.yml config/profile.yml
# 填写你的信息

# 检查环境
npm run doctor

# 创建 PPT 脚手架
npm run new-ppt my-talk --theme tokyo-night
```

在 Claude Code 中：

```
/gpa                    # 显示帮助
/gpa report             # 帮写报告
/gpa ppt                # 帮做 PPT
/gpa exam               # 考前复习资料
/gpa competition        # 备赛规划
```

## 功能详情

### 📝 帮写报告

1. Gate 1: 收集资料（题目 + 类型 + 至少 1 个来源）
2. 自动检测报告类型（实验报告/课程论文/调研报告/毕业论文/项目报告）
3. 分轮澄清需求（核心→内容→风格）
4. Gate 2: 生成大纲供确认
5. 按大纲逐章填充，遵循学术写作规范
6. Gate 3: 质量自检（结构/准确/格式/语言/原创 5 维度）
7. 输出到 `output/reports/`

### 🎨 帮做 PPT

1. Gate 1: 确认内容、受众、风格
2. 从 5 大类 17 种精选主题中选择
3. Gate 2: 生成页面规划表供确认
4. 基于模板生成 HTML 演示文稿
5. Gate 3: 质量自检（视觉/密度/叙事/注释/技术）
6. 输出到 `output/ppts/`，浏览器直接打开

### 📚 考前复习资料

1. Gate 1: 收集课本、笔记、考题
2. 自动检测考试类型（闭卷/开卷/机考/计算型...）
3. 课本 × 老师 × 考题 交叉分析 → 🔴🟡🟢 重点标注
4. Gate 2: 生成复习大纲供确认
5. 按章节生成精简复习资料
6. 自动生成考前速览
7. Gate 3: 质量自检（完整/精确/记忆/练习/层次）
8. 输出到 `output/reviews/`

### 🏆 备赛规划

1. Gate 1: 确认比赛名称
2. WebSearch 3 轮深度调研（官网/赛题/经验）
3. 信息交叉验证，未确认标 ⚠️
4. 水平评估 + 目标设定
5. Gate 2: 生成分阶段计划供确认
6. 细化周计划 + 资源推荐 + 风险应对
7. Gate 3: 质量自检（调研/可行/具体/风险/可执行）
8. 输出到 `output/competitions/`

## 项目结构

```
GPA-4.0-Partner.skill/
├── CLAUDE.md                  # Claude Code 入口
├── SKILL.md                   # Skill 定义和分发逻辑
├── README.md                  # 本文件
├── package.json               # npm scripts
├── .gitignore
├── config/
│   └── profile.example.yml    # 用户资料模板
├── modes/
│   ├── _shared.md             # 共享上下文（评分系统+质量门控+写作规范）
│   ├── report.md              # 报告模式（3-gate + 类型检测）
│   ├── ppt.md                 # PPT 模式（html-ppt-skill 集成）
│   ├── exam-review.md         # 复习模式（🔴🟡🟢 标注系统）
│   └── competition.md         # 备赛模式（WebSearch + 风险评估）
├── templates/
│   ├── report-template.md     # 报告输出模板
│   ├── ppt-deck.html          # PPT HTML 模板
│   ├── review-template.md     # 复习资料模板
│   └── competition-template.md # 备赛规划模板
├── references/ppt/
│   ├── themes.md              # PPT 36 种主题参考
│   ├── layouts.md             # PPT 31 种布局参考
│   └── authoring-guide.md     # PPT 制作指南
├── assets/ppt/                # PPT 运行时资源
│   ├── base.css               # CSS 设计令牌 + 布局原语
│   ├── fonts.css              # Web 字体加载
│   ├── runtime.js             # 键盘导航 + 演讲者模式 + 总览
│   └── themes/                # 5 种内置主题
│       ├── minimal-white.css
│       ├── tokyo-night.css
│       ├── academic-paper.css
│       ├── xiaohongshu-white.css
│       └── corporate-clean.css
├── scripts/
│   ├── init.mjs               # 项目初始化
│   ├── doctor.mjs             # 环境检查
│   └── new-ppt.mjs            # PPT 脚手架
├── materials/                 # 用户资料（gitignored）
└── output/                    # 生成输出（gitignored）
    ├── reports/
    ├── ppts/
    ├── reviews/
    └── competitions/
```

## 设计原则

1. **资料优先** — 永远先收集资料再生成，不凭空捏造
2. **3-gate 质量门控** — 资料就绪 → 大纲确认 → 质量自检
3. **重点标注** — 复习资料用 🔴🟡🟢 三级标注，备赛用信息来源标注
4. **零构建 PPT** — 纯 HTML/CSS/JS，即开即用，支持演讲者模式
5. **人机协作** — AI 起草和建议，用户决定和审批
6. **来源验证** — 竞赛信息交叉验证，未确认标注 ⚠️
7. **中文学术规范** — GB/T 7714 引用，书面语，中文标点

## 灵感来源

- [career-ops](https://github.com/santifer/career-ops) — Mode-based skill 架构、3-gate 质量系统、评分体系
- [html-ppt-skill](https://github.com/lewislulu/html-ppt-skill) — PPT 生成技术方案、CSS token 系统、演讲者模式

## License

MIT
