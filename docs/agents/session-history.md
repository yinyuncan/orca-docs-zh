# 代理会话历史

Source: https://orca.dev/docs/agents/session-history

Orca 扫描支持的代理 CLI 留在磁盘上的会话转录，并将它们列在右侧边栏面板 **Agent Session History** 中。选择过去的会话，点击 **Resume**，Orca 在新终端中运行代理的恢复命令——相同的 `cwd`、相同的会话 ID，无需手动摆弄 `--resume` 标志。

## 打开面板

打开右侧边栏并切换到 **Agents** 标签。面板标题读取 "Agent Session History"。

标题显示类似 `12 shown · 47 recent` 的计数和搜索框。输入以按会话标题、工作目录、分支、模型或对话预览文本过滤。

Session History 还可以搜索来自其他已连接计算机和配对 Orca Servers 的索引转录。在 **Settings → Session History** 下为你想要的计算机开启 **Search inside sessions**（或使用 **Enable on all computers**）。当计算机离线或未授予索引访问权限时，Orca 显示主机范围通知。可搜索的数据留在每台计算机上；本地面板仍允许浏览尚未添加到索引的会话。

对于脚本和终端工作流，使用 [`orca search`](/docs/cli/reference#session-search) 在不打开面板的情况下查询同一索引。

## 范围

面板顶部的范围切换决定显示哪些会话：

- **Workspace** — 来自当前工作区或 worktree 的会话，取决于活跃的工作区上下文。
- **Project** — 解析到活跃 Orca 项目的会话。
- **All** — Orca 在此机器上每个代理中找到的每个会话。

远程工作区可以浏览本地历史，但恢复操作仅从本地工作区运行——当活跃 worktree 是远程时，Orca 在面板中告知你。

## 视图选项

视图选项菜单（搜索框旁）控制扫描哪些代理以及如何分组会话：

- **Agents** — 切换单个 CLI 的开关（Claude、Codex、Muse Code、Hermes、Pi、OMP、Prime Agent、Cursor、Gemini、Antigravity、Rovo Dev、Copilot、OpenCode、Grok、OpenClaw、Devin、Droid、Kimi、Kiro、CodeBuddy、ZCode、Qoder）。禁用的代理在扫描期间跳过。使用 Agents 标题中的 **Select all** / **Clear** 一次翻转每个代理——**Clear** 不选择任何代理，这样你可以只开启你关心的 CLI 而无需取消勾选长列表。空选择显示 **No agents selected** 而非通常的空过滤消息。
- **Group** — `Project`、`Folder`（每个 `cwd` 一个标题）或 `Agent`（每个 CLI 一个标题）。
- **Hide empty sessions** — 丢弃零记录消息的会话。

使用会话列表上方的排序控件按 **Last updated** 或 **Created** 排序浏览。搜索时，该控件提供 **Most relevant** 或 **Newest**。同等相关的匹配先显示较新的会话。你的搜索排序与浏览排序分开记住。如果搜索达到其扫描限制，选择结果下方的 **Show more** 向更远处搜索。

## 恢复会话

点击会话行打开其详情：工作目录、分支、模型、消息计数、**First prompt** 和最新的对话轮次。**First prompt** 在展开详情时从转录加载未截断的第一条用户消息（列表行仅保留短预览用于搜索）。使用该卡片上的 **Copy** 将完整请求放到剪贴板上——对于重用长 prompt 而无需重新打开日志很有用。你也可以将启用的会话行拖入工作区以恢复它。从行的操作你可以：

- **Resume** — 在会话的 `cwd` 中打开新终端并运行代理的恢复命令（如 `claude --resume <id>`、`codex resume <id>`、`muse resume <session-id>`、`pi --session <session_file>`、`prime-agent --resume <path>`、`cursor-agent --resume <id>`、`acli rovodev run --restore <id>`）。Codex 会话还在原始会话设置了 `CODEX_HOME` 时重新导出它。

  Pi 从其钩子报告的磁盘上的会话文件恢复（`--session <path>`），而非从裸会话 id。如果该文件缺失，即使会话 id 存在，Resume 对该行也不可用。

- **Resume in New Chat** — 打开带有先前对话可见的新结构化聊天标签页，用于符合条件的会话（Claude 必须在原始工作区中恢复；Codex 可以在另一个工作区中恢复；在文件夹工作区中开始的聊天在同一文件夹中恢复）。**Resume in New Terminal** 做相反的事，将结构化聊天的对话 fork 到终端。两者也在标签页的右键菜单中。较旧的 Orca 版本将它们标记为 **Resume in New Native Chat** 和 **Resume in New CLI**。一旦对话为结构化聊天保留，终端 **Resume** 对其不再可用。参见 [Chat UI](/docs/agents/native-chat) 了解可用性。

  Droid 和 Kimi 终端会话也可以使用 **Resume in New Chat**；聊天在会话的原始文件夹中恢复。Hermes 终端会话可以在其原始工作区和 profile 中使用 **Resume in New Chat**。参见 [Hermes Chat requirements](/docs/agents/native-chat#structured-chat)。

- **Copy resume command** — 将相同的 shell 命令复制到剪贴板以便在外部终端中使用。
- **Copy session ID** / **Copy log path** — 用于脚本编写或将转录附加到 bug 报告。
- **Open log** / **Reveal log** — 在 Orca 中打开原始转录文件，或在你的 OS 文件管理器中跳转到它。
- **Open cwd** — 将会话的工作目录作为工作区打开。

> **Resume 需要本地工作区：** Resume 在 Orca 渲染的机器上运行代理 CLI。如果你连接到远程工作区，先切换回本地的（或使用 **Copy resume command** 自己在远程运行）再点击 **Resume**。

## 转录来自哪里

Orca 读取每个代理自己的磁盘会话存储——Codex 的 `~/.codex/sessions`、Claude 的 `~/.claude` 历史、Muse Code 的 `~/.local/share/muse/sessions`、Cursor 的会话日志、OpenCode 的旧版会话文件或 `~/.local/share/opencode/opencode.db`、CodeBuddy 在 `.codebuddy/projects` 下的项目转录、ZCode 的存储转录、Qoder 的 `~/.qoder/projects` 转录等。没有额外需要启用的东西；如果 CLI 写入转录，它在下次扫描后出现在面板中。使用标题中的 **Refresh Session History** 按钮按需重新扫描。

## 下一步

- [Hot-swap Codex accounts](/docs/agents/codex-hot-swap) — 在不重启的情况下切换活跃会话背后的 Codex 登录。
- [Hooks & memory](/docs/agents/hooks-memory) — 控制代理在每次启动时拾取的上下文（包括恢复的会话）。