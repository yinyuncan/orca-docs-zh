# Codex in Orca

Source: https://orca.dev/docs/agents/codex

Codex 是 OpenAI 的代理 CLI。Orca 的 Codex 集成是应用中最深的之一——用量、热切换和重启都保留账户身份。

## 设置

1. 按照 OpenAI 的文档安装 Codex。
2. 从任何终端登录。
3. Orca 读取 `~/.codex` 获取账户和凭据。

## 启动

从代理组合框中选择 **Codex**。Orca 以 worktree 作为 `cwd` 启动 `codex`，并通过当前选定的账户路由认证。

## 账户热切换

许多 Codex 用户运行多个账户来扩展速率限制。Orca 的账户切换器无需重新登录或编辑配置即可切换活跃账户。参见 [Hot-swap Codex accounts](/docs/agents/codex-hot-swap)。

## 系统默认与额外账户

**System default** 使用你真实的 `~/.codex` 登录（与 Orca 外部裸 `codex` 使用的相同主目录）。Orca 管理的额外账户在其账户数据下有自己的主目录，使凭据和 rollout 保持隔离。新的 Codex 启动跟随活跃账户。打开的 Codex 聊天在下一条消息前移到该账户；手动切换将已运行的终端会话留在它们启动时的主目录上，直到重启。启用 **Switch accounts automatically** 后，Orca 可以在确认的用量限制后、当前轮次结束后重启符合条件的 Codex 终端和工作器。

## 设置 `CODEX_HOME` 的包装脚本

Orca 在每次启动使用的主目录中安装其状态钩子：**System default** 用 `~/.codex`，额外账户用其自己的主目录（作为 `CODEX_HOME` 传递）。如果 `PATH` 上更早的 `codex` 包装脚本总是导出不同的 `CODEX_HOME`，Codex 读取一个 Orca 没有设置的主目录：状态钩子永远不触发，账户切换无效。要保留自定义主目录：

- 让包装脚本尊重已设置的主目录，使额外账户继续工作：

  ```bash
  export CODEX_HOME="${CODEX_HOME:-$HOME/.codex-openai}"
  ```

- 让 `~/.codex` 指向你的自定义主目录（`ln -s ~/.codex-openai ~/.codex`，先将已有的 `~/.codex` 移开），使 System default 和包装脚本读取同一文件夹。

## Codex 0.157 及更高版本

如果 Orca 管理的账户主目录对 Codex 的后台守护进程 socket 来说太长，Orca 为该主目录关闭守护进程，使 Codex 能启动。无论你是否从代理选择器启动 Codex 或在 Orca 终端中输入 `codex` 都适用。Orca 保留账户数据不变，不更改你的系统 `~/.codex/config.toml`。

在受影响的主目录中，`codex agents` 和守护进程支持的恢复或继续不可用。如果 Codex 仍报告 `path must be shorter than SUN_LEN`，参见 [Troubleshooting](/docs/troubleshooting/faq)。

## 每个 Codex 终端运行自己的服务器

在 Codex 0.157 及更高版本上，Orca 终端中的每个 Codex 标签页默认运行自己的后台服务器。这保持每个标签页的代理状态准确，防止关闭一个 Codex 标签页丢弃其他的。适用于新终端；更新时已打开的终端保持先前的行为直到重新打开。

- 权衡：使用按标签页服务器时，Codex 的共享服务器功能（后台运行、`codex agents`、从 Codex 桌面应用或 IDE 打开的会话）看不到在 Orca 中启动的会话。
- 要改为共享 Codex 的服务器，在打开新终端前关闭 **Settings → Agents → Run each Codex terminal on its own server**，或设置 `ORCA_CODEX_ISOLATE=0`（例如在 shell 启动文件中 `export ORCA_CODEX_ISOLATE=0`）。Codex 的 agents 概览在共享服务器上再次可用。
- 当你自己启动的 Codex 加入共享服务器时，Orca 在该标签页顶部显示通知。其 **Fix** 关闭共享，在更新前打开的标签页上提供打开新终端。

## 嵌套 Task 子代理

当 Codex 生成 Task 子代理时，Orca 可以将它们显示为 worktree 代理列表和 [Agent Dashboard](/docs/model/agents-sessions#agent-dashboard) 中父代理下的子行。展开 chevron 查看每个子级；点击子级聚焦父终端（子代理不拥有单独的面板）。

## 移交给另一个代理

从代理终端的标题栏或上下文菜单中选择 **Hand off to agent**。Orca 启动一个新的代理会话（相同或不同的 CLI）并从先前的转录或捕获的上下文注入有界的交接 prompt。原始会话保持不变——这不是 `codex resume`。

## Restart chip

当 Codex 退出时，restart chip 用同一账户重新启动代理。如果你在会话中途切换了账户想用新的重启，先使用账户切换器，然后重启。

## 用量与速率限制

Orca 使用你现有的 Codex 登录获取活跃账户的 Codex 用量并在状态栏中显示。参见 [Usage & rate-limit tracking](/docs/agents/usage-tracking)。

## Windows 上的 Codex（WSL）

Windows Codex 在与 macOS 和 Linux 相同的真实 `~/.codex` 主目录上运行。更新后首次出现 Codex 终端时，Orca 显示一次性通知：Codex 可能再次要求信任文件夹或批准命令，仅在 Orca 内添加的 MCP 服务器需要重新添加。已打开的 Codex 终端在 Orca 先前的主目录上继续运行直到重新打开。

在 Windows 上，Orca 可以从你的主机安装或从 WSL 分发版运行 Codex。从账户切换器添加 WSL 托管的 Codex 账户——Orca 在分发版内创建隔离的账户主目录（在 `~/.local/share/orca/codex-accounts/<id>/home` 下），映射回主机作为 `\\wsl.localhost\<distro>\...` 路径用于认证读取，并通过选定的分发版路由启动、热切换和速率限制获取。如果 Codex 未安装在目标分发版中，**Add account** 对话框以可操作的消息失败，告诉你哪个分发版缺少二进制文件。