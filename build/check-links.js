#!/usr/bin/env node
/**
 * Link & image checker for the built site (_site/).
 *
 * Checks:
 *  1. Internal links (href/src) resolve to a real file in _site/.
 *  2. #anchor targets exist in the linked file.
 *  3. copyMarkdown data-md-file targets exist.
 *  4. External links are collected for --external HTTP check.
 *  5. Image-ish references (img src, markdown ![]) resolve locally if relative.
 *
 * Usage:
 *   node check-links.js            # internal checks only
 *   node check-links.js --external # also HEAD/GET external URLs (slow)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, '_site');
const checkExternal = process.argv.includes('--external');

// ── Collect HTML files ────────────────────────────────
function walk(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) results.push(...walk(path.join(dir, entry.name), rel));
    else if (entry.name.endsWith('.html')) results.push(rel);
  }
  return results;
}

const htmlFiles = walk(OUT_DIR);
console.log(`Scanning ${htmlFiles.length} HTML files in _site/`);

const problems = [];
const externalUrls = new Map(); // url -> Set(pages)

function resolveTarget(fromRel, href) {
  // Returns { file, anchor } for an internal href, or null if external/absolute
  let h = href.trim();
  if (!h || h.startsWith('#') || h.startsWith('mailto:') || h.startsWith('tel:') || h.startsWith('javascript:')) return null;
  if (/^(https?:)?\/\//.test(h)) return null;
  // strip query/hash
  const hashIdx = h.search(/[?#]/);
  let anchor = '';
  if (hashIdx >= 0) {
    anchor = h.slice(hashIdx + 1).replace(/^#/, '');
    h = h.slice(0, hashIdx);
  }
  let targetRel;
  if (h.startsWith('/')) {
    // site-root absolute — on GitHub Pages (project site) root-absolute links 404
    return { file: h.replace(/^\//, ''), anchor, rootAbsolute: true };
  }
  const fromDir = path.dirname(fromRel);
  targetRel = path.normalize(path.join(fromDir, h)).replace(/\\/g, '/');
  return { file: targetRel, anchor };
}

const idCache = new Map();
function getIds(relFile) {
  if (idCache.has(relFile)) return idCache.get(relFile);
  const full = path.join(OUT_DIR, relFile);
  let ids = null;
  if (fs.existsSync(full) && relFile.endsWith('.html')) {
    const html = fs.readFileSync(full, 'utf-8');
    ids = new Set();
    const re = /\sid="([^"]+)"/g;
    let m;
    while ((m = re.exec(html)) !== null) ids.add(m[1]);
    // also collect name= for old-style anchors
    const re2 = /\sname="([^"]+)"/g;
    while ((m = re2.exec(html)) !== null) ids.add(m[1]);
  }
  idCache.set(relFile, ids);
  return ids;
}

for (const rel of htmlFiles) {
  const full = path.join(OUT_DIR, rel);
  const rawHtml = fs.readFileSync(full, 'utf-8');
  // Strip <script> blocks: their JS string literals are not real hrefs
  const html = rawHtml.replace(/<script[\s\S]*?<\/script>/gi, '');

  // href
  const hrefRe = /\shref="([^"]*)"/g;
  let m;
  while ((m = hrefRe.exec(html)) !== null) {
    const href = m[1];
    if (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:') || href.startsWith('tel:')) {
      if (checkExternal && href.startsWith('http')) {
        if (!externalUrls.has(href)) externalUrls.set(href, new Set());
        externalUrls.get(href).add(rel);
      }
      continue;
    }
    const t = resolveTarget(rel, href);
    if (!t) {
      if (href.startsWith('#')) {
        // same-page anchor
        if (href.length > 1) {
          const ids = getIds(rel);
          const id = decodeURIComponent(href.slice(1));
          if (ids && !ids.has(id)) problems.push(`${rel}: anchor ${href} not found in same page`);
        }
      }
      continue;
    }
    const exists = fs.existsSync(path.join(OUT_DIR, t.file));
    if (!exists) {
      problems.push(`${rel}: broken link ${href} → ${t.file}${t.rootAbsolute ? ' (ROOT-ABSOLUTE: breaks on Pages subpath)' : ''}`);
      continue;
    }
    if (t.anchor) {
      const ids = getIds(t.file);
      if (ids && !ids.has(t.anchor)) {
        problems.push(`${rel}: link ${href} → missing anchor #${t.anchor} in ${t.file}`);
      }
    }
  }

  // src (img, script)
  const srcRe = /\ssrc="([^"]*)"/g;
  while ((m = srcRe.exec(html)) !== null) {
    const src = m[1];
    if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) continue;
    const t = resolveTarget(rel, src);
    if (!t) continue;
    if (!fs.existsSync(path.join(OUT_DIR, t.file))) {
      problems.push(`${rel}: broken asset ${src} → ${t.file}${t.rootAbsolute ? ' (ROOT-ABSOLUTE)' : ''}`);
    }
  }

  // copyMarkdown targets (data-md-file is page-relative, resolved from the page's dir)
  const mdRe = /data-md-file="([^"]*)"/g;
  while ((m = mdRe.exec(html)) !== null) {
    const mdFile = m[1];
    const t = resolveTarget(rel, mdFile + '.md');
    if (!t) continue;
    if (!fs.existsSync(path.join(OUT_DIR, t.file))) {
      problems.push(`${rel}: copyMarkdown target missing → ${mdFile}.md`);
    }
  }
}

// ── Markdown source files: image + link references ────
function walkMd(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) results.push(...walkMd(path.join(dir, entry.name), rel));
    else if (entry.name.endsWith('.md')) results.push(rel);
  }
  return results;
}

// Slug helper — must match build.js slugify
function slugify(text) {
  return String(text).toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
    .replace(/\s/g, '-');
}

// Official /docs/... URL → local page path — must match build.js URL_TO_FILE
const URL_TO_FILE = {
  '': 'start/what-is-orca',
  'install': 'start/install',
  'first-session': 'start/first-session',
  'migrate-from-conductor': 'start/migrate-from-conductor',
  'terminal': 'terminal/terminal',
  'ssh': 'remote/ssh',
  'remote-servers': 'remote/servers',
  'wsl-hosts': 'remote/wsl-hosts',
  'ways-to-run': 'remote/ways-to-run',
  'mobile': 'mobile/companion',
  'android-apk': 'mobile/android-apk',
  'notifications': 'notifications/inbox',
  'activity': 'notifications/activity',
  'settings': 'settings/reference',
  'managed-configuration': 'settings/managed-configuration',
  'telemetry': 'telemetry',
  'troubleshooting': 'troubleshooting/faq',
  'github-errors': 'troubleshooting/github-errors',
  'bots': 'bots',
};

function urlToPage(urlPath) {
  const key = urlPath.replace(/^\/docs\//, '').replace(/\/$/, '');
  return URL_TO_FILE[key] !== undefined ? URL_TO_FILE[key] : key;
}

function extractHeadings(md) {
  const out = [];
  let inFence = false;
  let fenceMarker = '';
  for (const line of md.split('\n')) {
    const fence = line.match(/^\s*(```|~~~)/);
    if (fence) {
      if (!inFence) { inFence = true; fenceMarker = fence[1]; }
      else if (line.trim().startsWith(fenceMarker)) { inFence = false; fenceMarker = ''; }
      continue;
    }
    if (inFence) continue;
    const m = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (m) out.push({ level: m[1].length, text: m[2].replace(/[*`]/g, '') });
  }
  return out;
}

// Expected heading IDs for a page, mirroring buildToc(html, enHeadings)
function expectedIds(rel, md) {
  const enFile = path.join(ROOT, 'en-raw', rel.replace(/^docs\//, '').replace(/^site\//, 'site/'));
  const enH = fs.existsSync(enFile) ? extractHeadings(fs.readFileSync(enFile, 'utf8')) : [];
  const zhH = extractHeadings(md);
  const ids = new Set();
  zhH.forEach((h, i) => {
    const en = enH[i];
    let id = (en && String(en.level) === String(h.level)) ? slugify(en.text) : slugify(h.text);
    const base = id;
    let n = 1;
    while (ids.has(id)) id = `${base}-${++n}`;
    ids.add(id);
  });
  return ids;
}

// Where the built page for a source .md lives (relative to _site/)
function builtPageRel(rel) {
  if (rel.startsWith('site/')) return 'site-' + rel.replace(/^site\//, '').replace(/\.md$/, '.html');
  return rel.replace(/^docs\//, '').replace(/\.md$/, '.html');
}

// Depth prefix of the built page (mirror of build.js)
function prefixFor(rel) {
  const page = builtPageRel(rel);
  const depth = page.includes('/') ? page.split('/').length - 1 : 0;
  return depth === 0 ? './' : '../'.repeat(depth);
}

const mdSources = [...walkMd(path.join(ROOT, 'docs')).map(f => 'docs/' + f), ...walkMd(path.join(ROOT, 'site')).map(f => 'site/' + f)];
console.log(`Scanning ${mdSources.length} markdown sources`);

for (const rel of mdSources) {
  const md = fs.readFileSync(path.join(ROOT, rel), 'utf-8');
  const prefix = prefixFor(rel);
  const pageDir = path.dirname(builtPageRel(rel));
  const resolveFromPage = (p) => path.posix.normalize(path.posix.join(pageDir, p)).replace(/^\.\//, '');
  const pageIds = expectedIds(rel, md);

  // images
  const imgRe = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = imgRe.exec(md)) !== null) {
    const src = m[1];
    if (/^(https?:)?\/\//.test(src)) continue;
    let target;
    if (src.startsWith('/')) target = resolveFromPage(prefix + src.replace(/^\//, ''));
    else target = resolveFromPage(src);
    if (!fs.existsSync(path.join(OUT_DIR, target))) {
      problems.push(`${rel}: missing image ${src} → ${target}`);
    }
  }
  // links (markdown)
  const linkRe = /(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  while ((m = linkRe.exec(md)) !== null) {
    const href = m[1];
    if (/^(https?:)?\/\//.test(href) || href.startsWith('mailto:')) continue;
    let h = href;
    let frag = '';
    const hashIdx = h.search(/[?#]/);
    if (hashIdx >= 0) { frag = h.slice(hashIdx); h = h.slice(0, hashIdx); }
    let target;
    if (h.startsWith('/docs/')) {
      target = resolveFromPage(prefix + urlToPage(h) + '.html');
    } else if (h.startsWith('/')) {
      target = resolveFromPage(prefix + h.replace(/^\//, ''));
      if (!fs.existsSync(path.join(OUT_DIR, target))) {
        problems.push(`${rel}: root-absolute markdown link ${href} → ${target} (missing)`);
        continue;
      }
    } else if (h === '') {
      // same-page anchor
      const id = decodeURIComponent(frag.replace(/^#/, ''));
      if (id && !pageIds.has(id)) problems.push(`${rel}: same-page anchor ${href} not found`);
      continue;
    } else {
      // relative link — resolves against the built page's directory
      target = resolveFromPage(h.endsWith('.md') ? h.replace(/\.md$/, '.html') : h);
    }
    if (!fs.existsSync(path.join(OUT_DIR, target))) {
      problems.push(`${rel}: broken markdown link ${href} → ${target}`);
      continue;
    }
    if (frag && frag.startsWith('#')) {
      // anchor: use target page's expected IDs (computed from its own md source)
      const srcRel = target.startsWith('site-')
        ? 'site/' + target.replace(/^site-/, '').replace(/\.html$/, '.md')
        : 'docs/' + target.replace(/\.html$/, '.md');
      let ids = null;
      if (fs.existsSync(path.join(ROOT, srcRel))) {
        ids = expectedIds(srcRel, fs.readFileSync(path.join(ROOT, srcRel), 'utf8'));
      } else {
        // target has no md source (e.g. index.html): check ids in the built HTML
        const html = fs.readFileSync(path.join(OUT_DIR, target), 'utf8');
        ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]));
      }
      const id = decodeURIComponent(frag.slice(1));
      if (ids && !ids.has(id)) {
        problems.push(`${rel}: markdown link ${href} → missing anchor #${id} in ${target}`);
      }
    }
  }
}

// ── Report ────────────────────────────────────────────
console.log('');
if (problems.length === 0) {
  console.log('✅ No broken internal links, anchors, assets or markdown references.');
} else {
  console.log(`❌ ${problems.length} problem(s):`);
  for (const p of problems) console.log('  - ' + p);
}

if (checkExternal && externalUrls.size) {
  console.log(`\nChecking ${externalUrls.size} external URLs...`);
  const { execSync } = require('child_process');
  const urls = [...externalUrls.keys()];
  const bad = [];
  let i = 0;
  for (const url of urls) {
    i++;
    let code = '';
    try {
      code = execSync(
        `curl -s -o /dev/null -w "%{http_code}" -L --max-time 15 -A "Mozilla/5.0" ${JSON.stringify(url)}`,
        { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] }
      ).trim();
    } catch (e) { code = 'ERR'; }
    if (code !== '200') bad.push(`${code}  ${url}  (used in: ${[...externalUrls.get(url)].slice(0, 3).join(', ')})`);
    if (i % 20 === 0) console.log(`  ...${i}/${urls.length}`);
  }
  console.log('');
  if (bad.length === 0) console.log('✅ All external links returned 200.');
  else {
    console.log(`❌ ${bad.length} external link(s) not 200:`);
    for (const b of bad) console.log('  - ' + b);
  }
}

console.log(`\nTotal problems: ${problems.length}`);
process.exit(problems.length ? 1 : 0);