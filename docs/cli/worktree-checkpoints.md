# Worktree checkpoints

Source: https://orca.dev/docs/cli/worktree-checkpoints

每个 Orca worktree 携带一个轻量级的自由文本 **comment** 字段（在 UI 中可见）——worktree 当前正在做什么的状态快照。代理可以从 CLI 更新它，这是我们推荐的模式：在不强制聊天的情况下让人类协作者保持在循环中。

## The pattern

```
orca worktree set --worktree active --comment "reproduced auth failure; testing credential-chain fix" --json
```

## Card status (optional)

在自由文本 comment 旁边，当阶段变化时设置工作区卡片状态：

```bash
orca worktree set --worktree active \
  --comment "fix implemented; running integration tests" \
  --workspace-status in-progress \
  --json
```

状态：`todo`、`in-progress`、`in-review`、`completed`（或你的工作区使用的自定义 id）。

## Good checkpoint moments

- 完成了有意义的实现切片。
- 确认或否定了假设。
- 完成了代码审查。
- 遇到阻塞项（等待外部输入、上游 bug、缺失访问权限）。
- 从调查过渡到修复，或从修复到验证。

## Format

第一行是动作：刚刚发生了什么、在哪里、状态或下一步。

```
orca worktree set --worktree active --comment "added debounce to SearchBar onChange (src/components/SearchBar.tsx); ready for review
goal: reduce redundant API calls per #298" --json
```

## Reading before writing

如果 comment 可能有用户编写的上下文，先读取它以免覆盖目标或约束：

```
orca worktree current --json
```

保留仍然有效的内容，丢弃过期的，编织入你的更新。