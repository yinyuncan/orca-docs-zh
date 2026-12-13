# Antigravity CLI 设置

Source: https://orca.dev/docs/agents/antigravity

Orca 启动 Google 的 **Antigravity CLI**，其命令为 `agy`。仅安装 Antigravity 桌面应用不会将该命令放到你的机器上，而单独的 `gemini` 命令是 Orca 中不同的代理。要保存和切换多个 `agy` 登录，参见 [Antigravity accounts](/docs/agents/antigravity-accounts)。

## 先检查 CLI

Orca 不会为你安装 `agy`。用 [Google 的安装器](https://antigravity.google/docs/getting-started?tab=cli)安装，然后打开新终端以拾取任何更新的 `PATH`。

在 macOS 或 Linux 上（安装到 `~/.local/bin/agy`）：

```sh
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

在 Windows 上，在 PowerShell 中（安装到 `%LOCALAPPDATA%\agy\bin`）：

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

没有 `agy` 的主机上的 Antigravity 聊天提供 **Install**，在该终端中运行相同命令，然后 **Check again**。

## 保持更新

Orca 为其启动的聊天和终端关闭 `agy` 的后台更新器，使 `agy` 永远不会在聊天中途替换自己。当有更新的 `agy` 可用时，或你的版本比聊天需要的旧时，Orca 提供 **Update**：在聊天中、在 **Settings → Agents** 中、在 **Settings → Accounts → Antigravity** 中。它运行 `agy update`。你也可以自己运行 `agy update`。

在 Windows（PowerShell）上：

```powershell
Get-Command agy -All | Select-Object CommandType, Source, Definition
agy --version
```

在 macOS、Linux 或 WSL 分发版内：

```sh
command -v agy
agy --version
```

PowerShell alias 或函数不是 Orca 能启动的可执行文件；使用实际 CLI 可执行文件的路径。

在项目目录中运行 `agy`，完成 Google 登录，发送一个小 prompt。找到二进制文件或用 `agy models` 列出模型不能证明账户能生成回复。

## 在 Orca 中找到它

打开 **Settings → Agents** 并点击 **Refresh**。这会重新搜索已安装的代理；不安装 CLI 也不登录。

如果 `agy` 安装在 Orca 不搜索的位置，展开 **Antigravity** 行并在 **Command** 中输入可执行文件的完整路径：

```text
/opt/agent-tools/agy
```

在 Windows 上，不含空格的路径不需要引号（`C:\Tools\agy.exe`）。含空格的路径需要引号。PowerShell（Orca 的默认 Windows 终端 shell）还需要在引号路径前加 `&` 调用运算符；Command Prompt 不需要：

```text
& "C:\Agent Tools\agy.exe"
```

将启动标志保持在 **Command** 之外。该字段在你按 Enter 或离开时保存，**Reset** 恢复为 `agy`。一旦可执行文件在该路径的主机上存在，Orca 将 Antigravity 列为已安装：出现在 New Tab 菜单和新工作区代理选择器中，可以成为你的默认代理。Orca 找不到的路径使 Antigravity 保持列为未安装。

## WSL 和远程主机

在运行工作区的机器上安装并登录 `agy`：WSL 分发版、[SSH 主机](/docs/remote/ssh)或 [Remote Orca Server](/docs/remote/servers)。你笔记本上可用的 CLI 不会使其在那里可用。

在 Windows 上，**Command** 值由 Windows 和 WSL 工作区共享。Windows 路径不命名 Linux 可执行文件，所以 WSL 工作区通过它找不到 `agy`，而自行在 `PATH` 上找到 `agy` 的 WSL 工作区仍启动 Windows 路径。如果你在两处都运行 Antigravity，将 Windows 安装添加到 `PATH` 而非设置 **Command**。对于 SSH 主机或 Remote Orca Server，在编辑 **Command** 前在 Settings 主机菜单中选择该主机；值存储并在该主机上检查。

## WSL 中的 API-key 认证

Google 登录是认证 `agy` 的正常方式；API key 不是必需的。如果你有意使用 Gemini API key 代替，`agy` 需要在运行它的机器上有两样东西：

1. `GEMINI_API_KEY` 环境变量。
2. 在 `~/.gemini/antigravity-cli/settings.json` 中选定的 API-key 提供商。将此合并到现有 JSON 中并保留你的其他设置：

   ```json
   {
     "modelProvider": "gemini"
   }
   ```

   没有此设置，`agy` 可能仍要求 Google 登录，即使 key 已存在。

在 WSL 中，两者都属于**分发版内的 Linux 用户**。Windows 环境变量不会自动成为 Linux 变量，更改 Windows 变量不会更新已在运行的 Orca 实例或终端。

最简单的设置是在分发版的 shell 启动文件中导出 key（例如 `~/.bashrc`），然后在该工作区中打开新 Orca 终端。要转发作为 Windows 环境变量保留的 key，在 PowerShell 中运行以下命令；系统变量用 `'Machine'` 代替 `'User'`。它保留你的其他 `WSLENV` 条目：

```powershell
$env:GEMINI_API_KEY = [Environment]::GetEnvironmentVariable('GEMINI_API_KEY', 'User')
$entries = @($env:WSLENV -split ':' | Where-Object { $_ -and ($_ -split '/')[0] -ne 'GEMINI_API_KEY' })
$env:WSLENV = ($entries + 'GEMINI_API_KEY/u') -join ':'
```

这些赋值仅影响此 PowerShell 进程及其启动的程序，所以退出 Orca 并从该 PowerShell 窗口启动它使 key 到达 WSL。永远不要把 key 放在 **Command** 或 **Arguments** 字段中。

在分发版内，检查 key 是否到达而不打印它，然后请求简短回复：

```sh
if [ -n "${GEMINI_API_KEY:-}" ]; then echo 'API key present'; else echo 'API key missing'; fi
agy --print 'Reply exactly AGY_AUTH_OK. Do not use tools.' --output-format json --print-timeout 30s
```

Key 存在仅证明它被转发了；成功的回复证明 `agy` 能认证和生成。

## 故障排除

| 症状                                                              | 下一步检查                                                                                                                                  |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Antigravity 桌面应用打开，但 Orca 不列出代理                      | 确认 `agy --version` 工作；Orca 需要 CLI 可执行文件。                                                                                        |
| `agy` 在新终端中工作但 Orca 不列出它                              | 在 **Settings → Agents** 中点击 **Refresh**，或在 **Command** 中输入可执行文件的完整路径。                                                    |
| 含空格的自定义路径找不到                                          | 给路径加引号（PowerShell 前加 `&`），指向可执行文件而非 shell alias，将标志保持在 **Command** 之外。                                         |
| Windows 工作区中工作，WSL 中缺失                                  | 在分发版内安装 `agy`，参见上面关于 **Command** 中 Windows 路径的说明。                                                                       |
| 请求返回 401 或 `UNAUTHENTICATED`                                 | 在同一主机上 Orca 外部运行 `agy` 并完成 Google 登录，或设置上面的 API-key 认证。                                                             |
| 模型名称被拒绝                                                    | 在主机上运行 `agy models` 并选择它列出的模型。                                                                                                |

报告设置问题时，包含 Orca 版本、运行工作区的主机、`agy --version` 和错误文本。先移除账户标识符、密钥和私有路径。