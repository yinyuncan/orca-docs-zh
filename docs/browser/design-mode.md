# Design Mode

Source: https://orca.dev/docs/browser/design-mode

Design Mode 将 Orca 浏览器变成 pointer-to-code 工具。开启它，点击渲染页面上的任何 UI 元素，元素就作为富上下文落入代理聊天——带其 DOM、计算样式和截图。


![设计模式：点击页面中的元素，它就会带着 DOM、计算样式和截图一起进入代理聊天](/assets/posters/orca-design-mode.jpg)

*设计模式：点击页面中的元素，它就会带着 DOM、计算样式和截图一起进入代理聊天*

## 开启它

点击浏览器工具栏中的 **Annotate**。其箭头菜单还提供 **Grab page element** 和 **Draw on screenshot**。浮动调色板也在远程浏览器页面上工作，无论在此设备上渲染还是从服务器流式传输。用 `A`、`G` 或 `D` 切换工具，选择 **Done** 或按 `Esc` 退出。你的光标变成 picker；悬停高亮其下的元素。**Annotate page element** 操作也可作为可重新绑定的快捷键在 [Settings → Shortcuts](/docs/settings/reference) 下使用。

## 落入聊天

点击一个元素。Orca 捕获：

- 元素的 HTML（outer 和一个小邻域）。
- 其计算的 CSS——颜色、字体、间距。
- 元素的裁剪截图。
- dev-mode source map 可用时的源文件/行号。

所有这些都作为单个附件发送到活跃的代理终端，你输入想更改的内容。

## 审查页面注释

使用注释托盘在发送给代理之前在页面上保留多个笔记。悬停笔记并选择 **Edit** 内联更改其评论或意图；完成后选择 **Save** 或 **Cancel**。

Send 和 Copy 默认为每个笔记提供简短摘要，笔记可以包含粘贴的图片。要包含完整的页面详情，在 Send 菜单中选择 **Include page details**；Orca 为该浏览器面板记住选择。

未发送的文本笔记在重载或重启后返回。关闭有未发送笔记的标签页在丢弃前询问。桌面代理可以在你发送前用 `orca tab annotations` 读取它们。

Prompt 送达后，Orca 移除它发送的注释。你在送达进行中时添加或编辑的笔记留在页面上。

## 使用结果

代理编辑源文件，Orca hot-reload，你再次点击验证。此循环最紧凑的版本是核心教程 [Fix a UI bug with Design Mode](/docs/recipes/design-mode-fix)。