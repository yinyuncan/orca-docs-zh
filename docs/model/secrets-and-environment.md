# 环境变量与密钥

Source: https://orca.dev/docs/model/secrets-and-environment

在 **Project Settings → Secrets & environment** 中为项目配置非秘密环境变量和按主机的密钥。

每当 worktree 终端、代理、钩子或 bot 启动时，Orca 在执行主机上解析项目的环境变量和密钥，直接注入到子进程环境中——永远不会将密钥值写入磁盘上的 `.env` 文件。

## 环境变量

普通的非秘密 `KEY=VALUE` 对（如 `APP_ENV`、`LOG_LEVEL` 或 staging URL）存储在项目配置中，作为默认值注入到终端、代理和钩子中。显式的按命令覆盖优先。

- 点击 **+ Add variable** 内联添加对（在键字段中按 `Enter` 跳到值，再按 `Enter` 保存并开始下一个对）。
- 点击任何值就地编辑。
- 将 `.env` 块直接粘贴到空状态或键输入中，或点击 **Import .env** 从文件批量导入。

## 密钥

密钥名称可以在 **Project Settings → Secrets & environment** 或 [`orca.yaml`](/docs/model/orca-yaml) 的 `secrets:` 下声明。密钥值按主机绑定（例如 **This device** 或配对的远程主机），在终端或代理启动时本地解析。

### 密钥源

| 源                      | 本地解析方式                                                                                                                                                                                                            | 值存储位置                                                                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Value (This device)** | 在进程生成前从本地主机保险库在内存中解密。                                                                                                                                                                                  | 通过 OS keychain / Electron `safeStorage` 加密在你的机器上。永远不会写入 `orca.yaml` 或同步到其他主机。                                  |
| **AWS Secrets Manager** | 使用你已登录的本地 `aws` CLI（带项目区域和可选 `--profile`）运行 `aws secretsmanager get-secret-value`。如果指定了 JSON key，Orca 从 secret JSON 中提取该字段。                                                              | AWS Secrets Manager（Orca 中不存储长期 AWS 密钥）。                                                                                     |
| **1Password**           | 使用你已登录的本地 1Password CLI（`op`）和可选 `--account` 运行 `op read --no-newline op://vault/item/field`。                                                                                                             | 1Password（Orca 中不存储静态 token 或密钥值）。                                                                                         |

### 缓存、超时和就绪检查

- 外部密钥查找（AWS Secrets Manager 和 1Password）在内存中短暂缓存，并受 3.5 秒生成超时限制，使离线或缓慢的 CLI 不会阻塞终端启动。
- 点击 **Secrets** 标题中的 **Check** 在选定主机上运行全新的端到端解析。每个密钥显示 **Ready** 或 **Failed**，行下方显示确切的 CLI 错误。
- 如果项目在多个主机上配置（例如 **This device** 和配对的远程主机），使用 **Check** 旁边的主机选择器独立查看和绑定每个主机的值。

## 密钥提供商

在 **Secret providers** 下按项目一次性设置外部管理器：

- **AWS Secrets Manager** — 设置默认区域和可选的本地 `aws` CLI profile。
- **1Password** — 设置可选的默认 vault（用于预填 `op://<vault>/` 引用）和可选的本地 CLI 账户。在任一提供商对话框中使用 **Verify CLI connection** 复制本地 CLI 验证命令（`aws sts get-caller-identity` 或 `op whoami`）。