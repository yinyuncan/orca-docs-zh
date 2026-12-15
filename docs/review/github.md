# 托管审查、Issue 与 Actions

Source: https://orca.dev/docs/review/github

托管代码审查是 worktree 的一等组成部分。Orca 将 worktrees 链接到它们的 pull requests 或 merge requests，内联显示审查状态，让你在不离开应用的情况下分类 issues。


![GitHub 集成——打开 PR、关注检查运行、分诊 issue，全程无需离开 worktree](/assets/posters/orca-github.jpg)

*GitHub 集成——打开 PR、关注检查运行、分诊 issue，全程无需离开 worktree*

## 连接提供商

从 [Settings → Integrations](/docs/settings/reference) 连接你的仓库使用的提供商。GitHub 有最深的 Actions 和 issue 支持；GitLab merge requests 和 issues 使用相同的 worktree 审查流程。

Bitbucket Cloud 从同一面板在应用内连接——**Connect** 使用 **Email & API token** 或 **Access token**。Orca 在保存前验证凭据并可以从 Source Control 创建 pull requests。Bitbucket Cloud 没有 draft PRs，所以组合器隐藏 Draft 切换。`ORCA_BITBUCKET_*` 环境变量仍优先于保存的凭据。Azure DevOps 和 Gitea pull requests 与 GitHub、GitLab 和 Bitbucket 一起出现在 worktree 侧边栏和 Checks 面板中——worktree 创建流程在推送前检查它们的远程冲突。

## Reviews

- Worktree 推送后从 Source Control 面板打开托管审查——创建前确认 base 分支、标题、描述和 draft 状态。
- Source Control 在你创建或打开托管审查时在分支上下文行中保持当前分支可见，使 Create PR 操作永远不会替换分支标签。
- 链接的审查带状态出现在侧边栏中，让你判断分支是仍打开、已合并还是已关闭。
- 分支上下文行在 Orca 有链接 PR / MR 的 URL 时显示紧凑的 **Open review page in browser** 链接——一键跳转到 GitHub、GitLab、Bitbucket、Azure DevOps 或 Gitea 上的审查，无需打开内部 PR 视图。
- 从链接的审查或 issue 的溢出菜单中选择 **Open in Orca browser**，在当前 worktree 的浏览器标签页中打开其 URL，无需离开你的终端或任务视图。
- 对于 GitHub pull requests，使用侧边栏中的 PR 操作菜单复制审查链接、关闭审查或在确认状态更改后重新打开。
- 对于 draft GitHub pull requests 和 GitLab merge requests，使用侧边栏操作 **Mark ready for review** 或 **Close**。GitLab 的操作移除其 Draft/WIP 状态；merge 和 auto-merge 在审查仍为 draft 时不可用。
- 对于链接的 GitLab merge request，打开 Checks 侧边栏中的审查链接菜单以 **Unlink MR** 或 **Link another MR**。
- 在 SSH 工作区中，GitLab merge request 和 issue 操作通过工作区主机的 `GITLAB_HOST` 路由，使写入到达正确的服务器。
- GitHub checks、reviews 和评论在 PR 标签页中内联打开；GitLab merge requests 和 issues 在同一审查界面中打开。
- 在 GitHub PR 页面上，标签下的状态条显示审查的状态和可用的下一个操作。Files 工具栏控制文件树、统一或分屏布局、空白字符、行换行和折叠文件。标记文件为 **Viewed** 在 GitHub 确认后折叠它。**Review** 打开 GitHub 上 PR 的 Files 页以提交审查。
- 对于 GitLab pipelines，**Checks** 侧面板包括 bridge 和子 pipeline jobs（不仅是顶层 jobs）。展开 job 加载该 job 的 trace（日志）（可用时）——与 GitHub check 详情打开的位置相同——使失败的 jobs 不是"无内联详情"的死胡同存根。
- 在 Checks 面板中，你可以回复审查线程中的任何评论，不仅是根评论。
- GitHub PR 对话评论和内联审查线程评论有匹配 GitHub 八种 reactions 的 reaction 选择器（👍 👎 😄 😕 ❤️ 🎉 🚀 👀）。已有的 chips 是切换。GitLab 评论保持不变。
- 分组的 PR 评论部分按最新优先排序，使新回复将其线程冒泡到顶部。Timeline 标签保持最旧优先。
- 当 GitHub pull request 有失败的 checks 时，从 PR 视图使用 **Fix broken checks** 将失败的 check 名称和链接交给代理。

### Auto-merge

对于打开的 GitHub PRs，PR 视图的 merge 按钮提供 **Enable auto-merge**，使 GitHub 在其要求（checks、必需审查）通过后自动合并分支。Merge 方法遵循仓库默认值，为 **Squash and merge**、**Create merge commit** 或 **Rebase and merge** 之一——仓库不允许的方法不显示。使用同一控件的 **Disable auto-merge** 取消待处理的 auto-merge。当 base 分支使用 GitHub 的 merge queue 时，同一控件读取 **Merge when ready** 并将 PR 添加到队列。Auto-merge 控件对 GitHub 报告为 draft、closed、conflicting 或 unstable 的 PRs，以及不允许 auto-merge 的仓库隐藏——这些情况下你只看到手动 merge 操作。

### Stacked pull requests

当你创建的 GitHub pull request 的选定 base 已有打开的 PR 时，组合器提供 **Stack this PR above #N**。勾选它创建一个 GitHub Stack（或扩展父级的已有 stack）并将提交标签更改为 **Create PR in stack**（或 **Create draft PR in stack** / **Push & Create PR in stack**）。小预览显示父 PR 和新分支。该选项仅限 GitHub，仅在支持堆叠创建的执行主机上出现。GitLab merge requests 和 Bitbucket pull requests 保持单 PR 创建。

当 GitHub 将 pull request 注册为 **stack** 的一部分时，PR 侧边栏显示可折叠的 **Stack #N** 地图：你在 stack 中的位置、stack 大小和 stack base 分支。展开它查看带状态的有序层（open、draft、checks pending/failed、review needed、conflicts、merged、closed）。点击层在 Orca 中打开该 PR。

Stack-aware merge 将单 PR merge 标签替换为 **Merge through #N · M PRs**（或仓库使用 merge queue 时的 **Queue through #N · M PRs**）。该操作覆盖当前 PR 和 stack 中其下的每个 PR。确认在 stack 元数据完整时列出包含的编号。原子 stack merge 失败关闭——如果任何层不能合并，都不合并。没有 GitHub 注册 stack 元数据的普通依赖 PR 链保持正常的单 PR merge 流程。GitLab merge requests 不变。

## Issues

Issue 抽屉让你从 Orca 内浏览、过滤和编辑 GitHub 和 GitLab issues。从 GitHub issue 或 PR 创建 worktree 打开交互式工作区组合器（不是静默的后台创建），使 issue-command 自动化、SSH 目标和文件夹工作区与其他创建路径一样工作。组合器预填任务名并链接 issue，使审查保持附加到任务。

对于 GitHub issues，详情对话框有 **Activity** 部分，将评论与时间线事件交错——assignments、mentions、cross-references、state changes 和 project column moves——让你在不离开 Orca 的情况下看到完整历史。

使用工作区侧边栏中的链接 issue 菜单复制 issue 链接而无需打开抽屉。

对于 GitLab 仓库，抽屉列出选定项目的打开 issues，可以将列表缩小到分配给你的 issues。

## Actions

失败的 GitHub Actions checks 作为 worktree 上的红色 chip 出现。点击穿透查看失败 job 日志的内联显示。

## Tasks

Orca 在 **Tasks** 侧边栏条目下展示完整的 GitHub Projects 视图——跨仓库浏览项目卡片、按源仓库过滤、查看 draft pull request 状态，并从任何卡片创建 worktree。Board 项目视图渲染为可拖拽卡片的看板，drop 将卡片的状态字段写回项目；table 和其他项目视图保持其列表布局。

## 故障排除

如果 PR 状态、checks 或 Tasks 刷新失败——速率限制、`gh` 认证、权限或网络——参见 **[Troubleshooting GitHub errors](/docs/troubleshooting/github-errors)**。

## 下一步

- [Commit & push from Orca](/docs/review/commit-push) — stage 更改、推送分支，然后创建托管审查。
- [Linear items drawer](/docs/review/linear) — 任务源在 git 提供商之外时使用 Linear。
- [Troubleshooting GitHub errors](/docs/troubleshooting/github-errors) — 速率限制、认证和 `gh` 失败。