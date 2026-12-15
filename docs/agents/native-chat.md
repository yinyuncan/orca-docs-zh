# Chat UI（原生聊天）

Source: https://orca.dev/docs/agents/native-chat

Chat UI 是一个带有转录、组合器和代理控制的对话视图。为支持的代理选择 Chat 会在 Orca 的**结构化聊天**中启动符合条件的新会话，直接与代理通信并在 Orca 中保留会话状态，使标签页及其对话可以在应用重启后恢复。

结构化聊天覆盖 **Claude**、**Codex**、**Grok**、**OpenCode**（包括 2.x）、**Pi**、**OMP**、**Antigravity**、**GitHub Copilot**、**Kimi Code**、**Cursor**、**Hermes**、**Kiro**、**Goose**、**Auggie**、**Gemini CLI**、**Factory Droid**、**Kilo Code**、**MiMo Code**、**Qwen Code** 和 **DeepSeek Harness**。没有结构化实现的代理，以及 WSL 或 SSH 会话，使用终端支撑的 Chat UI 或终端代替。

已有的终端支撑聊天使用在终端中运行的代理之上的转录视图。它们保持原始形式；更改代理的 Chat 或 CLI 选择不转换已有会话。

## 选择 Chat 或 CLI

Chat UI 对所有人可用。打开 **Settings → Chat UI** 或 **Settings → Agents** 为每个支持的代理选择 Chat 或 CLI：**Installed** 列表中的每行有 **Chat | CLI** 选择，你也可以为没有单独选择的代理设置全局默认值。

首次运行引导期间你可以选择 Chat UI 或 Terminal、选择代理并为该设置安装技能。首次运行引导时 Chat 预选；已有用户保留其启动偏好，已有对话保留其界面。按代理的选择适用于从桌面的启动，包括 CLI、编排和从手机转发的启动。聊天运行在 Orca 下载的程序上的代理（如 Claude 和 Codex）在你展开其行时显示该下载。

## 结构化聊天

结构化聊天可用于本地 macOS、Linux 和原生 Windows 上的符合条件会话，以及拥有它们的配对 [Remote Orca Server](/docs/remote/servers) 上的工作区。WSL 和 SSH 会话继续使用终端支撑的 Chat UI，没有结构化实现的代理留在终端上。已有终端会话保持为终端会话。

### 按代理的要求和行为

- **GitHub Copilot**：需要 Copilot CLI 1.0.88 或更高版本并登录；模型在启动后出现，没有模型选择的计划使用 **Auto**。你可以在支持的 Copilot CLI 终端会话上使用 **Continue in chat**。Copilot 聊天提供 Build 和 Plan 模式；**Approve for me** 需要 CLI 1.0.119 或更高版本。
- **Kimi Code**：需要 Kimi Code 2.5.0 或更高版本并登录。
- **Qwen Code**：需要 Qwen Code 0.16.0 或更高版本并使用主机的 Qwen 设置和登录。其权限选择器提供 Ask、Accept edits、Approve for me 和 Full access。
- **Kiro**：需要 Kiro CLI 3.1.0 或更高版本并使用主机的 Kiro 登录。
- **Gemini CLI**：需要 Gemini CLI 0.68.0 或更高版本；如果已退出登录，先通过 CLI 登录。
- **Goose & Auggie**：Goose Chat 使用主机上配置的提供商和凭据。Auggie Chat 使用主机的 Auggie 登录，不提供权限模式。
- **DeepSeek Harness**：通过官方 `@deepseek-ai/dsh`（`dsh --profile acp`）运行结构化 Chat UI 和 Bots。
- **Hermes**：需要工作区主机上 Hermes 0.23.0 或更高版本。从 New Tab 菜单启动或在 [Agent Session History](/docs/agents/session-history) 中对终端对话使用 **Resume in New Chat**；它在原始工作区和 profile 中恢复。非常长的导入在 Hermes 保留完整对话时显示最近的消息。SSH 工作区不支持 Hermes Chat；配对的 Remote Orca Servers 支持。Hermes gateway 停止后的第一个聊天可能需要一分钟启动。
- **Cursor**：使用主机上的 Cursor 登录。如需要选择 **Sign in**，然后在组合器中选择模型及其可用的 effort 和 Fast 选项。Ask 模式提示命令；Full access 批准它们。参见 [Cursor CLI in Orca](/docs/agents/cursor-cli)。
- **Antigravity**：运行在 Google 的 `agy` CLI 上（参见 [Antigravity CLI setup](/docs/agents/antigravity)）。如果聊天主机上没有安装 `agy`，聊天提供 **Install** 在终端中运行 Google 的安装器，然后 **Check again**。在 **Settings → Antigravity → Sign in with** 下，你可以使用 Google 账户、**Gemini API key**（粘贴并保存，或在启动环境中提供 `GEMINI_API_KEY`），或带 Application Default Credentials 的 **Google Agent Platform**（在聊天主机上运行 `gcloud auth application-default login`；项目和位置可选）。Orca 将保存的 key 加密存储在该主机上，保存或移除它重启运行中的 Antigravity 聊天。

### 环境、外观和权限

**Use your shell environment** 设置控制传递给新或恢复的结构化聊天的变量。默认开启，所以它们从你的登录 shell 接收导出。关闭它允许仅选定的变量名加上基本 shell 变量（如 `PATH`、locale 和 `SSH_AUTH_SOCK`）。终端支撑的聊天继续使用其终端 shell。

结构化聊天以 [Settings → Agents](/docs/settings/reference#agents) 中为该代理保存的 **Command** 和 **Arguments** 启动代理。在 [Settings → Chat UI](/docs/settings/reference#chat) 下设置结构化聊天的字体、文本大小、代码大小、宽度和对比度，或开启 **Match terminal interface** 跟随你终端的字体和颜色——包括后续主题更改。该面板中的 **Inline visuals** 允许代理在回复内绘制图表、示意图和模型稿，在桌面和手机上；需要更多空间时可以在自己的标签页中打开视觉效果，Mermaid 示意图在暗色模式下跟随聊天主题。

在 **Settings → Agents** 下，为新的 Claude 和 Codex 终端及结构化聊天会话选择 **Manual**、**Auto** 或 **Yolo**。**Auto** 让支持的代理自行批准常规操作；使用 **Other agents** 为没有 Auto 支持的代理选择 Manual 或 Yolo。更改默认值或切换模型时已有聊天保留自己的模式。

- 如果 Codex 自动审查拒绝了操作，聊天解释拒绝并为该操作提供 **Approve once**。
- 在 **Ask** 模式下运行的 Codex 聊天中，Orca 保持工作区访问只读直到 Codex 请求编辑。批准该请求让编辑继续，或在适合工作时以 **Approve for me** 或 **Full access** 启动聊天。权限选择影响下一轮；已运行的工作保留其启动时的权限。

### 重启恢复和删除聊天

工作聊天在新安装上 Orca 重启后自动恢复。已有用户保留其保存的选择；从未选择的 profile 保持关闭。在 **Settings → Chat UI → Behavior** 下更改此行为。如果自动恢复关闭，Orca 在你重新连接时提供恢复被中断的结构化聊天。你可以关闭该对话框并从状态栏的 **chats to resume** 项稍后打开。没有可恢复的聊天时该项消失。你关闭的聊天标签页保持关闭而非在右侧重新出现。

你可以从侧边栏行、bot 的 **Chats** 标签或 [Agent Session History](/docs/agents/session-history) 永久删除 Orca 聊天。删除运行中的聊天停止它，但它启动的工作器继续运行。Bot 的活跃 Home Chat 和群组房间不能这样删除。

## Fork 回复和使用 Plan 模式

在结构化聊天中，悬停已完成轮次的最后回复并选择 **Fork from this response**。Orca 在原始旁边打开新聊天，带有到该轮次的对话和相同的工作区、代理、模型和权限模式。当代理不能自行 fork 回复时，Orca 将对话带入新聊天。在移动端，fork 操作出现在 Copy 旁边。原始聊天保持不变。

使用 `/fork` 从最新回复 fork。在支持的聊天中，使用 `/btw` 或 `/side` 在原始聊天旁边的 fork 中提出侧问题，同时原始继续运行。组合器用 **Side chat** pill 标记草稿。打开或推送到 pull request 的聊天可以在对话中显示其 CI 结果。

在 Claude 或 Codex 结构化聊天中，从 slash 菜单选择 `/plan` 进入 **Plan** 模式。该选择应用于下一个新轮次并在重新打开时保留在聊天中。使用 Plan pill 的退出操作返回 Build；Codex 还提供 `/default`。Plan 模式和权限是分开的，所以选择适合工作的权限级别。参见 [Settings → Chat UI](/docs/settings/reference#chat) 了解聊天偏好设置。

你也可以输入 `/plan` 后跟一个提示词来一步进入 Plan 模式并发送。在 Codex 聊天中，`/default` 后跟提示词返回 Build 模式并发送该提示词。

## 在聊天或终端中继续对话

要以另一种形式打开保存的对话：

1. 在右侧边栏中打开 **Agent Session History**。
2. 打开对话的菜单。
3. 为支持的 CLI 对话选择 **Resume in New Chat**，或为支持的聊天对话选择 **Resume in New Terminal**。

两个操作都打开带有对话副本的新标签页；原始保持不变。例如，**Resume in New Terminal** 将 Claude 或 Codex 聊天复制到新 CLI 会话中。这些操作取决于代理、保存的对话和执行主机；并非对每个会话都可用。一旦对话为结构化聊天保留，使用该会话的聊天而非终端 **Resume**。较旧的 Orca 版本将这些操作标记为 **Resume in New Native Chat** 和 **Resume in New CLI**。

你也可以右键点击打开的代理标签页：

- 在结构化聊天标签页上，**Continue in terminal** 以对话副本启动新终端代理。
- 在支持的终端代理标签页上，**Continue in chat** 在新结构化聊天中打开对话。终端面板标题栏将同一操作显示为聊天按钮。

这些继续操作也适用于配对 **Remote Orca Server** 上支持对话历史恢复的对话。聊天及其历史留在该服务器上。没有 Orca 运行时的直接 SSH 工作区不支持此操作。如果操作在较旧的服务器上不可用，更新该服务器和客户端。

如果终端代理仍拥有对话，Orca 要求你在从 **Agent Session History** 继续前停止或退出它。在 Chat 中继续不会强制终止终端代理。

使用聊天标题栏或标签页右键菜单中的 **Hand off to agent** 将工作移交给另一个代理。当 Claude 或 Codex 聊天达到有已知重置时间的用量限制时，**Continue chats automatically when a usage limit resets** 在 **Settings → Chat UI → Behavior** 下默认开启。Orca 在重置后发送继续；在限制通知上选择 **Don't continue** 为该聊天取消。该设置属于运行代理的主机，关闭的聊天或睡眠的工作区等到重新打开或唤醒。超过 24 小时的重置需要手动继续。

## 切换已有的终端支撑聊天

结构化聊天标签页没有就地终端视图；改用上面的 **Continue in terminal**。

终端支撑的聊天是运行中终端代理之上的视图，所以切换它不创建新会话。使用面板标题栏的 **Show terminal** 按钮，或其标签页菜单中的 **Continue in terminal** 返回终端。在支持的终端面板内右键点击提供 **Continue in chat**，将同一终端会话显示为转录而非创建结构化聊天。

你也可以用 **Settings → Shortcuts** 中的 **Switch between Chat UI and terminal** 切换同一终端支撑会话（macOS 上默认 `Cmd+Shift+J`，Windows/Linux 上 `Ctrl+Shift+F11`）。在 Windows/Linux 上，`Ctrl+Shift+J` 在 **Search everything** 不使用时也切换，或在终端优先快捷键策略下从终端输入切换。

## 组合器

- 输入消息并发送（或停止工作轮次）。主机支持时附加文件或图片。你可以从文件树或桌面将文件拖到组合器上——或聊天面板中的任意位置——将它们作为代理可读取的路径添加。在更新的本地 Codex 聊天中，从应用菜单或剪贴板粘贴图片；待发送的图片在发送前显示为可移除的缩略图，你可以打开缩略图查看更大的预览。附加的文件在组合器中显示为文件名 pill。未发送的草稿文本和附件在主机能恢复时跨断开/重连保留在面板中。已确定的转录在同一会话重连时也留在屏幕上，而非空白直到新加载完成（桌面和移动端共享该保留）。
- 打开聊天图片并选择 **Annotate** 放置编号 pin 或绘制方框并添加注释。关闭查看器将标记的图片和注释添加到草稿，然后准备好时发送消息。
- 对于聊天回复中链接的本地视频，在媒体查看器中打开链接，暂停到某一时刻并选择 **Annotate** 放置 pin 或方框并写注释。关闭查看器为每个标注的帧添加标记的图像和注释到你的草稿；准备好时发送消息。远程聊天或组合器中附加的视频不支持视频帧注释。
- 在文件编辑器或终端中选择文本并从右键菜单使用 **Add to chat**，或在 Markdown 预览中选择文本并使用其浮动 **Add to chat** 按钮。在工作区或 **New agent** 中选择代理；Orca 将引用的选择及其来源插入目标输入而不发送。在启用右键粘贴的终端中，用 `Ctrl`+右键点击打开菜单。
- 在草稿中输入 `@` 选择工作区文件或文件夹并作为代理可读取的路径插入。相同的选择弹出框在桌面和移动端 Chat UI 中出现。
- 要回复特定的已送达消息，在消息上或其右键菜单中选择 **Reply**。组合器显示回复条；点击它返回原始，或使用 **×** 或 `Escape` 取消而不丢失草稿。Orca 在下一条消息中发送简短引用。
- 按 `Cmd+F`（macOS）或 `Ctrl+F`（Windows / Linux）跨聊天的存储历史查找文本。选择代理回复的部分并选择 **Add to chat** 将其引用到组合器，在空草稿中按 Up/Down 回忆你发送的每个 prompt。
- 默认情况下，`Enter` 将代理工作时发送的消息排队为组合器上方的卡片。它在轮次结束时发送，除非你 **Steer** 它进入运行中的轮次、编辑或删除它——你可以在代理问你问题时就地编辑排队的消息。拖拽卡片重新排序。用完整组合器编辑排队的消息，包括图片、技能和 `@` 文件。相同的卡片出现在移动端组合器上方。按 `Cmd+Enter` / `Ctrl+Enter` 直接发送到运行中的轮次；空组合器时快捷键 steer 第一个排队的消息。你也可以在 **Settings → Chat UI → Behavior** 中关闭 **Queue follow-ups** 反转默认值。在移动端，按住 Send 选择 Queue 或 Steer；点击跟随主机设置。不支持队列的较旧客户端或主机立即发送。如果轮次失败，排队的后续保持暂停而非发送到同一失败。使用 **Resume** 发送下一个排队消息、发送单个排队消息或发送新消息。成功的轮次让剩余队列继续；另一次失败再次持有它。排队的消息保留其选定的代理和选项，可以在应用重启后恢复。
- 当支持的主机有两个或更多排队消息时，**Send all** 按队列顺序将它们合并为一个轮次，在桌面或配对移动端上。如果操作不可用，队列标题解释原因。
- **Stop** 结束轮次。对于 Claude 它结束进程，包括后台命令和子代理；如果 Codex 拒绝或从不回答停止请求，Orca 也结束它。聊天告诉你未发送的消息保持未发送直到你选择 **Retry**，steered 的消息永不重新发送。传出消息读取 **Sending…** 直到主机确认，投递失败时读取 **Not sent** 及原因；被 Orca 崩溃或退出截断的回复读取为完成的轮次带单一解释。Orca 不得不截断的回复说明原因并提供 **Continue**，先要求代理检查其最后一步是否完成。
- 在已发送的消息上使用 **Rewind to here**（其悬停条上的撤销操作）将对话带回该点；消息返回组合器以便编辑和重新发送。Rewind 需要空闲代理且没有等待你的内容，Codex rewind 整个轮次。当工作区文件快照可用时，你还可以选择 **Also rewind workspace files**。这撤销自该轮次以来的代理和手动文件编辑；没有它，文件更改留在磁盘上。恢复文件前停止工作区中的任何其他活跃聊天。
- 在更新的结构化 Codex 聊天中，活跃的工具调用在运行时显示实时进度。工具完成后，其活动 settling 为紧凑的行，你可以展开检查命令或结果输出。
- 工具行标识它们执行的操作，包括 MCP 和 web-search 工作，而非暴露内部操作名称。你可以从行中停止单个运行中的任务而不停止会话中的其他任务。
- 在 Claude 和 Codex 聊天中，工具可以在其工具调用下方显示交互式 MCP App。根据应用的不同，你可以与之交互、全屏打开，或向聊天发回消息。在桌面客户端上，应用还可能提供保存文件。
- 长的已发送消息折叠在切换后面，回复之间的思考和工具调用序列折叠为一个可展开的行，使繁忙的转录保持可读。
- 当代理用编号选项提出问题时，按数字键回答；Orca 前进到下一个问题。
- 使用面板操作分屏 Chat UI 或将其移动到另一个面板，同时保持同一会话。
- 成功的 Claude 和 Codex 编辑可以作为带有行数的已更改文件摘要出现在轮次中。选择文件内联加载其 patch。代理文件编辑也作为内联 diff 卡片出现。点击转录中的文件路径和链接在 Orca 中打开它们。
- 在结构化聊天中，`/clear` 在同一面板中开始新对话并保留较早的对话在历史中。`/compact` 要求代理减少当前对话上下文以便继续工作；Claude、Codex、Grok、OpenCode 和 OMP 支持它。代理工作时发送的 `/compact` 排队等待而非被拒绝。
- 如果 Orca 或代理在消息发送时重启，Orca 检查提供商转录并在能证明消息到达时 settling 发送。如果能证明消息未到达，**Retry** 可用；当转录无法区分结果时，Orca 将发送标记为未确认而非冒重复的风险。
- 新聊天在 Orca 能生成名称时从其第一条消息命名；没有名称时保持 **Claude Chat** 或 **Codex Chat**。默认情况下，聊天自己的代理和账户生成名称；**Settings → Chat UI → Chat naming → Advanced** 让你选择另一个命名代理，你可以从标签页操作重命名结构化聊天标签页。你设置的名称在 [Agent Session History](/docs/agents/session-history)、你的手机和关闭标签页后的其他窗口中保留在聊天上。
- 在草稿开头或空白后输入 `/` 打开一个分组的 slash 命令和发现的**技能**列表。选择器插入代理期望的 token（Claude 用 `/skill`，Codex 用 `$skill`）；`$` 不再打开单独的选择器。在句中途中选择命令完成 token 而不发送周围草稿。命令和技能目录是代理感知的，与移动端 Chat UI 共享。在桌面上，Claude 命令行使用已安装 CLI 报告的描述和参数提示（可用时）。
- 在结构化聊天中选择 `/mcp` 在第一条消息前查看其 MCP 服务器；它们在你发送时连接。Claude 和 Codex 在聊天开始后报告实时状态。其他支持的代理可能不报告连接状态。使用托盘登录、重连或开启/关闭服务器（可用时）。在配对主机上，登录可能要求你粘贴浏览器回调地址。参见 [MCP servers](/docs/agents/mcp-servers) 和 [Skills registry & MCP](/docs/cli/skills#mcp-servers)。
- 代理拥有的命令传递到代理而非被聊天界面拒绝。包括 Claude `/init`、`/review` 和 `/help`，加上 Codex `/goal <objective>`；Orca 仍处理自己的对话命令如 `/clear` 和 `/compact`。
- 使用 **model** 和选项 pills（思考级别、**Fast mode** 和其他代理特定会话选项）当代理暴露它们时。**Search models…** 字段在提供商暴露许多模型时过滤选择器。Fast mode 是提供商和模型感知的切换；Orca 仅在活跃代理报告支持时显示它并保留提供商的支持路由。**Claude** 模型选择来自**该主机上已安装的 Claude CLI**（不是硬编码列表），所以更新 CLI 后新模型出现。**Codex** 支持从 pill 直接选择模型（发送 `/model <id>`），裸 `/model` 仍打开代理选择器，并提供 **Ultrafast** 作为速度选择。**Grok** 暴露 **model**（启动时 `-m`，会话中 `/model`）和 **reasoning effort**（启动时 `--reasoning-effort`，会话中 `/effort`）；模型列表从已登录的 Grok CLI 探测（`grok models`），退役的 id 从选择器中消失。Effort 选择跟随选定的模型：Grok 4.6 包含 **Extra high**，而 Grok 4.5 止于 **High**。**代理进程启动前**，组合器显示草稿启动选项（模型、effort 等）在首次启动时应用；会话活跃后，仅影响运行轮次的 pills 保持禁用或标记直到会话就绪。在结构化聊天中，实时值发送到代理会话；在终端支撑的聊天中，它们发送到该标签页中的 CLI。
- 在更新的结构化 **Claude** 聊天中，模型和 effort 控件旁的环形显示对话使用上下文窗口的多少。打开它查看 token 计数和消息、工具、记忆文件及其他上下文使用的空间。它在轮次期间更新并在重新打开聊天时保持可用。
- Codex、Pi 和 OMP 在你发送前说明它们何时退出登录，不禁用 **Send**，所以你可以修复登录而非等待失败的轮次。

对于长的结构化对话，消息轨道沿转录边缘出现，每个用户 prompt 一个标记。悬停或聚焦它预览 prompt，然后选择一个跳回该轮次；长历史被采样使轨道保持紧凑。

在 **Settings → Chat UI → Behavior** 中，选择发送是否移动滚动位置以及空闲聊天代理何时停止；选择 **Never** 让它们继续运行。停止空闲代理不删除其对话。面板标题栏还提供聊天宽度控制。

向上滚动阅读较早的消息。Chat UI 在你到达顶部前加载更早的历史；如果某页加载失败，使用那里的重试按钮。在桌面上，悬停已发送的文本消息从其时间戳旁的按钮复制。

如果同一对话在可能仍在写入的终端中打开，Chat UI 不发送竞争消息。先退出该终端中的代理或关闭终端，然后从聊天发送。对于 Claude 和 Codex，一旦 Orca 能确定终端代理已退出，终端标签页可以保持打开。

围栏代码块和聊天中的 shell 命令有语法高亮，每个围栏块有 **Copy code** 按钮。它仅复制片段而非周围消息。

## 跟踪代理工作

结构化聊天在主轮次活跃期间和之后保持委托和后台工作可见：

- 后台任务条在工作活跃时保持可见。其摘要计数代理、shell、监视器、工作流和其他任务；展开它获取带有名称、状态圆点和经过时间的分组行。每个 Claude 或 Codex 子级保持可见直到其自己的工作完成，在展开视图中显示其任务和结果；代理子级也作为侧边栏中会话下方的缩进行出现。Codex 聊天可以从其行停止后台命令或子代理而不停止会话的其余部分，Grok 聊天可以列出和停止其在后台留下运行的命令。Grok 和 Pi 也将子代理显示为子代理行。
- 在名册、活动条或侧边栏中选择子代理以在专用视图中打开其任务、实时步骤和最终回复。使用 **Back to main agent** 或 `Escape` 返回先前的转录位置。名册还显示其模型、当前工作和结果。
- 当 Claude 子代理等待权限提示时，其子行读取为等待，父会话读取 **waiting** 而非 **blocked**——匹配 CLI 报告子代理请求审批的方式。
- 如果结构化聊天在轮次中途停止以请求审批或输入，Orca 像任何其他等待代理一样为其引发警报，所以你不必 watch 转录。
- Claude `TodoWrite` 和 Codex `update_plan` 更新渲染为内联检查清单。最新计划也出现在组合器上方的可折叠进度面板中。
- 活跃的 Codex goal 出现在组合器上方带其当前状态。使用那里的 goal 控制暂停、恢复、清除或展开目标；输入 `/goal` 将下一个草稿作为 goal 发送。
- 运行中的轮次在转录末尾有一个活动行。**Thinking** 表示当前轮次正在产生推理；提供商活动如运行命令优先。已完成或中断的持续时间跨重载和应用重启保留在轮次中。如果 Orca 没有观察到轮次结束，它省略持续时间而非估计一个。
- Codex goal 更改在 goal 被设定、暂停、阻塞、完成、停止或清除时作为转录行出现。重复的记账更新不添加重复行。
- 当轮次 settling 时，其标题可以摘要唯一更改的文件及其增/删。展开它显示已有的 diff 卡片。已回答的审批和问题卡片保持为回执显示你选择的答案。
- 完成的轮次折叠到其答案。如果代理报告失败的轮次，轮次结束而非继续显示为运行中。

当结构化聊天在后台成功完成时，Orca 标记其标签页和工作区未读。这不发送桌面通知或声音。参见 [Notifications & Inbox](/docs/notifications/inbox) 了解其他注意力控制。

当你从 slash-command 选择器选择技能时，它作为 pill 保留在草稿中可见。手动输入或粘贴的技能名称保持普通文本。参见 [Orca skills](/docs/cli/skills) 了解安装和更新。

## 代理的问题

当 Claude 显示 **AskUserQuestion**（或类似的结构化权限/问题卡片）时，Chat UI 在转录中渲染问题卡片，使你可以从组合器路径回答而非将其视为折叠的工具调用。用卡片上的 **Submit** 确认。包括运行在配对 [Remote Orca Server](/docs/remote/servers) / 无头主机上的代理——不仅是本地面板。

## 可用性

Chat UI 在桌面上为支持的本地和远程（配对服务器）代理会话发布。可用的代理和操作取决于执行主机和客户端能力；较旧的配对主机或不支持的启动仍可在终端中打开。[Mobile companion](/docs/mobile/companion) 为配对会话复用聊天式转录模式；上面的桌面菜单步骤描述桌面应用。

> **Chat 或终端：** Chat 显示对话：消息、工具活动、视觉效果和文件链接。终端显示代理打印的所有内容，包括每个状态行。两者都完全支持，你可以在 **Settings → Agents** 中在任何代理之间切换。