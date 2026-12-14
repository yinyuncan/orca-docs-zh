# 会话恢复

Source: https://orca.dev/docs/model/session-restore

当你关闭 Orca 时，下次启动会重新激活整个工作区：每个打开的 worktree、每个终端分屏、每个面板中的回滚缓冲区，以及你之前聚焦的标签页。你不应该需要记住哪些代理在哪些分支上运行——那是 Orca 的工作。


![重启 Orca 后，会话原样恢复——终端、分屏、回滚历史与焦点标签页](/assets/posters/session-that-survives-restart.jpg)

*重启 Orca 后，会话原样恢复——终端、分屏、回滚历史与焦点标签页*

## 恢复内容

- **打开的 worktrees** — 侧边栏中你打开的每个 worktree。
- **标签页和分屏** — 每个 worktree 的面板布局，包括嵌套分屏和哪个标签页获得焦点。
- **运行中的代理进程** — 你运行的代理在 Orca 退出后继续运行。后台守护进程拥有 PTYs，所以关闭应用窗口不会在任务中途杀死 Claude Code、Codex 或任何其他代理 CLI。下次启动时，Orca 热重新连接到同一进程。要改为结束它们，使用 **Quit Completely**（参见 [When restore runs](#when-restore-runs)）。
- **终端回滚** — 每个终端中的缓冲区，包括 Orca 关闭期间产生的输出。
- **聚焦的 worktree 和标签页** — Orca 打开到你关闭时的同一视图。

在 macOS 和 Linux 上，如果终端的 shell 已停止，Orca 可以用其保存的输出恢复并在下方显示新提示符。面板还跨重启记住你最后切换到的目录，包括在文件夹工作区中。

## 不恢复的内容

守护进程随主机一起消亡，所以任何让整台机器下线的操作——重启、OS 更新、kernel panic、硬关机——都会结束每个运行中的代理。下次启动时 worktrees、标签页、分屏和最后已知的回滚回来，但代理进程本身消失了。在任何标签页中重新运行代理即可继续。

Orca 关闭期间守护进程崩溃对其持有的任何会话有相同效果，但布局和回滚仍在下次启动时恢复。

## When restore runs

会话恢复在每次启动时运行。回来什么取决于 Orca 退出和关闭期间**守护进程**及其会话发生了什么：

**守护进程存活 → 代理继续运行：**

- **Cmd-Q** — 正常退出方式。代理在后台继续工作。
- **自动更新器重启** — Orca 重启以安装更新；代理不受影响。
- **应用崩溃** — 如果 Orca 本身崩溃，守护进程保持你的会话存活以便下次启动时热重新连接。

**守护进程消亡 → 代理消失，布局仍恢复：**

- **主机重启** — 笔记本重启、OS 更新、kernel panic、硬关机。Worktrees、标签页、分屏和最后持久化的回滚仍在下次启动时回来。

**退出前会话已停止 → 代理和终端标签页消失：**

- **Quit Completely** — 确认后，Orca 关闭每个终端标签页并停止其会话（与 **Settings → Terminal → Manage Sessions → Kill all sessions** 相同），然后退出。项目和 worktrees 留在侧边栏；关闭的终端标签页在下次启动时不回来。

该菜单项在 macOS 的 Orca 菜单中，在 Windows 和 Linux 的应用菜单（标题栏中的 **···** 按钮）下的 **File** 中。它也在 macOS 的菜单栏图标菜单和 Windows 的系统托盘图标菜单中。远程主机上的终端会话可能在那里继续运行，配对 Orca 服务器的标签页如果服务器从未收到关闭命令则可以回来。如果此计算机上的会话无法停止，Orca 显示错误并保持打开。

> **全新开始：** 如果你想要干净的开始，在退出前显式关闭 worktrees。没有"在新会话中打开"模式——Orca 始终恢复。已关闭的 worktrees 保持关闭。

## 下一步

- [Agents & sessions](/docs/model/agents-sessions) — 状态圆点和代理会话的生命周期。
- [Tabs, panes & split layouts](/docs/model/tabs-panes-splits) — 你要恢复的布局最初是如何构建的。