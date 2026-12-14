# Troubleshooting GitHub errors

Source: https://orca.dev/docs/github-errors

Orca 通过你机器上的 **GitHub CLI (`gh`)**（或远程 Orca 主机）与 GitHub 通信。当 PR 状态、checks、issues 或 Tasks 未能刷新时，原因几乎总是 GitHub auth、权限或 API rate limits——而非 PR 面板本身坏了。

本页涵盖你最常看到的错误和修复方法。

## Quick triage

| What you see                                                                     | Likely cause                                                | First thing to try                                                                                               |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| "GitHub is rate-limiting requests" / "rate limit exceeded (core)" or "(graphql)" | GitHub REST (core) 或 GraphQL 配额对你的用户耗尽              | Wait for reset; stop extra `gh` / agent / Orca usage; check [Settings → Git → GitHub API Budget](/docs/settings/reference) |
| "GitHub authentication is unavailable" / `gh auth` prompts                       | `gh` 未登录、过期 token 或坏的 `GITHUB_TOKEN`                | `gh auth status`，然后 `gh auth login`                                                                           |
| "GitHub did not allow access" / HTTP 403（非 rate limit）                        | 缺失 scopes 或无 repo 访问权限                              | Re-auth with `repo`（和需要的 org SSO）；确认你能在浏览器中打开 PR                                               |
| "repository is unavailable" / HTTP 404                                           | 错误的 remote、无访问权限的私有 repo，或重命名的 repo        | Check `git remote -v` 和浏览器访问                                                                               |
| "GitHub is unreachable" / timeouts                                               | Network、proxy、VPN 或 GitHub outage                         | Check [githubstatus.com](https://www.githubstatus.com/)；off VPN retry                                           |
| "GitHub CLI is unavailable"                                                      | `gh` 不在 Orca 使用的 PATH 中                                | Install `gh` 并重启 Orca                                                                                         |

## Rate limits (most common)

GitHub 给每个**已认证用户**一个共享的小时预算。**该账户上的每个工具共享它**：Orca、终端中的 `gh`、调用 `gh` 的 Claude/Codex/Grok agents、CI 脚本、浏览器扩展和其他应用。

### Buckets Orca cares about

| Bucket          | What it covers                                                                                                            | Typical limit (authenticated) |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| **REST (core)** | `gh api` REST endpoints: PR lookup for a branch, check runs, PR files, issue comments, labels                             | 5,000 / hour                  |
| **GraphQL**     | `gh pr view` / `list` / `checks` / `merge` / `edit`, `gh issue view` / `close` / `reopen` / `edit`, Project/Tasks queries | 5,000 points / hour           |
| **Search**      | Search-driven lists                                                                                                       | 30 / minute                   |

当主 bucket 耗尽时，REST 调用以 HTTP **403** 和 `API rate limit exceeded` 失败，GraphQL 调用以 `API rate limit already exceeded` 失败。Orca 将两者分类为 rate-limited、在可能时保持最后已知的 PR 状态，并**停止生成更多 `gh` calls** 一小段时间（使单个限制不变成失败风暴）。

### Why Settings can look "OK" while the PR panel is blocked

**Settings → Git → GitHub API Budget** 读取 GitHub 的特殊 `rate_limit` endpoint。该探测**豁免**于 rate-limit 计数且有时在真实 REST 调用对同一用户已返回 `remaining: 0` 时仍报告剩余配额。

不一致时信任此顺序：

1. **PR / Checks panel 上的错误**（实时请求失败）
2. 真实的 CLI 检查（下面）
3. Settings budget 数字（有用，但仅探测）

也不要混淆 **GitHub API Budget** 与 Accounts 下的 **Claude / Codex / Grok usage**——那些是 AI provider limits（非 GitHub REST 配额）。

### Confirm a rate limit from a terminal

```bash
# Probe (does not consume quota; can look healthier than reality)
gh api rate_limit --jq '.resources | {core, graphql, search}'

# Real REST call — PR refresh, check runs, PR files, and comments depend on this
gh api user -i 2>&1 | head -40

# Real GraphQL call — PR details, PR lists, merges, and issue close/reopen depend on this
gh api graphql -f query='{ viewer { login } }'
```

如果 `gh api user` 返回 **403** 带 `API rate limit exceeded` 和 `X-Ratelimit-Remaining: 0`，账户在 `X-Ratelimit-Reset`（Unix epoch seconds）之前被阻止 REST。如果 GraphQL 调用以 `API rate limit already exceeded` 失败，GraphQL bucket 是耗尽的那个。

### What usually burns the quota

- 同时打开的许多 Orca 窗口或 electron-dev builds（每个可能刷新 PRs / Tasks）
- 自动化 `gh` 的代理（assign PRs/issues、poll checks、bulk GraphQL）
- 大量 Tasks / 多 repo fan-out 同时刷新 PR panels
- 使用同一 GitHub 用户 token 的其他应用

### What to do

1. **Wait** 等待错误中或 `X-Ratelimit-Reset` 中显示的小时重置。
2. **Reduce concurrent GitHub clients** — 退出多余的 Orca 实例并暂停批量 `gh` automations。
3. 被限制时避免猛击 PR panel 上的刷新；Orca 已经在退避。
4. 脚本中优先批量 GraphQL；不要在个人账户上一个一个 REST 循环大集合。
5. 重置后如果 PR refresh 仍失败，重新检查 auth（下节）。

## Authentication problems

Orca 继承 `gh` 在该主机上使用的任何内容。

### Check status

```bash
gh auth status -h github.com
gh api user --jq '{login, id}'
```

健康输出：已登录、token 有效、`gh api user` 返回你的 login。

### Common footguns

**`GITHUB_TOKEN` / `GH_TOKEN` in your shell profile**<br />
如果这些被导出（例如 `~/.bash_profile` 或 `~/.zshrc` 中的 `export GITHUB_TOKEN=$(gh auth token)`），`gh` 优先使用它们而非 keyring。过期或错误的 env token 产生混乱的 auth 或 rate-limit 行为。取消设置并重新登录：

```bash
unset GITHUB_TOKEN GH_TOKEN
gh auth logout -h github.com
gh auth login -h github.com
```

**Expired or revoked token**<br />
`gh auth status` 可能显示 token 无效。运行 `gh auth login`（或 `gh auth refresh`）并重启 Orca 使其获取新凭据。

**Org SAML SSO**<br />
私有组织 repos 可能需要 token 的 SSO 授权。从 GitHub token settings 打开组织的 SSO authorize link，然后重试。

**Remote / SSH worktrees**<br />
GitHub auth 是**每主机**的。笔记本上登录不会在远程机器上登录 `gh`。SSH 到主机并在那里运行 `gh auth login`，或对该环境使用 Orca 的远程服务器 GitHub budget view。

## Permission and repository errors

| Symptom                                        | Meaning                                                     |
| ---------------------------------------------- | ----------------------------------------------------------- |
| HTTP 403 without "rate limit"                  | Token lacks scope or you're not allowed to see the resource |
| HTTP 404 / "could not resolve to a Repository" | Repo missing, renamed, or invisible to this token           |
| "resource not accessible by integration"       | App/token type can't perform that action                    |

Fixes：

- 确认 PR/repo 在与 `gh api user` 相同的用户登录时能在浏览器中打开
- Re-auth with classic scopes that include `repo`（和 `read:org` / `project` 如果使用那些功能）
- GitHub Enterprise 确保 `gh` 认证到该 hostname（`gh auth login --hostname …`）

## Network and GitHub outages

关于 timeouts、"could not resolve host" 或 "GitHub is unreachable" 的消息是连接性问题：

- Check [GitHub Status](https://www.githubstatus.com/)
- 无 VPN / 企业代理尝试
- 远程主机上确认到 `api.github.com` 的出站 HTTPS 工作

## GitHub CLI missing

如果 Orca 报告 GitHub CLI 不可用：

1. Install [`gh`](https://cli.github.com/)
2. 在常规终端中确认 `which gh` 工作
3. 完全退出并重新打开 Orca（使 PATH 匹配）
4. Windows 上为 Orca 启动的相同环境安装（WSL vs native）

## How Orca behaves when GitHub fails

- **Rate limit / outage**：PR 和 Checks panels 优先使用**最后已知状态**加短横幅（而非清空 UI）。
- **Hard auth / permission failures**：你得到清晰的空间或横幅文案告诉你修复登录或访问。
- **Circuit breaker**：主 rate-limit 403 后，Orca 短暂拒绝该 bucket（`core`、`search` 或 `graphql`）的新 `gh` spawns（使应用保持响应且不挖更深的坑）。

## Check GitHub API Budget in Orca

打开 **[Settings → Git](/docs/settings/reference)** 找到 **GitHub API Budget**：

- **REST / Search / GraphQL** 来自 GitHub 探测的剩余计数
- 等待限制过后刷新
- 远程 Orca 服务器上，使用远程高级 budget view 查看**服务器拥有**的 `gh` 身份（本地 Settings 仅显示桌面客户端）

## Still stuck?

1. 在 Orca 使用的同一机器/用户上用 `gh pr view` 或 `gh api user` 在终端中复现一次。
2. 从 Orca 复制分类的错误文本和遮后的 `gh auth status` 输出，并收集 [Orca's logs](/docs/troubleshooting/faq#logs)。
3. 提交 issue 附带这些并说明终端 `gh` 是否以相同方式失败。

- [GitHub Issues](https://github.com/stablyai/orca/issues)
- [Discord](https://discord.gg/fzjDKHxv8Q)

## Related

- [Hosted reviews, issues & Actions](/docs/review/github) — 依赖 GitHub 的 PR 和 Checks 功能
- [Settings reference](/docs/settings/reference) — Integrations 和 Git panes
- [Usage & rate-limit tracking](/docs/agents/usage-tracking) — AI provider limits（Claude/Codex），非 GitHub API
- [Troubleshooting & FAQ](/docs/troubleshooting/faq) — 一般 Orca 问题