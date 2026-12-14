# Troubleshooting & FAQ

Source: https://orca.dev/docs/troubleshooting

## Agent won't start

- 在 Orca 外的常规终端中运行代理的 CLI。如果那里也失败，检查 CLI 安装和登录。如果仅在 Orca 中失败，检查以下指导。
- 确保 CLI 在 Orca 看到的 `PATH` 上（检查 [Settings → Agents](/docs/settings/reference)）。
- 尝试标签页上的 **Restart** chip。

## Codex reports `path must be shorter than SUN_LEN`

更新 Orca 到 v1.4.212 或更新版本。Codex 0.157 及以后在 Orca 托管账户主目录中后台守护进程的 socket 路径过长时可能命中此错误。Orca 现在自动调整受影响的目录；你不需要移动账户或编辑系统 `~/.codex/config.toml`。参见 [Codex in Orca](/docs/agents/codex)。

## Orca asks which profile copy to use

如果 JSON 和 SQLite 副本都可读但不一致，Orca 显示每个最后保存的时间。选择 **Use SQLite (Recommended)** 或 **Use JSON** 保留该副本；Orca 应用你的选择并重启。需要先检查副本时选择 **Quit**。其他 profile 恢复错误可能仍显示单独的命令指导。

## Diff view looks wrong / stuck

- 点击 diff 工具栏上的刷新图标——Orca 重新读取 worktree。
- 外部 `git` 操作（rebase、reset）可能在刷新之间到达。

## Worktree creation fails

- start-from ref 可能未 fetch。在仓库中打开终端并运行 `git fetch origin`。
- 目标目录可能已有该分支的 worktree——删除它或选择新分支名。

## Orca CLI says "command not found"

在 [Settings → General → Orca CLI](/docs/settings/reference) 下注册 CLI。macOS 上它在 `~/.local/bin` 中安装 shim；确保它在 shell 的 `PATH` 上。Windows 上 `orca` 是安装程序添加到 `PATH` 的原生程序。

## SSH connects but remote terminals fail

- 首次连接到 SSH 主机或 WSL distro 时，Orca 在其上安装托管服务器和所需的 Node.js 版本（在此电脑或主机失败时在主机上下载）。如果网络阻止 nodejs.org，使用错误上的 **Use a Node.js mirror…**（或设置 **Settings → Advanced → Network → Node.js Download Mirror** 为 `nodejs.org/dist` 的副本），或在另一台机器上下载错误中命名的文件并复制到错误给出的路径，然后重新连接。
- **Settings → SSH Hosts** 说明主机运行哪个服务器，**Settings → Orca on your SSH hosts** 可以更新、回滚或恢复它。参见 [SSH worktrees → Managed Orca server](/docs/remote/ssh#managed-orca-server)。
- 托管服务器无法运行的主机不再回退到旧 SSH 运行时：**Settings → SSH Hosts** 解释原因，连接以该原因失败。使用较旧的 Orca 版本继续连接到该主机。
- 从 v1.4.224 带过来的终端继续接受输入和输出但没有 `orca` CLI。在同一主机上打开新终端运行 `orca` 命令。
- Linux 主机上没有匹配的预构建 `node-pty` 二进制文件时，安装 C/C++ 工具链（`make`、`g++`/`clang++`、`python3`）并重连以便 Orca 构建原生模块（参见 [SSH worktrees](/docs/remote/ssh)）。

## SSH works for files but not "Download Folder"

文件夹下载需要递归 SFTP 传输。文件下载在系统 SSH-only 连接上可能仍工作。使用终端 `tar`/`scp` 作为回退。

## "Open in VS Code, Cursor, or Zed" is disabled or Local only

- 使用 SSH worktree（不是 Remote Orca Server active runtime）。
- 将 Open-in command 设为 VS Code / Insiders、Cursor 或 Zed（非多参数 shell 命令）。
- 主机被移除时刷新 SSH targets。

## Kerberos login fails

- 确保 `klist` 显示主机 realm 的有效 ticket。
- 确认 OpenSSH config 中该 Host 的 `GSSAPIAuthentication yes`，然后在 Settings → SSH 中重新导入或重新测试目标。

## Browser says `browser_no_tab`

当前 worktree 中没有打开标签页。用 `orca tab create --url ...` 打开一个，或手动打开浏览器面板并导航。

## Performance & memory

- 关闭不活跃的 worktrees。每个 worktree 保持文件 watchers 活跃。
- 带许多浏览器标签页的分割布局是最大的 RAM 用户——关闭不需要的浏览器。

## Windows: RAM disappears but no app is using it

Orca 工作负载启动许多短生命周期进程（hooks、`git status` 轮询、代理 CLI）。如果有 bug 的内核驱动保持每个退出进程的引用，退出的进程永不被释放：RAM 耗尽到内核内存中（Task Manager 无法归因于任何应用），且启动新进程变慢——所以 Orca 经常被告 blame。

- **Quick check：** Task Manager → Details → **PID** 列。Windows 复用已释放进程的 PID，所以它们通常在数万以内；进程数正常时数十万或以上的 PID 可能表示退出进程在堆积。[RAMMap](https://learn.microsoft.com/en-us/sysinternals/downloads/rammap) 中巨大的 **Page Table**（通常几百 MB）是另一个标志。
- **One known cause：** AMD 集成 GPU 驱动 `amdkmdag.sys`（在 `31.0.24002.92`、Adrenalin 24.1.1 中泄漏）。检查你实际的 `amdkmdag.sys` 版本（OEM 包可能日期更新但仍泄漏）。参见 [#28293](https://github.com/stablyai/orca/issues/28293) 获取测试过的版本、检查脚本和变通方法。
- **Fix：** 安装 AMD 自己的驱动（`32.0.21045.5002` 测试干净）。有 MUX 开关的笔记本上，Discrete GPU mode 也停止泄漏（更高功耗、更短电池寿命）。AMD 的 Auto-Detect 在该模式中看不到 iGPU，所以先切换到 Hybrid 并重启再安装 AMD 的驱动。
- **Reclaim the memory** 用 **Restart**（非 Shut down）：启用 Fast Startup 时，Shut down 保留内核状态（泄漏的内存在其中存活）。

## GitHub PR panel / checks / Tasks errors

Rate limits、坏的 `gh` auth、缺失 scopes 和 repo 访问问题都出现在 Source Control 和 PR Checks 面板中。参见 **[Troubleshooting GitHub errors](/docs/troubleshooting/github-errors)** 获取完整矩阵（包括 Settings 中的 **GitHub API Budget** 看起来正常但 REST 仍被阻止的原因）。

如果 Orca 说 GitHub CLI 未安装即使 `gh` 在你的终端中工作，你 `PATH` 上的 `gh` launcher 可能卡住了。Orca 继续越过卡住的 launcher 查找通过其版本检查的副本（而非报告 CLI 缺失）。

Quick checks：

```bash
gh auth status -h github.com
gh api user
gh api rate_limit --jq '.resources.core'
```

## Logs

Orca 将其日志写入用户数据文件夹内的 `logs` 文件夹。提交 bug 时附上这些。

- macOS: `~/Library/Application Support/Orca/logs`
- Windows: `%APPDATA%\Orca\logs`
- Linux: `~/.config/Orca/logs`

## Reporting issues

- **Send Feedback** 在工作区侧边栏底部的应用内 **Help**（**?**）菜单中（非桌面菜单栏）。如果实验性的 App rail 已启用，它在 rail 底部由 **Account** 或 **Settings** 按钮打开的菜单中。你可以在提交前粘贴、拖拽或选择截图。Bug 难以复现时附上[日志](#logs)。
- **Report Crash...** 在 **Help** 菜单中：macOS 上在菜单栏，Windows 和 Linux 上在应用菜单（标题栏中 Orca logo 旁边的 **···** 按钮）。
- [GitHub Issues](https://github.com/stablyai/orca/issues) — bugs 和 feature requests。
- [Discord](https://discord.gg/fzjDKHxv8Q) — 实时帮助。