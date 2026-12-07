#!/usr/bin/env node
// Checks the skills in this repo. Run: node scripts/check-skills.mjs
// - every skills/<name>/SKILL.md has frontmatter with name (= folder) and description
// - names are kebab-case, start with docs-, and never contain "claude" or "anthropic"
// - SKILL.md stays under 500 lines
// - relative Markdown links inside each skill resolve
// - shared reference files are identical in every skill that carries a copy

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const errors = [];

const SHARED = {
  'references/templates.md': ['docs-engineering', 'docs-catchup', 'docs-companion', 'docs-time-capsule'],
  'references/method.md': ['docs-engineering', 'docs-catchup', 'docs-companion'],
};

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].trim();
  }
  return out;
}

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const skills = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory());

for (const name of skills) {
  const file = join(skillsDir, name, 'SKILL.md');
  if (!existsSync(file)) { errors.push(`${name}: no SKILL.md`); continue; }
  const text = readFileSync(file, 'utf8');
  const fm = frontmatter(text);
  if (!fm) { errors.push(`${name}: no frontmatter`); continue; }
  if (fm.name !== name) errors.push(`${name}: frontmatter name "${fm.name}" doesn't match folder`);
  if (!/^docs-[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name || '')) errors.push(`${name}: name must be kebab-case with the docs- prefix`);
  if (/claude|anthropic/i.test(fm.name || '')) errors.push(`${name}: name must not contain "claude" or "anthropic"`);
  if (!fm.description || fm.description.length < 40) errors.push(`${name}: description missing or too short`);
  // Unquoted YAML values can't contain ": " or " #"; the skills CLI rejects the whole skill.
  for (const [key, value] of Object.entries(fm)) {
    const quoted = /^(['"]).*\1$/.test(value);
    if (!quoted && /: | #/.test(value)) errors.push(`${name}: frontmatter "${key}" contains ": " or " #" without quotes (YAML parse error)`);
  }
  const lines = text.split(/\r?\n/).length;
  if (lines > 500) errors.push(`${name}: SKILL.md has ${lines} lines (keep under 500)`);

  for (const md of walk(join(skillsDir, name)).filter((p) => p.endsWith('.md'))) {
    const body = readFileSync(md, 'utf8').replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    for (const [, target] of body.matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const path = target.split('#')[0];
      if (!existsSync(resolve(dirname(md), path))) errors.push(`${md.slice(root.length + 1)}: broken link ${target}`);
    }
  }
}

for (const [rel, owners] of Object.entries(SHARED)) {
  const copies = owners.map((s) => [s, join(skillsDir, s, rel)]);
  const missing = copies.filter(([, p]) => !existsSync(p));
  missing.forEach(([s]) => errors.push(`${s}: missing shared file ${rel}`));
  const present = copies.filter(([, p]) => existsSync(p));
  const [first, ...rest] = present;
  for (const [s, p] of rest) {
    if (readFileSync(p, 'utf8') !== readFileSync(first[1], 'utf8')) {
      errors.push(`${s}/${rel} differs from ${first[0]}/${rel}; copy the canonical one from docs-engineering`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${skills.length} skills checked`);
