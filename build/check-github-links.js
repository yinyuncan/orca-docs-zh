#!/usr/bin/env node
/**
 * Structural check for GitHub blob links: every
 * https://github.com/yinyuncan/orca-docs-zh/blob/main/<path> link in the built
 * site must reference a file that exists in this repository.
 * (No network access needed — validates against the local checkout.)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, '_site');
const PREFIX = 'https://github.com/yinyuncan/orca-docs-zh/blob/main/';

function walk(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) results.push(...walk(path.join(dir, entry.name), rel));
    else results.push(rel);
  }
  return results;
}

// All tracked files in the repo (git ls-files) + working tree files
let tracked = [];
try {
  tracked = require('child_process').execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).trim().split('\n');
} catch (e) {
  tracked = walk(ROOT).filter(f => !f.startsWith('_site/') && !f.startsWith('build/node_modules/'));
}
const trackedSet = new Set(tracked);

function walkHtml(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) results.push(...walkHtml(path.join(dir, entry.name), rel));
    else if (entry.name.endsWith('.html')) results.push(rel);
  }
  return results;
}

let bad = 0;
let ok = 0;
for (const rel of walkHtml(OUT_DIR)) {
  const html = fs.readFileSync(path.join(OUT_DIR, rel), 'utf8')
    .replace(/<script[\s\S]*?<\/script>/gi, '');
  const re = new RegExp('href="(' + PREFIX.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[^"]+)"', 'g');
  let m;
  while ((m = re.exec(html)) !== null) {
    const repoPath = decodeURIComponent(m[1].slice(PREFIX.length)).split('#')[0];
    if (!trackedSet.has(repoPath)) {
      console.log(`  MISSING  ${repoPath}  (linked from ${rel})`);
      bad++;
    } else ok++;
  }
}
console.log(`\nGitHub blob links: ${ok} valid, ${bad} missing`);
process.exit(bad ? 1 : 0);