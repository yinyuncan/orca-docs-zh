# Cursor CLI in Orca

Source: https://orca.dev/docs/agents/cursor-cli

Cursor CLI 是 Cursor 的命令行代理。Orca 以一等支持运行它——从组合框启动、完整的 OSC 状态检测和退出时的 restart chip。

## 设置

1. 按照 [Cursor 的文档](https://cursor.com/cli)安装 Cursor CLI。
2. 登录一次。
3. Orca 自动检测 `PATH` 上的 CLI。

## 启动

从组合框中选择 **Cursor**。Orca 以 worktree 为范围启动 CLI。Cursor 的 TUI 发出 Orca 代理状态圆点所需的状态事件。

## 模型选择

在终端中，在 Cursor CLI 内部配置模型选择。在 [Chat UI](/docs/agents/native-chat) 中，从组合器中选择模型及其可用的 effort 和 Fast 选项。Cursor Chat 使用你现有的 Cursor 登录；如果已退出登录，选择 **Sign in** 运行登录流程。

Orca 还在状态栏和 **Settings → Accounts → Cursor** 中通过现有的 Cursor 登录显示你的 Cursor 计划用量。参见 [Usage & rate-limit tracking](/docs/agents/usage-tracking)。