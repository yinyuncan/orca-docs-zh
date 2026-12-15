# 浏览器配置文件

Source: https://orca.dev/docs/browser/profiles

Browser-use profiles 让你以特定的身份运行 Orca 浏览器——已登录的用户或特定的 cookie jar。当代理需要登录、复现会话特定的 bug 或模拟多个用户时很有用。

## 创建配置文件

1. 打开 [Settings → Browser → Profiles](/docs/settings/reference)。
2. 点击 **Add profile**，给它一个名称。
3. 可选地用 cookies 和 viewport 大小种子化它。

## 浏览器身份

浏览器 user agent 是应用范围的选择，因为文档和 web workers 必须呈现一个连贯的身份。打开 **Settings → Browser → Browser identity** 在 cleaned identity 和 Electron 原生身份之间选择。更改在重启 Orca 后生效。

**Native** 是默认值。它保留 Electron 的身份（不含 Orca token），Cloudflare 的安全检查、Google 登录和 WhatsApp Web 接受它。少数站点拒绝 Electron，所以 Orca 做例外：Microsoft Teams 接收不含 Electron token 的 user agent，Chase、Coupang、Danawa 和 SSG 上的标签页接收 cleaned identity（除非标签页使用移动设备预设）。

**Cleaned** 从 user agent 中移除 Orca 和 Electron tokens，留下 Chrome 形状的身份。它不会使嵌入浏览器与 Chrome 完全相同，Cloudflare 的全页安全检查可能在此模式中循环。Google 登录主机仍看到 Electron 自己的身份，因为 Google 拒绝声称是 Chrome 或其他浏览器的浏览器登录。如果你之前选择了模式，Orca 保留你的选择。

## Cookie 导入和 Google 登录

从 Chrome、Edge 或 Vivaldi（或从 cookie 文件）导入 cookies 到配置文件，从 Settings 或浏览器工具栏。Orca 仅为导入中包含的域替换已有 cookies，所以同一配置文件中不相关站点的登录保持完好。部分设备绑定的 Google cookies 被排除；如果 Google 登录没有延续过来，在你导入 cookies 的主机和配置文件上直接在 Orca 中登录。

从浏览器导入时，选择全部站点、当前站点或选定的站点。在登录页上，Orca 可能提供从另一个浏览器导入该站点的新登录；接受导入会导入该站点并重载页面。从 **Settings → Browser** 或页面的 **⋯** 菜单刷新之前导入的站点。Chrome、Brave 和 Vivaldi 的 cookie 导入在受支持的 Linux 桌面上也可用。

如果 Google 登录卡在旧账户上，打开 **Settings → Browser → Session & Cookies**，选择主机和活跃配置文件，选择 **Clear Google cookies…**。确认以从该配置文件中退出 Google 登录；其他站点的 cookies 保留。较旧的远程主机可能不支持此操作。

Settings › Browser 中的 **Clear cookies…** 在你确认后移除选定主机活跃配置文件中的每个 cookie，从该配置文件中的每个站点退出登录。对于配对 Orca 服务器它清除该配置文件的两个存储：此计算机用于其页面的和服务器自己的（流式传输页面使用的）。对于 SSH 主机它清除此计算机为该主机页面保留的存储。其他配置文件和主机保留其 cookies。

在 Windows 上，Orca 使用 Windows Hello 进行平台 passkeys、安全密钥和手机 QR passkeys。在 macOS 和 Linux 上，操作系统 passkeys（Touch ID 和 iCloud Keychain）在 Orca 的浏览器中不直接可用。当页面等待一个时，Orca 显示 banner 以便你取消回到另一种登录方式或在默认浏览器中打开页面。外部 USB FIDO 安全密钥直接工作，当密钥提供多个可发现账户时，Orca 打开账户选择器而非静默取消登录。你也可以在 Settings 中启用扩展后使用密码管理器扩展（如 1Password 或 Bitwarden）的 passkeys。

## 使用配置文件

从浏览器工具栏选择配置文件。该面板中的所有标签页使用它直到你切换。代理驱动的浏览器命令继承活跃配置文件。

在项目设置中，选择 **Browser profile** 为该项目的新标签页使用配置文件。项目选择覆盖应用范围的配置文件范围；显式的 `orca tab create --profile` 覆盖两者。选择 **Browser setting** 重新继承应用范围。**Phone-created** 和无头 `orca serve` 标签页不应用此项目选择。

## 隔离

每个配置文件有自己的存储分区——cookies、local storage、cache。配置文件不会互相泄漏。