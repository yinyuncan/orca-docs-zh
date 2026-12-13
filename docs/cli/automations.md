# Scheduled automations

Source: https://orca.dev/docs/cli/automations

Orca automations 从 CLI 按计划运行提示，所以重复的分类、审查和维护任务可以在你手动打开 worktree 之前启动。到本页结束时，你将创建一个禁用的自动化任务、检查它并在准备好时运行它。

## Create a safe first automation

在调优提示和目标时用 `--disabled` 开始：

```bash
orca automations create \
  --name "Weekday triage" \
  --trigger weekdays \
  --time 09:00 \
  --prompt "Triage new issues and summarize blockers" \
  --provider codex \
  --repo my-repo \
  --disabled \
  --json
```

`--trigger` 接受预设如 `hourly`、`daily`、`weekdays` 和 `weekly`，加上 cron 表达式或从 `FREQ=HOURLY|DAILY|WEEKLY`、`BYDAY`（仅 weekly）、`BYHOUR`（daily 和 weekly）和 `BYMINUTE` 构建的 RRULE 字符串。其他 RRULE 部分（如 `INTERVAL` 或 `COUNT`）被拒绝。当计划应遵循特定 IANA 时区而非运行时默认值时使用 `--timezone <tz>`。没有预设标签的多天规则（如 Tuesday/Thursday/Saturday）在桌面 UI 中显示为其存储的计划。

## Choose where runs happen

当每次运行应在仓库中创建或选择工作时使用 `--repo <selector>`。当自动化应在现有 Orca worktree 或文件夹工作区内运行时改用 `--workspace <selector>`：

```bash
orca automations create \
  --name "Nightly status" \
  --trigger "0 18 * * 1-5" \
  --prompt "Summarize today's changes" \
  --provider claude \
  --workspace active \
  --disabled
```

当你省略两个目标标志时，Orca 在可能时从当前 shell 目录解析外围 worktree。

当计划运行在 Orca 服务器上现有工作区中发生时，Orca 将自动化的提示键入启动后读取它的代理（Aider、Goose、Amp 等）——一旦它们就绪而非让它们空闲。在命令行上接收提示的代理（如 Claude 和 Codex）在启动时接收它。

## Precheck before a scheduled run

使用 `--precheck <command>` 仅在计划运行前运行 shell 命令。退出码 `0` 继续；任何其他退出、错误或超时跳过运行。用 `--precheck-timeout <seconds>` 设置时限（默认 `60`）。跳过出现在 Orca 运行历史和 `orca automations runs --id <automationId> --json` 中，状态为 `skipped_precheck`。

```bash
orca automations create \
  --name "PR review" \
  --trigger hourly \
  --precheck "gh pr list --json number -q .[0].number" \
  --prompt "Review requested PRs" \
  --provider codex \
  --repo my-repo \
  --disabled \
  --json
```

## Project host / setup targets

当自动化应在特定项目主机设置上运行而不仅是 `--repo` / `--workspace` 时：

```bash
orca automations create \
  --name "Remote triage" \
  --trigger daily \
  --time 09:00 \
  --prompt "Triage open issues" \
  --provider claude \
  --project <projectId> \
  --host <host> \
  --disabled \
  --json
```

`--project` 接受来自 `orca project list` 的项目 id 或显示名称。`--host` 接受 `local`、`ssh:<target-id>`、`runtime:<environment-id>`，或来自 `orca host list` 的裸名称——当项目仅在一个主机上设置时可以完全省略（Orca 使用那一个）。当项目在多个主机上设置时，错误命名每个主机和选择它的标志。

当你已有 setup id 时使用 `--project-host-setup <id>`。可选的 `--source-context '<json>'` 将 task/provider 数据固定到主机/账户（编辑时传 `null` 清除）。

## Manage automations across hosts

桌面 **Automations** 页面从此电脑和已连接的受支持 Orca 主机加载计划到一个表中。**Host** 列显示每个自动化任务存储和调度在哪里；使用 **Filters → Host** 显示一个或多个主机，或返回 **All hosts**。

当你在桌面 UI 中创建自动化任务时，**Create on** 在你选择项目之前选择其主机。项目选择器然后显示该目标上可用的项目。需要较新 Orca 服务器的已连接主机保持可见但禁用（带 **Update server** 消息）而非从选择器中消失。

## Missed-run grace

```bash
orca automations edit <automationId> --missed-run-grace-minutes 30 --json
```

## Reuse an existing automation session

对于目标为现有 worktree 的自动化任务，当后续运行应在之前的活跃自动化终端中继续（而非每次从空白终端开始）时添加 `--reuse-session`：

```bash
orca automations create \
  --name "Inbox digest" \
  --trigger hourly \
  --prompt "Summarize unread mail" \
  --provider codex \
  --workspace active \
  --reuse-session \
  --disabled
```

使用 `orca automations edit <automationId> --fresh-session --json` 将自动化任务切回每次运行使用新终端。

## Extra agent arguments

为一个自动化任务添加参数到代理命令（例如不同的模型）：

```bash
orca automations create \
  --name "Docs pass" \
  --trigger daily \
  --prompt "Tidy the docs" \
  --provider claude \
  --extra-agent-args="--model opus --add-dir docs" \
  --disabled
```

在桌面自动化编辑器中，相同字段是 **Advanced → Extra agent arguments**。每次新运行时，Orca 从主机对该代理的默认 Arguments 开始并追加 extras。Extras 中的模型或 effort 选项替换默认值中的。用 `=` 传递值因为它以 `--` 开头。

保存的 extras 在每个主机上使用相同的引号（包括 Windows）：将包含空格的值用单引号或双引号包裹，使用单引号保留路径中的反斜杠（如 `--add-dir 'C:\work\my docs'`）。Orca 将它们作为字面参数传递；shell 命令和扩展不受支持。

Extras 仅接受模型和 effort 选项，加上 Claude 的 `--add-dir` 和 Copilot 的 `--context`（`default` 或 `long_context`），适用于 Antigravity、Claude、Codex、CodeBuddy、Copilot、Cursor、Grok、OMP 和 Pi。对于 Pi，使用 `--model` 和 `--thinking`；默认 `--provider` 保留并限定模型范围。权限、配置、提示和会话选项被拒绝。Extras 要求每次运行使用新会话，所以不能与 `--reuse-session` 组合。使用 `orca automations edit <automationId> --extra-agent-args=` 清除它们。

## Review and enable

在启用前列出和检查自动化任务：

```bash
orca automations list --json
orca automations show <automationId> --json
orca automations edit <automationId> --enabled --json
```

在桌面自动化列表中，有很多计划时使用搜索字段按 **name**、**project** 或 **prompt** 文本过滤。驻留在 SSH 主机上的外部自动化任务在该主机断开时仍作为可管理的 jobs 出现（包括删除）——你不需要活跃 SSH 会话仅为了移除计划。

使用 **Filters** 按 **Host**、**Enabled** 或 **Paused** 状态、上次运行结果（**Failed**、**Succeeded** 或 **Never ran**），或一个或多个 **Agents** 缩小列表范围。列表较长时在代理子菜单中搜索；活跃过滤器作为可移除的药丸出现在表格上方。表格显示主机、上次运行结果和每个自动化任务的相对时间。点击 **Name** 或 **Last run** 列排序；name 按字母排序，last run 默认最新优先。

当自动化任务列表打开时，在搜索字段中输入并按 **ArrowUp** 或 **ArrowDown** 在可见匹配行中移动选择。列表将选中行保持在视图中；修改或组合输入保持其正常光标行为。

键盘导航也跨自动化详情工作：按 **Enter** 打开选中的自动化任务或运行，**ArrowUp** / **ArrowDown** 在运行历史中移动，**ArrowLeft** / **ArrowRight** 在 Overview 和 Runs 之间切换，**Escape** 从详情视图返回列表。在单个运行页面上，使用较旧和较新的运行箭头或 **J** / **K** 在运行之间移动。

使用 `edit` 更改名称、提示、provider、目标、计划或启用状态。`remove` 删除自动化任务及其运行历史。

## Run on demand

创建自动化任务后，手动触发它检查提示和目标（在等待下一个计划时间之前）：

Orca 中的 **Run now** 和 `orca automations run` 故意绕过 precheck，所以你可以测试自动化任务或覆盖其计划条件。

```bash
orca automations run <automationId> --json
orca automations runs --id <automationId> --json
```

如果运行在打开工作区或重连到目标之前失败，在 Orca 中打开该运行并点击 **Rerun** 为同一自动化任务排队新的手动运行。

## Next steps

- [Orca CLI overview](/docs/cli/overview) — 查看 worktrees、终端和浏览器控制的其余 CLI 界面。
- [Skills registry & MCP](/docs/cli/skills) — 安装 Orca CLI skill 使代理可以调用相同命令。