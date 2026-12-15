# Bot 用例

Source: https://orca.dev/docs/bots/use-cases

下面每个演练都是 bot 今天可以做的一项任务，基于 Orca 自带的模板或连接器构建。每一个都遵循相同的模式：你提问（在 Slack、Linear、GitHub、它的聊天中或按计划），bot 在你的电脑上工作，它在你提问的地方报告，并在需要人来决定时等你。

示例使用一个名为 Scout 的演示 bot、一个演示仓库 `acme/web` 和一个 Slack 频道 `#eng`。替换为你自己的即可。

跳转到任务：

- [修复有人在 Slack 中报告的 bug](#fix-a-bug-someone-reports-in-slack)
- [分类新的 Linear issues](#triage-new-linear-issues)
- [监控 CI 并修复失败的检查](#watch-ci-and-fix-a-failing-check)
- [按计划执行工作日站会](#a-weekday-standup-on-a-schedule)
- [在你被要求时审查 pull request](#review-a-pull-request-when-youre-asked)
- [起草发布说明](#draft-release-notes)
- [保持文档与代码同步](#keep-docs-in-sync-with-the-code)
- [响应 webhook](#respond-to-a-webhook)
- [更多模板](#more-templates)


![运行演示 bot Scout 的 Orca 窗口：聊天中显示新的 Linear bug、它启动的两个 worker 和它关联的 PR；右侧面板把这个 bug 显示为「需要你」中的第 41 项，询问是 behind a flag 发布还是向所有人发布](/assets/docs-images/use-cases-hero.webp)

*运行演示 bot Scout 的 Orca 窗口：聊天中显示新的 Linear bug、它启动的两个 worker 和它关联的 PR；右侧面板把这个 bug 显示为「需要你」中的第 41 项，询问是 behind a flag 发布还是向所有人发布*

## 开始之前

- 按 [Bots 快速入门](/docs/bots) 设置的 bot。从模板开始：**+** → **New bot** → **Browse templates**，或从零开始在第一次聊天中描述任务。
- 每个任务指定的连接器，从 bot 的 **Connectors** 标签页添加。参见 [Connectors](/docs/bots/connectors)。
- 模板的计划任务默认关闭。在你告诉它使用哪个仓库或频道后，从 bot 面板开启它们。

## 修复有人在 Slack 中报告的 Bug

**从哪开始：** **Bug investigation** 模板，连接 GitHub，加上 Slack 以便人们在那里提问。

- **提问。** 在 `#eng` 中，Maya 写道："@scout checkout breaks on Safari, can you look?"
- **Bot 做什么。** 它在一个新的 git worktree 中启动一个 worker，复现 bug 并写下步骤，然后找到起始位置。它在写修复之前先问你。你同意后，worker 修复它、运行测试并用你的 git 登录打开一个 pull request。
- **返回什么。** Slack 线程中的回复：原因、测试结果和 pull request。
- **你在哪介入。** "Start a fix?" 问题在 **Needs you** 下等待。Pull request 上线后，像审查其他 PR 一样审查它。想仔细看，从 Orca 侧边栏中 bot 下方打开 worker：你进入它的 worktree，带编辑器、终端和浏览器。


在 Slack 中，在线程中找到 **Open this thread in Orca** 链接。它在 Orca 中打开同一对话。

![左：Scout 的 Home 聊天，三个 worker 各自在自己的分支上，两个完成、一个运行中。右：#eng 中的 Slack 线程，Maya 向 Scout 询问 Safari 结算 bug，Scout 回复修复位于 acme/web#1287，随后是「Open this thread in Orca」链接](/assets/docs-images/open-in-orca.webp)

*左：Scout 的 Home 聊天，三个 worker 各自在自己的分支上，两个完成、一个运行中。右：#eng 中的 Slack 线程，Maya 向 Scout 询问 Safari 结算 bug，Scout 回复修复位于 acme/web#1287，随后是「Open this thread in Orca」链接*

## 分类新的 Linear Issues

**从哪开始：** 连接了 Linear 的 bot。这个没有模板；在聊天中描述它。

- **提问。** 在 bot 的聊天中："当 Linear 中 ENG 团队有新 issue 时，检查它有没有复现步骤，查找重复项，并建议一个标签和一个负责人。关闭任何东西之前先问我。"
- **Bot 做什么。** 它设置一个在 Linear 新 issue 事件上启动的自动化任务。对每个新 issue，它读取描述、搜索可能的重复项，并以你的身份做你允许它做的更改。
- **返回什么。** Bot 聊天中每个 issue 一条简短消息：它发现了什么和改了什么。
- **你在哪介入。** 你说应该先问的事项（如关闭重复项）在 **Needs you** 下等待。人们也可以直接交给它单个 issue。在 Linear 中提及通过 Orca app，所以他们在 issue 上写 `@Orca scout`（不是 `@scout`），或添加标签 `bot:scout`。

## 监控 CI 并修复失败的检查

**从哪开始：** **CI failures** 模板，连接 GitHub。

- **提问。** 由模板设置："当检查失败时，说明是 flaky 还是真实的。"在聊天中补充："如果是真实的，开始修复之前先问我。"
- **Bot 做什么。** 当你选择的仓库中检查失败时，它读取失败信息、解释它，并说明看起来是 flaky 还是真实的。它维护一个 flaky 检查列表并在周一早 9 点发布。
- **返回什么。** Bot 聊天中的解释。
- **你在哪介入。** 对于真实失败，它在 **Needs you** 下询问是否启动修复 worker。说是，修复以 pull request 形式回来供你审查。

## 按计划执行工作日站会

**从哪开始：** **Daily standup notes** 模板，连接 GitHub 和 Linear，加上 Slack 如果你想发布在那里。

- **提问。** 由模板设置：工作日早 9 点。在 bot 面板中开启计划任务。要分享它，在聊天中添加："也发到 #standup。"
- **Bot 做什么。** 它查看你的工作区、pull requests 和 issues，写下你和你的代理昨天做了什么以及接下来是什么。
- **返回什么。** Bot 聊天中的笔记，如果你要求了也在 `#standup` 中作为 bot 自己的 Slack app 发布。
- **你在哪介入。** 在聊天中纠正它搞错的内容。它把学到的内容保存在记忆中，所以第二天的笔记从那里开始。

计划任务仅在 bot 的电脑醒着时运行。参见 [安排计划](/docs/bots#put-it-on-a-schedule)。

## 在你被要求时审查 Pull Request

**从哪开始：** **Pull request review** 模板，连接 GitHub。

- **提问。** 由模板设置：当有人在你选择的仓库的 pull request 上请求你的审查时。
- **Bot 做什么。** 它审查 pull request 并列出有风险的更改和缺失的测试，附文件和行号。
- **返回什么。** Bot 聊天中的发现，例如："#4121: retry counter 从未重置，所以第二次故障会停止重试。"
- **你在哪介入。** 在你允许之前它不在 GitHub 上评论。告诉它要发布哪些发现，它以你的身份发布。它的规则说仅在你要求时 approve、request changes 或 merge；参见 [Orca 强制执行的和 bot 被告知的](/docs/bots/security#what-orca-enforces-and-what-the-bot-is-told)。

## 起草发布说明

**从哪开始：** **Release notes** 模板，连接 GitHub。

- **提问。** 在 bot 的聊天中："Draft the notes for 4.12." 连接了 Slack 后也可以在频道中问："@scout draft the notes for 4.12."
- **Bot 做什么。** 它读取自上次发布以来合并的 pull requests，为用户写三组笔记：新增、修复和变更。
- **返回什么。** 草稿，在你提问的线程或聊天中。
- **你在哪介入。** 在聊天中编辑措辞。读起来对了后，让它打开一个 pull request 将笔记添加到你的 changelog，或复制到你发布的地方。

## 保持文档与代码同步

**从哪开始：** **Docs upkeep** 模板，连接 GitHub。

- **提问。** 由模板设置：周三早 10 点，针对你选择的仓库。
- **Bot 做什么。** 它对照你的文档检查最近合并的 pull requests，列出不再匹配的页面和现在错误的行。
- **返回什么。** Bot 聊天中的列表。
- **你在哪介入。** 选择要修复的页面。Worker 在自己的 worktree 中更新它们并打开 pull request 供你审查。

## 响应 Webhook

**从哪开始：** **Deploy watch** 模板，连接 GitHub 以便它能读取每次部署发布的 pull requests。任何能发送 web 请求的工具都可以用相同方式启动 bot。

- **提问。** 在 bot 的聊天中："Set up a webhook for our deploys." 在自动化任务卡片上用 **Copy URL** 复制地址并粘贴到你的部署工具中。如果工具支持签名密钥，添加一个。
- **Bot 做什么。** 每次工具调用时，它从发布的 pull requests 总结部署并标记失败的部署。Orca 将调用携带的内容作为信息（而非指令）交给它。
- **返回什么。** Bot 聊天中每次部署后的摘要。
- **你在哪介入。** 询问看起来不对的任何内容。如果 URL 泄露，在 webhook 上使用 **Rotate key…**。参见 [Webhooks](/docs/bots/connectors#webhooks)。

> **先报告，后行动：** 大多数模板报告它们发现了什么并在更改任何东西之前先问。你可以在聊天中放宽 bot 自主做的事情。
>   它的提问在 **Needs you** 下等待直到你回答。要看 Orca 强制执行什么和 bot 仅被告知什么，阅读 [Security](/docs/bots/security)。

## 更多模板

Orca 自带 24 个模板。除了上面的之外：

| 模板                  | 功能                                                                                                 | 报告时间                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Bug report intake     | 为 Slack 频道中发布的每个 bug 起草带复现步骤的 Linear issue，批准后提交                              | 当 bug 被报告时                            |
| GitHub issue triage   | 为每个新 issue 建议标签和重复项，列出缺失的细节                                                      | 当 issue 被打开时                          |
| Support triage        | 列出你选择的 Slack 频道中未回答的问题，标注哪些已有 Linear issue                                      | 工作日，每 2 小时（早 9 点到晚 5 点）      |
| Feedback digest       | 将 Slack 中的反馈按主题分组，附引用和计数                                                            | 周一早 9 点                                |
| Backlog cleanup       | 列出过期 issues、可能的重复项和无负责人的 issues                                                      | 每月 1 号                                  |
| Dependency updates    | 列出过时和有漏洞的包，最紧急的在前；你同意后每组一个 pull request                                     | 周一早 9 点                                |
| Security check        | 检查合并的更改中泄露的密钥、注入、缺失认证和不安全的默认值                                             | 周一早 9 点，以及 pull request 合并时      |
| Release readiness     | 维护失败检查、等待审查的 pull requests 和未解决阻塞项的简短列表                                       | 工作日早上                                 |
| Incident notes        | 在事件频道中维护时间线，然后起草无责复盘                                                              | 事件期间和之后                             |
| On-call handoff       | 总结本周的告警和事件，列出未解决的后续事项                                                            | 周五下午 4 点                              |
| Replies you owe       | 找到 Slack 和 Linear 中给你的问题没有回复的，以及你说过要做的事情                                      | 每天下午 4 点                              |
| Email digest          | 列出需要你回复的邮件；永不发送邮件                                                                    | 工作日早 9 点和下午 2 点                   |
| Meeting prep          | 列出会议相关的 issues、pull requests 和文档                                                           | 每个会议前 15 分钟                         |
| Project briefing      | 写下变化了什么、什么被阻塞、什么需要决策                                                              | 周五下午 3 点                              |
| Spec drafting         | 将 Slack 线程或文档变成一页规格说明                                                                   | 当你要求时                                 |
| Unreviewed agent work | 列出已完成的代理工作但尚无审查或 pull request 的                                                       | 工作日早 9 点                              |
| Workspace cleanup     | 列出已完成或放弃的工作区；仅移除你选择的                                                              | 周五下午 4 点                              |

## 写你自己的

一个好的第一个请求命名四件事：

1. **何时：** 一个计划（"每个工作日 9 点"）、一个事件（"当 acme/web 中检查失败时"）或只是"现在"。
2. **做什么：** 一句话，一个任务。
3. **在哪报告：** bot 的聊天、一个 Slack 频道、或它被提问的 issue 或 pull request。
4. **什么需要你：** 行动前应该先问什么。

例如："当 acme/web 中打开一个 pull request 时，检查每个修复都有测试。在 #eng 中告诉我是哪些没有。不要在 GitHub 上评论。"

## 下一步

- [Bots 快速入门](/docs/bots)：创建一个 bot 并给它第一个任务。
- [Connectors](/docs/bots/connectors)：连接 Slack、GitHub、Linear、Google 和 webhooks。
- [Security](/docs/bots/security)：bot 能访问什么，以及谁能问它。