# Mac 界面发布

普通用户只需在面板检查更新。以下命令供维护者在可信源码目录中使用，要求 Node.js 22+ 和 Xcode 命令行工具。

- `src/updates/publisher.pub` 是客户端内置的 P-256 公钥。私钥保存在发布者的 macOS 钥匙串，标签为 `Codex Prism Mac UI Publisher`。不要把私钥放入仓库、安装包或 CI。请保护发布账户和钥匙串。更换或丢失密钥需重新分发包含新公钥的完整安装包。
- 仅首次建立独立项目且尚无公钥时运行 `npm run update:init`。它会查找对应钥匙串项目，缺失时新建，拒绝覆盖已有公钥。当前项目已初始化。派生项目应独立设置仓库、资产名、密钥标签和公钥。
- 每次发布先检查变更，将 `package.json` 和 `mac/Info.plist` 中的版本同步为递增的三段数字，递增构建号。运行 `npm test`、`npm run test:renderer` 和 `npm run build`。浏览器测试需要 `playwright-core` 和 Chrome。
- 在发布机运行 `npm run update:pack`。它读取 `UI_PARTS` 清单中的 JS 和 CSS，验证两张赞助码的 SHA-256 并将其嵌入 `dock-views.js`，用钥匙串执行 ECDSA P-256 / SHA-256 签名，再用内置公钥验签、检查语法并写入 `outputs/v版本号/codex-prism-mac-ui.json`。同名文件不会覆盖。命令不上传文件。
- 测试完成后，GitHub 正式 Release 的标签应为 `v版本号`。上传同一版本的完整包、对应源码和上述原名 JSON 文件。已发版的文件不要替换。若变更依赖新版后台或内置资源，仅发布完整包和源码，并在后续界面包中更新协议号，防止旧后台加载不兼容的脚本。
- 更新只处理版本更高的界面包。发布前用隔离配置检查安装、重新启动、离线回退和损坏包拒绝。此签名仅覆盖界面更新内容，完整应用仍使用本机临时签名。
