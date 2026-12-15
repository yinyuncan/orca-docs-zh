# SSH Worktrees

Source: https://orca.dev/docs/ssh

Orca 可以通过 SSH 在远程机器上驱动代理——适用于长时间运行的构建、GPU 盒子，或你的笔记本不是运行工作的正确位置的任何环境。

> **四种运行模式之一：** SSH 是将代理放在远程计算上的一种方式。对于本地、自托管服务器和临时 VM，
>   参见 [Ways to run Orca](/docs/remote/ways-to-run)。


![SSH 远程工作区——代理在远程主机上运行，编辑器与 diff 保留在本地](/assets/posters/ssh-demo.jpg)

*SSH 远程工作区——代理在远程主机上运行，编辑器与 diff 保留在本地*

## 添加 SSH 目标

1. 打开 [Settings → SSH](/docs/settings/reference)。
1. 点击 **Add Target**。主机表单在模态框中打开（不在列表下方内联），所以 Host、Advanced 和 Save 即使有长主机列表也保持可达。Edit 使用相同对话框并显示目标标签加 `user@host:port`。
1. 填写 host、user、port 和可选的 identity file——或在同一对话框中打开 **OpenSSH config** 选择器搜索 `~/.ssh/config`（包括 `Include` 的文件），选择一个主机并预填表单。已保存在 Orca 中的主机显示 **In Orca** 徽章。该流程可用时你仍可以从 config 批量导入主机。
1. 如果密钥有密码保护，Orca 在首次时提示。
1. 点击 **Test** 验证连接性，然后 **Save**。

脏的 add/edit 表单忽略外部点击，所以意外点击离开不会丢弃你的字段；使用 Escape、Cancel 或 × 丢弃。

Orca 不会为已在 Orca 中的机器添加第二个目标。当它导入 `~/.ssh/config`（在启动时、从 **Add all** 或从 Settings）时，它问 OpenSSH（`ssh -G`）每个新别名连接到哪：host、port、user 和 jump host 或 proxy command。它跳过解析到与已保存目标相同位置的别名，选择器将该别名显示为 **In Orca**。不同的 port、user、`ProxyJump` 或 `ProxyCommand` 保持为独立目标。主机名不区分大小写比较；SSH 用户名保留大小写。没有 `HostName` 的别名连接到其自身名称，所以仅在你设置 `HostName` 为该 IP 时才匹配 IP 目标。Orca 不在 DNS 中查找名称。如果 `ssh -G` 不可用，别名仅按名称匹配。

导入仅读取 `Host` 块。它添加 `Host` 行的每个具体别名并跳过带 `*`、`?` 或 `!` 的模式。`Match` 块不添加目标：`Match` 行结束上方的 `Host` 块，导入忽略其行直到下一个 `Host` 行。写自己 SSH config 块的工具可以使用 `Match originalhost <name>` 而非 `Host <name>` 来让机器不出现在导入中。Orca 在解析前就地展开 `Include` 文件，所以 included 文件中的 `Host` 块即使 `Include` 行在 `Match` 块内也会被导入。

当你移除来自 `~/.ssh/config` 的目标时（在 Settings 中，或用 `orca host rm`），被动导入（启动时、**Sync ~/.ssh/config** 或 **Add all**）不会添加回其别名。Settings → SSH 中的 **Restore removed hosts…** 将其恢复。

## Host key verification

Orca 对照你的有效 OpenSSH `known_hosts` 文件和之前保存的密钥检查内置 SSH 连接。现有匹配静默连接。使用默认策略时，Orca 在首次联系时接受并记住主机并显示其指纹；`StrictHostKeyChecking yes` 拒绝未知主机，`no` / `off` 接受而不保存信任记录。

改变的、撤销的或意外不同的密钥类型在 Orca 请求密码或密钥口令之前被拒绝。如果你故意重建或重新 provision 了主机，先验证其新指纹，然后按错误中的恢复路径操作。对于 `known_hosts` 不匹配，Orca 提供适当的 `ssh-keygen -R` 命令（包括需要时的括号 host 和 port）。

## 使用目标

创建 worktree 时，选择 SSH 目标而非 Local。Orca 将：

- 在远程主机上创建 git worktree。
- 通过 SSH 连接远程运行代理。
- 同步文件事件使编辑器、diff 和浏览器感觉仍在本地。

首次连接时，Orca 通过你自己的 SSH 连接在主机上安装其托管服务器；Settings 将这些列在 **Orca on your SSH hosts** 下。你的代码和文件留在原位。只有 Orca 的项目、标签页和终端列表移到主机。

## Advanced connection options

打开 **Settings → SSH**，编辑目标，当主机需要代理、jump host 或 SSH 多路复用覆盖时展开 **Advanced Connection**。Orca 默认启用 **Reuse SSH connection for faster setup**，在 macOS 和 Linux 上使用 OpenSSH 连接复用，所以设置命令不必各自支付新的 SSH 握手。仅对 SSH 策略拒绝多路复用会话的主机关闭它。

**Reconnect on launch** 默认开启：退出时已连接的主机在 Orca 启动时重新连接。对于只想按需使用的主机（如经常休眠或离线）关闭它。Orca 然后让它在启动时保持断开，其工作区显示 **Connect** 直到你连接它。该主机上的计划自动化任务在此之前被跳过。

## Passphrases

密码短语在 Orca 会话的生命周期内保存在内存中。关闭 Orca 清除它们。你可以在 SSH 设置中选择更长的 TTL。

## Multi-factor sign-in

请求验证码或其他键盘交互提示（一次性密码、MFA 质询或类似提示）的主机通过内置连接工作：Orca 将提示中继给你并转发你的回答。如果提示是脚本化设置步骤的一部分，它被延迟到你可以回答的步骤而非使连接失败。

如果内置客户端和主机没有兼容的 SSH 算法，Orca 通过你的系统 `ssh` 重试，后者可以使用该安装配置的算法。

## Status

远程 worktrees 显示带实时 SSH 状态的 chip——绿色已连接、黄色重连中、红色断开。SSH 主机仍在连接时，Orca 可以从**持久化本地元数据**列出工作区，使侧边栏在实时 provider 启动前不为空；这些行在连接稳定后刷新为权威远程状态。断开不杀死运行中的代理；Orca 重新连接并重新附加，从渲染帧回放滚动输出和恢复全屏应用面板（而非返回空白或碎片）。恢复的 SSH 终端重新附加时你键入的按键被保留而非丢弃。当主机掉线时，受影响的工作区卡片可以显示内联 **Connect** / 重连控件，让你无需打开终端覆盖或搜索状态栏即可恢复。如果 SSH 连接以 "Multiplexer disposed" 风格的失败断开，Orca 自动恢复而非让面板卡住直到你重启。代理状态（working / idle / blocked）通过 SSH 以与本地相同的方式传播，所以侧边栏和 [Agents feed](/docs/notifications/activity) 实时反映远程代理。

## Sessions across app close

关闭桌面应用不再杀死你的远程 PTY 会话。它们存在于主机的托管 Orca 服务器上，所以在笔记本上 Orca 关闭后存活。重新打开应用并重新连接到目标时，会话以 **attached** 状态恢复到其标签页，scrollback 完好。托管服务器上的结构化聊天在回复运行或问题等待时保持其 provider 加载，所以桌面断开后审批仍在。失去与主机的联系不是其工作停止的证据，所以在同一 worktree 上启动第二个代理之前先检查主机。

## Reconnect and restart

打开的文件、实时代理标签页和暂停的 Claude 或 Codex resume 选项在 SSH 重连和应用重启后存活，所以工作区按你离开时的样子回来。连接中断时你键入的按键在恢复时恰好一次且按序投递，面板的 scrollback 和大小在重连后存活。打开的标签页在托管服务器更新后重新附加。很久以前关闭的标签页不再作为空 shell 返回，点击最后标签页已关闭的 SSH worktree 打开新终端。

打印文本的 shell 启动文件、有数万个条目的文件夹和 64-bit ARM Linux 服务器不再破坏或断开连接。当两台机器共享路径时，文件、浏览器标签页、链接和拖放留在它们所属的机器上。

## The orca CLI on an SSH host

默认情况下，SSH 主机上的 `orca` 命令仅到达该主机自身的终端和编排消息。那里的代理仍可报告回调度它的协调器，但不能到达你的其他主机、桌面控制、账户或设置。要让该主机的代理创建 worktrees、打开终端或通过 `orca` 调度工作，为该主机开启 **Allow this host's orca CLI to control Orca**（Settings → SSH → edit the host → Advanced Connection）。从 v1.4.224 带过来的终端没有 `orca`；在同一主机上的新终端中运行 `orca` 命令。

删除 Orca 无法在主机上删除的 SSH 工作区时，**Remove from Orca** 从应用中移除它并将其文件留在主机上。

## Downloading remote files and folders

在 SSH worktree 文件浏览器中右键点击：

- **File** → **Download** — 原生保存对话框；复制文件到你的笔记本。
- **Folder** → **Download Folder** — 递归下载到选择的文件夹（仅桌面）。

Orca 使用与连接相同的 SSH 传输路径。文件夹下载仅在连接广告递归文件夹传输时出现（通常是完整 SFTP）。留在系统 OpenSSH-only 传输上的连接可能仍可下载**文件**但不显示 **Download Folder**。

这是仅桌面的操作——web 客户端不暴露 Download 因为它依赖 Electron 的保存对话框。

## Open a remote workspace in VS Code, Cursor, or Zed

对于 SSH worktrees，worktree 菜单的 **Open in** 列表可以将远程路径交给自行打开 SSH 主机的编辑器（当你的配置应用是 VS Code、VS Code Insiders、Cursor 或 Zed 时——`code` / `code-insiders` / `cursor` / `zed`，或直接路径）。

1. 配置 **Settings → General → Open in menu** 使编辑器列出（预设或自定义命令）。
1. 右键点击 SSH worktree（或使用 worktree 溢出菜单）→ **Open in** → 编辑器。
1. Orca 启动编辑器指向该主机和 worktree 路径。菜单条目可能显示 **Remote SSH** 徽章。
   - VS Code 和 Cursor 使用 Remote-SSH：`--remote ssh-remote+<host> <path>`。Port 22 以外端口的主机需要本地 SSH config 中的别名。
   - Zed 使用其 SSH URL：`zed ssh://[user@]host[:port]/<path>`，所以自定义端口无需别名工作。有 identity file、jump host 或 proxy command 的手动主机仍需要别名，因为 URL 无法携带这些。

**此远程路径不支持：** 其他编辑器、复合 shell 命令，或通过 **Remote Orca Server** 活跃运行时打开（那些保持 **Local only**）。Finder/Explorer 条目仅用于本地路径。

## Kerberos / GSSAPI

如果 OpenSSH config 中的主机设置 `GSSAPIAuthentication yes`，Orca 为该目标优先使用**系统 OpenSSH** 传输（内置 ssh2 客户端不说 GSSAPI）。连接前保持有效的 Kerberos ticket（`kinit` / 你组织的 SSO）。手动目标在配置为系统 SSH 时也可以启用 GSSAPI。

你不需要为 config 导入的主机翻转单独的 "Kerberos mode" 开关——import/`ssh -G` 携带该标志。

## FIDO2 / security keys

硬件支持的 OpenSSH 身份（`ed25519-sk`、`ecdsa-sk`，包括 agent 支持的安全密钥）也使用**系统 OpenSSH** 而非内置 ssh2 客户端。Orca 从你的 identity 文件检测密钥类型并将连接交给 OS OpenSSH 二进制文件，使 touch / PIN 提示正常工作。普通 Ed25519、ECDSA 和 RSA 密钥留在内置传输上。如果机器上没有 OpenSSH，那些 FIDO2 目标在安装在 `PATH` 上（或在通常的 Windows/macOS/Linux 位置）之前无法认证。

## Managed Orca server

首次连接时，Orca 在主机上设置自己的服务器——一个它附带并保持更新的固定运行时——所以连接不再因为主机有错误的 Node 版本或没有构建工具而失败。没有设置来开启它。

如果你的电脑和主机都无法下载 Node.js 运行时，连接错误提供 **Use a Node.js mirror…**。审查或替换预填的镜像，然后选择 **Save and retry**；Orca 对照其固定校验和验证每次下载。如果配置的镜像也失败，打开 **Settings → Advanced → Network** 在重连前修正镜像。

- 空主机被设置并连接到其托管服务器。
- 已有 Orca 项目但没有打开终端的主机在下次连接时将项目、文件夹、项目分组和打开的编辑器标签页移到托管服务器上。
- v1.4.224 留下的运行中终端通过升级和重连在其现有标签页中继续工作；该主机上的新终端在托管服务器上打开。
- 托管服务器无法运行的主机不再回退到旧 SSH 运行时。连接失败并说明原因，**Settings → SSH Hosts** 显示它——使用较旧的 Orca 版本继续连接到该主机。

在 **Settings → Orca on your SSH hosts** 下管理每个服务器：查看其版本和运行中的终端、**Update** 或 **Roll back**、**Recover** 中断的更新，或 **Stop…** / **Forget…** 它。如果有终端在运行，**Update anyway** 在不关闭它们的情况下更新服务器。CLI 镜像这些操作——`orca environment status|update|rollback|recover|stop|forget`——参见 [CLI reference](/docs/cli/reference#automations-environments-and-hooks)。

### Runtime choices

旧的每主机 **Runtime** 选择器（Auto / Orca-managed Node / Host Node）和仅中继的生命周期设置已移除：每个 SSH 连接在托管 Orca 服务器上运行。如果 Orca 无法在主机上运行托管服务器——不支持的 OS 或 CPU、`noexec` 主目录，或拒绝端口转发的 SSH 服务器——连接在 **Settings → SSH Hosts** 中解释原因而非静默回退。

### Linux hosts needing native build tools

当 Linux 主机不匹配预构建的原生 `node-pty` 二进制文件时，Orca 在主机上编译它并需要 **make**、**C++ 编译器**和 **python3**：

- Debian/Ubuntu: `sudo apt-get install -y build-essential python3`
- Fedora/RHEL: `sudo dnf install -y make gcc gcc-c++ python3`
- SLES/openSUSE: `sudo zypper install -y make gcc gcc-c++ python3`（在 SLES 15 / openSUSE Leap 15 上，安装 `gcc13 gcc13-c++` 或更新版本并将 `CC`/`CXX` 或 `/usr/bin/g++` 指向它，因为 Node 24 原生插件需要 GCC 12.2+）
- Alpine: `sudo apk add build-base python3`
- Arch: `sudo pacman -S --needed base-devel python`

安装工具，然后重连以便 Orca 构建原生模块。

## Windows hosts

Orca 可以使用 Windows PC 作为 SSH 主机。OpenSSH Server 需要 Windows 10 build 1809 或更新版本，或 Windows Server 2019 或更新版本。如果该 PC 已经运行 Orca 桌面应用，[Remote Orca Server](/docs/remote/servers) 通常更简单，因为它不需要 OpenSSH Server 设置。要使用 SSH 替代，准备 PC 一次。Microsoft 的 [Get started with OpenSSH for Windows](https://learn.microsoft.com/windows-server/administration/openssh/openssh_install_firstuse) 更详细地涵盖每个步骤。

### 1. Install OpenSSH Server

从 Settings 中的 **Optional features** 安装 **OpenSSH Server**（搜索 Settings "Optional features"，因为位置因 Windows 版本而异），或在 PowerShell 中以管理员身份运行：

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
```

### 2. Start the sshd service

无论哪种方式安装，启动服务并使其随 Windows 启动。在 PowerShell 中以管理员身份：

```powershell
Start-Service sshd
Set-Service -Name sshd -StartupType Automatic
```

如果 Orca 说没有接受连接，`sshd` 服务通常未运行。

### 3. Check the firewall rule

安装 OpenSSH Server 创建并启用名为 `OpenSSH-Server-In-TCP` 的端口 22 入站防火墙规则。检查它：

```powershell
Get-NetFirewallRule -Name OpenSSH-Server-In-TCP | Select-Object Name, Enabled, Profile
```

- 如果 `Enabled` 是 `False` 且 `Profile` 仅列出你想要 SSH 的网络类型，用 `Enable-NetFirewallRule -Name OpenSSH-Server-In-TCP` 开启它。
- 如果未找到规则，创建一个仅在 Windows 视为私有的网络上允许 SSH 的规则：

  ```powershell
  New-NetFirewallRule -Name OpenSSH-Server-In-TCP -DisplayName 'OpenSSH Server (sshd)' -Enabled True -Direction Inbound -Protocol TCP -Action Allow -LocalPort 22 -Profile Private
  ```

对于其他设置（如不同端口或网络配置文件），参见 Microsoft 的 [Windows Firewall overview](https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/)。

你的笔记本仍需要到 PC 的网络路径（如你信任的家庭网络或 Tailscale）。不要将端口 22 转发到公共互联网。

### 4. Sign in

你不需要单独的 Windows 用户。你已使用的账户在以下方法之一对其有效时可以通过 SSH 登录。单独的标准账户是可选的（例如限制该 PC 上的代理能访问什么）。

- **User name：** 在 PC 上运行 `whoami`。它打印本地账户的 `computer\name` 和域账户的 `domain\name`。对于本地账户，使用反斜杠后的部分。对于域账户，使用完整的 `domain\name` 形式。
- **Password：** 密码登录使用账户的 Windows 密码。如果你用 Microsoft 账户登录 Windows，那是 Microsoft 账户密码而非你的 Windows Hello PIN。某些账户（如无密码 Microsoft 账户）没有 SSH 可用的密码。
- **Key：** Microsoft 支持本地和 Active Directory 账户的密钥登录。公钥放置位置取决于账户：
  - **Standard account：** 你登录的账户的 profile 文件夹中的 `.ssh\authorized_keys`，通常是 `C:\Users\<name>\.ssh\authorized_keys`。
  - **Administrator account：** `sshd` 忽略 profile 文件并改为读取 `C:\ProgramData\ssh\administrators_authorized_keys`。默认情况下 PC 上每个管理员账户共享此文件，所以在那里添加的密钥可以以其中任何一个登录。只有 SYSTEM 和 Administrators 组可以有权访问该文件，各有完全控制。在 PowerShell 中以管理员身份：

    ```powershell
    Add-Content -Force -Path "$env:ProgramData\ssh\administrators_authorized_keys" -Value '<your public key>'
    icacls.exe "$env:ProgramData\ssh\administrators_authorized_keys" /inheritance:r /grant "*S-1-5-32-544:F" /grant "*S-1-5-18:F"
    ```

    `/inheritance:r` 移除继承条目但保留直接设置在文件上的条目。之后运行 `icacls.exe "$env:ProgramData\ssh\administrators_authorized_keys"` 并移除除 SYSTEM 和 Administrators 之外的任何条目。

Windows OpenSSH 不支持用 Microsoft Entra ID 账户登录（无论密码还是密钥）。改用该 PC 上的本地或 Active Directory 账户。

Microsoft 的 [key-based authentication guide](https://learn.microsoft.com/windows-server/administration/openssh/openssh_keymanagement) 有更多详情。

### 5. Tools and file transfer

在 PC 上安装 Git 和你使用的代理 CLI，并在那里登录它们。Orca 在首次连接时通过 SSH 安装自己的服务器。保持 `C:\ProgramData\ssh\sshd_config` 中默认的 `Subsystem sftp sftp-server.exe` 行：没有 SFTP，Orca 仅在 PC 上安装了 PowerShell 7 时才能可靠写入文件。

## Port forwarding

对于远程 worktrees，右侧面板显示 **Ports** 标签页（用 `Cmd+Shift+I` 切换）。Orca 扫描工作区自身的主机——托管 SSH 服务器或配对服务器（worktree 运行所在，不是你的笔记本）——并在 **Detected** 下列出监听端口；一键转发它们给你，你可以从同一面板停止检测到的端口。你也可以手动添加转发、编辑或移除它们。保存的转发在重连后于托管主机上返回，跨应用重启持久化，特权远程端口自动本地重映射（如 remote 80 → local 10080）。如果保存的转发无法启动，其行解释原因并允许你移除它。在托管 SSH 主机上，选择检测到的端口上的 **Forward** 打开转发对话框。在共享 Linux 主机上，检测列表排除其他登录用户拥有的端口；root 和系统服务端口保持可见。

## macOS hosts: local network access

在 macOS 15 及更新版本上，SSH 主机上的终端可能失去对主机本地网络设备的访问（例如 `kubectl`、Homebrew `node` 或 `python`，或 `.local` 名称以 `no route to host` 失败）。macOS 将网络访问授予启动 Orca 服务器的 SSH 会话，当该会话结束时从服务器终端启动的程序被阻止。Apple 自己的工具（如 `/usr/bin/curl`）继续工作，loopback 连接不受影响。通过 **Allow full disk access for remote users** 授予的 Full Disk Access 可能以相同方式停止工作。

当 Orca 看到此情况时，**Settings → SSH** 中主机的状态说明并提供 **Restart Orca's server…**，从你当前连接重新启动服务器。Orca 仅在主机上没有运行终端时重启它（因为仍打开的终端保持丢失的访问）。先关闭它们。

要完全避免该问题，主机上的管理员可以从 Local Network 检查中豁免本地地址范围（macOS 15.5 及更新版本；参见 Apple 的 [TN3179](https://developer.apple.com/documentation/technotes/tn3179-understanding-local-network-privacy)）。豁免适用于该 Mac 上列出的每个范围的每个应用：

```sh
sudo defaults write com.apple.network.local-network AllowedEthernetLocalNetworkAddresses -array "10.0.0.0/8" "172.16.0.0/12" "192.168.0.0/16"
sudo defaults write com.apple.network.local-network AllowedWiFiLocalNetworkAddresses -array "10.0.0.0/8" "172.16.0.0/12" "192.168.0.0/16"
```

重启 Mac 使更改生效。要撤销，运行 `sudo defaults delete com.apple.network.local-network AllowedEthernetLocalNetworkAddresses`（Wi-Fi 键同理），然后重启。