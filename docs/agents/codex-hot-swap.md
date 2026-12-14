# Codex 账户热切换

Source: https://orca.dev/docs/agents/codex-hot-swap

运行多个 Codex 账户以最大化 token 很常见。Orca 让你添加每个账户一次，然后一键热切换活跃账户，无需重新登录或编辑配置。同样的流程也适用于 Claude Code 账户。


![状态栏中的 Codex 账户切换下拉框](/assets/posters/codex-account-switcher.jpg)

*状态栏中的 Codex 账户切换下拉框*

## 添加账户

1. 打开 [Settings → AI Provider Accounts → Codex](/docs/settings/reference#ai-provider-accounts)。
2. 点击 **Add Account** 并在浏览器中完成 Codex 登录。
3. 对每个账户重复。Orca 添加的每个账户保留自己的登录上下文，所以添加一个永远不会使另一个退出。

账户是可选的：没有任何账户时，Orca 使用你的常规 Codex 登录（**System default**）。

## 切换账户

点击状态栏中的 Codex chip 打开账户切换器，或在 Settings 中选择账户。之后启动的任何新 Codex 会话使用它，打开的 Codex 聊天在下一条消息前移到该账户（已运行的回复先完成）。手动切换将已运行的终端会话留在其原始账户上直到重启。

要让 Orca 在账户达到确认的用量限制时自动切换，在 **Settings → AI Provider Accounts** 下开启 **Switch accounts automatically**。Orca 可以在当前轮次结束后在下一个保存的账户上重启符合条件的 Codex 终端和工作器。活跃聊天在切换发生时显示账户切换。

## 并行运行账户

因为每个添加的账户有自己的隔离主目录，两个 Codex 终端会话可以同时在不同账户下运行：启动一个，切换账户，启动下一个。每个终端会话保留其启动时的账户；聊天始终跟随选定的账户。用量仍计入每个账户自己的计划；Orca 不跨账户池化配额。

## System default

**System default** 行是你的当前主机 Codex 登录（`~/.codex` 下）。Orca 中管理的账户不会重写该登录；它们在隔离的主目录中运行。当你希望启动与 Orca 外部终端 `codex` 匹配时选择 System default。

## 配置编辑似乎被忽略时

对于管理的 Codex 账户，Orca 将设置从你真实的 `~/.codex/config.toml` 镜像到活跃运行时主目录。如果该源文件缺失、为空（如云同步仍在下载）或不可读，Accounts 显示警告：Codex 保留**最后成功同步**的设置直到源恢复健康。修复 banner 中命名的路径处的文件，然后重新启动或重新选择账户。

## 规则与注意事项

- 切换不会重新认证；Orca 在选定账户的主目录中启动新会话。
- 手动账户更改将现有 Codex 终端进程留在其当前账户上直到重启。聊天在下一条消息时切换；自动限制切换可以为你重启符合条件的终端和工作器。
- 状态栏中的用量读数跟随当前活跃账户。
- Restart chip 保留重启时的活跃账户。
- 账户属于运行代理的机器。在 [Remote Orca Server](/docs/remote/servers) 上，在该服务器上添加。

## 其他提供商

- **Claude Code** 账户以相同方式在 **Settings → AI Provider Accounts → Claude**（`~/.claude`）下添加，切换应用于你启动的下一个 Claude 会话，同时保留共享 MCP 服务器登录。
- **Antigravity** 工作方式不同：它切换一个共享的 `agy` 登录而非运行隔离账户。参见 [Antigravity accounts](/docs/agents/antigravity-accounts)。