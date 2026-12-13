# orca.yaml 与 .worktreeinclude

Source: https://orca.dev/docs/model/orca-yaml

将 `orca.yaml` 和 `.worktreeinclude` 放在仓库根目录。`orca.yaml` 提供项目默认值；`.worktreeinclude` 列出要带入新 worktrees 的忽略文件。提交这些配置文件，让其他用户使用相同的规则。密钥保留在它们引用的被忽略文件中。

本参考涵盖**本地 Git worktrees**。[Folder workspaces](/docs/model/worktrees#multi-repo-project-groups--folder-workspaces) 不创建 Git checkout 也不运行这些复制/共享步骤。其他执行目标参见 [Ways to run Orca](/docs/remote/ways-to-run)。

## 示例

对于使用 pnpm 的项目，这在 setup 期间安装依赖并打开一个代理标签页和一个 Git status 标签页：

```yaml
scripts:
  setup: |
    pnpm install
  archive: |
    echo Workspace archived
setupAgentStartupPolicy: wait-for-setup
defaultTabs:
  - title: Agent
  - title: Git status
    command: git status --short
worktree:
  sharedDirectories:
    - .cache
```

`.cache` 目录必须已存在于主 checkout 中并被 gitignore。第一个标签页故意没有命令：当桌面创建组合器启动代理时，其启动优先于第一个标签页配置的命令。

## 接受的键和默认值

所有键都是可选的。Script、title、command 和 path 值必须是字符串；Orca 修剪它们并丢弃空值或超大值。无效字段被跳过而有效的兄弟字段仍然生效。未知键不配置额外行为。

| 键                            | 接受的值                                                                                                                                                                                                  | 省略时                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `scripts.setup`               | 非空脚本字符串，包括 YAML block scalar（`\|`）。setup 启用时在新 worktree 中运行。                                                                                                                          | 无项目 setup 脚本。                                                        |
| `scripts.archive`             | 非空脚本字符串。钩子启用时在 archive/移除前在 worktree 中运行。                                                                                                                                              | 无项目 archive 脚本。                                                      |
| `setupAgentStartupPolicy`     | 恰好为 `start-immediately` 或 `wait-for-setup`。                                                                                                                                                            | `start-immediately`；本地 **wait** 设置仍优先。                            |
| `issueCommand`                | 创建组合器中链接的 GitHub/GitLab 项的非空命令模板。                                                                                                                                                         | 无项目模板；组合器仍可提供其内置代理 prompt。                               |
| `defaultTabs`                 | 带有可选 `title`、`command` 和 `color` 的映射列表。每个条目至少需要一个有效字段。`color` 接受 `#RGB` 或 `#RRGGBB`。                                                                                       | 正常的初始终端行为。                                                       |
| `worktree.sharedDirectories`  | 仓库相对目录路径列表。仅共享已存在且被 gitignore 的目录。                                                                                                                                                   | 仅用户的 Settings 共享路径生效。                                           |
| `environmentRecipes`          | 按工作区的环境 recipes 列表。参见 [Cloud VMs](/docs/remote/ways-to-run#4-cloud-vms-per-workspace-environments) 和 `orca-per-workspace-env` 技能了解 recipe 字段和生命周期命令。                           | 无项目 recipes。                                                           |

`scripts` 和 `worktree` 必须是映射；`defaultTabs`、`environmentRecipes` 和 `sharedDirectories` 必须是列表。`setupRunPolicy` 和 `commandSourcePolicy` 是 **Settings 值**，不是接受的 `orca.yaml` 键。

### 解析失败和限制

**无效 YAML 或任何位置的重复映射键会拒绝整个文件。** Orca 不保留最后一个重复值。非映射根、过度 alias 展开或超大文件也不产生配置。接受重复键的 YAML 检查器不能证明 Orca 会接受该文件。

| 限制                                                                                                       | 超出时的结果                                                                                          |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| 整个文件：256 KiB（262,144 UTF-8 字节）**且** 262,144 UTF-16 代码单元                                      | 整个文件被拒绝。                                                                                      |
| 每个字符串字段：64 KiB（65,536 UTF-8 字节）**且** 65,536 UTF-16 代码单元，修剪前测量                        | 字段被丢弃。                                                                                          |
| `defaultTabs`：256 个输入条目                                                                              | 整个标签页列表被丢弃。                                                                                |
| `environmentRecipes`：256 个输入条目                                                                       | 整个 recipe 列表被丢弃，附带 recipe 诊断。                                                            |
| `worktree.sharedDirectories`：前 100 个输入条目                                                            | 后续条目被忽略，即使前面的条目无效或重复。                                                             |
| YAML alias 展开：解析器 `maxAliasCount` 为 100                                                             | 如果解析器的展开预算超出则整个文件被拒绝；这不是 alias token 的简单计数。                              |

## 哪个 checkout 提供配置？

**主 checkout** 是在 Orca 中注册的仓库文件夹。它可能与新 worktree 在不同的分支上。

| 配置                                                  | 读取自                                                                                        |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Setup 脚本、setup 启动策略和 `defaultTabs`            | **新 worktree 的** `orca.yaml`。                                                               |
| 共享目录规则及其源目录                                | **主 checkout 的** `orca.yaml` 和文件系统。                                                    |
| 复制规则及其源文件                                    | **主 checkout 的** `.worktreeinclude` 和文件系统。                                             |
| Archive 脚本                                          | **主 checkout 的** `orca.yaml`，以 worktree 作为工作目录执行。                                 |
| Issue 命令                                            | **主 checkout 的** `.orca/issue-command`，然后是其 `orca.yaml`。                               |

更改功能分支的 `.worktreeinclude` 或共享目录列表不会更新主 checkout。创建另一个 worktree 前，确保主 checkout 有所需的规则和被忽略的源路径。Setup 和标签页默认值则跟随新 worktree 中 checkout 的版本。这些默认值在创建期间应用；它们不同步已有的标签页或文件。

## Setup、archive 和命令选择

在 **Settings → Repository** 中，setup 可以自动运行、每次询问或默认跳过。新仓库默认为运行 setup。[CLI](/docs/cli/reference#worktrees) 接受 `--setup run|skip|inherit`；`inherit` 跟随该 Settings 策略。有效文件不会绕过 Orca 的命令审批。

**Command source & orca.yaml** 控制 setup 和 archive 脚本：

| Settings 选择                      | 使用的脚本                                      |
| ---------------------------------- | ----------------------------------------------- |
| **orca.yaml only**（`shared-only`）| 仅 YAML 钩子；本地钩子被忽略。                  |
| **Local only**（`local-only`）     | 仅本地钩子；YAML 钩子被忽略。                   |
| **Run both**（`run-both`）         | 先 YAML 后本地，合并为一个脚本。                |

没有保存源选择时，非空本地钩子为该钩子选择 **Local only**；否则 Orca 使用 **orca.yaml only**。共享目录与此命令源选择无关。

Setup 在 **Setup** 终端中运行。在 macOS/Linux 上，Orca 写入带 `set -e` 的 Bash runner；前导 `#!` 行上的受支持 shell 选项会被重放。在原生 Windows 上，runner 使用 `.cmd` 语法。`if`、`for`、`( )` 块、`rem`、`::`、标签和 `^` 续行按原样运行，Orca 在每个命令前放 `call`，使 npm 和 pnpm 的 `.cmd` shims 返回脚本。Setup 在任何失败行之后停止，包括块内的行；单行 `for` 在其最后一次迭代后检查。`exit /b N` 设置 setup 退出码。前导 POSIX-shell `#!` 行仅在 Git Bash 已配置且可用时选择 Bash；否则 `.cmd` runner 在运行任何命令前拒绝脚本。选择 PowerShell 作为终端不会将 setup 脚本变为 PowerShell 代码。

Setup runner 接收：

| 变量                                    | 值                                                                  |
| --------------------------------------- | --------------------------------------------------------------------- |
| `ORCA_ROOT_PATH`                        | 主 checkout 路径。                                                    |
| `ORCA_WORKTREE_PATH`                    | 新 worktree 路径。                                                    |
| `ORCA_WORKSPACE_NAME`                   | Worktree 目录 basename，而非重命名的显示标题。                        |
| `CONDUCTOR_ROOT_PATH`、`GHOSTX_ROOT_PATH` | `ORCA_ROOT_PATH` 的兼容性别名。                                    |

路径和 shell 语法因平台而异。在 Bash 中使用 `$ORCA_WORKTREE_PATH`，在 `.cmd` 脚本中使用 `%ORCA_WORKTREE_PATH%`。`wait-for-setup` 等待 setup 成功后再启动代理；YAML 或本地 wait 设置任一启用即可。这控制启动顺序，而非 setup 是否运行。

Archive 钩子在本地移除前运行；CLI 需要 `--run-hooks` 来启用它们。失败的 archive 钩子阻止移除，除非调用方明确接受该失败。

### 终端默认值和 issue 命令

`defaultTabs` 为新 worktree 创建终端标签页。命令被跳过时标题和颜色仍生效。标签页命令跟随 setup 运行决定并被 **Local only** 抑制（使用 setup 命令源策略）。

在**桌面创建组合器**中，代理/启动命令占用第一个模板标签页，所以**第一个标签页的模板命令不会运行**。将该标签页留给代理，将其他命令放在后续标签页中。本地 CLI 创建带 `--agent` 则在配置的标签页旁创建单独启动终端；每个允许的模板命令都可以运行。标签页命令不等待 setup 完成，所以需要已安装依赖的命令应在 setup 完成后运行。示例中的 Git status 命令不依赖安装。

`issueCommand` 有自己的覆盖：非空的 `.orca/issue-command` 内容优先于 YAML。清除该本地文件恢复共享模板。这与 setup/archive 命令源选择分开。模板支持 `{{artifact_url}}`（链接项的 URL）和旧版 `{{issue}}`（其编号）；组合器决定是否使用模板。共享 YAML 命令使用 Orca 的审批流程，可以复用保存的信任；本地覆盖被视为用户编写，不触发该共享命令提示。

```yaml
issueCommand: |
  echo "Linked item: {{artifact_url}}"
```

## 共享与复制被忽略的路径

所有三种机制都接受相对于主 checkout 的路径并保留已有目标。Settings 路径先应用，然后 YAML 共享目录，然后 include 复制。已通过共享存在的路径不会再次复制。

| 机制                                              | 源条目                                                                                    | 新本地 worktree 中的结果                                                                                                                     |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Settings → Repository → Worktree Shared Paths** | 个人仓库设置；已有文件或目录。                                                              | macOS 上可用时使用 APFS clone-copy；否则为链接。克隆有独立内容，链接共享编辑。                                                                |
| `worktree.sharedDirectories`                      | 主 `orca.yaml` 中列出的已存在、**被 gitignore 的目录**。追加到 Settings 路径。              | 始终链接到主目录，包括 APFS 上。Windows 在 symlink 前尝试目录 junction。编辑影响共享源。                                                      |
| `.worktreeinclude`                                | 主 checkout 中列出的已存在、**被 gitignore 的文件或目录**。                                  | 私有副本，可用时使用 APFS clone-copy，否则普通复制。永远不会回退到共享链接。                                                                   |

YAML 共享路径将反斜杠规范化为 `/`，移除前导 `./` 和尾部 `/`，并去重。绝对路径、驱动器前缀路径、空路径段、`.`/`..` 段和任何 `.git` 段被拒绝。文件、缺失目录或未忽略的目录被跳过。

### .worktreeinclude 格式和复制预算

```text
# .worktreeinclude
.env
.env.local
.vscode/settings.json
```

每行使用**一个字面路径**，锚定到仓库根目录。空行和以 `#` 开头的行被忽略；内联注释不被剥离。反斜杠、前导 `./` 和尾部 `/` 被规范化，重复项被移除。包含 `*` 或 `?` 的 glob 模式和以 `!` 开头的取反被跳过。使用不含遍历或 `.git` 的相对路径；仅复制已存在且被 gitignore 的条目。include 文件必须是不超过 256 KiB 的常规文件；Orca 最多考虑 1,000 个有效字面路径候选。

普通 include 复制限制为每个新 worktree **总计 2 GiB 文件字节和 50,000 个文件系统条目**，复制前测量。APFS 克隆不消耗字节预算，但仍消耗条目预算；回退到普通复制必须适合字节预算。超出剩余预算的条目被跳过，创建报告警告。先前被拒绝的条目也可能耗尽有限的尺寸遍历，使后续条目未被测量。这些是准入门槛，不是防止文件在复制期间增长的配额。

复制顶层源 symlink 使用其目标的內容。嵌套 symlinks 保持为链接，所以通过它编辑仍可影响其引用目标。大型依赖树通常属于 setup 或有意共享，而非 `.worktreeinclude`。

## 配置似乎没有效果时

1. 检查上表中正确的 checkout、确切的键拼写、值类型、重复键和限制。解析器失败可以同时禁用 setup、标签页和共享目录。
2. 检查 setup 的运行策略、命令源选择、审批和第一个标签页启动行为。`--setup run` 改变运行决定；不覆盖 **Local only**。
3. 检查源路径在主 checkout 中存在且对 `sharedDirectories` 是目录。用 `git check-ignore -- path/to/entry` 验证忽略状态；已跟踪或未忽略的路径不符合 YAML 共享或 include 复制的条件。
4. 检查已有目标或复制预算警告。缺失的共享目录被跳过而无警告；并非每个被跳过的字段/路径都有可见错误。没有警告不能证明被接受。

参见 [Worktrees](/docs/model/worktrees#shared-directories--gitignored-files) 了解创建流程和 [Settings](/docs/settings/reference#repository) 了解仓库偏好设置。