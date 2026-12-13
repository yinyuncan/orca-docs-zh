# 通过 SSH 在远程机器上工作

Source: https://orca.dev/docs/recipes/remote-worktrees

将 Orca 指向任何 SSH 目标——更强的开发盒、GPU 主机、云沙箱——感觉就像本地 worktree。相同的编辑器、相同的 diff 视图、相同的代理，不同的计算。你可以打开远程仓库或仅任意文件夹。完整的 local / SSH / server / ephemeral-VM 模式菜单参见 [Ways to run Orca](/docs/remote/ways-to-run)。

## Setup

1. 在 [Settings → SSH](/docs/settings/reference) 下添加主机。
1. 测试连接。使用仓库时确保 git 安装在主机上。
1. 将 repo 添加到 Orca（选择 SSH 目标作为其位置）——或从文件选择器直接打开任何远程文件夹。

## Run

1. 创建 worktree。Orca 在远程运行 `git worktree add`。
1. 启动代理——它在远程主机上运行而非你的笔记本。
1. 内联编辑文件——Orca 将保存流式传输到远程文件系统。
1. 审查 diff、commit 和 push（从你的笔记本像平常一样）。

## Disconnects

笔记本休眠、Wi-Fi 断开——代理在远程继续运行。Orca 重连并重新附加终端。什么都不丢。