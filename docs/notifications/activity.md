# Agents feed

Source: https://orca.dev/docs/activity

侧边栏中的 **Agents** 入口打开一个跨所有 worktree 的代理事件线程 feed——完成、阻塞问题、未读状态和 worktree 创建。它补充了按 worktree 的[通知](/docs/notifications/inbox)视图，给你一个按时间顺序分类处理的统一界面。

该入口默认开启。当你上次访问以来有新事件到达时显示未读 badge；点击条目跳转到匹配的 worktree 和 pane——与 Orca 从系统通知跳转的方式相同。

在 macOS 上使用 `Cmd+F` 或在 Windows 和 Linux 上使用 `Ctrl+F` 聚焦 feed 过滤器。当嵌入式终端获得焦点时，相同的快捷键保留给终端。

Feed header 反映当前活动的过滤器。右键点击代理行查看其操作，按住 `Cmd`（Windows / Linux 上为 `Ctrl`）选择多行并同时应用一个操作；对行进行操作后保持在 activity 视图中。

## Experimental Activity inbox

启用 **Settings → Experimental → Activity Center**，然后打开 **Activity** 获取一个按最新优先排序的单一收件箱。它汇总了完成的代理回合、等待你的代理、处于 **Needs you** 状态的 bot items 和 bot access requests。正在运行的工作和派发的子 worker 不会出现在此收件箱中。Activity 按钮上的圆点表示有待审查的内容；选择一个条目打开它。

已读行保留在收件箱中直到你清除它们。使用 **Unreads** 过滤列表，或使用 **Select** 将多行标记为已读/未读或一起清除。仍需要你输入的项目不能被清除。已读、未读和清除状态在配对设备间同步。

选择一个 bot item 在 popover 中阅读和回复，无需离开你的工作区。在 popover 中选择 **Open in bot**，或 `Cmd`-click（Windows / Linux 上为 `Ctrl`-click）该条目，打开完整的 bot 面板。

当 experimental rail 关闭时，现有的 feed 和 header bell 仍然可用。

## What shows up

Feed 中的每个条目是以下之一：

- 代理完成一个回合，处于 idle 或 blocked on a question 状态。
- 新 worktree 正在创建。
- 代理等待输入足够长时间以 surface 为 blocking。
- 代理最近响应的简短预览，让你可以浏览 feed 而无需打开每个线程。

线程按状态分组——运行中的代理固定在顶部，让你一眼就能找到仍在工作的那些。

## Interplay with notifications

Agents feed 不替代 [header bell](/docs/notifications/inbox) 或系统通知——那些仍在代理完成 ping 时触发。Feed 是你离开 Orca 后的追赶界面：不再滚动每个 worktree 查找变化，而是扫描它。

## Next steps

- [Notifications & Inbox](/docs/notifications/inbox) — system pings、header bell 和按类别调整。
- [Agents & sessions](/docs/model/agents-sessions) — Orca 如何跟踪此 feed 显示的 working/idle/blocked 转换。
