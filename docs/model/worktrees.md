# Worktrees

Source: https://orca.dev/docs/model/worktrees

Orca 是 worktree 原生的。不在一个 checkout 上反复分支和 stash，而是每个任务通过 `git worktree` 获得仓库在磁盘上的独立副本。这就是并行代理安全的原因——它们永远不会踩到彼此的文件。

## 模型

- 每个仓库有一个 **base ref**（通常是 `origin/main`）。
- 每个 worktree 有一个 **start-from ref**——它从哪个 ref 分支出来。
- 每个 worktree 有自己的分支、磁盘上的文件和代理终端。
- 删除 worktree 会同时移除目录和分支（需确认）。让 git 移除 checkout 意味着删除不会阻塞聊天或文件操作。如果 git 无法完成移除，工作区会保留在列表中以便重试——Orca 在失败允许时提供 **Force Delete**。**Force Delete** 是一个分裂控件：其箭头菜单提供 **Always force delete**，为所有后续工作区删除记住该选择。如果 git 因为本地分支可能仍有未合并的 commit 而保留它，Orca 可以提供审查步骤——参见 [Preserved branches](#preserved-branches)。

## 按功能的生命周期

使用 Projects 标题旁边的 **Card style** 在极简和 PR 聚焦的工作区卡片之间切换。

1. **创建** — 任务名称、start-from 选择器、可选的 GitHub / Linear / Jira / GitLab 链接。
2. **工作** — 代理终端、编辑器标签页、浏览器标签页、终端面板都限定在此 worktree 中。
3. **审查** — 对比 start-from ref 的 diff 视图、Annotate AI Diff、Attribution。
4. **发布** — commit、push、开 PR、等待 checks——全部内联完成。
5. **归档或删除** — 一键移除 worktree 和分支。

## 创建在后台运行

提交 Create Worktree 对话框后立即关闭——`git fetch` 和 `git worktree add` 在后台继续，你可以继续使用 Orca。新 worktree 出现在侧边栏中并带有进度行，worktree 的标签页显示实时 setup 状态，直到 checkout 完成并打开你选择的起始界面。选择代理会将该代理作为第一个标签页启动；**Blank Terminal** 则初始化一个普通 shell。你可以在创建进行中切换到其他 worktree、观察进度或从标签内面板取消。创建在大型仓库中保持快速，后台完成的创建不会把你从已切换到的工作区拉走。如果创建失败，面板会显示错误和 Retry。

如果本地 base 分支有远端缺少的 commit，Orca 可能在创建期间显示的通知上提供 **Sync**。Sync 将这些 commit 保存到一个新的备份分支，然后将本地 base 分支移到远端 tip。**Undo** 在 base tip 未移动的情况下恢复之前的 tip；备份分支保留。仅在 Orca 能计算 local-only commit 数量且 base 分支未在某个 worktree 中 checkout 时提供 Sync；shallow 仓库和 SSH 工作区不支持此操作。

## Start-from 选择器

创建 worktree 时，New Workspace 组合器中的 **Branch from** 控件设置起始 ref。可以是：

- 仓库的 base ref（快速路径）。
- 另一个本地分支——适合在审查中的 PR 上堆叠工作。
- 特定的 commit SHA。
- 已有的远程分支——Orca 会 fetch 并 checkout。

## 共享目录与 gitignored 文件

全新的 worktree 是一个干净的 checkout。依赖、缓存和位于 gitignored 路径中的本地密钥直到你重新创建它们之前都缺失。

Orca 通过三种互补方式填补这个缺口：

1. **Worktree Shared Paths**（按仓库，在 Settings → Repository 中）——路径从主 checkout 物化到每个新 worktree（macOS 上尽可能使用 APFS clone-copy，否则为 symlink）。
2. **`orca.yaml` 中的 `worktree.sharedDirectories`**——仓库提交的 **gitignored 目录**列表，通过链接共享（包括 APFS 上）。用于大型可重建树如 `node_modules` 或 `.cache`。条目必须在主 checkout 中作为目录存在**且**被 gitignore；已跟踪或缺失的路径会被跳过。
3. **仓库根目录的 `.worktreeinclude`**——**要复制（而非 symlink）到每个新 worktree 的 gitignored 文件或目录**列表，使每个 worktree 拥有自己的副本。典型条目：`.env`、`.vscode/` 下的本地配置。允许空行和 `#` 注释。目前仅支持**字面**路径——glob 和取反会被跳过并警告。已跟踪、缺失或未被 gitignore 的路径不会被复制。

`orca.yaml` 的共享目录**追加到**每用户的 Worktree Shared Paths 列表；它们永远不会替换它。已通过共享/链接存在的路径不会从 `.worktreeinclude` 重新复制。

参见 [orca.yaml & .worktreeinclude 参考](/docs/model/orca-yaml) 了解 setup 脚本、默认标签页、命令选择、路径规则、限制以及哪个 checkout 提供每个设置。

```yaml
# orca.yaml（仓库根目录）
worktree:
  sharedDirectories:
    - node_modules
    - .cache
```

```text
# .worktreeinclude（仓库根目录）
.env
.env.local
.vscode/settings.json
```

## 创建对话框：Project、Run on、代理和任务链接

Create Workspace 对话框对 **Project** 和 **Run on** 使用 type-ahead 组合框：

- 输入以过滤；Enter 确认选中的行。
- **Project** 始终将 **Add a new project** 固定在底部——安装还没有项目时创建不会走到死胡同。
- **Run on** 列出就绪的主机和 recipes，加上仍需要在该机器上设置项目的主机。在需要 setup 的主机上，选择 **Set project location** 无需离开创建表单，然后浏览到已有的 checkout/文件夹或将 Git 仓库克隆到该主机。Orca 选择新就绪的位置以便继续创建 worktree。断开的 SSH / 远程主机可以提供 **Connect** 而无需选为运行目标。**Add host** 始终固定用于 SSH 或 Remote Orca Server 目标。
- 在 **Settings → General → Default host for new worktrees** 下设置首选主机。当项目在该主机上配置时，Orca 在此预选该主机；**Automatic** 按工作区保留主机选择。
- **Agent** 选择器（折叠或展开）可以为创建时选择的代理**设为默认**，包括 Blank Terminal。
- 从名称字段链接 GitHub PR、Linear issue、GitLab MR 或 **Jira** issue（粘贴 Jira URL 或在 **Jira** 模式中搜索）。链接的 issue 显示在 worktree 卡片上。参见 [Jira items drawer](/docs/review/jira)。之后可以从 **Edit Worktree Details** 附加更多审查和任务。

参见 [Ways to run Orca](/docs/remote/ways-to-run)。

## Emoji 工作区名称

在工作区名称字段中可以输入 Slack 风格的 shortcodes（`:rocket:`）并从 shortcode 建议弹出框中选择。双击重命名 worktree、在 **Edit Worktree Details** 中编辑或在 [Worktree Jump Palette](/docs/model/quick-open)（`Cmd-J`）中输入 shortcode 时，同样的选择器也有效。显示名称保留 emoji；当 Orca 派生 git 分支名时，它将已知 emoji 重写为可读的 shortcodes（如 🚀 → `rocket`）。Jump Palette 搜索通过该 shortcode 派生的片段匹配 emoji 命名的工作区。

## 命名分支

默认情况下，Orca 从你输入的工作区名称派生新 worktree 的分支名，或从链接的 GitHub PR、Linear/Jira issue 或 GitLab MR 派生（当工作区从这些创建时）。要设置显式分支名，展开 Create Worktree 对话框中的 **Advanced** 抽屉并在 **Branch name** 字段中输入（占位符 `feature/my-branch`）。

即使 **Auto-Rename Branch From Work** 开启，你输入的工作区名称仍用于分支；自动重命名仅替换 Orca 生成的名称。

你也可以从已有 worktree 的上下文菜单创建子 worktree。同一个抽屉让你选择同一仓库中的活跃 worktree 作为新工作区的 **Parent workspace**。这仅在 Orca 侧边栏中嵌套工作区；不改变 Git 历史或分支。Orca 排除已归档的工作区和会产生循环的选择。

从 **Linear issue** 创建时，Orca 使用 Linear 自己为该 issue 提供的分支名（当 Linear 提供时）作为分支覆盖——与 Linear UI 中建议的名称相同——而非仅对 issue 标题做 slug 化。

Branch name 字段仅在你从输入的工作区名称或 base 分支创建时提供。当工作区绑定到跟踪的工作项时，分支从该工作项派生——链接的 GitHub PR 甚至在提交时重新解析分支——所以 Orca 隐藏该字段以避免被静默忽略的覆盖。

## 侧边栏布局

侧边栏默认按**项目**分组 worktree——顶层行是项目（一个项目 = 一个 git 仓库或相关集群），展开为你正在积极工作的 worktrees。标题有自己的过滤输入框（独立于全局搜索），让你在不离开侧边栏的情况下缩小列表范围。

使用侧边栏控件折叠或展开所有项目。添加项目时，发现的 worktrees 初始为隐藏；你可以从 **Non-Orca worktrees** 显示它们。

侧边栏标题过滤菜单将主机和项目范围归在共享的 **Show** 部分（**Hosts** 和项目的子菜单行），然后是隐藏切换：

- **Sleeping** 工作区——每个项目的 **entry-point / main** 工作区在此过滤器下保持可见，这样该 checkout 空闲时项目行不会消失
- **Except default branch**（仅在 **Hide sleeping** 开启时）——在 sleeping 扫描期间保持默认分支工作区可见；当 sleeping 工作区已显示时子选项隐藏
- **Default branch** 工作区（主 checkout 行）
- **Automation-created** 工作区
- **CLI-created** 工作区——通过 `orca worktree create` 创建（悬停卡片查看 **Orca CLI** 来源详情）
- **Other-client** 工作区——当共享的 [Remote Orca Server](/docs/remote/servers) 有从另一个配对客户端创建的工作区时出现 **Hide other-client workspaces**；开启它使此设备的列表仅保留你在此创建的工作区。空的 `Cmd-J` 最近记录和数字快捷键遵循相同的过滤器；输入查询仍可找到隐藏的行。
- **Detached HEAD** 工作区——位于 commit 而非分支上的 checkout

活跃过滤器计数显示在过滤控件上；**Clear** 仅重置已开启的过滤器。文本搜索和 [Worktree Jump Palette](/docs/model/quick-open)（`Cmd-J`）在输入查询后仍可到达仅被隐藏切换隐藏的工作区。Cmd-J 打开时保留侧边栏的主机和项目范围；按 **Tab** 调整其临时主机和单仓库过滤器。

当你添加包含多个 Git 仓库的父文件夹时，Orca 可以分别导入选中的仓库或将它们归在一个项目组下。

侧边栏顶部的 **Search** 按钮打开 [Worktree Jump Palette](/docs/model/quick-open)（`Cmd-J`）——同一界面，面向不依赖键盘导航的用户通过点击驱动。状态栏内联显示代理活动；未读的 worktree 加粗而非显示徽标。Orca 跨重启记住左侧边栏是否打开，从另一个客户端显示远程工作区不会展开你本地的侧边栏部分。

你可以将 worktree 固定到其项目顶部以保持长期运行的工作在视野中，右键点击 worktree 暴露 archive / sleep / delete 操作。要从键盘开始删除，悬停 worktree 或文件夹工作区并按 `Cmd-Shift-Backspace`（macOS）或 `Ctrl-Shift-Backspace`（Windows / Linux）；正常的确认对话框仍会出现。按住 `Cmd`（Linux/Windows 上为 `Ctrl`）点击可将 worktrees 添加到多选，或按住 `Shift` 选择连续范围——右键点击任何选中的 worktree 将操作应用于选择中的每个 worktree。仓库行本身可以通过拖拽重新排序。拖拽行时，嵌套目标是一个宽泛稳定的放置区域；拖到行的上方或下方重新排序，按 `Escape` 取消。

当 worktree 有嵌套的子 worktrees（例如来自编排或带 parent 的 `worktree create`），上下文菜单中的 **Sleep** 变为带有 **This Workspace** 和 **With Descendants (N)** 的子菜单，**Delete with Descendants…** 在确认对话框中列出后代之前明确删除范围。带后代 sleep 关闭选中工作区和同一项目、仓库和主机中每个已验证嵌套子级的活跃面板——仅 targeting 有活跃终端或浏览器标签页的工作区。删除 parent 使现有的级联删除显式化并在后台运行，这样确认不会阻塞 Orca 的其余部分。过时的血统链接、循环和跨主机或仓库边界的子级被排除。

父 worktree 在 **N children** chip 下显示其嵌套子级；点击 chip 显示或隐藏它们。要从键盘做同样的事，在 [Settings → Shortcuts](/docs/settings/reference) 下分配 **Toggle Child Workspaces**。它作用于指针下的 worktree，或在没有悬停时作用于活跃 worktree，做的正好是该卡片 chip 做的事。在没有自己 chip 的卡片上（没有子级，或侧边栏过滤器隐藏了所有子级），它使用卡片父级的 chip，如果没有则不做任何事。

双击侧边栏中的 worktree 标题以内联重命名。双击卡片其他位置仍打开完整编辑对话框。**Edit Worktree Details** 有一个 **Linked work** 部分，将多个审查和任务附加到一个工作区——粘贴 GitHub、GitLab、Linear 或 Jira URL，或搜索已连接的提供商。附加的项分组为 **Reviews**（pull 和 merge requests）和 **Issues & tasks** 并带有运行计数，工作区卡片堆叠显示它们；链接必须属于工作区的仓库。对于主机断开连接的 SSH 工作区，卡片标题行可以显示内联重连控件（参见 [SSH worktrees](/docs/remote/ssh)）。

右键点击单个工作区并选择 **Copy Worktree Name** 复制 Orca 用于 worktree 选择器的规范名称。它遵循自定义名称、分支、然后文件夹的回退顺序，所以也适用于文件夹工作区和清除了自定义名称的工作区。

当你自己重命名工作区时，Orca 在 worktree 分支变化时保留该显示名称。清除自定义名称以恢复自动的分支派生命名；Orca 生成的名称继续跟随分支。

## Resource Manager 清理

需要跨设置审查工作区再移除时，使用 **Resource Manager → Clean up workspaces**。列表包括本地 worktrees、主 worktrees、文件夹工作区和断开连接的 SSH 主机上的工作区。文件夹工作区和项目组在此使用其保存的显示名称（例如 `Documentation → Release notes`）而非内部 ID，包括 Orca 重启恢复会话后。搜索、过滤或排序列表以检查每个工作区的状态、最近活动、大小、Git 状态和链接的审查，然后再选择要移除的内容。

## 自动工作区清理

**Settings → Workspace Cleanup** 让你预览匹配的工作区、开启清理规则、立即运行和审查活动。规则默认关闭。启用规则前审查删除预览：匹配的工作区可能在几秒内被删除。清理删除工作区；自动归档不可用。清理活动报告回收了多少磁盘空间。

你还可以在 **Settings → Workspace Cleanup** 中启用从已删除工作区删除 Orca、Claude Code 和 Codex 聊天。此选项默认关闭。启用时要求确认并包含之前删除的工作区；已删除的聊天无法恢复。参见 [Agent session history](/docs/agents/session-history)。

在项目设置中，**Workspace cleanup → Cleanup rules** 可以使用主机全局规则、为该项目关闭清理或使用自定义规则。自定义规则从全局规则开始；更改可能在几秒内生效且不显示全局页面的删除确认。文件夹项目被排除在自动清理之外。

从终端，`orca workspace cleanup preview` 显示当前规则会移除或保留什么以及原因。`orca workspace cleanup run` 运行这些规则，`orca workspace cleanup report` 显示活动和下次运行。参见 [CLI reference](/docs/cli/reference)。

## Preserved branches

批量删除工作区（侧边栏多选或 Resource Manager 清理）仍会移除磁盘上的文件夹。如果 git 因为本地分支可能包含未合并的 commit 而拒绝丢弃，Orca 保留这些分支并显示类似 **Review N Branches** 的 toast。打开它列出保留的分支，你可以强制删除一些并留下其他。未选择的分支留在仓库中；工作区文件夹不会恢复。

## 多仓库项目组与文件夹工作区

当你导入包含多个 Git 仓库的父文件夹时，Orca 可以在侧边栏中将这些仓库归在一个 **project group** 下。每个项目组暴露一个 **folder workspace** 流程——一个位于父文件夹级别、将任务源绑定到其下某个仓库的类 worktree 条目，这样一个功能的 GitHub/GitLab/Linear/Jira 任务界面保持附加到正确的仓库，即使工作区本身在侧边栏中与兄弟分组在一起。

要创建一个，悬停项目组的标题行并点击 **+** 操作（tooltip："Create workspace for _group_"）。组合器对话框（"Create Folder Workspace"）要求你选择工作区任务源的源项目、命名工作区，并可选地附加链接的 issue 或 PR。提交后，文件夹工作区出现在项目组下，与常规的仓库范围 worktrees 并列。

文件夹项目工作区的 setup 和 archive 脚本在共享的项目文件夹中运行：setup 在创建工作区时运行，archive 在移除前运行。同一文件夹由其工作区共享，编写脚本时要考虑这一点。

多仓库文件夹工作区也可以作为其他工作区的 parent，包括另一台机器上的工作区。使用 **Set Parent** 或将工作区拖到文件夹下以在侧边栏中跨主机分组相关的工作。

删除项目组时，Orca 还提供一个复选框在同一操作中移除组内包含的项目（底层的仓库注册）——这样清理不再使用的集群只需一次确认而非多次。

## 使用原生 git

每个 Orca worktree 都是真正的 git worktree。你可以在其中打开终端并使用 `git status`、`git rebase`、`git cherry-pick` 等——Orca 在下次渲染时拾取更改。

你自己用 `git worktree add` 创建的 worktrees 在你于 Orca 中显示它们之前保持外部状态。如果仓库隐藏了它们，侧边栏显示一个 **hidden worktrees** 卡片。点击打开 **Non-Orca worktrees**，然后为你想在侧边栏中显示的 worktrees 选择 **Show**。

在 **Settings → General → Workspace** 中，设置外部 worktree 源的全局默认值：Claude Code worktrees、GSD worktrees、其他位置和任何你添加的自定义绝对路径位置。这些默认值适用于该主机上当前和未来的 worktrees；新的全局自定义根初始为隐藏。在项目的 **Non-Orca worktrees** 对话框中，你可以为该项目覆盖某个源或返回全局设置，然后搜索和恢复单个隐藏的 worktrees。

> 如果你从 CLI `git worktree remove`，Orca 会在下次刷新该仓库时注意到并清理自己的状态。