# Antigravity 账户

Source: https://orca.dev/docs/agents/antigravity-accounts

Orca 可以记住多个 Antigravity CLI（`agy`）账户并在它们之间切换。与 [Codex](/docs/agents/codex-hot-swap) 不同，这是**切换一个共享登录**，而非并行运行隔离账户。

## 保存账户

1. 在运行代理的机器上的终端中运行 `agy` 并完成其浏览器登录。
2. 打开 **Settings → AI Provider Accounts → Antigravity** 并点击 **Save current account**。
3. 要添加另一个账户，在 `agy` 内运行 `/logout`，用下一个账户登录，点击 **Refresh accounts**，然后再次 **Save current account**。
4. 对每个账户重复。

## 切换账户

点击保存的账户上的 **Select**。Orca 将该登录写入此机器上 `agy` 自己的凭据存储并检查 `agy` 现在是否报告它。新的 `agy` 会话使用选定的账户。已运行的会话可能保留其先前的账户直到重启。

## 并发限制

- `agy` 每台机器保持单个登录，所以该机器上的新 Antigravity 终端都使用选定的账户。运行中的会话可能保留其先前的账户，但你不能同时将两个新会话固定到两个不同的账户。
- 保存多个账户不给你并行的隔离身份，Orca 也不跨它们池化配额。
- Antigravity 用量计反映当前登录到 `agy` 的账户（通过 `agy -p /usage`）。选择另一个账户并刷新用量以查看其配额。

## Antigravity 聊天

[Chat UI](/docs/agents/native-chat) 中的 Antigravity 使用自己的登录，与你的 `agy` 账户分开。保存的 `agy` 账户不选择聊天使用哪个账户；从同一 Settings 部分的 **Antigravity** 聊天行登录聊天。

## 账户存储位置

- 账户属于运行 `agy` 的机器。在 [Remote Orca Server](/docs/remote/servers) 上，在该服务器上保存和选择。
- 在 Windows 上，Orca 管理 Windows `agy` 登录，或选为账户位置的 WSL 分发版内的 `agy` 登录。每个分发版保留自己的保存账户。管理其账户前启动分发版；Orca 不会为你启动。
- 在 Linux 桌面上，`agy` 将其登录保存在系统 keyring（Secret Service）中。Orca 需要 `secret-tool`（来自 `libsecret-tools` 或你的分发版的等效工具）和解锁的 keyring 来切换。Keyring 不可达或没有默认集合的主机（例如无头服务器）、容器和 SSH 会话使用 `agy` 的凭据文件代替，与 `agy` 相同。在 `agy` 在锁定的 keyring 上超时后的一小时内它仅使用其凭据文件，Orca 也读取该文件，但在 `agy` 回到 keyring 之前不切换账户。要让两者都在文件上，例如在 keyring 保持锁定的服务器上，为 Orca 和运行 `agy` 的 shell 设置 `AGY_CLI_FORCE_FILE_TOKEN_STORAGE=1`。