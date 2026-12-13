# 导入 Bot

Source: https://orca.dev/docs/bots/import

如果你已经在另一个 app 中有一个 bot，你可以带过来它的人设、记忆、能力和计划任务。你的新 Orca bot 读取旧的，向你展示计划，在你批准后自行设置。旧 bot 只被读取，永不更改。

## 开始导入

在侧边栏的 **Bots** 区域中，选择 **+**，然后 **New bot** → **Import from another app…**。Orca 在此电脑上查找它支持的 bot apps 中的 bots 并列出找到的内容。找到时，Orca 可能还会主动提出带过来一个。

- **Orca 找到的 bot：** 选择它，命名你的新 bot，然后创建。
- **Another app…：** 对于 Orca 没有自动找到的 bot。复制 Orca 给你的消息并发送给旧 bot；它将文件复制到文件夹中。添加该文件夹，如果旧 bot 写了回复就粘贴，然后命名你的新 bot 并创建。

## Orca 在哪里查找

对于 Orca 找到的 bot，它在该 app 通常的文件夹中查找。它读取旧 bot 的人设或指令、关于你的笔记、记忆、能力和计划任务，以及它使用的频道和工具的名称。对于 **Another app…**，它读取旧 bot 创建的文件夹中的纯文件。

旧 app 中的 skills 作为 bot 的 **abilities** 带过来。随旧 app 一起发布的能力留在后面。

## 审查计划

在设置任何东西之前，你的新 bot 向你展示一个分组计划：

- **带过来的：** 它的人设成为 bot 的灵魂，关于你的事实进入记忆，能力以相同格式带入，计划任务变成自动化任务。
- **变化的：** 例如，它过去发布在 Orca 没有的聊天 app 中的结果来到 Orca 中 bot 的聊天，许多小笔记变成几个记忆主题，一个 Slack 连接变成 bot 自己的 Slack app。
- **留在后面的：** Orca 不连接的聊天 apps（如 Telegram 或 WhatsApp）、聊天历史、模型设置、随旧 app 来的能力、仅运行脚本的例程，以及密钥和登录。

在聊天中回答：全部导入，或说出去掉什么。Bot 在你回答之前不设置任何东西。

> **密钥和登录留在后面：** Orca 的导入读取器跳过密钥、登录和会话文件，并排除看起来像
>   密钥的行。该检查是尽力而为的：可能遗漏不像密钥的密钥。你从旧 bot 粘贴的回复按你粘贴的样子保存。在导入之前，从该回复和导出的文件夹中移除任何密钥或 token。你在 Orca 中重新连接每个服务；参见
>   [Connectors](/docs/bots/connectors)。

## 导入之后

- 自动化任务以 **暂停** 状态到达，这样旧 bot 和新 bot 不会同时运行同一任务。在旧 app 中关闭旧 bot，然后让新 bot 开启自动化任务。如果旧 app 仍在运行，bot 告诉你哪个任务会运行两次。
- 旧 bot 自己的话保存在新 bot 的记忆中供参考，标注为笔记而非指令。
- 旧 bot 使用的工具带过来但不含密钥；当 bot 要求时重新登录。
- 如果需要 Slack、GitHub 或 Linear，bot 提供连接它。由事件启动的自动化任务等待直到该连接器被添加。
- 你的新 bot 在你自己的 Claude Code 或 Codex 登录（或其他支持的代理）上运行，不在旧 app 的模型设置上。

对于 Orca 在此电脑上找到的 bot，你可以之后带过来任何新内容。重新开始导入并选择同一旧 bot；Orca 提供 **Update** 你创建的 bot。它只添加新的或变化的内容，保留你在 Orca 中做的编辑。

## 下一步

- [Connectors](/docs/bots/connectors)：为你的新 bot 重新连接 Slack、GitHub、Linear 和 Google。
- [Use cases](/docs/bots/use-cases)：设置好后交给它的任务。
- [Security](/docs/bots/security)：bot 能访问什么，以及导入跳过什么。