# 代理与会话

Source: https://orca.dev/docs/model/agents-sessions

一个**代理会话**是一个 CLI 代理在一个 worktree 的一个终端中运行。Orca 跟踪其生命周期，让你始终知道哪些会话在工作、哪些空闲——无需点击每个标签页去检查。


![每个 worktree 卡片上的内联代理状态——工作时显示黄色，完成后显示绿色](/assets/posters/agent-statuses.jpg)

*每个 worktree 卡片上的内联代理状态——工作时显示黄色，完成后显示绿色*

## 状态指示器

代理标签页和 worktree 行使用共享的状态图标：

- **Spinner** — 工作中
- **琥珀色问号** — 在等你（权限 / 需要输入）；侧边栏 "Needs You" 计数使用相同图标
- **翠绿色勾号**（仪表盘）或**翠绿色圆点**（侧边栏）— 完成 / 安静活跃
- **红色圆点** — 阻塞、中断或失败
- **灰色圆点** — 空闲
- **无指示器** — 普通 shell，非识别的代理 CLI

状态从终端的 OSC title 序列和代理钩子检测，Claude Code、Codex 和其他几个代理会发出这些信号。

## Agent Dashboard

Agent Dashboard 是一个不再向新用户提供的实验性功能。如果你已经开启了它，Orca 在左侧边栏显示 **Agent Dashboard** 入口：跨 worktrees 的代理看板。其开关在开启期间保留在 **Settings → Experimental → Agent Dashboard** 下。关闭后，下次打开 Settings 时开关消失。

你可以在 [Settings → Shortcuts](/docs/settings/reference) 下为 **Toggle Agent Dashboard** 分配键盘快捷键。它没有默认绑定，在终端、编辑器或浏览器标签页获得焦点时都能工作。

### 列

- **Needs You** — 等待权限或问题
- **Working** — 积极运行中
- **Done** — 已完成的会话，你可能仍想审查
- **Idle** — 约 30 分钟未报告完成的安静代理。看板上**默认隐藏**；从看板 **board settings** 控件（齿轮）在窗口内或弹出表面上启用 **Show idle agents**——不是从全局 Experimental 设置。窗口内和弹出保持同步。

仪表盘卡片为 SSH 工作区和配对的 [Remote Orca Servers](/docs/remote/servers) 显示主机徽标。悬停或聚焦徽标查看保存的主机名，如 **SSH host · devbox** 或 **Remote Orca host · build-host**。本地工作区不显示主机徽标。

### Open as

侧边栏旁的 **In-window** 看板，或单独窗口中的 **Pop-out**。

### 搜索和过滤器

看板工具栏包括：

- **Search** — worktree、项目或代理名称（查询或过滤器活跃时显示结果计数）
- **Filter** — 多选 **Project**、**Workspace status** 和 **PR / MR status**（Open、Draft、Merged、Closed、No review）
- 可移除的过滤 chips 和 **Clear all filters**

### 卡片

- **Header** — 代理图标、会话**对话名称**（重命名、生成标题、AI Vault / 代理会话标题，或回退到 worktree 名称）、状态图标
- **Preview** — 最后一条用户/代理消息（可用时）；否则为任务摘要
- **Footer** — 项目图标、worktree 名称（当 header 已显示会话名称时）和时长；缓存的审查状态（存在时）。工作区状态仅保留在工具栏过滤器中——卡片不再显示每个 worktree 的状态圆点。
- **Needs You** 卡片染琥珀色（可显示待决问题摘要）；**Done** 卡片染绿色；其他状态保持中性，所以染色意味着"看这里"
- 点击卡片打开/聚焦该代理的活跃终端——包括配对 [Remote Orca Server](/docs/remote/servers) 上的代理，其预览来自运行它们的主机
- 嵌套的 Codex/Claude 子代理可以作为父行下的可展开子级出现

实验性看板关闭时，worktree 卡片仍内联代理行使用相同图标。如果看不到状态指示器，该会话中的代理 CLI 不是 Orca 识别的——通过代理组合框启动而非手动输入二进制文件。

## 启动默认值

Orca 用预应用的全自主权限标志启动每个支持的代理——Claude 用 `--dangerously-skip-permissions`，Codex 用 `--dangerously-bypass-approvals-and-sandbox`，Gemini 用 `--yolo`，选择器中每个其他代理有等效标志。意图是 worktree 本身就是沙箱：代理可以做它们的事，无需逐工具审批提示打断流程。

如果你想为某个代理设置不同的默认值，打开 **Settings → Agents**，展开该代理的行，编辑其**启动参数**——Orca 记住覆盖并在每次后续启动时应用。字段旁的 **Reset** 按钮在你想恢复时放回出厂标志。

## Restart chip

当代理退出（正常或崩溃）时，标签页显示 **Restart** chip。一键用相同的工作目录重新激活同一代理。Codex 的 restart chip 还保留当前账户（参见 [Hot-swap Codex accounts](/docs/agents/codex-hot-swap)）。

## 会话生命周期

1. **启动** — 从组合框选择代理；Orca 生成 CLI。
2. **工作** — OSC title 更新状态；终端输出滚动并支持搜索、复制和 Ghostty 主题。
3. **空闲** — Orca 检测 working→idle 转换并触发 [agent-finished 通知](/docs/notifications/inbox)。
4. **退出** — 进程结束；Restart chip 出现。

> 确切的检测规则参见 [Orca CLI](/docs/cli/overview) 中的 `terminal wait --for tui-idle` 命令。