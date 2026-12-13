# HTML、Mermaid、PDF 与图片查看器

Source: https://orca.dev/docs/editing/viewers

Orca 包含大多数仓库中出现的格式的内置查看器。

## HTML

用 **Open in Orca Browser** 或 **Open Preview to the Side** 打开本地、SSH 或配对运行时的 `.html` 文件。Orca 在沙箱浏览器标签页中本地渲染文档，通过工作区的文件连接读取文件和其相对资产，使远程设计文档保持清晰而无需暴露你的桌面文件系统。

预览在读取额外文件夹前询问，仅授予你为该标签页批准的文件夹。外部 HTTP(S) 链接需要确认并在普通 Orca 浏览器标签页中打开；下载在文档预览内禁用。从你已授权的提供商请求 web fonts 的页面（例如 Google Fonts 链接）渲染它们而非回退。使用 **Preview options** 从磁盘重新加载、打开源文件或复制其完整或工作区相对路径。

预览的文档 chip 兼作地址栏。编辑它并输入 web URL 将该标签页变为普通浏览器标签页；从浏览器标签页输入工作区 HTML 路径将其变回预览。**Back** 在没有中间页面历史时在两者之间穿越。

在配对运行时上，HTML 链接还可以预览已注册工作区之外的文件。Orca 使用服务器的按文件访问授权；不需要项目注册或 web 服务器。对于这些文档，预览最初仅读取打开的文件并在从其目录加载其他文件前询问。较旧的配对服务器无法授予文件时请更新。非常旧的配对服务器可能渲染文档而无二进制资产；远程图片不加载时更新服务器。

## Mermaid

Mermaid 示意图在 markdown 预览中内联渲染。独立的 `.mmd` 文件在专用查看器中打开，带 pan/zoom。

## PDF

PDF 打开时适配预览面板宽度，除非你保存了其他缩放；fit-to-width 在调整面板大小时调整。你可以滚动、缩放和选择文本。触控板捏合、Ctrl+scroll 或 `Cmd`/`Ctrl` 加 `=` / `-` / `0` 缩放页面并保持光标下的位置。Orca 跨标签页和重启记住你的 PDF 缩放。切换离开 PDF 标签页再回来时恢复滚动位置（包括同一会话中的关闭并重新打开）——页码加页内偏移，所以你落在离开的地方。位置仅会话有效，Orca 重启时清除。

## 图片

`.png`、`.jpg`、`.svg`、`.webp`、`.gif`。Image-diff 模式并排比较同一文件的两个版本。

## 音频与视频

音频和视频文件在 Orca 内用原生控件播放——`.mp3`、`.wav`、`.ogg`、`.m4a`、`.aac`、`.flac`、`.mp4`、`.mov`、`.webm`、`.mkv` 和 `.avi`。桌面流式传输本地、SSH 和配对服务器预览，所以大片段无需先加载整个文件就开始播放，本地文件在你想要 OS 播放器时提供 **Open in Default App**。Orca 无法解码的文件读取为播放错误而非空白面板。

## CSV / TSV

`.csv` 和 `.tsv` 文件在可就地编辑的表格中打开。点击单元格编辑、选择和复制/粘贴范围，使用行和列菜单添加或删除行列；**Columns** 菜单重新排序它们。排序或过滤检查数据——该视图永不重写文件的行顺序——整单元格 `http(s)` 链接点击打开。文件保持真实来源：编辑保留其 BOM、记录结尾、引号和 final newline。你设置的列宽跨视图切换和应用重启记住。对于 fixtures、导出和仓库中检入的任何表格数据很有用。

查看器自动检测分隔符（逗号、分号或 tab），**Delimiter** 选择器让你强制 **Auto**、**Comma**、**Semicolon** 或 **Tab**——对分号分隔的导出很有用。使用工具栏切换到原始文本视图。

1 MiB 或更大的文件作为只读分页预览打开：Orca 索引文件并仅渲染屏幕上的行和列，使大导出保持响应而无需全部加载到内存中。表格编辑必须保持在该大小以下——更大的文件切换到原始文本视图。

## Jupyter notebooks

打开 `.ipynb` 文件阅读渲染的 markdown、代码单元格和保存的输出。点击代码单元格编辑；双击 markdown 单元格或按 Enter 编辑其源。编辑保存到 notebook 文件同时保留 nbformat。

对于本地 Python notebooks，用 **Shift+Enter** 运行单元格前进或用 **Cmd/Ctrl+Enter** 留在单元格。从首次运行到关闭标签页，Orca 为该 notebook 保持 Jupyter kernel，使变量在单元格之间持久化。图表、富输出、错误和执行计数随单元格出现。使用 notebook 标题 **Run All**、**Interrupt**、**Restart** 或 **Clear All Outputs**。

标题中的 kernel 选择器推荐附近的 `.venv` 或 `.conda` 环境。你可以选择另一个 Python 或浏览；Orca 为该 notebook 记住选择。Python 需要 `ipykernel` 和 `jupyter_client`。如果 `ipykernel` 缺失，Orca 提供安装。选定的 Python 阻止包安装时，选择 **Create .venv** 改为设置工作区环境。设置对话框显示进度和错误。

运行 notebook 代码前确认 Orca 的信任提示。Orca 在你信任 notebook 前不启动工作区 Python 解释器。SSH worktrees 中的 notebooks 和其他语言的 notebooks 仍可查看和编辑。参见 [File explorer](/docs/editing/file-explorer) 在 worktree 中查找 notebooks。