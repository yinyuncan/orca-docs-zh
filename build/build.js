const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const SITE_DIR = path.join(ROOT, 'site');
const OUT_DIR = path.join(ROOT, '_site');

// ── Official-site data (generated from orca.dev) ──────
// figures.json: { zhFile: [imageUrl, ...] } — real images replacing *[图：…]* placeholders
// anchors.json: { zhFile: [officialId, ...] } — official heading slugs (h2/h3 order)
const FIGURES = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'figures.json'), 'utf-8'));
const METAS = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'metas.json'), 'utf-8'));
// zh file → canonical official URL path (for raw markdown links)
const ZH_TO_EN = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'zh-to-en.json'), 'utf-8'));

// ── Helpers ──────────────────────────────────────────────

function walk(dir, base = '') {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walk(path.join(dir, entry.name), rel));
    } else if (entry.name.endsWith('.md')) {
      results.push(rel);
    }
  }
  return results;
}

function readMd(file) {
  return fs.readFileSync(file, 'utf-8');
}

function writeOut(outPath, content) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, content, 'utf-8');
}

// ── Sidebar definition (matches orca.dev/docs nav) ─────

const SIDEBAR = [
  {
    title: 'Start Here',
    items: [
      { text: '什么是 Orca？', file: 'start/what-is-orca' },
      { text: '安装', file: 'start/install' },
      { text: '你的第一个 3 代理会话', file: 'start/first-session' },
      { text: '从 Conductor 迁移', file: 'start/migrate-from-conductor' },
    ],
  },
  {
    title: 'The Orca Model',
    items: [
      { text: 'Worktrees', file: 'model/worktrees' },
      { text: '多仓库项目与任务文件夹', file: 'model/multi-repo-projects' },
      { text: 'orca.yaml 与 .worktreeinclude', file: 'model/orca-yaml' },
      { text: '环境变量与密钥', file: 'model/secrets-and-environment' },
      { text: '标签页、面板与分屏布局', file: 'model/tabs-panes-splits' },
      { text: '代理与会话', file: 'model/agents-sessions' },
      { text: '会话恢复', file: 'model/session-restore' },
      { text: '快速打开与跳转面板', file: 'model/quick-open' },
    ],
  },
  {
    title: 'Working with Agents',
    items: [
      { text: '支持的代理', file: 'agents/supported' },
      { text: 'Claude Code in Orca', file: 'agents/claude-code' },
      { text: 'GLM-5.2 在 Orca ADE 中', file: 'agents/glm-agent' },
      { text: 'Codex in Orca', file: 'agents/codex' },
      { text: 'Cursor CLI in Orca', file: 'agents/cursor-cli' },
      { text: 'Codex 账户热切换', file: 'agents/codex-hot-swap' },
      { text: 'Antigravity CLI 设置', file: 'agents/antigravity' },
      { text: 'Antigravity 账户', file: 'agents/antigravity-accounts' },
      { text: 'Hermes Agent 设置', file: 'agents/hermes' },
      { text: '聊天 UI（原生聊天）', file: 'agents/native-chat' },
      { text: 'MCP 服务器', file: 'agents/mcp-servers' },
      { text: '代理会话历史', file: 'agents/session-history' },
      { text: '代理休眠', file: 'agents/hibernation' },
      { text: '用量与速率限制跟踪', file: 'agents/usage-tracking' },
      { text: '代理钩子与记忆', file: 'agents/hooks-memory' },
    ],
  },
  {
    title: 'Reviewing & Shipping Code',
    items: [
      { text: 'Diff 查看器', file: 'review/diff-viewer' },
      { text: '标注 AI Diff', file: 'review/annotate-ai-diff' },
      { text: '归因', file: 'review/attribution' },
      { text: '从 Orca 提交与推送', file: 'review/commit-push' },
      { text: '托管审查、Issue 与 Actions', file: 'review/github' },
      { text: 'Linear 事项抽屉', file: 'review/linear' },
      { text: 'Jira 事项抽屉', file: 'review/jira' },
    ],
  },
  {
    title: 'Editing in Orca',
    items: [
      { text: 'Monaco 编辑器与自动保存', file: 'editing/monaco' },
      { text: '富文本 Markdown 编辑器', file: 'editing/markdown' },
      { text: 'HTML、Mermaid、PDF 与图片查看器', file: 'editing/viewers' },
      { text: '文件浏览器与外部拖放', file: 'editing/file-explorer' },
    ],
  },
  {
    title: 'Browser & Design Mode',
    items: [
      { text: '按 Worktree 的浏览器', file: 'browser/overview' },
      { text: '设计模式', file: 'browser/design-mode' },
      { text: '浏览器配置文件', file: 'browser/profiles' },
    ],
  },
  {
    title: 'Bots',
    items: [
      { text: 'Bots 快速入门', file: 'bots' },
      { text: 'Bot 用例', file: 'bots/use-cases' },
      { text: 'Bot 连接器', file: 'bots/connectors' },
      { text: '导入 Bot', file: 'bots/import' },
      { text: 'Bot 安全', file: 'bots/security' },
    ],
  },
  {
    title: 'Terminal',
    items: [
      { text: '终端', file: 'terminal/terminal' },
    ],
  },
  {
    title: 'Remote & SSH',
    items: [
      { text: '运行 Orca 的方式', file: 'remote/ways-to-run' },
      { text: 'SSH Worktrees', file: 'remote/ssh' },
      { text: '远程 Orca 服务器', file: 'remote/servers' },
      { text: 'WSL 主机', file: 'remote/wsl-hosts' },
    ],
  },
  {
    title: 'CLI & Automation',
    items: [
      { text: 'Orca CLI 概述', file: 'cli/overview' },
      { text: 'Orca CLI 参考', file: 'cli/reference' },
      { text: '编排', file: 'cli/orchestration' },
      { text: '定时自动化', file: 'cli/automations' },
      { text: '计算机控制', file: 'cli/computer-use' },
      { text: 'Worktree 检查点', file: 'cli/worktree-checkpoints' },
      { text: 'Orca 技能注册表与 MCP', file: 'cli/skills' },
    ],
  },
  {
    title: 'Mobile',
    items: [
      { text: '移动伴侣', file: 'mobile/companion' },
      { text: 'Android APK 安装', file: 'mobile/android-apk' },
    ],
  },
  {
    title: 'Notifications & Inbox',
    items: [
      { text: '通知与收件箱', file: 'notifications/inbox' },
      { text: 'Agents feed', file: 'notifications/activity' },
    ],
  },
  {
    title: 'Recipes',
    items: [
      { text: '三个代理竞赛同一任务', file: 'recipes/parallel-agents' },
      { text: '逐行审查 AI Diff', file: 'recipes/review-ai-diff' },
      { text: '在 10 个 worktree 间跳转', file: 'recipes/jump-worktrees' },
      { text: '用设计模式修复 UI Bug', file: 'recipes/design-mode-fix' },
      { text: '通过 SSH 在远程机器上工作', file: 'recipes/remote-worktrees' },
    ],
  },
  {
    title: 'Settings Reference',
    items: [
      { text: '设置参考', file: 'settings/reference' },
      { text: '托管配置（MDM）', file: 'settings/managed-configuration' },
    ],
  },
  {
    title: 'Privacy & Telemetry',
    items: [
      { text: '隐私与遥测', file: 'telemetry' },
    ],
  },
  {
    title: 'Troubleshooting & FAQ',
    items: [
      { text: '故障排除与常见问题', file: 'troubleshooting/faq' },
      { text: 'GitHub 错误排查', file: 'troubleshooting/github-errors' },
    ],
  },
];

// ── English source headings (en-raw mirrors docs/ 1:1) ──
// Used to generate heading IDs that match orca.dev anchor slugs, so
// cross-page #fragment links copied from the English docs still resolve.

function extractHeadings(enFile) {
  if (!fs.existsSync(enFile)) return [];
  const md = readMd(enFile);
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

// ── Link rewriting ──────────────────────────────────────
// /docs/xxx → {prefix}xxx.html  (prefix = './' at site root, '../' per nesting level)
// /assets/xxx, /logos/xxx … → {prefix}xxx (static assets copied to _site/)
// Only paths that start with /docs or a known static root are rewritten;
// http(s) links are left untouched.

const STATIC_ROOTS = ['assets', 'logos', 'testimonials', 'bots'];

// Official /docs/... URL → local page path. Our docs/ tree restructures some
// URLs (e.g. /docs/ssh lives at remote/ssh.md), so links copied from the
// English source must be mapped to the actual built page.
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

// Link target (relative to the current built page) for an official URL
function officialUrlToHref(urlPath, frag, pageRel) {
  const file = urlToPage(urlPath);
  let rel = path.posix.relative(path.posix.dirname(pageRel), file + '.html');
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel + (frag || '');
}

// Link target for a static asset (relative to the current built page)
function assetToHref(urlPath, pageRel) {
  let rel = path.posix.relative(path.posix.dirname(pageRel), urlPath.replace(/^\//, ''));
  if (!rel.startsWith('.')) rel = './' + rel;
  return rel;
}

function rewriteLinks(html, prefix = './', pageRel = 'index.html') {
  // Markdown links: [text](/docs/path#frag)
  html = html.replace(/\]\((\/docs\/[^)#]+)(#[^)]*)?\)/g,
    (_, p, frag) => `](${officialUrlToHref(p, frag, pageRel)})`);
  // Markdown images: ![alt](/assets/…)
  html = html.replace(/!\[([^\]]*)\]\((\/(?:assets|logos|testimonials|bots)\/[^)\s]+)\)/g,
    (_, alt, p) => `![${alt}](${assetToHref(p, pageRel)})`);
  // HTML href/src="/docs/…" or "/assets/…" etc.
  html = html.replace(/(href|src)="(\/(?:docs|assets|logos|testimonials|bots)\/[^"#]+)(#[^"]*)?"/g,
    (m, attr, p, frag) => {
      if (p.startsWith('/docs/')) return `${attr}="${officialUrlToHref(p, frag, pageRel)}"`;
      return `${attr}="${assetToHref(p, pageRel)}"`;
    });
  // Relative asset refs written in site/*.md (site pages live at /site-*.html,
  // so their assets sit one level up at /assets/…)
  html = html.replace(/(href|src)="\.\/(assets\/[^"]+)"/g,
    (m, attr, p) => `${attr}="${assetToHref('/' + p, pageRel)}"`);
  return html;
}

// ── Markdown → HTML ─────────────────────────────────────

const renderer = new marked.Renderer();

// Add language label + copy button to code blocks
renderer.code = function({ text, lang }) {
  const validLang = lang && /^[a-z0-9+#-]+$/i.test(lang) ? lang : null;
  const label = validLang || 'code';
  const cls = validLang ? ` class="language-${validLang}"` : '';
  const copyBtn = `<button class="code-copy" onclick="copyCode(this)" aria-label="Copy code" title="Copy code"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg></button>`;
  const esc = text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return `<div class="code-block"><div class="code-lang"><span>${label}</span>${copyBtn}</div><pre><code${cls}>${esc}</code></pre></div>\n`;
};

function mdToHtml(md, prefix = './', pageRel = 'index.html', currentFile = '') {
  // Extract the "Source:" line from the top (keep it for footer link)
  let sourceUrl = '';
  const srcMatch = md.match(/^Source:\s*(https?:\/\/\S+)\n/m);
  if (srcMatch) {
    sourceUrl = srcMatch[1];
    md = md.replace(/^Source: https?:\/\/[^\n]+\n+/m, '');
  }

  // Replace *[图：…]* placeholders with real images from the official site
  const figs = FIGURES[currentFile];
  if (figs && figs.length) {
    let figIdx = 0;
    md = md.replace(/^\*\[图：([^\]]*)\]\*([ \t]*)\r?$/gm, (m, caption, _sp) => {
      const src = figs[figIdx++];
      if (!src) return m; // more placeholders than images → leave as-is
      const url = src.startsWith('http') ? src : 'https://orca.dev' + src;
      // Keep the line's trailing newline so a following heading stays a block
      const nl = m.endsWith('\n') ? '\n' : '';
      return `<figure class="doc-figure"><a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${caption.replace(/"/g, '&quot;')}" loading="lazy"></a>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>${nl}`;
    });
  }

  let html = marked.parse(md, { renderer });
  html = rewriteLinks(html, prefix, pageRel);
  // <p><img …></p> followed by <p><em>caption</em></p> → <figure> with <figcaption>
  html = html.replace(
    /<p><img src="([^"]+)" alt="([^"]*)"\s*\/?><\/p>\s*<p><em>([\s\S]*?)<\/em><\/p>/g,
    '<figure><img src="$1" alt="$2"><figcaption>$3</figcaption></figure>'
  );
  return { html, sourceUrl };
}

// ── HTML template ───────────────────────────────────────

function pageTemplate(title, content, sidebarHtml, opts = {}) {
  const { isHome = false, noSidebar = false, isDocs = false } = opts;
  const prefix = opts.prefix || './';
  // mdPrefix: where the raw .md files live relative to this page (docs pages: same as prefix; site pages: 'site/')
  const mdPrefix = opts.mdPrefix !== undefined ? opts.mdPrefix : prefix;
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} — Orca 中文文档</title>
<link rel="icon" type="image/svg+xml" href="${prefix}assets/logos/logo.svg">
<meta name="description" content="Orca 中文文档 — 开源桌面 IDE，并行运行多个 AI 编程代理。${title}">
<meta property="og:title" content="${title} — Orca 中文文档">
<meta property="og:description" content="Orca 是一个开源桌面 IDE，用于并行运行多个 AI 编程代理（Claude Code、Codex、Cursor CLI 等）。">
<meta property="og:type" content="website">
<meta property="og:locale" content="zh_CN">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/github.min.css" id="hljs-light">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/styles/github-dark.min.css" id="hljs-dark" disabled>
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.11.1/highlight.min.js"></script>
<style>
/* ── Reset & Variables (orca.dev design tokens) ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --background: #fff;
  --foreground: #0a0a0a;
  --muted: #f4f4f5;
  --muted-fg: #63676f;
  --card: #fafafa;
  --border: #e5e7eb;
  --sidebar-border: #eceef1;
  --sidebar-bg: #fff;
  --sidebar-accent: #f4f4f5;
  --primary: #111;
  --primary-fg: #fafafa;
  --accent: #1a1b1e;
  --accent-fg: #f7f8f8;
  --ring: #9ca3af;
  --code-bg: #f6f8fa;
  --code-border: #e5e7eb;
  --link: #0a0a0a;
  --link-hover: #63676f;
  --sidebar-w: 268px;
  --toc-w: 220px;
  --header-h: 56px;
  --content-max: 900px;
  --radius: 8px;
  --font-sans: 'Geist', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
}

[data-theme="dark"] {
  --background: #08090a;
  --foreground: #f7f8f8;
  --muted: #1a1b1e;
  --muted-fg: #8a8f98;
  --card: #0e0f11;
  --border: #ffffff14;
  --sidebar-border: #ffffff0f;
  --sidebar-bg: #08090a;
  --sidebar-accent: #ffffff0f;
  --primary: #f7f8f8;
  --primary-fg: #08090a;
  --accent: #f0f1f3;
  --accent-fg: #111;
  --ring: #ffffff59;
  --code-bg: #0e0f11;
  --code-border: #ffffff14;
  --link: #f7f8f8;
  --link-hover: #8a8f98;
}

html { scroll-behavior: smooth; }
body {
  font-family: var(--font-sans);
  color: var(--foreground);
  background: var(--background);
  line-height: 1.7;
  font-size: 15px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ── Header (dark, like orca.dev) ─────────────── */
.site-header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  height: var(--header-h);
  display: flex; align-items: center;
  padding: 0 20px;
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(8, 9, 10, .82);
  border-bottom: 1px solid rgba(255, 255, 255, .07);
}
.header-inner {
  display: flex; align-items: center; gap: 16px;
  width: 100%; max-width: 1400px; margin: 0 auto;
}
.logo {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; color: #f7f8f8;
  font-weight: 600; font-size: 16px;
  white-space: nowrap; letter-spacing: -.01em;
}
.logo svg { width: 26px; height: 26px; }
.logo .badge {
  font-size: 10.5px; font-weight: 500;
  background: rgba(255, 255, 255, .1); color: rgba(255, 255, 255, .65);
  padding: 2px 7px; border-radius: 9999px;
  letter-spacing: .02em;
}
.header-nav {
  display: flex; align-items: center; gap: 2px;
  margin-left: auto;
}
.header-nav a {
  color: rgba(255, 255, 255, .62); text-decoration: none;
  font-size: 13.5px; font-weight: 500; padding: 6px 12px;
  border-radius: 6px; transition: all .15s;
}
.header-nav a:hover { color: #fff; background: rgba(255, 255, 255, .08); }
.header-nav a[aria-current="page"] { color: #fff; }
/* Header action icons (Discord / X / GitHub) */
.header-actions {
  display: flex; align-items: center; gap: 2px;
  margin-left: 8px;
}
.header-icon {
  display: flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; border-radius: 6px;
  color: rgba(255, 255, 255, .6); text-decoration: none;
  transition: all .15s;
}
.header-icon:hover { background: rgba(255, 255, 255, .05); color: #fff; }
.header-icon svg { width: 15px; height: 15px; }
.header-star {
  display: flex; align-items: center; gap: 6px;
  height: 32px; padding: 0 8px; border-radius: 6px;
  color: rgba(255, 255, 255, .85); text-decoration: none;
  font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums;
  transition: all .15s;
}
.header-star:hover { background: rgba(255, 255, 255, .05); color: #fff; }
.header-star svg { width: 15px; height: 15px; }
/* Plugins ghost + Download primary buttons */
.header-btn {
  display: inline-flex; align-items: center; gap: 6px;
  height: 32px; padding: 0 12px; border-radius: 6px;
  font-size: 13px; font-weight: 500; white-space: nowrap;
  text-decoration: none; transition: all .15s; margin-left: 4px;
}
.header-btn svg { width: 14px; height: 14px; }
.header-btn.ghost { color: rgba(255, 255, 255, .85); background: rgba(255, 255, 255, .04); }
.header-btn.ghost:hover { background: rgba(255, 255, 255, .08); color: #fff; }
.header-btn.primary { background: #f7f8f8; color: #08090a; }
.header-btn.primary:hover { background: #fff; }
.theme-toggle {
  background: none; border: 1px solid rgba(255, 255, 255, .14);
  border-radius: 6px; padding: 5px 7px; cursor: pointer;
  color: rgba(255, 255, 255, .65); font-size: 14px;
  display: flex; align-items: center;
  transition: all .15s; margin-left: 8px;
}
.theme-toggle:hover { border-color: rgba(255, 255, 255, .3); color: #fff; }
.menu-toggle {
  display: none; background: none; border: none;
  cursor: pointer; color: #f7f8f8; font-size: 20px;
  padding: 4px 8px;
}

/* ── Layout ───────────────────────────────────── */
.layout {
  display: flex;
  margin-top: var(--header-h);
  min-height: calc(100vh - var(--header-h));
}

/* ── Sidebar ──────────────────────────────────── */
.sidebar {
  position: fixed; top: var(--header-h); left: 0; bottom: 0;
  width: var(--sidebar-w);
  overflow-y: auto; overflow-x: hidden;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--sidebar-border);
  padding: 12px 0;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
.sidebar:hover { scrollbar-color: var(--border) transparent; }
.sidebar::-webkit-scrollbar { width: 4px; }
.sidebar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

.sidebar-group { margin-bottom: 2px; }
.sidebar-group-title {
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 16px; cursor: pointer; user-select: none;
  font-size: 13px; font-weight: 600;
  color: var(--foreground);
  transition: color .15s;
}
.sidebar-group-title:hover { color: var(--muted-fg); }
.sidebar-group-title::after {
  content: '›'; font-size: 14px; transition: transform .2s;
  display: inline-block; color: var(--muted-fg);
}
.sidebar-group.open .sidebar-group-title::after { transform: rotate(90deg); }
.sidebar-group-items { display: none; padding-bottom: 4px; }
.sidebar-group.open .sidebar-group-items { display: block; }

.sidebar-link {
  display: block; padding: 5px 16px 5px 24px;
  color: var(--muted-fg); text-decoration: none;
  font-size: 13.5px; line-height: 1.5;
  border-radius: 6px; margin: 1px 8px;
  transition: all .12s;
}
.sidebar-link:hover {
  color: var(--foreground); background: var(--sidebar-accent);
}
.sidebar-link.active {
  color: var(--foreground); font-weight: 500;
  background: var(--sidebar-accent);
}

/* ── Collapsed sidebar ───────────────────────── */
body.sidebar-collapsed .sidebar { width: 0; padding: 0; border-right: none; overflow: hidden; }
body.sidebar-collapsed .content-wrap { margin-left: 0; }
body.sidebar-collapsed .collapse-toggle svg { transform: rotate(180deg); }
.collapse-toggle {
  position: fixed; top: calc(var(--header-h) + 12px); left: 12px;
  z-index: 40;
  display: inline-flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; border-radius: 8px;
  background: var(--muted); border: 1px solid var(--border);
  color: var(--muted-fg); cursor: pointer; padding: 0;
  transition: all .15s;
}
.collapse-toggle:hover { background: var(--sidebar-accent); color: var(--foreground); }
.collapse-toggle svg { width: 16px; height: 16px; transition: transform .2s; }
@media (max-width: 900px) {
  .collapse-toggle { display: none; }
  body.sidebar-collapsed .sidebar { width: var(--sidebar-w); padding: 12px 0; border-right: 1px solid var(--sidebar-border); overflow-y: auto; }
}

/* ── Content ──────────────────────────────────── */
.content-wrap {
  margin-left: var(--sidebar-w);
  flex: 1; display: flex; justify-content: center;
  min-width: 0;
}
.content {
  max-width: var(--content-max);
  width: 100%;
  padding: 40px 48px 80px;
}

/* ── Typography (shadcn/ui prose style) ───────── */
.content h1 {
  font-size: 2.25em; font-weight: 700; line-height: 1.2;
  margin-bottom: .5em; letter-spacing: -.025em;
  color: var(--foreground);
}
.content h2 {
  font-size: 1.35em; font-weight: 600; line-height: 1.4;
  margin-top: 2em; margin-bottom: .6em;
  padding-bottom: .4em; border-bottom: 1px solid var(--border);
  letter-spacing: -.01em; color: var(--foreground);
}
.content h3 {
  font-size: 1.1em; font-weight: 600; line-height: 1.45;
  margin-top: 1.6em; margin-bottom: .5em;
  color: var(--foreground);
}
.content h4 {
  font-size: 1em; font-weight: 600;
  margin-top: 1.2em; margin-bottom: .4em;
  color: var(--foreground);
}
.content p { margin-bottom: 1em; color: var(--foreground); }
.content a {
  color: var(--link); text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, var(--foreground) 25%, transparent);
  transition: all .15s;
}
.content a:hover {
  text-decoration-color: var(--foreground);
  color: var(--link-hover);
}
.content strong { font-weight: 600; }

/* ── Mascot strip (bots page) ─────────────────── */
.content .mascot-strip {
  display: flex; gap: 10px; flex-wrap: wrap;
  margin-bottom: 1.6em;
}
.content .mascot-strip img {
  width: 44px; height: 44px; border-radius: 10px;
  object-fit: cover; display: block;
  border: 1px solid var(--border);
}

/* ── Figures (images from official site) ─────── */
.content figure.doc-figure {
  margin: 1.6em 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--card);
}
.content figure.doc-figure a { display: block; text-decoration: none; }
.content figure.doc-figure img {
  display: block; width: 100%; height: auto;
  border-radius: 0;
}
.content figure.doc-figure figcaption {
  padding: 8px 14px;
  font-size: 12.5px;
  color: var(--muted-fg);
  border-top: 1px solid var(--border);
  line-height: 1.5;
}

.content ul, .content ol {
  margin-bottom: 1em; padding-left: 1.5em;
}
.content li { margin-bottom: .3em; }
.content li > ul, .content li > ol { margin-top: .3em; margin-bottom: 0; }

/* ── Code ─────────────────────────────────────── */
.content code:not(pre code) {
  font-family: var(--font-mono);
  font-size: .85em;
  background: var(--code-bg);
  border: 1px solid var(--code-border);
  padding: 2px 6px; border-radius: 5px;
  color: var(--foreground);
}
.content pre {
  background: var(--code-bg);
  border: 1px solid var(--code-border);
  border-radius: var(--radius);
  padding: 16px 20px;
  overflow-x: auto;
  margin-bottom: 1.2em;
  line-height: 1.6;
}
.content pre code {
  background: none; border: none; padding: 0;
  font-size: 13px;
  font-family: var(--font-mono);
}

/* Code block with language label */
.code-block {
  margin-bottom: 1.2em;
  border: 1px solid var(--code-border);
  border-radius: 0;
  overflow: hidden;
}
.code-block pre {
  margin-bottom: 0;
  border: none;
  border-radius: 0;
}
.code-lang {
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 16px;
  background: var(--muted);
  border-bottom: 1px solid var(--code-border);
  font-size: 11.5px; font-weight: 500;
  color: var(--muted-fg);
  font-family: var(--font-mono);
  text-transform: lowercase;
  letter-spacing: .03em;
}
.code-copy {
  display: inline-flex; align-items: center; justify-content: center;
  width: 26px; height: 26px; border-radius: 6px;
  background: none; border: none; cursor: pointer;
  color: var(--muted-fg); padding: 0;
  transition: all .15s;
}
.code-copy:hover { background: var(--sidebar-accent); color: var(--foreground); }
.code-copy svg { width: 14px; height: 14px; }
.code-copy.copied { color: var(--foreground); }

/* Source link footer */
.source-link {
  margin-top: 2em; padding-top: 1.5em;
  border-top: 1px solid var(--border);
  font-size: 13px;
}
.source-link a {
  color: var(--muted-fg); text-decoration: none;
  transition: color .15s;
}
.source-link a:hover { color: var(--foreground); }

.source-actions {
  display: inline-flex; gap: 8px; margin-left: 16px;
}
.action-btn {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 10px; font-size: 12.5px; font-family: var(--font-sans);
  color: var(--muted-fg); background: var(--muted);
  border: 1px solid var(--border); border-radius: 5px;
  cursor: pointer; text-decoration: none; transition: all .15s;
}
.action-btn:hover {
  color: var(--foreground); border-color: var(--ring);
}

/* ── Tables ───────────────────────────────────── */
.content table {
  width: 100%; border-collapse: collapse;
  margin-bottom: 1.2em; font-size: .9em;
}
.content th {
  text-align: left; font-weight: 600;
  padding: 10px 12px;
  background: var(--muted);
  border-bottom: 1px solid var(--border);
  color: var(--foreground);
}
.content td {
  padding: 8px 12px;
  border-bottom: 1px solid var(--border);
}
.content tr:hover td { background: var(--muted); }

/* ── Blockquote ───────────────────────────────── */
.content blockquote {
  border-left: 2px solid var(--border);
  padding: 4px 0 4px 20px;
  margin-bottom: 1em;
  color: var(--muted-fg);
}
.content blockquote p:last-child { margin-bottom: 0; }

/* ── Horizontal rule ──────────────────────────── */
.content hr {
  border: none; border-top: 1px solid var(--border);
  margin: 2em 0;
}

/* ── Image placeholder ────────────────────────── */
.content em:only-child {
  display: block; text-align: center;
  color: var(--muted-fg); font-style: normal;
  padding: 20px; margin-bottom: 1em;
  background: var(--muted); border-radius: var(--radius);
  border: 1px dashed var(--border);
}

/* ── Figures (posters) ───────────────────────── */
.content figure {
  margin: 1.5em 0 1.8em;
}
.content figure img {
  display: block; width: 100%; height: auto;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--muted);
}
.content figcaption {
  font-size: 12.5px; color: var(--muted-fg);
  text-align: center; margin-top: 8px; line-height: 1.5;
}

/* ── Breadcrumb ──────────────────────────────── */
.breadcrumb {
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
  font-size: 12.5px; color: var(--muted-fg);
  padding: 20px 0 0;
}
.breadcrumb a { color: var(--muted-fg); text-decoration: none; }
.breadcrumb a:hover { color: var(--foreground); }
.breadcrumb .sep { opacity: .6; }

/* ── TOC (right side) ─────────────────────────── */
.toc {
  position: fixed; top: calc(var(--header-h) + 24px);
  right: 24px; width: var(--toc-w);
  max-height: calc(100vh - var(--header-h) - 48px);
  overflow-y: auto; font-size: 12.5px;
}
.toc-title {
  font-weight: 600; color: var(--foreground);
  margin-bottom: 12px; font-size: 13px;
}
/* TOC header row with action buttons */
.toc-head {
  display: flex; align-items: center; justify-content: space-between;
  gap: 8px; margin-bottom: 12px;
}
.toc-head .toc-title { margin-bottom: 0; }
.toc-actions { display: flex; align-items: center; gap: 2px; }
.toc-action {
  display: inline-flex; align-items: center; justify-content: center;
  width: 24px; height: 24px; border-radius: 6px;
  color: var(--muted-fg); background: none; border: none;
  cursor: pointer; text-decoration: none; padding: 0;
  transition: all .15s;
}
.toc-action:hover { background: var(--muted); color: var(--foreground); }
.toc-action svg { width: 14px; height: 14px; }
.toc a {
  display: block; color: var(--muted-fg);
  text-decoration: none; padding: 3px 0 3px 12px;
  border-left: 1px solid var(--border);
  transition: all .12s; line-height: 1.4;
}
.toc a:hover { color: var(--foreground); }
.toc a.active { color: var(--foreground); border-left-color: var(--foreground); }
.toc a.toc-h3 { padding-left: 24px; font-size: 12px; }

/* ── Footer nav ───────────────────────────────── */
.page-nav {
  display: flex; justify-content: space-between; gap: 16px;
  margin-top: 3em; padding-top: 2em;
  border-top: 1px solid var(--border);
}
.page-nav a {
  display: flex; flex-direction: column; gap: 4px;
  padding: 12px 16px; border: 1px solid var(--border);
  border-radius: var(--radius); text-decoration: none;
  transition: all .15s; max-width: 45%;
}
.page-nav a:hover { border-color: var(--ring); background: var(--muted); }
.page-nav .nav-label {
  font-size: 11px; color: var(--muted-fg); font-weight: 500;
}
.page-nav .nav-title {
  font-size: 14px; font-weight: 500; color: var(--foreground);
}
.page-nav a.next { text-align: right; margin-left: auto; }
/* Heading anchor */
.heading-anchor { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; margin-left: 6px; border-radius: 4px; color: var(--muted-fg); opacity: 0; transition: opacity .15s; text-decoration: none; vertical-align: middle; }
.content h2:hover .heading-anchor, .content h3:hover .heading-anchor { opacity: 1; }
.heading-anchor:hover { background: var(--muted); color: var(--foreground); }
.heading-anchor svg { width: 14px; height: 14px; }

/* Breadcrumbs */
.breadcrumbs { display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--muted-fg); margin-bottom: 1.5em; }
.breadcrumbs a { color: var(--muted-fg); text-decoration: none; transition: color .15s; }
.breadcrumbs a:hover { color: var(--foreground); }
.breadcrumbs .sep { color: var(--border); }

/* Page intro (meta description under the title) */
.page-intro { font-size: 1.02em; color: var(--muted-fg); line-height: 1.7; margin-bottom: 1.6em; max-width: 680px; }

/* ── Home hero ─────────────────────────────────── */
.home-hero { padding: 56px 0 44px; text-align: center; }
.home-badge {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 12.5px; font-weight: 500; color: var(--muted-fg);
  background: var(--muted); border: 1px solid var(--border);
  padding: 5px 14px; border-radius: 9999px;
  margin-bottom: 22px; letter-spacing: .01em;
}
.home-title {
  border: none; font-size: 2.7em; margin-bottom: .45em;
  letter-spacing: -.03em; line-height: 1.12; font-weight: 700;
}
.home-sub {
  color: var(--muted-fg); font-size: 1.05em; max-width: 620px;
  margin: 0 auto 2.4em; line-height: 1.75;
}
.home-ctas {
  display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;
}
.home-ctas .btn-primary, .home-ctas .btn-secondary {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 10px 22px; border-radius: 8px;
  text-decoration: none; font-weight: 500; font-size: 14px;
  transition: all .15s;
}
.home-ctas .btn-primary { background: var(--primary); color: var(--primary-fg); }
.home-ctas .btn-primary:hover { opacity: .88; }
.home-ctas .btn-primary .arr { opacity: .7; }
.home-ctas .btn-secondary {
  border: 1px solid var(--border); color: var(--foreground);
}
.home-ctas .btn-secondary:hover { border-color: var(--ring); background: var(--muted); }

/* Site footer */
.site-footer { border-top: 1px solid var(--border); margin-top: 4em; padding: 2.5em 0 2em; }
.footer-inner { max-width: var(--content-max); margin: 0 auto; padding: 0 48px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 2em; margin-bottom: 2em; }
.footer-brand .logo { font-size: 15px; }
.footer-brand p { font-size: 13px; color: var(--muted-fg); line-height: 1.6; margin-top: .5em; max-width: 280px; }
.footer-col h4 { font-size: 12px; font-weight: 600; color: var(--foreground); margin-bottom: .6em; text-transform: uppercase; letter-spacing: .03em; }
.footer-col a { display: block; font-size: 13px; color: var(--muted-fg); text-decoration: none; padding: 3px 0; transition: color .15s; }
.footer-col a:hover { color: var(--foreground); }
.footer-bottom { font-size: 12px; color: var(--muted-fg); padding-top: 1.5em; border-top: 1px solid var(--border); }
.footer-bottom p { margin-bottom: .3em; }
@media (max-width: 900px) {
  .footer-inner { padding: 0 20px; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}

/* ── Search ───────────────────────────────────── */
.search-box {
  position: relative; margin: 0 12px 12px;
}
.search-input {
  width: 100%; padding: 7px 12px 7px 32px;
  border: 1px solid var(--border); border-radius: 6px;
  background: var(--background); color: var(--foreground);
  font-size: 13px; font-family: var(--font-sans);
  outline: none; transition: border-color .15s;
}
.search-input:focus { border-color: var(--ring); box-shadow: 0 0 0 2px color-mix(in srgb, var(--ring) 15%, transparent); }
.search-input::placeholder { color: var(--muted-fg); }
.search-icon {
  position: absolute; left: 10px; top: 50%;
  transform: translateY(-50%); color: var(--muted-fg);
  font-size: 13px; pointer-events: none;
}

.search-kbd {
  position: absolute; right: 8px; top: 50%;
  transform: translateY(-50%);
  font-size: 11px; font-family: var(--font-sans);
  color: var(--muted-fg); background: var(--muted);
  padding: 2px 6px; border-radius: 4px;
  border: 1px solid var(--border);
  pointer-events: none; line-height: 1.4;
}
.search-input:focus ~ .search-kbd { display: none; }

/* Search results dropdown */
.search-results {
  display: none; position: absolute; left: 0; right: 0;
  top: 100%; margin-top: 4px;
  background: var(--background); border: 1px solid var(--border);
  border-radius: var(--radius); box-shadow: 0 4px 12px rgba(0,0,0,.1);
  max-height: 320px; overflow-y: auto; z-index: 50;
}
.search-result {
  display: block; padding: 8px 12px; text-decoration: none;
  border-bottom: 1px solid var(--border); transition: background .1s;
}
.search-result:last-child { border-bottom: none; }
.search-result:hover { background: var(--muted); }
.search-result-title {
  font-size: 13px; font-weight: 500; color: var(--foreground);
  margin-bottom: 2px;
}
.search-result-cat {
  font-size: 11px; color: var(--muted-fg); margin-bottom: 2px;
}
.search-result-snippet {
  font-size: 12px; color: var(--muted-fg); line-height: 1.4;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.search-result mark {
  background: color-mix(in srgb, var(--foreground) 12%, transparent);
  color: var(--foreground); border-radius: 2px; padding: 0 1px;
}

/* ── Responsive ───────────────────────────────── */
@media (max-width: 1200px) {
  .toc { display: none; }
}
@media (max-width: 1020px) {
  .header-btn.ghost { display: none; }
}
@media (max-width: 900px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform .25s ease;
    z-index: 90;
  }
  .sidebar.open { transform: translateX(0); }
  .content-wrap { margin-left: 0; }
  .content { padding: 24px 20px 60px; }
  .menu-toggle { display: block; }
  .header-nav { display: none; }
  .header-star { display: none; }
  .header-actions { gap: 0; }
}

/* ── Overlay for mobile sidebar ───────────────── */
.sidebar-overlay {
  display: none; position: fixed; inset: 0;
  background: rgba(0,0,0,.3); z-index: 89;
}
.sidebar-overlay.show { display: block; }

/* ── Scrollbar ────────────────────────────────── */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
</style>
</head>
<body${opts.dark ? ' data-theme="dark"' : ''}>

<!-- Header -->
<header class="site-header">
<div class="header-inner">
  <button class="menu-toggle" onclick="toggleSidebar()" aria-label="Menu">☰</button>
  <a href="${prefix}index.html" class="logo">
    <svg viewBox="0 0 318.6 202.67" fill="currentColor" style="width:26px;height:26px;"><path d="m 177.81311,248.33334 c 23.82304,-41.29793 40.54045,-66.84626 49.51207,-75.66667 6.81685,-6.70196 10.07373,-8.7374 20.07265,-12.54475 34.57822,-13.16655 61.04674,-26.78733 72.37222,-37.24295 9.62924,-8.88966 9.34286,-9.01142 -23.43671,-9.964 -35.71756,-1.03796 -43.72989,0.42119 -62.17546,11.323 -16.72118,9.88265 -34.20103,30.11225 -42.74704,49.47157 -2.57353,5.82985 -14.81294,44.3056 -27.96399,87.90747 -2.86036,9.48343 -3.02466,11.71633 -0.86213,11.71633 0.44382,0 7.29659,-11.25 15.22839,-25 z m -65.14644,-8.32267 C 120,239.3326 130.5,237.50979 136,235.95998 c 5.5,-1.5498 12.25,-3.13783 15,-3.52895 2.75,-0.39111 5,-0.95485 5,-1.25275 0,-0.29789 2.15135,-7.58487 4.78078,-16.19328 8.49209,-27.80201 12.21334,-40.41629 21.13747,-71.65166 4.81891,-16.86667 11.23502,-39.185 14.25802,-49.596301 5.12803,-17.66103 5.74763,-23.07037 2.64253,-23.07037 -1.84887,0 -4.07048,6.908293 -16.72243,52.000001 -21.78975,77.65896 -20.80806,74.74393 -26.84794,79.72251 -7.5925,6.25838 -25.03916,14.82524 -36.10856,17.73044 -17.0947,4.48656 -33.410599,3.86724 -53.116765,-2.01622 -18.569242,-5.54403 -23.142662,-5.80284 -33.639754,-1.9037 -5.875424,2.18242 -9.864152,5.04363 -16.716684,11.99127 -4.95,5.0187 -9.0000001,10.02884 -9.0000001,11.13364 0,1.75174 5.9276921,2.00299 46.3333351,1.96383 25.483334,-0.0247 52.333338,-0.59969 59.666668,-1.27777 z M 252.69513,104.63708 c 12.18267,-3.48651 15.77304,-7.895503 9.63821,-11.835773 -10.19296,-6.546726 -36.19849,-1.77301 -41.19436,7.561863 -1.2556,2.3461 -0.98698,3.2037 1.68353,5.375 2.69471,2.19098 4.59991,2.47691 12.53928,1.88189 5.14899,-0.3859 12.94899,-1.72824 17.33334,-2.98298 z"/></svg>
    Orca 中文文档
    <span class="badge">ZH</span>
  </a>
  <nav class="header-nav">
    <a href="${prefix}index.html" class="always">首页</a>
    <a href="${prefix}start/what-is-orca.html"${opts.isDocs ? ' aria-current="page"' : ''}>文档</a>
    <a href="https://orca.dev/changelog">更新日志</a>
    <a href="https://orca.dev/enterprise">企业版</a>
  </nav>
  <div class="header-actions">
    <a href="https://discord.gg/fzjDKHxv8Q" target="_blank" rel="noopener" class="header-icon" aria-label="Join the Orca Discord"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg></a>
    <a href="https://x.com/orca_build" target="_blank" rel="noopener" class="header-icon" aria-label="Follow Orca on X"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2H21l-6.52 7.455L22.152 22h-6.01l-4.707-6.17L6.04 22H3.28l6.973-7.97L2 2h6.163l4.255 5.593zM17.276 20.346h1.527L7.334 3.567H5.695z"/></svg></a>
    <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener" class="header-star" aria-label="Star Orca on GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg><span class="tabular-nums">184k</span></a>
    <a href="https://orca.dev/plugins" class="header-btn ghost"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2"/><rect x="14" y="2" width="8" height="8" rx="1"/></svg>插件</a>
    <a href="https://orca.dev/download" class="header-btn primary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>下载</a>
  </div>
  <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme" id="themeBtn">🌓</button>
</div>
</header>

<!-- Sidebar overlay (mobile) -->
<div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>

<!-- Collapse sidebar toggle -->
<button class="collapse-toggle" onclick="toggleCollapseSidebar()" aria-label="Collapse Sidebar" id="collapseBtn">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>
</button>

<div class="layout">
<!-- Sidebar -->
<aside class="sidebar" id="sidebar">
  <div class="search-box">
    <span class="search-icon">🔍</span>
    <input type="text" class="search-input" placeholder="搜索文档…" id="searchInput" oninput="filterSidebar(this.value)"><kbd class="search-kbd">⌘K</kbd>
    <div class="search-results" id="searchResults"></div>
  </div>
  ${sidebarHtml}
</aside>

<!-- Content -->
<main class="content-wrap">
${opts.breadcrumb ? `<div class="breadcrumb">${opts.breadcrumb}</div>` : ""}
<div class="content" id="content">
${content}
${opts.pageNav || ''}
</div>
</main>
</div>

<!-- Footer -->
<footer class="site-footer">
<div class="footer-inner">
  <div class="footer-grid">
    <div class="footer-brand">
      <a href="${prefix}index.html" class="logo">
        <svg viewBox="0 0 318.6 202.67" fill="currentColor" style="width:22px;height:22px;"><path d="m 177.81311,248.33334 c 23.82304,-41.29793 40.54045,-66.84626 49.51207,-75.66667 6.81685,-6.70196 10.07373,-8.7374 20.07265,-12.54475 34.57822,-13.16655 61.04674,-26.78733 72.37222,-37.24295 9.62924,-8.88966 9.34286,-9.01142 -23.43671,-9.964 -35.71756,-1.03796 -43.72989,0.42119 -62.17546,11.323 -16.72118,9.88265 -34.20103,30.11225 -42.74704,49.47157 -2.57353,5.82985 -14.81294,44.3056 -27.96399,87.90747 -2.86036,9.48343 -3.02466,11.71633 -0.86213,11.71633 0.44382,0 7.29659,-11.25 15.22839,-25 z m -65.14644,-8.32267 C 120,239.3326 130.5,237.50979 136,235.95998 c 5.5,-1.5498 12.25,-3.13783 15,-3.52895 2.75,-0.39111 5,-0.95485 5,-1.25275 0,-0.29789 2.15135,-7.58487 4.78078,-16.19328 8.49209,-27.80201 12.21334,-40.41629 21.13747,-71.65166 4.81891,-16.86667 11.23502,-39.185 14.25802,-49.596301 5.12803,-17.66103 5.74763,-23.07037 2.64253,-23.07037 -1.84887,0 -4.07048,6.908293 -16.72243,52.000001 -21.78975,77.65896 -20.80806,74.74393 -26.84794,79.72251 -7.5925,6.25838 -25.03916,14.82524 -36.10856,17.73044 -17.0947,4.48656 -33.410599,3.86724 -53.116765,-2.01622 -18.569242,-5.54403 -23.142662,-5.80284 -33.639754,-1.9037 -5.875424,2.18242 -9.864152,5.04363 -16.716684,11.99127 -4.95,5.0187 -9.0000001,10.02884 -9.0000001,11.13364 0,1.75174 5.9276921,2.00299 46.3333351,1.96383 25.483334,-0.0247 52.333338,-0.59969 59.666668,-1.27777 z M 252.69513,104.63708 c 12.18267,-3.48651 15.77304,-7.895503 9.63821,-11.835773 -10.19296,-6.546726 -36.19849,-1.77301 -41.19436,7.561863 -1.2556,2.3461 -0.98698,3.2037 1.68353,5.375 2.69471,2.19098 4.59991,2.47691 12.53928,1.88189 5.14899,-0.3859 12.94899,-1.72824 17.33334,-2.98298 z"/></svg>
        Orca
      </a>
      <p>The agent development environment. Free and open source for macOS, Windows, and Linux.</p>
    </div>
    <div class="footer-col">
      <h4>Product</h4>
      <a href="https://orca.dev/download">Download</a>
      <a href="https://orca.dev/changelog">Changelog</a>
      <a href="https://orca.dev/plugins">Plugins</a>
      <a href="https://orca.dev/enterprise">Enterprise</a>
      <a href="${prefix}start/what-is-orca.html">Docs</a>
    </div>
    <div class="footer-col">
      <h4>Community</h4>
      <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener">GitHub</a>
      <a href="https://discord.gg/fzjDKHxv8Q" target="_blank" rel="noopener">Discord</a>
      <a href="https://x.com/orca_build" target="_blank" rel="noopener">X</a>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <a href="https://stably.ai" target="_blank" rel="noopener">Stably</a>
      <a href="https://orca.dev/privacy" target="_blank" rel="noopener">Privacy</a>
      <a href="https://orca.dev/terms" target="_blank" rel="noopener">Terms</a>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 Lovecast Inc. d/b/a Stably AI. All rights reserved.</p>
    <p>Backed by Y Combinator. Built in San Francisco. · 中文翻译 © 2025 yinyuncan</p>
  </div>
</div>
</footer>

<!-- TOC -->
${opts.toc ? `<nav class="toc" id="toc"><div class="toc-head"><div class="toc-title">On this page</div><div class="toc-actions">` +
  (opts.tocActions || '') +
  `</div></div>${opts.toc}</nav>` : ''}

<script>
const _prefix = '${prefix}';
// ── Theme toggle ────────────────────────────────
function toggleTheme() {
  const b = document.body;
  const next = b.dataset.theme === 'dark' ? '' : 'dark';
  if (next) b.dataset.theme = 'dark'; else delete b.dataset.theme;
  localStorage.setItem('orca-theme', next);
  updateHljsTheme();
}
function updateHljsTheme() {
  const isDark = document.body.dataset.theme === 'dark';
  document.getElementById('hljs-light').disabled = isDark;
  document.getElementById('hljs-dark').disabled = !isDark;
}
(function() {
  const saved = localStorage.getItem('orca-theme');
  if (saved) document.body.dataset.theme = saved;
  else if (matchMedia('(prefers-color-scheme:dark)').matches) document.body.dataset.theme = 'dark';
  updateHljsTheme();
})();

// ── Syntax highlighting ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  hljs.highlightAll();
});

// ── Sidebar toggle ──────────────────────────────
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('show');
}

// ── Sidebar collapse (desktop) ──────────────────
function toggleCollapseSidebar() {
  document.body.classList.toggle('sidebar-collapsed');
  localStorage.setItem('orca-sidebar-collapsed',
    document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
}
(function() {
  if (localStorage.getItem('orca-sidebar-collapsed') === '1') {
    document.body.classList.add('sidebar-collapsed');
  }
})();

// ── Sidebar group collapse ──────────────────────
document.querySelectorAll('.sidebar-group-title').forEach(el => {
  el.addEventListener('click', () => el.parentElement.classList.toggle('open'));
});

// Auto-open group containing active link
(function() {
  const active = document.querySelector('.sidebar-link.active');
  if (active) {
    const group = active.closest('.sidebar-group');
    if (group) group.classList.add('open');
  }
})();


// ── Search (title + content) ────────────────────
let _searchData = null;
async function loadSearchIndex() {
  if (_searchData) return _searchData;
  try {
    const r = await fetch(_prefix + 'search-index.json');
    _searchData = await r.json();
  } catch(e) { _searchData = []; }
  return _searchData;
}
function filterSidebar(q) {
  q = q.toLowerCase().trim();
  document.querySelectorAll('.sidebar-group').forEach(g => {
    let any = false;
    g.querySelectorAll('.sidebar-link').forEach(a => {
      const match = !q || a.textContent.toLowerCase().includes(q);
      a.style.display = match ? '' : 'none';
      if (match) any = true;
    });
    g.style.display = any ? '' : 'none';
    if (q && any) g.classList.add('open');
  });
  const box = document.getElementById('searchResults');
  if (!box) return;
  if (!q || q.length < 2) { box.style.display = 'none'; return; }
  loadSearchIndex().then(data => {
    const hits = data.filter(e =>
      e.t.toLowerCase().includes(q) || e.s.toLowerCase().includes(q)
    ).slice(0, 8);
    if (!hits.length) { box.style.display = 'none'; return; }
    box.innerHTML = hits.map(h => {
      const idx = h.s.toLowerCase().indexOf(q);
      let snip = h.s;
      if (idx >= 0) {
        const start = Math.max(0, idx - 40);
        const end = Math.min(h.s.length, idx + q.length + 80);
        snip = (start > 0 ? '…' : '') + h.s.slice(start, end) + (end < h.s.length ? '…' : '');
      }
      return '<a class="search-result" href="' + _prefix + h.u + '">' +
        '<div class="search-result-title">' + h.t + '</div>' +
        '<div class="search-result-cat">' + h.c + '</div>' +
        '<div class="search-result-snippet">' + snip + '</div></a>';
    }).join('');
    box.style.display = 'block';
  });
}


// ── TOC active tracking ─────────────────────────
(function() {
  const tocLinks = document.querySelectorAll('.toc a');
  if (!tocLinks.length) return;
  const headings = [];
  tocLinks.forEach(a => {
    const id = a.getAttribute('href')?.slice(1);
    if (id) { const el = document.getElementById(id); if (el) headings.push({ el, a }); }
  });
  if (!headings.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const h = headings.find(h => h.el === e.target);
      if (h) h.a.classList.toggle('active', e.isIntersecting);
    });
  }, { rootMargin: '-80px 0px -80% 0px' });
  headings.forEach(h => obs.observe(h.el));
})();


// ── Copy Markdown ───────────────────────────────
async function copyMarkdown(btn) {
  const file = btn.dataset.mdFile;
  try {
    const r = await fetch("${mdPrefix}" + file + ".md");
    if (!r.ok) throw new Error("not found");
    const md = await r.text();
    await navigator.clipboard.writeText(md);
    btn.textContent = "已复制 ✓";
    setTimeout(() => { btn.textContent = "复制 Markdown"; }, 2000);
  } catch(e) {
    btn.textContent = "失败";
    setTimeout(() => { btn.textContent = "复制 Markdown"; }, 2000);
  }
}

// ── Copy code block ─────────────────────────────
async function copyCode(btn) {
  const block = btn.closest('.code-block');
  const code = block && block.querySelector('code');
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code.textContent);
    btn.classList.add('copied');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
    }, 1500);
  } catch(e) {}
}
// ── Keyboard shortcut for search ────────────────
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    document.getElementById('searchInput').focus();
  }
});
</script>
</body>
</html>`;
}

// ── Generate sidebar HTML ───────────────────────────────

function buildSidebar(currentFile, prefix = './') {
  let html = '';
  for (const group of SIDEBAR) {
    const isOpen = group.items.some(i => i.file === currentFile);
    html += `<div class="sidebar-group${isOpen ? ' open' : ''}">`;
    html += `<div class="sidebar-group-title">${group.title}</div>`;
    html += `<div class="sidebar-group-items">`;
    for (const item of group.items) {
      const active = item.file === currentFile ? ' active' : '';
      html += `<a href="${prefix}${item.file}.html" class="sidebar-link${active}">${item.text}</a>`;
    }
    html += `</div></div>`;
  }
  return html;
}

// ── GitHub-style slug (matches fumadocs anchor IDs) ─────

function slugify(text) {
  return text.toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
    .replace(/\s/g, '-');
}

// ── Generate TOC from headings ──────────────────────────

function buildToc(html, enHeadings = []) {
  const ids = new Set();
  const re = /<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/gi;
  let hi = 0; // index into enHeadings (advances for every heading, any level)
  let toc = '';
  html = html.replace(re, (match, level, attrs, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    // ID: prefer the English heading slug (official site anchor), else Chinese slug
    const enH = enHeadings[hi];
    let id = (enH && String(enH.level) === level) ? slugify(enH.text) : slugify(text);
    hi++;
    // Deduplicate (github-slugger style: -1, -2 …)
    const baseId = id;
    let n = 1;
    while (ids.has(id)) { id = `${baseId}-${++n}`; }
    ids.add(id);
    const anchor = `<a class="heading-anchor" href="#${id}" aria-label="Copy anchor link">#</a>`;
    if (level === '2' || level === '3') {
      const cls = level === '3' ? ' class="toc-h3"' : '';
      toc += `<a href="#${id}"${cls}>${text}</a>`;
    }
    return `<h${level}${attrs} id="${id}">${inner}${anchor}</h${level}>`;
  });
  return { html, toc };
}

// ── TOC action buttons (Edit / Copy / Raw) ──────

const SVG_PENCIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>';
const SVG_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
const SVG_FILE_TEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>';

function buildTocActions(mdPath, rawPath) {
  // mdPath may carry a relative prefix ("../model/worktrees") — strip it for the GitHub URL
  const ghRel = mdPath.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
  const ghUrl = `https://github.com/yinyuncan/orca-docs-zh/blob/main/docs/${ghRel}.md`;
  // The index page's official raw lives at /docs/raw (no /index suffix — raw/index 500s)
  const rawUrl = rawPath
    ? `https://orca.dev/docs/raw${rawPath === 'index' ? '' : '/' + rawPath}`
    : null;
  return `<a class="toc-action" href="${ghUrl}" target="_blank" rel="noopener" aria-label="Edit on GitHub" title="Edit on GitHub">${SVG_PENCIL}</a>` +
    `<button class="toc-action" onclick="copyMarkdown(this)" data-md-file="${mdPath}" aria-label="Copy page as Markdown" title="Copy as Markdown">${SVG_COPY}</button>` +
    (rawUrl ? `<a class="toc-action" href="${rawUrl}" target="_blank" rel="noopener" aria-label="View raw Markdown" title="View raw Markdown">${SVG_FILE_TEXT}</a>` : '');
}

// ── Generate page nav (prev/next) ───────────────────────

function buildPageNav(currentFile, prefix = './') {
  // Flatten sidebar items in order
  const flat = [];
  for (const group of SIDEBAR) {
    for (const item of group.items) flat.push(item);
  }
  const idx = flat.findIndex(i => i.file === currentFile);
  if (idx < 0) return '';

  let nav = '<div class="page-nav">';
  if (idx > 0) {
    const prev = flat[idx - 1];
    nav += `<a href="${prefix}${prev.file}.html" class="prev"><span class="nav-label">← 上一页</span><span class="nav-title">${prev.text}</span></a>`;
  }
  if (idx < flat.length - 1) {
    const next = flat[idx + 1];
    nav += `<a href="${prefix}${next.file}.html" class="next"><span class="nav-label">下一页 →</span><span class="nav-title">${next.text}</span></a>`;
  }
  nav += '</div>';
  return nav;
}

// ── Build all pages ─────────────────────────────────────

function prefixFor(file) {
  // Compute relative path prefix from a page's directory to root
  const depth = (file.match(/\//g) || []).length;
  return '../'.repeat(depth);
}

function build() {
  // Clean output
  if (fs.existsSync(OUT_DIR)) fs.rmSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let count = 0;

  // Build doc pages
  const docFiles = walk(DOCS_DIR);
  for (const rel of docFiles) {
    const noExt = rel.replace(/\.md$/, '');
    // depth prefix: 'telemetry' → './', 'agents/claude-code' → '../'
    const depth = noExt.includes('/') ? noExt.split('/').length - 1 : 0;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);
    const pageRel = noExt + '.html';
    const md = readMd(path.join(DOCS_DIR, rel));
    const { html: rawHtml, sourceUrl } = mdToHtml(md, prefix, pageRel, noExt);

    // English source headings (en-raw mirrors docs/ 1:1) — used for anchor IDs
    const enHeadings = extractHeadings(path.join(ROOT, 'en-raw', rel));

    // Build TOC + inject heading IDs
    const result = buildToc(rawHtml, enHeadings);
    let html = result.html;
    const tocHtml = result.toc;

    const title = (md.match(/^#\s+(.+)/m) || [, noExt])[1];
    const sidebarHtml = buildSidebar(noExt, prefix);
    const pageNav = buildPageNav(noExt, prefix);

    // Intro (meta description) right after the page title
    const intro = METAS[noExt] || '';
    if (intro) {
      html = html.replace(/^(<h1[^>]*>.*?<\/h1>)/, `$1\n<p class="page-intro">${intro}</p>`);
    }

    // Source link footer
    // Action bar: source link + copy markdown + edit on github
    const ghBase = "https://github.com/yinyuncan/orca-docs-zh/blob/main/docs";
    const rawBase = "https://orca.dev/docs/raw";
    const mdFile = noExt.replace(/\/$/, "");
    const ghRel = mdFile.replace(/^(\.\.\/)+/, '');
    const mdFileRel = prefix + mdFile; // page-relative (fetch hits _site/<dir>/<file>.md)
    const sourceLink = `<div class="source-link">` +
      (sourceUrl ? `<a href="${sourceUrl}" target="_blank" rel="noopener">查看英文原文 ↗</a>` : "") +
      `<span class="source-actions">` +
      `<button class="action-btn" onclick="copyMarkdown(this)" data-md-file="${mdFileRel}">复制 Markdown</button>` +
      `<a class="action-btn" href="${ghBase}/${ghRel}.md" target="_blank" rel="noopener">在 GitHub 编辑</a>` +
      `</span></div>`;

    const outPath = path.join(OUT_DIR, `${noExt}.html`);
    // Breadcrumb: 首页 › 分类 › 当前页
    const group = SIDEBAR.find(g => g.items.some(i => i.file === noExt));
    const breadcrumb = group
      ? `<a href="${prefix}index.html">首页</a><span class="sep">›</span><a href="${prefix}${group.items[0].file}.html">${group.title}</a><span class="sep">›</span><span>${title}</span>`
      : undefined;
    writeOut(outPath, pageTemplate(title, html + sourceLink, sidebarHtml, {
      prefix,
      breadcrumb,
      toc: tocHtml || undefined,
      tocActions: buildTocActions(prefix + mdFile, ZH_TO_EN[noExt] || noExt),
      pageNav,
      isDocs: true,
    }));
    count++;
  }

  // Build site pages (as standalone, no sidebar)
  const siteFiles = walk(SITE_DIR);
  for (const rel of siteFiles) {
    const noExt = rel.replace(/\.md$/, '');
    const md = readMd(path.join(SITE_DIR, rel));
    const { html: rawHtml, sourceUrl } = mdToHtml(md, './', 'site-' + noExt + '.html', 'site/' + noExt);

    // English source headings (en-raw/site mirrors the official site pages)
    const enHeadingsS = extractHeadings(path.join(ROOT, 'en-raw', 'site', rel));

    const result = buildToc(rawHtml, enHeadingsS);
    let html = result.html;

    const title = (md.match(/^#\s+(.+)/m) || [, noExt])[1];
    const ghSiteBase = "https://github.com/yinyuncan/orca-docs-zh/blob/main/site";
    const mdFileS = noExt.replace(/\/$/, "");
    const sourceLink = `<div class="source-link">` +
      (sourceUrl ? `<a href="${sourceUrl}" target="_blank" rel="noopener">查看英文原文 ↗</a>` : "") +
      `<span class="source-actions">` +
      `<button class="action-btn" onclick="copyMarkdown(this)" data-md-file="site/${mdFileS}">复制 Markdown</button>` +
      `<a class="action-btn" href="${ghSiteBase}/${mdFileS}.md" target="_blank" rel="noopener">在 GitHub 编辑</a>` +
      `</span></div>`;

    // Intro (meta description) right after the page title
    const introS = METAS['site/' + noExt] || '';
    if (introS) {
      html = html.replace(/^(<h1[^>]*>.*?<\/h1>)/, `$1\n<p class="page-intro">${introS}</p>`);
    }

    // Site TOC actions: Edit on GitHub → site/<file>.md; copy button data-md-file is the
    // page-relative path (site-bots.html sits at root, so "site/<file>" hits _site/site/<file>.md)
    const tocActionsS = `<a class="toc-action" href="https://github.com/yinyuncan/orca-docs-zh/blob/main/site/${mdFileS}.md" target="_blank" rel="noopener" aria-label="Edit on GitHub" title="Edit on GitHub">${SVG_PENCIL}</a>` +
      `<button class="toc-action" onclick="copyMarkdown(this)" data-md-file="site/${mdFileS}" aria-label="Copy page as Markdown" title="Copy as Markdown">${SVG_COPY}</button>`;

    const outPath = path.join(OUT_DIR, `site-${noExt}.html`);
    writeOut(outPath, pageTemplate(title, html + sourceLink, buildSidebar('', './'), {
      toc: result.toc || undefined,
      tocActions: tocActionsS,
      prefix: '',
      mdPrefix: 'site/',
    }));
    count++;
  }
  // ── Home page ───────────────────────────────────
  const homeHtml = `
<div class="home-hero">
  <div class="home-badge">✨ 全新推出 Orca Bots —— agent IDE 中的 bots</div>
  <h1 class="home-title">Orca 中文文档</h1>
  <p class="home-sub">
    开源的 Agent 开发环境（ADE）：并行运行 Claude Code、Codex、Gemini 和 Cursor CLI，每个任务都有自己的 worktree、代理终端和浏览器标签页。现在还有 bots：从 Slack、Linear 或 GitHub 派发任务，需要时随时介入。
  </p>
  <div class="home-ctas">
    <a href="./start/what-is-orca.html" class="btn-primary">开始阅读 <span class="arr">→</span></a>
    <a href="https://orca.dev/download" class="btn-secondary">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:15px;height:15px;"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>
      下载 Orca
    </a>
    <a href="https://github.com/stablyai/orca" target="_blank" rel="noopener" class="btn-secondary">
      <svg viewBox="0 0 24 24" fill="currentColor" style="width:15px;height:15px;"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
      在 GitHub 上查看
    </a>
  </div>
  <figure style="margin: 0 0 3em;">
    <img src="./assets/posters/orca-split-screen.jpg" alt="Orca 主界面：worktree 侧边栏、分屏面板中的代理终端与 diff 视图" style="display:block; width:100%; height:auto; border-radius:var(--radius); border:1px solid var(--border);">
    <figcaption style="font-size:12.5px; color:var(--muted-fg); text-align:center; margin-top:8px;">Orca 主界面：worktree 侧边栏、分屏面板中的代理终端与 diff 视图</figcaption>
  </figure>
</div>

<div style="margin-bottom:3em;">
  <h2 style="border:none; margin-top:0; margin-bottom:1em; font-size:1.15em;">文档分类</h2>
  <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap:12px;">
${SIDEBAR.map(group => {
  const firstItem = group.items[0];
  return `    <a href="./${firstItem.file}.html" style="display:block; padding:16px 18px; border:1px solid var(--border); border-radius:var(--radius); text-decoration:none; transition:border-color .15s;" onmouseover="this.style.borderColor='var(--ring)'" onmouseout="this.style.borderColor='var(--border)'">
      <div style="font-weight:600; font-size:14px; color:var(--foreground); margin-bottom:4px;">${group.title}</div>
      <div style="font-size:12.5px; color:var(--muted-fg);">${group.items.length} 篇文档</div>
    </a>`;
}).join('\n')}
  </div>
</div>

<div style="border-top:1px solid var(--border); padding-top:2em; margin-bottom:2em;">
  <h2 style="border:none; margin-top:0; margin-bottom:.8em; font-size:1.15em;">网站页面</h2>
  <div style="display:flex; gap:10px; flex-wrap:wrap;">
${siteFiles.map(rel => {
  const noExt = rel.replace(/\.md$/, '');
  const md = readMd(path.join(SITE_DIR, rel));
  const title = (md.match(/^#\s+(.+)/m) || [, noExt])[1];
  return `    <a href="./site-${noExt}.html" style="padding:7px 14px; border:1px solid var(--border); border-radius:6px; text-decoration:none; color:var(--foreground); font-size:13.5px; transition:border-color .15s;" onmouseover="this.style.borderColor='var(--ring)'" onmouseout="this.style.borderColor='var(--border)'">${title}</a>`;
}).join('\n')}
  </div>
</div>

<div style="border-top:1px solid var(--border); padding-top:2em; text-align:center; color:var(--muted-fg); font-size:12.5px; line-height:1.8;">
  <p>翻译项目：<a href="https://github.com/yinyuncan/orca-docs-zh" style="color:var(--foreground);">yinyuncan/orca-docs-zh</a></p>
  <p>英文原文：<a href="https://orca.dev/docs" style="color:var(--foreground);">orca.dev/docs</a> · 上游仓库：<a href="https://github.com/stablyai/orca" style="color:var(--foreground);">stablyai/orca</a></p>
  <p style="margin-top:6px;">© 2026 Lovecast Inc. d/b/a Stably AI · 中文翻译 © 2025 yinyuncan</p>
</div>`;



  writeOut(path.join(OUT_DIR, 'index.html'), pageTemplate('首页', homeHtml, buildSidebar('', ''), { isHome: true, prefix: '' }));
  count++;


  // ── Search index ─────────────────────────────────────
  const searchIndex = [];
  for (const group of SIDEBAR) {
    for (const item of group.items) {
      const mdPath = path.join(DOCS_DIR, item.file + '.md');
      if (!fs.existsSync(mdPath)) continue;
      const md = readMd(mdPath);
      const title = (md.match(/^#\s+(.+)/m) || [, item.text])[1];
      const body = md.replace(/^#\s+.+\n/m, '').replace(/^Source:.*\n/m, '')
        .replace(/^\*\[图：[^\]]*\]\*([ \t]*)\r?$/gm, '')
        .replace(/```[\s\S]*?```/g, '').replace(/\n+/g, ' ').trim();
      const snippet = body.slice(0, 200);
      searchIndex.push({ t: title, u: item.file + '.html', c: group.title, s: snippet });
    }
  }
  writeOut(path.join(OUT_DIR, 'search-index.json'), JSON.stringify(searchIndex));
  console.log('  Search index: ' + searchIndex.length + ' entries');

  // ── 404 page ───────────────────────────────────────────
  writeOut(path.join(OUT_DIR, '404.html'), pageTemplate('页面未找到', `
<div style="text-align:center; padding:72px 0 64px;">
  <h1 style="border:none; font-size:3.2em; margin-bottom:.3em; letter-spacing:-.03em;">404</h1>
  <p style="color:var(--muted-fg); font-size:1.05em; margin-bottom:2.2em;">页面未找到——它可能已被移动、重命名或删除。</p>
  <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
    <a href="./index.html" style="display:inline-flex; align-items:center; gap:6px; padding:10px 22px; background:var(--primary); color:var(--primary-fg); border-radius:8px; text-decoration:none; font-weight:500; font-size:14px;">返回首页</a>
    <a href="./start/what-is-orca.html" style="display:inline-flex; align-items:center; gap:6px; padding:10px 22px; border:1px solid var(--border); border-radius:8px; text-decoration:none; color:var(--foreground); font-weight:500; font-size:14px;">开始阅读文档</a>
    <a href="https://orca.dev/docs" style="display:inline-flex; align-items:center; gap:6px; padding:10px 22px; border:1px solid var(--border); border-radius:8px; text-decoration:none; color:var(--foreground); font-weight:500; font-size:14px;">英文官网 ↗</a>
  </div>
</div>`, buildSidebar(''), { prefix: './' }));

  // ── sitemap.xml ────────────────────────────────────────
  const SITE_BASE = 'https://yinyuncan.github.io/orca-docs-zh';
  const sitemapUrls = ['./', ...docFiles.map(f => './' + f.replace(/\.md$/, '.html')),
    ...siteFiles.map(f => './site-' + f.replace(/\.md$/, '.html'))];
  writeOut(path.join(OUT_DIR, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemapUrls.map(u => `<url><loc>${SITE_BASE}${u.slice(1)}</loc></url>`).join('\n') +
    '\n</urlset>\n');
  console.log('  Sitemap: ' + sitemapUrls.length + ' urls');

  // ── robots.txt + .nojekyll ────────────────────────────
  writeOut(path.join(OUT_DIR, 'robots.txt'),
    'User-agent: *\nAllow: /\nSitemap: ' + SITE_BASE + '/sitemap.xml\n');
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

  // ── Copy static assets (images) into _site/assets ──────
  const ASSETS_DIR = path.join(ROOT, 'assets');
  let assetCount = 0;
  if (fs.existsSync(ASSETS_DIR)) {
    const copyDir = (src, dest) => {
      for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const s = path.join(src, entry.name);
        const d = path.join(dest, entry.name);
        if (entry.isDirectory()) { fs.mkdirSync(d, { recursive: true }); copyDir(s, d); }
        else { fs.copyFileSync(s, d); assetCount++; }
      }
    };
    copyDir(ASSETS_DIR, path.join(OUT_DIR, 'assets'));
  }
  console.log('  Copied ' + assetCount + ' asset files');

  // ── Copy raw .md files into _site for the copy button ──
  let mdCount = 0;
  for (const rel of docFiles) {
    const dest = path.join(OUT_DIR, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(DOCS_DIR, rel), dest);
    mdCount++;
  }
  for (const rel of siteFiles) {
    const dest = path.join(OUT_DIR, 'site', rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(SITE_DIR, rel), dest);
    mdCount++;
  }
  console.log("  Copied " + mdCount + " .md files");

  console.log(`✅ Built ${count} pages → _site/`);
}

build();