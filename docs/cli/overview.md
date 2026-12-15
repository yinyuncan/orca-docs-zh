# Orca CLI 概览

Source: https://orca.dev/docs/cli/overview

Orca CLI 是 `orca` 命令行界面，用于从任何 shell 脚本化运行中的 Orca 编辑器。用它来创建和检查 worktrees、驱动代理终端、打开文件和 diff、自动化内置浏览器、运行计划自动化任务、分享 HTML/Markdown artifacts，以及从脚本或 AI 代理控制 Orca 原生工具。

它随桌面应用一起发布；在 [Settings → General → Orca CLI](/docs/settings/reference) 下注册。在 Linux 上命令是 `orca-ide`（因为 GNOME Orca 屏幕阅读器已占用 `/usr/bin/orca`——参见 [Install → Linux](/docs/start/install#linux)）。Orca 即使有 shell 启动文件添加了较旧的全局安装，也将其自己的 `orca` 命令放在终端 `PATH` 的最前面，所以脚本和代理调用的 CLI 与运行中的应用匹配。

代理可以安装匹配的 Orca CLI skill：

```bash
npx skills add https://github.com/stablyai/orca --skill orca-cli
# headless / no Settings UI:
orca skills install --skill orca-cli
```

参见 [Skills registry & MCP](/docs/cli/skills) 获取每个可安装的 Orca skill（包括 `orca skills install` / `orca skills update`）。


![Orca CLI——在任何 shell 中驱动 worktree、终端与内置浏览器](/assets/posters/orca-cli-demo.jpg)

*Orca CLI——在任何 shell 中驱动 worktree、终端与内置浏览器*

## Install & verify

```
command -v orca
orca status --json
```

## Worktree commands

```
orca worktree ps --json
orca worktree create --repo id:<repoId> --name my-task --issue 123 --json
orca worktree create --repo id:<repoId> --name review-pr-123 --pr 123 --json
orca worktree current --json
orca worktree set --worktree active --comment "reproduced bug" --json
orca worktree set --worktree active --gitlab-issue 42 --gitlab-mr 77 --json
orca worktree set --worktree active --pr null --json
orca worktree rm --worktree id:<id> --force --json
```

对于选择器、设置标志、父/子 worktrees 和更广泛的命令映射，参见 [Orca CLI reference](/docs/cli/reference)。

## Terminal commands

```
orca terminal list --json
orca terminal read --json
orca terminal send --text "npm test" --enter --json
orca terminal wait --for tui-idle --timeout-ms 30000 --json
orca terminal create --worktree path:/projects/app --command "npm test" --json
orca terminal split --direction vertical --command "npm run dev" --json
```

`terminal send` 用于 shells、开发服务器和 REPLs。要向另一个代理发消息，使用 `orca orchestration send`；对于跟踪的多代理工作，使用 [Orchestration](/docs/cli/orchestration)。

## File commands

从 shell 将文件和 diff 作为标签页打开在其 Orca worktree 中。它们打开而不改变你正在看的内容；添加 `--focus` 被带到文件处：

```
orca file open src/App.tsx
orca file diff src/App.tsx --staged
orca file open-changed --mode both
```

当 shell 的当前目录不在目标 worktree 内时使用 `--worktree <selector>`。

## Browser profiles

浏览器配置文件隔离标签页会话状态，所以脚本或代理可以用不同的 cookies、local storage 和登录身份进行测试。CLI 在 `orca tab profile` 下暴露配置文件命令；从 `orca tab profile list --json` 开始，然后按需使用 `create`、`set`、`clone` 或 `use-default`。

## Scheduled automations

使用 `orca automations` 从 shell 创建、检查、运行和移除计划 Orca 任务。当你想要一个重复的提示针对仓库或现有 worktree 运行时，从 [Scheduled automations](/docs/cli/automations) 开始。

## Artifacts

通过已登录的 Orca 账户将 HTML 或 Markdown 分享为公共视图链接（`orca artifacts share|update|list|delete`）。发布遵循 **Settings → Artifacts → Allow publishing public artifact links**：新配置文件默认开启，在此默认值之前创建的配置文件保持其之前的设置。命令详情：[CLI reference → Artifacts](/docs/cli/reference#artifacts)。

## Browser automation

CLI 还通过 snapshot-interact-re-snapshot 循环驱动内置浏览器：

```
orca goto --url https://example.com --json
orca snapshot --json     # returns refs like @e1, @e3
orca click --element @e3 --json
orca fill --element @e1 --value "user@example.com" --json
orca screenshot --json
```

对于响应式浏览器检查，将活跃标签页切换到命名设备配置文件：

```
orca set device --name "iPhone 12" --json
orca screenshot --json
```

## Mobile emulator

CLI 还可以通过 Orca 的移动端模拟器桥接驱动 iOS Simulator。它限定到活跃 worktree，所以代理和脚本可以附加模拟器、用 `orca emulator list` 列出 worktree 的已附加设备、点击归一化坐标、输入文本、发送手势、旋转设备和关闭它而不离开 Orca。

```
orca emulator list --json
orca emulator attach "<device-name-or-udid>" --json
orca emulator tap 0.5 0.7 --json
orca emulator type "hello" --json
orca emulator gesture '[{"type":"begin","x":0.5,"y":0.8},{"type":"move","x":0.5,"y":0.4},{"type":"end","x":0.5,"y":0.2}]' --json
orca emulator rotate landscape_left --json
orca emulator kill --json
```

当脚本需要显式目标时使用 `--worktree <selector>`、`--device <udid-or-name>` 或 `--emulator <id>`。

> 完整命令界面（包括标签页、等待、cookies 和 frames）参见 [Orca CLI
>   reference](/docs/cli/reference)，然后安装 Orca CLI skill（参见 [Skills
>   registry](/docs/cli/skills)）并指向你的代理。