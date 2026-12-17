# Codex Prism for macOS

[English](README.md) · 简体中文

为 Apple Silicon Mac 上的 ChatGPT / Codex 桌面客户端添加玻璃光效、主题配色、图片与视频壁纸、任务状态栏和像素桌宠。这个实验版通过独立启动器加载界面，不修改原应用包。

## 安装与启动

准备一台 Apple Silicon Mac，安装 [Node.js 22 或更高版本](https://nodejs.org/zh-cn/download) 和兼容的官方客户端。将 `ChatGPT.app` 或 `Codex.app` 放在 `/Applications` 或 `~/Applications`。

在本仓库点击 **Code → Download ZIP**，解压并保留整个文件夹。等任务结束后按 **⌘Q** 完全退出客户端，再选择以下一种方式。运行时无需执行 `npm install`。

| 方式 | 操作 |
| --- | --- |
| 双击启动 | 在解压后的文件夹中双击 `启动 Prism.command`。终端提示连接成功后即可关闭终端。 |
| 终端启动 | 在包含 `launch.mjs` 的仓库根目录打开终端，运行 `node launch.mjs`。 |
| 构建独立应用 | 先安装 Xcode 命令行工具，在仓库根目录运行 `npm run build`。解压 `outputs/Codex-Prism-Mac.zip`，把 `Codex Prism.app` 拖到“应用程序”，以后从它启动。 |

想把启动器固定到程序坞，推荐构建独立应用。构建出的应用仍需 Node.js，只使用本地临时签名，未经 Apple 公证。当前未发布 Homebrew 安装包或一键安装脚本。

按 **⌥⇧P** 打开面板，按 **Esc** 收起。要恢复原版，按 **⌘Q** 退出，再从原来的应用图标启动。配置、壁纸副本和日志保存在 `~/.codex-prism`。

## 界面更新与回退

按 **⌥⇧P → 系统 → 界面热更新 → 检查更新**。只有主动检查时才会查询 Mac 仓库的 GitHub 正式版。确认后下载并验证发布签名，再切换所有窗口。更新成功后可在同一位置离线回退一次，设置和图库保留。

首次使用此功能需安装 0.3.4 或更高版本。启动器和后台程序仍需用完整安装包升级。如果面板打不开，完全退出客户端后在源码根目录运行 `npm run update:reset`，再从 Prism 启动。该命令会备份更新缓存并恢复内置界面。

## 仓库内容

| 路径 | 用途 |
| --- | --- |
| `启动 Prism.command`、`launch.mjs` | 查找 Node.js、检查客户端并启动 Prism |
| `src/` | 主题、动效、桌宠、窗口通信和配置管理 |
| `mac/` | Swift 启动器、图标源码和应用打包脚本 |
| `assets/` | 内置视频壁纸与预览图 |
| `native-themes.html` | 离线配色工具。只想换颜色时，用浏览器打开并复制主题码即可 |
| `tools/` | 维护者签名工具和离线恢复命令 |
| `test/` | 单元测试和模拟界面测试 |

Prism 通过私有调试管道加载脚本，能访问聊天界面内容，请只运行可信源码。详见[使用说明](使用说明.md)。

## 许可与致谢

本项目是 [XiGuaOhh/codex-prism](https://github.com/XiGuaOhh/codex-prism) v0.3.3 的非官方 macOS 移植版，原作来自 [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)。未获 OpenAI 或上游作者背书。自 v0.3.5 起，面板中的赞助码用于支持 Mac 版维护者 YZLSHAKE，Star 链接指向本仓库。所有功能免费，赞助自愿。回退至 v0.3.4 会恢复上游作者的赞助入口。

采用 [GPL-3.0-only](LICENSE)。修改记录与第三方署名见 [NOTICE](NOTICE) 和 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
