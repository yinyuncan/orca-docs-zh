# Privacy & Telemetry

Source: https://orca.dev/docs/telemetry

本页描述打包的 Orca 桌面构建中的可选产品使用遥测、它排除什么，以及如何 opt out。账户、移动连接、通知和其他在线功能有单独的数据流（在下面和我们的 [Privacy Policy](https://orca.dev/privacy) 中描述）。

## Summary

- **Pseudonymous identifiers.** 产品遥测使用随机的安装和会话标识符。某些使用摘要使用伪匿名对话标识符。这些标识符可以链接来自同一安装、会话或对话的事件（所以它们是伪匿名的而非匿名的）。账户和其他托管功能保留自己的记录。
- **Content boundaries.** 产品遥测设计为排除文件内容、提示、代理响应、终端输出、repo 名称、分支名称、URL、自由格式本地路径和 commit 消息。这不描述你通过启用的托管功能或发送到你配置的 AI provider 的内容。
- **Opt-out controls.** `DO_NOT_TRACK=1` 或 `ORCA_TELEMETRY_DISABLED=1` 为支持的启动禁用产品遥测。你也可以在 Settings → Privacy 中关闭它。

## What product telemetry contains

事件包含 Orca 版本、操作系统（例如 `darwin`、`win32` 或 `linux`）、CPU 架构、粗略 OS release、release channel（`stable` 或 `rc`），以及随机安装和会话标识符。遥测事件 schema 限制接受的字段并限定其值。不包含主机名或本地用户名。

类别包括：

- **Lifecycle and feature use** — 应用启动（包括 Agent Dashboard 是否当前启用）、onboarding（包括系统和选定的界面语言）、功能交互，以及从已配对移动应用到达你桌面主机的操作（如发送聊天消息）。
- **Agent Dashboard** — 面板打开的时间和一个 UTC 天内是否可见（标注为 in-window 或 pop-out）。可见使用观察限制为每个表面每天一次跨应用重启（所以跨天保持可见的面板每天计数）。隐藏或最小化的窗口暂停这些观察。这衡量可见使用天数而非花费时间或人类注意力；不包含卡片或代理内容。
- **Repos and workspaces** — 你添加 repo 或创建工作区的时间。我们记录 _如何_ 做的（如文件夹选择器 vs clone URL；命令面板 vs 拖放），永不是 repo 名称、URL、路径、分支名称或任何自由格式文本。对于工作区创建还记录花费多长时间及其步骤间如何分配、Orca 预先准备的 checkout 是否被复用（如果是，需要什么 reset、什么准备了它、准备花了多久和等待未用了多久；如果否，固定原因代码）、失败创建停在哪个步骤，加上粗略上下文：来自 Orca 窗口还是 CLI/手机/代理界面、Git 是否在本地/WSL/SSH 上运行、分桶的 worktree 计数、分桶的文件计数、有多少其他创建和准备 checkout jobs 在运行，以及 repo 是否有 post-checkout hook（永不是其内容）。
- **Agents and errors** — 代理类型、启动界面、有界活动和 token 使用摘要（provider、输入/输出/cache token 计数、伪匿名对话标识符和修订号——永不是提示或对话文本），以及粗略错误类别。原始错误消息和堆栈跟踪留在你机器上的本地诊断跟踪文件中且仅在你显式分享诊断 bundle 时到达 Orca。
- **Activation and active days** — 每个安装 profile 一次，观察到向代理发送的第一个提示或消息（哪种代理类型和哪个界面：Orca send、聊天、手机，或 agent hooks 看到的提示），以及最多每 UTC 天一次，你采取了显式操作（如启动代理、发送消息、创建工作区或在终端中输入——仅记录了哪种类型的操作先发生）。是否 profile 在首次记录时是新的被包含。永不是提示、消息或输入的任何内容。
- **Tab actions** — 对于一致的 10% 安装样本，每个应用会话中你选择 "Close Tabs To The Left" 或 "Close Tabs To The Right" 的第一次（限制为每个会话所有窗口两个事件）。对于每个方向的第一个请求，记录选中标签页的类型、是否在工作区或浮动面板中、有多少未固定标签页符合条件可关闭，以及采样率。应用打开事件包含样本成员资格以便衡量使用每个命令的采样会话份额。重复请求不记录；永不是标签页标题、文件路径或工作区标识符。
- **Chat UI announcements** — 公告是否显示、其变体和 rollout group（衡量有效性）。
- **Settings and privacy controls** — 白名单功能标志或 UX 偏好集的更改（记录为布尔或枚举值，永不是自由格式字符串）和遥测同意选择。
- **SSH remote runtime** — 每个 SSH 主机一次和每个应用会话每结果一次，Orca 使用哪个运行时在该主机上运行及原因（或其运行时检查无法确认或失败）：粗略主机事实（操作系统、CPU 架构、C 库系列和 glibc 小版本，以及 Orca 在其上运行时的 Node.js 主版本）、任何拒绝的类别（包括 Windows 上安全软件阻止运行时）、是否上传了运行时，以及粗略持续时间桶。永不是主机名、用户名、路径或原始错误文本。
- **Public plugin use** — 你从 Orca 的官方或社区目录安装或更新插件时。记录插件的公共标识符（`publisher.id`）、其版本、来自哪个目录、是首次安装/更新/重新安装，以及触发器（目录、安装链接或自动更新）。这些事件驱动插件目录上的公共安装计数（因此仅计入共享使用数据的用户）。私有目录、Git URL、本地文件夹和开发插件永不上报。

字段包含固定枚举值、版本字符串、数字计数、日历日期、公共目录插件标识符和随机本地 ID。不包含任何 UI 输入的自由格式字符串。

桌面 PostHog transport 不将你的账户名或 email 添加到这些事件并禁用 SDK GeoIP enrichment。PostHog 和网络 provider 在事件发送时仍接收请求信息（如源 IP 地址）。随机事件标识符不消除该请求级处理。

## Delivery and accuracy

远程结构化聊天代理启动事件在源桌面连接时尽力投递到它。事件在重连后不保留或重放。这可能低估远程使用；这些事件不提供代理启动的完整记录。

## What is separate from product telemetry

- **Accounts and sign-ins** 处理身份、组织、认证和安全记录。这些记录与产品使用事件分开。
- **Mobile and Relay** 处理配对、设备、主机、路由和连接元数据。已配对运行时 payload 加密不隐藏所有服务元数据。
- **Push notifications** 处理设备 token 和投递信息并可能包含通知标题、正文和标识符。Apple Push Notification service 或 Firebase Cloud Messaging 接收投递所需的信息。你设备的通知预览设置改变设备上显示什么（非那些服务接收什么）。
- **Sharing, plugins, and connectors** 处理上传的内容、包文件、集成凭据、消息或事件。公共共享的内容可以被任何拥有其公共链接的人访问。
- **Cloud Sandboxes** 处理你选择在那里运行的托管工作区、文件、凭据和代理活动。
- **Support and diagnostics** 处理你提交的素材（可能包含项目或个人信息）。分享前审查诊断 bundle、截图和其他附件。
- **Customer-selected AI providers and agents** 在其自身条款和你的配置下接收你请求的推理所需的上下文。我们不使用客户代码或提示训练自己的模型；Orca 遥测设置不更改另一个 provider 的训练或保留设置。

关闭可选产品遥测不关闭单独启用功能所需的处理、不擦除历史记录，也不禁用你配置的 AI providers。网站分析也有单独范围；参见 [Privacy Policy](https://orca.dev/privacy)。

## How to opt out

以下任一控件足以禁用适用桌面启动的产品遥测。常见的 CI 环境标记（如 `CI`）也禁用它：

1. **In the app.** Settings → Privacy → 关闭 "Share anonymous usage data"。存储的偏好跨启动持久化。在应用中关闭可以在传输停止前发送最后一个记录 opt-out 的事件。


2. **`DO_NOT_TRACK=1`** — 为该启动禁用产品遥测。移除它在下次启动时恢复存储的偏好。
3. **`ORCA_TELEMETRY_DISABLED=1`** — 与 `DO_NOT_TRACK` 有相同的覆盖行为。

![Settings → Privacy——关闭使用数据共享以禁用产品遥测](/assets/docs-images/privacy-toggle.png)

*Settings → Privacy——关闭使用数据共享以禁用产品遥测*

## Where product telemetry goes

- **Provider：** PostHog Cloud 的 **United States** ingestion endpoint。
- **Retention and deletion：** PostHog 项目设置和适用的服务安排决定保留；本页不声明最大保留期。禁用遥测不擦除已发送的事件。
- **Access：** 项目成员资格限制为少数 Orca 维护者。
- **Requests：** 隐私请求或本页问题联系 [help@stably.ai](mailto:help@stably.ai) 或 [neil@stably.ai](mailto:neil@stably.ai)。
- **Operator：** Lovecast Inc. d/b/a Stably AI, 2261 Market Street, STE 31863, San Francisco, CA 94114, United States.