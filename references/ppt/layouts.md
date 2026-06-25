# PPT 布局参考

> 31 种可用布局，通过 `data-layout` 属性指定。

## 内容型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 封面 | `cover` | 首页 | 大标题 + 副标题 + 作者信息 |
| 目录 | `toc` | 章节概览 | 编号列表，圆角序号 |
| 章节分隔 | `section-divider` | 过渡页 | 大章节号 + 标题 |
| 要点列表 | `bullets` | 核心论点 | 带图标的列表项 |
| 双栏 | `two-column` | 对比/并列 | 左右两栏内容 |
| 三栏 | `three-column` | 多角度 | 三栏并列 |
| 大引言 | `big-quote` | 金句/定义 | 大字号引言 |
| 表格 | `table` | 数据对比 | 带表头的数据表 |

## 数据型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 数据突出 | `stat-highlight` | 关键数字 | 大数字 + 标签卡片 |
| KPI 网格 | `kpi-grid` | 指标展示 | 多个 KPI 卡片 |
| 柱状图 | `chart-bar` | 数据对比 | Chart.js 柱状图 |
| 折线图 | `chart-line` | 趋势展示 | Chart.js 折线图 |
| 饼图 | `chart-pie` | 占比展示 | Chart.js 饼图 |
| 雷达图 | `chart-radar` | 多维评估 | Chart.js 雷达图 |

## 流程型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 流程图 | `flow-diagram` | 过程展示 | 流程步骤 |
| 时间线 | `timeline` | 发展历程 | 时间轴 |
| 路线图 | `roadmap` | 规划 | 里程碑路线图 |
| 流程步骤 | `process-steps` | 方法论 | 分步说明 |
| 甘特图 | `gantt` | 项目计划 | 时间甘特图 |
| 思维导图 | `mindmap` | 知识结构 | Mermaid 思维导图 |

## 对比型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 对比 | `comparison` | 优劣对比 | 并排对比 |
| 优缺点 | `pros-cons` | 分析 | 优点 vs 缺点 |
| 待办 | `todo-checklist` | 清单 | 勾选项列表 |

## 视觉型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 大图 | `image-hero` | 视觉冲击 | 全幅图片 + 标题 |
| 图片网格 | `image-grid` | 多图 | 图片网格展示 |
| 架构图 | `arch-diagram` | 系统架构 | Mermaid 架构图 |

## 代码型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 代码 | `code` | 代码展示 | 语法高亮代码块 |
| Diff | `diff` | 代码对比 | 高亮差异 |
| 终端 | `terminal` | 命令行 | 终端样式 |

## 结束型布局

| 布局名 | data-layout 值 | 用途 | 描述 |
|--------|---------------|------|------|
| 行动号召 | `cta` | 总结呼吁 | 核心信息 + 行动 |
| 致谢 | `thanks` | 结束页 | 大字"谢谢" |

## 使用示例

```html
<section class="slide" data-layout="cover">
  <h1>我的演示</h1>
  <div class="subtitle">副标题</div>
  <div class="meta">张三 · 2026-01-01</div>
</section>

<section class="slide" data-layout="bullets">
  <h2>核心要点</h2>
  <ul>
    <li class="fade-in">第一点</li>
    <li class="fade-in" style="animation-delay: 0.2s">第二点</li>
  </ul>
</section>
```
