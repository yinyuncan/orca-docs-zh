# Notifications & Inbox

Source: https://orca.dev/docs/notifications

Orca 运行代理（不仅是终端），所以它知道代理实际完成与只是暂停的区别。通知依赖该信号，所以你可以排队三个代理、走开，在第一个完成时回来。

## Agent-finished pings

当代理从 working 转为 idle 时，Orca 触发通知——系统通知、声音和 worktree 上的 chip。一个代理紧接另一个完成时播放完成声音（而非被丢弃）。

对于[结构化聊天](/docs/agents/native-chat)，成功的回合改为标记其标签页和工作区为未读。它不发送系统通知或播放声音。失败或取消的回合不添加未读标记。

## Persistent bell

标题栏铃铛显示所有 worktrees 中的未读通知。点击通知跳转到匹配的 worktree 和面板。

在 macOS 上，相同的未读计数镜像为 Dock 图标上的徽章，所以你可以发现待处理的代理提醒而无需将 Orca 带到前台。访问工作区时徽章清除。

## Mark unread

右键点击通知标记为未读——在你分类了某项但想稍后回来时有用。

## Tuning

在 [Settings → Notifications](/docs/settings/reference) 下关闭特定类别（system、sound、chip-only）。

## Per-workspace mute

右键点击工作区并静音其通知（当你想要更少中断时）。工作区仍显示其未读点。

## Per-machine

在 **Settings → Notifications → Machines** 下选择哪些机器可以在此电脑上显示通知——此电脑、SSH targets 和已配对 Orca Servers。已配对服务器的开关也覆盖通过它到达的工作。静音的机器作为 opt-out 列表存储（所以之后添加的机器仍会通知）。这些开关仅影响此电脑上的桌面通知；手机推送不受影响。

要更改已配对服务器自身发送的提醒（包括手机推送），在 Settings 主机选择器中选择该服务器并打开 **Notifications**。你可以更改其整体通知、代理完成、代理输入和终端铃铛开关。较旧的服务器需要更新才能使用这些控件。这些服务器设置与桌面上的每机器开关分开。

## Custom sounds

在 [Settings → Notifications](/docs/settings/reference) 下按类别选择自定义桌面通知声音——指向磁盘上的任何音频文件，或从 Orca 的内置集中选择。当你想让代理完成提醒从系统邮件和 Slack 中脱颖而出时有用。

支持的格式：MP3、WAV、OGG、M4A、AAC、FLAC。一个文件应用于所有投递的桌面通知。

使用自定义声音时，从同一设置面板设置其播放音量。

## Disable mobile push from a host

在每个发送移动推送的桌面或远程运行时的环境中设置 `ORCA_MOBILE_PUSH_MODE`，然后重启该主机：

- `full`（默认）：现有的通知标题、正文和导航标识符。
- `disabled`：没有提醒或测试发送且没有来自该主机的新推送注册。现有的注册删除和排队清理仍运行。这本身不擦除历史网关/provider 记录或禁用实时应用内事件。

未识别的非空值禁用推送投递。这是主机配置（非集中强制的组织策略）。控制主机环境的用户可以更改它。它适用于该主机的推送网关流量（非本地桌面通知或直接/Relay 应用内容）。每个发送主机都需要该设置；较旧的 Orca 版本不实现它。OS 通知权限和锁屏预览设置是独立的控件。

没有通用内容模式：启用的推送可能包含项目/代理文本和标识符。禁用手机锁屏预览不会阻止该内容到达推送网关和 APNs/FCM。