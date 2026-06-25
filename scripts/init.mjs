#!/usr/bin/env node
/**
 * GPA 4.0 Partner — Project Initialization
 *
 * Usage: node scripts/init.mjs
 *
 * Sets up the project for first use:
 * - Creates directories (materials/, output/*)
 * - Copies profile.example.yml → profile.yml if not exists
 * - Validates environment
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const DIRS = [
  'materials',
  'output',
  'output/reports',
  'output/ppts',
  'output/reviews',
  'output/competitions',
];

const COLORS = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
};

function log(emoji, msg, color = 'green') {
  console.log(`  ${emoji}  ${COLORS[color](msg)}`);
}

function init() {
  console.log();
  console.log(COLORS.bold('  🎓 GPA 4.0 Partner — 初始化'));
  console.log(COLORS.dim('  ─────────────────────────────'));
  console.log();

  // Create directories
  for (const dir of DIRS) {
    const path = join(ROOT, dir);
    if (!existsSync(path)) {
      mkdirSync(path, { recursive: true });
      log('📁', `创建目录: ${dir}/`);
    } else {
      log('✓', `目录已存在: ${dir}/`, 'dim');
    }
  }

  // Copy profile
  const exampleProfile = join(ROOT, 'config', 'profile.example.yml');
  const userProfile = join(ROOT, 'config', 'profile.yml');
  if (!existsSync(userProfile)) {
    if (existsSync(exampleProfile)) {
      copyFileSync(exampleProfile, userProfile);
      log('👤', '创建个人资料: config/profile.yml');
      log('', '  请编辑此文件填写你的信息', 'yellow');
    } else {
      log('⚠', '找不到 config/profile.example.yml', 'red');
    }
  } else {
    log('✓', '个人资料已存在: config/profile.yml', 'dim');
  }

  // Create .gitkeep in materials
  const gitkeep = join(ROOT, 'materials', '.gitkeep');
  if (!existsSync(gitkeep)) {
    writeFileSync(gitkeep, '', 'utf-8');
  }

  console.log();
  log('✅', '初始化完成！', 'green');
  console.log();
  console.log(COLORS.dim('  下一步:'));
  console.log(COLORS.dim('    1. 编辑 config/profile.yml 填写个人信息'));
  console.log(COLORS.dim('    2. 把资料放到 materials/ 文件夹'));
  console.log(COLORS.dim('    3. 在 Claude Code 中运行 /gpa 开始使用'));
  console.log();
}

init();
