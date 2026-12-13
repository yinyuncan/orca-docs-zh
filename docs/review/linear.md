# Linear 事项抽屉

Source: https://orca.dev/docs/review/linear

Linear 在任务抽屉中与托管审查提供商并列。浏览、创建、更新 Linear issues 并链接到 worktrees，方式与链接 GitHub issues 相同。

## 设置

1. 打开 [Settings → Integrations → Linear](/docs/settings/reference)。
2. 从 [Linear → Settings → API](https://linear.app/settings/api) 粘贴个人 API token。
3. 选择你想看到的团队。

## 使用 Linear

- 任务抽屉在一个合并视图中显示 GitHub 和 Linear issues。
- 在 Linear 任务视图中使用 **Has Workspace** 模式仅列出已链接到本地 worktree 或文件夹工作区的 issues。带有附加工作区的行打开该工作区；需要第二个 checkout 时仍可从同一 issue 启动新的。
- 从 Linear issue 创建 worktree 打开交互式工作区组合器（与 GitHub 项相同的路径），使 issue-command 自动化、SSH 和文件夹工作区适用。Orca 预填名称并附加 issue ID。当 Linear 暴露 issue 的分支名时，Orca 使用该名称作为 worktree 分支（与 Linear 建议的相同命名），而非仅对标题做 slug。Issue 详情菜单可以 **Copy suggested branch name**。
- 创建后，在工作区卡片上打开 **Edit Worktree Details** 并使用带 **Linear** chip 的 **Issue** 字段（或粘贴 Linear URL）链接或更改 issue 而无需重新创建 worktree。GitHub 和 Linear 共享该字段——保存新链接替换先前的提供商链接。
- 打开 issue 详情视图更新状态、assignee、priority、labels 和 estimate 等字段。Priority 用 Linear 自己的 priority 图标渲染，使抽屉与 Linear 中看到的匹配。
- 从 Linear issue 启动代理时，Orca 将 issue 的描述、评论和子 issues 中嵌入的内联图片和媒体包含在 prompt 上下文中，使代理能看到模型稿或 bug 复现而无需你手动粘贴截图。Issue 描述中的私有 Linear 图片也在抽屉中加载，而非显示损坏的图片。
- **New Linear issue** 和 **New Linear project** 在你意外关闭对话框时（Escape、Cancel、外部点击或 close）保留标题/描述（以及项目名称、摘要和简介）。文本在同一应用会话中重新打开对话框时恢复；草稿在成功创建后清除，不跨应用重启存活。Team/project 选择器仍使用其通常的打开时默认值。
- 长列表用 **Load more** 操作分页——当项目的 issues 多于初始抽屉能容纳的时候很有用。
- 布局选择跨重启保留：list vs board、group-by、order-by、可见列和属性过滤器。属性过滤器**按 Linear workspace** 存储，所以切换 workspace 不应用另一个 workspace 的 facets。
- Orca 按仓库记住你最后使用的任务源（GitHub、Linear 或 Jira）。

> Linear 状态同步（创建 worktree 时将 issue 移到 "In Progress"）是按团队 opt-in 的。

## Agents 和 CLI

代理可以通过 `orca linear`（和 `orca-linear` 技能）读写 Linear。该界面包括 MCP 兼容的 create/update 和 list 过滤器（`save-issue`、`list-issues`、relation add/remove）加上 issue 上下文标志如 `--activity` 和 `--full`。参见 [CLI reference → Linear](/docs/cli/reference#linear)。

## 下一步

- [Hosted reviews, issues & Actions](/docs/review/github) — 任务进行中后将代码审查状态连接到 worktree。
- [Commit & push from Orca](/docs/review/commit-push) — 不离开 Orca 发布分支。