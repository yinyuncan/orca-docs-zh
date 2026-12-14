#!/usr/bin/env node
/**
 * Parallel external-link checker: extracts every external URL from the built
 * site (_site/*.html) and HEAD/GETs them concurrently.
 *
 * Usage: node check-external.js            # report non-200s
 *        node check-external.js --update   # also refresh the URL list from _site
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, '_site');

function walk(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) results.push(...walk(path.join(dir, entry.name), rel));
    else if (entry.name.endsWith('.html')) results.push(rel);
  }
  return results;
}

const urls = new Set();
for (const rel of walk(OUT_DIR)) {
  const html = fs.readFileSync(path.join(OUT_DIR, rel), 'utf8')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    // preconnect / dns-prefetch hints are not navigable links
    .replace(/<link[^>]*rel="(?:preconnect|dns-prefetch|preload)"[^>]*>/gi, '');
  const re = /(?:href|src)="(https?:\/\/[^"]+)"/g;
  let m;
  while ((m = re.exec(html)) !== null) urls.add(m[1]);
}

console.log(`Checking ${urls.size} external URLs...`);

function check(url, timeout = 20000) {
  return new Promise((resolve) => {
    const lib = url.startsWith('https') ? https : http;
    const req = lib.request(url, { method: 'HEAD', timeout, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      // Some servers don't support HEAD; fall back to GET
      if (res.statusCode === 405 || res.statusCode === 501) {
        res.resume();
        const req2 = lib.request(url, { method: 'GET', timeout, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res2) => {
          res2.resume();
          resolve(res2.statusCode);
        });
        req2.on('error', () => resolve('ERR'));
        req2.on('timeout', () => { req2.destroy(); resolve('TIMEOUT'); });
        req2.end();
        return;
      }
      res.resume();
      resolve(res.statusCode);
    });
    req.on('error', () => resolve('ERR'));
    req.on('timeout', () => { req.destroy(); resolve('TIMEOUT'); });
    req.end();
  });
}

(async () => {
  const list = [...urls];
  const bad = [];
  const CONCURRENCY = 12;
  let i = 0;
  let done = 0;
  async function worker() {
    while (i < list.length) {
      const url = list[i++];
      const code = await check(url);
      done++;
      if (code !== 200 && code !== 204) bad.push(`${code}  ${url}`);
      if (done % 25 === 0) console.log(`  ...${done}/${list.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  console.log('');
  if (bad.length === 0) {
    console.log(`✅ All ${list.length} external links returned 200.`);
    process.exit(0);
  } else {
    console.log(`❌ ${bad.length} external link(s) not 200:`);
    for (const b of bad) console.log('  - ' + b);
    process.exit(1);
  }
})();