# Hermes Agent 设置

Source: https://orca.dev/docs/agents/hermes

Orca 在终端或其 [Chat view](/docs/agents/native-chat) 中运行 [Hermes Agent](https://hermes-agent.nousresearch.com/docs/)。Chat 通过 `hermes acp`（Hermes 的 Agent Client Protocol 服务器）与 Hermes 通信，需要 Hermes 0.23.0 或更高版本。

## 安装和登录

在运行工作区的机器上安装 Hermes：

```sh
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
```

安装器将 `hermes` 命令放在 `~/.local/bin`（Windows 上在 `%LOCALAPPDATA%\hermes` 的 `bin` 文件夹中）。即使该文件夹不在你的 `PATH` 上，Orca 也会在那里查找。

然后选择模型提供商并登录：

```sh
hermes model
```

Hermes 有提供商之前启动的聊天显示 **Sign in** 卡片，运行相同命令。要检查安装而不启动聊天，运行 `hermes acp --version` 和 `hermes acp --check`。

## 在 Chat 中使用

打开 **Settings → Agents** 并在 **Hermes** 行上选择 **Chat**，使新的 Hermes 标签页作为聊天打开，或从 New Tab 菜单中选择 **Hermes → Launch chat**。

模型和推理 effort 选择器列出 Hermes 为其当前提供商报告的内容。自定义 OpenAI 兼容端点仅列出其设定的模型。

权限模式映射到 Hermes 自己的审批设置：

| Orca 模式        | Hermes 的行为                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| Ask for approval | 在每次文件编辑前和审批规则标记的命令前询问。                                                             |
| Accept edits     | 允许工作区和临时文件夹内的编辑；仍对敏感路径和标记的命令询问。                                           |
| Full access      | 允许文件编辑，Orca 批准 Hermes 仍发送的每个请求。                                                        |

哪些命令需要审批是 Hermes profile 设置（`config.yaml` 中的 `approvals.mode`），不是按聊天的。Orca 永远不会用 `--yolo` 启动 Hermes，所以将聊天切回 **Ask for approval** 会再次询问。

**/compact** 运行 Hermes 的 `/compress`，**/clear** 开始新对话。Hermes 的其他 slash 命令出现在组合器的命令菜单中，除了 `/reset`（它会在聊天的转录下清空对话）。

## Hermes gateway

Hermes 在按 profile 的 gateway 进程中运行对话及其工具。第一个 `hermes acp` 启动它，在它最后一个客户端离开后继续运行约十分钟。这有几个效果：

- Gateway 停止后的第一个聊天可能需要一分钟启动。
- 工具以启动 gateway 的进程的环境运行，所以你添加到 Hermes 行 **Environment** 的变量仅在 gateway 重启后才到达工具。用 `hermes gateway stop` 停止它。
- 关闭聊天或按 Stop 取消其在 gateway 中的轮次。
- 一个 gateway 为 profile 上的每个聊天服务，所以 Orca 的 Hermes 插件在工具启动时为每个工具传递其自己聊天的 Orca 身份。Hermes 工具内的 `orca` 命令然后作为运行它的聊天或 bot 行动：编排、`orca bot`、`orca slack` 和 bot 的 Google 权限都像在其他聊天中一样工作。这需要 Hermes 0.23.1 或更高版本和 Orca 的 Hermes 代理状态钩子开启。钩子进入 Hermes home 和其运行的 profile（`hermes profile use`）；切换 profile 后，重启 Orca 或关闭再开启钩子使新 profile 获得它们。Orca 更新插件时已在运行的 gateway 在 `hermes gateway stop` 后拾取它。

## 远程主机

在运行工作区的机器上安装并登录 Hermes，如 [Remote Orca Server](/docs/remote/servers)。Chat 对 SSH 工作区不可用。

## 已知限制

- Hermes 不通过 ACP 提供其问题工具，所以不能在 Chat 中提出多选问题。
- `delegate_task` 子代理在后台运行并在后续轮次报告；Chat 显示调用，而非子代理卡片。
- Session History 尚未列出 Hermes 0.23 会话，所以关闭的 Hermes 聊天不能从那里重新打开。