# 什么是 Orca？

Source: https://orca.dev/docs

Orca 是一个桌面 IDE，用于并行运行多个 AI 编程代理。每个任务都有自己的 git worktree、自己的代理终端和自己的浏览器标签页——让你可以在 Claude Code、Codex、Cursor CLI 等工具之间分配工作，无需 stash、切换分支或打断心流。


![Orca 主界面：worktree 侧边栏、代理终端分屏面板与 diff 视图](/assets/posters/orca-split-screen.jpg)

*Orca 主界面：worktree 侧边栏、代理终端分屏面板与 diff 视图*

## 何时使用 Orca

- 你想让三个代理并行尝试同一个 bug，然后选出最佳方案。
- 你想在发布之前认真审查 AI 生成的 diff。
- 你已经在使用 Claude Code、Codex 或 Cursor CLI，想要一个统一的地方来编排它们。
- 你希望代理远程运行——通过 SSH、自托管的 Orca 服务器或按需 VM——同时不放弃你的 IDE。
- 你想要一个拥有自己名字、记忆和自动化流程的 AI 队友，团队成员可以从 Slack、GitHub 或 Linear 找到它。参见 [Bots](/docs/bots)。

## 适用人群

Orca 专为那些已经以写代码为职业、想把 AI 当作杠杆（而非替代品）的人设计。它假设你会阅读 diff、关注 commit、保持 worktree 整洁。如果你要找的是一个无代码工具，那 Orca 不是。

## Orca 不是什么

- **不是一个模型。** Orca 运行你已经在使用的代理——带上你自己的 Claude、Codex 或 OpenCode 订阅即可。
- **不是 git 的替代品。** 每个 worktree 都是真正的 git worktree。你可以随时 `cd` 进去使用原生 git。
- **不是托管 VPS 产品。** Orca 默认在你的桌面上运行。远程计算使用你自己控制的机器和云账户——[SSH 目标](/docs/remote/ssh)、[自托管 Orca 服务器](/docs/remote/servers) 或 [Cloud VM / 按工作区环境](/docs/remote/ways-to-run#4-cloud-vms-per-workspace-environments)。

> **下一步：** 前往 [安装](/docs/start/install)，然后完成 [你的第一个 3 代理会话](/docs/start/first-session)——这是整个文档中最重要的页面。当你准备好将代理移到笔记本之外时，从 [运行 Orca 的方式](/docs/remote/ways-to-run) 开始。