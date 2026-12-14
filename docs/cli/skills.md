# Orca skills registry & MCP

Source: https://orca.dev/docs/cli/skills

Orca 发布 **skills**，代理将它们安装到其 skill 目录中。公共安装包是**混合发现 stubs**：短的 `SKILL.md` 文件告诉代理 _何时_ 接入 Orca 以及如何从运行中的 CLI 加载完整指南。Command flags 存在于二进制文件中所以不会与应用版本漂移。

## Installable Orca skills

使用 `npx skills add` 加公共 Orca repo 和 skill 名称。默认代理设置通常安装 `orca-cli`、`orca-computer-use` 和 `orchestration`。

| Skill                                               | Install                                                                                   | 用于                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| [`orca-cli`](#orca-cli)                             | `npx skills add https://github.com/stablyai/orca --skill orca-cli --global`               | Worktrees、终端、文件、自动化任务、内置浏览器。               |
| [`orchestration`](#orchestration)                   | `npx skills add https://github.com/stablyai/orca --skill orchestration --global`          | 多代理 Runs、tasks、受监督 workers、消息、门。                |
| [`orca-computer-use`](#orca-computer-use)           | `npx skills add https://github.com/stablyai/orca --skill orca-computer-use --global`      | 通过 accessibility trees 和安全 UI 操作控制桌面应用。         |
| [`orca-linear`](#orca-linear)                       | `npx skills add https://github.com/stablyai/orca --skill orca-linear --global`            | 通过 `orca linear` 读写 Linear tickets。                      |
| [`orca-emulator`](#orca-emulator)                   | `npx skills add https://github.com/stablyai/orca --skill orca-emulator --global`          | iOS Simulator 控制。                                          |
| [`orca-emulator-android`](#orca-emulator-android)   | `npx skills add https://github.com/stablyai/orca --skill orca-emulator-android --global`  | 通过 adb 的 Android 模拟器/设备。                             |
| [`orca-per-workspace-env`](#orca-per-workspace-env) | `npx skills add https://github.com/stablyai/orca --skill orca-per-workspace-env --global` | Per-workspace environment recipes（`orca.yaml`）。            |
| [`orca-plugin-authoring`](#orca-plugin-authoring)   | `npx skills add https://github.com/stablyai/orca --skill orca-plugin-authoring --global`  | 构建、调试和发布 Orca plugins。                               |

## Hybrid stubs vs the live guide

`npx skills add` 后，代理看到短 stub 说明：

1. 解析此会话的 CLI 可执行文件（`ORCA_CLI_COMMAND`、`orca-dev`、Linux `orca-ide`，否则 `orca`）。
2. 加载完整指南：`orca skills get <topic>`（或 `--full` 获取长指南）。
3. 运行 `skills get` 不带 `--json`（它将指南打包为一行转义文本）；其他命令优先 `--json`，不要从记忆中发明标志。

```bash
orca skills list
orca skills get orca-cli
orca skills get orchestration --references
orca skills get orchestration --reference recovery-and-cleanup
orca skills get orchestration --full
```

指南的 action gates 命名条件引用。`--reference <name>` 单独打印其中一个，所以代理仅为核心加该文档付费而非整个包；`--references` 列出名称。名称可以是裸的（`recovery-and-cleanup`）或按指南拼写（`references/recovery-and-cleanup.md`）。`--full` 仍打印核心加每个引用。

脚本需要结构化数据时添加 `--json`；代理读取纯 Markdown。`skills show` 是 `skills get` 的别名。

## Keep skills up to date

Orca 自行更新自己的 skills（不需要 `npx`、Git、Node 或网络）。当文件夹仅包含 `SKILL.md` 且该文件与 Orca 发布的版本匹配时，副本算作 Orca 的未修改副本。仅这些副本被就地重写（共享的 `~/.agents/skills/<name>` 或代理 skills 文件夹中的真实文件夹如 `~/.claude/skills/<name>`）。其他任何东西被保留并报告：**You've changed this copy**，或 **A different skill already uses this name**。Orca 永不删除它未创建的文件夹。

当此 Orca 构建发布了你安装的 skill 的更新版本时，应用：

- 显示 **update available** 提示和徽章。Update 仅触及已包含该 skill 的位置；永不为另一个代理添加 skill。
- 打开 **Update skills**（列出每个位置和 Update 在那里的操作：**No change**、**Will update**、**Will link**，或 **Left alone** 加原因）。被保留的副本有 **Replace** 选项（默认关闭）；Replace 先将该副本移到 `~/.agents/.orca-skill-backups/`，然后将 Orca 的副本放在其位置。
- 运行你审查的确切计划：如果文件夹在你打开对话框后改变，该 skill 报告 **Changed since you reviewed it** 且那里不写入任何内容。
- 按 skill 显示结果（如 `Updated · 1 left alone: You've changed this copy`），运行时在状态栏显示段。

这覆盖此电脑上安装的 skills。应用尚不检查 WSL 项目、SSH 主机或已配对 Orca 服务器；在那里运行 `orca skills update`。

在无头主机（SSH、容器、CI、`orca serve`）上使用 CLI。它在运行它的机器上运行相同的规划器且**不**需要运行中的 Orca 应用：

```bash
orca skills install                                      # list installable names
orca skills install --skill orca-cli --skill orchestration
orca skills install --skill orca-cli --agent claude,codex
orca skills update --all --dry-run                       # what would change, and the plan digest
orca skills update --all
orca skills update --all --force                         # also replace copies left alone (backup kept)
```

- 默认范围是 **global**；传入 `--local` 仅当前项目（Orca 仅链接到项目已有的代理文件夹）。
- 目标为 Orca 在主机上检测到的代理加共享的 `.agents/skills` 文件夹。使用 `--agent <name>[,<name>…]` 选择（skills CLI 的键如 `claude-code` 仍工作），或 `--agent universal` 仅共享文件夹。
- `update` 仅触及已包含该 skill 的位置；`install` 添加它（包括新检测到的代理）。
- `--dry-run` 打印计划及其摘要而不写入。真实运行重新规划并仅在计划仍匹配时写入。
- `--json` 对 dry runs 和真实运行都工作。位置失败或运行时改变时退出码为 1；被保留的文件夹是警告。

## Install and delete from the Skills page

当应用内安装请求工作区目标时，按工作区名称或类型（**worktree** / **folder**）搜索选择器。代理选择器分离 Orca 始终包含的目录和你可以选择的额外代理目录，所以你可以在继续之前审查精确的安装目标。

要移除扫描到的 skill，打开其操作菜单并选择 **Delete…**。对于多个 skills，打开页面的 **More actions** 菜单、选择 **Delete skills…** 并选择符合条件的结果。Orca 在确认前解释副本为什么不能删除（例如因为它是捆绑的、插件管理的、只读的，或在可移除的 skill 文件夹之外）。这与 **Manage installs** 分开（后者管理从共享链接安装的副本）。

## Share private skills between hosts

打开 **Skills → Share skills** 通过一个未列出的、可撤销的链接发布一个 skill 或一个包。发布需要你的 Orca 账户。在发布前审查包含的文件、脚本、可执行文件、摘要和可选的发布说明；每个发布的版本不可变（后续本地编辑不会静默改变接收者安装的内容）。

任何拥有活跃链接的人可以不登录就检查和安装共享的 skills（所以像凭据一样对待链接）。接收者审查精确的版本、选择全部或部分 skills，然后在此电脑、已配对 Orca 运行时、WSL 或 SSH 主机上选择全局或工作区范围。现有修改过的 skills 默认为 **Keep local**。使用 **Skills → Manage installs** 更新、回滚或移除 Orca 安装的副本，使用 **Settings → Share Skills** 复制或撤销活跃链接。撤销链接阻止未来访问但不移除已安装的副本。

代理可以在你启用单独的默认关闭的 **Settings → Share Skills → Allow agents and the Orca CLI to publish skill links** 权限后从 CLI 发布显式命名的集合：

```bash
orca skills installed --json
orca skills share --skill frontend --skill testing --bundle-name "Team Toolkit" --json
```

`skills installed` 返回安全的选择器而不暴露本地路径。`skills share` 接受精确的发现 ID 或无歧义的名称；不接受任意路径或 `--all`。

## orca-cli

```bash
npx skills add https://github.com/stablyai/orca --skill orca-cli --global
```

安装后，用 `orca skills get orca-cli` 加载版本匹配的命令指南。参见 [Orca CLI](/docs/cli/overview)。

## orchestration

```bash
npx skills add https://github.com/stablyai/orca --skill orchestration --global
```

当代理应通过 Runs、tasks、受监督 workers 和决策门协调其他代理时使用。参见 [Orchestration](/docs/cli/orchestration)。在修改编排状态之前始终加载 `orca skills get orchestration --full`——旧的 `orchestration run` 命令已退役。

<span id="computer-use" />

## orca-computer-use

```bash
npx skills add https://github.com/stablyai/orca --skill orca-computer-use --global
```

当代理需要检查和操作本地桌面应用窗口时使用。参见 [Computer use](/docs/cli/computer-use)。

## orca-linear

```bash
npx skills add https://github.com/stablyai/orca --skill orca-linear --global
```

代理应在修改 tickets 之前加载 `orca skills get orca-linear`。涵盖 `issue --full`、`save-issue`、`list-issues`、relations、completion attach+comment flow 和不可信 ticket 规则。现有 `linear-tickets` 安装仍解析。参见 [CLI reference → Linear](/docs/cli/reference#linear)。

## orca-emulator

```bash
npx skills add https://github.com/stablyai/orca --skill orca-emulator --global
```

当代理应通过 `orca emulator` 命令从 Orca 内部控制 iOS Simulator 时使用。

## orca-emulator-android

```bash
npx skills add https://github.com/stablyai/orca --skill orca-emulator-android --global
```

用于 adb 连接的 Android AVDs/设备：list/boot、tap/swipe/type、硬件按钮、install/launch、permissions、accessibility tree、logcat。用 `orca skills get orca-emulator-android` 加载详情。

## orca-per-workspace-env

```bash
npx skills add https://github.com/stablyai/orca --skill orca-per-workspace-env --global
```

在设置或调试 `orca.yaml` 中的 per-workspace environment recipes 时使用。参见 [Ways to run Orca](/docs/remote/ways-to-run#4-cloud-vms-per-workspace-environments)。

## orca-plugin-authoring

```bash
npx skills add https://github.com/stablyai/orca --skill orca-plugin-authoring --global
```

当代理应制作、调试、测试或发布 Orca plugin 时使用：themes、syntaxes、custom editors、TSX components panels 和 worker commands。用 `orca skills get orca-plugin-authoring` 加载；其 references（components、host API、events、manifest fields、CLI）从运行中的 Orca 生成。

## Discovery sources

Orca 的 skill UI 扫描 Claude、Codex、Agent Skills 和 **OMP**（`~/.omp/agent/skills`）的已安装 skill homes，所以放在那里的 skills 无需手动 symlink 就出现。

## Add your own skills

任何有 `skills/<name>/SKILL.md` 文件的 repo 都可以通过 `npx skills add` 安装。将你的代理指向内部 repo 给它公司特定的能力。

## MCP servers

Model Context Protocol (MCP) servers 向兼容的代理暴露外部工具。在 **Settings → MCP servers** 中添加；你选择的代理的新会话获取它们。参见 [MCP servers](/docs/agents/mcp-servers)。