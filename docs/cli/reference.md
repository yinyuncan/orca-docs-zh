# Orca CLI reference

Source: https://orca.dev/docs/cli/reference

`orca` CLI 与运行中的 Orca 运行时通信。当 shell 脚本或代理需要检查 worktrees、启动终端、打开文件、自动化内置浏览器或将进度报告回 Orca 时使用它。

## Verify the runtime

在 [Settings → General → Orca CLI](/docs/settings/reference) 下注册 CLI，然后检查它是否能到达 Orca。

> **On Linux the command is orca-ide：** GNOME Orca（大多数 GNOME 桌面附带的屏幕阅读器）已经拥有 `/usr/bin/orca`，
>   所以 Orca 的 Linux CLI 安装为 `orca-ide`。不要用 `command -v orca` 检查：它在 GNOME 桌面上成功并解析到屏幕阅读器而非 Orca。本页全程写 `orca`——在 Linux 上读作 `orca-ide`。参见 [Install → Linux](/docs/start/install#linux)。

在 macOS 和 Windows 上：

```bash
command -v orca
orca status --json
```

在 Linux 上：

```bash
command -v orca-ide
orca-ide status --json
```

如果 Orca 尚未运行：

```bash
orca open --json
orca status --json
```

`orca open` 启动 Orca 而不从你使用的应用夺走键盘焦点。如果 Orca 窗口已打开则不执行任何操作。

当另一个工具解析结果时使用 `--json`。人类可读输出用于快速终端检查。

## Selectors

大多数命令接受选择器而非要求长 ID：

```bash
orca repo show --repo id:<repoId> --json
orca worktree show --worktree active --json
orca worktree show --worktree path:/abs/path/to/worktree --json
orca worktree show --worktree branch:feature-name --json
orca worktree show --worktree issue:123 --json
```

`active` 和 `current` 从 shell 的当前目录或终端上下文解析到外围的 Orca 托管 worktree。在可能在目标 worktree 外部运行的脚本中使用显式选择器。对于远程运行时，优先使用完整的服务端选择器（如 `id:<repoId>::<absolute-worktree-path>` 或 `path:<absolute-server-path>`），因为本地 shell 的当前目录可能不存在于运行时主机上。

## Choose a host

列出当前 Orca 主机可以定位的每台机器及其选择器：

```bash
orca host list --json
```

结果包含此机器、其注册的 [SSH targets](/docs/remote/ssh) 和已配对的 [Remote Orca Servers](/docs/remote/servers)。使用 `--host local` 为此机器，`--host ssh:<target-id>` 为 SSH 目标，`--environment <server-name>` 为已配对服务器。SSH 行在目标连接后包含检测到的远程平台（`linux`、`darwin` 或 `win32`）；较旧或断开的目标报告 `platform unknown`。它们还包含 `connected` 和（已知时）SSH 生命周期 `connectionStatus`。如果你将机器名放在错误的选择器上，Orca 报告匹配的机器和应使用的标志而非返回空结果。

默认情况下，`orca host list` 读取已保存的配对而不联系那些桌面。运行 `orca host list --include-wsl` 将已配对 Windows 服务器的 WSL 主机列为名为 `<distro> on <server>` 的 `wsl` 行。用该行打印的选择器定位一个：`--environment relayed-wsl:<server-id>:<host-id>`——调用到达该服务器，由它中继到其 WSL 主机，与桌面应用打开它的方式相同。`orca host list --include-wsl` 只读取每个服务器的主机列表，所以它从不启动停止的 distro。行的 `state` 是 `ready`、`idle`、`stopped`、`needs-update` 或 `unavailable`。`idle` 主机因空闲而被停止，命名它的命令会唤醒它。`orca status --environment relayed-wsl:…` 只读取状态，所以它把 idle 主机报告为 idle 或 stopped 并让它保持睡眠。在 shell 中设置 `ORCA_ENVIRONMENT=relayed-wsl:…` 为该 shell 中运行的每个 `orca` 命令命名该主机，因此每个命令在主机 idle 时唤醒它。改为在应到达它的命令上传递 `--environment`。只有 WSL 主机运行在其上的计算机才能启动它，所以对停止的主机的调用以要启动它的计算机的名称失败。`relayedWslUnknown` 命名 WSL 主机因不可达而未能读取的服务器。打开桌面窗口的命令（如 `orca worktree activate`）拒绝中继的 WSL 主机。

`--host` 也接受 `name` 列中显示的裸名称——两个轴上都是如此——`--host trader-local` 到达与 `--host ssh:ssh-1783599077486-fyasux` 相同的机器。名称仅在唯一时解析：被两个 SSH 目标、两个已配对服务器或各一个持有的名称被拒绝，错误交回每个候选的 id 形式——SSH 目标的 `--host ssh:<target-id>` 和已配对服务器的 `--host runtime:<environment-id>`。使用那些来解决（因为 `--environment <server-name>` 无法分隔共享名称的两个服务器）。

用 `orca host list` 打印的 id 移除已保存的 SSH 目标：

```bash
orca host rm --host ssh:<target-id> --json
```

它以与 Settings 相同的方式移除目标（所以被动 `~/.ssh/config` 导入不在下次启动时添加回别名）。它仅接受 `ssh:<target-id>` 形式而非裸名称（因为它删除数据）。拒绝 `--host local`、已配对服务器（使用 `orca environment rm`）和此 Orca 主机没有的 id。

## Runtime commands

```bash
orca open --json
orca status --json
orca serve --port 6768 --bind 100.64.1.20 --pairing-address 100.64.1.20 --json
orca serve --supervise --json
orca serve service install --port 6768 --dry-run
orca serve service status --json
orca serve service uninstall --json
orca serve restore resume --json
```

`orca serve` 在前台启动运行时服务器而不打开桌面窗口。用于 [Remote Orca Servers](/docs/remote/servers) 或无头环境，用 `Ctrl-C` 停止。它接受来自 localhost、LAN 和 Tailscale 地址的客户端；添加 `--allow-public` 也接受公共互联网地址。使用 `--bind <literal-ip>` 选择监听接口；`--pairing-address` 更改向客户端广告的地址。

`orca serve --supervise` 用于服务管理器：服务器以递增延迟重启自身而非在停止时退出、在更新替换应用时等待，并在重复失败后放弃。`orca serve service install` 写入每用户 LaunchAgent（macOS）或 systemd user unit（Linux）为此 profile 运行 `orca serve --supervise --no-pairing`；`orca serve service status` 报告是否在运行，`orca serve service uninstall` 停止并移除它。`orca serve restore resume` 清除自动终端恢复的暂停并列出较旧客户端请求的恢复。这些在 Windows 上尚不可用，服务和监督命令需要机器上安装的 Orca 应用。参见 [Remote Orca Servers → `orca serve` as a service](/docs/remote/servers#orca-serve-as-a-service)。

## Repos

```bash
orca repo list --json
orca repo add --path /abs/path/to/repo --json
orca repo add --path /abs/path/to/folder --kind folder --json
orca repo show --repo id:<repoId> --json
orca repo set-base-ref --repo id:<repoId> --ref origin/main --json
orca repo search-refs --repo id:<repoId> --query main --limit 10 --json
orca repo hide --repo id:<repoId> --json
orca repo unhide --repo id:<repoId> --json
```

在创建大量 worktrees 之前设置 repo base ref，使新任务默认从正确的位置分支。

`repo hide` 将项目从侧边栏、项目选择器和工作区切换器中取出而不停止任何东西：其终端、代理和自动化任务继续运行，`repo list` 仍列出它（带 `hiddenAt`），命名它的命令继续工作。隐藏适用于一个主机上的项目副本；在多个主机上设置时添加 `--host <host>` 选择哪个副本。在已配对 Orca 服务器上该设置存在于该服务器上（所以在那里隐藏项目为每个连接的人隐藏）。`repo unhide`，或侧边栏底部的 Hidden projects 列表，重新显示它。

`repo add` 默认 `--kind git`。使用 `--kind folder` 将普通目录（包括包含独立 Git 仓库的 repo-tool root）作为文件夹工作区打开（无 Git worktrees 或 source control）。与 `--environment` 一起使用时在该 Orca 服务器上使用绝对路径。

## Session search

从 shell 搜索选定 Orca 主机上已索引的代理转录：

```bash
orca search "rate limit" --scope conversation --limit 20 --json
orca search "migration" --agent codex --since 2026-08-01T00:00:00Z --sort newest --json
orca search --index-status --json
```

多词查询加引号或传入 `--query "<text>"`。`--scope conversation` 和 `--scope all`（默认）搜索用户和助手回合（排除工具输出）。`--fresh` 在搜索前刷新索引；`--limit`、`--cursor`、`--agent`、`--path`、`--since`（带偏移的 ISO 8601 时间戳）和 `--sort relevance|newest` 缩小或分页结果。`--index-status` 报告索引状态而不运行查询。搜索针对一个主机——默认此机器，或通过 `--environment <selector>` 的已配对服务器。

## Worktrees

```bash
orca worktree list --repo id:<repoId> --json
orca worktree ps --json
orca worktree current --json
orca worktree show --worktree active --json
orca worktree create --repo id:<repoId> --name fix-login --json
orca worktree create --name child-task --agent codex --prompt "Investigate the flaky login test" --json
orca worktree set --worktree active --comment "reproduced failure; testing token refresh fix" --json
orca worktree set --worktree active --workspace-status in-review --unread --json
orca worktree rm --worktree id:<worktreeId> --force --json
```

当 `worktree create` 从 Orca 托管的 worktree 内运行时，Orca 在能推断关系时将新 worktree 记录为子级。传入 `--parent-worktree active` 显式指定，或在新工作独立时传入 `--no-parent`。

传入 `--branch DAT-111-fix-login` 自己命名 Git 分支而非应用配置的分支前缀。`--name` 仍设置工作区名称，`--base-branch` 设置起始 ref。如果该分支已存在且无法复用，或工作区路径已被占用，Orca 为两者追加数字后缀（与 new-workspace composer 中一样），所以 `--name task --branch exact` 可以产生分支 `exact-2`（即使 `exact` 空闲）。

`worktree set --unread` 在侧边栏的工作区上放置未读点（与代理完成时 Orca 显示的相同）；`--read` 清除它。

`worktree rm` 在 Orca 因 Git 在其路径列出 checkout 或无法检查而保留工作区时退出 1；`--json` 仍报告 `removed: false` 带 `replacementCheckoutAtPath: true`。

`worktree rm` 也从其移除的工作区内的终端或代理会话工作。Orca 先运行其检查（archive hook、未提交的更改），回答 `removing: true` 和 `stopsCaller: true`，然后才停止该工作区的终端和代理会话（包括调用者）并移除它。来自这些检查的拒绝仍到达调用者且什么都不被停止。回答后的失败（如不带 `--force` 无法停止的终端、Git 拒绝删除，或 companion 清理错误）仅到达 Orca 日志且可能留下工作区在原位或部分移除。太旧无法先回答的 Orca 改为拒绝且不移除任何东西。

Agent startup flags：

```bash
orca worktree create --name review-api --agent claude --setup run --json
orca worktree create --name quick-check --agent codex --prompt "Summarize the diff" --setup skip --json
orca worktree create --name hidden-setup --setup inherit --json
```

`--agent` 在第一个终端中启动选定的代理。`--prompt` 向该代理发送初始工作。`--setup run|skip|inherit` 控制 repo setup hooks；`inherit` 遵循 repo 策略。

使用现有工作区元数据链接 issues 和 reviews：

```bash
orca worktree create --repo id:<repoId> --name review-task --pr 123 --json
orca worktree create --repo id:<repoId> --name gitlab-task --gitlab-issue 42 --gitlab-mr 77 --json
orca worktree set --worktree active --gitlab-issue '#42' --gitlab-mr '!77' --json
orca worktree set --worktree active --gitlab-issue https://gitlab.example.com/group/project/-/work_items/42 --json
orca worktree set --worktree active --pr null --gitlab-mr null --json
```

`--pr` 是 GitHub pull request 编号。`--gitlab-issue` 接受 issue 编号或 `#42`；`--gitlab-mr` 接受 merge request 编号或 `!77`。编号必须是正安全整数。GitLab 标志也接受 HTTP(S) issue 或 merge request URL（包括自托管实例和嵌套分组）。URL 的主机和项目必须匹配工作区存储的 GitLab source context 或仓库存储的 remote。如果该身份缺失或不同，命令在更新元数据之前失败。URL 不能选择另一个项目、更改 checkout 或获取 review 分支。

省略标志使其链接保持不变。在 `set` 上字面 `null` 仅清除命名的链接；`create` 拒绝 `null`。每个 provider 有单独的字段（所以设置 GitLab issue 或 merge request 保留 GitHub 和 Linear 链接）。

基于文件夹的仓库可以通过这些命令存储数字链接，但编号不提供 provider 主机或项目。没有现有 source context 或存储的 remote 时，粘贴的 GitLab URL 被拒绝且 provider 详情或可点击链接可能不可用。这些标志使用运行时已支持的字段；早于某字段的较旧运行时可能忽略它（写入较旧主机后检查 `worktree show --json`）。

### Workspace cleanup

```bash
orca workspace cleanup preview --json
orca workspace cleanup run --json
orca workspace cleanup report --json
```

`preview` 显示你的清理规则现在会移除什么以及每个其他工作区为什么保留。`run` 立即应用规则：每个工作区在移除前再次检查且不强制任何东西。`report` 列出近期运行和下次到期时间。没有规则开启时什么都不移除。**Delete Orca chats when a workspace is deleted**（Settings > Agents，新安装默认开启）开启时，`run` 也从不再存在的工作区删除 Orca 聊天；**Delete Claude Code and Codex history when a workspace is deleted** 对这些代理的转录做同样的事。规则是 opt-in 的且在 Orca 设置中设置——这些命令永不更改它们；启用前参见 [Automatic workspace cleanup](/docs/model/worktrees#automatic-workspace-cleanup)。添加 `--environment <id>` 在已配对服务器上运行。

## Ports

```bash
orca ports --json
orca ports --worktree branch:feature/login --json
orca ports --all
```

`ports` 从工作区运行的主机列出 Orca 绑定到工作区的监听端口。默认为包含当前目录的工作区。每行有 `port`、`pid`、`processName`、`connectHost`、`protocol`、Orca 如何匹配它（`owner.confidence`：`cwd` 或 `command`），以及开发服务器在 Orca 终端中打印时的 `advertisedUrl`。`--all` 列出该主机上的每个监听器。原生文件夹工作区需要 `--all`（因为 Orca 不绑定端口到它们）。如果设置了 `unavailableReason`，扫描无法在该主机上运行；从桌面直接打开的 SSH 工作区目前报告此项，而托管 Orca 服务器上的工作区在该服务器上扫描。

## References

工作区可以链接多个 reviews 和 issues（包括其仓库外部的源）。

```bash
orca reference list --worktree name:api --json
orca reference add https://github.com/acme/api/pull/5123 https://linear.app/acme/issue/STA-1234 --worktree name:api --json
orca reference remove https://github.com/acme/api/pull/5123 --worktree name:api --json
orca reference remove --key '<key-from-list>' --worktree name:api --json
orca worktree create --name fix --reference https://github.com/acme/api/pull/5123 --reference https://linear.app/acme/issue/STA-1234 --json
orca reference find STA-1234 --json
```

- **Writes：** 仅完整 URL；无自定义简写。`remove --key` 支持没有 URL 的较旧条目。源未知的旧链接无法匹配精确 URL；存储时原生 issue keys 可搜索。重复添加和缺失移除是 no-ops。无关链接和当前选择被保留。没有安全增量合并的较旧主机拒绝写入。
- **Create：** 重复 `--reference`；与 `--pr`、`--issue`、`--linear-issue`、`--gitlab-issue` 和 `--gitlab-mr` 不兼容。References 在 setup 或代理启动之前持久化。
- **Find：** 完整 URL 或原生 issue key；裸编号被拒绝。Keys 搜索所有匹配的源。读取存储的元数据（无 provider 请求或对话搜索）。对话文本使用 `orca search`。
- **Scope：** `--worktree` 选择 worktree 或文件夹工作区。Find 也接受 `--repo`，加上 `--include-archived` 和 `--limit`（默认 50 个工作区）。`truncated: true` 意味着更多匹配。远程选择器引用执行主机；`current` 仅本地。
- **Output：** list 返回带不透明 `key` 和 `selected` 的 `references`；writes 还返回 `changes`。Worktree show/list/ps 保留 `linkedItems`。Find 返回工作区匹配和代理（带 `linked`、`liveness`，以及可用的 `terminal`/`mailbox` 地址）。`linked: false` 意味着所有权未知；共享工作区不足以作为证据。

从 `find` 选择代理，然后使用其精确地址：

```bash
orca orchestration send --to '<terminal-from-find>' --subject 'Status' --body 'Status?' --type question
orca orchestration send --to '<mailbox-from-find>' --subject 'Status' --body 'Status?' --type question
```

Mailboxes 是 `dispatch:<id>` 或 `orca_session_id:<id>`；`run:<id>` 寻址协调器。Find 永不发送消息或分配所有权。从 shell 添加 references 不将 shell 与代理关联。

## Terminals

```bash
orca terminal list --worktree active --json
orca terminal show --terminal <handle> --json
orca terminal read --terminal <handle> --json
orca terminal read --terminal <handle> --screen --json
orca terminal read --terminal <handle> --cursor <cursor> --limit 1000 --json
orca terminal send --terminal <handle> --text "npm test" --enter --json
orca terminal wait --terminal <handle> --for tui-idle --timeout-ms 300000 --json
orca terminal create --worktree active --title "tests" --command "npm test" --json
orca terminal split --terminal <handle> --direction horizontal --command "npm run dev" --json
orca terminal rename --terminal <handle> --title "runner" --json
orca terminal set-pane-title --terminal <handle> --title "reviewer" --json
orca terminal switch --terminal <handle> --json
orca terminal close --terminal <handle> --json
orca terminal close --worktree active --all --json
```

省略 `--terminal` 以定位当前 worktree 中的活跃终端。不确定终端在等什么时先读取再发送。

Close 作为移除终端的一部分停止进程。使用 `--terminal <handle>` 为单个终端，或 `--worktree <selector> --all` 持久关闭该工作区中的每个终端（包括其保存的布局和代理恢复记录）。当那些终端应该以后恢复时使用工作区 Sleep。如果执行主机无法确认每个 PTY 停止，批量 close 返回失败的 `unverifiable` 结果而非声称进程已退出。`terminal stop` 仅为与较旧工具的兼容性保留。

> **Terminal handles：** Terminal handles 是运行时范围的。如果 Orca 重启或命令报告过期的 terminal
>   handle，运行 `orca terminal list --json` 并重新获取 handle。

`terminal list` 在 Orca 能验证时报告每个终端的 `executionHostId`，加上带覆盖和省略主机 ID 的结果级 `hostScope`。将缺失的主机身份或范围视为**不可验证**而非本地。缺失的终端仅在其执行主机列在 `hostScope.hostIds` 中时才是退出的证据。

默认情况下 `terminal read` 返回累积的输出流（终端转义已剥离）。重绘行的程序因此可能显示为堆叠片段。需要当前渲染帧时使用 `--screen`；响应的 `source` 标识 `stream`、`screen` 或 `screen-unavailable`。Screen reads 没有历史可分页，所以 `--screen` 和 `--cursor` 互斥。

对于长输出使用 cursor reads。从一次 stream read 保存 `nextCursor`，然后用 `--cursor` 传回仅获取新输出。

## Installed agents

```bash
orca agent installed --json
orca agent installed --worktree active
```

列出 Orca 在主机上检测到的可以启动的代理 CLI：Settings → Agents 中关闭的被排除，在那里用自定义命令设置的被包含。每个 `id` 是 `--agent` 在 `orca agent launch` 和 `orca worktree create` 中接受的值，`default` 标记默认代理。运行中的代理使用 `agent list`。`--worktree` 检查该工作区运行代理的位置（如其 SSH 主机或 WSL distro）；停止的 WSL distro 不被启动来检查。

## Launch an agent in an existing workspace

```bash
orca agent launch --agent codex --json
orca agent launch --agent codex --model <model-id> --effort high --prompt "Write the design doc" --json
orca agent launch --agent claude --worktree path:/projects/myapp --focus --json
```

`agent launch` 以与新代理标签页相同的方式启动代理：当你的 [Chat UI](/docs/agents/native-chat) 设置开启且代理和主机支持时作为结构化聊天，否则作为终端。结果说明打开了哪个界面（`outcome.kind`）及原因。`--worktree` 默认为包含当前目录的 worktree 或文件夹工作区；全新 checkout 使用 `orca worktree create --agent`。`--model` 和 `--effort`（需要 `--model`）适用于任一界面，标签页打开时不窃取焦点除非传入 `--focus`。如果启动回复丢失，从同一目录在同一主机上用 `--retry-launch <operationId>` 重新发出相同命令而非启动第二个代理。

## Agents by ID

```bash
orca agent list --json
orca agent show orca_session_id:3540ecf3-47c3-4876-b825-81bf5d6b3595 --json
orca agent read orca_session_id:3540ecf3-47c3-4876-b825-81bf5d6b3595 --limit 10
orca agent read orca_session_id:3540ecf3-47c3-4876-b825-81bf5d6b3595 --json
orca agent send orca_session_id:3540ecf3-47c3-4876-b825-81bf5d6b3595 "Run the tests again" --json
orca agent wait 0d6f3f0e-6b0d-4b8e-9d4c-3f2a1b0c9d8e --timeout 300 --json
```

每个代理（聊天或终端）有 Orca session ID（`orca_session_id:<id>`），即 Copy Orca Session ID 复制的内容。`agent list` 列出此主机工作区中的代理及其 IDs；终端代理在首次向 Orca 报告前不显示。聊天跨 `/clear` 保留其 ID；终端代理获得新的。IDs 属于运行代理的主机：其他主机上的代理不被列出（输出用 `--environment` 命名那些主机）。完成的终端代理在休眠时保持列为 `done`（即使 Orca 重启后），除非它被重新打开并在做任何新事情前再次休眠。回合中途休眠的代理不被列出。重新打开后，终端代理仅在向 Orca 报告后重新出现（对 Codex 在其下一个回合）。`agent read` 在所有这些情况下仍读取它。`agent show` 显示已列出的休眠代理的最后状态和工作区重新打开时唤醒的位置。

`agent read` 读取对话而非屏幕：聊天的历史，或终端代理自身的转录。代理不必在运行且读取永不启动它。终端代理在 Orca 知道其转录位置时可读（它是打开的，或在休眠的工作区中；Windows 上休眠的 WSL 代理仅在其标签页被重新打开后）。读取可以以状态开始（`--json` 中的 `state`）为其自身历史记录的最新回合：`working` 意味着该历史显示未完成的回合（所以其回复可能还不在），`done` 意味着回合以其回复在读中结束。中途退出的终端代理可能保持读取 `working`；检查 `orca agent show`。无状态意味着未知（永非 done）。`agent list` 和 `agent show` 报告 Orca 已知的最后状态（可能不同）。要发送 Orca mail 给代理，使用 `orca orchestration send` 加其 terminal handle（终端代理）或 `orca_session_id:<id>`（聊天），而非 `orca terminal send`；休眠的终端代理不能被发消息（先重新打开其工作区）。

`agent send` 向代理运行的主机上的聊天代理发送消息（已配对主机添加 `--environment <host>`）。忙碌的聊天将其排在当前回合之后；`--now` 改为引导运行中的回合。它报告消息被接受（意味着聊天 took 了它，而非代理读取或回答了它），并打印请求 ID。终端代理被拒绝。如果回复丢失，用 `--retry-request <request-id>` 重新运行精确命令：它仅重放该发送（永不发送两次），在主机不再保留其收据时被拒绝（通常最多约 30 天，同一主机且来自同一调用者）。

`agent wait <request-id>` 等待（最多 `--timeout` 秒——默认 60，最多 600）取了该消息的回合（与发送在同一主机上）。`done` 意味着该回合结束（带其结果）；仅 `success` 意味着它回答了，`shared` 意味着消息加入了另一条消息打开的回合。`timed_out` 意味着仍在排队或运行；`unproven` 意味着 Orca 无法判断哪个回合处理了它；`fenced` 意味着聊天的对话被替换；`refused` 意味着代理在任何回合前拒绝了它。仅 `done` 退出 0，`timed_out` 退出 2，其他退出 1。

## Bots

Bot 命令针对当前运行时选择的主机运行。参见 [Bots quickstart](/docs/bots) 了解应用流程。

```bash
orca bot list --json
orca bot set --bot <name> --model <provider/model-id> --effort high --json
orca bot chats --bot <name> --json
orca bot chats open <chat-id> --bot <name> --json
```

`orca bot set` 更改现有 bot 的模型、推理 effort 或两者。省略标志保持其当前值；传入 `--model`、`--effort` 或两者。在将 bot 设置同步到打开聊天的主机上，使用 bot 默认值的聊天在其下一个回合获取更改。

## Chats

```bash
orca chat rename --session <sessionId> --name "Release notes" --json
orca chat rename --name "Migrate auth"
```

重命名聊天标签页（与手动重命名相同）。`--session` 接受 `orca agent launch` 打印的 `sessionId`。在聊天内运行时默认为该聊天；与 `--environment` 一起时必填。

## Files

```bash
orca file open src/App.tsx --worktree active --json
orca file open src/App.tsx --line 42 --column 7 --worktree active --focus --json
orca file diff src/App.tsx --staged --worktree active --json
orca file open-changed --mode both --worktree active --json
```

路径相对于选定的 worktree；前导 `./` 从当前目录本地解析。`--line` 和 `--column` 是 1-based；column 需要 line。位置在选择文件时应用，或 `--focus` 立即应用。Markdown 切换到 source view 用于定位。较旧主机打开文件不定位。`open-changed` 读取 git status 并以 edit、diff 或两种模式打开更改的文件。标签页打开而不改变你正在看的内容；传入 `--focus` 被带到它们那里。

## Built-in browser

浏览器命令控制 Orca 为选定 worktree 嵌入的浏览器标签页。它们不控制 Chrome、Safari 或 Orca 桌面 UI。聊天代理的无目标命令在 Orca 能解析时使用其聊天工作区（即使代理在该文件夹外运行）。如果工作区无法解析，传入 `--worktree` 或从预期工作区文件夹运行；作用于现有页面的命令可以改用 `--page` 加来自 `orca tab list --json` 的 ID。

使用 snapshot -> act -> snapshot 循环：

```bash
orca goto --url http://localhost:3000 --worktree active --json
orca snapshot --worktree active --json
orca click --element @e3 --worktree active --json
orca fill --element @e1 --value "user@example.com" --worktree active --json
orca wait --text "Welcome" --worktree active --json
orca screenshot --worktree active --json
```

Refs（如 `@e3`）来自 `snapshot`。在导航、标签页切换、改变页面的点击和任何过期 ref 错误后重新 snapshot。对于支持的页面操作，添加 `--expect-url <absolute-url>` 在页面移动到另一个 URL 时拒绝操作。比较包括路径、查询、片段和尾部斜杠。这是 URL 前置条件（非锁或页面身份证明）；不检查 iframe 内容。无法强制它的较旧主机拒绝该标志。

`snapshot --interactive` 仅列出控件和链接，`--delta` 仅返回自上次 `--delta` snapshot 以来变化的内容，`--selector <css>` 或 `--depth <n>` 缩小树。`screenshot` 和 `full-screenshot` 将图像保存在 CLI 运行的位置并打印其路径；`screenshot` 在 Orca 桌面浏览器中是 CSS pixels。

Tab and capture commands：

```bash
orca tab list --worktree active --json
orca tab create --url http://localhost:3000 --worktree active --json
orca tab switch --index 1 --worktree active --json
orca capture start --worktree active --json
orca console --limit 50 --worktree active --json
orca network --limit 50 --worktree active --json
orca full-screenshot --worktree active --json
orca pdf --worktree active --json
```

仅对尚无类型化 Orca 命令的浏览器操作使用 `orca exec --command "<agent-browser command>" --json`。

Browser device emulation：

```bash
orca set device --name "iPhone 12" --worktree active --json
orca screenshot --worktree active --json
```

## Desktop computer use

使用 `orca computer` 控制内置浏览器外的原生桌面应用：

```bash
orca computer permissions --json
orca computer list-apps --json
orca computer launch-app Safari --json
orca computer get-app-state --app com.apple.Safari --json
orca computer click --app com.apple.Safari --element-index 12 --json
orca computer paste-text --app com.apple.Safari --text "hello" --json
```

参见 [Computer use](/docs/cli/computer-use) 获取完整工作流和权限设置。

## Mobile emulator

移动端模拟器命令通过 Orca 的 worktree 范围桥接控制 iOS Simulator 设备。当代理从 Orca 内部操作时使用它们（替代原始 `serve-sim` 或 `simctl`），使生命周期和活跃设备状态附加到当前 worktree。

```bash
orca emulator list --worktree active --json
orca emulator attach "<device-name-or-udid>" --worktree active --json
orca emulator tap 0.5 0.7 --worktree active --json
orca emulator type "hello" --worktree active --json
orca emulator gesture '[{"type":"begin","x":0.5,"y":0.8},{"type":"move","x":0.5,"y":0.4},{"type":"end","x":0.5,"y":0.2}]' --worktree active --json
orca emulator button home --worktree active --json
orca emulator rotate landscape_left --worktree active --json
orca emulator exec --command "tap 0.5 0.7" --worktree active --json
orca emulator kill --worktree active --json
orca emulator shutdown --worktree active --json
```

坐标从 `0` 到 `1` 归一化。单次点击优先使用 `tap`，拖拽或多步触摸输入使用 `gesture`。脚本必须针对特定模拟器（而非 worktree 的活跃模拟器）时传入 `--device <udid-or-name>` 或 `--emulator <id>`。

## Linear

`orca linear` 界面是代理通过 `orca-linear` skill 使用的（旧安装名 `linear-tickets` 仍工作）。优先使用 `--json`。链接的 worktrees 用 `--current` 解析。

### Connect

每个 Orca 主机保留其自身的 Linear 连接。对于已配对服务器，在 Orca 中 Settings > Integrations > Linear 添加（Host 菜单中选择该服务器）。或从已配对服务器、无头服务器或 recipe VM 的自身 shell 用 stdin 上的 API key 连接：

```bash
printf %s "$LINEAR_API_KEY" | orca linear connect
printf %s "$LINEAR_API_KEY" | orca linear connect --json
# PowerShell
$env:LINEAR_API_KEY | orca linear connect
```

### Read

```bash
orca linear issue --current --full --json
orca linear issue ENG-123 --comments --children --relations --activity --json
orca linear search "auth bug" --workspace all --json
orca linear list --filter assigned --limit 10 --json
orca linear list-issues --team ENG --state started --assignee me --json
orca linear list-issues --query auth --updated-at -P7D --cursor <cursor> --workspace <id> --json
orca linear team list --json
orca linear team states --team ENG --json
orca linear team labels --team ENG --json
orca linear project list --query launch --json
orca linear view list --model issue --json
orca linear view show https://linear.app/acme/view/release-blockers-b2d9e46c90d1 --json
orca linear view issues <view-id|url> --limit 50 --json
orca linear view projects <view-id|url> --json
```

`--full` 展开 comments、children、attachments、relations 和 activity。Section flags（`--comments`、`--children`、`--attachments`、`--relations`、`--activity`）单独工作。

`orca linear view` 读取 Linear custom views。`view show`、`view issues` 和 `view projects` 接受 view UUID、slug 或 `https://linear.app/<org>/view/...` URL；`view issues` 需要 issue view，`view projects` 需要 project view。

### MCP-style write

```bash
# Create or update (omit id/--current to create; requires --team and --title on create)
orca linear save-issue --team ENG --title "Fix auth" --priority high --json
orca linear save-issue ENG-123 --state "In Progress" --assignee me --json
orca linear save-issue --current --project null --due-date null --json

orca linear relation add ENG-1 --related ENG-2 --type blocks --json
orca linear relation remove ENG-1 --related ENG-2 --type related --json
```

`save-issue` 标签**替换**完整标签集（Linear MCP `save_issue` 语义）。字面 `null` 清除 assignee、estimate、due date、project 或 parent。

### Field helpers (still valid)

```bash
orca linear status set --current --to "In Progress" --json
orca linear assignee set --current --me --json
orca linear priority set ENG-123 --to high --json
orca linear estimate set --current --to 3 --json
orca linear due-date set --current --to 2026-08-01 --json
orca linear label add --current --label backend --json
orca linear comment add --current --body "Investigating regression" --json
orca linear comment edit <commentId> --body "Investigating the regression" --json
orca linear comment delete <commentId> --json
orca linear attach --current --url https://example.com/repro --title "Repro" --json
orca linear create --title "Flaky login test" --team ENG --priority high --json
```

`comment edit` 和 `comment delete` 针对精确的 Linear comment ID；`comment rm` 是 delete 的别名。替换文本来自文件或标准输入时对 edit 使用 `--body-file <path|->`。

运行 `orca linear --help` 或 `orca skills get orca-linear` 获取版本匹配的列表。脚本可能在 Orca 链接的 worktree 外部运行时传入显式 issue id（如 `ENG-123`）。

## Skills (local, no runtime required)

列出捆绑指南、打印版本匹配的指南，或在没有桌面 Settings UI 的情况下安装/更新混合 skill 包：

```bash
orca skills list
orca skills get orca-cli
orca skills get orchestration --references
orca skills get orchestration --reference recovery-and-cleanup
orca skills get orchestration --full
orca skills install --skill orca-cli --skill orchestration
orca skills install --all --dry-run
orca skills update --all
```

`install` / `update` 在运行它们的机器上运行 Orca 自身的 skill installer（与应用中的 **Update skills** 相同的规划器）。它们不联系 Orca 运行时也不需要 `npx`。参见 [Orca skills](/docs/cli/skills#keep-skills-up-to-date)。

## Account (host-local runtime)

在运行 Orca 的无头主机上（`orca serve` 或桌面应用），当远程客户端无法使用 **Add account** 时添加托管的 Claude/Codex 账户（远程运行时范围禁用该按钮）：

```bash
orca account list
orca account add                 # Claude by default
orca account add --agent codex
```

`account add` 在主机上**此**终端中运行 `claude login` / `codex login`，然后将捕获的凭据注册到本地运行时。Codex 使用设备授权所以浏览器可以在另一台机器上完成。在拥有账户的机器上运行这些——不通过仅客户端的远程会话。

切换新代理启动时使用哪个已保存账户（任何有已保存账户的 provider：Claude、Codex、OpenCode、Devin、Antigravity）：

```bash
orca account list                                               # ids, emails/labels, and the active one
orca account select --agent claude --account you@example.com    # id, email or label
orca worktree create --name task --agent claude --prompt "..."
orca account select --agent claude --account system             # back to your own sign-in
orca account rm --agent codex --account old@example.com         # forget a saved account
```

选择适用于该 provider 在该主机上启动的每个代理——与状态栏账户菜单相同的开关——而非单个工作区。多个账户共享的 email（两个组织中的一个登录）被拒绝；改为传入 id。Antigravity 没有 `system` 默认值，`account rm` 永不移除系统凭据。

## Artifacts

通过已登录的 Orca 账户发布 HTML 或 Markdown。查看公共链接不需要登录；create/list/update/delete 需要。发布遵循设备上的 **Settings → Artifacts → Allow publishing public artifact links**：新配置文件默认开启，在此默认值之前创建的配置文件保持其之前的设置。只有人可以更改它；没有 CLI 标志授予该门。`list`、`unshare` 和 `delete` 保持可用以便你在关闭发布后审计或撤销链接。

```bash
orca artifacts share ./report.html --json
orca artifacts share ./notes.md --json
orca artifacts update ./notes.md --json
orca artifacts unshare ./notes.md --json
orca artifacts list --json
orca artifacts list --cursor <cursor> --json
orca artifacts delete <id> --json
```

- 接受的文件：`.html`、`.htm`、`.md`、`.markdown`。
- 共享的 artifact 内容限制为每文件 **10 MiB**。
- `share` 将编辑 token 存储在活跃 Orca profile 中且不打印它。`update` / `unshare` 通过最初共享文件的相同本地路径和 profile 解析。
- `list` 是分页的（`nextCursor` → `--cursor`）。`delete` 接受来自 `list` 的 artifact id 且不需要原始文件。
- 相对 HTML assets 不上传——共享自包含 HTML 或绝对 asset URL。
- 被拒绝的 publish/update 以 `artifact_sharing_disabled` 失败；修复 Settings 而非重试。
- 无头 Orca 服务器没有 Orca cloud 登录（artifact 和 skill-sharing 命令以 `sharing_unavailable_on_host` 失败）；从桌面应用分享。
- Desktop：打开本地 HTML 或 Markdown 文件并使用 **Share as artifact**，或从侧边栏 **Artifacts** 页面管理链接。

## Automations, environments, and hooks

Scheduled prompts：

```bash
orca automations list --json
orca automations create --name "Daily review" --trigger daily --time 09:00 --prompt "Review open changes" --provider claude --repo id:<repoId> --extra-agent-args="--model opus" --disabled --json
orca automations run <automationId> --json
```

`--extra-agent-args` 为一个自动化任务的新运行设置模型或 effort 而不更改主机默认值；参见 [Scheduled automations](/docs/cli/automations#extra-agent-arguments)。

Managed SSH servers：

```bash
orca environment list --json
orca environment status --environment <selector> --json
orca environment update --environment <selector> --json
orca environment rollback --environment <selector> --json
orca environment recover --environment <selector> --json
orca environment stop --environment <selector> --yes --json
orca environment forget --environment <selector> --yes --json
```

`--environment` 命名此机器通过 SSH 部署的托管 Orca 服务器（与 **Settings → Managed servers** 相同的操作）；`stop` 退役服务器，`forget` 取消链接主机已消失的服务器。参见 [SSH worktrees → Managed Orca server](/docs/remote/ssh#managed-orca-server)。

Remote runtime environments：

```bash
orca environment add --name work-laptop --pairing-code "orca://pair?code=..." --json
orca environment list --json
orca environment rm --environment <selector> --json
```

Agent status hooks：

```bash
orca agent hooks status --json
orca agent hooks on --json
orca agent hooks off --json
```

## Agent habits

- 自动化和代理调用优先使用 `--json`。
- 选择器优先于解析 UI 标签。
- 发送输入前读取终端状态（除非下一个输入是明显的）。
- 使用 worktree comments 作为进度检查点。参见 [Worktree checkpoints](/docs/cli/worktree-checkpoints)。
- 对于跟踪的多代理调度使用 [Orchestration](/docs/cli/orchestration) 而非临时终端提示。