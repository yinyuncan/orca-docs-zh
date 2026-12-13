# 代理休眠

Source: https://orca.dev/docs/agents/hibernation

当你保持数十个 worktrees 打开时，空闲代理会累积——每个都是一个持有内存中模型会话的活跃 PTY。代理休眠让 Orca 在它们完成且足够久未被触碰后安静地停止这些终端，然后在你返回该代理的标签页时恢复同一会话。

> **实验性：** 代理休眠默认关闭。在我们持续调整安全模型期间，在 **Settings → Experimental → Agent hibernation** 下开启。

## 什么会被休眠

Orca 仅在以下**所有**条件都为真时休眠代理终端：

- 代理处于 **done** 状态——它已完成最后一轮且不在等待输入。
- 其终端标签页在屏幕上不可见（活跃标签页、在另一个分屏组中显示的标签页，或在 Activity 页面上显示的终端）。活跃 worktree 中的其他标签页仍可休眠。
- 自代理完成后没有收到按键。
- 代理是具有[可恢复会话](/docs/agents/session-history)的代理之一：Claude、Codex、Gemini、Antigravity、OpenCode、Pi、MiMo Code、Droid、Grok、Devin 或 OMP。
- 已空闲至少配置的idle窗口（默认 30 分钟）。
- 没有移动会话当前正在驱动终端。
- 没有[编排](/docs/cli/orchestration) Dispatch 仍未 settling（`pending`、`dispatched` 或未知）。在运行时确认的 `completed`、`failed` 或 `circuit_broken` 后恢复允许 sleep。
- 面板上没有活跃的 subagent / teammate 名册保留（子级仍附加时仅提供商 "done" 不够）。

未通过任何检查的终端保持运行。每个代理面板独立检查和休眠，所以完成的面板可以 sleep 而同一 worktree 中的兄弟面板或标签页继续运行。

手动 sleep 不同：它一次停止整个 worktree。从侧边栏 sleep worktree（存在嵌套子级时使用 **Sleep → With Descendants**）。参见 [Worktrees](/docs/model/worktrees)。手动 sleep 保留**已完成**和**已中断**的可恢复会话，使重新打开 worktree 仍可以用相同的恢复标志重新启动——它不会仅因为面板不再"活跃"就擦除那些会话记录。

## 调整 idle 窗口

在 **Agent hibernation** 切换下，**Hibernate after** 设置完成的后台代理在 Orca 暂停它之前必须等待的空闲分钟数。

- 默认：**30 分钟**。
- 范围：**1 分钟**到 **24 小时**。
- 时钟从代理的最后 `done` 更新开始；任何按键、新输出或返回代理的终端标签页重置它。

更长的窗口以较少的暂停换取内存节省；更短的窗口更积极地暂停但下次切换回来时花费一次恢复。

## 查找睡眠的 worktrees

侧边栏过滤菜单控制是否显示睡眠的 worktrees。如果你经常隐藏它们，在 [Settings → Shortcuts](/docs/settings/reference) 下分配 **Toggle Sleeping Workspaces** 以在不打开过滤菜单的情况下显示或隐藏它们。

## 恢复

当你切换回休眠代理的标签页时，Orca 用与 [Agent Session History](/docs/agents/session-history) 相同的恢复标志重新启动代理 CLI——`claude --resume <id>`、`codex resume <id>` 等——使对话、工作目录和提供商会话从离开的地方继续。无需点击；恢复作为将终端带回前台的一部分发生。

恢复还重用 Orca 首次打开代理时捕获的启动命令、参数和私有环境。

如果代理 CLI 因任何原因不能恢复会话（转录被删除、提供商轮换了会话 ID），终端打开到新提示符，先前的转录保留在代理的会话历史下。

## 限制

仅列出的可恢复代理休眠。Cursor CLI、Hermes、Copilot、Trae 和其他不可恢复的终端保持运行。

## 下一步

- [Agent session history](/docs/agents/session-history) — 手动恢复任何过去的会话，包括 Orca 没有休眠的。
- [Hot-swap Codex accounts](/docs/agents/codex-hot-swap) — 在不重启会话的情况下切换活跃的 Codex 登录，与休眠并行工作。