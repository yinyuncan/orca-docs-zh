# 从 Conductor 迁移

Source: https://orca.dev/docs/migrate-from-conductor

Conductor 和 Orca 共享相同的模型：每个任务都有自己的 git worktree 和自己的分支，里面有一个代理在工作。Conductor 工作区就是普通的 git worktree，所以 Orca 就地打开它们。不会复制或移动任何东西，未提交的更改留在原处。

时间线：Conductor Cloud 于 2026 年 11 月 20 日关闭，Conductor 桌面应用支持到 2027 年初。

> **使用过 Conductor Cloud？** Cloud 工作区不在你的 Mac 上，所以 Orca 暂时看不到它们。在下面的步骤之前，先用本页末尾的[迁移 Conductor Cloud 工作](#move-your-conductor-cloud-work)保存那些工作。Conductor Cloud 在 **2026 年 11 月 13 日**变为只读，并在 **2026 年 11 月 20 日**开始删除云端数据。

## 一览

| Conductor                                 | Orca                                                                                                                                             |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Workspace                                 | [Worktree](/docs/model/worktrees)——自己的分支、文件和代理终端                                                                                     |
| `~/conductor/workspaces/<repo>/<name>`    | 在 Orca 中显示在原位置（默认隐藏）；新的 Orca 工作区放在 Orca 的工作区文件夹中                                                                     |
| `conductor.json` setup 和 archive 脚本     | `orca.yaml` 中的 `scripts.setup` 和 `scripts.archive`                                                                                             |
| Run 按钮和 actions                        | [Quick Commands](/docs/terminal/terminal#quick-commands)——一键打开终端标签页并运行                                                                          |
| `CONDUCTOR_ROOT_PATH`                     | `ORCA_ROOT_PATH`——Orca 仍为 setup 和 archive 脚本设置 `CONDUCTOR_ROOT_PATH`                                                                       |
| `CONDUCTOR_WORKSPACE_PATH`                | `ORCA_WORKTREE_PATH`                                                                                                                               |
| `CONDUCTOR_WORKSPACE_NAME`                | `ORCA_WORKSPACE_NAME`                                                                                                                              |
| `CONDUCTOR_PORT`                          | 无——Orca 不分配端口                                                                                                                                |
| Archive workspace                         | 删除 worktree                                                                                                                                      |
| Diff、PR 和 checks                        | [Diff viewer](/docs/review/diff-viewer)、[Commit & push](/docs/review/commit-push)、[GitHub](/docs/review/github)                                  |
| Chat                                      | [Chat UI](/docs/agents/native-chat)——在 **Settings → Agents → Open agents as → Chat** 中开启                                                      |
| Conductor Cloud                           | [Remote Orca Server](/docs/remote/servers) 或 [Cloud VMs](/docs/remote/ways-to-run#4-cloud-vms-per-workspace-environments)，在你控制的机器上              |
| iOS 应用                                  | [Orca mobile](/docs/mobile/companion)，支持 iOS 和 Android                                                                                                   |

## 1. 添加你的仓库

[安装 Orca](/docs/start/install)，然后点击侧边栏顶部的 **Add project**，选择 **Conductor 使用的同一个 checkout**——不是新克隆。Conductor 的工作区是该 checkout 的 worktree，Orca 通过它找到它们。

不确定是哪个 checkout？在任何 Conductor 工作区内运行：

```bash
git rev-parse --path-format=absolute --git-common-dir
```

它会打印一个以 `.git` 结尾的路径。包含它的文件夹就是要添加的 checkout。

## 2. 显示你的 Conductor worktrees

Orca 隐藏它没有创建的 worktree，直到你选择显示它们。

1. 在侧边栏打开项目的 actions 菜单，选择 **Show hidden worktrees**（当默认显示时读取为 **Hide non-Orca worktrees**）。
2. 在 **Non-Orca worktrees** 中，点击每个仍列为隐藏的 Conductor 工作区旁边的 **Show**。它们通常位于 `~/conductor/workspaces/` 下，或在旧版 Conductor 中仓库内的 `.conductor/` 文件夹里。

每个工作区保留其路径、分支和未提交的更改。Orca 不会在上面运行 setup——它们已经设置好了。

如果某个工作区不在列表中，在步骤 1 的 checkout 中运行 `git worktree list` 确认它属于该仓库。

> **不要在 Conductor 中 archive：** 在 Conductor 中 archive 工作区会删除其文件夹，而现在它也是你的 Orca worktree。直接退出 Conductor 即可。

## 3. 迁移你的脚本

### 让代理来做

在仓库中打开一个 worktree，问你的代理：

```text
Convert this repo's Conductor config (conductor.json or .conductor/settings.toml) into orca.yaml,
following https://orca.dev/docs/migrate-from-conductor. Map CONDUCTOR_* variables to ORCA_*,
drop CONDUCTOR_PORT, and list the run actions so I can save them as Quick Commands.
```

手动操作的话，从下面两个选项中为 setup 和 archive 脚本选一个（如果两个都做，参见后面的说明），然后将 run actions 保存为 Quick Commands。

### 选项 A：保存检测到的命令（仅你自己）

当项目有 `conductor.json` 且没有 Orca setup 时，侧边栏显示 **Add a setup script** 卡片：_Found a setup command in conductor.json_。点击 **Save local setup**。Orca 将 `setup` 和 `archive` 脚本保存为 **Settings → Repository** 中的本地命令，然后在该项目每个新 worktree 中运行 `setup`，在删除前运行 `archive`。run 脚本被跳过——将其保存为 [Quick Command](#run-button-and-actions-quick-commands)——`.conductor/settings.toml` 不会被读取，所以手动复制其中的命令。

### 选项 B：提交 `orca.yaml`（你的整个团队）

将脚本放在仓库根目录的 `orca.yaml` 中：

```yaml
scripts:
  setup: |
    bun install
    cp "$ORCA_ROOT_PATH/.env" .env
  archive: |
    docker compose down
```

- `setup` 在 Orca 创建每个新 worktree 后立即运行。
- `archive` 在 Orca 删除 worktree 前运行。

将 `orca.yaml` 合并到你的默认分支，并拉取到步骤 1 的 checkout 中。新 worktree 从其起始分支读取 `setup`，删除时从该 checkout 读取 `archive`。完整生命周期参见 [Worktrees](/docs/model/worktrees)。

> **两个都做了？** 如果你在添加 `orca.yaml` 之前保存了卡片，项目的 **Command source & orca.yaml** 设置（**Settings → Repository**）为 **Local only**，会忽略 `orca.yaml` 脚本。将其设为 **orca.yaml only**。避免在此处使用 **Run both**——它会连续运行本地命令和 `orca.yaml` 脚本，导致相同的迁移命令运行两次。

### Run 按钮和 actions：Quick Commands

Conductor 的 Run 按钮和命名 actions 变为 [Quick Commands](/docs/terminal/terminal#quick-commands)。每个保存一次——一个标签和命令，如 `bun dev` 或 `bun test`——在 **Settings → Quick Commands** 中用 **Add Command**，或在 worktree 标签栏的 Quick Commands 菜单中用 **+ Command**。选择 **Project** 范围仅在此仓库的 worktrees 中显示，或 **Global** 在所有仓库中显示。

从任何 worktree 标签栏的 Quick Commands 按钮运行：Orca 在该 worktree 中打开一个新的终端标签页并运行它。右键点击终端可改为将命令插入其中。同一个列表也在 [Orca mobile](/docs/mobile/companion#quick-commands) 上，并且在 [Remote Orca Server](/docs/remote/servers) 上的 worktrees 中也能工作。

### 变量和端口

读取 `CONDUCTOR_ROOT_PATH` 的脚本继续工作——Orca 将其设置为与 `ORCA_ROOT_PATH` 相同的路径。将 `CONDUCTOR_WORKSPACE_PATH` 替换为 `ORCA_WORKTREE_PATH`（或直接用当前目录），`CONDUCTOR_WORKSPACE_NAME` 替换为 `ORCA_WORKSPACE_NAME`。

Orca 不按 worktree 预留端口，所以去掉 `--port $CONDUCTOR_PORT`。大多数开发服务器会自己选择空闲端口。

在 `setup` 中复制 `.env` 可以工作，但你可以改为在 `.worktreeinclude` 中列出 gitignored 文件，Orca 会将它们复制到每个新 worktree 中。参见 [Shared directories & gitignored files](/docs/model/worktrees#shared-directories--gitignored-files)。

## 4. 接入你的代理

Claude Code、Codex、Cursor CLI 和其他[支持的代理](/docs/agents/supported)使用你已有的订阅和密钥。

### 开启 Chat UI 获得 Conductor 聊天外观

Orca 默认在各自的终端 CLI 中打开代理。要获得类似 Conductor 的聊天视图（富消息、视觉效果和图片），打开 **Settings → Agents**，在 **Open agents as** 下选择 **Chat**。支持的代理（包括 Claude Code 和 Codex）的新会话将作为聊天打开。如果某些代理因为你之前为它们选择了 CLI 而留在终端中，在确认框中点击 **Set all to Chat**。你仍然可以在该页面的 **Installed** 列表中为每个代理选择 Chat 或 CLI。参见 [Chat UI](/docs/agents/native-chat)。

### 恢复 Conductor 对话

要恢复 Conductor 对话，选择 worktree，打开右侧边栏的 **Agents** 标签（[Agent Session History](/docs/agents/session-history)），找到会话并点击 **Resume**。Orca 列出代理 CLI 在其通常位置保存的每份转录，如 Claude Code 的 `~/.claude`。要将 Claude Code 或 Codex 对话作为聊天继续，改为从会话菜单中选择 **Resume in New Chat**。因为 worktree 保留其路径，在其终端中运行 `claude --resume` 也可以。Claude Code 默认删除超过 30 天的会话，所以较旧的聊天可能已丢失。

要保留每份 Conductor 聊天的副本，使用 Conductor 的 **Settings → Account → Export data**。Orca 无法导入该导出。

## 5. 退役 Conductor

1. 退出 Conductor 并移到废纸篓。
2. 保留 `~/conductor/workspaces/`（或仓库的 `.conductor/` 文件夹），直到你的所有 worktree 都不在那里——删除它会删除你的工作。
3. 完成旧 worktree 后，从 Orca 中删除它。Orca 运行你的 archive 脚本，移除文件夹，如果分支已完全合并则删除分支（未合并的分支会保留——参见 [Preserved branches](/docs/model/worktrees#preserved-branches)）。
4. 最后一个旧 worktree 消失后，在每个仓库中运行 `git worktree prune`。然后你可以删除 `~/conductor/workspaces/` 和任何 `.conductor/` 文件夹。

> **删除 ~/conductor/ 前检查：** 如果你在 Orca 中添加的项目位于 `~/conductor/` 下（**Transfer to local** 后很常见），该文件夹是其每个 worktree 依赖的仓库。保留它，或先将你的工作移到另一个克隆中。

## 迁移你的 Conductor Cloud 工作

**2026 年 11 月 13 日**，Conductor Cloud 变为只读：你可以读取聊天和导出数据，但代理停止接收消息。**2026 年 11 月 20 日**，它关闭，Conductor 开始删除云端数据。

Orca 不托管机器。Cloud 工作移到你的 Mac，或移到你控制的常开机器。

### 保存你的工作

尽量在 11 月 13 日之前完成。

1. **推送每个分支。** 提交所有内容，包括新文件（`git add -A`），然后推送。`.env` 等 gitignored 文件不会被推送——复制到安全的地方。
2. **导出你的聊天。** 在 Conductor 中打开 **Settings → Account → Export data**。这是云端聊天的唯一副本。

### 在你的 Mac 上继续

1. 在 Conductor 中右键点击 cloud workspace，选择 **Transfer to local**。这将工作区及其聊天移到你的 Mac。
2. 按上面步骤 1–4 操作。

传输的工作区可能附加到 Conductor 自己位于 `~/conductor/` 下的仓库副本，而非你的克隆。在其中运行 `git rev-parse --path-format=absolute --git-common-dir`。如果路径在 `~/conductor/` 下，将那个文件夹添加为项目。或者，因为分支已推送，在你的常规克隆中创建新 worktree，在新工作区组合器的 **Branch from** 下选择该远程分支。

### 合上笔记本保持代理运行

Cloud 工作区在你离开时继续工作。在 Orca 中，在你拥有的机器上运行代理——参见 [Ways to run Orca](/docs/remote/ways-to-run)：

- **[Remote Orca Server](/docs/remote/servers)**——在 Mac mini、家庭服务器或云 VM 上保持 Orca 运行，从笔记本或[手机](/docs/mobile/companion)连接。笔记本睡眠时代理继续工作。
- **[SSH](/docs/remote/ssh)**——在任何 SSH 主机上运行 worktrees，UI 留在你的笔记本上。
- **[Cloud VMs](/docs/remote/ways-to-run#4-cloud-vms-per-workspace-environments)**——给每个 worktree 一个来自你已使用的提供商（如 Fly、Modal 或 Vercel Sandbox）的沙箱或 VM。

在那台机器上安装并登录 `git` 和你的代理 CLI；你笔记本的登录不会带过去。然后从推送的分支创建 worktree，告诉代理从哪里继续——例如，_"Continue the work on this branch. Read the last commits and the open PR first."_

### 迁移你的日常流程

将每个 Conductor routine 重建为 [Orca automation](/docs/cli/automations)，在你的 Remote Orca Server 上创建，这样笔记本关机时也能按计划运行。

## 相关

- [Your first 3-agent session](/docs/start/first-session)
- [Worktrees](/docs/model/worktrees)
- [Agent session history](/docs/agents/session-history)
- [Ways to run Orca](/docs/remote/ways-to-run)
- [Troubleshooting](/docs/troubleshooting/faq)