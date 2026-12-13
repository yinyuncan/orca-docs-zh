# 多仓库项目与任务文件夹

Source: https://orca.dev/docs/model/multi-repo-projects

将相关仓库和非 Git 文件夹归入一个 **Multi-Repo Project**，使每个工作区、代理、终端和 Source Control 面板共同跨越所有成员。

## 创建多仓库项目

你可以通过两种方式创建多仓库项目：

1. **添加包含嵌套仓库的父文件夹** — 选择 **Add project** 并选择一个非 Git 的父文件夹（例如 `~/code/acme-platform`，包含 `api/`、`web/`、`infra/` 和松散文件如 `AGENTS.md` 或 `docker-compose.yml`）。Orca 扫描嵌套的 Git 仓库（包括被根 `.gitignore` 忽略的顶层子仓库）并创建一个锚定到该父文件夹的 **Multi-Repo Project**。
2. **向已有项目添加成员** — 打开 **Project Settings → Repositories & folders** 并点击 **Add** 来链接已有仓库、从磁盘添加仓库或普通文件夹，或重新扫描文件夹锚点以发现新克隆的仓库。

## 协调 worktrees（Task Folders）

当你在 Multi-Repo Project 中创建新工作区时，Orca 物化一个 **Task Folder**，为每个 Git 成员包含一个在同一分支上的隔离 Git worktree：

- **纯文件夹根项目**创建一个全新的任务目录（例如 `checkout-flow/`），带有对齐的成员 worktrees（`checkout-flow/api`、`checkout-flow/web`、`checkout-flow/infra`），并从父文件夹 symlink 松散根文件（`AGENTS.md`、`docker-compose.yml` 等），不复制或修改父文件。
- **Git 根项目**创建锚点 worktree 加上每个额外 Git 成员的伴随 worktrees，以及非 Git 文件夹成员的 symlinks。
- 代理和终端在共享的任务根目录打开，这样它们可以在一个会话中跨每个成员仓库读取、搜索和编辑。
- 删除工作区干净地移除每个成员 worktree 和 symlink（并在安全时修剪 Orca 创建的分支），不触及父文件夹的原始文件。

## 按成员的远程与 base 分支

多仓库项目中的不同仓库通常跟踪不同的远程或默认分支（例如 `origin/main`、`upstream/develop` 或 `origin/master`）。

- **项目默认值**：在 **Project Settings → Repositories & folders** 中，为每个 Git 成员卡片设置可选的 **Remote**（默认为 `origin`）和 **Base branch**。
- **按工作区覆盖**：在 **New workspace** 模态框中，展开 **Member base branches** 以在创建工作区前覆盖任何单个成员的起始分支。

## 统一 Source Control 与 PR 汇总

对于任何本地多仓库 Task Folder，右侧边栏的 **Source Control** 面板一起显示所有成员仓库：

- 跨 **All repos** 过滤或聚焦单个成员仓库。
- 检查内联 diffs、从批量操作中排除特定仓库，或单独/批量提交和推送仓库。
- 使用 Source Control 栏中的 **PR rollup badge**（`2/3 PRs`）查看所有成员分支的聚合 CI check 状态（passing、running、failing），直接打开任何 PR，或为尚无 PR 的成员点击 **Create PR**。

## MCP 服务器与密钥

多仓库项目继承在 **Settings → MCP servers** 中为 **All workspaces** 配置的全局 MCP 服务器。打开 **Project Settings → MCP servers** 查看哪些全局服务器是 **Inherited**，为此项目覆盖单个服务器（**Off here** / **Project override**），或直接跳转到 **Manage global**。

在 [**Project Settings → Secrets & environment**](/docs/model/secrets-and-environment) 中配置的项目范围环境变量和主机绑定密钥被注入到项目工作区内启动的每个终端、代理和钩子中。

## 升级文件夹扫描项目组

通过扫描父文件夹创建的已有文件夹支撑的侧边栏组，可以通过组菜单中的 **Upgrade to Multi-Repo Project** 操作升级为 Multi-Repo Projects——保留打开的工作区标签页、diff 评论、钩子信任和工作区血统——而普通的视觉侧边栏文件夹保持为不相关项目的轻量分组。