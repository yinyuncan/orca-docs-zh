# Terminal

Source: https://orca.dev/docs/terminal

Orca 的终端是基于 xterm.js 的终端（与 VS Code 相同），加上为 AI 代理工作流调优的一些附加功能。


![Ghostty 风格终端——首次启动时即可导入你的 Ghostty 主题、字体与光标](/assets/posters/ghostty-style-terminal.jpg)

*Ghostty 风格终端——首次启动时即可导入你的 Ghostty 主题、字体与光标*

## Panes & tabs

终端就是标签页——参见 [Tabs, panes & split layouts](/docs/model/tabs-panes-splits)。分割终端面板给你两个并排的 shell。终端面板即使在其标签页中是唯一面板时也有关闭按钮。

代理终端标签页显示代理身份加实时状态：working、waiting for input、completed 或 completed-but-unread。对于 Claude 和 Codex，当 Orca 能将面板映射到该会话时，标签页标题还可以显示 **AI Vault conversation name**（自定义标题/线程名）——手动重命名仍然优先。移到后台的终端在你返回时重新附加到自己的标签页，而非打开重复项。在退出前刚关闭的面板不再在重新启动时恢复，拖出面板到自己的标签页也不再同时出现在两个标签页中。

桌面 Orca 可以在每个窗口最多两个挂载的隐藏面板中保持内联图片，同时输出保持连续。切换离开时面板需要至少一张已放置的图片才符合条件。仍在解码或仅上传过的 Kitty 图片可能丢失，投递间隙或冷恢复后的恢复可以还原文字而不含图形。

## Agent launch commands

macOS 和 Linux 上的长或多行代理启动命令完整到达代理而非被截断或逐行运行，启动命令用真正的 Enter 提交。这些适用于更新后打开的终端；已经打开的终端保持之前的行为直到你重新打开它。

## Resource Manager terminals

**Resources** 视图在桌面应用和已配对 web 客户端中都能工作（页面可见时）。单独的 **PTYs** 视图管理本地桌面终端；web 客户端不能结束那些终端。

**Refresh** 发现自上次观察以来创建的终端。**End** 要求主机能检查所选终端的身份、代理所有权和附件后再停止它。较旧的主机、模糊的所有权或失去联系无法建立安全的 End 结果。

如果 **End** 不可用因为终端主机缺少支持，从终端标签页或其主机上手动结束终端。

确认的 **End** 像 **Close** 一样移除保存的终端历史。如果在清理待处理时较新的终端替换了所选的，该较新终端保留在清单中并保留其历史。

## TUI clipboard (OSC 52)

许多终端 UI（Zellij、tmux、Neovim、fzf、Grok）通过 **OSC 52** 而非 OS 剪贴板 API 复制。Orca **默认**允许这些写入，所以 copy-from-remote/TUI 在 SSH 上以与本地相同的方式工作。

切换：[Settings → Terminal → Allow TUI Clipboard Writes (OSC 52)](/docs/settings/reference)。

## Predictive typing on remote terminals

对于较慢的 SSH 或远程 Orca Server 连接，打开 **Settings → Terminal → Remote predictive local echo**。它默认为 **Off**。选择 **Auto** 在高延迟连接上预测输入，或选择 **Always** 在 prompt 确认 echo 后预测。Orca 在主机确认之前显示预测字符；密码和隐藏光标的屏幕保持隐藏。你可以将模式应用到所有远程主机，或为单个主机覆盖，并为预测文本样式选择 **Underline**、**Dim** 或 **None**。参见 [Settings](/docs/settings/reference#terminal)。

## Search

`Cmd-F` 打开 find-in-scrollback。查找栏报告当前匹配和总数，带大小写、正则和匹配导航。再按 `Cmd-F` / `Ctrl-F` 聚焦并选择查询；`Escape` 关闭栏。其聚焦和关闭行为与编辑器搜索栏一致。

## Link actions

终端链接上的普通点击（HTTP/OSC 8 URL、文件路径、工作区、终端或任务句柄）打开一个紧凑的操作弹出窗口而非立即导航。本地 web 链接和能力验证的已配对运行时拥有的链接提供 **Orca Browser** 和 **System Browser**；来自较旧运行时的链接仅系统浏览器。主机路由的 SSH 链接遵循[链接路由](/docs/browser/overview#link-routing)。当主机的 SSH 浏览设为 **This device** 时，它们在 Orca 标签页中打开（仅在链接在 Orca 中打开时从此设备浏览）；否则保持仅系统浏览器。Web 链接还获得 **Copy link**，复制解析后的 URL（包括隐藏的 OSC 8 目标）而不关闭弹出窗口——文件和工作区目标保持不变。`Cmd`-click（macOS）/ `Ctrl`-click（Windows / Linux）仍直接打开，`Shift+Cmd` / `Shift+Ctrl`-click 仍使用[链接路由](/docs/browser/overview#link-routing)的替代方式。

在 [Settings → Browser → Terminal URL clicks](/docs/settings/reference) 下，选择普通 URL 点击是打开操作菜单、直接打开还是等待修饰键。单独设置中键 URL 行为。修饰键点击仍可用于一次性替代路由。

可预览的 HTML 文件链接可以从本地、SSH 和已配对运行时工作区在 Orca 中打开；远程文件行还提供 **Download & open with default app**。如果链接的文件已在同级工作区标签页中打开，Orca 激活该标签页而非打开重复项。参见 [HTML viewers](/docs/editing/viewers#html)。

在 [Settings → Browser → Show terminal link actions](/docs/settings/reference) 下关闭弹出窗口。关闭后，打开链接需要修饰键点击。

## Copy terminal context

右键点击终端并选择 **Copy Context** 从该面板复制有界转录。当你想将近期代理输出粘贴到另一个工具而不启动 Orca fork 时使用它。

使用终端标签页上下文菜单中的 **Copy Session ID** 复制会话标识符，用于脚本、支持请求或其他工具。

## Reset Terminal

如果崩溃的程序留下卡住的键盘或鼠标模式，右键点击终端并选择 **Reset Terminal**。它在主机和面板上清除残留的输入模式而不重启 shell——当 `Shift+Enter` 或修饰键停止到达应用时很有用。

Orca 不再仅因为合理猜测程序已死就切换这些模式，所以活跃的程序在 Ctrl+C 后保持其键盘模式。SSH 终端以与本地相同的方式清理崩溃的程序。

## Dropping files and screenshots

将文件 drop 到终端上在 prompt 处粘贴其路径。macOS 截图缩略图可以 drop 到本地 Claude Code 终端或新工作区编辑器中；Orca 给代理临时图片的可读副本以便它能实际打开它。如果 drop 的文件被跳过，通知告诉你原因。

## Pasted and dropped images

当你在终端中粘贴或 drop 本地图片时，Orca 在面板标题中显示它。悬停图片 chip 查看缩略图和路径，或点击在 Orca 中打开文件。每个挂载的面板保留其最近四张图片。在窄面板中水平滚动 chip 条以到达较早的图片。在 **Settings → Terminal → Pasted and dropped image previews** 中关闭 chips。

## Themes

终端颜色主题在 [Settings → Terminal](/docs/settings/reference) 下可配置。Orca 自带流行主题库并允许你自定义其中任何一个。

如果你导入了 Ghostty 颜色，在 Orca 中选择终端主题会应用该主题的颜色。你不需要移除 Ghostty 配置来切换主题。

## Color contrast

在 **Settings → Terminal → Rendering → Color Contrast** 下，选择 **Automatic** 让 Orca 保持终端文字可读、**Off** 保留主题的 dim 和 Powerline 颜色，或 **Custom** 设置 1 到 21 的对比度目标。

## Ghostty import

如果你使用 Ghostty，Orca 可以在首次启动时导入其主题、字体和光标配置。之后可以从 [Settings → Terminal → Import from Ghostty](/docs/settings/reference) 重新运行导入。

## Warp theme import

如果你在 Warp 中收集了主题，在 [Settings → Terminal](/docs/settings/reference) 下的终端主题选择器中点击 **Import themes from Warp** 将它们作为 Orca 终端主题带入。Orca 扫描当前 OS 的 Warp 主题目录（macOS 上 `~/.warp/themes`，Linux 上 `$XDG_DATA_HOME/warp-terminal/themes`，Windows 上 `%APPDATA%\warp\Warp\data\themes`）并让你选择要导入哪些 YAML 主题。旁边的按钮 **Import from YAML** 使用相同的选择器指向任何 Warp 格式 `.yaml`/`.yml` 文件的文件夹——当你在默认位置之外存储主题时很有用。

导入的主题与 Orca 的内置主题一起出现在主题下拉菜单中。

## Terminal capabilities for tools

Orca 桌面终端渲染 24-bit 颜色、OSC 8 超链接和内联栅格图片。终端的图片渲染器支持 Kitty graphics、Sixel 和 iTerm2 inline pictures（当 **Settings → Terminal → Inline Images** 启用时）。

| 信号                        | 含义                                                                                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `TERM_PROGRAM=Orca`         | 直接 Orca 终端的身份。启动工具时保留它。                                                                                                      |
| `COLORTERM=truecolor`       | 程序可以输出 24-bit 颜色。                                                                                                                    |
| `FORCE_HYPERLINK=1`         | Orca 可以打开 OSC 8 超链接。遵循此环境变量的工具可以输出它们。                                                                                |
| `ORCA_IMAGE_PROTOCOL=kitty` | 内联图片启用且有支持查看器的新终端的启动提示。Kitty 是栅格图片的首选编码器。                                                                  |

优先使用 Kitty graphics query 进行实时图片检测。在主设备属性 query 之前发送直接的 `a=q` query，并在有界截止时间内等待图形回复。Orca 在渲染器就绪时在其主设备属性中广告 Sixel。终端设置和查看器可能在启动后改变。

无头 Orca 主机上的本地 CLI 启动不带图片提示启动。之后附加桌面按其设置在该查看器中启用渲染，但运行中的 shell 保持其启动环境。

在 tmux 中，使用多路复用器的能力信息。面板内的 `TERM_PROGRAM` 描述 tmux，从 Orca 客户端继承的环境变量可能比该附加持续更久。对于 OSC 8，使用支持超链接的 tmux 版本并为任何匹配的、支持它的外层终端类型设置 `hyperlinks` 终端特性。`tmux display-message -p '#{client_termname} #{client_termfeatures}'` 显示附加客户端的终端类型和特性。tmux 内的 Kitty graphics 支持取决于多路复用器及其附加查看器。

## macOS and Linux shell

默认情况下，macOS 和 Linux 上的本地终端面板以 **login shell**（`-l`）打开你的系统 shell（`$SHELL`）。使用默认参数时：

- **zsh** 从 `$ZDOTDIR`（或主目录 `~` 如果未设置）按顺序读取 `.zshenv`、`.zprofile`、`.zshrc` 和 `.zlogin`。每个用户文件跟随其系统对应文件（`zshenv`、`zprofile`、`zshrc`、`zlogin`），通常在 `/etc` 或 `/etc/zsh` 下。
- **bash** 读取 `/etc/profile`，然后读取 `~/.bash_profile`、`~/.bash_login` 或 `~/.profile` 中第一个存在的。它**不**单独读取 `~/.bashrc`。如果你的 `PATH` 或版本管理器设置（nvm、asdf、mise）在 `~/.bashrc` 中，从登录文件中 source 它——许多发行版的默认 `~/.profile` 或 `~/.bash_profile` 已经这样做：

  ```bash
  [ -n "${BASH_VERSION:-}" ] && [ -f "$HOME/.bashrc" ] && . "$HOME/.bashrc"
  ```

  该守卫让也读取 `~/.profile` 的非 bash shell 不加载仅 bash 的设置（即使启用了 `set -u`）。仅在 bash 读取的登录文件尚未 source `~/.bashrc` 时添加它。

当 Orca 使用其 bash 集成包装器时，它用 `--rcfile` 而非 `-l` 启动 bash。包装器 source 相同的登录文件而不单独 source `~/.bashrc`；bash 本身不在 login 模式中。

要打开不同的 shell，在 [Settings → Terminal → Default shell](/docs/settings/reference) 下选择 **Custom shell**。在 **Advanced → Shell arguments / Custom args** 下，保持 **-l (default)** 作为登录 shell 或每行输入一个替代参数（例如 `--rcfile` 和其路径各占一行）用于普通本地面板。空列表不请求参数：未包装的交互式 bash 然后读取 `~/.bashrc` 而非登录文件。当终端守护进程不可用时，Orca 的 bash 或 zsh 集成可以覆盖自定义参数并保留 login 启动。代理启动、启动命令和一次性 shell 选择不使用此参数设置。

## Windows shell

Windows 上的默认 shell 在 [Settings → Terminal](/docs/settings/reference) 下可在 PowerShell、Command Prompt 和 WSL 之间配置。当 `wsl.exe --status` 成功时自动提供 WSL。该设置影响新的本地面板；现有面板和 SSH shell 保持当前行为。标签栏上的 **+** 下拉菜单也显示子菜单，让你可以在不更改默认的情况下在任何 shell 中打开一次性标签页。

对于 WSL 文件系统上的仓库（`\\wsl.localhost\...`），Orca 通过 `wsl.exe -d <distro>` 启动。对于在 WSL 中打开的 Windows 路径仓库，Orca 将 cwd 转换为 `/mnt/<drive>/...` 并放入 login bash。

Orca 在托管的 WSL 终端中自动提供 [Orca CLI](/docs/cli/overview)。

## Windows administrator mode

打开 **Settings → Terminal → Administrator mode** 查看 Orca 应用是以 **Administrator** 还是 **Standard user** 运行。**Unable to determine** 表示 Orca 无法读取其 Windows 提权状态。现有终端可能与应用的权限不同。

在已安装的 Windows 应用中，选择 **Restart as administrator**，审查确认，然后用你常用的账户批准 Windows 的提示。批准后，Orca 替换其当前本地终端主机。这结束该主机的终端和运行中的代理；恢复的终端标签页打开新的管理员 shell。SSH 和 WSL 权限仍在其主机上控制。保留在较旧主机上的终端保持其原始权限。

如果你取消 Windows 的提示或提权失败，Orca 以之前的权限重新打开并保留其终端会话。

对于手动启动，完成本地终端工作并退出 Orca。在 Windows 开始菜单中找到 Orca，右键点击并选择 **Run as administrator**。如果新终端仍有普通权限，使用 **Settings → Terminal → Manage Sessions → Restart daemon**。这结束当前本地主机上的终端；新打开的本地 shell 继承管理员应用的权限。该设置的手动说明包含到 Manage Sessions 的直接链接。

要检查 PowerShell 终端自身的权限，运行：

```powershell
([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
```

`True` 表示该 PowerShell 进程有管理员权限。

管理员模式适用于整个应用。在外部 PowerShell 窗口中运行 `orca` 命令时，以与 Orca 相同的管理员模式运行该窗口。

要返回普通权限，完成并关闭所有本地终端会话，退出 Orca，正常启动它。关闭会话让保留的终端主机在 Orca 断开后退役；留下运行中的会话可能在应用退出后仍保留管理员主机。Administrator 状态提供 **Standard mode guide** 附带这些步骤。

## Shortcuts

- `Cmd-T` — 当前 worktree 中的新终端标签页。
- `Cmd-Alt-T`（macOS）— 使用你的默认代理的新代理标签页。在 Linux 和 Windows 上此组合键未绑定；在 [Settings → Shortcuts](/docs/settings/reference) 下分配一个（搜索 "New agent tab"）。每个支持的代理也有自己的每代理 "New agent tab" 操作——绑定组合键直接启动特定 CLI 而不经过默认。
- `Cmd-W` — 关闭当前标签页。
- `Cmd-D`（macOS）/ `Ctrl-Shift-D`（Windows / Linux）— 向右分割。
- `Cmd-Shift-D`（macOS）/ `Alt-Shift-D`（Windows / Linux）— 向下分割。

## Native key bindings

Orca 广告 kitty keyboard protocol，所以终端应用看到真正的 `Shift+Enter`、`Ctrl+Enter` 和其他修饰键感知按键——绑定在 Orca 中与在 Ghostty、WezTerm 或你的原生终端中一样工作。在 macOS 上，`Option`/`Alt` 快捷键在 ABC 键盘上以默认 **Auto** 模式到达终端应用。


对于 macOS 上的日式 JIS 键盘，如果你想让物理 Yen 键在终端会话中发送反斜杠，请启用 **Settings → Terminal → JIS Yen (¥) to Backslash (\\)**。

![通过 kitty 键盘协议实现的原生按键绑定——Shift+Enter 等组合键会像在独立终端中一样直达代理 CLI](/assets/posters/keyboard-native.jpg)

*通过 kitty 键盘协议实现的原生按键绑定——Shift+Enter 等组合键会像在独立终端中一样直达代理 CLI*

## Floating terminal

浮动终端是一个全局 shell 界面，始终一个组合键之隔，无论你在哪个 worktree 或标签页上。新安装默认开启。

- 用 `Cmd+Option+A`（macOS）/ `Ctrl+Alt+A`（Linux/Windows）切换。相同组合键在面板已打开时聚焦它，已聚焦时关闭它。
- 点击窗口边缘的浮动按钮，或在 [Settings → Terminal → Floating terminal](/docs/settings/reference) 下将触发器移到状态栏。
- 在同一设置下设置起始工作目录（默认 `~`）以便新浮动标签页落在你期望的位置。
- 浮动面板托管自己的标签页并支持编排设置——在不占用 worktree 面板的情况下启动后台运行。

## Quick Commands

Quick Commands 保存你经常运行的终端命令，如 `npm run dev`、`pnpm test` 或项目特定的设置脚本。它们还可以为 Claude 和 Codex 等启动时提示代理保存可复用的代理提示。从 **Settings → Quick Commands** 或标签栏的 **Add command** 按钮创建它们，然后从 worktree 标签栏中的 Quick Commands 分割按钮或终端上下文菜单运行它们。

每个命令有标签、命令文本和范围。使用 **Global** 用于处处适用的命令，或使用 **Project** 仅在特定仓库的 worktrees 中显示命令。标签栏按钮打开新终端标签页并运行命令；终端上下文菜单可以将命令插入当前终端。使用命令行的复制控件（Settings 列表、标签栏菜单或[移动端 Quick Commands](/docs/mobile/companion#quick-commands)）将命令体放到剪贴板上。

当你与已配对的 [Remote Orca Server](/docs/remote/servers)（或其他执行主机）一起工作时，选择器可以并排显示 **local and remote** 集合，按主机标注（例如 _Local Mac_ 和 _Orca Server_）。**Saved on** 是命令存储的位置；运行命令仍在调用它的终端或工作区中执行——所以客户端拥有的命令可以在远程 worktree 内运行。不广告多主机 Quick Commands 的较旧服务器回退到仅本地列表。