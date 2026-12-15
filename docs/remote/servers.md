# Remote Orca Servers

Source: https://orca.dev/docs/remote-servers

Remote Orca Server 让一台电脑做工作而另一台电脑提供 UI。服务器保存项目、worktrees、终端、标签页、provider 账户和代理会话。你的笔记本连接到该运行中的 Orca 实例。

最简单的设置是两台电脑上都使用 Orca 桌面应用，通过 [Tailscale](https://tailscale.com/) 连接。此路径不需要运行 `orca serve`。

> **Beta：** Remote Orca Servers 是 beta。将服务器和客户端保持在私有网络路径上（如相同的 Tailscale tailnet 或 LAN）。

## 什么在哪运行

```text
Client computer · Orca client
  Shows the UI and sends your input
                 │
                 │ private network route
                 ▼
Server computer · Orca server
  Stores repos and worktrees
  Runs terminals and agents
```

在**服务器电脑**上安装和认证 Codex、Claude Code、OpenCode、`git` 和任何 provider CLI。笔记本上的登录不会自动带到服务器。

在无头 `orca serve` 主机上，从服务器 shell 注册托管的 Claude/Codex 账户（远程客户端禁用 **Add account**）：

```bash
orca account add --agent claude
orca account add --agent codex
orca account list
```

没有 Settings UI 安装或刷新代理 skills：

```bash
orca skills install --skill orca-cli --skill orchestration
orca skills update --all
```

在服务器上运行的 bots 通过服务器自身到 Orca Cloud 的登录访问 Slack、GitHub、Linear 和 webhooks（笔记本上的登录不会带到那里）。从服务器的 shell 用 `orca auth login` 登录（打印链接和代码在任何浏览器中批准），或从桌面应用中 bot 的 Connectors 标签页登录（按钮显示 **Sign in on** 加服务器名称）：

```bash
orca auth login
orca auth status
```

## 推荐：desktop app + Tailscale

你需要：

- 两台电脑上都安装并更新 Orca
- 两台电脑上都安装 Tailscale
- 两台电脑都登录到相同的 tailnet
- 服务器电脑醒着、在线且运行 Orca

Tailscale 给服务器一个通常以 `100.` 开头的私有地址。Orca 将该地址放在其连接地址选择器的首位。

### 1. Create an access link on the server

在应该保持会话运行的电脑上：

1. 打开 Orca 桌面应用。
1. 打开 **Settings → Remote Orca Servers**。
1. 在 **This computer** 下，点击 **Share this computer** 旁边的 **Share**。链接存在后按钮显示 **Manage**。
1. 在 **Who will open the link** 下，选择 **Another device**。
1. 对于 **Address**，选择 Tailscale 地址。通常看起来像 `100.x.y.z`。
1. 点击 **Create link**。
1. 复制 **Access link**。

如果 Tailscale 地址缺失，确认 Tailscale 已连接并点击 **Address** 旁边的刷新按钮。


> **保持访问链接私密：** 配对 URL 授予对此 Orca 运行时的访问。像密码一样对待它，只发送给你打算配对的客户端。

![通过私有网络与另一个客户端分享 Orca 桌面运行时](/assets/docs-images/remote-server-share-desktop.png)

*通过私有网络与另一个客户端分享 Orca 桌面运行时*

### 2. Add the server on your laptop

在你想要用作客户端的电脑上：

1. 打开 **Settings → Remote Orca Servers**。
1. 点击 **Add server**。
1. 将服务器的访问链接粘贴到 **Access link** 中。
1. 可选地输入可识别的 **Name**（如 `Remote Server`）。
1. 点击 **Add server**。
1. 如果保存的服务器显示 **Disconnected**，点击 **Connect**。

你也可以从侧边栏添加：在 add-project 菜单中打开项目主机选择器并选择 **Add remote host… → Add remote server**。该对话框需要 **Name in Orca**。将相同链接粘贴到 **Access link** 并点击 **Save**。


添加服务器保存它而不强制每个新项目在其上。仅在你想让服务器路由的项目、终端、provider 检查和浏览器或移动端交接默认使用该服务器时更改 **Settings → Remote Orca Servers** 中的 **New projects open on**。

![在客户端上：命名服务器、粘贴其访问链接、添加它。此示例中的配对码已遮盖](/assets/docs-images/remote-server-add-client.png)

*在客户端上：命名服务器、粘贴其访问链接、添加它。此示例中的配对码已遮盖*

## Use the remote server

一旦服务器显示 **Connected**，选择它或其项目之一并正常使用 Orca。终端、代理进程、文件、worktrees 和会话状态存在于服务器电脑上。

当多个已配对客户端共享该服务器时，侧边栏过滤器可以提供 **Hide other-client workspaces** 使此设备仅列出它创建的工作区。参见 [Worktrees → Sidebar layout](/docs/model/worktrees#sidebar-layout)。

这意味着：

- 代理在客户端笔记本休眠或断开时继续运行；
- 服务器需要那些代理使用的仓库、工具和凭据；
- 服务器必须保持醒着并连接到 tailnet；
- 重连客户端或重新打开 Orca 将你带回服务器拥有的工作区、标签页和可见面板状态而不重复配对的标签页；已配对服务器的标签页跨桌面重启持久化，而你关闭的标签页保持关闭；
- 已配对终端在主机应用重新启动后接受输入，远程浏览器标签页在网络掉线后回来，手机在 `orca serve` 重启后保持其终端；
- 在远程主机上创建工作区不会将其他已连接桌面拉到它那里；
- 你在服务器上删除的项目从每个已配对客户端的侧边栏消失（没有永久幽灵行）。

## Access and security

Orca 为每个已配对客户端创建单独的可撤销 token。在服务器上，打开 **Settings → Remote Orca Servers → Share this computer** 在 **Active links** 下查看它们。

- 点击链接旁边的 **Revoke** 撤销它。使用该链接的活跃客户端立即断开。
- 创建另一个链接替换之前的**未使用**链接。已配对的客户端保留自己的授权直到你撤销它们。
- 将 Tailscale ACLs 或授权保持尽可能窄。
- 不要直接将 Orca 端口转发到公共互联网。优先使用 Tailscale、WireGuard、受信任的 LAN、SSH 转发或认证隧道。
- 不要为另一台电脑选择 `127.0.0.1`。该地址仅在服务器本身上工作。

## Alternative: `orca serve`

当主机应该在没有桌面窗口的情况下运行时使用 `orca serve`——例如无头 Linux 服务器或服务管理的 VM。对于可以保持登录的 MacBook 或桌面，上面的应用内设置更简单。

在服务器上安装 Orca 及其捆绑的 CLI，然后运行：

> **在 Linux 上用 orca-ide serve 启动：** Linux CLI 命名为 `orca-ide`，因为 GNOME Orca 屏幕阅读器已经拥有
>   `/usr/bin/orca`。打包的 `orca serve` 确实写入裸 `orca` 到 `~/.local/bin`，但仅在它启动时，所以该 shim 永远不会是启动服务器的命令。当主机是 Linux 时在本页中将 `orca serve` 读作 `orca-ide serve`。参见 [Install →
>   Linux](/docs/start/install#linux)。

```bash
orca serve --pairing-address <server-tailscale-ip-or-hostname>
# Linux
orca-ide serve --pairing-address <server-tailscale-ip-or-hostname>
```

使用 `--bind <literal-ip>` 选择接受运行时连接的接口。对于通过 SSH 隧道或反向代理到达的服务器，本地绑定；当客户端应该直接连接时使用 Tailscale 或 LAN IP。`--pairing-address` 仍仅控制配对链接中嵌入的地址。`--mobile-pairing` 需要所有接口，所以不使用 `--bind` 或使用 `--bind 0.0.0.0`。

```bash
orca-ide serve --bind 127.0.0.1 --pairing-address 127.0.0.1
```

例如：

```bash
orca serve --pairing-address 100.64.1.20
# Linux
orca-ide serve --pairing-address 100.64.1.20
```

该命令：

- 启动 Orca 运行时而不打开桌面窗口；
- 在 macOS 上不进入 Dock 和 Cmd-Tab 切换器直到你从中打开桌面窗口；
- 在前台运行直到你按 `Ctrl-C`；
- 打印绑定的端点和运行时配对 URL；
- 仅使用 `--pairing-address` 作为客户端应该拨号的地址。

将打印的配对 URL 粘贴到客户端的 **Settings → Remote Orca Servers → Add server** 中。

`orca serve` 接受来自 localhost、LAN 和 Tailscale 地址的客户端（包括服务器自身网络前缀上的地址，例如同网络的 global IPv6 地址）。它拒绝其他公共互联网地址除非：

- 你传入 `--allow-public`；
- `--pairing-address` 是主机名或公共 IP；
- 已配对客户端已从公共地址连接过；或
- 在此检查添加之前配对的客户端仍然配对。

启动日志说明适用哪条规则，每小时第一个被拒绝的公共地址被记录。传入 `--refuse-public` 在所有情况下拒绝公共地址（例如在较旧配对可能保持它们被接受的服务器上）。

当防火墙、隧道或服务定义需要固定端口时添加 `--port 6768`：

```bash
orca serve --port 6768 --pairing-address 100.64.1.20
# Linux
orca-ide serve --port 6768 --pairing-address 100.64.1.20
```

一次仅使用一种主机模式。如果 Orca 桌面应用已经在分享该电脑，不要为同一设置启动第二个 `orca serve` 进程。

`orca serve` 默认在 Orca 自己的 Node 服务器（orcad）上运行。如果 orcad 无法在此电脑上服务，它改用桌面应用的服务器并打印一行说明原因。在打包的 macOS 应用上使用桌面应用的服务器，所以已配对客户端仍可更新它，除非你设置 `ORCA_SERVE_RUNTIME=orcad`（参见 [A Mac reached only over SSH](#a-mac-reached-only-over-ssh)）。要始终使用桌面应用的服务器，设置 `ORCA_SERVE_RUNTIME=electron`。

### Install only the server on Linux

每个版本也为 Linux x64 和 arm64 单独发布服务器：orcad、它运行的 Node 运行时，以及 `orca-ide` CLI。它不需要桌面包（GTK、X11、Xvfb），所以适合你自己的无头 Linux 服务器、VM 和容器。下载约 60 MB，而 `.deb` 为 190 MB。下载、检查并解压：

```bash
arch=$(uname -m | sed 's/x86_64/x64/; s/aarch64/arm64/')
base=https://github.com/stablyai/orca/releases/latest/download
curl -fsSLO "$base/orca-server-linux-$arch.tar.gz" -O "$base/orca-server-sha256sums.txt"
sha256sum --check --ignore-missing orca-server-sha256sums.txt
sudo mkdir -p /opt/orca-server
sudo tar -xzf "orca-server-linux-$arch.tar.gz" -C /opt/orca-server --strip-components=1
/opt/orca-server/bin/orca-ide serve --pairing-address <server-tailscale-ip-or-hostname>
```

要固定版本，将 `latest/download` 替换为 `download/v<version>`，并将该版本的校验和保留在你的脚本中而非下载到归档旁边。服务器需要 glibc 2.28 或更新版本（Ubuntu 20.04、Debian 10、RHEL 8 及以后）。

`orca-ide serve` 接受与上面相同的标志（包括服务管理器下的 `--supervise` 和 `--recipe-json`）。要更新，停止服务器，用更新的版本替换 `/opt/orca-server`，然后重新启动；已配对客户端无法为你更新。对于 `orca-ide serve service install`，传入 `--command /opt/orca-server/bin/orca-ide` 或将 `/opt/orca-server/bin` 放在 `PATH` 上。仅服务器安装没有浏览器面板、听写或已配对 web 客户端（那些随桌面应用而来）。

### `orca serve` as a service

要让服务器在服务管理器下保持运行，`orca serve` 自我监督并可以安装自己的每用户服务：

```bash
orca serve service install --port 6768
orca serve service status
orca serve service uninstall
```

`install` 在 macOS 上写入 LaunchAgent 或在 Linux 上写入 systemd user unit，为此 profile 运行 `orca serve --supervise --no-pairing`。监督器以递增延迟重启服务器而非在重复失败时循环，并在更新替换应用时等待。服务永不向其日志打印配对链接——用 [`orca pair`](#pair-without-restarting-the-server) 或从桌面应用创建配对，或在服务停止时在终端中运行 `orca serve`。在 Linux 上服务在注销时停止除非 lingering 开启（`loginctl enable-linger`），`install` 报告此情况。`status` 说明它是否在运行，`uninstall` 停止它并移除 unit 同时让终端守护进程及其会话保持运行。这些服务命令在 Windows 上尚不可用。

当另一个服务管理器或容器已经重启进程时直接使用 `orca serve --supervise`。

### Limit terminal memory on a Linux server

默认情况下，没有限制终端进程使用多少内存，所以一个失控的任务可以将整个服务器推入内核的 OOM killer。在 Linux 上你可以通过在启动 `orca serve` 的环境（或其服务 unit）中设置这些变量来限制每个终端：

```bash
export ORCA_TERMINAL_MEMORY_MAX=16G      # memory per terminal, 256M or more
export ORCA_TERMINAL_MEMORY_SWAP_MAX=0   # swap per terminal; 0 means no swap
orca-ide serve --pairing-address 100.64.1.20
```

- 每个终端已经在自己的 systemd user scope 中运行。限制成为该 scope 的 `MemoryMax` 和 `MemorySwapMax`。
- 当终端超过其限制时，内核杀死其最大的进程。通常那是任务，shell 继续运行。服务器和所有其他终端保持运行。
- 限制默认关闭因为 Orca 无法知道你的工作负载的合理限制是什么。
- 它们需要 systemd with cgroup v2 和比注销更长寿的用户管理器（`loginctl enable-linger <user>`）。如果主机无法强制执行限制，Orca 跳过它，在终端主机日志中记录 `terminal-memory-limits`，并在没有限制的情况下启动终端。
- Orca 仅在其终端主机进程启动时读取它们。该进程在 `orca serve` 重启时保持运行，所以终端保持旧限制直到它也重启（例如服务器重启后）。
- 它们在 macOS 或 Windows 上没有效果。

### Use the GPU on a Linux server

在 Linux 上，`orca serve` 默认关闭硬件加速（因为大多数无头主机没有 GPU 且失败的 GPU 进程可以阻止服务器启动）。浏览器面板然后以软件渲染。如果主机给 Orca 进程一个 GPU（例如渲染节点如 `/dev/dri/renderD128`），在启动 `orca serve` 的环境（或其服务 unit）中设置 `ORCA_SERVE_GPU=1` 保持硬件加速：

```bash
export ORCA_SERVE_GPU=1
orca-ide serve --pairing-address 100.64.1.20
```

这仅阻止 Orca 关闭 GPU。Chromium 仍可能在 Orca 自己的 Xvfb 上以软件渲染（它没有自己的 GPU）；在浏览器面板中打开 `chrome://gpu` 检查，如果报告软件渲染则将 `DISPLAY` 指向 GPU 支持的 X server。如果你用 `orca serve service install` 安装了服务器，自己将变量添加到服务 unit。如果服务器停止启动或浏览器面板崩溃，取消设置它回到软件渲染。

### Copies of a machine image

机器镜像的副本共享服务器身份：配对密钥、已配对设备和安装 ID。在一个副本上撤销设备使其在其他副本上保持工作，桌面应用将所有副本视为一个服务器。在启动 `orca serve` 的环境中为每个实例设置 `ORCA_INSTANCE_ID`（例如 cloud-init instance id），或在每个副本上运行 `orca serve reset-identity`。

- 设置 `ORCA_INSTANCE_ID` 后，Orca 将该值与服务器身份一起记录。如果后续启动看到不同的值，Orca 创建新身份并移除该副本上的所有已配对设备，所以客户端重新配对。
- Orca 在现有服务器上看到的第一个值仅被记录，所以之后设置变量保留现有配对。使用跨一个实例的重启保持相同的值；每次启动都变的值强制每次新配对。
- `ORCA_INSTANCE_ID` 未设置时，Orca 永不自行更改身份。
- 如果 Orca 无法写入新身份（例如磁盘满或只读），它继续服务当前的不变，记录错误并在下次启动时重试。
- `orca serve reset-identity` 按需做相同的重置。先停止该机器上的 Orca；命令请求确认，或传入 `--yes`。
- 每次重置将被替换的文件移入 Orca 数据目录中 `orca-identity-backups` 下的新文件夹（保留最近五个）。要撤销不需要的重置，停止 Orca 并从该文件夹复制文件回数据目录。

### Mobile from a headless server

对于 Orca 移动端应用，请求移动范围的 QR code 和链接：

```bash
orca serve --pairing-address 100.64.1.20 --mobile-pairing
# Linux
orca-ide serve --pairing-address 100.64.1.20 --mobile-pairing
```

将手机保持在相同 tailnet 上，打开 Orca Mobile，选择 **Pair**，扫描终端 QR code 或粘贴打印的链接。

### Pair without restarting the server

`orca pair` 请求此机器上已运行的 Orca 的新配对，所以你不必停止服务或重启 `orca serve`。在服务器上以 Orca 运行的用户身份运行它：

```bash
orca pair --mobile --address 100.64.1.20   # QR code and link for Orca Mobile
orca pair --address 100.64.1.20            # access link for another Orca
# Linux
orca-ide pair --mobile --address 100.64.1.20
```

它对桌面应用、前台 `orca serve` 或 `orca serve service install` 同样工作。仅机器自身的用户可以运行它；已配对客户端和手机不能创建配对。

与服务器配对的浏览器可以自行显示手机 QR code：在侧边栏的 **Customize** 菜单中开启 **Orca Mobile** 并打开它。服务器广告其监听的地址，所以当手机需要不同的地址时使用 `orca pair --mobile --address`。

绑定到 loopback 的服务器（如 Orca 通过 SSH 管理的或 `--bind 127.0.0.1`）保持 loopback。通过 Orca Relay 配对手机：用 `orca auth login` 登录服务器，然后运行 `orca pair --mobile --relay`。或为转发到它的隧道传入 `--address`。

### A Mac reached only over SSH

在打包的 macOS 应用上，`orca serve` 使用桌面应用的服务器（需要桌面登录）：从没有人登录的 SSH 会话启动时，它在启动时中止。要服务这样的 Mac，请求 Orca 的 Node 服务器替代。它没有应用内更新器，所以自己更新应用（例如用 `brew upgrade --cask stablyai/orca/orca`）并重启服务器：

```bash
ORCA_SERVE_RUNTIME=orcad orca serve --pairing-address 100.64.1.20
```

## Desktop app or `orca serve`?

|               | Desktop app on the server             | `orca serve`                                       |
| ------------- | ------------------------------------- | -------------------------------------------------- |
| 最适合        | 旧笔记本、Mac mini 或桌面            | 无头 Linux 盒子、VM 或托管服务                     |
| 设置          | Settings 和按钮                       | 终端命令和服务配置                                 |
| 服务器窗口    | 打开                                  | 无                                                 |
| 访问链接      | **Share this computer → Create link** | 打印在终端中                                       |
| 生命周期      | 桌面应用运行时                        | 前台进程或服务运行时                               |

## Remote Orca Server or SSH?

当笔记本上的 Orca 应该拥有运行时并仅使用另一台机器运行选定的 worktrees 和终端时，使用 [SSH worktrees](/docs/remote/ssh)。

当另一台机器应该拥有完整的 Orca 运行时并为桌面、浏览器、移动端或自动化客户端保留共享会话时，使用 Remote Orca Server。

如果另一台机器是你已用 Orca 桌面应用使用的电脑（如 Windows PC 或 Mac mini），Remote Orca Server 通常是更简单的选择。它以已登录的用户身份运行，所以不需要 SSH 服务器或额外用户账户。两种选项仍需要两台电脑之间的网络路径（如 Tailscale 或相同网络）。

参见 [Ways to run Orca](/docs/remote/ways-to-run) 获取完整比较。

## Troubleshooting

### The server cannot start on a network home directory

一些网络文件系统无法创建 Unix sockets（`listen ENOTSUP`）或映射 SQLite 共享内存（`SQLITE_IOERR_SHMMAP`）。如果启动时看到任一错误，选择服务器上持久本地磁盘中你自己拥有的私有目录。

如果你[安装了 service](#orca-serve-as-a-service)，它会保留安装时选择的 profile。在更改路径之前，记下你的安装选项并保存你添加到 service unit 的自定义设置（如 `ORCA_TERMINAL_MEMORY_MAX`、`ORCA_TERMINAL_MEMORY_SWAP_MAX` 或 `ORCA_SERVE_GPU`），因为 `uninstall` 会删除旧的 unit 文件，而 `install` 不会复制手动编辑的 unit。然后用选中的旧 profile 运行 `orca-ide serve service uninstall`；先更改路径会指向不同的 service。

在 Linux 上，将下面的本地目录替换为你自己的。对于 service，将第二行替换为 `orca-ide serve service install` 和你之前使用的相同选项，然后把你保存的 unit 自定义重新应用到新 unit，运行 `systemctl --user daemon-reload`，并重启 service。[终端内存限制](#limit-terminal-memory-on-a-linux-server)在终端主机进程重启后同样适用。

```
export ORCA_USER_DATA_PATH=/path/to/local/orca-profile
orca-ide serve
```

后续启动和该 profile 的其他 CLI 命令使用相同的设置。空目录会启动一个全新 profile。你现有的设置和配对保留在原始目录中。

如果你直接启动 `orcad`，请改用 `ORCA_USER_DATA`。CLI 的 `--data-root` 选项只选择用 `--reclaim-stale-lock` 检查的目录。

### The Tailscale address is not listed

在服务器上确认 Tailscale 已连接，然后点击 **Address** 旁边的刷新按钮。两台电脑必须登录到相同的 tailnet。Tailscale IPv4 地址通常以 `100.` 开头。

### The server is disconnected

确认服务器电脑醒着、Orca 仍在运行，且 Tailscale 显示两台设备在线。如果一台设备无法到达另一台，检查你的 tailnet ACLs 或授权。

如果服务器行报告不兼容的协议版本，在两台电脑上更新 Orca。

### A Windows server is not reachable

如果客户端超时且服务器是 Windows PC，Windows Defender Firewall 可能阻止到 Orca 的入站连接。在服务器上，打开 **Windows Security → Firewall & network protection → Allow an app through firewall** 检查 Orca 在客户端连接的类型的网络上被允许。

仅在你信任的网络上允许 Orca（如你的家庭网络或 tailnet）。不要将公共网络（如咖啡馆或机场 Wi-Fi）标记为 **Private**，也不要仅为使配对工作就在 **Public** 网络上允许 Orca：该网络上的每个设备都可能尝试连接到 Orca。当两台电脑不共享你信任的网络时，用 Tailscale 连接它们替代。Microsoft 的 [Windows Firewall overview](https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/) 解释网络配置文件和应用规则。

如果 Orca 已在该网络上被允许但客户端仍超时，检查阻止规则。匹配的阻止规则覆盖允许规则，Windows 可以在有人关闭或取消 Orca 首次监听连接时出现的防火墙提示时创建一个。在服务器上，打开 **Windows Defender Firewall with Advanced Security → Inbound Rules** 查找操作为 **Block**、程序是已安装的 Orca 可执行文件、配置文件包含 **Private** 的启用规则。如果找到，让管理该 PC 防火墙的人（如果你是管理员就是你）仅审查 Private 配置文件的阻止。保留适用于 **Public** 网络的任何阻止，保持组织设置的规则不变。不要删除每个名为 Orca 的规则或关闭防火墙。Microsoft 的 [Windows Firewall rules](https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/rules) 解释阻止和允许规则如何交互。

用作服务器时保持 Orca 桌面应用打开且 PC 醒着。`orca serve service` 在 Windows 上尚不可用。

### The access link was shared with the wrong person

在桌面服务器上，打开 **Settings → Remote Orca Servers → Share this computer** 并点击 **Active links** 下链接旁边的 **Revoke**。

在无头服务器上（或从服务器上的 SSH shell 以运行 Orca 的用户——已配对桌面 CLI 不能通过 `--environment <server>` 管理服务器访问），运行：

```bash
orca pair devices --environment local
orca pair revoke <id> --environment local
```

列表显示设备名称、ID、访问类型和时间戳而不揭示配对凭据。撤销 ID 立即断开其活跃会话并移除通过它创建的链接的访问。运行 `orca pair`（或在桌面点击 **Create link**）为预期客户端创建新链接。

### The server cannot find an agent CLI

在服务器电脑上安装和认证该 CLI。远程会话使用服务器的 `PATH`、主目录和凭据——不是客户端的。

### `orca serve` advertises the wrong address

停止命令并用客户端可达的地址重启：

```bash
orca serve --pairing-address <reachable-tailscale-ip-or-hostname>
```

不要为远程客户端使用通配符地址或 `127.0.0.1`。

## Next steps

- 在 [Ways to run Orca](/docs/remote/ways-to-run) 中比较每种运行模式。
- 当笔记本应该拥有 Orca 运行时时使用 [SSH worktrees](/docs/remote/ssh)。
- 参见 [Orca CLI reference](/docs/cli/reference) 获取 `orca serve` 标志和自动化命令。