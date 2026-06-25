# GPA 4.0 Partner — 大学生 AI 学伴

> AI-powered academic companion for university students. Write reports, create PPTs, prep for exams, and plan for competitions — all from Claude Code.

## Quick Start

```bash
# 初始化项目
npm run init

# 检查环境
npm run doctor

# 创建 PPT 脚手架
npm run new-ppt my-presentation --theme tokyo-night
```

```
/gpa                    → 显示所有功能
/gpa report             → 帮写报告
/gpa ppt                → 帮做 PPT
/gpa exam               → 考前复习资料整理
/gpa competition        → 备赛规划
```

## Architecture

This skill follows the **mode-based architecture** inspired by [career-ops](https://github.com/santifer/career-ops):

- **`SKILL.md`** — Agent-facing dispatcher (the entry point Claude reads)
- **`modes/`** — Each mode is a self-contained Markdown prompt file
  - `_shared.md` — Shared rules, quality scoring, writing standards
  - `report.md` — Report writing mode (3-gate system)
  - `ppt.md` — PPT creation mode (html-ppt-skill integrated)
  - `exam-review.md` — Exam review mode (priority annotation system)
  - `competition.md` — Competition prep mode (WebSearch research)
- **`templates/`** — Output templates for each mode
- **`references/`** — Detailed catalogs for agent reference
- **`config/`** — User profile and preferences
- **`assets/ppt/`** — PPT runtime assets (CSS/JS/themes from html-ppt-skill)
- **`scripts/`** — Executable tools (init, doctor, new-ppt)

## Modes

| Mode | Command | Gate System | Key Feature |
|------|---------|-------------|-------------|
| Report | `/gpa report` | Material → Outline → Quality check | IMRaD/论文/调研模板 |
| PPT | `/gpa ppt` | Content → Plan → Quality check | 36 themes, 31 layouts, presenter mode |
| Exam Review | `/gpa exam` | Material → Outline → Quality check | 🔴🟡🟢 priority annotation |
| Competition | `/gpa competition` | Research → Plan → Quality check | WebSearch + timeline + risk analysis |

## Quality System

Every mode enforces a **3-gate quality system**:

1. **Gate 1: Material Readiness** — Minimum inputs before generation starts
2. **Gate 2: Outline Approval** — User must confirm before content is filled
3. **Gate 3: Quality Self-Check** — 5-dimension scoring, ≥4.0 to deliver

## PPT System (html-ppt-skill integrated)

- **36 themes** via CSS token system (`assets/ppt/themes/*.css`)
- **31 layouts** documented in `references/ppt/layouts.md`
- **Presenter mode** (S key) with 4 magnetic cards
- **Zero build step** — pure HTML/CSS/JS
- **Keyboard shortcuts** — ←→ F S O T A
- **Scaffold script** — `npm run new-ppt <name> --theme <theme>`

## Design Principles

1. **Material-first**: Never generate without source materials
2. **3-gate quality**: Material → Outline → Content, with self-check at each step
3. **Priority annotation**: 🔴必考 🟡高频 🟢了解 for exam review
4. **Source verification**: Competition info verified across 2+ sources, ⚠️ for unconfirmed
5. **Zero build step**: PPT uses pure HTML/CSS/JS
6. **Human-in-the-loop**: AI drafts and suggests, user decides and approves
7. **Chinese academic standards**: GB/T 7714 citations, formal register, proper punctuation

## File Conventions

- Generated outputs → `output/` (gitignored)
- User materials → `materials/` (gitignored)
- Reports: `output/reports/YYYY-MM-DD-slug.md`
- PPTs: `output/ppts/slug/index.html`
- Review sheets: `output/reviews/YYYY-MM-DD-subject-复习资料.md`
- Competition plans: `output/competitions/YYYY-MM-DD-comp-备赛计划.md`

## Installation

```bash
git clone <repo-url> gpa-4.0-partner
cd gpa-4.0-partner

# Initialize
npm run init

# Edit your profile
cp config/profile.example.yml config/profile.yml
# Fill in your details

# Verify setup
npm run doctor

# Start using
claude
> /gpa
```
