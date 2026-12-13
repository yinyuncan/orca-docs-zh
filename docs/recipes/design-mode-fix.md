# 用 Design Mode 修复 UI bug

Source: https://orca.dev/docs/recipes/design-mode-fix

Design Mode 将"那个按钮看起来不对" → "fixed commit" 循环压缩到一分钟以内。

## Steps

1. 打开 worktree 的浏览器面板。导航到有 bug 的页面。
1. 开启 [Design Mode](/docs/browser/design-mode)。
1. 点击损坏的元素。它作为富附件落入代理聊天。
1. 输入你想修复的内容："this padding is too tight, increase to match the cards above."
1. 代理编辑源文件。Hot reload 刷新浏览器。
1. 再次点击元素验证——如果仍不对，重复。
1. 对了之后 commit。

## Why it's fast

没有截图、没有 DOM 搜索、没有选择器复制。代理获得 HTML、computed CSS 和你指向的确切元素的裁剪图像——与人类审查者想要的相同上下文。