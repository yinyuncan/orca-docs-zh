# MCP 服务器

Source: https://orca.dev/docs/agents/mcp-servers

MCP（Model Context Protocol）服务器给代理额外的工具：issue 跟踪器、数据库、当前库文档。在 Orca 中你在 **Settings → MCP servers** 中添加一次服务器，该主机上的新代理会话就获得它。你不需要在每个代理中重新设置。

> 更改应用于新会话。聊天在其下一轮拾取它们。已运行的终端代理保留其启动时的服务器，Orca 提供就地重启空闲终端而让忙碌的继续运行直到完成。

## 每个主机一个列表

每台运行代理的计算机或 [Remote Orca Server](/docs/remote/servers) 保留自己的列表。用页面顶部的主机选择器选择主机。没有服务器的主机提供 **Copy from** 此计算机：Orca 将相同的地址和命令添加到那里。保存的值和登录不被复制，所以在那台主机上重新登录。

要获取机器可读的清单，在主机上运行 `orca mcp list --json`，或使用 `--environment <name>` 选择配对主机。每个条目包括服务器名称、ID、传输方式、适用时的源插件键、代理排除项和显式工作区分配计数。该命令读取 Orca 的主机配置。应用程序也可以维护自己的 MCP 设置。

## 添加服务器

**Add a server** 打开热门服务器目录（GitHub、Linear、Sentry、Vercel、Notion 等）。选择 **Add**；需要登录的服务器立即打开你的浏览器。

**Custom server** 接受目录中没有的任何内容。粘贴以下之一：

- 服务器 URL，如 `https://mcp.example.com/mcp`；
- 启动它的命令，如 `npx -y @modelcontextprotocol/server-postgres`；
- 来自另一个工具配置的 `mcpServers` 块；
- `claude mcp add …` 或 `codex mcp add …` 行。

当粘贴命名多个服务器时，Orca 列出它们；取消勾选不需要的并选择 **Add**。**Edit details** 手动设置 headers、arguments 和环境变量。你在那里输入的值保持私有：Orca 存储它们，永远不写入代理的设置文件。

## 登录一次

对于需要登录的服务器，Orca 自己登录且每个代理使用该登录。其行显示 **Needs sign-in** 直到你登录。在服务器页面上，**Signed in** 旁的 **⋯** 菜单有 **Sign in again** 和 **Sign out**。

## 选择代理和工作区

点击服务器打开其页面。

- **Agents**：每个已安装代理一个开关。每个代理获得新服务器。
- **Workspaces**：主机的仓库和文件夹检查清单，加上 **Workspaces added later**。取消勾选一个工作区给出 "All but …"；取消勾选 **Workspaces added later** 给出 "Only …"。
- **Launch**（命令服务器）和 **Connection**（Orca 不登录的 URL 服务器）：重命名服务器或就地编辑其详情，然后选择 **Save changes**（或 **Cancel** 丢弃）。
- **Advanced → Share one process across agents**（命令服务器）：Orca 运行一个副本且每个代理连接到它。使用更少内存，但服务器不在工作区文件夹内运行。

Grok、Cursor、Droid 和 Antigravity 终端（`agy`）仅读取自己的 MCP 文件；Antigravity 聊天在启动时获得你的服务器。第一次为其中某个开启服务器时，Orca 在其将你的服务器保留在该文件中前询问。你在那里的条目保持原样。

## 代理中已有的服务器

**In your agents** 列出你在代理自己的设置中设置的服务器，如 Claude Code 的 `~/.claude.json` 或 Codex 的 `config.toml`，跨代理合并。**Move to Orca** 将服务器添加到 Orca 的列表并从那些代理的设置中移除，保留其编辑的每个文件的备份。**⋯** 菜单有 **Copy to Orca**，保留代理的副本并打开每个设置文件。

## 在仓库中和 bots

**Settings → Repository → MCP servers** 列出主机的服务器，每个有开关，用于该仓库或文件夹项目。该开关与服务器的 Workspaces 检查清单是相同的选择。在 **From this repo's files** 下，仓库自己的 `.mcp.json`（或 `.cursor/mcp.json`）中定义的服务器以只读方式列出，带有打开文件的按钮。

当你在 bot 的 **Tools** 中开启 **Your MCP servers** 时，bot 获得主机的服务器（遵循 **Workspaces added later**）。默认关闭，关闭它立即撤销主机服务器访问，仅该 bot 拥有的工具保持原样。参见 [Bot connectors](/docs/bots/connectors)。

## 问题

不能工作的服务器在其行上说明原因（例如 **Needs sign-in**、**Command not found**、**Can't reach** 或启动错误），可以从其详情页或 **Refresh** 重新检查。整个代理也可以被阻塞，例如被组织的 Claude 设置；其行在服务器页面上说明。

## 相关

- [Chat UI](/docs/agents/native-chat)：在结构化聊天中使用 `/mcp` 检查 Orca 的服务器与代理自己的并列，管理可用的登录和连接。
- [Settings](/docs/settings/reference)