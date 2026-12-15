# Computer use

Source: https://orca.dev/docs/cli/computer-use

`orca computer` CLI 让代理检查和控制原生桌面应用——列出运行中的应用、读取 accessibility trees、点击控件、设置值、输入文本、滚动和截屏。当任务需要操作 OS 或第三方应用（而非终端或内置浏览器）时使用它。

> **Beta：** Computer use 按平台发布原生 helpers 并需要 Accessibility（macOS 上还需要 Screen
>   Recording）权限。命令界面足够稳定供 skills 构建，但标志名称可能仍会变化。

## First-time setup

检查运行时和权限：

```
orca status --json
orca computer permissions --json
orca computer capabilities --json
```

如果 `permissions` 报告缺失项，在 System Settings 中为 **Orca Computer Use** 授予 Accessibility（macOS 上还有 Screen Recording），然后重新运行 `permissions --json` 确认。

## Snapshot → act → snapshot

每次交互遵循相同的循环：读取应用当前状态、对特定元素操作，然后重新读取状态验证结果。

```
orca computer list-apps --json
orca computer get-app-state --app com.spotify.client --json
orca computer click --app com.spotify.client --element-index 42 --json
```

Element indexes 限定到最新的 `get-app-state` 结果且可能**稀疏**。在 `--json` 输出中从 `result.snapshot.treeText` 读取树。不要从 `elementCount` 发明索引。在导航、焦点变化、滚动或任何应用重新渲染后刷新状态再复用索引。

操作结果仅返回自上次状态以来该窗口变化的 accessibility-tree 行（`~` changed、`+` added、`-` removed），由 `snapshot.treeDiff` 标记；传入 `--full-tree` 获取整棵树。要在大型窗口中查找一个控件，`get-app-state --query <text>` 仅打印匹配元素及其祖先，`--max-elements <n>` 限制输出。超过快照限制的窗口在树被截断处显示 `... N more not shown (snapshot limit)`；`get-app-state --element-index <n>` 仅读取该元素的子树，所以传入被截断子项的父级来查看它们。

## Waiting for the app

不在动作之间 sleep，而是等待应用应该显示的下一个内容。`wait` 在条件成立时立即返回、打印匹配的元素或窗口，并在 `--timeout` 毫秒后以 `wait_timeout` 失败（默认 10000，最多 120000）：

```bash
orca computer wait --app com.apple.TextEdit --text "Saved" --json
orca computer wait --app com.apple.TextEdit --enabled "Continue" --json
orca computer wait --app com.apple.TextEdit --window-title "Save As" --json
```

`--text` 以与 `get-app-state --query` 相同的方式匹配元素行。`--enabled` 在包含文本的元素存在且没有一个被禁用时保持。`--window-title` 检查 `list-windows` 报告的窗口标题（Windows 上仅主窗口的）。`wait` 仅读取应用并在应用或窗口尚不存在时持续检查。`--enabled` 需要 provider 标记禁用元素的运行时（`capabilities` 中的 `supports.observation.disabledState`）。

## Multi-window apps

```bash
orca computer list-windows --app com.microsoft.edgemac --json
orca computer get-app-state --app com.microsoft.edgemac --window-id <id> --json
orca computer click --app com.microsoft.edgemac --window-id <id> --element-index 12 --json
```

当列出的 id 不是 `none` 时优先使用稳定的 `--window-id`；否则使用 `--window-index`。

## Selecting an app

优先使用 `list-apps` 返回的 bundle IDs：

```
orca computer get-app-state --app com.microsoft.edgemac --json
```

应用名称在无歧义时工作（`--app Spotify`）。仅在 bundle ID 和名称都冲突时使用 `--app pid:<number>`。

在 macOS 上，没有 Dock 图标的应用（如菜单栏应用）在显示窗口时被列出，标记为 `accessory: true`。

## Starting an app

`list-apps` 仅显示运行中的应用。要启动已关闭的应用而不把你从当前工作中拉走，使用 `launch-app`：

```
orca computer launch-app TextEdit --json
```

它请求 macOS 和 Windows 在后台启动应用并让已运行的应用保持不动。某些应用仍会自行前置，所以结果的 `delivery` 说明应用是否最终在前面。`--activate` 改为将其前置。Linux 尚不支持。

## Available actions

```
orca computer click --app <app> --element-index <i> --json
orca computer set-value --app <app> --element-index <i> --value "text" --json
orca computer type-text --app <app> --text "text" --json
orca computer type-text --app <app> --element-index <i> --text "text" --json
orca computer press-key --app <app> --key Return --json
orca computer hotkey --app <app> --key CmdOrCtrl+A --json
orca computer paste-text --app <app> --text "text" --json
orca computer scroll --app <app> --element-index <i> --direction down --json
orca computer drag --app <app> --from-x 100 --from-y 100 --to-x 300 --to-y 300 --json
orca computer perform-secondary-action --app <app> --element-index <i> --action <name> --json
```

优先使用语义操作（`click`、`set-value`、`perform-secondary-action`）而非原始 `type-text` 或 `press-key`——它们直接针对 accessibility 元素并在键盘输入无法存活的焦点变化中存活。

`hotkey` 和 `press-key` 拒绝退出或关闭应用、注销、锁屏、强制退出或结束会话的快捷键（如 macOS 上的 `Cmd+Q`、`Shift+Cmd+Q`、`Ctrl+Cmd+Q` 和 `Option+Cmd+Esc`，Windows 上的 `Alt+F4` 和 `Win+L`，Linux 上的 `Ctrl+Q`、`Alt+F4`、`Super+L` 和 `Ctrl+Alt+Delete`）。错误代码是 `system_shortcut_blocked`。传入 `--allow-system-shortcut` 仍然发送。

`type-text --element-index <i>` 在该字段的 caret 处插入文本而不聚焦它或将其窗口前置。在 macOS、Linux 和 Windows 上工作。在 macOS 上，以及通过 UI Automation value 写入的 Windows 字段中，不报告 caret 的字段在末尾接收文本。应用仍可以响应而前置其自身窗口，所以检查 `action.delivery`。

在 macOS 上，操作在后台运行：目标应用不被前置、你的最前应用和 key window 保持不动、指针不移动，所以你可以在代理驱动另一个窗口时继续工作。每个操作结果报告 `action.delivery`（`background` 或 `foreground`）。仅在应用忽略后台输入时传入 `--restore-window`（如 Chromium 或 Electron 应用中的拖拽或游戏）；它前置应用并使用真实指针和键盘，除非你同时移动了它否则指针回到原位。不接受焦点的窗口（如某些 start windows）在没有东西覆盖该点时仍接收点击，之后你的前台应用回来（除非点击打开了什么）。捆绑的 skill 告诉代理永远不要自行添加它：它们先问你，错误消息也这么说。弹出菜单和 web `<select>` 控件用 `set-value` 设置而非点击。在 Linux 上，通过 accessibility actions 的元素点击、`set-value`、`type-text --element-index` 和次要操作在后台运行；需要真实指针或聚焦窗口的操作被拒绝除非传入 `--restore-window`。在 Wayland 上即使有它也被拒绝（因为合成输入永远不到达原生窗口）。在 Windows 上，元素点击、`set-value`（包括滑块）、滚动和次要操作（`Invoke`、`Toggle`、`Select`、`Expand`、`Collapse`、`ScrollToVisible`）在控件支持时通过 UI Automation 进行（不移动指针或发送按键）。`type-text --element-index` 对文本框也在那里工作。某些应用仍以此方式驱动时前置其自身窗口（WPF 应用对大多数这些如此），所以目标窗口前置时 `action.delivery` 报告 `foreground`。需要真实鼠标的操作（如坐标点击、右键和拖拽）被拒绝除非传入 `--restore-window`；那时仅目标窗口前置且指针回到原位。键盘输入（不带索引的 `type-text`、`press-key`、`hotkey`、`paste-text`）在窗口不在前面时以相同方式被拒绝。

当 accessibility 定位失败时，小心地回退到坐标：

```bash
orca computer click --app com.apple.Safari --x 120 --y 340 --json
orca computer drag --app <app> --from-element-index 3 --to-element-index 9 --json
```

## Sensitive input

通过 stdin 传递密钥使其不落入 shell history：

```
printf '%s' "$TEXT" | orca computer set-value \
  --app com.apple.Safari --element-index 7 --value-stdin --json
```

`--text-stdin` 对 `type-text` 和 `paste-text` 同样工作。

在 Linux 和 Windows 上，操作 payload 在 helper 运行时也短暂通过本地操作文件。Stdin 将密钥排除在 shell history 之外但不隐藏它们免受每个本地观察者的影响；除非任务明确要求否则避免发送密钥。

## Screenshots

`get-app-state` 返回 accessibility tree 和（默认）截图。用 `--json`，图像字节写入磁盘且路径在 `screenshot.path` 中返回而非嵌入响应。不需要像素时传入 `--no-screenshot`（更快、更小 payload），或 `--restore-window` 在捕获前将隐藏或最小化的窗口带入视图。要保留像素但发送更少字节：`--screenshot-scale 1` 将图像限制为每窗口点一个像素（Retina 捕获通常是两个）、`--screenshot-max-edge <px>` 限制其较长边，`--screenshot-format jpeg` 编码为 JPEG；`screenshot.format` 和 `screenshot.scale` 说明返回了什么。在 macOS 上，最小化、隐藏或位于另一个 Stage Manager stage 中的窗口没有像素（截图失败但 accessibility tree 仍返回）；另一个 Space 上的窗口被捕获。

在 Wayland 上，截图在 KDE Plasma、Hyprland 和 Sway 上工作。在 Hyprland 和 Sway 上需要 `grim`、GdkPixbuf 和 `hyprctl` 或 `swaymsg`；Orca 按进程 ID 和标题查找目标窗口并捕获其区域（所以重叠的窗口可能显示在图像中）。

在 KDE Plasma 上，Orca 问 KWin 窗口在哪、通过 `xdg-desktop-portal`（带 `xdg-desktop-portal-kde`）截取桌面截图并裁剪到窗口。Portal 将截图保存在你的 Pictures 文件夹中；Orca 读取并删除它。第一次截图使桌面询问应用是否可以截图。回答提示，然后重新运行 `get-app-state`。如果在 `get-app-state` 放弃等待后回答了提示，portal 可能将该截图留在 Pictures 中。如果拒绝，截图持续失败直到你在桌面权限设置中再次允许它们。被另一个窗口覆盖的 KDE 窗口返回截图错误而非另一个窗口的图像。

GNOME 不告诉应用窗口在哪，所以返回截图错误。在任何 Wayland 桌面上，当窗口最小化或在另一个工作区、匹配多个窗口，或大小与其 accessibility bounds 不同时，`get-app-state` 返回带截图错误的 accessibility tree。

## Use it from an agent

发布的 `orca-computer-use` skill 将相同的命令界面与安全指导打包在一起。安装到代理的 skill 目录中：

```
npx skills add https://github.com/stablyai/orca --skill orca-computer-use
```

参见 [Skills registry & MCP](/docs/cli/skills) 了解 skills 如何被发现。

该 skill 之前命名为 `computer-use`。使用旧名称的现有 Orca CLI 请求仍受支持。代理调用使用 `$orca-computer-use`。Orca 通过其 skill updater 迁移已验证的未编辑安装并保留编辑过的副本。旧的共享文件夹可能作为转发链接为现有代理配置文件保留。

## Next steps

- [Orca CLI overview](/docs/cli/overview) — CLI 界面的其余部分（worktrees、terminal、browser）。
- [Skills registry & MCP](/docs/cli/skills) — 将此 CLI 分发给代理。