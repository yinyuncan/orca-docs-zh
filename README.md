# Orca 中文文档

[Orca](https://orca.dev) 的完整中文翻译项目。Orca 是一个开源桌面 IDE，用于并行运行多个 AI 编程代理（Claude Code、Codex、Cursor CLI 等）。

## 项目结构

```
docs/              # 中文文档（按分类组织，与 orca.dev/docs 一一对应）
en-raw/             # 英文原文备份（同样按分类组织）
site/              # 网站页面中文翻译
en-raw/site/       # 网站页面英文原文备份
assets/            # 官网图片资源（posters、logo、插件封面等，构建时复制到 _site/assets/）
build/             # 静态站点构建脚本（Node.js + marked）
_site/             # 构建输出（GitHub Pages 部署）
LICENSE            # MIT License
```

## 构建与检查

```bash
cd build && npm install   # 首次

node build/build.js       # 构建 → _site/（含 sitemap.xml、404.html）
node build/check-links.js        # 内部链接 / 锚点 / 图片 / 复制 Markdown 检查
node build/check-external.js     # 外部链接 HTTP 状态检查（需联网）
node build/check-github-links.js # GitHub blob 链接结构性检查（本地，无需联网）
```

所有检查通过标准：0 broken internal links、0 missing anchors、0 missing images、所有外部链接 200/30x。

## 文档目录

### Start Here — 开始使用 (`docs/start/`)
| 中文 | 英文原文 |
|------|----------|
| [什么是 Orca？](docs/start/what-is-orca.md) | [/docs](https://orca.dev/docs) |
| [安装](docs/start/install.md) | [/docs/install](https://orca.dev/docs/install) |
| [你的第一个 3 代理会话](docs/start/first-session.md) | [/docs/first-session](https://orca.dev/docs/first-session) |
| [从 Conductor 迁移](docs/start/migrate-from-conductor.md) | [/docs/migrate-from-conductor](https://orca.dev/docs/migrate-from-conductor) |

### The Orca Model — Orca 模型 (`docs/model/`)
| 中文 | 英文原文 |
|------|----------|
| [Worktrees](docs/model/worktrees.md) | [/docs/model/worktrees](https://orca.dev/docs/model/worktrees) |
| [多仓库项目与任务文件夹](docs/model/multi-repo-projects.md) | [/docs/model/multi-repo-projects](https://orca.dev/docs/model/multi-repo-projects) |
| [orca.yaml 与 .worktreeinclude](docs/model/orca-yaml.md) | [/docs/model/orca-yaml](https://orca.dev/docs/model/orca-yaml) |
| [环境变量与密钥](docs/model/secrets-and-environment.md) | [/docs/model/secrets-and-environment](https://orca.dev/docs/model/secrets-and-environment) |
| [标签页、面板与分屏布局](docs/model/tabs-panes-splits.md) | [/docs/model/tabs-panes-splits](https://orca.dev/docs/model/tabs-panes-splits) |
| [代理与会话](docs/model/agents-sessions.md) | [/docs/model/agents-sessions](https://orca.dev/docs/model/agents-sessions) |
| [会话恢复](docs/model/session-restore.md) | [/docs/model/session-restore](https://orca.dev/docs/model/session-restore) |
| [快速打开与跳转面板](docs/model/quick-open.md) | [/docs/model/quick-open](https://orca.dev/docs/model/quick-open) |

### Working with Agents — 代理与会话 (`docs/agents/`)
| 中文 | 英文原文 |
|------|----------|
| [支持的代理](docs/agents/supported.md) | [/docs/agents/supported](https://orca.dev/docs/agents/supported) |
| [Claude Code in Orca](docs/agents/claude-code.md) | [/docs/agents/claude-code](https://orca.dev/docs/agents/claude-code) |
| [GLM-5.2 在 Orca ADE 中](docs/agents/glm-agent.md) | [/docs/agents/glm-agent](https://orca.dev/docs/agents/glm-agent) |
| [Codex in Orca](docs/agents/codex.md) | [/docs/agents/codex](https://orca.dev/docs/agents/codex) |
| [Cursor CLI in Orca](docs/agents/cursor-cli.md) | [/docs/agents/cursor-cli](https://orca.dev/docs/agents/cursor-cli) |
| [Codex 账户热切换](docs/agents/codex-hot-swap.md) | [/docs/agents/codex-hot-swap](https://orca.dev/docs/agents/codex-hot-swap) |
| [Antigravity CLI 设置](docs/agents/antigravity.md) | [/docs/agents/antigravity](https://orca.dev/docs/agents/antigravity) |
| [Antigravity 账户](docs/agents/antigravity-accounts.md) | [/docs/agents/antigravity-accounts](https://orca.dev/docs/agents/antigravity-accounts) |
| [Hermes Agent 设置](docs/agents/hermes.md) | [/docs/agents/hermes](https://orca.dev/docs/agents/hermes) |
| [聊天 UI（原生聊天）](docs/agents/native-chat.md) | [/docs/agents/native-chat](https://orca.dev/docs/agents/native-chat) |
| [MCP 服务器](docs/agents/mcp-servers.md) | [/docs/agents/mcp-servers](https://orca.dev/docs/agents/mcp-servers) |
| [代理会话历史](docs/agents/session-history.md) | [/docs/agents/session-history](https://orca.dev/docs/agents/session-history) |
| [代理休眠](docs/agents/hibernation.md) | [/docs/agents/hibernation](https://orca.dev/docs/agents/hibernation) |
| [用量与速率限制跟踪](docs/agents/usage-tracking.md) | [/docs/agents/usage-tracking](https://orca.dev/docs/agents/usage-tracking) |
| [代理钩子与记忆](docs/agents/hooks-memory.md) | [/docs/agents/hooks-memory](https://orca.dev/docs/agents/hooks-memory) |

### Reviewing & Shipping Code — 审查与发布代码 (`docs/review/`)
| 中文 | 英文原文 |
|------|----------|
| [Diff 查看器](docs/review/diff-viewer.md) | [/docs/review/diff-viewer](https://orca.dev/docs/review/diff-viewer) |
| [标注 AI Diff](docs/review/annotate-ai-diff.md) | [/docs/review/annotate-ai-diff](https://orca.dev/docs/review/annotate-ai-diff) |
| [归因](docs/review/attribution.md) | [/docs/review/attribution](https://orca.dev/docs/review/attribution) |
| [从 Orca 提交与推送](docs/review/commit-push.md) | [/docs/review/commit-push](https://orca.dev/docs/review/commit-push) |
| [托管审查、Issue 与 Actions](docs/review/github.md) | [/docs/review/github](https://orca.dev/docs/review/github) |
| [Linear 事项抽屉](docs/review/linear.md) | [/docs/review/linear](https://orca.dev/docs/review/linear) |
| [Jira 事项抽屉](docs/review/jira.md) | [/docs/review/jira](https://orca.dev/docs/review/jira) |

### Editing in Orca — 编辑 (`docs/editing/`)
| 中文 | 英文原文 |
|------|----------|
| [Monaco 编辑器与自动保存](docs/editing/monaco.md) | [/docs/editing/monaco](https://orca.dev/docs/editing/monaco) |
| [富文本 Markdown 编辑器](docs/editing/markdown.md) | [/docs/editing/markdown](https://orca.dev/docs/editing/markdown) |
| [HTML、Mermaid、PDF 与图片查看器](docs/editing/viewers.md) | [/docs/editing/viewers](https://orca.dev/docs/editing/viewers) |
| [文件浏览器与外部拖放](docs/editing/file-explorer.md) | [/docs/editing/file-explorer](https://orca.dev/docs/editing/file-explorer) |

### Browser & Design Mode — 浏览器与设计模式 (`docs/browser/`)
| 中文 | 英文原文 |
|------|----------|
| [按 Worktree 的浏览器](docs/browser/overview.md) | [/docs/browser/overview](https://orca.dev/docs/browser/overview) |
| [设计模式](docs/browser/design-mode.md) | [/docs/browser/design-mode](https://orca.dev/docs/browser/design-mode) |
| [浏览器配置文件](docs/browser/profiles.md) | [/docs/browser/profiles](https://orca.dev/docs/browser/profiles) |

### Bots (`docs/bots/`)
| 中文 | 英文原文 |
|------|----------|
| [Bots 快速入门](docs/bots.md) | [/docs/bots](https://orca.dev/docs/bots) |
| [Bot 用例](docs/bots/use-cases.md) | [/docs/bots/use-cases](https://orca.dev/docs/bots/use-cases) |
| [Bot 连接器](docs/bots/connectors.md) | [/docs/bots/connectors](https://orca.dev/docs/bots/connectors) |
| [导入 Bot](docs/bots/import.md) | [/docs/bots/import](https://orca.dev/docs/bots/import) |
| [Bot 安全](docs/bots/security.md) | [/docs/bots/security](https://orca.dev/docs/bots/security) |

### Terminal — 终端 (`docs/terminal/`)
| 中文 | 英文原文 |
|------|----------|
| [终端](docs/terminal/terminal.md) | [/docs/terminal](https://orca.dev/docs/terminal) |

### Remote & SSH — 远程与 SSH (`docs/remote/`)
| 中文 | 英文原文 |
|------|----------|
| [运行 Orca 的方式](docs/remote/ways-to-run.md) | [/docs/ways-to-run](https://orca.dev/docs/ways-to-run) |
| [SSH Worktrees](docs/remote/ssh.md) | [/docs/ssh](https://orca.dev/docs/ssh) |
| [远程 Orca 服务器](docs/remote/servers.md) | [/docs/remote-servers](https://orca.dev/docs/remote-servers) |
| [WSL 主机](docs/remote/wsl-hosts.md) | [/docs/wsl-hosts](https://orca.dev/docs/wsl-hosts) |

### CLI & Automation — CLI 与自动化 (`docs/cli/`)
| 中文 | 英文原文 |
|------|----------|
| [Orca CLI 概述](docs/cli/overview.md) | [/docs/cli/overview](https://orca.dev/docs/cli/overview) |
| [Orca CLI 参考](docs/cli/reference.md) | [/docs/cli/reference](https://orca.dev/docs/cli/reference) |
| [编排](docs/cli/orchestration.md) | [/docs/cli/orchestration](https://orca.dev/docs/cli/orchestration) |
| [定时自动化](docs/cli/automations.md) | [/docs/cli/automations](https://orca.dev/docs/cli/automations) |
| [计算机控制](docs/cli/computer-use.md) | [/docs/cli/computer-use](https://orca.dev/docs/cli/computer-use) |
| [Worktree 检查点](docs/cli/worktree-checkpoints.md) | [/docs/cli/worktree-checkpoints](https://orca.dev/docs/cli/worktree-checkpoints) |
| [Orca 技能注册表与 MCP](docs/cli/skills.md) | [/docs/cli/skills](https://orca.dev/docs/cli/skills) |

### Mobile — 移动端 (`docs/mobile/`)
| 中文 | 英文原文 |
|------|----------|
| [移动伴侣](docs/mobile/companion.md) | [/docs/mobile](https://orca.dev/docs/mobile) |
| [Android APK 安装](docs/mobile/android-apk.md) | [/docs/android-apk](https://orca.dev/docs/android-apk) |

### Notifications & Inbox — 通知与收件箱 (`docs/notifications/`)
| 中文 | 英文原文 |
|------|----------|
| [通知与收件箱](docs/notifications/inbox.md) | [/docs/notifications](https://orca.dev/docs/notifications) |

### Recipes — 教程 (`docs/recipes/`)
| 中文 | 英文原文 |
|------|----------|
| [三个代理竞赛同一任务](docs/recipes/parallel-agents.md) | [/docs/recipes/parallel-agents](https://orca.dev/docs/recipes/parallel-agents) |
| [逐行审查 AI Diff](docs/recipes/review-ai-diff.md) | [/docs/recipes/review-ai-diff](https://orca.dev/docs/recipes/review-ai-diff) |
| [在 10 个 worktree 间跳转](docs/recipes/jump-worktrees.md) | [/docs/recipes/jump-worktrees](https://orca.dev/docs/recipes/jump-worktrees) |
| [用设计模式修复 UI Bug](docs/recipes/design-mode-fix.md) | [/docs/recipes/design-mode-fix](https://orca.dev/docs/recipes/design-mode-fix) |
| [通过 SSH 在远程机器上工作](docs/recipes/remote-worktrees.md) | [/docs/recipes/remote-worktrees](https://orca.dev/docs/recipes/remote-worktrees) |

### Settings Reference — 设置参考 (`docs/settings/`)
| 中文 | 英文原文 |
|------|----------|
| [设置参考](docs/settings/reference.md) | [/docs/settings](https://orca.dev/docs/settings) |
| [托管配置（MDM）](docs/settings/managed-configuration.md) | [/docs/managed-configuration](https://orca.dev/docs/managed-configuration) |

### Privacy & Telemetry — 隐私与遥测 (`docs/telemetry.md`)
| 中文 | 英文原文 |
|------|----------|
| [隐私与遥测](docs/telemetry.md) | [/docs/telemetry](https://orca.dev/docs/telemetry) |

### Troubleshooting & FAQ — 故障排除 (`docs/troubleshooting/`)
| 中文 | 英文原文 |
|------|----------|
| [故障排除与常见问题](docs/troubleshooting/faq.md) | [/docs/troubleshooting](https://orca.dev/docs/troubleshooting) |
| [GitHub 错误排查](docs/troubleshooting/github-errors.md) | [/docs/github-errors](https://orca.dev/docs/github-errors) |

### 网站页面 (Site Pages) (`site/`)
| 中文 | 英文原文 |
|------|----------|
| [首页](site/index.md) | [orca.dev](https://orca.dev) |
| [Bots](site/bots.md) | [orca.dev/bots](https://orca.dev/bots) |
| [下载](site/download.md) | [orca.dev/download](https://orca.dev/download) |
| [企业版](site/enterprise.md) | [orca.dev/enterprise](https://orca.dev/enterprise) |
| [插件](site/plugins.md) | [orca.dev/plugins](https://orca.dev/plugins) |
| [更新日志](site/changelog.md) | [orca.dev/changelog](https://orca.dev/changelog) |

## 翻译进度

- [x] 什么是 Orca？ (`docs/start/what-is-orca.md`)
- [x] 安装 (`docs/start/install.md`)
- [x] 你的第一个 3 代理会话 (`docs/start/first-session.md`)
- [x] 从 Conductor 迁移 (`docs/start/migrate-from-conductor.md`)
- [x] Orca 模型（8 页）
- [x] 代理与会话（15 页）
- [x] 审查与发布代码（7 页）
- [x] 编辑（4 页）
- [x] 浏览器与设计模式（3 页）
- [x] Bots（5 页）
- [x] 终端（1 页）
- [x] 远程与 SSH（4 页）
- [x] CLI 与自动化（7 页）
- [x] 移动端（2 页）
- [x] 通知与收件箱（2 页）
- [x] 教程（5 页）
- [x] 设置参考（2 页）
- [x] 隐私与遥测（1 页）
- [x] 故障排除（2 页）
- [x] 网站页面（6 页）

## 来源

- 英文原文：[https://orca.dev/docs](https://orca.dev/docs)（通过 `/docs/raw/*` 获取 Markdown）
- 图片资源：https://media.orca.dev/docs/posters/ 与 orca.dev 站内资源（已本地化到 `assets/`）
- 上游仓库：[https://github.com/stablyai/orca](https://github.com/stablyai/orca)

## 站点特性

- 与 orca.dev 设计系统一致的亮/暗主题
- 侧边栏导航（分组可折叠）+ 右侧目录 + 上一页/下一页
- 全文搜索（⌘K / Ctrl+K）
- 文章配图（官网 poster 本地化）+ 图注
- 面包屑导航、复制 Markdown、在 GitHub 编辑
- 自定义 404 页面与 sitemap.xml