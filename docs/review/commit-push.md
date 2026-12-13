# 从 Orca 提交与推送

Source: https://orca.dev/docs/review/commit-push

你可以在不离开 Orca 的情况下提交、推送和打开审查。Commit 面板位于 diff 查看器旁边，为常见场景设计——审查、stage、commit、push、继续。

## Commit

1. 从 Source Control 面板 stage 更改的文件。
2. 在底部面板中写 commit 消息，或在想让 Orca 从 staged 更改起草时使用 **Generate with AI**。
3. 焦点在 Source Control 且主操作是 Commit 时按 **Commit**（macOS 上 `Cmd-Enter`，Windows / Linux 上 `Ctrl-Enter`）。

仓库的 pre-commit 钩子照常运行。如果钩子失败，Orca 内联显示输出。

Commit 失败时，从失败详情使用 **Fix with AI** 在活跃 worktree 中启动默认代理，带上钩子输出、尝试的 commit 消息和 staged 文件列表。代理仅获得修复 prompt——不要求它绕过钩子、commit、push 或打开审查。

## Push

**Push** 将 worktree 的分支推送到 `origin`，首次设置 upstream。如果分支落后，Orca 不会静默 force-push。

当你重写了历史（rebase、amend、squash）且远端只有本地 commit 的较旧副本时，Source Control 面板将 **Force push with lease** 作为显式的单独操作显示——永远不作为普通 Push 的回退。标签显示被替换的 commit 数量和 upstream 分支名，让你确切知道即将更改什么。Force push 使用 `--force-with-lease`，所以过期的远端本地视图会中止推送而非覆盖他人的 commit。

## 打开托管审查

分支推送后，使用 Source Control 面板的托管审查操作创建 pull request 或 merge request。提交前确认 base 分支、标题、描述和 draft 状态。Bitbucket Cloud 可以从同一组合器创建 pull requests；它没有 draft PRs，所以 Draft 隐藏。对于 GitHub，当选定的 base 已有打开的 PR 时你可以 **Stack this PR above #N**——参见 [Stacked pull requests](/docs/review/github#stacked-pull-requests)。

在已推送的分支上，**Create PR** 运行配置的生成交代代理起草标题和描述后再提交，而非发送占位符标题和空 body。你做的 Draft 选择即使在代理返回不同的 draft 状态时也保留。

如果 Orca 需要在 Create PR 流程中运行后续 commit 且该 commit 失败——钩子拒绝它，或工作树有不可提交的状态——对话框显示带有钩子输出和下一步按钮的详细失败摘要，而非把你丢回面板而没有上下文。从摘要使用 **Fix with AI** 将失败交给代理，或自己解决并重跑。

在创建审查对话框中使用 **Generate pull request details with AI**，当想让 Orca 从分支 diff 和 commits 起草标题、描述和 draft 状态时。生成的文案瞄准简短的 ELI5 问题/解决方案部分和链接 issue 指导（附加 GitHub issue 时 `Fixes` 与 `Refs`）。Orca 保留你选定的 base 分支，拒绝空描述，显示清晰的错误以便重试而非发送空 body。创建审查前审查各字段。当 OMP 是选定的操作代理时，Source Control AI 可以通过 OMP 运行这些生成操作。

## 按仓库的 AI 操作 recipes

**Generate with AI**、**Generate pull request details with AI**、**Fix with AI** 和 **Resolve with AI** 都是 Source Control AI 操作——每个都由一个**操作 recipe** 支持，选择 Orca 在触发操作时运行的代理、CLI 参数和 prompt 模板。在 [Settings → Git & Source Control](/docs/settings/reference) → **Action recipes** 下编辑它们，作为全局默认值或限定到当前仓库。对于 commit 消息、pull request 详情、分支名和聊天名，在操作卡片中选择代理、**Model** 和 **Effort** 并保存更改。Commit 消息模型是其他文本操作的默认值，除非它们指定自己的。已有的 Arguments 继续工作；当选择器替换已识别的模型或 effort 标志时，Orca 在保存时移除该标志。

模板可以包含变量如 `{basePrompt}`、`{branch}`、`{stagedFiles}`、`{stagedPatch}` 和 **`{linkedIssue}`**（用于 commit 消息）；PR 详情还支持 `{baseBranch}`、`{currentTitle}`、`{currentBody}`、`{commitSummary}`、`{changedFiles}` 和 `{patch}`。

`{linkedIssue}` 展开为工作区链接的 **GitHub issue 编号**，没有链接时为空（包括纯 Linear/GitLab 工作区）。优先使用指导性措辞——裸 `Fixes #{linkedIssue}` 在未链接时变成 `Fixes #`。

当仓库有自己的操作 recipe 时，保存全局默认的更改不会触及它——设置面板显示 **Repository overrides** 注释，列出哪些仓库有分歧以及它们覆盖什么（代理、CLI 参数或命令模板），带有跳转到该仓库设置的 **Review** 链接以便更新或移除覆盖。

## Amend

Amend 是显式的——**Commit → Amend**。Orca 不会 amend 已推送的 commit 除非你确认。

## Source control 面板

侧边栏 **Source Control** 面板在不离开当前视图的情况下暴露相同的操作：stage 和 discard 文件、写 commit 消息，以及将 **Commit**、**Push**、**Pull** 或 **Sync** 作为一键操作运行。路径即使包含非 ASCII 字符也渲染为 UTF-8。**Stage all** stage 每个更改，即使已更改文件列表有上限，因为主机解析完整的路径集。

顶部的分支上下文行显示当前分支（或 detached HEAD）堆叠在对比 base 上方（`branch → base`），旁边是 **Create PR** 或已有的 PR 链接，使 Create PR 和远程操作永远不会隐藏你在哪个分支上。当分支有可用的 merge base 时，紧凑的 chip 显示对比该分叉点的总增删行数（一个范围 diff，不是 staged/unstaged 区域的总和）。悬停 chip 查看主机发布拆分时的 **Code breakdown**：**Source**、**Tests** 和 **Generated**（仅非零时显示 Generated）——仅路径启发式，非内容分析。长分支名截断以免覆盖 chip。

**Committed** 显示自与选定 base 的共同祖先以来的更改。仅在 base 分支上做的更改被排除。如果 untracked 文件与从该祖先删除或重命名的文件重叠，行总计 chip 清除之前显示的数字直到精确总计再次可用。Stage 该文件恢复精确总计。

点击 Source Control 中的分支名就地切换或创建分支。文件夹工作区也有 Source Control，每个附加的仓库有一个卡片。

从已更改文件标题或其 **More** 菜单打开 **Graph** 浏览本地和远程分支、标签、commits 和已更改文件。从 commit 你可以 checkout、cherry-pick 或 revert 它。

使用已更改文件标题按钮在 **View as tree** 和 **View as list** 之间切换。右键点击已更改文件获取 **Copy Path** / **Copy Relative Path**（相对于 worktree 根目录）。

面板底部的主按钮随状态变化，使下一个有用的操作始终一键可达：有 unstaged 更改时为 **Stage Files**，然后 **Commit**，然后 **Push** / **Pull** / **Sync**，取决于分支与其 upstream 的关系。

当 merge、rebase、cherry-pick 或 revert 因冲突暂停时，分支行显示操作及其下一个可用操作。AI 操作启用时使用 **Resolve with AI**（**Resolve**）将冲突交给代理，或选择 **Review conflicts** 自己检查。准备好后使用 **Continue**；如果某步失败，行可能提供 **Retry**。要停止不再需要的进行中操作，打开其 **⋯** 菜单并选择 **Abort**（**Abort merge** / **Abort rebase**）两次确认。

## 下一步

- [Hosted reviews, issues & Actions](/docs/review/github) — 连接拥有审查的提供商。
- [Annotate AI Diff](/docs/review/annotate-ai-diff) — 提交前留下行注释。