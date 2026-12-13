# 代理钩子与记忆

Source: https://orca.dev/docs/agents/hooks-memory

Orca 与 Claude Code 和 Codex 已使用的代理钩子和记忆约定良好协作——它读取它们、尊重它们，并为在 IDE 上下文中有意义的那些提供 UI。

## 按仓库的钩子

Orca 读取每个仓库的 `.claude/` 和 `.codex/` 配置。你已有的钩子在 Orca 于该仓库的 worktree 中启动代理时运行。

## Worktree setup 钩子

配置在 worktree 创建后自动运行的命令——例如 `pnpm install`、`direnv allow`，或恢复 `.env` 文件的脚本。在 [Settings → Repository → Hooks](/docs/settings/reference) 下设置它们。

## 记忆文件

Claude 的 `CLAUDE.md` 和 Codex 的 `AGENTS.md`（在仓库根目录或嵌套）保持不变——它们属于代理。Orca 在文件浏览器中像其他任何文件一样展示它们，使你可以内联编辑。

## 代理状态钩子

**Settings → Agents → Agent status hooks** 控制 Orca 管理的将 working / waiting / done 报告到 UI 的钩子。关闭该设置移除那些管理的钩子并停止重新安装；重新开启恢复它们**无需重启 Orca**（在 Windows 上，WSL 钩子中继跟随相同的实时门控）。CLI 等效命令：`orca agent hooks status|on|off --json`。Orca 仅在有变化时将 Codex 钩子写入 `~/.codex`，而非每次启动时，所以 Codex 停止重新提示批准它。

## 重启后存活

钩子端点写入磁盘（POSIX 上为 `{userData}/agent-hooks/endpoint.env`，Windows 上为 `endpoint.cmd`）并在每次钩子调用时重新 source，所以长生命周期的代理会话即使在应用重启后也继续到达活跃的 Orca 服务器——不再有来自比上一个会话活得更久的 PTY 的死端口 POST。

> Orca CLI 暴露一个带注释的 worktree 状态字段，代理可以自己更新。参见 [Worktree checkpoints](/docs/cli/worktree-checkpoints)。