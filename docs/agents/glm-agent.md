# 在 Orca ADE 中使用 GLM-5.2

Source: https://orca.dev/docs/agents/glm-agent

GLM-5.2 通过你已使用的代理 harness 在 Orca 中工作。在 Claude Code、OpenCode、Cline、Kilo Code、Roo Code、Droid、OpenClaw 或其他 CLI 代理中配置 GLM-5.2，然后从 Orca 的选择器启动该代理。

Orca 提供隔离的 worktree、终端面板、浏览器标签页、审查流程和会话管理。你的 [Z.ai CodePlan 订阅](https://z.ai/subscribe)和代理配置提供模型访问。

> **前提条件：** 你需要一个活跃的 [Z.ai CodePlan 订阅](https://z.ai/subscribe)，带有 GLM Coding Plan 访问权限，才能在代理 harness 中配置 GLM-5.2。OpenAI 兼容的 harness 还需要 Z.ai API key。Orca 不包含或转售 GLM 访问。

> **来源：** 本页记录与 Orca 测试过的 GLM-5.2 配置。Z.ai 的[模型指南](https://docs.z.ai/devpack/latest-model)可能列出更新的模型；替换前请在那里验证模型名称、上下文限制和 harness 兼容性。

## Claude Code

Claude Code 从 `~/.claude/settings.json` 读取模型覆盖。要在 Orca 中使用 GLM-5.2：

1. 打开 `~/.claude/settings.json`。
2. 添加或更新下面的 `env` 块。
3. 重启 Orca 中的 Claude Code 会话以加载新环境。
4. 在 Claude Code 内运行 `/status` 确认活跃模型。

```json
{
  "env": {
    "CLAUDE_CODE_AUTO_COMPACT_WINDOW": "1000000",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-4.5-air",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-5.2[1m]",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-5.2[1m]"
  }
}
```

当你想要 GLM-5.2 的 1M 上下文变体时使用 `[1m]` 后缀，并将 `CLAUDE_CODE_AUTO_COMPACT_WINDOW` 保持设为 `1000000`，使 Claude Code 的压缩窗口匹配该上下文大小。如果 Claude Code 说 `[1m]` 模型不存在，更新 Claude Code 并重试。

对于编程任务，Z.ai 建议将 Claude Code effort 通过 `/effort` 设为 `max`。Claude Code 较低的 effort 设置映射到 GLM-5.2 high effort，而 `xhigh`、`max` 和 `ultracode` 映射到 GLM-5.2 max effort。

## OpenCode、Cline、Kilo Code、Roo Code 和 Droid

对于暴露 OpenAI 兼容提供商的代理 harness：

1. 在 Orca 内或外打开 harness 设置。
2. 选择 OpenAI 兼容提供商选项，或 harness 有 Z.ai 提供商选项时选择它。
3. 将 base URL 设为 `https://api.z.ai/api/coding/paas/v4`。
4. 添加你的 Z.ai API key。
5. 将自定义模型名称设为 `glm-5.2`。
6. 如果 harness 暴露该字段，将上下文窗口大小设为 `1000000`。
7. 禁用图片支持，除非 harness 专门为此提供商路径记录了图片支持。

保存后，从 Orca 的代理选择器启动 harness。Orca 将在选定的 worktree 中运行相同的已配置 CLI。

## OpenClaw

如果 OpenClaw 无法直接从其提供商模型列表中选择 GLM-5.2，在 `~/.openclaw/openclaw.json` 中手动添加模型。

将 `glm-5.2` 添加到 `models.providers.zai.models`：

```json
{
  "id": "glm-5.2",
  "name": "GLM-5.2",
  "reasoning": true,
  "input": ["text"],
  "cost": {
    "input": 0,
    "output": 0,
    "cacheRead": 0,
    "cacheWrite": 0
  },
  "contextWindow": 1000000,
  "maxTokens": 131072
}
```

然后设置默认主模型：

```json
{
  "model": {
    "primary": "zai/glm-5.2",
    "fallbacks": ["zai/glm-4.7"]
  }
}
```

并在 `agents.defaults.models` 下添加模型：

```json
{
  "models": {
    "zai/glm-5.2": { "alias": "GLM" },
    "zai/glm-4.7": {}
  }
}
```

重启 OpenClaw gateway：

```bash
openclaw gateway restart
```

然后从 Orca 启动 OpenClaw 或在 Orca 终端中运行 `openclaw tui` 确认 GLM-5.2 已活跃。

关键规则很简单：在 harness 存储提供商/模型设置的地方配置 GLM-5.2，然后让 Orca 在正确的 worktree 中启动该 harness。