# Claude Code in Orca

Source: https://orca.dev/docs/agents/claude-code

Claude Code 是 Anthropic 的代理 CLI。Orca 将其作为一等终端代理运行，支持账户感知的会话启动、用量跟踪和账户热切换。

## 设置

1. 安装 Claude Code（`npm i -g @anthropic-ai/claude-code` 或按照 Anthropic 的文档）。
2. 从任何终端登录一次。
3. Orca 自动拾取 `~/.claude`——无需额外配置。

## 启动

在任何 worktree 中，打开终端并从代理组合框中选择 **Claude Code**。Orca 以 worktree 作为工作目录启动它，并附带一个状态行钩子，发出 OSC title 事件供 Orca 用于状态圆点。

## 用量与速率限制

Orca 使用你现有的 Claude Code 登录从 Anthropic 获取你的 Claude 用量，在状态栏中显示当前用量和速率限制接近度。参见 [Usage & rate-limit tracking](/docs/agents/usage-tracking)。

## 账户热切换

Orca 支持多个 Claude 账户并可以一键切换，与 Codex 流程匹配。即使有活跃的 Claude 会话运行中也能切换账户——Orca 将进行中的切换放在守卫后面，防止触发重叠的认证刷新。切换保留你的共享 MCP 服务器登录，所以切换后无需重新认证 MCP 服务器。参见 [Hot-swap Codex accounts](/docs/agents/codex-hot-swap)——Claude 的流程在形式上完全相同。

## 子代理和团队

后台子代理和 Agent Teams 队友可以作为可展开的子行显示在 worktree 代理列表和 [Agent Dashboard](/docs/model/agents-sessions#agent-dashboard) 中主代理下方。选择子级在主导终端中查看其转录，然后选择父级返回；眼睛标记当前显示的转录。当 Claude 状态钩子可用时，此导航默认开启。如果你更喜欢主导终端保持可见，在 **Settings → Agents → Claude subagent navigation** 下关闭。更改此设置后启动新的 Claude 会话。

## 钩子与记忆

Claude Code 支持按仓库的钩子和记忆文件。Orca 在 [Agent hooks & memory](/docs/agents/hooks-memory) 下展示这些内容。