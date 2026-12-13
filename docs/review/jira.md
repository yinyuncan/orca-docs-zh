# Jira 事项抽屉

Source: https://orca.dev/docs/review/jira

Jira 在任务抽屉中与 GitHub 和 Linear 并列。浏览 Jira issues、更新它们，并从任何 issue 创建 worktree，无需离开 Orca。

## 连接 Jira 站点

1. 打开 **Tasks** 侧边栏条目并从源选择器中选择 **Jira**——Jira 默认与 GitHub 和 Linear 并列，即使在保存任何凭据之前。
2. 点击 **Connect Jira**。**Connect Jira site** 对话框出现。
3. 选择 **Cloud** 或 **Self-hosted (Server / Data Center)**。

**Cloud**

- **Jira Cloud site URL** — 例如 `https://example.atlassian.net`。
- **Atlassian email** — 你 Atlassian 账户上的地址。Scoped tokens 可选：留空使用 Bearer 认证。
- **Atlassian API token** — 在 [id.atlassian.com → Security → API tokens](https://id.atlassian.com/manage-profile/security/api-tokens) 创建，带或不带 scopes。

Scoped tokens 需要 `read:jira-work` 浏览 issues、`write:jira-work` 创建或编辑 issues 和评论、`read:jira-user` 验证账户和选择 assignees。Board 列排序额外需要 `read:board-scope:jira-software`、`read:board-scope.admin:jira-software` 和 `read:project:jira`；没有这些，状态按字母排序。

Orca 在不发送 token 的情况下查找站点的 cloud ID，然后通过 `https://api.atlassian.com/ex/jira/<cloudId>` 路由 scoped-token API 请求。有 email 时先尝试站点，仅在 401 后重试 gateway。浏览链接继续使用 site URL。缺失的 scope 报告端点和所需访问权限而不移除保存的凭据。

对于 SSH 连接，远程运行时拥有 token 和 API 请求。较旧的远程运行时仍需要 email 和 unscoped token；更新远程运行时以启用 scoped tokens。

**Self-hosted**

- **Jira base URL** — 你的 Server/DC base（如果 Jira 不在 `/` 则包含路径）。
- 认证方式：
  - **Personal access token** — Bearer PAT（现代 Server/DC 首选）。
  - **Username and password** — 没有 PAT 的旧实例的 Basic auth。

> **使用 HTTPS：** 尽可能为 Cloud 和 self-hosted Jira 使用 `https://` URL。Orca 在 `Authorization` header 中发送凭据；纯 HTTP 可能在网络上暴露它们。如果服务器仅提供 HTTP，在连接前将其放在可信的 HTTPS tunnel 或 VPN 后面。

4. 点击 **Connect**。Orca 验证凭据并加载你的站点。

你可以连接多个 Atlassian 站点。站点连接后 Tasks 标题有站点选择器；选择 **All sites** 跨站点合并 issues。

如果你完全不用 Jira，通过 [Settings → Tasks](/docs/settings/reference) 从源选择器隐藏它。

## 使用 Jira

- 每个源启用后，任务抽屉在统一列表中显示 GitHub、Linear 和 Jira issues。
- 搜索框接受普通词语，不仅是 JQL。没有 JQL 操作符的输入搜索 issue 文本（部分词匹配），`ABC-1` 等键形输入先查找该确切 issue，然后回退到文本。如果 Jira 以 400 拒绝 JQL 样式的查询，Orca 显示文本匹配并将 Jira 的原因保留在 **Details** 后面。
- 打开 issue 在侧抽屉中查看完整描述、评论和元数据。内联编辑状态（通过可用的 transitions）、priority、assignee 和自定义字段。
- 从抽屉的评论组合器添加评论。
- **New Jira issue** 在你意外关闭对话框时（Escape、Cancel、外部点击或 close）保留标题和描述。文本在同一应用会话中重新打开对话框时恢复；草稿在成功创建后清除，不跨应用重启存活。Issue type 和其他选择器仍使用其通常的打开时默认值。
- 同一对话框让你预先设置 assignee——**Automatic**（项目默认）、**me** 或搜索任何可分配的 user。选择器仅在 Jira 的 create screen 接受 assignee 时出现，且限定到选定的项目和站点。
- 从 Jira issue 创建 worktree 预填任务名并将 worktree 链接到 issue，使审查和 issue 保持绑定。
- 从 **Create workspace** 对话框你还可以将 Jira issue URL（`https://…/browse/ABC-123`）粘贴到名称字段，或将字段切换到 **Jira** 搜索并按文本选择 issue。Orca 填充工作区名、链接 issue，并在 worktree 卡片上显示 key + summary 带 **View on Jira**。粘贴是多站点感知的：多个连接站点匹配 URL origin 时，Orca 询问使用哪个站点；没有匹配时，说明站点未连接。
- Orca 按仓库记住你最后使用的任务源，所以 Jira 驱动的仓库在下次打开时默认为 Jira。

> **凭据存储位置：** 你的 Atlassian API token 或 self-hosted 凭据通过 OS keychain 加密并本地存储——仅用于调用你配置的 Jira 站点。停止使用 Orca 时从 Atlassian 账户设置撤销 tokens。

## 响应语言

Jira 可以使用请求语言返回名称和消息，例如当账户没有保存的语言时。当 Orca 自己的 Node 服务器（orcad）发送 Jira 请求时，Orca 请求英文。要请求不同语言，在发送 Jira 请求的进程环境中设置 `ORCA_JIRA_ACCEPT_LANGUAGE`，例如 `ORCA_JIRA_ACCEPT_LANGUAGE=de`。对于远程主机，在该主机上服务器进程的环境中设置变量，例如 orcad。桌面环境中的变量不会到达远程主机。该变量也适用于桌面应用。没有它时，桌面应用发送 Chromium locale（来自操作系统）。你在 Orca 设置中选择的语言不更改此 header。

## 下一步

- [Linear items drawer](/docs/review/linear) — 针对 Linear 的相同流程。
- [Hosted reviews, issues & Actions](/docs/review/github) — Jira issue 进行中后将 worktree 交给托管审查。
- [Commit & push from Orca](/docs/review/commit-push) — 不离开 Orca 发布分支。