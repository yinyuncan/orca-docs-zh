# Monaco 编辑器与自动保存

Source: https://orca.dev/docs/editing/monaco

Orca 的代码编辑器是 Monaco——与 VS Code 相同的编辑器——加上一些 Orca 特定的调整。

## 自动保存

文件在失焦和短暂空闲后保存。没有"脏"圆点，因为正常流程中没有未保存的更改。

每次保存前，Orca 检查文件自标签页上次读取或写入以来是否在磁盘上发生了变化。如果变了，自动保存暂停，changed-on-disk banner 让你比较、重新加载、保留你的编辑或显式覆盖磁盘版本。你的编辑留在标签页中直到你选择。

## Final newline

在 [Settings → General → Editor](/docs/settings/reference) 下启用 **Insert Final Newline**，在从代码编辑器保存非空文件时添加缺失的换行符。默认关闭，保留文件的 LF 或 CRLF 行尾，光标保持原位。Rich Markdown、notebook 和 CSV 编辑器不受影响。

## 行尾

新文件和尚无换行的文件使用运行该文件工作区的系统的行尾：Linux 和 macOS 主机、WSL 主机和在 WSL 中运行的 Windows 项目用 LF；其他 Windows 用 CRLF。在 [Settings → General → Editor](/docs/settings/reference) 的 **End of Line** 下选择 LF 或 CRLF 以始终使用一种。行尾仅在文件最多有一行时设置。一旦有换行，Orca 永远不更改它们，所以你输入的行保持其行尾。带有换行打开的文件，或从编辑器外部写入的文本获得换行的文件，即使清空也保持其行尾。当带有换行的外部文本落入最多一行的文件时，文件取该文本的行尾。如果你在远程 SSH 主机或 Orca 服务器报告其系统之前输入了多行，那些行保持编辑器的起始行尾。WSL 主机从一开始被视为 Linux，所以不受影响。Shell 脚本始终以 LF 开始。

## 保存时格式化

开启 **Settings → General → Editor → Format on Save**，然后为每个项目配置 formatter 命令和 include patterns 并选择 **Save formatter**。Formatter 从标准输入读取文件文本并将格式化的文本写入标准输出；不要使用写文件标志。你可以在其参数中使用 `${file}` 或 `${relativeFile}`。格式化在手动保存和自动保存时对匹配的文件运行。

如果 formatter 失败，Orca 显示通知并保存原始文本。Formatters 尚未在 SSH 托管的文件上运行；配置的 SSH formatter 显示通知并保存原始文本。仅配置你信任的命令。

## 按主机的编辑器状态

不同主机上相同路径的文件保持独立的编辑器文本和 Undo 历史，所以打开与本地文件共享路径的远程文件不会暴露另一个的 Undo stack。同一本地文件的标签页仍共享一个模型。

## 多光标、go-to、find

- `Cmd-D` — 选择下一个出现位置。
- `Cmd-F` / `Cmd-Shift-F` — 文件查找 / worktree 查找。有文本选中时文件查找从当前选择种子搜索框。
- `Cmd-Click` — go to definition（语言扩展支持处）。

## Vim keybindings

在 [Settings → General → Editor keybindings](/docs/settings/reference) 下选择 **Vim**，或从文件标签页的 **⋯** 菜单切换 **Vim mode**。Vim 按键绑定应用于文件和可编辑的 diff。切换模式会保留你的编辑和撤销历史。

## JSON schemas

JSON 和 JSONC 文件可以使用它们的 `$schema` 或匹配的 SchemaStore schema 来进行验证、补全和悬停信息。打开 problems popover 检查验证问题。

## Git blame

Git blame 状态项显示光标处行的作者和日期。在仓库工作区中选择它打开 commit。在 **Settings → Editor** 下开启 **Inline git blame** 在代码旁显示注释。

## Changes view mode

在任何编辑器标签页中切换 **Changes view mode** 将文件翻转为标签内的 HEAD-vs-working-tree diff，无需离开光标位置。再次切换返回常规文件视图。

## 自动换行

文件编辑器默认换行长行。从编辑器标签页的 **⋯** 菜单切换 **Word Wrap**，按 `Alt+Z`（与 VS Code 相同；可在 [Settings → Shortcuts](/docs/settings/reference) 下重新映射），或在 [Settings → General → Editor Word Wrap](/docs/settings/reference) 下设置默认值。此设置与 **Diff Word Wrap** 分开，后者仅影响 diff 编辑器。

## Minimap

文件编辑器中在 [Settings → Appearance](/docs/settings/reference) 下有 minimap 可用。默认关闭；喜欢 VS Code 风格概览轨道时开启。

## 自定义编辑器字体

默认情况下编辑器和 diff 视图使用与终端相同的字体。在 [Settings → Appearance](/docs/settings/reference) 下将 **Editor Font Family** 留空保持该链接；设置字体仅覆盖编辑器（UI 字体保持独立）。

## 语言支持

语法高亮随 Monaco 开箱支持的语言提供，加上 Solidity、Twig templates、Quarto（`.qmd`）、R Markdown（`.Rmd`）和 shell 启动 dotfiles（如 `.bashrc` 和 `.zshrc`）等额外内容。Nim 和 Typst 通过 Orca 的共享 TextMate grammar 层高亮，使单条超长行不会冻结窗口。Orca 故意以编辑器优先而非 IDE 优先——在终端面板中运行 type-checkers 和 linters。