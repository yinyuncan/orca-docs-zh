# 逐行审查 AI diff

Source: https://orca.dev/docs/recipes/review-ai-diff

审查好一个 AI diff 是快速发布和发布 bug 之间的区别。这是循环。

## Steps

1. 打开 worktree 的 diff 视图。
1. 审查每个更改的文件。对每个 hunk 问：这个更改必要吗？是最小的吗？与文件其余部分匹配吗？
1. 使用 **Annotate AI Diff** 在你想更改的任何内容上留注释——完整句子效果最好。
1. 走完整个 diff 后，点击 **Send to agent**。Orca 将所有注释批量为一个提示。
1. 观察代理修改。状态点变黄（等待更多输入）或绿（工作中）。
1. 空闲时重新打开 diff。你的注释被固定；解决已修复的并在其余上留后续。
1. 重复直到干净，然后 commit。