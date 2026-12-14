# Orca 的运行方式

Source: https://orca.dev/docs/ways-to-run

Orca 不锁定在你的笔记本上。每个 worktree 在某处运行——在你面前的机器上、你已拥有的盒子上、共享的常开服务器上，或为该工作区启动的全新云 VM 上。

本页是地图。深入内容在链接的页面上。

## 一览

| 模式                                     | 文件和代理所在              | 谁拥有机器                        | 最适合                                    |
| ---------------------------------------- | --------------------------- | --------------------------------- | ----------------------------------------- |
| **Local**                                | 你的桌面                    | 你                                | 日常编码、快速迭代                        |
| **SSH target**                           | 通过 SSH 连接的远程主机     | 你（或你的团队）                  | 开发盒、GPU 主机、常开 VPS                |
| **Remote Orca Server**                   | 运行 Orca 桌面或 `orca serve` 的机器 | 你（或你的团队）         | 持久共享运行时、移动端、自动化            |
| **Cloud VM / per-workspace environment** | 每个工作区一个一次性 VM/沙箱 | 你的云账户（BYO 提供商）       | 隔离的、临时代理计算                      |

Orca **不**出售托管 VPS。远程模式始终使用你控制的机器和云账户。

## 1. Local desktop

安装 Orca，打开项目，创建 worktrees。代理、终端和浏览器在与 UI 相同的机器上运行。


这是大多数人的默认路径。参见 [你的第一个 3-agent 会话](/docs/start/first-session) 和 [Worktrees](/docs/model/worktrees)。

![Local Mac 上的侧边栏 worktree——每张卡片都是一个带自己的代理和分支的 worktree](/assets/docs-images/ways-to-run-local-sidebar.png)

*Local Mac 上的侧边栏 worktree——每张卡片都是一个带自己的代理和分支的 worktree*

## 2. SSH targets

将 Orca 指向任何 SSH 主机——更强的 Mac mini、Linux VPS、GPU 盒子、有 SSH 的云沙箱。创建 worktree 时在 **Run on** 下选择该主机。代理和 `git worktree` 在远程运行；编辑器、diff 和 UI 留在你的笔记本上。


**适合的情况：** 远程已有你的仓库、工具和凭据，你想用一个笔记本 Orca 驱动多台机器。

**设置概要：**

1. 在 [Settings → SSH](/docs/settings/reference) 下添加主机。
1. 测试连接（git 必须在主机上可用于仓库 worktrees）。
1. 创建 worktree 并在 **Run on** 下选择 SSH 目标。类型-ahead 列出就绪的主机，以及已连接但尚未为此项目设置好的不可选择的 **setup-needed** 行。

SSH worktrees 可以在 VS Code、Cursor 或 Zed 中通过 Remote SSH 打开，在 SFTP 允许时下载远程文件夹，即使远程无法编译终端原生模块也可用于文件/git。Orca 在首次连接时在主机上设置自己的托管服务器，所以错误的 Node 版本或缺失的构建工具不再阻止连接。详情：[SSH worktrees](/docs/remote/ssh) 和教程 [Work on a remote machine over SSH](/docs/recipes/remote-worktrees)。

![Create worktree → Run on——选择 Local 或已配置的远程主机（此处为通过 SSH 的 openclaw）](/assets/docs-images/ways-to-run-run-on.png)

*Create worktree → Run on——选择 Local 或已配置的远程主机（此处为通过 SSH 的 openclaw）*

## 3. Remote Orca Servers

让 Orca 在你控制的机器上运行——旧笔记本、Mac mini、家庭服务器、云 VPS 或团队盒子。将你的笔记本、浏览器客户端或手机配对到该运行时。**服务器**拥有项目、worktrees、终端和代理进程；客户端是 UI。

**适合的情况：**

- 另一台机器是你已用 Orca 桌面应用使用的电脑（如 Windows PC 或 Mac mini）。它不需要 SSH 服务器或额外用户账户。
- 你想让代理在你的笔记本休眠后继续运行
- 移动端应该重连到相同的会话
- 自动化或后端应该在稳定主机上启动会话

**最简单的设置：** 在两台电脑上都安装 Orca 和 Tailscale。在服务器上，打开 **Settings → Remote Orca Servers → Share this computer**，选择 **Another device** 及其 Tailscale 地址，点击 **Create link**。在客户端上，选择 **Add server** 并粘贴该访问链接。

对于无头 Linux 服务器或服务管理的 VM，使用 `orca serve` 作为替代。在 Linux 上 CLI 命名为 `orca-ide`，所以首次启动是：

```bash
orca-ide serve --bind <server-tailscale-ip> --pairing-address <server-tailscale-ip>
```

完整详情：[Remote Orca Servers](/docs/remote/servers)。

### SSH vs Remote Orca Server

|               | SSH worktrees                                      | Remote Orca Server                                             |
| ------------- | -------------------------------------------------- | -------------------------------------------------------------- |
| 运行时所有者  | 笔记本 Orca                                        | 远程机器（Orca 桌面或 `orca serve`）                            |
| 断开连接      | 代理在主机上继续运行；笔记本重新附加               | 完整会话状态存在于服务器上                                      |
| 多客户端      | 一个笔记本驱动主机                                 | 笔记本、web、移动端和自动化可以共享同一运行时                    |
| 典型设置      | 导入 SSH config，选择 **Run on**                   | 分享服务器应用或运行 `orca serve`，然后用 URL 配对              |
| 另一台机器    | SSH 服务器和 Orca 可用的登录                       | 上面运行的 Orca；不需要 SSH 服务器或额外用户                    |

## 4. Cloud VMs（per-workspace environments）

每个 worktree 可以从仓库中检入的 **recipe**（`orca.yaml` + 生命周期脚本）启动自己的按需环境——云沙箱、VM 或本地 Docker 容器。Create 启动它；recipe 还定义 suspend、resume 和 destroy 生命周期操作。Orca 是薄包装器：你的提供商账户、镜像和计费保持是你的。

在产品 UI 中此界面在 [Settings → Experimental](/docs/settings/reference) 下标注为 **Cloud VM**。Recipes 仍创建 per-workspace environments。

人们今天接入的提供商包括 Vercel Sandbox、Fly、Modal、普通 SSH 主机和本地 Docker。连接要么是 **Orca server**（recipe 启动 `orca serve` 并返回配对 URL）要么是 **SSH**（recipe 返回 Orca 拨号的连接详情）。


**适合的情况：** 你想要每个任务干净隔离、一次性计算，或每个代理启动到的标准环境。

**设置概要：**

1. 在 [Settings → Experimental](/docs/settings/reference) 下启用 **Cloud VM**。面板包含简短的 **Create a Cloud VM** 指南和 recipe/runtime 控件。
1. 如果需要，安装/更新 Cloud VM / per-workspace environment skill。
1. 在任何工作区中，问你的代理：

   ```text
   Use the orca-per-workspace-env skill to set up a per-workspace environment for this repo.
   ```

1. Skill 引导前置条件 → 基础快照 → 代理认证 → `orca.yaml` recipe → doctor 验证。
1. 当 **Recipes** 下出现 recipe 时，创建 worktree 并在 **Run on** 下选择它。

侧边栏显示 recipe 支持的 VM 生命周期状态（包括设置和恢复失败）。右键点击工作区 **Suspend VM** 或 **Resume VM**；suspend 先休眠其打开的面板。

Recipes 仅在 `environmentRecipes` 条目在项目 `orca.yaml` 的**主** checkout 上时（不仅功能分支）才在工作区创建中显示。Doctor 和实时 provision 仍可在任何分支上运行，供你迭代脚本时使用。

> **BYO cloud——不是 Orca VPS：** Cloud VMs 不给你 Orca 托管的 VPS。你自带提供商（并向该提供商付费）。Orca
>   运行你的 create/suspend/resume/destroy 脚本并通过它们打印的配对 URL 或 SSH 详情连接。

![Settings → Experimental → Cloud VM——启用 skill，然后让代理为仓库设置 recipe](/assets/docs-images/ways-to-run-per-workspace-env.png)

*Settings → Experimental → Cloud VM——启用 skill，然后让代理为仓库设置 recipe*

## 如何选择

- **Stay local** 如果笔记本够快且代理是短生命周期的。
- **SSH** 如果机器已经运行 SSH 服务器（如 Linux VPS 或开发盒）。Orca 通过 SSH 在那里设置自己，所以你不需要在上面安装 Orca 应用。
- **Remote Orca Server** 如果另一台机器是你已用 Orca 使用的电脑，或你想要一个常开的 Orca 运行时用于移动端、浏览器和自动化。从其 Orca 应用分享并在此电脑上粘贴链接；不需要 SSH 服务器或额外用户账户。
- **Cloud VM / per-workspace environments** 如果每个任务应该获得全新的、recipe 定义的沙箱，随 worktree 消亡。

你可以在一个安装中混合模式：本地 worktrees 用于快速编辑，SSH 用于 GPU 盒子，recipe 用于类 CI 隔离。

## 相关

- [SSH worktrees](/docs/remote/ssh)
- [Remote Orca Servers](/docs/remote/servers)
- [Worktrees](/docs/model/worktrees)
- [Mobile](/docs/mobile/companion)
- [Settings reference](/docs/settings/reference)