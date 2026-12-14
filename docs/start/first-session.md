# 你的第一个 3 代理会话

Source: https://orca.dev/docs/first-session

这是整个文档中最重要的页面。完成后你将拥有三个代理并行运行，各自用不同的方法处理同一个任务，最终发布一个 PR。


![完整走一遍：三个代理分别在自己的 worktree 中并行推进同一任务，最终交付一个 PR](/assets/posters/orca-split-screen.jpg)

*完整走一遍：三个代理分别在自己的 worktree 中并行推进同一任务，最终交付一个 PR*

## 1. 添加仓库

点击侧边栏的 **Add Repo**，将 Orca 指向一个本地 checkout。Orca 读取仓库的 git 状态，将你的默认分支作为 **base ref**——每个新 worktree 都从它分支出来。

之后可以在仓库设置中更改 base ref。

## 2. 创建 worktree

点击仓库名称旁边的 **+**。输入任务名称（"fix-login-race" 就行——如果留空，Orca 会用一种海洋生物命名）。


启动器打开时预选了你的**默认代理**（可在 [Settings → Agents](/docs/settings/reference) 中配置），或者如果你更喜欢从零开始则为空终端。固定的 worktree 在侧边栏中突出显示，让你实际使用的 worktree 保持可见。

选择一个 **start-from** ref。大多数情况下这是你的 base ref（`origin/main`），但你可以从任何分支或 commit 开始。

Orca 在其管理目录下创建一个真正的 git worktree，checkout 分支并打开它。

![一键工作区启动器——选择一个代理或打开空终端，默认行为可在设置中自定义](/assets/posters/default-agent-opening.jpg)

*一键工作区启动器——选择一个代理或打开空终端，默认行为可在设置中自定义*

## 3. 选择代理

在工作区启动器中选择一个代理，或打开终端使用其**代理组合框**。选择 Claude Code、Codex、Cursor CLI 或任何[支持的代理](/docs/agents/supported)。Orca 在 worktree 中以正确的工作目录启动代理，并转发你的订阅凭据；支持的代理还可以在设置期间或 Settings 中选择 Chat 时使用 [Chat UI](/docs/agents/native-chat)。

## 4. 让三个代理竞赛同一任务

现在再重复步骤 2–3 两次。你现在有三个 worktree：

- `fix-login-race` → Claude Code
- `fix-login-race-2` → Codex
- `fix-login-race-3` → Cursor CLI

将相同的 prompt 粘贴到每一个中。三个分支，三个 diff，同一个 prompt。让它们工作。

## 5. 观察所有三个代理

每个 worktree 保留自己的面板布局，所以切换 worktree 会交换整个视图。观察侧边栏的[状态指示器](/docs/model/agents-sessions#state-indicators)查看哪个代理在工作、已完成或在等你，然后从侧边栏跳转或用 `Cmd-J`（macOS）/ `Ctrl-Shift-J`（Windows / Linux）切换。在 worktree 内部，将标签页拖到面板边缘即可分屏——参见 [Tabs, panes & split layouts](/docs/model/tabs-panes-splits)。

## 6. 选出赢家，审查 diff，发布

代理完成后，打开每个 worktree 的 diff 视图。使用 [Annotate AI Diff](/docs/review/annotate-ai-diff) 留下行内评论并发送回最接近的那个代理。

直接从 Orca 提交和推送——参见 [Commit & push from Orca](/docs/review/commit-push)。另外两个 worktree 可以一键删除；它们的分支也随之删除。

> **就是这样：** 这个流程——添加 → worktree → 代理 → 观察 → diff → 发布——就是 Orca 的全部。文档中的其他每一页都是对这些步骤中某一步的深入探讨。