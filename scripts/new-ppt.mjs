#!/usr/bin/env node
/**
 * GPA 4.0 Partner — Scaffold a new PPT deck
 *
 * Usage: node scripts/new-ppt.mjs <name> [--theme minimal-white]
 *
 * Creates a new PPT deck in output/ppts/<name>/ with:
 * - index.html (starter deck with sample slides)
 * - Assets linked to ../../assets/ppt/
 */

import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('用法: node scripts/new-ppt.mjs <名称> [--theme 主题名]');
  console.log('示例: node scripts/new-ppt.mjs my-presentation --theme tokyo-night');
  process.exit(1);
}

const name = args[0].replace(/[^a-zA-Z0-9_-]/g, '-');
let theme = 'minimal-white';
const themeIdx = args.indexOf('--theme');
if (themeIdx !== -1 && args[themeIdx + 1]) {
  theme = args[themeIdx + 1];
}

const outputDir = join(ROOT, 'output', 'ppts', name);
const assetsDir = '../../../assets/ppt';

if (existsSync(outputDir)) {
  console.log(`❌ 目录已存在: output/ppts/${name}/`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

const html = `<!DOCTYPE html>
<html lang="zh-CN" data-themes="${theme}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <link rel="stylesheet" href="${assetsDir}/fonts.css">
  <link rel="stylesheet" href="${assetsDir}/base.css">
  <link rel="stylesheet" id="theme-link" href="${assetsDir}/themes/${theme}.css">
</head>
<body>
  <div class="deck">

    <!-- 封面 -->
    <section class="slide is-active" data-layout="cover" data-title="封面">
      <p class="eyebrow">${name}</p>
      <h1 class="title">标题</h1>
      <p class="lede">副标题</p>
      <p class="dim" style="margin-top:24px">作者 · 日期</p>
      <div class="notes"><p>演讲者注释：开场白要点</p></div>
    </section>

    <!-- 目录 -->
    <section class="slide" data-layout="bullets" data-title="目录">
      <p class="eyebrow">AGENDA</p>
      <h2 class="title" style="font-size:42px">目录</h2>
      <ul class="stack" style="margin-top:24px">
        <li>第一部分</li>
        <li>第二部分</li>
        <li>第三部分</li>
        <li>总结</li>
      </ul>
      <div class="notes"><p>演讲者注释：简要介绍各部分</p></div>
    </section>

    <!-- 章节分隔 -->
    <section class="slide" data-title="第一部分">
      <p class="eyebrow">PART 01</p>
      <h2 class="title" style="font-size:48px">第一部分</h2>
      <p class="lede">这部分的主要内容</p>
      <div class="notes"><p>演讲者注释：过渡到第一部分</p></div>
    </section>

    <!-- 要点 -->
    <section class="slide" data-layout="bullets" data-title="要点">
      <p class="eyebrow">PART 01</p>
      <h2 class="h2">核心要点</h2>
      <ul class="stack" style="margin-top:20px">
        <li data-anim="fade-up">要点一</li>
        <li data-anim="fade-up">要点二</li>
        <li data-anim="fade-up">要点三</li>
      </ul>
      <div class="notes"><p>演讲者注释：逐一讲解各要点</p></div>
    </section>

    <!-- 双栏 -->
    <section class="slide" data-title="对比">
      <p class="eyebrow">PART 01</p>
      <h2 class="h2">对比分析</h2>
      <div class="grid g2" style="margin-top:20px">
        <div class="card">
          <h4>方案 A</h4>
          <p class="dim">描述方案 A 的特点</p>
        </div>
        <div class="card">
          <h4>方案 B</h4>
          <p class="dim">描述方案 B 的特点</p>
        </div>
      </div>
      <div class="notes"><p>演讲者注释：对比两种方案的优劣</p></div>
    </section>

    <!-- 数据 -->
    <section class="slide" data-title="数据">
      <p class="eyebrow">PART 01</p>
      <h2 class="h2">关键数据</h2>
      <div class="grid g3" style="margin-top:24px">
        <div class="card card-accent" style="text-align:center">
          <div style="font-size:48px;font-weight:800;color:var(--accent)">99%</div>
          <p class="dim">指标一</p>
        </div>
        <div class="card card-accent" style="text-align:center">
          <div style="font-size:48px;font-weight:800;color:var(--accent)">2x</div>
          <p class="dim">指标二</p>
        </div>
        <div class="card card-accent" style="text-align:center">
          <div style="font-size:48px;font-weight:800;color:var(--accent)">50+</div>
          <p class="dim">指标三</p>
        </div>
      </div>
      <div class="notes"><p>演讲者注释：解释每个数据的意义</p></div>
    </section>

    <!-- 致谢 -->
    <section class="slide" data-title="谢谢">
      <h2 class="title" style="font-size:56px">谢谢！</h2>
      <p class="lede">Q & A</p>
      <div class="notes"><p>演讲者注释：感谢听众，开始问答环节</p></div>
    </section>

  </div>

  <div class="progress-bar"><span></span></div>
  <script src="${assetsDir}/runtime.js"></script>
</body>
</html>`;

writeFileSync(join(outputDir, 'index.html'), html, 'utf-8');

console.log();
console.log(`✅ PPT 已创建: output/ppts/${name}/`);
console.log(`   主题: ${theme}`);
console.log();
console.log('   打开方式:');
console.log(`   open output/ppts/${name}/index.html`);
console.log();
console.log('   快捷键:');
console.log('   ← →    翻页');
console.log('   F      全屏');
console.log('   S      演讲者模式');
console.log('   O      总览');
console.log('   T      切换主题');
console.log();
