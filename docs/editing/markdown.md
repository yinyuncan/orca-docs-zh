# 富文本 Markdown 编辑器

Source: https://orca.dev/docs/editing/markdown

Markdown 文件默认在富编辑器中打开——slash 菜单、工具栏、图片和代码的内联预览、内部链接自动补全。在 Settings 中选择你的默认 Markdown 视图，或右键点击视图切换器设置它。随时用 `Cmd-Shift-M` 切换到原始 Monaco。

Orca 在 macOS、Windows 和 Linux 上将 Markdown 文件注册为可用的 **Open With** 应用，不接管你已有的默认编辑器。想从操作系统的文件关联菜单中选择 Orca 在富编辑器中打开文件时即可。


对于大于 600 KB 的文件，Orca 先打开原始编辑器以保持输入响应。想在回退 banner 中使用富编辑器时选择 **Open anyway**；该选择持续到关闭其标签页。使用富编辑器无法安全保留的 Markdown 构造的文件仍留在原始编辑器中。

![富文本 Markdown 编辑器——斜杠菜单、内联预览与内部链接自动补全](/assets/posters/orca-markdown-editor.jpg)

*富文本 Markdown 编辑器——斜杠菜单、内联预览与内部链接自动补全*

## Slash 菜单

在空行上输入 `/` 打开 slash 菜单：标题、列表、代码块、callouts、图片、mermaid 示意图和 toggle blocks。

使用 `/toggle-text` 做可折叠笔记，或 `/toggle-h1` … `/toggle-h5` 当 toggle 摘要应读作标题级别时。你可以就地编辑嵌套的 toggles。Orca 将 toggles 保存为可移植的 `<details>` / `<summary>` markdown，使文件在 Orca 外部仍可预览。

## Callouts

GitHub 风格的 alerts 渲染为带标题的彩色框。第一行为 `> [!NOTE]`、`> [!TIP]`、`> [!IMPORTANT]`、`> [!WARNING]` 或 `> [!CAUTION]` 的 blockquote 显示匹配的图标和标题，而非留下标记作为文本的普通引用。这适用于 Orca 渲染只读 Markdown 的所有地方，包括预览。

## 内部链接

输入 `[[` 开始 wiki 风格链接。Orca 自动补全 worktree 内的文件路径并插入相对链接。

## 搜索

编辑器内 markdown 搜索尊重渲染文本而非原始 markdown——所以搜索 "Install" 能找到无论写成 `# Install` 还是 `<h1>Install</h1>` 的标题。

## Review annotations

在 Orca 的富编辑器中审查 markdown 时，选择渲染文本添加注释而无需切回原始 markdown。Orca 将笔记绑定到选定的源范围，使你在继续编辑渲染文档时可以显示评论。

**Add Review Note** 是可重新映射的快捷键（默认 `Cmd+Shift+A` / `Ctrl+Shift+A`，在 [Settings → Shortcuts](/docs/settings/reference) 下）。

## Front matter

YAML 和 TOML front matter 默认在富编辑器和渲染预览中显示，使文档和静态站点帖子暴露其元数据而无需切换到原始 markdown。打开编辑器的 **More actions**（`…`）菜单并选择 **Hide front matter** 想要仅 body 视图时；同一菜单切换回 **Show front matter**。该切换按文件生效，所以在一个文档上隐藏不会在其余文档上隐藏。

## 表格

在富文本 markdown 表格中：

| 键                                                            | 行为                                                       |
| ------------------------------------------------------------- | ---------------------------------------------------------- |
| **Tab** / **Shift-Tab**                                       | 下一个 / 上一个单元格；Tab 越过最后一个单元格插入行         |
| **Enter**                                                     | 移到下方单元格；在最后一行时添加行                          |
| 完全空行上的 **Backspace**                                    | 删除行（如果是最后一行则删除整个表格）                      |
| 行仍有内容时空单元格的 **Backspace**                          | 退到上一个单元格                                            |

使用 **Shift-Tab** 取消缩进列表项或代码块的选定行。

当光标在表格中时，富编辑器工具栏显示一键**行和列插入/删除**控件。右键点击表格单元格在上下文菜单中获取相同的结构命令（Table 子菜单仅在目标是表格单元格时出现）。

## 目录

对于长文档，点击编辑器标题中的 **Table of Contents** 按钮（树图标）打开固定在编辑器左侧的标题大纲。点击标题跳转到它；折叠和展开控件使深层嵌套的部分保持可读。在 rich 和 preview 模式中可用。

## Share as artifact

从编辑器标题，**Share as artifact** 通过你已登录的 Orca 账户将打开的 Markdown 文件发布为公共视图链接。支持最大 **10 MiB** 的文件。需要 **Settings → Artifacts → Allow publishing public artifact links**（新 profile 默认开启）。Orca 仍有映射时重新发布更新同一链接；从侧边栏 **Artifacts** 页面管理或删除链接。代理和脚本可以使用 `orca artifacts share|update|list|delete`——参见 [CLI reference → Artifacts](/docs/cli/reference#artifacts)。