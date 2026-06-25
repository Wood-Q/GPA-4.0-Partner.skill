#!/usr/bin/env node
/**
 * GPA 4.0 Partner — Environment Doctor
 *
 * Usage: node scripts/doctor.mjs
 *
 * Validates that the project is properly set up:
 * - Directory structure
 * - Profile configuration
 * - Output directories writable
 * - PPT assets available
 */

import { existsSync, writeFileSync, readFileSync, unlinkSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const COLORS = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
};

let pass = 0;
let warn = 0;
let fail = 0;

function check(label, ok, { fix, severity = 'fail' } = {}) {
  if (ok) {
    console.log(`  ${COLORS.green('✓')}  ${label}`);
    pass++;
  } else if (severity === 'warn') {
    console.log(`  ${COLORS.yellow('⚠')}  ${label}`);
    if (fix) console.log(`     ${COLORS.dim('→ ' + fix)}`);
    warn++;
  } else {
    console.log(`  ${COLORS.red('✗')}  ${label}`);
    if (fix) console.log(`     ${COLORS.dim('→ ' + fix)}`);
    fail++;
  }
}

function doctor() {
  console.log();
  console.log(COLORS.bold('  🩺 GPA 4.0 Partner — 环境检查'));
  console.log(COLORS.dim('  ─────────────────────────────'));
  console.log();

  // Directory structure
  console.log(COLORS.bold('  目录结构'));
  const requiredDirs = [
    'modes',
    'templates',
    'references',
    'references/ppt',
    'config',
  ];
  for (const dir of requiredDirs) {
    check(`modes/ 目录: ${dir}/`, existsSync(join(ROOT, dir)), {
      fix: `运行 node scripts/init.mjs`,
    });
  }

  const outputDirs = [
    'output',
    'output/reports',
    'output/ppts',
    'output/reviews',
    'output/competitions',
    'materials',
  ];
  for (const dir of outputDirs) {
    const exists = existsSync(join(ROOT, dir));
    check(`${dir}/`, exists, {
      fix: `运行 node scripts/init.mjs`,
      severity: exists ? 'pass' : 'warn',
    });
  }

  console.log();
  console.log(COLORS.bold('  配置文件'));

  // Profile
  const profileExists = existsSync(join(ROOT, 'config', 'profile.yml'));
  check('config/profile.yml 存在', profileExists, {
    fix: `运行 cp config/profile.example.yml config/profile.yml 并填写信息`,
    severity: profileExists ? 'pass' : 'warn',
  });

  if (profileExists) {
    try {
      const content = readFileSync(join(ROOT, 'config', 'profile.yml'), 'utf-8');
      const hasName = content.includes('name:') && !content.includes('name: ""');
      check('profile.yml 已填写姓名', hasName, {
        fix: '编辑 config/profile.yml 填写 name 字段',
        severity: 'warn',
      });
    } catch {
      check('profile.yml 可读取', false, { severity: 'warn' });
    }
  }

  // Core files
  console.log();
  console.log(COLORS.bold('  核心文件'));

  const coreFiles = [
    ['SKILL.md', 'Skill 入口文件'],
    ['modes/_shared.md', '共享上下文'],
    ['modes/report.md', '报告模式'],
    ['modes/ppt.md', 'PPT 模式'],
    ['modes/exam-review.md', '复习模式'],
    ['modes/competition.md', '备赛模式'],
    ['templates/report-template.md', '报告模板'],
    ['templates/ppt-deck.html', 'PPT 模板'],
    ['templates/review-template.md', '复习资料模板'],
    ['templates/competition-template.md', '备赛规划模板'],
  ];

  for (const [file, desc] of coreFiles) {
    check(`${desc}: ${file}`, existsSync(join(ROOT, file)));
  }

  // PPT assets
  console.log();
  console.log(COLORS.bold('  PPT 资源'));

  const pptAssets = [
    ['assets/ppt/base.css', 'PPT 基础样式'],
    ['assets/ppt/runtime.js', 'PPT 运行时'],
    ['assets/ppt/fonts.css', 'PPT 字体'],
    ['assets/ppt/themes/minimal-white.css', 'PPT 默认主题'],
  ];

  for (const [file, desc] of pptAssets) {
    check(`${desc}: ${file}`, existsSync(join(ROOT, file)), {
      severity: 'warn',
      fix: 'PPT 资源缺失，PPT 模式将使用内置样式',
    });
  }

  // Write test
  console.log();
  console.log(COLORS.bold('  写入测试'));

  const testPath = join(ROOT, 'output', '.doctor-test');
  try {
    writeFileSync(testPath, 'test', 'utf-8');
    unlinkSync(testPath);
    check('output/ 目录可写入', true);
  } catch {
    check('output/ 目录可写入', false, {
      fix: '检查 output/ 目录权限',
    });
  }

  // Summary
  console.log();
  console.log(COLORS.dim('  ─────────────────────────────'));
  const total = pass + warn + fail;
  if (fail === 0) {
    console.log(
      COLORS.green(`  ✅ ${pass} 通过`) +
        (warn > 0 ? COLORS.yellow(`  ⚠ ${warn} 警告`) : '') +
        COLORS.dim(`  (${total} 项检查)`)
    );
  } else {
    console.log(
      COLORS.red(`  ❌ ${fail} 失败`) +
        COLORS.green(`  ${pass} 通过`) +
        (warn > 0 ? COLORS.yellow(`  ⚠ ${warn} 警告`) : '') +
        COLORS.dim(`  (${total} 项检查)`)
    );
  }
  console.log();
}

doctor();
