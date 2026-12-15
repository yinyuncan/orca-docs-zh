# Annotate AI Diff

Source: https://orca.dev/docs/review/annotate-ai-diff

Annotate AI Diff 是 Orca 用于代理生成代码的内联审查循环。你在任何 AI 生成的 hunk 的任何行上留下评论，然后作为单个批次发送回代理进行修订——无需复制行号，无需切换上下文。


![标注生成的 diff，并将一批行级注释一次性发回代理](/assets/posters/annotate-ai-diff.jpg)

*标注生成的 diff，并将一批行级注释一次性发回代理*

## 留下评论

1. 悬停 diff 中的任何行。Gutter 中出现 **+**。拖过相邻行，或在扩展选择时按住 `Shift`，对多行范围进行评论。Orca 将范围保持在 hunk 内并用选定的行跨度标记它。
2. 点击它（或在光标在行上时按 `c`）。
3. 输入你的反馈——支持 markdown。
4. 按 `Enter` 或 `Cmd/Ctrl-Enter` 保存，`Shift-Enter` 换行，或 `Esc` 取消。

评论固定到确切的行；Orca 跨编辑跟踪它们，使它们在 diff 偏移时跟随该行。

## 发送批次

审查完成后，点击 diff 顶部的 **Send to agent**。Orca 用你所有的评论组成单个 prompt，按行锚定，然后打开 **Send notes to** 菜单列出 worktree 的可用代理。选择应该修订更改的代理，或从同一菜单启动新代理。

**Send Review Notes to Agent** 默认未绑定，所以不会与其他快捷键冲突。在 [Settings → Shortcuts](/docs/settings/reference) 下分配它，从键盘打开该发送菜单（即使在编辑器聚焦时也有效）。

## 为什么用批次？

逐个发送评论导致代理来回摆动。批次化保持反馈连贯：一轮思考、一次修订传递，命中率更高。

## 回复、解决、重新审查

- 评论在代理修订后保持固定——用它们验证修复。
- 点击 **Resolve** 折叠线程。
- 未解决的评论在你再次点击 **Send** 时成为下一批的一部分。