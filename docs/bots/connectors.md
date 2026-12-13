# Bot 连接器

Source: https://orca.dev/docs/bots/connectors

连接器做三件事：让人们从 Slack、GitHub 和 Linear 问你的 bot；当那里发生某事或 webhook 被调用时启动它的自动化任务；以及让它在你的其他应用（如 Google）中工作。

要添加一个，打开 bot 的 **Connectors** 标签页，选择 **Add a connector**（有了之后为 **Add**），然后选择服务。Slack、GitHub 和 Linear 卡片有一个 **How to ask** 行，显示确切的访问方式。

你也可以让 bot 连接某个东西。它在聊天中向你显示一个 **Connect** 卡片，在你完成之前什么都不会连接。

## 一览

| 连接器    | 人们如何问 bot                                                          | Bot 以谁的身份行动                                                                                              | 通过什么                          |
| --------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Slack     | 在频道中提及 `@bot-name`，或发私信                                       | Bot 本身，作为自己的 Slack app（`@bot-name`）                                                                    | Orca Cloud                        |
| GitHub    | 在 issue 或 pull request 上提及 bot，如 **How to ask** 行所示            | Orca app（在被提问处的回复）；你（其他 GitHub 工作），它用你自己的 git 登录推送                                    | Orca Cloud                        |
| Linear    | 在 issue 上提及 `@Orca <handle>`，或添加标签 `bot:<handle>`              | Orca app（在被提问处的回复）；你（其他 Linear 工作）                                                             | Orca Cloud                        |
| Google    | 不是提问的地方；可以在新邮件和即将到来的事件上启动自动化任务              | 你，在 Gmail、Calendar、Drive、Docs 和 Sheets 中                                                                  | 你的电脑，直连 Google             |
| Webhooks  | 任何工具或脚本调用 bot 的 URL                                            | 启动自动化任务；没有自己的身份                                                                                    | Orca Cloud                        |

`<handle>` 是 bot 的短名称，显示在其 **How to ask** 行中。

> **先登录 Orca：** Slack、GitHub、Linear 和 webhooks 通过 Orca Cloud 连接，所以你需要在添加它们之前
>   **登录 Orca**。登出状态下，bot 保留其聊天和计划任务，事件暂停直到你重新登录。Google 从你的电脑直连 Google，不通过 Orca Cloud；
>   参见 [Google](#google)。

## Bot 以谁的身份行动

Bot 始终在自己的电脑上工作，用你的文件、命令和账户。在此基础上：

- **Slack：** bot 作为自己发帖和反应，通过自己的 Slack app。
- **GitHub 和 Linear：** bot 在被提问的 issue、pull request 或线程中的回复和审查来自 Orca app。其他工作（如在别处评论、添加标签、分配、审查或移动 issues）使用你的账户。
- **Google：** bot 以你的身份使用你的 Gmail、Calendar、Drive、Docs 和 Sheets。

当 Orca 能判断出不是你在提问时，它在新的 Linear 评论、Gmail 草稿、有描述的新日历事件和 Docs 评论（bot 通过 Orca 写的）的文本中添加一行如 "asked by Maya via Scout"。草稿发送时保留该行，除非有人先编辑了它。Orca 还在 bot 创建的 Drive 文件、文件夹和 Docs 的描述中以及 Drive 分享邮件中标注谁问了。如果 Orca 无法判断谁问了，就不添加。Orca 不在编辑（如 issue 更改）中添加。要看确切的内容，参见 [Security](/docs/bots/security)。

## 请求如何到达你的电脑

你的电脑连接到 Orca Cloud 并获取新请求；不需要任何入站连接。如果电脑在休眠或离线，人的请求最多等待一天然后在回来后运行。Bot 在被提问的线程、pull request 或 issue 中回答。

## Slack

每个 bot 获得自己的 Slack app，所以人们看到它作为 `@bot-name` 并可以在频道中提及或私信它。当他们这样做时，bot 开始在自己的电脑上工作。

第一次将 bot 添加到 Slack workspace 时，Orca 请求一个 Slack **App Configuration Token**。这是 Slack 给你的一个 token，让工具可以为你创建 apps；Orca 用它为每个 bot 创建一个 Slack app，有自己的名称和头像。

1. 在 Orca 中，选择 **Get your configuration token**。在 Slack app 设置中找到 **Your App Configuration Tokens** 并选择 **Generate Token**。
2. 选择你的 bot 的 workspace。
3. 复制 **Refresh Token**（以 `xoxe-` 开头）并粘贴到 Orca 中。

Orca Cloud 加密保存 token，关联你的 Orca 账户和该 workspace，所以你不需要为下一个 bot 再次粘贴。然后以你自己的身份在 Slack 中批准 bot 的 app。如果你的 workspace 需要管理员批准新 apps，bot 在他们批准后加入。

如果链接的 Slack 线程中一个回合失败，线程可以提供 **Resume** 来重试并继续排队的工作。你也可以对已配对服务器上的 bots 使用 **Open this thread in Orca**。

你可以随时忘记 workspace 的 token。已在 Slack 中的 bots 保留在那里；新 bots 需要新 token。移除 Slack 连接器停止来自 Slack 的新工作。它不删除 Slack 中的 app。

## GitHub

1. 登录 Orca。然后在 bot 的 **Connectors** 中，选择 GitHub 并选择 **Connect GitHub**。在浏览器中用 GitHub 登录。
2. 选择 **Install the Orca app** 并在 bot 可以工作的仓库上安装它。在组织内，owner 可能需要批准。
3. 为你的 bot 选择 **Turn on**。

要链接另一个 GitHub 账户，从连接器行菜单中选择 **Add another GitHub account**。在 **Settings → GitHub** 下管理每个已链接的账户。

之后使用 **Add repositories or organizations** 给 bot 更多工作场所。然后人们在 issue 或 pull request 上提及 bot，如其 **How to ask** 行所示。

Bot 通过 Orca app 在被提问处回答。对于其他 GitHub 工作，它使用其电脑上你自己的 `gh` 登录。它被告知仅在你要求时 approve、request changes 或 merge。Orca 不强制执行这一点；参见 [Security](/docs/bots/security#what-orca-enforces-and-what-the-bot-is-told)。

GitHub 事件可以启动自动化任务：

- 新 issues 和 pull requests、pushes、评论和审查、审查请求，以及标签。
- CI 失败或通过、合并冲突、合并、部署、安全告警和完成的 workflow runs。

你自己在 GitHub 上做的事情（如评论、审查或 pushes）不启动 bot，因为它在那里以你的身份工作。例外是你打开的 pull requests 的规则（如 "review my new PRs"）。GitHub 报告的变化（如 CI 结果、合并冲突、合并、关闭的 pull requests、部署、安全告警和完成的 workflow runs）启动匹配的已开启规则，即使是你引起的。

### GitHub IP 白名单

如果你的 GitHub 组织使用 IP 白名单，添加这两个地址以便 Orca 可以访问 GitHub：

- `35.255.205.119`
- `136.115.103.177`

## Linear

1. 登录 Orca。然后在 bot 的 **Connectors** 中，选择 Linear 并选择 **Connect Linear**。在浏览器中登录 Linear 并选择 workspace。
2. 如果 Orca 尚未安装在该 workspace 中，Linear 管理员为所有人安装一次。
3. 为你的 bot 选择 **Turn on**。

然后人们在 issue 上提及 `@Orca <handle>` 或添加标签 `bot:<handle>`，bot 开始工作。Linear 事件可以启动自动化任务：issue 被分配、提及、新 issue 或 issue 被移动。让 bot 限制规则到某个 Linear 项目或从 Linear、Slack 或 GitHub 事件触发中排除特定的人。

## Google

Google 让 bot 在你的 Gmail、Calendar、Drive、Docs 和 Sheets 中工作，并在新邮件或即将开始的事件上启动自动化任务。对每个 bot 默认关闭，直到你从该 bot 的 **Connectors** 开启它。

设置 Google 时，你创建自己的 Google Cloud app，bot 在聊天中引导你完成。它可以在 Orca 的浏览器中替你点击、引导你到那里，或在你的浏览器中引导你。你自己勾选 Google 的条款框。因为 app 是你的，你的 Google 登录留在你的电脑上，bot 直接从那里调用 Google。它读取的内容仍可能到达其代理的模型提供商，以及它在 Slack、GitHub 或 Linear 中发布的回答。新邮件和日历规则在你的电脑上大约每分钟检查一次。

Bot 被告知起草邮件而非发送，除非你要求它发送。Orca 不强制执行这一点。你可以随时为 bot 关闭 Google；Google 在电脑上保持连接供你的其他 bots 使用。

## Webhooks

Webhook 让任何工具或脚本用 web 请求启动 bot。在聊天中让 bot 设置一个；你在 Orca 的自动化任务卡片上用 **Copy URL** 复制 URL。调用发送到 Orca Cloud，Orca Cloud 传递给你的电脑。Orca 将调用携带的内容作为信息（而非指令）交给 bot。

像密码一样对待 webhook 的 URL：任何拥有它的人都可以启动自动化任务。要要求更多，添加签名密钥。如果 URL 泄露，在 webhook 上使用 **Rotate key…** 或 **Delete hook…**。

## 其他应用和工具

- **Composio：** 对于 Orca 不自己连接的应用（如 Outlook、Notion 或 HubSpot），添加你自己的 Composio key。你的应用登录由 Composio 保存，Orca 保留 key；bot 永远看不到它。
- **MCP servers：** 让 bot 添加一个只有它获取的 MCP server。对于通过 web 访问的 server，Orca 加密存储密钥和登录并在每次调用时添加它们，所以 bot 不持有它们。作为命令运行的 server 从其保存的设置中获取密钥（未加密）。参见 [Security](/docs/bots/security#secrets)。

## 下一步

- [Use cases](/docs/bots/use-cases)：使用这些连接器的任务，逐步说明。
- [Security](/docs/bots/security)：每个连接器让 bot 访问什么，以及如何收回。
- [Bots 快速入门](/docs/bots)：创建一个 bot 并给它第一个任务。