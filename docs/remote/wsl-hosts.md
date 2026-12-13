# WSL Hosts

Source: https://orca.dev/docs/wsl-hosts

在 Windows 上，Orca 可以使用 WSL 2 distro 作为主机。Orca 在 distro 内运行一个小型 Orca 服务器，所以该主机项目的 git、文件访问和终端原生地在 Linux 中运行而非通过 Windows 路径。

> **Windows only：** WSL 主机需要 Windows 上的 Orca 和 WSL 2 distro。WSL 1 distros 列出但无法运行主机。

## Turning WSL hosts on or off

WSL 主机默认开启。开关在 **Settings → Remote Orca servers** 的 **WSL hosts** 区域中，标注为 **WSL distros as hosts**。

关闭它时：

- 你不能添加新的 WSL 主机。
- 项目不能移到 WSL 主机上。
- Orca 不自行连接已保存的 WSL 主机。在你连接它之前，其项目、终端和文件预览不加载，打开终端也不连接它。
- 已保存的主机在你用 **Connect** 或 **Start** 手动连接一个，或点击侧边栏中其项目旁边的标记后继续服务其项目。连接在 distro 停止时启动它。之后主机在会话的其余时间自行重连。

## Adding a distro

1. 打开 **Settings → Remote Orca servers** 并在 **WSL hosts** 区域中点击 **Add WSL distro**。你也可以从 **Add a project** 开始，然后 **Add remote host… → Add WSL distro**。
1. 选择一个 distro。每个显示它是 **Running** 还是 **Stopped**。
1. 点击 **Add host**。

停止的 distro 也可以添加：按钮显示 **Start and add**，Orca 先启动 distro。首次设置在 distro 中安装并启动 Orca 服务器（可能需要一分钟）。

## Connect on launch

每个已保存的主机有 **Connect on launch** 开关（默认开启）。开启时，如果其 distro 已经在运行，Orca 在启动时连接该主机。Orca 永不为了在启动时连接而启动停止的 distro。要启动停止的 distro，点击 **Start**、在主机上打开终端或点击 **Connect**。WSL 主机关闭时，先连接主机：打开终端不连接或启动它。

## Moving `\\wsl.localhost` projects onto a host

从 `\\wsl.localhost\<distro>\…` 路径打开的项目保持从 Windows 运行直到被移动。要自己移动，从侧边栏中项目的菜单选择 **Move to &lt;distro&gt; host…**。

当 distro 运行时，Orca 还可能显示一张卡片提供将其项目移到主机上。**Not now** 隐藏一周，之后 Orca 再次询问；它永不代替你移动它们。**Don't ask again** 停止为该 distro 询问。

WSL 主机开启时，Orca 也可以自动移动 distro 的项目，但仅在 distro 已经运行且其终端、代理和自动化空闲时。它永不为这样做而启动停止的 distro，也不移动你选择了 **Not now** 或 **Don't ask again** 的 distro 的项目。

当你从 `\\wsl.localhost` 路径添加新文件夹时，**Add a project** 对话框提供将该 distro 作为主机运行。如果 distro 已经是主机，对话框改为提供在该主机上添加项目。

## Bots on WSL

在 Windows 上创建的 bot 运行其代理的 Windows 安装，所以在 WSL 内做的登录不算数。如果你的代理在 distro 内登录，创建 bot 时选择该 distro 的 WSL 主机作为电脑。

如果你的新项目默认主机是 WSL 主机，或你的 Windows 运行时默认是 WSL distro，New bot 在它已连接且能运行 bots 时为你选择该主机。否则 New bot 在此电脑上打开并说明原因。

## First setup downloads Node

Distro 中的 Orca 服务器在固定的 Node 运行时上运行，Orca 在首次设置时上传它。归档约 55 MB。为保持首次设置快速，Orca 在启动后约一分钟在后台下载它（仅在 WSL 主机开启且电脑上至少注册了一个用户 WSL distro 时）。没有 WSL 的电脑永远不下载它。如果该下载失败，首次连接改为下载它。