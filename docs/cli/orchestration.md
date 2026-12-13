# Orchestration

Source: https://orca.dev/docs/cli/orchestration

Orchestration 是 Orca 的结构化多代理层：**Run**（命名空间 + 协调器收件箱）、**Tasks**、**Dispatches**、受监督的 **workers**、消息和决策门。

当你需要所有权、完成跟踪或 DAG 时使用它。要向另一个代理发送单向消息，使用 `orca orchestration send --to <terminal handle or orca_session_id:<id>> --subject "<topic>" --body "<message>"`；它不需要 Run 或 Task。对于没有监督的完整所有权交接，从 `orca-cli` skill 使用 `worktree create --agent` 或 `agent launch`。

> **Experimental：** 在使用这些命令之前在 Settings → Experimental 下启用 orchestration。实验性的
>   Orchestration 面板及其开关暂时不可用。CLI 与运行中的 Orca 运行时通信，所以 `orca status --json` 应该先成功。

> **Legacy commands retired：** `orca orchestration run` 和 `run-stop`（以及 `coordinator-start` / `coordinator-stop`）执行
>   **no effects**。它们返回指向 `orca skills get orchestration --full` 的恢复文本。使用下面的 Run + worker-start 流程。

Workers 可以启动辅助 workers 直到 Settings 中的 **Nested worker depth**。默认是 4；之前设为 1 的配置文件一次性移到 4，之后的选择被保留。停止 worker 也停止其辅助 workers。

## Output

每个 orchestration 命令默认打印简短视图：下一个命令需要的 IDs 和状态，下一步在最后。`--json` 将相同字段打印为一行 JSON（`{"ok":true,"result":{...}}`）。`--full --json` 将 Orca 返回的完整记录打印为格式化 JSON；`--full` 单独打印较长的文本收据。失败或未确认的结果以非零退出并将 `error: <code>: <message>` 写入 stderr。

## Core model

- **Run** — 持久命名空间和主收件箱。永不调度或放置 workers。
- **Task** — 带有规格、依赖和状态的工作项：`pending`、`ready`、`dispatched`、`completed`、`failed` 或 `blocked`。
- **Dispatch** — 任务在终端上的一次尝试；`worker_done` 的生命周期权威。
- **Message** — 收件箱邮件（`status`、`dispatch`、`worker_done`、`escalation`、`question`、`heartbeat`…）。
- **Decision gate** — 协调器拥有的问题，阻塞任务直到解决。

完成权威来自活跃的 dispatch 上下文。Worker 完成消息应同时包含 `taskId` 和 `dispatchId`。

终端中打印的 Task IDs（如 `task_...`）是可点击链接。点击一个向 Orca 运行时请求任务的当前 dispatch 并聚焦分配的终端（包括任务在远程或 SSH 运行时中的情况）。

## Preferred supervised loop

```bash
orca orchestration run-create --objective "Split checkout QA and summarize blockers"
orca orchestration task-create --spec "Audit billing settings for mobile layout" --task-title "Billing audit"
orca orchestration worker-start --task <taskId> --worktree current --agent codex
# or new worktree:
orca orchestration worker-start --task <taskId> --worktree new-child --name billing-audit --agent codex --setup run
# optional per-worker model / effort (Claude, Codex, Copilot, Cursor, Antigravity, Grok, Muse, Pi; not with --terminal):
orca orchestration worker-start --task <taskId> --worktree current --agent claude --model <opaque-model-id> --effort high
```

`--agent` 接受在 worker 服务器上启用的任何 Orca 代理 ID（如 `claude`、`codex`、`copilot`、`cursor`、`antigravity`、`muse`、`opencode` 或 `opencode2`）。`--model` 接受 Claude、Codex、Copilot、Cursor、Antigravity、Grok、Muse 和 Pi 的不透明 provider 模型 ID；Pi 接受 `provider/id` 选择器并将 `--effort` 映射到其自身的 `--thinking` 级别（off、minimal、low、medium、high、xhigh、max）；OpenCode 仅在现有 worktree 中接受每启动模型（当执行主机验证其 CLI 版本和模型可用性时——仅保留到该 worker 而不更改默认值）。其他代理从其自身配置运行模型。`--effort` 需要 `--model` 且仅在该代理/模型支持该级别时适用；对于比 Orca 内置列表更新的 Codex 模型，`--effort` 接受完整已知词汇表（包括 `max` 和 `ultra`）。两个标志都不能与 `--terminal` 组合。覆盖仅适用于该启动并在启动收据中显示为 `model` / `effort`。

对于新 worktree，省略 `--name` 让 Orca 生成一个。

当 [Chat UI](/docs/agents/native-chat) 开启时，`worker-start` 以与新代理标签页相同的方式启动支持的代理：在代理和主机支持时作为结构化聊天，否则作为终端。`--terminal` 仍复用现有面板。

Orca 在启动本地 Antigravity 子 worktree 的 worker 之前准备信任。Antigravity 通过 SSH 的监督不与此信任设置兼容。参见 [Supported agents](/docs/agents/supported) 了解其常规代理功能。

启动 workers 后，结束你的回合。Orca 在 worker 报告、询问或停止时唤醒协调器。在聊天中每条消息完整到达：对其采取行动。当唤醒命名 `check` 命令（终端，或太大无法完整投递的聊天消息）时运行它并处理其打印的每条消息：

```bash
orca orchestration check --run <runId>
```

Worker 完成（从 worker 面板；包含注入的 IDs）：

```bash
orca orchestration send \
  --type worker_done \
  --subject "Completed mobile audit" \
  --body "Fixed footer overlap; no follow-ups." \
  --task-id <taskId> \
  --dispatch-id <dispatchId> \
  --outcome succeeded \
  --files-modified "src/app/settings/Billing.tsx"
```

`worker_done` 需要 `--outcome succeeded|failed`。`failed` 仅意味着 worker 无法完成（如没有仓库访问权限）。即使结果不好（如测试发现 bug）也是 `succeeded`；在 body 中列出问题。

Inspect / recover：

```bash
orca orchestration worker-show --dispatch <dispatchId>
orca orchestration worker-read --dispatch <dispatchId> --limit 50
orca orchestration worker-stop --dispatch <dispatchId>
# After an accepted worker_done: reuse the same terminal for a follow-up Dispatch, or release it
# (archives inspectable output, then closes only that coordinator-owned agent terminal):
orca orchestration worker-release --dispatch <dispatchId>
# Keep a worker open after it finishes (or start it with worker-start --keep-open):
orca orchestration worker-keep-open --dispatch <dispatchId>
# --retry-of reuses the failed worker's workspace unless --worktree is passed (repeat --on for another computer):
orca orchestration worker-start --task <taskId> --retry-of <dispatchId> --agent codex
```

当 worker 在权限提示处停止时，escalation 命名该提示。只有人可以允许它，所以继续其他工作直到其关闭消息到达；如果它阻塞任务，用原因拒绝它让 worker 以另一种方式继续：

```bash
orca orchestration deny --dispatch <dispatchId> --prompt <approvalId> --reason "<what to do instead>"
```

如果用户在 Orca 的编排设置中开启 **Let coordinators approve worker permission prompts**，协调器也可以用原因允许它。用户仍看到 Allow 和 Deny，第一个回答胜出。运行 worker 的机器应用其自身设置：

```bash
orca orchestration approve --dispatch <dispatchId> --prompt <approvalId> --reason "<reason>"
```

不要仅为重新读取输出而保持完成的 worker 终端打开——在 `worker-release` 后使用 `worker-read`。当 release 返回 `release_pending` 或 `release_unknown` 时不要用宽泛的 `terminal close` 替代；遵循收据的恢复操作。

## Federated workers (optional)

对于另一个项目或命名机器上的新 worktree，运行 `orca host list --json`（仅 `kind: environment` 行是已配对服务器；当用户提供的名称匹配多种主机类型时询问）并将 `orca project setups --environment local --json` 与每个已配对服务器的 `orca project setups --environment <server-id> --json` 比较。按 `projectId` 匹配并在应答机器上选择 `setupState: ready`、非空 `repoId`、`kind` 不是 `folder`、`hostId: local` 的行。将其 `repoId` 作为 `--repo id:<repoId>` 传入。`hostId` 不是 `local` 的行描述服务器后面的 SSH 目标，不能通过 `--on` 托管新 worktree：如果那是唯一的设置，或固定机器没有可用设置，不要启动它——告诉用户它注册在哪里以及为什么不能使用。在现有工作区中工作使用其精确的 worktree 选择器而不需要 `--repo`。

尊重用户的机器选择。完整的选择顺序和如何在 Task spec 中记录放置位置，运行 `orca skills get orchestration --reference references/placement-and-remote.md`。

```bash
orca orchestration worker-start \
  --task <taskId> \
  --on windows \
  --worktree new-top-level \
  --repo id:<repoId> \
  --name remote-worker \
  --agent codex \
  --setup run
orca orchestration send --to dispatch:<dispatchId> --subject "Follow-up" --body "…"
```

使用 `--worktree new-child` 替代将服务器的 worktree 嵌套在侧边栏中你的工作区下。太旧无法跨机器嵌套的服务器仍以顶层启动 worker，收据中有 `warning`。

后续命令按 Dispatch ID 路由；不要重复 `--on`。

## Low-level dispatch (custom topology)

```bash
orca worktree create --name billing-audit --agent codex --json
orca terminal wait --terminal <workerHandle> --for tui-idle --timeout-ms 60000 --json
orca orchestration dispatch --task <taskId> --to <workerHandle> --inject
```

## Messaging notes

- 默认 `check` 返回绑定 Run 的最旧未读邮件作为一个 Delivery（FIFO）并标记为已处理。`--ack <deliveryId>` 确认来自不标记它的较旧 Orca 的 Delivery；单独使用时不读取新邮件，与 `--wait` 一起时等待并接受下一个 Delivery。
- `--peek` / `--all` 不消耗邮件且不返回 `deliveryId`，所以它们不会自行清空邮箱。`--all` 和 Run `--peek` 最多显示 100 行。要清空，重复普通 `check` 直到打印 `No messages.`（`--json` 时直到 `messages` 为空）；在要求 `--ack <deliveryId>` 的较旧 Orca 上，先 ack 每个 Delivery 否则 `check` 再次返回它。
- Group addresses：`@all`、`@idle`、`@claude`、`@codex`、`@opencode`、`@gemini`、`@droid`、`@grok`、`@cursor`、`@worktree:<id>` — 永不用于 `worker_done`。
- 除 `@worktree:<id>` 外的每个 group 意味着发送者自身 Run 的活跃 Dispatches，投递到它们的 Dispatch 邮箱（或嵌套协调器的子 Run 邮箱）。不在 Run 中的发送者被拒绝；`--run` 必须匹配受众且永不授予成员资格。
- Run groups 排除其拥有协调器。Worker 提出阻塞项发送到 `run:<id>`。`@worktree:<id>` 包含该工作区中的协调器。
- PowerShell group addresses 加引号：`--to "@all"`。
- `send` 唤醒其接收者。对于没有消息或唤醒的常规进度，活跃 worker 可以使用 `orca orchestration task-update --id <taskId> --note "..."`（最多 500 字符）。笔记出现在 worker 视图中；较旧运行时可能不支持它。

```bash
orca orchestration send --to @all --subject "Heads up" --body "Pausing dispatches for a review."
orca orchestration send --to @idle --subject "Anyone free?"
orca orchestration send --to @codex --subject "Codex workers in this Run only"
```

等待活跃时，CLI 每 15 秒向 stderr 发出小的 JSON heartbeat 行。Stdout 保持为最终命令结果。

## Worker contract

Dispatched workers 收到一个前言告诉它们如何与协调器通信：

- 恰好发送一次 `worker_done`（即使失败），带 `--outcome`。
- 包含简短的 `--body` 摘要：做了什么、发现了什么、还剩什么。
- 同时包含 task 和 dispatch IDs 使过期的重试不能完成错误的 dispatch。
- 使用 `orca orchestration ask` 代替本地 TUI 提示提出问题，然后结束你的回合。Orca 用答案作为邮件唤醒你：在聊天中它完整到达（除非太大无法作为一条聊天消息）；每当唤醒命名 `check` 命令时运行它。

```bash
orca orchestration ask \
  --question "Should I update the shared component or only this page?" \
  --options "shared,page-only"
```

`ask` 记录问题并立即返回 `pending: true`。添加 `--wait`（或 `--resume <message_id>`）阻塞直到答案；`--json` 时用 `jq -r .result.answer` 读取。

## Decision gates

使用 `ask` 进行 worker-to-coordinator 问题。当协调器创建了任务 DAG 并想阻塞任务直到记录决策时使用显式门：

```bash
orca orchestration gate-create \
  --task <taskId> \
  --question "Merge the shared button change into the task branch?" \
  --options '["yes","no"]'

orca orchestration gate-resolve --id <gateId> --resolution "yes"
```

第一个 resolution 被保留。重复它成功；不同的 resolution 以 `answer_conflict` 失败。

## Recovery

```bash
orca orchestration dispatch-show --task <taskId>
orca orchestration dispatch-show --task <taskId> --preamble
orca orchestration task-list
orca orchestration task-update --id <taskId> --status blocked --result '{"reason":"waiting on credentials"}'
```

仅在你故意放弃编排状态时重置：

```bash
orca orchestration reset --tasks
orca orchestration reset --messages
orca orchestration reset --all
```

`reset` 影响运行时全局编排状态。不要在另一个协调器活跃时运行它（除非那是预期的清理）。

## When a worker ends

- **Settled** 意味着 Dispatch 尝试（以及 `worker_done` 时的 Task）有结果：`worker_done` 完成（`succeeded`）或失败（`failed`）两者。如果终端 worker 退出而未报告，Orca 使 Dispatch 失败（将 Task 返回 `ready`，或在断路器跳闸时使其失败）并邮件协调器。`exited` `stopReason` 确认进程退出。`lost` `stopReason` 可能跟在面板关闭、无法确认退出或继续的重启恢复，或其他丢失连接路径之后——在发送邮件或重试前检查 `worker-show`（因为原始代理可能仍在运行）。
- **Ended** 意味着会话休眠而非销毁。完成的 worker 可以在其代理休息时自动关闭（除非保持打开——`--keep-open` 或 `worker-keep-open`），不改变 Task 的结果。记录持久化。在本地 Orca 和广告 `orchestration.remote-owned-workers.v1` 的已配对服务器上，`send --to dispatch:<id>` 可以复用符合条件的打开代理、重新打开可恢复会话或启动后续 Task；收据说明发生了什么。仅旧版已配对服务器附加以 `dispatch_inactive` 拒绝 `send`（此时用 `worker-start --on <server>` 开始新工作）。
- **Destroyed** 需要进程消失的证据。`worker-stop` 仅在确认停止或退出时结算未结算的 worker；否则以 `stop_unknown` 退出 1（在再次行动前检查 `worker-show`）。`worker-release` 为已结算的 worker 执行完成后清理（并回收失败启动留下的活跃终端）：`release_pending` 在清单或重连后重试，`release_unknown` 退出 1——检查 `worker-show` 并在不带 `--retry-request` 的情况下重试（新的请求 ID）。已结算 worker 的扫描仅释放已证明退出的。

沉默、超时或 `unverifiable` 活性不提供退出证据；已结算的 Task 仍可能有活跃或不可验证的资源。`worker-abandon` 在不杀死进程或证明退出的情况下限制分配。完整状态词汇表运行 `orca skills get orchestration --reference references/worker-teardown.md`。

## Choosing the right command

使用 `orca orchestration send` 向另一个代理发送单向消息。对于普通邮件，聊天接收完整消息及其发送者头（太大无法作为一条聊天消息的消息收到运行 `orca orchestration check` 的笔记），Orca 永不将你的文字键入终端代理的输入（它通过 `check` 读取邮件），收据意味着邮件被存储而非读取。对完成 worker 的 `dispatch:<id>` 发送可以在本地 Orca 或有 `orchestration.remote-owned-workers.v1` 的已配对服务器上启动后续 Task；收据说明哪个（Dispatch follow-up 不传 `--on`）。仅旧版已配对服务器附加以 `dispatch_inactive` 拒绝 `send`；在该拒绝时，用 `worker-start --on <server>` 开始新工作。使用 `orca terminal send` 用于 shells、开发服务器和 REPLs，永不用来给代理发消息。

当 worker 必须报告 `worker_done`、通过协调器提问并被 task ID 跟踪时使用 `orca orchestration worker-start`（或 `dispatch --inject`）。

当你想要持久的 Run 命名空间和受监督的多代理循环时使用 `orca orchestration run-create` + tasks + workers——不是已退役的 `orchestration run` 命令。

## Full guide

Command flags 随应用演变。安装后，代理应运行：

```bash
orca skills get orchestration --full
```