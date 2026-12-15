# 按 Worktree 的浏览器

Source: https://orca.dev/docs/browser/overview

每个 Orca worktree 都有自己的浏览器。它是一个真正的 Chromium 窗口——地址栏、历史、devtools——嵌入在面板中。标签页限定到 worktree，所以你正在构建的应用不会妨碍你的其他工作。


![按 worktree 划分的浏览器面板，带地址栏与标签页栏](/assets/posters/orca-design-mode.jpg)

*按 worktree 划分的浏览器面板，带地址栏与标签页栏*

## 控件

- 带历史和模糊 URL 补全的地址栏。非 URL 文本用你的[默认搜索引擎](/docs/settings/reference)搜索——与[new-tab omnibox](/docs/model/quick-open#new-tab-omnibox) 相同的引擎。在 **+** 字段中给查询加 `?` 前缀强制搜索。双击单词选择它，像其他浏览器一样。
- Back / forward / reload / stop。悬停 reload 控件查看普通重载快捷键；右键（或长按）获取 **Reload** 和 **Hard Reload** 及其快捷键——hard reload 在你迭代本地前端资产时绕过缓存。
- `Cmd-F` — 页内查找。
- 打开 **⋯ → Open browser devtools** 检查当前页面。你可以将工具停靠到面板一侧、调整大小，或在需要更多页面空间时弹出。
- 播放声音的标签页显示扬声器指示器；选择它静音或取消静音该标签页。悬停或聚焦链接时，Orca 在页面底部显示其目标。
- 使用 **Annotate** 及其箭头菜单标注页面元素、抓取元素或在截图上绘制。**⋯** 菜单包含浏览器操作，包括缩放、**Fit to Width**、viewport 大小、profiles 和 extensions。**Fit to Width** 将当前站点的内容缩放到面板并为该站点和浏览器配置文件保存；再次切换或使用地址栏 chip 停止。非默认缩放和 viewport 大小出现在地址字段中；选择 chip 重置它们。参见 [Design Mode](/docs/browser/design-mode)。
- `Cmd-T` — 新标签页，限定到此 worktree。在 macOS 上，`Cmd-Option-B` 在右侧分屏中打开浏览器标签页；你可以在 Settings → Keyboard 中更改此快捷键。
- `Cmd-Shift-T` — 重新打开最后关闭的标签页。
- 链接和 `window.open` 遵循 Chrome 的路由：在 Chrome 中会打开新标签页的页面链接或脚本打开的标签页，在有可用可见浏览器面板时打开新的 Orca 标签页，使用 opener 标签页的浏览器配置文件。命名或 OAuth 风格的弹出窗口仍可在单独窗口中打开。
- 新标签页即使在非活跃时也后台加载，所以它们的 URL、标题和导航状态在你切换时就绪。恢复的非活跃标签页可能仍懒加载。
- HTML 预览在地址栏中暴露其文档路径。输入 web URL 将预览就地转换为浏览器标签页；在浏览器标签页中输入工作区 HTML 路径将其转换回预览。**Back** 在标签页没有中间历史时穿越转换。

Orca 快捷键、分屏焦点和鼠标 back/forward 按钮在页面有焦点时继续工作。从终端或聊天打开的链接在提供它们的旁边面板中打开。当代理使用浏览器时，其光标和活动徽标出现在页面上；选择聊天中的浏览器链接跳转到该页面。

## Worktree 范围

标签页按 worktree 过滤。切换 worktree 恢复该 worktree 的浏览器标签页和滚动位置。


![按 worktree 的浏览器标签页保持持久会话——一键即可从 Chrome、Edge 或 Vivaldi 导入 cookie（不会导入 Google 登录，请在 Orca 中直接登录 Google）](/assets/posters/browser-2-demo.jpg)

*按 worktree 的浏览器标签页保持持久会话——一键即可从 Chrome、Edge 或 Vivaldi 导入 cookie（不会导入 Google 登录，请在 Orca 中直接登录 Google）*

## Memory Saver

Memory Saver 默认在四小时不可见后释放符合条件的浏览器页面。标签页保持打开并在你返回时重新加载；其标题、历史、cookies 和保存的站点数据保留，但滚动位置和仅页面状态可能重置。有未保存编辑的桌面页面，或编辑无法安全评估的页面保持加载。在 **Settings → Browser** 中更改空闲间隔或关闭 Memory Saver。它也适用于更新的 `orca serve` 主机上的符合条件标签页和配对服务器的隐藏 **This device** 标签页；那些标签页在代理需要时也重新加载。

## 远程工作区

对于配对 [Remote Orca Server](/docs/remote/servers) 上的工作区，新浏览器页面默认在此桌面上渲染，而 HTTP(S)、WebSocket、DNS 和 loopback 流量仍通过远程主机。输入、选择和弹出窗口保持此设备的原生状态而不改变页面的网络身份。浏览器工具栏中的主机指示器显示流量去向。

在 [Settings → Browser → Remote server workspaces](/docs/settings/reference) 下，选择 **This device** 或 **Server (streamed)**。该选择仅适用于新页面；不移动已打开的页面。如果本地渲染的远程页面无法启动，**Reopen on server** 在其最后地址打开新的服务器托管页面（登录或表单状态可能不同）。

对于 SSH 工作区，**Browse through SSH workspace hosts** 控制浏览器流量和 DNS 是通过工作区的 SSH 主机还是此设备。从客户端托管的远程页面的下载留在远程工作区主机上，上传在页面接收前在那里 stage。

## 链接路由

在 [Settings → Browser → Link Routing](/docs/settings/reference) 下，选择来自终端、markdown 和编辑器的 http(s) 链接是在 Orca 的按 worktree 浏览器中打开还是在系统浏览器中打开。

使用 Browser 设置中的 **Open links as** 选择链接是在其源面板旁边作为分屏打开，还是作为该面板中的标签页打开。

选择 **Split** 时，在 Orca 中打开的链接首先复用同一工作区、执行主机和浏览器配置文件中精确目标的已有页面。否则，它们在已显示浏览器的面板中打开新标签页。多个浏览器面板可见时，聚焦的胜出，然后最近使用的。隐藏在其他标签页后面的浏览器标签页不吸引新页面。没有浏览器可见时，新分屏在源面板旁边打开，保持其内容可见。显式的 **Open in new tab** 操作使用请求的面板。

嵌套的 **Hold Shift…** 切换用平台修饰键（macOS 上 `⇧⌘-click`，Windows / Linux 上 `Shift+Ctrl+click`）为一次点击反转该默认值：

- 链接在 **Orca** 中打开时，修饰键将一个链接发送到系统浏览器。
- 链接在**系统浏览器**中打开时，开启切换使修饰键在 Orca 的内置浏览器中打开一个链接（普通点击保持系统）。

能力验证的配对运行时可以为其终端链接提供相同的 Orca/系统浏览器选择；较旧运行时的链接仍仅系统浏览器。主机路由的 SSH 链接遵循链接路由。当主机的 SSH 浏览设为 **This device** 时，它们在 Orca 标签页中打开，仅在链接在 Orca 中打开时从此设备浏览；否则保持仅系统浏览器。参见 [Terminal → Link actions](/docs/terminal/terminal#link-actions)。

## 密码管理器

在 **Settings → Browser** 中启用密码管理器以在 Orca 的浏览器中保存和填充登录。登录后，你可以从地址栏中的密码提示保存登录；在登录字段中选择保存的登录以填充。使用浏览器设置中的 **Manage** 编辑登录或从 Chrome 和其他支持的浏览器或 CSV 文件导入密码。

每个浏览器配置文件有自己的保险库，使用你操作系统的存储加密。安全存储不可用时保险库不可用。它在桌面浏览器中适用于本地和 SSH 工作区页面；流式传输的配对服务器页面和 web 客户端没有保险库。参见 [Browser profiles](/docs/browser/profiles)。

## Chrome 扩展

要安装扩展，开启 **Settings → Experimental → Browser extensions** 并重启 Orca。在 Orca 浏览器标签页中打开 Chrome Web Store 并选择 **Add to Orca**。扩展也在使用桌面配置文件的 SSH 工作区标签页中运行，以及在使用配对服务器 Default profile 和桌面 Default profile 扩展的 **This device** 标签页中运行。其他配对服务器配置文件和 **Server (streamed)** 页面不运行那些扩展。广告拦截器可以安装但尚未拦截，某些扩展（如 Tampermonkey）不工作。

在本地工作区中，使用侧面板的扩展可以在页面旁打开可调整大小的面板。侧面板在 SSH 或 **This device** 标签页上不可用。选择扩展的工具栏按钮打开其面板。扩展弹出窗口也支持 Paste、Copy 和 Select All。

## 下载

浏览器下载在活跃或最近完成时在工具栏下方的 shelf 中出现，带有取消进行中下载、打开已完成文件、在其文件夹中显示或关闭行的操作。

## Share as artifact

在 worktree 浏览器中打开的本地 HTML 文件可以在地址字段中使用 **Share as artifact** 通过你已登录的 Orca 账户铸造公共视图链接（与 Markdown 相同的发布门和管理界面）。共享内容限制为每文件 **10 MiB**。相对 HTML 资产不上传——共享自包含文件或使用绝对资产 URL。参见 [Settings → Artifacts](/docs/settings/reference#artifacts) 和 [CLI reference → Artifacts](/docs/cli/reference#artifacts)。

## Viewport 大小模拟

在浏览器标签页上设置自定义 viewport 大小以在不调整整个面板的情况下测试响应式布局。Orca 底层使用 Chrome DevTools Protocol 设备模拟，所以页面在 `window.innerWidth` 和 media queries 中看到模拟的尺寸。

## 自动化

浏览器也可以通过 [Orca CLI](/docs/cli/overview) 被代理脚本化——`orca snapshot`、`orca click`、`orca fill` 等。相同的浏览器你与之交互，相同的标签页。


![代理通过 CLI 驱动 Orca 内置浏览器——相同的标签页，相同的会话](/assets/posters/orca-browser-use.jpg)

*代理通过 CLI 驱动 Orca 内置浏览器——相同的标签页，相同的会话*

## 下一步

- [Design Mode](/docs/browser/design-mode) — 将浏览器变成 pointer-to-code 反馈循环。
- [Browser-use profiles](/docs/browser/profiles) — 以特定的登录、cookie jar 或浏览器身份运行浏览器。