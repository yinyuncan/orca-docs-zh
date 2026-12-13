# 安装

Source: https://orca.dev/docs/install

## 下载

Orca 是一个桌面应用。从 GitHub 下载适合你平台的最新版本：

- **macOS：** [Apple Silicon](https://github.com/stablyai/orca/releases/latest/download/orca-macos-arm64.dmg) · [Intel](https://github.com/stablyai/orca/releases/latest/download/orca-macos-x64.dmg)
- **Windows：** [x64 安装程序](https://github.com/stablyai/orca/releases/latest/download/orca-windows-setup.exe) · [ARM64 安装程序](https://github.com/stablyai/orca/releases/latest/download/orca-windows-setup-arm64.exe)
- **Linux：** AppImage [x64](https://github.com/stablyai/orca/releases/latest/download/orca-linux.AppImage) · [arm64](https://github.com/stablyai/orca/releases/latest/download/orca-linux-arm64.AppImage) · [.deb](https://github.com/stablyai/orca/releases) · [.rpm](https://github.com/stablyai/orca/releases) — 参见 [Linux](#linux) 了解如何选择
- 旧版本：[GitHub Releases](https://github.com/stablyai/orca/releases)。

### Homebrew（macOS）

Orca 也以 Homebrew cask 的形式发布，每次稳定版发布时自动更新：

```
brew install --cask stablyai/orca/orca
```

`brew upgrade --cask stablyai/orca/orca` 可获取新的稳定版本。请始终使用完整名称：单独的 `orca` 是一个无关的 Plotly cask。该 cask 跟踪 stable 通道——如需 RC 构建版，请使用上面的 GitHub Releases 链接或应用内 **检查更新** 流程（参见 [更新](#updates)）。

## 首次启动

首次启动时 Orca 会：

- 请求访问你的主目录，以便添加仓库。
- 如果存在 `~/.claude`、`~/.codex` 和 Ghostty 终端设置，则提供导入选项。
- 将你带到空的着陆页面，在那里添加你的第一个仓库。

## 更新

Orca 从 **stable** 通道检查更新。在 **Settings → General → Orca Updates** 下，选择 **Check** 仅检查而不自动安装，**Install** 自动下载、安装并重新启动，或 **Off** 停止后台检查。已有安装默认使用 Check。设为 Off 后仍可手动检查，除非团队策略禁用了它；团队强制更新可以覆盖本地设置。自动安装遵循你的检查频率、通道和更新延迟。如果安装会终止正在运行或正在启动的进程内终端、WSL 移动正在进行中、或窗口状态无法保存，Orca 会等待。代理 CLI 更新检查在 **Settings → Agents** 下有单独的开关。

当代理需要恢复或更新需要注意时，状态栏会显示一个药丸标识。点击它可查看代理恢复操作以及 Orca、服务器、技能和代理 CLI 的更新。

稳定版经过审核；**RC（Release Candidate）** 构建版首先发布新功能，通常每天更新。

在 Linux 上，Orca 能否自行应用更新取决于你安装了哪个包。选择前请参见 [Linux](#linux)。

RC 通道没有永久性的应用内 opt-in。**检查更新** 上的修饰键点击（[Settings → General → Updates](/docs/settings/reference)，或应用菜单 / 帮助菜单）：

| 修饰键                                                | 效果                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| **Shift+点击**                                        | 包含最新的 **RC** 预发布版                                                     |
| **Cmd+点击**（macOS）/ **Ctrl+点击**（Windows/Linux） | 最新的 **perf** 标签预发布版                                                   |
| **Option+点击**（仅 macOS）                           | 选择通过 Orca 兼容性检查的**已验证本地 macOS 构建版**                          |

你也可以直接从 [GitHub Releases 页面](https://github.com/stablyai/orca/releases) 下载任何构建版。

> **不喜欢当前更新：** 旧版本始终可在 [GitHub Releases 页面](https://github.com/stablyai/orca/releases) 获取。如果你回退，Orca 不会强制降级你的 worktree 数据。

## 平台说明

### macOS

Orca 需要 macOS 13.4 或更高版本。较旧的 Mac 通过应用内更新器保持在其最后兼容的版本上；macOS 13.0–13.3 的用户可以先更新 macOS 再升级 Orca。Orca 已签名并公证。首次启动时 macOS 可能仍会要求你确认——这对基于 Electron 的应用来说是正常的。

### Windows

默认 shell 可以在 [Settings → Terminal](/docs/settings/reference) 下设置为 PowerShell 或 CMD。大多数用户希望使用 PowerShell。内置的 `orca` 命令是原生程序，因此无需 Visual C++ Redistributable 即可运行。

在 Windows on Arm 上，使用 ARM64 安装程序获取原生构建版。其自动更新保持在 ARM64 更新通道上。

### Linux

每个发布版本提供三种 Linux 包——**AppImage**、**.deb** 和 **.rpm**——x64 和 arm64 均有。它们包含相同的应用，区别在于更新如何到达你，据此选择即可。

| 包            | 适用场景                                                  | 更新方式                                                            |
| ------------- | --------------------------------------------------------- | ------------------------------------------------------------------- |
| **AppImage**  | 你希望 Orca 像 macOS 和 Windows 一样自动更新              | Orca 下载并就地应用更新                                             |
| **`.deb`**    | 你在 Debian 或 Ubuntu 上用 `apt` 管理软件                 | Orca 告知有新版本并给你安装命令                                     |
| **`.rpm`**    | 你用 `dnf`、`yum` 或 `zypper` 管理软件                    | 与 `.deb` 相同                                                      |

AppImage 每个架构有稳定的下载链接——x64 为 [`orca-linux.AppImage`](https://github.com/stablyai/orca/releases/latest/download/orca-linux.AppImage)，arm64 为 [`orca-linux-arm64.AppImage`](https://github.com/stablyai/orca/releases/latest/download/orca-linux-arm64.AppImage)——首次运行前需要 `chmod +x`，因为 GitHub release 资产不携带权限位。`.deb` 和 `.rpm` 文件名包含版本和架构，且两种格式的架构拼写不同（`orca-ide_<version>_amd64.deb` 或 `_arm64.deb`；`orca-ide-<version>.x86_64.rpm` 或 `.aarch64.rpm`），所以请从 [Releases 页面](https://github.com/stablyai/orca/releases) 获取，而非固定 URL。

#### 更新工作原理

**AppImage 自动更新。** 如果你想要自动更新就选它。Orca 检查新版本，你点击 **Update**，它就就地替换 AppImage——与 macOS 和 Windows 相同的流程。

**`.deb` 和 `.rpm` 不自动更新。** Orca 仍会检测到新版本并下载包，然后给你一个 **复制安装命令** 按钮。请复制而非重新输入：Orca 将每个程序解析为可信系统目录中的绝对路径，并对包路径使用单引号，所以粘贴出来的内容类似这样：

```
/usr/bin/sudo /usr/bin/apt -o Binary::file::APT::Sandbox::User=root install -- '/home/you/.cache/orca-updater/pending/orca-ide_1.4.194_amd64.deb'
```

出现哪个包管理器取决于你的系统实际有什么：`.deb` 用 `apt`，没有则用 `dpkg -i`；`.rpm` 依次尝试 `zypper`、`dnf`、`yum`，最后 `rpm -Uvh`。下载目录遵循 `XDG_CACHE_HOME`（如果已设置），否则回退到 `~/.cache`。

**运行命令前退出 Orca**，安装完成后再重新打开。你正在替换一个正在运行的应用的文件，包管理器无法在活跃进程下面安全地交换它们。Orca 故意不为你提升权限：安装系统包需要 root，`orca serve` 以非特权用户运行，无头机器没有认证代理来提示。VS Code 和 Signal 在 `.deb` 上做了同样的选择。

**发行版管理的构建版不受干扰。** 如果你运行的是重新打包的 Orca——AUR 构建版、Nix derivation——Orca 会发现它可驱动的包管理器都不拥有这个安装，就不再提供永远无法应用的下载。它仍会报告新版本存在，你可以按正常方式更新。

> **计划中：签名的 apt/yum 仓库：** [#18086](https://github.com/stablyai/orca/issues/18086) 跟踪发布一个签名仓库，让你的 OS 包管理器像管理其他所有软件一样管理 Orca 更新。目前尚不存在——如今 `.deb` 和 `.rpm` 更新就是上面描述的手动步骤。

#### CLI 命令是 `orca-ide`

在 Linux 上，[Orca CLI](/docs/cli/reference) 安装为 **`orca-ide`**，而非 `orca`。GNOME Orca——Ubuntu 和其他 GNOME 桌面默认附带的屏幕阅读器——已经占用了 `/usr/bin/orca`，Orca 不会覆盖它。`.deb` 和 `.rpm` 包也命名为 `orca-ide`，原因相同。

- `.deb` 和 `.rpm` 在安装时将 `orca-ide` 放入你的 `PATH`，路径为 `/usr/bin/orca-ide`。
- 使用 AppImage 时，从 [Settings → General → Orca CLI](/docs/settings/reference) 注册 CLI。这会安装 `~/.local/bin/orca-ide`。
- 在 Orca 自己的终端内，单独的 `orca` 即可使用。Orca 在其管理的终端的 `PATH` 上放置一个 shim，使其中运行的代理和脚本与 macOS 和 Windows 上使用相同的命令。
- 在无头主机上，打包的 `orca serve` 启动时会在 `~/.local/bin` 写入一个单独的 `orca`，除非已有它不拥有的同名文件。它在启动*期间*写入，所以永远不会是启动服务器的东西——首次启动始终是 [`orca-ide serve`](/docs/remote/servers)。

不要用 `command -v orca` 来验证：在 GNOME 桌面上它会成功并解析到屏幕阅读器。在你自己的 shell 中使用 `orca-ide`，在 Orca 内部使用 `orca`。如果你想在任何地方都用短名称且不使用屏幕阅读器，自己创建链接：

```
ln -s "$(command -v orca-ide)" ~/.local/bin/orca
```