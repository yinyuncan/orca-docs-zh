# Settings reference

Source: https://orca.dev/docs/settings

Settings 按面板分组。这里的一切都可以用 `Cmd-,` 然后输入关键词搜索。文档中的功能页面直接链接到相关面板。

## General

- **Orca CLI** — 为 shells 和代理注册捆绑的命令行工具。
- **Update behavior** — 在 **General → Orca Updates** 下选择 **Off**、**Check** 或 **Install**。Check 是现有安装的默认值；Install 自动下载、安装和重新启动。Off 停止后台检查但仍允许手动检查（受团队策略约束）。参见 [Install → Updates](/docs/start/install#updates)。
- **Updates** — 检查和安装更新。**Update Delay** 在发布后等待 None（默认）、1、3、7、14 或 30 天再提供。保留的更新显示何时可用；选择 **Skip Delay Once** 不等待检查。使用 14 或 30 天延迟时，release 可能在符合条件前离开 feed。**Check for Updates** 上的修饰键点击：

| Modifier                                               | Effect                                                                                                                                         |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Shift+click**                                        | Include the latest **RC** prerelease                                                                                                           |
| **Cmd+click** (macOS) / **Ctrl+click** (Windows/Linux) | Latest **perf**-tagged prerelease                                                                                                              |
| **Option+click** (macOS only)                          | Pick a **validated local macOS build** (compatibility-checked). Failures surface as "Could Not Use Local Build" with **Choose Another Build**. |

- **Open in menu** — 选择 worktree **Open in** 菜单上的应用。VS Code / Insiders、Cursor 和 Zed 为 SSH worktrees 启用 **Remote SSH** open；其他编辑器保持仅本地路径。
- **UI zoom** — 每安装 UI 缩放。
- **Default new-worktree name** — 自定义前缀或海洋生物名称。
- **Default host for new worktrees** — 选择 **Automatic** 或已保存的 local、SSH、WSL 或 Remote Orca Server 主机。Orca 在该项目设置在该主机上时在 **Run on** 中预选它；选择 **Automatic** 保持为每个工作区选择主机。
- **Format on Save** — 默认关闭。启用并为每个项目配置格式化工具和包含模式。参见 [Monaco editor → Format on save](/docs/editing/monaco#format-on-save)。
- **Default Markdown view** — 选择 Markdown 文件的打开方式。参见 [Rich markdown editor](/docs/editing/markdown)。
- **Editor Word Wrap** — 文件编辑器的默认换行（默认开启）。从文件标签页的 **⋯** 菜单或 `Alt+Z` 切换。与 **Diff Word Wrap** 分开。
- **Insert Final Newline** — 从代码编辑器保存非空文件时添加缺失的换行；默认关闭。
- **End of Line** — 新文件和尚无换行的文件的行尾：Auto（跟随运行工作区的系统：Linux、macOS 和 WSL 为 LF，Windows 为 CRLF）、LF 或 CRLF。有换行的文件保留其自身的。
- **Reuse a preview tab when browsing files** — 默认开启。关闭它使每个单击的文件在其自己的标签页中打开而非替换当前预览标签页。
- **Collapse Unchanged Regions** — 在单文件 diff 中折叠长的未变更带同时保持少量周围上下文可见。需要完整文件时展开带；**View all changes** 保持其自身的折叠布局。

## Appearance

- Theme、accent color、density。按名称搜索主题选择器。已安装的插件可以为主题选择器添加应用和终端主题；应用主题可能也提供其终端颜色。
- UI 字体族；编辑器字体是 opt-in（空 = 跟随终端字体；设置值仅覆盖文件编辑器和 diffs）。
- Editor minimap toggle。
- **Minimize to tray on close** — 在 Windows 和 Linux 上，关闭其窗口时在系统托盘中保持 Orca 运行。在 Linux 上，如果 Orca 无法确认托盘主机，它改为最小化窗口。
- Status bar toggles（包括 **Resource Manager**——CPU/内存/会话、守护进程控制、工作区磁盘扫描；项目位于已配对 Orca 服务器上时，它在服务器名称下列出该服务器的进程）。
- **Usage percentages** — 在状态栏名册上将 provider limits 显示为 **% used** 或 **% remaining**。名册默认使用较短的 **Compact** 视图（除非你已选择了一个）；**Detailed** 仍从同一选择器可用。
- App Icon — 在 Classic、Watercolor 和 Blue 之间循环（Dock 和窗口切换器中显示的图标）。
- **Language** — 主要 Interface 控件。在 System（跟随 OS）、English、中文（简体）、繁體中文（台灣）、한국어、日本語、Español、Français、Português (Brasil)、Русский、Türkçe 或 Deutsch 之间切换。Settings 搜索也匹配"language"的本地语言词（语言 / 語言 / 언어 / 言語 / Idioma / Langue / Язык / Dil / Sprache）以便你在 UI 仍为英文时找到 Language。

## Chat

在 **Settings → Chat** 或 **Settings → Agents** 下为此电脑选择代理是否作为聊天打开（[Remote Orca Server](/docs/remote/servers) 的设置页面不提供它）。**Open agents as** 将默认设为 **Chat** 或 **Terminal**，**Installed** 列表中每个支持的代理行有其自己的 **Chat | CLI** 覆盖。现有用户保留之前的启动选择，现有对话保留其形式。参见 [Chat UI](/docs/agents/native-chat)。

- **Behavior** — 选择后续是否排队、发送是否移动滚动位置、空闲聊天代理何时停止、工作聊天是否在重启后恢复，以及 usage-limited 聊天在限制重置后是否自动继续。在 **Agents** 下设置新会话的权限默认值；现有聊天保留其模式。
- **Agents** — 为每个支持的代理选择 Chat 或 CLI。选择适用于从此桌面启动的（包括 CLI、orchestration 和 relayed phone launches）。如果 Antigravity 的聊天运行时未安装，其行提供 **Install**；**Remove** 停止其运行中的聊天并移除运行时（保留聊天历史）。
- **Appearance** — 选择聊天 **Font family**（带预览和已安装字体建议）、像素单位的 **Text size** 和 **Code text size**、**Line height**、**Width** 和 **Contrast**。开启 **Match terminal interface** 使用终端的字体和颜色用于整个聊天（之后更改终端主题时保持同步）；开启时字体和大小控件被禁用。**Reset chat appearance** 恢复默认值。
- **Inline visuals** — 让代理在回复中显示图表、示意图和模型。适用于新启动的聊天。
- **Chat naming** — 新聊天默认使用其自身代理和账户生成名称。在 **Advanced** 下选择不同的命名代理；之前保存的命名命令和参数继续工作。

## Git

- Default base ref resolver。
- Commit signing options。
- External git tools 的编辑器。
- Auto-Rename Branch From Work — 代理开始工作后重命名 Orca 生成的生物分支。
- **GitHub API Budget** — 来自本地 `gh` CLI 的剩余 REST（core）、Search 和 GraphQL 配额。PR checks 或 Tasks 停止刷新时有用；数字看起来正常但 GitHub 仍限制实时调用时参见 [Troubleshooting GitHub errors](/docs/troubleshooting/github-errors)。

## Terminal

- Font、theme、cursor style、padding。
- **Bold text in bright colors** — 在 **Rendering** 下关闭此项以普通 ANSI 颜色绘制粗体文本。默认开启。
- Ghostty import。
- Warp theme import — 用 **Import themes from Warp**（按 OS 自动发现 Warp 的 themes 文件夹）或 **Import from YAML**（任何 Warp 格式主题文件的文件夹）导入你的 Warp YAML 主题。
- JIS Yen (¥) to Backslash (\\)（macOS 日式键盘）。
- **Terminal shell / Default shell** — 选择新本地终端标签页的默认 shell（空 = 系统默认；Windows 在可用时也提供 PowerShell、Command Prompt 和 WSL）。自定义 Unix shell 时打开 **Advanced → Shell arguments / Custom args** 保持 **-l (default)** 或每行输入一个替代参数（空 = 无参数）。参见 [startup files and argument limits](/docs/terminal/terminal#macos-and-linux-shell)。
- **Remote predictive local echo** — opt in 在主机 echo 之前显示远程终端上的预测输入。选择 Auto 或 Always，可选择按主机覆盖模式，并设置预测文本样式。参见 [Predictive typing](/docs/terminal/terminal#predictive-typing-on-remote-terminals)。
- **Running terminal limit** — 在 **Advanced** 下设置每电脑限制。默认是系统终端限制的一半（最多 4096，或 Orca 无法读取系统限制时为 256）。更改不关闭运行中的终端。更新后打开新终端使用新的终端主机；较旧的远程服务器必须更新才能更改其限制。
- **Allow TUI Clipboard Writes (OSC 52)** — **默认开启**。让 Zellij、tmux、Neovim、fzf、Grok（及类似工具）通过 PTY 写入系统剪贴板（包括通过 SSH）。更喜欢旧的锁定时关闭它。

## Quick Commands

- 保存的终端命令和代理提示预设，全局或项目范围限定。每行有命令体的复制控件。
- 审查和编辑命令列表的范围过滤器。同一列表同步到[移动端伴侣](/docs/mobile/companion)。
- 远程或多主机设置中，命令按拥有它们的 Orca 主机分组（**Saved on**）。主机所有权与 Global/Project scope 和命令运行位置分开——参见 [Terminal → Quick Commands](/docs/terminal/terminal#quick-commands)。

## Agents

- Installed agents — 启用或禁用检测到的 CLI 使启动菜单仅显示你想使用的。
- **Default agent** — 在 **New agents** 下为选定主机上的新会话选择 Auto、Blank Terminal 或已安装的代理。
- **Check for agent CLI updates** — 独立于 Orca 更新控制代理 CLI 更新的定期检查。默认开启。
- **Per-agent launch defaults** — 覆盖代理的二进制路径或名称，编辑其默认 **Command** 和 **Arguments**（和环境）。结构化原生聊天使用相同的保存命令和参数。这些启动设置在工作区自身的主机上编辑（所以远程或 SSH 工作区使用运行它的机器的设置）。
- **Agent permissions** — 为新终端和结构化聊天会话选择 **Manual**、**Auto** 或 **Yolo**。**Auto** 让支持的代理（Claude、Claude Agent Teams 和 Codex）自行批准常规操作；选择它时使用 **Other agents** 为不支持 Auto 的代理设置 Manual 或 Yolo。现有聊天保留当前模式，有自定义启动参数的代理保持不变直到你用预设替换那些参数。
- **Folder trust** — 默认开启使编码代理在你添加的仓库中启动（不在每代理文件夹信任提示处停止）。在此全局关闭它，或在仓库设置中选择 **Let each agent ask**（在不受信任的仓库中启动代理之前）。参见 [Codex in Orca](/docs/agents/codex) 和 [Supported agents](/docs/agents/supported)。
- **Share Codex history across accounts** — 默认开启。Orca 托管账户的历史在你切回系统默认时也出现在 `~/.codex` 中。账户在下次启动前迁移到共享对话存储（可能延迟首次启动）；忙碌的账户之后迁移。关闭共享保留共享历史，共享期间开始的长对话需要启用才能恢复。较旧的 SSH 或 WSL 主机需要更新才能在此设置可用。
- **Run each Codex terminal on its own server** — **默认开启**。保持 Orca 的状态和标签页关闭对 Codex 标签页正确；关闭它使用 Codex 的共享服务器及其 agents overview。适用于新终端。伴随的 **Warn when a Codex tab shares a server** 通知在你自己启动的 Codex 共享服务器时出现。参见 [Codex in Orca](/docs/agents/codex)。
- Startup hooks per agent。
- **Agent status hooks** — 在 Orca 中显示 working / waiting / done 状态。切换无需重启应用即生效（包括 Windows WSL hook relay）。CLI：`orca agent hooks on|off|status`。
- **Keep computer awake** — **On**（持续保持清醒）、**Agent**（代理工作时保持清醒）或 **Off**。相同控件作为 **Caffeinate**（咖啡图标）在桌面状态栏上。已配对 web 客户端上隐藏。
- **Skill freshness** — Agents 面板和 skill cards 仍显示完整状态。侧边栏导航仅标记需要操作的 skills（**Update available**、**Needs attention** / review）；健康的、加载中的和可选未安装的行保持安静。使用对话框中的 **Update** 在后台刷新全局 skills（无终端）。进度出现在状态栏上；关闭对话框不取消运行。参见 [Orca skills](/docs/cli/skills#keep-skills-up-to-date)。

## MCP servers

- 每个主机一个 MCP servers 列表：添加一次服务器、登录一次，选择哪些代理和工作区获取它。更改适用于新会话。参见 [MCP servers](/docs/agents/mcp-servers)。

## AI Provider Accounts

- 每 provider 可选的已保存账户（Claude、Codex、OpenCode、Devin、Antigravity 和 GLM Coding Plan）。没有时 Orca 使用你现有的登录。搜索 provider 账户列表并查找活跃徽章找到当前账户。在 Linux 上，无法加密的已保存凭据在此处带警告标记。
- **Claude** 和 **Codex** — **Add Account** 登录单独的隔离账户；切换适用于新会话。每个 Claude 账户保留其自身的配置文件夹，添加一个时在默认浏览器已登录另一个 Claude email 时提供 **Copy sign-in link instead**。参见 [Hot-swap Codex accounts](/docs/agents/codex-hot-swap)。
- **Antigravity** — **Save current account** 记住当前 `agy` 登录，**Select** 将机器的共享 `agy` 登录切回它。这是切换（非并行账户）。Antigravity 聊天使用其自身的登录；Antigravity 行还显示其聊天运行时的安装状态并允许你为该主机安装或移除它。参见 [Antigravity accounts](/docs/agents/antigravity-accounts)。
- **Automatic account switching** — 在 **Accounts** 下开启 **Switch accounts automatically** 并接受确认。当代理命中确认的 usage limit 时，Orca 选择该主机上下一个符合条件的已保存账户并可以在其上重启符合条件的 Codex terminals 和 workers。参见 [Usage tracking](/docs/agents/usage-tracking)。
- **OpenCode Go session cookie** — 粘贴完整的 `opencode.ai` Cookie header（包括 `__Host-console_session`）以显示 Go rate limits。仅 `auth` cookie 不够。

## Browser

- Profiles（参见 [Browser-use profiles](/docs/browser/profiles)）。
- **Password manager** — 启用保存的登录、管理或导入它们；参见 [Password manager](/docs/browser/overview#password-manager)。
- Default Zoom — 应用于新打开浏览器标签页的缩放级别（每标签页的 Cmd-wheel 调整单独记住）。
- Design Mode defaults。
- Devtools opt-in。
- **Remote server workspaces** — 选择 **This device** 在此桌面上渲染新的已配对运行时浏览器页面，或 **Server (streamed)** 在服务器上渲染。流量始终通过远程服务器（选择仅适用于新页面）。参见 [Per-worktree browser → Remote workspaces](/docs/browser/overview#remote-workspaces)。
- **Browse through SSH workspace hosts** — 将浏览器流量和 DNS 发送到每个工作区的 SSH 主机。关闭它改为从此设备浏览。
- **Link Routing** — 在 Orca 的浏览器或系统浏览器中打开来自终端、markdown 和编辑器的 http(s) 链接。嵌套的 **Hold Shift…** 为一次点击反转默认值（`⇧⌘-click` / `Shift+Ctrl+click`）。参见 [Per-worktree browser](/docs/browser/overview#link-routing)。
- **Terminal URL clicks** — 选择普通 URL 点击是打开操作菜单、直接打开还是需要修饰键；单独配置中键 URL 行为。
- **Show terminal link actions** — **默认开启**。终端链接上的普通点击打开紧凑的操作弹出窗口。关闭以要求 `⌘`-click / `Ctrl`-click。参见 [Terminal → Link actions](/docs/terminal/terminal#link-actions)。
- **Default Search Engine** — 在浏览器地址栏或[new-tab omnibox](/docs/model/quick-open#new-tab-omnibox)中输入非 URL 文本时使用。

## Artifacts

- **Orca account** — 登录（与 Orca Relay 相同的账户系列）以发布和管理共享文件。
- **Allow publishing public artifact links** — **新配置文件默认开启**；在此默认值之前创建的配置文件保持其之前的设置。设备范围门：开启时，你、代理和此机器上的 `orca` CLI 可以上传最多 **10 MiB** 的 HTML/Markdown 并铸造公共视图链接。关闭不删除现有链接。
- **Show Artifacts** / sidebar shortcut — 打开 Artifacts 列表以搜索、预览、复制或删除账户拥有的链接。使用过滤器和可排序列查找 artifacts，或选择多个批量删除。
- **Ask Before Deleting Artifacts** — 中断公共链接前的可选确认。
- 从打开的本地 HTML 页面或 Markdown 编辑器用 **Share as artifact** 分享，或通过 `orca artifacts …`。参见 [CLI reference → Artifacts](/docs/cli/reference#artifacts)。

## Integrations

- GitHub — 使用运行 Orca 的机器上的 `gh` CLI 登录（[Remote Orca Server](/docs/remote/servers) 上在服务器运行 `gh auth login`）；没有需要批准或撤销的 Orca OAuth app。期望 `repo`、`read:org` 和 `project` scopes。参见 [Troubleshooting GitHub errors](/docs/troubleshooting/github-errors)。
- Linear API token。
- Jira — Cloud（email + API token）或自托管 Server/Data Center（PAT 或 username/password）。参见 [Jira items drawer](/docs/review/jira)。
- Bitbucket Cloud — **Connect** 使用 **Email & API token**（默认）或 **Access token**。Orca 在保存前验证凭据。`ORCA_BITBUCKET_*` 环境变量优先并隐藏 Connect / Disconnect。已保存的凭据留在此机器上——[Remote Orca Server](/docs/remote/servers) 上改为在服务器设置 env vars。参见 [Hosted reviews](/docs/review/github)。
- MiniMax — 粘贴 MiniMax session cookie（来自 `platform.minimax.io/console/usage`）以启用 MiniMax CLI 的本地 usage 和 rate-limit tracking。可选的 group ID 和 usage models 字段覆盖从 cookie 选取的默认值。

## Notifications

- 在 Settings 主机选择器中选择已配对服务器查看和更改其代理和终端发送的通知（包括手机推送）。较旧的服务器必须更新才能编辑这些开关。本地声音和每机器控件适用于此电脑。参见 [Notifications & Inbox](/docs/notifications/inbox#per-machine)。
- Agent-finished：system、sound、chip。
- 每类别的自定义桌面通知声音。
- **Machines** — 选择哪些机器可以在此电脑上显示通知（此电脑、SSH targets、已配对 Orca Servers）。已配对服务器的开关也覆盖通过它到达的工作；新添加的机器仍通知。参见 [Notifications & Inbox](/docs/notifications/inbox#per-machine)。
- PR check failures。
- Update available。

## Voice

- **Enable Voice Dictation / Set up** — 需要麦克风权限（macOS 可能打开 Privacy & Security）。没有选择可用模型时，Voice 建议你的语言的本地模型；**Set up** 选择并下载它、请求麦克风访问并启用听写。现有本地模型下载可能需要更新；在依赖离线听写之前从 Voice 设置或听写药丸启动它。
- **Microphone** — 选择听写使用的输入设备。默认为系统麦克风；不想要 OS 默认时选择特定设备（如耳机）。如果选定的麦克风被拔出或缺失，Orca 回退到系统默认并显示非阻塞通知。
- **Test** — 录制和回放麦克风样本。语音模型就绪时 Orca 还显示其转录。
- **Stop After Silence** — 在 Voice → Input 下选择 30 秒、一分钟、两分钟或 Off。Orca 保留听写停止时捕获的文本。
- **Dictation mode** — **Toggle**（按快捷键开始/停止）、**Hold**（按住快捷键说话）或 **Auto**（按住说话或点击切换）。
- **Dictation language** — 选择 Whisper、SenseVoice 和 OpenAI 听写模型使用的语言。
- **Speech Model** — 下载/选择本地模型，或在粘贴 API key 后使用云 OpenAI 模型：
  - **Parakeet TDT v3**（推荐）— 多语言欧洲语言，离线。
  - **Parakeet TDT v2** — 英语，更快。
  - **Parakeet Unified EN** — 仅英语流式；在 Voice 设置中下载。
  - **Nemotron 3.5** — 带实时文本的流式转录。
  - **Zipformer** 系列 — 双语 ZH+EN 流式；流式 ZH；**Zipformer Streaming KO**（韩语）。**Zipformer Streaming EN** 不再提供；现有选择移到 Parakeet v2（可能需要下载）。
  - **Paraformer Bilingual** — 中文方言 + 英语。
  - **Parakeet TDT-CTC JA** — 日语。
  - **SenseVoice** — ZH / EN / JA / KO / 粤语带自动语言检测。
  - **Whisper Tiny** — 90+ 种语言，较低准确度。
  - **GPT Transcribe** — 云；需要在同一面板下的 OpenAI key。已保存的 GPT-4o mini 或 GPT-4o Transcribe 选择移到它（因为 OpenAI 在 2027-02-26 关闭那些）。
- 你还可以配置 OpenAI 兼容的转录服务、选择本地模型是否使用 GPU、添加个人或仓库词汇，以及移除填充词。
- 启用语音后，Orca 在你首次听写前加载本地语音模型。使用 **Unload Speech Model** 选择何时释放该内存。
- **AI cleanup** 可选且默认关闭。它可以在插入前修复标点和口语修正，并在发送听写文本、词汇和指令到你选定的代理之前询问。如果 cleanup 失败或超时，Orca 插入原始文字。
- 监听时，听写药丸显示已提交和待处理的词并允许你完成或取消（toggle 模式中 tooltip 还显示听写快捷键）。本地听写在你暂停时插入短语。如果转录失败你可以重试录音。听写时按 Enter 或 Send 等待词后再发送。你也可以在 [browser](/docs/browser/overview) 中聚焦的字段中使用 Toggle 或 Auto 模式听写；Hold 模式无法检测页面内的按键释放。

## SSH

- SSH worktrees、targets、passphrases、默认 identity file 和批量主机管理。选择多个主机一起 **Test** 或 **Remove**；从 OpenSSH-config 列表移除的主机保持移除直到你选择 **Restore removed hosts…**。
- Advanced：proxy / jump host；**Reuse SSH connection for faster setup**（系统 OpenSSH multiplexing；默认开启）；**Reconnect on launch**；每主机 **Allow this host's orca CLI to control Orca**。
- **Orca on your SSH hosts** — Orca 在每个 SSH 主机上安装并运行自己的托管服务器并保持更新；查看其版本和终端、**Update**、**Roll back**、**Recover**，或 **Stop…** / **Forget…** 每个。每个 SSH 主机在此托管服务器上运行——旧的 Runtime 选择器已移除，无法在其上运行的主机显示原因并不连接。参见 [SSH worktrees → Managed Orca server](/docs/remote/ssh#managed-orca-server)。
- Kerberos hosts：OpenSSH config 中的 `GSSAPIAuthentication` 驱动系统 OpenSSH auth（参见 [SSH worktrees](/docs/remote/ssh)）。

## Remote Orca Servers

- 在一个服务器列表中配对和连接远程 Orca 运行时。使用 **Add server** 粘贴访问链接、安装到 SSH 主机或设置 Cloud VM；每行显示其状态并将不太常见的操作放在其 **⋯** 菜单中。
- 在 **Share this computer** 下将此桌面应用作为服务器广告并创建可撤销的访问链接。
- 设置此桌面的 **Machine name** 用于已配对移动主机；留空使用检测到的计算机名。参见 [Mobile companion](/docs/mobile/companion#pairing)。
- 在 Settings 主机选择器中选择已配对服务器，然后打开 **Mobile** 为该服务器生成手机配对 QR code 并撤销其已配对手机。Relay 配对需要服务器登录到 Orca；local-only 配对使用服务器的网络或 Tailscale 路径。
- Advanced default runtime selection（**New projects open on**）用于服务器路由的项目、终端和 provider 检查。

## Shortcuts

- Full keymap — 每个绑定可重新映射。
- Toggle Sleeping Workspaces 未绑定；如果你想要侧边栏 sleeping-worktree 过滤器的直接快捷键就在此分配。
- **Toggle Child Workspaces** 未绑定；在此分配以显示或隐藏父 worktree 的嵌套子级（与点击其 **N children** chip 相同）。它针对悬停的 worktree（无悬停时为活跃的）。
- **Toggle Workspace Board** 未绑定；在此分配以一个快捷键打开或关闭 Workspace Board。`workspace.openBoard` 的现有绑定继续工作。
- Close all editor tabs 在 macOS 上默认 `Cmd+Option+W`，Windows / Linux 上 `Ctrl+Alt+W`。
- **Tab navigation defaults (new installs):** 跨所有类型的 next/previous tab 是 `Cmd+Shift+]` / `Cmd+Shift+[`（Linux/Windows 上 Ctrl）。同类型 next/previous 是 `Cmd+Option+]` / `Cmd+Option+[`。Previous recent tab 是 `Ctrl+Tab`。现有安装保留 `~/.orca/keybindings.json` 下的自定义覆盖。
- **Switch between Chat UI and terminal** 在 macOS 上默认 `Cmd+Shift+J`，Windows / Linux 上 `Ctrl+Shift+F11`（在支持的代理标签页中）。在此重新映射或移除其绑定。现有自定义快捷键保留其组合键。Windows / Linux 上 `Ctrl+Shift+J` 也在 **Search everything** 不使用它时切换，或在 terminal-first 策略下从终端输入切换。
- **Add Review Note** 默认 `Cmd+Shift+A`（macOS）/ `Ctrl+Shift+A`（Windows / Linux）；可重新映射。
- **Send Review Notes to Agent** 未绑定；在此分配以打开活跃 worktree 的 diff notes 的发送笔记菜单而无需鼠标。
- **Delete workspace** 在 macOS 上默认 `Cmd+Shift+Backspace`，Windows / Linux 上 `Ctrl+Shift+Backspace`。悬停侧边栏中你要删除的工作区；Orca 仍请求确认。

## Repository

- Per-repo base ref 和 hooks。
- Worktree create 时的自动运行命令。
- 侧边栏的 Repo icons：选择图标、完整可搜索 emoji picker、上传图片、网站 favicon 或 GitHub avatar，然后选择预设或自定义 hex badge color。
- Source Control AI overrides（commit messages、pull request details 和 branch names）。参见 [AI action recipes](/docs/review/commit-push#per-repo-ai-action-recipes)。
- **MCP servers** — 为此 repo 开启或关闭每个主机服务器，并查看 repo 自身的 `.mcp.json` 定义的服务器。参见 [MCP servers](/docs/agents/mcp-servers#in-a-repository-and-for-bots)。
- **Worktree Shared Paths** — 从主 checkout 物化到每个新 worktree 的 gitignored 路径（macOS 上尽可能 APFS clone-copy，否则 symlink）。补充仓库检入的 `worktree.sharedDirectories`（`orca.yaml`）和 `.worktreeinclude`（参见 [Worktrees](/docs/model/worktrees)）。

## Floating Workspace

- **Enable Floating Workspace** — 终端、浏览器和 markdown 标签页的全局界面（**不**绑定到 repo worktree）。像在工作区中一样使用标签页行和分割面板。
- **Terminal Directory** — 新浮动终端标签页的起始目录（`~` = home）。
- **Toggle Button Location** — 浮动工作区切换出现的位置；键盘快捷键无论按钮位置都工作。

## Plugins

- 打开 **Settings → Plugins**、使用状态栏的右键菜单，或在文本字段外按 `Cmd-Option-X`（macOS）/ `Ctrl-Shift-Y`（Windows / Linux）。浏览目录、按类别或安装状态过滤，启用或禁用已安装的插件。
- 插件可以添加 themes、icon themes、syntax highlighting、custom editors、panels、commands、language packs、VM recipes 和其他功能。你还可以添加 git marketplace source 并管理、更新或回滚已安装的版本。
- 插件系统默认开启。安装插件（包括通过 `orca://plugins` 链接）打开审查界面。运行代码的插件在安装前需要你的同意，批准后对计算机有完全访问权限。仅安装你信任的插件。Plugin workers 在此电脑上运行；SSH workspace actions 仍通过 Orca 路由。

## Experimental

- [Activity Page](/docs/notifications/activity) — Slack 风格的 worktree feed 用于代理事件。
- Compact worktree cards — 布局仍是实验性时在侧边栏中隐藏冗余的第二行。
- [Agent hibernation](/docs/agents/hibernation) — 暂停空闲后台代理并在重新打开时自动恢复。
- **Agent Dashboard** — 不再为新用户提供；仅在你已开启时开关出现在此处。Needs You / Working / Done agents 的看板（可选 Idle），带搜索和项目/工作区/PR 过滤器；in-window 或 pop-out 打开。**Show idle agents** 在仪表盘面板设置控件上（非此处）。参见 [Agents & sessions](/docs/model/agents-sessions#agent-dashboard)。
- **Browser extensions** — 重启后在本地浏览器配置文件中启用 Chrome Web Store 扩展。参见 [Per-worktree browser → Chrome extensions](/docs/browser/overview#chrome-extensions)。
- **Cloud VM** — 显示 repo 拥有的按需环境（云沙箱、VM 或本地 Docker）的设置控件和工作区 **Run on** 目标。设置指南和 recipe install 在此实验切换下。参见 [Ways to run Orca](/docs/remote/ways-to-run#4-cloud-vms-per-workspace-environments)。
- Features not yet stable — 行为可能改变。