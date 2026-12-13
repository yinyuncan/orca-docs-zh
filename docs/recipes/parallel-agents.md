# 让三个代理竞速同一任务

Source: https://orca.dev/docs/recipes/parallel-agents

在多个代理上并行运行同一任务是 Orca 的杀手锏。相同提示、三个分支，选赢家。

## Steps

1. 从相同的 start-from ref 创建三个 worktrees。命名为 `fix-bug`、`fix-bug-2`、`fix-bug-3`。
1. 在每个中启动不同的代理——Claude Code、Codex、Cursor CLI。
1. 将相同提示粘贴到全部三个中。
1. 观察侧边栏的[状态指示器](/docs/model/agents-sessions#state-indicators)并用 `Cmd-J`（macOS）/ `Ctrl-Shift-J`（Windows / Linux）在 worktrees 之间跳转——每个 worktree 保持其自身的面板布局。
1. 完成后审查每个 diff。对赢家使用 [Annotate AI Diff](/docs/review/annotate-ai-diff)。
1. Commit、push、从赢家的 worktree 打开 PR。
1. 删除两个输家——一键移除 worktree 和分支。

## Why it works

不同代理犯不同的错误。并行运行同一任务比顺序重试更便宜并将分歧作为信号浮现。三个代理一致时答案可能正确。它们分裂时你找到了难点。