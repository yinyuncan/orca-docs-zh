# 用量与速率限制跟踪

Source: https://orca.dev/docs/agents/usage-tracking

Orca 为 Claude Code、Codex、Muse Code、Gemini、Antigravity、OpenCode / OpenCode Go、Kimi Code、MiniMax、Grok、Cursor、DeepSeek、GitHub Copilot CLI、ZCode 和 GLM Coding Plans 跟踪用量，并在状态栏中显示，使你在代理停滞前知道距离速率限制有多近。

Antigravity 用量通过 `agy -p /usage` 读取（需要 `agy` 1.1.11 或更新版本），在 `agy` 已安装时默认出现。要停止后台用量检查，从状态栏菜单隐藏 Antigravity（**Settings → Appearance → Status bar**）或禁用代理。该选择适用于运行 Antigravity 的主机。

## 显示内容

- 当前用量对比活跃账户的计划。
- 5 小时、每日、每周和 Claude Fable 每周窗口的重置时间（适用时）。
- 超过限制 80% 时的警告 chip。
- 提供商报告余额时的提供商信用额度——Claude 使用信用额度、OpenCode Zen 余额和 Codex 信用额度——与用量限制并列。不返回余额的提供商读取为不可用而非零。
- 支持的 API-key 登录的今日估计花费（在 **Settings → Stats & Usage** 中启用用量跟踪时）。WSL 上的 Claude 和 Codex 登录被排除。如果今日用量没有已知价格，chip 可以改为显示 token。

## 工作原理

源取决于提供商。对于大多数提供商，Orca 使用该代理已有的登录通过网络获取你的用量，或你在 Orca Settings 中添加的 key 或会话 cookie。在提供商暴露本地状态的地方（如 Muse Code 的本地会话日志），Orca 本地读取；Muse 用量是本地 token 记账，不包含价格估计。

- **OpenCode Go**：用量来自其 console API，需要你在 **Settings → Accounts** 下的完整 `opencode.ai` Cookie header，包括 `__Host-console_session`。单独的 `auth` cookie 可以找到工作区但不能获取 Go 用量。
- **Cursor**：Orca 读取你计算机上现有的 Cursor 登录并在状态栏、Usage 弹出框和 **Settings → Accounts → Cursor** 中显示计划的月度用量。它不登录你；如果保存的会话过期，运行 `cursor-agent login`。被拒绝的用量请求读取为用量失败而非过期的登录。
- **DeepSeek 预付余额**：在 **Settings → Accounts → DeepSeek API** 下添加 API key。Orca 还在 Orca 中未保存 key 时使用 `DEEPSEEK_API_KEY`。余额出现在 Usage 弹出框和配对移动端的 Accounts 屏幕上。
- **GitHub Copilot CLI**：AI 信用额度出现在状态栏和 Accounts 中。
- **ZCode**：**Coding Plan** 配额与其从磁盘转录读取的会话历史并列出现。
- **GLM Coding Plan**：在 **Settings → Accounts → GLM Coding Plan** 下通过选择计划站点（Z.AI 或 Zhipu BigModel）并保存计划 API key 直接链接计划。不需要 ZCode CLI 登录，保存的 key 优先于 ZCode CLI 登录。计划像任何其他提供商一样出现在用量名册中。

### Claude 用量轮询

**Settings → Accounts → Claude → Claude usage polling** 默认开启。关闭它停止 Orca 对 `https://api.anthropic.com/api/oauth/usage` 的请求，包括手动刷新、账户切换、非活跃账户预览和来自移动端或 web 客户端的刷新。关闭它取消待处理的用量请求并移除其缓存的数字，同时保留活跃终端读数。已发送的请求无法召回。

轮询关闭时，计量表使用 Claude Code 的[状态行数据](https://code.claude.com/docs/en/statusline#rate-limit-usage)：五小时和每周百分比及重置时间。这需要受支持的 Claude Code 版本和 Orca 的状态行 feed。Orca 保留用户拥有的状态行，所以那些会话不提供此 feed。没有读数时，用量不可用直到终端会话报告它。特定模型的每周窗口、信用额度和非活跃账户读数需要轮询。

持久化设置为 `claudeOAuthUsageEnabled: false` 禁用轮询。它适用于运行代理的主机，包括无头 Orca 服务器；分别配置每个主机。隐藏 Claude 状态栏项独立控制可见性。

轮询启用时，Orca 使用你现有 Claude Code 登录的 token。触发器包括：

- Orca 窗口在启动后活跃一次，然后在保持可见和聚焦时约每 15 分钟一次。
- 上次检查超过 5 分钟时将窗口带回前面（失败检查后更快）。
- 切换活跃的 Claude 账户或其运行的运行时。
- 从 **Usage** 弹出框或刷新所有用量的 Settings 控件刷新用量，或更改 OpenCode Go、MiniMax 或 GLM Coding Plan 的用量凭据或设置。这些刷新每个提供商，包括 Claude。
- 展开状态栏 Claude 账户切换器中的账户列表，获取你其他保存的 Claude 账户。当账户需要登录时列表以展开状态打开。
- Orca Mobile 或 web 客户端连接到此主机或刷新用量，也获取你其他保存的 Claude 账户。

## 多账户记账

状态栏始终反映_活跃_账户。其他配置的账户在账户切换器中可见，带有自己的用量。

当 **Switch accounts automatically** 开启时，确认的限制可以将符合条件的 Codex 终端或工作器移到该主机上的下一个保存账户。Orca 等待当前轮次完成后再在选定账户上重启会话；聊天在工作时显示 **Switching accounts automatically**。手动账户更改仍遵循提供商的正常重启规则。

## Usage 名册

点击状态栏中的用量段打开 **Usage** 弹出框。它列出每个跟踪的提供商（图标 · 名称 · 计划 · 最近重置 · 每窗口条），排序使最紧的限制在前。使用标题刷新控件重新获取用量，或刷新单个行。

当符合条件的账户有可用的用量重置时，从其用例行选择 **Use reset**。**Settings → Accounts** 中保存的 Claude 和 Codex 账户卡片也显示用量、提供刷新，并在账户达到限制且重置可以补充时显示 **Use reset**。

在窄窗口中，状态栏通过隐藏 mini bars 和标签保持一行，然后每个提供商显示一个百分比。如果空间仍然紧张，某些提供商 chips 变为 **+N** chip。点击它在 **Usage** 弹出框中查看每个提供商。80% 或更高用量的提供商最后折叠。当提供商报告余额时，它显示在该提供商的限制旁边；在窄的 **Compact** 段中，达到计划上限的提供商显示其可用余额。

- **Detailed** — 每个窗口的完整条、标签和百分比
- **Compact** — 仅每个提供商最紧的窗口

在 [Settings → Appearance](/docs/settings/reference) 下选择 **% used** 或 **% remaining** 作为这些数字的读取方式。

没有活跃数字的行显示短状态代替：**Loading usage…**、**not signed in**、**Usage unavailable**、**No usage data** 或提供商特定错误。Claude 和 Codex 行可以深入账户切换；**Manage accounts** 打开 Settings。

### 移动端

在伴侣应用中，打开主机 **Accounts** 屏幕获取相同的切换器/用量读数。当 Codex earned **rate-limit reset** 信用额度时，从该屏幕花费一个（参见 [Mobile companion](/docs/mobile/companion)）。

## 估计成本（Stats）

Stats 明细可能对已知模型家族显示**估计成本**，包括 Claude Opus 5.5、Fable 5.1 和 Codex GPT-5.6 及 GPT-6 Astra、Sol 和 Luna。Orca 使用本地价格表，而非提供商的实时账单。**• inferred pricing** 标记 Orca 推断模型的估计。标记 **• excludes unpriced models** 的 Codex 成本将这些模型排除在估计之外；Overview 也标记部分总计。优先使用提供商控制台获取权威支出。