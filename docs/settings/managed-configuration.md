# Managed Configuration (MDM)

Source: https://orca.dev/docs/managed-configuration

默认情况下，Orca 是 local-first 且登录是可选的。管理员可以通过 MDM（Jamf Pro、Kandji、Microsoft Intune、Fleet、Group Policy 或 Linux `/etc`）可选地部署只读的 OS 级托管配置来禁用遥测或要求使用已批准的组织登录。

未托管的机器不受影响并保持 Orca 的默认 local-first 行为。

## Policy locations

| Platform    | Location                                                                                       |
| ----------- | ---------------------------------------------------------------------------------------------- |
| **macOS**   | `/Library/Managed Preferences/com.stablyai.orca.plist`（preference domain `com.stablyai.orca`） |
| **Windows** | `HKEY_LOCAL_MACHINE\SOFTWARE\Policies\StablyAI\Orca`                                           |
| **Linux**   | `/etc/orca/managed-policy.json`（owned by `root:root`，mode `0644`，无 symlinks）               |

## Configuration keys

| Key                 | Type                                 | Default                            | Behavior                                                                                                  |
| ------------------- | ------------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `requireSignIn`     | Boolean（或 DWORD `1`）               | `allowedOrgIds` 设置时为 `true`    | 要求在使用 Orca Desktop、`orcad` 或 `orca` CLI 之前使用已批准的组织登录。                                  |
| `allowedOrgIds`     | `string[]` 或逗号分隔字符串           | _可选_                             | 将登录和组织切换限制到特定组织 ID（`org_...`）。                                                           |
| `ssoDomainHint`     | Hostname string                      | _可选_                             | 在登录期间作为 `domain_hint` 传递以直接路由到你的身份提供商。                                              |
| `offlineGraceHours` | Integer（`1`–`720`）                  | `72`                               | 已登录设备在需要在线刷新之前可以离线继续工作的小时数。                                                     |
| `disableTelemetry`  | Boolean（或 DWORD `1`）               | `false`                            | 无论本地设置如何强制关闭桌面遥测。可独立使用或与 `requireSignIn` 一起使用。                                |

Key names 不区分大小写匹配（`RequireSignIn` 和 `requireSignIn` 都被接受）。

## Security model

- **Fail-closed：** 如果 OS 托管策略存在但格式错误、symlinked 或不可读，Orca 以策略错误锁定而非回退到未托管模式。
- **Endpoint pinning：** 在带有活跃托管策略的打包构建中，`ORCA_CLOUD_*` 环境覆盖被忽略。
- **Full-surface gating：** 不合规期间，Orca 阻塞工作区 shell、直接 PTY IPC 和非认证 `orcad` / CLI RPCs。

## Deploying with Orca Cloud

使用 Orca Cloud 的团队可以从 **Orca Cloud Console → Settings → Enterprise → Device management (MDM)** 下载预填充的 macOS `.mobileconfig` profiles、Windows `Orca.admx` / `Orca.adml` templates、`.reg` 文件和 Linux `managed-policy.json` configs——以及逐步的 Jamf、Kandji、Intune、Group Policy 和验证说明。