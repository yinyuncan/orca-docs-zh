# Bots 快速入门

Source: https://orca.dev/docs/bots

一个 bot 从它的聊天、Slack、Linear、GitHub 或计划任务中接收工作。它在你自己的电脑上用你自己的 Claude Code 或 Codex（或其他支持的代理）运行，并在你指定的地方报告结果。当它需要决策时，它在 Orca 中等你。

本页带你从零开始，到拥有第一个 bot、一份工作计划和一个让队友找到它的方式。更多灵感见[用例](/docs/bots/use-cases)。

每个 bot 有一个名称、一个用途、一份记忆和自动化任务，并驻留在某台电脑上的一个文件夹中。

## 开始之前

- 你的电脑上安装了最新版本的 Orca。
- Claude Code、Codex 或其他支持的代理已安装并在该电脑上登录。Bot 在其上运行，所以它的工作计入该计划的用量。
- 要从 Slack、GitHub 或 Linear 访问 bot：需要登录 Orca。聊天、计划任务和 Google 不需要登录。

## 创建一个 Bot

1. 在侧边栏的 **Bots** 区域中，选择 **+**（**新建 bot 或分组**），然后选择 **New bot** → **Start from scratch**。如果想从 24 个模板中开始，选择 **Browse templates**。
2. 给它一个名称和头像。
3. 在写着 _Who it is and what it does_ 的框中，用一句话描述它的工作。这是可选的；你也可以在第一次聊天中告诉它。
4. 检查写着运行位置的行：哪台电脑、哪个代理、哪个模型和推理选项。选择 **Change** 来换选。Bot 固定在你选择的电脑上。
5. 选择 **Create**。在此之前什么都不会创建。

## 更改启动设置

打开 bot 的 **Settings**，使用 **Agent** 选择器更改其对话和自动化任务使用的代理、模型或推理选项。对模型或选项的更改在现有 Home Chat 的下一条消息时生效；新的运行使用更新后的选择。

> **看不到 Bots？** Bots 默认开启。如果侧边栏没有 **Bots** 区域，请开启 **Settings → Bots → Enable
>   bots**。关闭 bots 会隐藏它们并停止新消息和自动化运行。它们的文件夹、记忆和聊天保持原位。

## 给它第一个任务

一个从零开始的 bot 会跟你打招呼并问你第一件事做什么。用一个真实任务回答，例如：

- "每天早上总结 acme/web 中变化了什么以及需要我审查的内容。"
- "当 CI 在 pull request 上失败时，告诉我是 flaky 还是真实的。"

Bot 查看该任务需要什么，立即做一小部分并展示结果。然后它写下自己的用途，这样之后的每次聊天都从同一位置开始。它把学到的内容保存在记忆中，所以你可以为每个任务开启新聊天而无需重复说明。

对于代码更改，bot 将工作交给一个 worker：一个在自己的新工作区（git worktree）中运行的 Claude Code 或 Codex 会话，这样其更改不会污染你的 checkout。Workers 出现在侧边栏 bot 下方，它们的 pull request 回到 bot。

模板自带用途，有些还带能力和计划任务。模板的计划任务默认关闭。自动化任务和连接器在 bot 的第一次聊天中设置——在你选择仓库或频道之后。

## 与它对话

在侧边栏中选择 bot 打开其聊天并问它任何问题。在任何 Orca 聊天中输入 `@` 来提及一个 bot 并将其带入对话。

在 macOS 和 Linux 上，支持的本地 bot 聊天可以在 Orca 重启或更新后继续运行并保留工具。Orca 重启期间的工具调用可能需要重试。这取决于代理和后台服务；Windows 或远程主机上的聊天仍随应用结束。

当 bot 需要你——一个决策、一次登录或一次审批——它会说明，请求在 bot 的 **Home** 页面上 **Needs you** 下等待直到你回答。选择它建议的回复之一，或者用自己的话回答。在其他东西上等待的项目（如 CI、审查或部署）可以显示 **Waiting** 并附上原因。


![bot 的聊天与它的 Home 面板并排：Home 在「需要你」中列出 1 项、进行中 3 项、计划中 2 项、已完成 2 项，以及 2 个自动化——新 Linear bug 时的「Triage new bugs」和工作日 9:00 的「Morning bug digest」](/assets/docs-images/needs-you.webp)

*bot 的聊天与它的 Home 面板并排：Home 在「需要你」中列出 1 项、进行中 3 项、计划中 2 项、已完成 2 项，以及 2 个自动化——新 Linear bug 时的「Triage new bugs」和工作日 9:00 的「Morning bug digest」*

## 重新分配项目

在打开的项目中，使用 **Assignee** 将其分配给你自己或同一主机上的另一个 bot。项目保留其链接、评论和状态。重新分配给一个 bot 会唤醒它并附带交接；分配给你自己不会唤醒 bot。

## 在分组中协作

Bot 分组可以包含来自此电脑和已配对电脑的 bots。至少一个 bot 必须驻留在托管分组的那台电脑上，且成员名称必须不同。在分组中提及远程 bot 向其在它自己的电脑上发送问题；它的回答出现在你的帖子下方。从托管电脑的 Orca 窗口发帖。手机和已配对窗口可以读取分组，但不能在有远程成员的分组中发帖。帖子中的图片不会到达远程成员，停止房间也不会停止它们的工作。如果 Orca 在添加其 bot 之前要求更新已配对的电脑，请先更新。参见 [Remote Orca Server](/docs/remote/servers)。

从分组房间创建的自动化任务可以在该房间中运行。其成员可以在工作时在房间中提及彼此；如果该成员离开房间，运行被拒绝。参见 [Scheduled automations](/docs/cli/automations)。

## 安排计划

在聊天中让 bot 按计划或在某事发生时做点什么（"每个工作日 9 点"或"当 acme/web 中有 pull request 被打开时"）。它设置自动化任务并告诉你它在哪运行以及结果去哪。自动化任务显示在 bot 的面板中，你可以在那里暂停或恢复。

计划可以是每小时、每天、工作日、每周、cron 或 RRULE。Bot 可以触发的事件取决于你添加的连接器。参见 [Connectors](/docs/bots/connectors) 和 [Scheduled automations](/docs/cli/automations)。


> **电脑必须开机：** Bot 在其驻留的电脑醒着且在线时工作。**Keep computer awake**
>   设置在代理工作时防止空闲休眠；在 Mac 上，合盖仍会休眠。来自 Slack、GitHub 和 Linear 的请求最多等待一天直到电脑回来。要保持
>   bot 可达，在[已配对 Orca 的服务器](/docs/remote/servers)上运行它并保持该服务器醒着。

![任务到达 bot 的四种方式：#eng 中的 Slack 提及、打了 bot:scout 标签的 Linear issue、GitHub 上失败的 CI 运行，以及工作日 9:00 的定时任务](/assets/docs-images/triggers.webp)

*任务到达 bot 的四种方式：#eng 中的 Slack 提及、打了 bot:scout 标签的 Linear issue、GitHub 上失败的 CI 运行，以及工作日 9:00 的定时任务*

## 介入

Bot 的工作留在 Orca 中，所以你可以在任何时间点接手：

- **Worker 的工作区：** 在侧边栏中选择 bot 下方的 worker。你得到它的 worktree，带编辑器、终端和浏览器，停在 worker 离开的地方。
- **来自 Slack、GitHub 或 Linear 的对话：** 它在 bot 下方有自己的聊天。在 Slack 中，在线程中找到 **Open this thread in Orca** 链接。在 Linear 中，打开 issue 上 bot 的代理会话并选择 **Open in Orca**。
- **它的 pull requests：** 像审查其他 PR 一样审查它们。它们来自 worker 的分支，不是你的 checkout。

## 从 Slack、GitHub 和 Linear 访问

从 bot 的 **Connectors** 标签页添加连接器。然后人们在你已经工作的地方问它：

- **Slack：** 在频道中 `@scout`，或直接发消息。每个 bot 都有自己的 Slack app。
- **GitHub：** 在 issue 或 pull request 上提及，如 bot 的 **How to ask** 行所示。
- **Linear：** 在 issue 上 `@Orca scout`（Linear 提及通过 Orca app），或标签 `bot:scout`。

Slack 需要每个 workspace 一次性的 App Configuration Token。你的 workspace 可能还需要管理员批准 bot 的 app。[Connectors](/docs/bots/connectors#slack) 会逐步说明。

## 决定谁能问

默认情况下，只有你能问你的 bot。要让队友从 Slack、Linear 或 GitHub 提问，在 **Who can ask** 下添加他们。他们的请求使用你的访问权限在你的电脑上运行，所以只添加你信任到可以坐在你键盘前的人。当不在列表中的人提问时，Orca 通常回复一条消息请你来问：Slack 上私聊，GitHub 和 Linear 上公开回复。你在 Orca 中决定。

在添加任何人之前，阅读 [Security](/docs/bots/security)。考虑将 bot 切换为 **Ask for approval**（如果其代理支持的话）；参见 [Permissions](/docs/bots/security#permissions)。

## 不需要你问就运行的任务

除了你的请求和自动化任务外，bot 自己还做两件小事。两者都使用你的代理计划：

- **Look around：** 每天几次，Claude Code 或 Codex 上的 bot 读取 Slack、Linear、GitHub 和你项目中等待你的内容，并在 **Suggestions** 下列出后续步骤。它是只读的：不能发帖或更改文件。默认在每 4 小时的工作日早 8 点到晚 8 点调度，在 Orca 于 bot 电脑上运行时执行。在 bot 设置中的 **Look around** 下更改频率或关闭它。
- **Memory upkeep：** 默认情况下，在有新聊天的日子之后，Claude Code 或 Codex 上的 bot 在那天晚上 3 AM 之后（当它未暂停或不忙时）整理其记忆。电脑休眠期间错过的运行可以在醒来后补执行一次。你可以审查更改，并在可用时用 **Undo** 恢复 `MEMORY.md`。在 bot 设置中的 **Memory upkeep** 下切换为每周一次或关闭它。

## 导入你已有的 Bot

如果你在其他 bot app 中运行一个 bot，在 **Bots** 区域选择 **+**，然后 **New bot** → **Import from another app…**。你的新 bot 读取旧的，向你展示计划并自行设置。导入跳过密钥和登录文件，你在 Orca 中重新连接每个服务。参见 [Import a bot](/docs/bots/import)。

## 下一步

- [Use cases](/docs/bots/use-cases)：八个可以交给 bot 的任务，逐步说明。
- [Connectors](/docs/bots/connectors)：从 Slack、GitHub 和 Linear 访问你的 bot，并让它在 Google 中工作。
- [Import a bot](/docs/bots/import)：导入你在其他 app 中已有的 bot。
- [Security](/docs/bots/security)：bot 能访问什么、谁能问它、以及数据存放在哪。