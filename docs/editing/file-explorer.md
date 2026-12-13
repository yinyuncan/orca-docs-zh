# 文件浏览器与外部拖放

Source: https://orca.dev/docs/editing/file-explorer

文件浏览器位于每个工作区的右侧面板，在 **Files** 下。它实时跟踪你磁盘上的文件——创建、重命名、删除和移动都映射到文件系统操作，所以外部更改（比如来自代理的）立即显示。目录列表先排目录再排文件，使用**自然（数字感知）名称顺序**——`9`、`99`、`100` 而非字典序 `100`、`99`。相同的排序适用于 SSH、远程运行时、Source Control 树节点、文件夹选择器和移动端文件树。

在更新的 SSH 和配对服务器上，大远程文件夹在滚动时加载更多条目。大文件夹未完全加载时更新主机服务器。

当 worktree 使用 git **sparse checkout** 时，浏览器将其树限定到 checkout 的目录，使你落在实际工作的文件夹上而非整个仓库。

## 外部拖放

Drop 精确落在你指向的位置——文件树、项目侧边栏、编辑器、标签栏或光标下的特定终端面板——而非活跃的工作区。

- 从 Finder/Explorer 将文件 drop 到文件树中复制它们。
- 将图片 drop 到 markdown 编辑器中在光标处插入。
- 将文件 drop 到代理终端上在 prompt 处粘贴其路径。
- 对于 [SSH worktrees](/docs/remote/ssh)，拖放也有效——Orca 在完成 drop 前将文件上传到远程主机，使代理将文件视为真实的磁盘路径。

## Git status

文件按 git status 着色——untracked、modified、staged、ignored。右键获取常用操作：discard、stage、rename、**Copy Path** 和 **Copy Relative Path**（默认 `Cmd+Option+Shift+C` / `Ctrl+Alt+Shift+C`；可重新映射）。

右键点击单个文件并选择 **Copy** 将文件本身放到 OS 剪贴板。对于 SSH worktrees，Orca 先将远程文件 stage 到本地，然后将该 staged 文件引用写入剪贴板；远程文件夹被排除。

## Download（SSH / 远程）

在桌面应用上，右键点击远程文件 → **Download**，或远程文件夹 → **Download Folder**（连接支持递归传输时）。Orca 打开原生保存/文件夹对话框。Web 客户端中不可用。本地 worktrees 不显示此操作。

## Reveal in Finder / File Explorer

在浏览器中右键点击文件、Source Control 中的已更改文件或终端中的文件路径链接并选择 **Reveal in Finder**（macOS）或 **Reveal in File Explorer**（Windows）在 OS 文件管理器中打开其位置。

## 搜索文件夹

在 **Files** 中，点击搜索图标或在浏览器中开始输入以查找匹配的文件名。在右侧面板任意位置按 `Cmd-F`（macOS）或 `Ctrl-F`（Windows 和 Linux）打开文件搜索。要搜索文件内容，选择 **Search text** 或按 `Cmd-Enter`（macOS）/ `Ctrl-Enter`（Windows 和 Linux）。文件树在搜索时继续更新。

右键点击文件夹并选择 **Find in Folder** 打开已限定该文件夹的 Search。你也可以在文件浏览器中选择文件夹并按 `Cmd-Shift-F`（macOS）或 `Ctrl-Shift-F`（Windows 和 Linux）。

浏览器的名称过滤器在非常大的工作区达到其列表上限时也搜索完整的本地文件列表，使初始列表之外的文件仍可匹配。输入时匹配短暂去抖；较小的工作区保持即时过滤行为。

## 下一步

- [Monaco editor & autosave](/docs/editing/monaco) — 找到需要的匹配后编辑文件。
- [Diff viewer](/docs/review/diff-viewer) — 审查你的代理或编辑器做的更改。