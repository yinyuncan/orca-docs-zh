# Diff 查看器

Source: https://orca.dev/docs/review/diff-viewer

Orca 的 diff 查看器专为认真审查 AI 生成的代码而设计——不是匆匆一瞥。每个 worktree 都有与其 start-from ref 对比的内置 diff。

## 功能

- **合并 diff** — 跨所有 staged、unstaged 和 untracked 文件。
- **行号** — 两侧都有，可切换。
- **图片 diff** — 二进制图片的并排、滑动和洋葱皮模式。
- **HTML 预览** — 在 **View all** / 合并 diff 中，工作树中仍存在的 HTML 部分在始终可见的打开文件控件旁显示 **Open Preview to the Side**（眼睛图标）。预览在侧边浏览器分屏中打开工作树 HTML。已删除的 HTML 和仅 commit 的合并界面跳过眼睛图标。
- **合并冲突 UI** — 三方视图和内联解决。
- **文件 staging** — 从 Source Control 面板操作。
- **Show Whitespace** — 审查 diff 时显示空格、tab 和其他空白字符。从 diff 查看器操作菜单切换。
- **折叠未更改区域** — 可选地折叠文件 diff 中长的上下文运行，使更改的行保持在视野中。从 diff 编辑器操作菜单开启；默认关闭。

## 范围

Diff 默认显示对比 worktree 的 start-from ref 的更改。你可以从 diff 工具栏切换到对比任何 commit、分支或 base ref。

## 自动换行

Diff 自动换行开启时长行就地换行，使宽 diff 从上到下阅读而无需水平滚动。默认关闭。从 diff 编辑器标题栏的 **⋯** 操作菜单切换 **Word Wrap**，或在 **Settings → General → Diff Word Wrap** 下设置全局默认值。两个控件共享同一设置——从编辑器切换会在所有地方翻转它。

折叠未更改区域和自动换行应用于文件 diff；合并 diff 保留自己的文件树和 hunk 控件。

## 文件树

合并 diff 可以在 hunks 旁显示可折叠的文件树。拖动树的调整大小手柄（或在手柄上使用方向键；Shift 倍增步长）设置宽度——大小跨会话记住。从合并 diff 工具栏折叠或显示树。

## 键盘快捷键

- `F7` / `Shift+F7` — 活跃编辑器中的下一个 / 上一个更改。