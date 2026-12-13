# 在 10 个 worktrees 之间跳转

Source: https://orca.dev/docs/recipes/jump-worktrees

十个 worktrees 是很大的调度量。Jump Palette + Restart chip + agent state dots 正是为这个规模构建的。

## Steps

1. `Cmd-J` 打开 jump palette。输入任务名的片段。Enter 跳转。列表较大时按 **Tab** 按主机或项目过滤。
1. 扫描侧边栏——有活跃代理的 worktrees 有绿点。先去需要输入的（黄色）。
1. 在每个 worktree 中，**Restart** chip 重新启动任何退出的代理。笔记本休眠后批量恢复时很有用。
1. 使用[持久铃铛](/docs/notifications/inbox)清空"agent finished"队列——点击通知，它跳转到 worktree。

## Hygiene

积极删除已合并的 worktrees。Orca 使这很廉价——一键，worktree 和分支都消失。留下数十个已合并的 worktrees 只会减慢 palette。