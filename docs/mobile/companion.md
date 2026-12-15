# Mobile companion

Source: https://orca.dev/docs/mobile

Orca 移动端伴侣是一个 iOS/Android 应用，与你的桌面 Orca（或 Remote Orca Server）配对，让你监控和控制运行中的代理——代理状态、聊天转录、近期终端 scrollback、终端输入、文件、source control 和代理账户。配对建立对选定主机的持久访问；已配对的桌面仍是真实来源。


> **Beta：** 移动端伴侣在 beta 中。iOS 从 [App
>   Store](https://apps.apple.com/us/app/orca-ide/id6766130217) 安装，Android 从 [Google
>   Play](https://play.google.com/store/apps/details?id=dev.orca.app) 安装。如果 Google Play 在你的设备上不可用，安装[当前 APK](https://orca.dev/download/android)。

如果你有旧版 Android 应用，单独安装新的 `dev.orca.app`；它无法就地更新到新包。

![Orca Mobile——在手机上查看代理状态、scrollback 并快速回复](/assets/posters/orca-mobile.jpg)

*Orca Mobile——在手机上查看代理状态、scrollback 并快速回复*

## 你可以在移动端做什么

- 使用 **Agents** 标签页查看已连接桌面间的代理、标记已读或从列表清除。活动状态来自每个桌面。
- 查看每个 worktree、其代理和当前状态（working / done / waiting on input）。移动端在单一视图中列出你连接的每个主机（本地桌面和远程 Orca 服务器）的 worktrees，所以切换不需要换设备。SSH 主机上的工作区在其行徽章上显示该主机的健康状态——与桌面相同的措辞——所以掉线的机器一目了然。
- 在工作区列表中查看桌面项目分组。
- 从移动端浏览工作区的完整文件树——包括深层嵌套路径——以便你可以跳转到任何文件而无需等待桌面。视频和音乐文件在手机预览中播放。
- 在 **Chat UI**（聊天式转录）或原始终端中打开支持的代理会话。在 Settings → Chat UI 下设置设备默认值，或长按会话标签页仅切换该标签页。
- 加载近期终端 scrollback 以便阅读代理做了什么或问了什么。终端流结束后视图接受新快照而非保持过期。聊天式视图中的 Markdown 在消息包含时渲染 **Mermaid** 图表，原生聊天显示与桌面相同的内联视觉和 subagent 行。
- 从移动端终端视图选择、复制和粘贴文本——长按选择，share-sheet 粘贴回回复中。
- 使用终端附件行为手机键盘上不便的按键（包括 `Tab`、`Shift+Tab` 和 Shift、Ctrl、Alt 锁存）。你可以启用 Smart rail 用于代理操作，或切换到 **Live** 使每个键入字符直接到达活跃终端。
- 当代理等待输入时发送简短回复（`continue`、`yes`、自由文本）、附加照片或文件，或点击麦克风听写回复。在 **Live** 模式中，听写文本插入活跃终端而不替你按 Return。在 Chat UI 中，附加的图片在你的消息上显示为缩略图并可以带或不带文字发送。
- 在工作区中运行 **Quick Commands**——与桌面列表同步的保存终端命令或代理提示。
- 打开会话侧边栏切换标签页、关闭完成的标签页，或到达 Source Control 和 Files；长按会话标签页获取批量关闭操作（**Close Other Tabs**、**Close Tabs to the Left**、**Close Tabs to the Right**）。未保存的 markdown 标签页和固定标签页被跳过。
- 在 **Web** 或 **Mobile** 视图中打开浏览器会话以便从手机检查响应式页面。手机上打开的浏览器标签页在桌面最小化或屏保时继续加载。
- 打开 worktree 或文件夹工作区的 Source Control 以审查更改的文件、stage 或 unstage，并从手机 commit。
- 切换活跃代理账户并在外出时查看 usage / rate-limit 状态。当 Codex 获得 reset credits 时从账户界面使用一个。
- 从移动端创建工作区（与桌面相同的 Smart source modes：Smart、GitHub、Linear、GitLab、Branch 和 Name）。有**多个已连接桌面**时，**New Workspace** 先询问哪个主机应创建它（一个已连接主机跳过选择器）。
- 长按工作区并选择 **Hand over** 交给托管代理（可选附带目标）。Orca 打开与该代理的新聊天。
- 从手机在工作区上启动代理；其标签页立即出现在桌面上，启动不会将桌面窗口移到该工作区。
- 打开主机卡片的 **⋯** 菜单获取 **Edit**、**Connect**、**Remove** 和相关操作（长按仍作为快捷方式）。
- 编辑已保存主机的显示名称或连接地址而无需重新配对（例如桌面在家庭 LAN 和 Tailscale 之间移动时）。
- 通过滑动过渡在主机列表和打开的会话之间移动；**Back** 将页面的主机堆栈滑回你所在的位置。
- 在 iPad 上，主机从单一侧边栏保持可达，聊天草稿在主机列表和会话之间移动时保留。
- 当代理完成时获取推送通知（镜像[桌面通知](/docs/notifications/inbox)）。应用还告诉你何时可以安装更新的移动端二进制文件并链接到该版本。

移动端应用是拥有你会话的桌面或服务器的伴侣。某些操作需要匹配的移动端构建和更新的主机。

## Files and projects

从会话侧边栏打开 **Files** 搜索工作区文件、预览它们，或编辑和保存文本文件。使用 Files 菜单在工作区根目录创建文件或文件夹。长按文件或文件夹获取重命名或删除等操作；文件也可以复制或共享，文件夹可以包含新文件或文件夹。主机上的删除是永久性的并请求确认。你也可以从手机上传文件到工作区文件夹中。

在支持的已配对电脑上，打开 **New workspace** 并选择 **Add project…** 以打开现有文件夹、从 URL clone 仓库或创建 Git 仓库。多个符合条件的主机可用时选择电脑。普通文件夹作为无 worktrees 或 source control 的文件夹项目添加。参见 [File explorer](/docs/editing/file-explorer) 了解桌面视图。

## Pairing

1. 在桌面上，从账户/状态菜单打开 Orca 的配对流程。Orca 显示配对代码。像密钥一样对待它，仅与你想要授权的设备共享。
1. 在移动端上，打开 Orca 伴侣应用并选择 **Pair**，然后粘贴代码。（你也可以从桌面直接跟随深度链接到移动端配对界面。）
1. 可用时优先使用 **Orca Relay** 配对——Relay 仅需要登录。本地网络地址选择器在 Relay 上是可选的（想要 LAN 快速路径时展开它）；LAN 配对仍需要地址。
1. 配对交换为该手机建立设备 token；在你选择的路径上保持桌面可达。更新的客户端和桌面中，代码在已配对设备保存其自身登录后停止工作；现有已配对设备不受影响。

要从桌面 Settings 将手机与 **Remote Orca Server** 配对，在 Settings 主机选择器中选择服务器、打开 **Settings → Mobile**，并选择手机如何到达该服务器。**Relay** 通过蜂窝或任何 Wi-Fi 工作但需要服务器登录到 Orca；**Local only** 要求手机共享服务器的网络或 Tailscale 路径。在那里生成 QR code，然后在手机上使用 **Pair**。同一界面列出已配对手机并允许你撤销一个。

关闭桌面应用丢弃直接/LAN 会话直到你重新打开它。Relay 支持的配对跟随桌面 Relay 连接——主机离线时重新打开桌面。

配对后，手机从桌面的机器名命名主机并显示其操作系统。你可以在桌面 [Settings → Remote Orca Servers](/docs/settings/reference) 中更改机器名；手机在重连时获取更改。

当前桌面 UI 配对的移动端过期时间为 10 分钟，运行时客户端为一小时。已配对设备的授权持续到撤销为止（超过 offer 的过期时间）。无头 offers 和较旧版本可能有不同的生命周期；不要假设每个代码都是单次使用或自动过期。如果未使用的代码可能暴露了就重新生成它。

### Access and trust

已配对手机可以读取工作区文件、发送终端输入，并在已配对主机和通过其可用的已连接远程运行时上控制代理。配对不是企业只读或每仓库沙箱。使用具有适合手机用户访问权限的主机账户，并用其 OS 锁和你组织的设备控制保护手机。

已配对桌面可以独立于移动端商店更新提供移动 web UI 和 JavaScript。这些资源通过认证的配对连接传输并对照 manifest hashes 检查。桌面是手机信任边界的一部分；这些检查不为每个下载的 UI bundle 提供单独的发布者签名或商店审查。

### Revoke a phone or respond to a lost device

1. 在每个已配对桌面上，打开 Mobile 设置并从已配对设备列表中移除手机。确认操作成功；在手机上移除已保存主机不能替代主机端撤销。
1. 主机端撤销移除设备授权并关闭其在该主机上的活跃连接。Relay 凭据清理被持久排队并需要连接性到达服务。远程运行时在同步成功时接收更新的委托设备授权。如果主机离线或清理未完成，限制其网络访问直到撤销确认；没有跨离线主机的保证即时撤销。
1. 对于丢失的手机，使用你的设备管理工具锁定或擦除它并审查任何单独授予的主机或 provider 访问。撤销 Orca 访问不远程擦除已保存在手机上的文件、截图、剪贴板内容或其他数据。
1. 如果你怀疑配对代码被共享了，重新生成它并在配对替换手机之前审查受影响主机上的已配对设备。

## Chat UI

对于支持的代理，移动端可以在 **Chat UI** 中打开会话而非原始终端——与桌面的 [Chat UI](/docs/agents/native-chat) 相同理念：可读的转录、编辑器、权限/问题，和图片附件。

- **Device default** — 首次启动时，移动端询问会话应如何在此手机上打开。之后在 **Settings → Chat UI → Open sessions in Chat UI** 下更改。默认是终端直到你选择 Chat UI。
- **Per-session** — 长按会话标签页并选择 **Switch to chat view** 或 **Switch to terminal view**。该覆盖对该标签页保持而不改变设备默认值。
- **Composer** — 输入回复、`@` 提及工作区文件或文件夹、使用共享目录中的代理感知 `/` slash commands（Claude vs Codex 集合，带描述）、附加照片或听写。附加的图片显示为可移除的缩略图并随发送一起到达（包括仅图片和多图附件）。
- **Model and session options** — composer 显示当前模型和会话选项的药丸行。点击它选择模型或选项（包括直接 Codex 模型选择和活跃模型支持时的 provider 感知 **Fast mode**）而无需进入原始终端。
- **Desktop still owns the agent** — Chat UI 是已配对桌面会话上的视图，而非单独的云代理。

有匹配的移动端构建时，你可以编辑代理的自动化任务、管理其连接器、通过链接分享它，或从另一个应用导入代理。你也可以读取其灵魂、编辑其记忆、管理其 skills 和谁能问，并将历史会话交给另一个代理。参见 [Bots quickstart](/docs/bots) 和 [Agent session history](/docs/agents/session-history)。

在代理的 Home 上，**Needs you** 收集工具审批和访问请求。打开请求审查并回复。在代理的设置中，**Tools** 让你添加、检查、登录或移除工具；某些登录要求你将浏览器回调地址粘贴回 Orca。

当桌面不可达时，聊天发送在手机排队并在重连时按序发送。近期聊天消息在重新启动后手机重连时出现。聊天草稿、附件、未发送的消息、自动化任务草稿、tasks、新工作区草稿，以及 commit、PR 和 review 文本在应用重启后存活。Orca 还提供在应用被杀死后恢复未保存的文件和 Markdown 编辑。

手机听写可以在 Android 设备和 iOS 26 或更新版本的 iPhone 上本地运行（电脑作为回退）。手机、桌面和已配对 web 客户端可以同时听写。浮动听写药丸让你在移动到应用中另一个屏幕时继续说话。更新移动端应用和桌面以使用这些功能。

## Quick Commands

Quick Commands 使用与桌面相同的保存列表并双向同步。

- **Terminal Command** — 在新标签页中粘贴或运行 shell 命令（可选不按 Enter 以便先编辑）。
- **Agent Prompt** — 用保存的提示体打开选定的代理。
- 从行的复制控件将命令体复制到剪贴板（体为空时禁用）。
- 全局或当前项目范围限定命令。从 sheet 中添加、编辑和删除；桌面主机强制共享列表上限。

如果已配对桌面太旧，启动器被禁用直到你更新桌面。

## Session tabs

点击会话标题中的标签页计数打开侧边栏。它按是否需要你、正在工作或空闲分组标签页；点击标签页打开它。侧边栏还提供 **Source Control**、**Files**、**Checks** 和 **New tab**。

点击当前标签页标题或长按侧边栏标签页获取其操作（包括 **Close**、**Close Other Tabs**、**Close Tabs to the Left** 和 **Close Tabs to the Right**）。批量关闭跳过脏的 markdown 标签页（移动端关闭时没有保存提示）和固定标签页。对于支持聊天的代理标签页，同一 sheet 可以在 Chat UI 和终端之间切换；对于 Pi 终端选择 **Continue in chat** 将对话带入聊天，或从 Pi 聊天选择 **Continue in terminal**。参见 [Chat UI](/docs/agents/native-chat) 了解更多在视图之间移动对话。

## Account switcher

移动端应用暴露与桌面状态栏相同的账户切换器（包括非活跃账户的内联 usage）。账户界面在 provider 报告其会话或每周窗口的 reset timestamps 时显示 reset 倒计时。在这里切换在已配对桌面上也切换。

当活跃的 Codex 账户获得 **rate-limit reset** credits 时，账户界面显示可用数量（和下一个何时过期）以及 **Use reset** 操作。确认花费一个 credit 用于当前 Codex 目标（主机或 WSL distro）并刷新符合条件的 rate-limit 窗口。与桌面一样，你的电脑跟踪该尝试（所以不稳定连接后重试显示真实结果且永不花费第二个 credit）。结果包括成功、没有符合条件的可重置、没有 credit 剩余，或 reset 已应用。另参见 [Usage & rate-limit tracking](/docs/agents/usage-tracking)。

## Create a workspace

从移动端主屏幕打开 **Create Workspace** / **New Workspace** 并选择 source mode。**Smart** 跨支持的任务 provider 和分支搜索；provider 特定模式将创建缩小到 GitHub、Linear、GitLab、分支或普通工作区名称。选择源后，使用 **Advanced** 进行命名和分支控制然后在已配对桌面上创建工作区。多个桌面连接时先选择主机（选择器显示每个端点以便相似名称保持可区分）。没有已连接桌面时操作保持禁用。

要在文件夹支持的项目分组上创建文件夹工作区，在项目选择器中选择分组并输入工作区名称。在 Tasks 的 GitHub Projects 视图中，如果 item 的仓库不在 Orca 中，选择 **Clone to** 电脑或 **Choose its folder…** 添加它并继续创建工作区。这些选项需要支持的主机。

## Edit a paired host

在主机列表上，点击主机卡片的 **⋯** 按钮（或长按卡片）并选择 **Edit host**。

- **Name** — 仅在此手机上的显示名称。这覆盖桌面的机器名；清除它重新使用桌面名称。
- **Address** — IP、`host:port` 或 `ws://` / `wss://`。缺失端口保持当前端口（或默认 `6768`）。地址编辑仅改变此手机连接的位置；**不**重新配对。当同一桌面通过不同路径可达时使用它（例如家庭 LAN vs Tailscale）。

保存地址更改重连到新端点。配对 token 保持不变。

在支持的电脑上，**Edit computer** 还提供 Orca 和代理命令行工具的更新。当 Orca 更新可用时选择 **Update** 下载它并审查重启将停止什么。电脑仅在你确认后重启。无法以此方式更新的主机显示手动更新说明。参见 [Install → Updates](/docs/start/install#updates)。

**Updates** 区域还可以提供该电脑到达的服务器的更新。自更新的服务器打开更新 sheet；对于通过 SSH 管理的服务器，电脑执行更新。如果 SSH 管理的服务器上有终端在运行，在选择 **Update anyway** 前审查提示。

## Source control on mobile

从 worktree 会话打开会话侧边栏并点击 **Source Control**。用它做小型后续工作：检查分支状态、检查更改的路径、stage 或 unstage 文件，并在 staged 集合就绪后 commit。浏览分支 commits 并在 diff 视图中打开其更改的文件。在 diffs 中跳转文件、折叠上下文，并在代码旁边读取或添加 pull-request review comments。你还可以解决冲突和完成合并。如果分支已有 GitHub pull request，从空 PR 状态使用 **Link an existing PR** 附加它而非创建新的。

PR 面板还支持 GitLab merge requests，包括自托管实例。打开 merge request 审查其状态、评论、pipeline jobs 和 reviewers，或使用可用的 review 和 merge 操作。参见 [pull and merge requests](/docs/review/github)。

## Browser links

在手机 **Settings → Browser → Open links** 下为聊天和终端输出中的 web 链接选择 **Ask each time**、**Orca browser on desktop** 或 **Phone browser**。Ask each time 还提供 **Copy link**。如果桌面无法打开浏览器标签页，Orca 回退到手机浏览器。更新手机应用和桌面以使用共享设置。

当手机控制桌面浏览器标签页时，在桌面横幅上选择 **Take back all** 归还控制。

## Browser view on mobile

移动端浏览器面板有 **Web / Mobile** 切换。使用 **Web** 查看正常页面，使用 **Mobile** 要求已配对桌面浏览器提供手机大小的响应式 viewport。

## Appearance and language

在移动端 **Settings** 中，在 Appearance 下选择 **Light**、**Dark** 或 **System**，在 Language 下选择显示语言。更新 Orca Mobile 和桌面或服务器以使用最新移动端设置。

## Terminal settings

移动端终端有专门的 **Terminal settings** 界面（Settings → Terminal）：

- **Text size** — WebView 在 fit-to-width 之上应用的 50%–200% 基线缩放。终端中的捏合缩放吸附到相同预设并持久化。该设置是每设备的且不改变桌面终端。
- **Predictive local echo** — 为手机终端选择 Off、Auto 或 Always 以及预测文本样式。Auto 在高延迟连接上预测输入；参见 [Predictive typing](/docs/terminal/terminal#predictive-typing-on-remote-terminals)。
- **Autocomplete & autocorrect** — 默认关闭使 OS 永不重写命令栏中的命令、标志或路径。为手机风格输入开启它；实时键盘捕获输入在两种情况下仍流式传输原始按键。

键盘以与原生屏幕相同的方式覆盖页面，页面报告其高度以便 composer 和活跃字段在你输入时保持可见。

## Troubleshooting

### Firewalls and Orca Relay

对于 Orca Relay 和登录，从桌面和手机允许出站 TCP 端口 `443` 到这些主机：

| Host                                                                             | Purpose                                       | Protocol                          |
| -------------------------------------------------------------------------------- | --------------------------------------------- | --------------------------------- |
| `login.onorca.dev`                                                               | Orca sign-in and Relay credentials            | HTTPS                             |
| `auth.onorca.dev`                                                                | Hosted sign-in pages                          | HTTPS                             |
| `relay.onorca.dev`                                                               | Relay director, which assigns a regional cell | HTTPS and secure WebSockets (WSS) |
| `*.relay.onorca.dev`, including `c1.relay.onorca.dev` and `c27.relay.onorca.dev` | Regional Relay cells                          | HTTPS and secure WebSockets (WSS) |

允许到 `relay.onorca.dev` 和 Relay cells 的 WebSocket upgrades 和长连接。Cell assignments 可能改变，所以允许 cell hostname pattern 以及 director。Relay 使用出站连接；不需要入站端口或路由器端口转发。

对于直接 LAN 或 Tailscale 连接，改为允许已配对桌面的监听端口。默认是 `6768`，但使用其他端口的桌面需要允许该端口。**Settings → Troubleshooting** 在其防火墙建议中显示已配对端点的端口。

### Common issues

- **Stuck spinner on a worktree** — 手机跟踪来自桌面代理进程的心跳。如果桌面说 idle 但手机显示 working，强制刷新 worktree 行同步状态。
- **Pairing fails** — Relay 需要桌面登录；local-only 配对需要可达的 LAN 或 Tailscale 端点。Offer 过期时生成新代码并检查连接模式和主机地址。
- **Authentication failed / pairing invalid** — 桌面不再接受此设备 token（例如桌面清除已配对设备后）。先尝试横幅上的 **Retry**（临时拒绝可以不重新配对恢复）。如果持续失败，从桌面使用 **Re-pair**，或 **Remove** 主机并重新配对。
- **Update Orca Mobile / Update Orca on your computer** — 手机和桌面说版本化的移动协议。如果任一方太旧，移动端阻止该主机并指向 App Store（iOS）、[GitHub Releases](https://github.com/stablyai/orca/releases)（Android APK 或桌面），然后回到主机。更新后刷新连接；如果消息仍在，移除主机并重新配对。
- **A chat tab says Update mobile** — 会话在桌面 Chat UI 中启动且此手机的应用太旧无法显示它（标签页打开到空面板）。更新移动端应用，然后重连到主机使其看到新应用。如果应用已是最新但重连后标签页仍说 Update mobile，用你的移动端应用版本和桌面 Orca 版本报告它。
- **Quick Commands unavailable** — 更新已配对桌面使其广告 quick-commands capability。
- **Can't reach desktop** — 手机和桌面必须共享网络路径（LAN、Tailscale 或你使用的配对新路径）。关闭桌面应用丢弃连接；重新打开桌面手机自动重连。

> **Next steps：** 将移动端通知与[桌面通知](/docs/notifications/inbox)配对以便代理完成
>   提醒到达正确的设备。对于无头机器，使用 [Remote Orca
>   Server](/docs/remote/servers) 移动配对。在桌面和移动端跟踪 provider usage：
>   [Usage & rate-limit tracking](/docs/agents/usage-tracking)。