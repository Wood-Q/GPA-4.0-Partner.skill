# PPT 制作指南

> 面向 AI Agent 的 PPT 制作参考文档。

## 制作流程

1. 收集用户资料和需求
2. 确认 PPT 风格主题
3. 生成页面大纲
4. 用户确认大纲
5. 逐页生成 HTML 内容
6. 输出到 `output/ppts/` 目录

## 内容密度原则

- **每页一个核心观点** — 不要堆砌信息
- **6x6 原则** — 每页不超过 6 个要点，每点不超过 6 个词
- **图优于表，表优于文** — 优先使用视觉化表达
- **封面简洁** — 只放标题、副标题、作者
- **结尾有力** — 用 CTA 或谢谢页收尾

## 布局选择指南

| 内容类型 | 推荐布局 | 备选布局 |
|---------|---------|---------|
| 开场 | cover | image-hero |
| 概览 | toc | bullets |
| 章节过渡 | section-divider | big-quote |
| 列举要点 | bullets | three-column |
| 对比 | two-column | comparison / pros-cons |
| 数据展示 | stat-highlight | chart-bar / chart-line |
| 流程说明 | process-steps | flow-diagram / timeline |
| 架构展示 | arch-diagram | mindmap |
| 代码展示 | code | terminal / diff |
| 总结 | cta | bullets |
| 结束 | thanks | — |

## 动画使用原则

- **克制** — 动画服务于内容，不是装饰
- **统一** — 全 PPT 使用同一类动画
- **推荐** — `fade-in`（渐入）最安全
- **慎用** — Canvas FX 仅在封面和结尾页使用
- **不要** — 每页都用不同动画

## 中文排版注意

- 字体优先使用 `Noto Sans SC`、`PingFang SC`、`Microsoft YaHei`
- 标题字号 ≥ 1.6em，正文 ≥ 1em
- 行高 1.6-1.8
- 数字和英文前后加空格
- 标点使用中文标点
- 每页文字不超过 100 字（理想状态）

## 演讲者注释

在每页添加 `<aside class="speaker-notes">` 标签：

```html
<aside class="speaker-notes">
  <p>演讲要点：首先强调核心数据，然后过渡到结论。</p>
  <p>预计时间：2 分钟</p>
</aside>
```

三条规则：
1. 用关键词和信号，不要写逐字稿
2. 每页 50-100 字注释
3. 标注预计时间和过渡语
