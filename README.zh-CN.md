<p align="center">
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.mp4"><img src="docs/images/cover.jpg" width="100%" alt="Codex Prism for macOS · Apple Silicon" /></a>
</p>

<h1 align="center">Codex Prism for macOS</h1>

<p align="center">
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/YZLSHAKE/codex-prism-mac?style=flat-square&color=7966DE&label=release" /></a>
  <img alt="macOS 13 or later, Apple Silicon" src="https://img.shields.io/badge/macOS_13%2B-Apple_Silicon-252936?style=flat-square" />
  <a href="https://nodejs.org/en/download"><img alt="Node.js 22 or later" src="https://img.shields.io/badge/Node.js-22%2B-2B836C?style=flat-square" /></a>
  <a href="LICENSE"><img alt="GPL-3.0-only" src="https://img.shields.io/badge/license-GPL--3.0--only-4879C9?style=flat-square" /></a>
</p>

<p align="center">
  <b>简体中文</b> · <a href="README.md">English</a>　｜　
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/latest/download/Codex-Prism-Mac.zip"><b>下载 Mac 应用 ↓</b></a> ·
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases">版本记录</a> ·
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/issues">反馈问题</a>
</p>

在 Mac 上打开熟悉的 ChatGPT / Codex 桌面客户端，让玻璃输入框的边光跟着指针走。白天可以用低对比的暖白，晚上换上动态壁纸，让强调色从画面里取色。任务跑到哪一步，抬头看窗口顶部就知道。

这是由 **YZLSHAKE** 维护的非官方移植版。独立启动器不改写官方应用包。想用回原界面，完全退出后从官方图标启动即可。

[宣传片](#宣传片) · [安装](#安装) · [界面预览](#界面预览) · [使用技巧](#使用技巧) · [更新与回退](#更新与回退) · [常见问题](#常见问题) · [开发与测试](#开发与测试)

## 宣传片

<p align="center">
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.mp4"><img src="docs/images/trailer.gif" width="544" alt="指针划过输入框时边缘亮起，打字时雪花跟随光标飘落" /></a><br />
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.mp4"><b>▶ 下载完整宣传片</b></a> · 00:48 · 1080p · 43 MiB · <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.srt">中英文字幕 (SRT)</a>
</p>

从输入框边光和打字落雪开始，**00:08** 打开壁纸面板，**00:16** 导入自己的 MP4，**00:23** 在本地图库切换，**00:33** 给像素伙伴编队。

**v0.3.6 修复了部分 MP4 缩略图全黑的问题。** 若旧缩略图仍然是黑色，在「壁纸 → 本地」重新导入同一份原视频即可刷新，无需先删除。演示中的两段自选视频不随应用分发。

## 安装

> **听写或语音模式闪退？** 请[下载完整 Mac 应用](https://github.com/YZLSHAKE/codex-prism-mac/releases/latest/download/Codex-Prism-Mac.zip)，按 ⌘Q 完全退出客户端，替换旧的 Codex Prism.app 后重新启动。v0.3.7 在启动器中补齐了麦克风等用途说明，界面热更新无法修复旧启动器。macOS 可能以 Codex Prism 的名义请求权限，请按需选择。若此前拒绝了麦克风访问，可在「系统设置 → 隐私与安全性 → 麦克风」中检查对应应用。

需要 **Apple Silicon Mac、macOS 13 或更高版本、[Node.js 22 或更高版本](https://nodejs.org/zh-cn/download)**，以及兼容的官方桌面客户端。将 `ChatGPT.app` 或 `Codex.app` 放在 `/Applications` 或 `~/Applications`。可在终端运行 `node -v` 查看版本。

1. [下载 Codex-Prism-Mac.zip](https://github.com/YZLSHAKE/codex-prism-mac/releases/latest/download/Codex-Prism-Mac.zip)，解压后将 **Codex Prism.app** 拖入“应用程序”。
2. 保存工作，等当前任务结束，按 **⌘Q** 完全退出 ChatGPT / Codex。只关闭窗口可能仍会保留进程。
3. 打开 **Codex Prism**，按 **⌥⇧P**（Option + Shift + P）打开右侧面板。按 **Esc** 收起。以后可以直接从程序坞启动它。

> 应用使用本机临时签名，未经 Apple 公证，首次打开可能被 macOS 拦截。请先确认来源，可对照[发布页](https://github.com/YZLSHAKE/codex-prism-mac/releases/latest)的 `SHA256SUMS.txt` 核对下载文件。也可以阅读源码后按下面的方式启动。

<details>
<summary><b>从源码运行，或自己构建 .app</b></summary>

在仓库选择 **Code → Download ZIP**，解压后保留完整目录。运行 Prism 无需执行 `npm install`。先完全退出官方客户端，再选择一种方式。

| 方式 | 操作 |
| --- | --- |
| 双击启动 | 双击 `启动 Prism.command`。看到连接成功提示后即可关闭终端。 |
| 终端启动 | 在含 `launch.mjs` 的目录运行 `node launch.mjs`。 |
| 构建应用 | 安装 Xcode 命令行工具，运行 `npm run build`，解压 `outputs/Codex-Prism-Mac.zip`。 |

构建后的应用仍需 Node.js。仅想换配色时，用浏览器打开源码里的 [native-themes.html](native-themes.html)，复制主题码并在客户端外观设置中导入。导入前请备份原配色。

</details>

## 界面预览

### 把极光放到输入框后面

打开 **壁纸 → 精选**，在极光湾、晚霞、月海、雾岚、暖沙和碧湖之间切换。选择 **极光流光** 可播放随包提供的 12 秒循环视频。喜欢自己的素材？导入一张图片或一段视频，再分别调整遮罩、模糊和面板透明度。

<p align="center"><img src="docs/images/gallery.gif" width="800" alt="壁纸面板中切换极光、晚霞、月海和碧湖的演示" /></p>

| 玻璃与配色 | 像素伙伴 |
| --- | --- |
| [![暖炭主题与折射强度](docs/images/appearance.jpg)](docs/images/appearance.jpg) | [![月海壁纸与桌宠编队](docs/images/companions.jpg)](docs/images/companions.jpg) |
| 黑曜、暖炭、冷晶、暖白四套主题。调节边光和折射，也能跟随壁纸取色。 | 在紫猫、Clawd、蓝鲸和小龙中挑选 1 到 4 位伙伴，安排顺序、换冬装，或打开打字落雪。 |
| **动态壁纸** | **任务状态** |
| [![极光流光视频壁纸](docs/images/spectrum.jpg)](docs/images/spectrum.jpg) | [![窗口顶部显示正在测试](docs/images/task.jpg)](docs/images/task.jpg) |
| 阅读时可以降低视频帧率。滚动或打字时暂停，停下来再接着播放。 | 窗口顶部显示编辑、测试、等待确认等状态。任务开始或完成时，输入框边缘会划过一道光。 |

<p align="center"><img src="docs/images/pets.gif" width="480" alt="四只穿着冬装的像素伙伴和打字落雪" /></p>

*预览取自 Mac 版渲染代码在隔离演示窗口中的运行画面。项目、对话和任务为示例，动图经过加速。*

## 使用技巧

- **复现暖炭配色**　进入「外观」，选暖炭和琥珀。光效强度调到 81%，折射强度调到 58%，字符波纹选择「新对话」，关闭壁纸。这也是全新配置的初始外观。
- **复现封面**　打开[极光湾](docs/images/gallery.jpg)，在「外观」启用「壁纸智能取色」，在「伙伴」选好阵容。手动指定强调色会关闭自动取色。
- **节省电量**　在[动效](docs/images/motion.jpg)里开启最小化深度休眠、空闲时暂停装饰和阅读时降低视频帧率。轻量模式会保留壁纸、光标与桌宠，关闭波纹、动态边光和折射。
- **只看任务提示**　在「动效 → 任务反馈」打开顶部任务进度。预览按钮只演示动效，不会发消息或运行命令。

| 快捷键 | 功能 |
| --- | --- |
| ⌥⇧P | 打开或收起面板 |
| 1 – 5 | 焦点在面板内且未在文本框输入时切换页签 |
| Esc | 关闭当前弹窗或收起面板 |

## 更新与回退

**壁纸只在侧栏可见？** v0.3.9 修复了新版 Codex 聊天区遮住视频和图片壁纸的问题。通过「系统 → 界面热更新 → 检查更新」安装即可，原有遮罩设置会保留。

v0.3.4 至 v0.3.6 用户安装 v0.3.8 或更高版本的界面更新后，会看到完整应用的替换步骤。若选择「稍后」，可在「系统 → 界面热更新 → 查看安装步骤」重新打开。v0.3.7 的完整应用已含语音修复。

从 v0.3.4 起，在 **系统 → 界面热更新 → 检查更新** 手动查询本仓库的 GitHub 正式版。确认安装后才下载。Prism 验证项目、版本、文件清单与 ECDSA P-256 签名，再切换所有窗口。切换成功后可在同一位置**离线回退一次**，设置和壁纸图库保留。

界面签名只覆盖更新包。启动器和后台服务需要下载完整应用升级。早于 v0.3.4 的安装也需要先整包更新。

## 常见问题

<details>
<summary>打开后没看到面板，或提示客户端已运行？</summary>

确认从 Codex Prism 图标启动，按 ⌥⇧P。若客户端已在运行，请等任务完成后按 ⌘Q 退出，再启动 Prism。检查 Node 版本、客户端位置和 `~/.codex-prism/daemon.log`。官方客户端更改窗口结构后可能需要新版适配。

</details>

<details>
<summary>更新后面板打不开，怎样恢复？</summary>

完全退出客户端。从源码根目录运行 `npm run update:reset`，它会备份更新缓存。仅安装了应用时，在访达按 ⇧⌘G 进入 `~/.codex-prism`，把 `ui-update.json` 改为未使用的备份名。再次启动将使用内置界面。保留其他文件即可保留配置和图库。

</details>

<details>
<summary>能导入哪些壁纸？</summary>

支持 PNG、JPEG、WebP、GIF 和 AVIF，单张上限 25 MiB。视频支持 MP4 和 WebM，单个上限 50 MiB，实际播放取决于客户端解码能力。本地图库最多保存 16 项。

</details>

<details>
<summary>如何停用或卸载？</summary>

按 ⌘Q 退出，改从官方图标启动。卸载时移除 Codex Prism.app 或解压出的源码目录。设置、日志和壁纸副本位于 `~/.codex-prism`，删除前请先备份。手动导入的原生主题需要在客户端中自行切回。

</details>

## 隐私与兼容性

启动器校验官方客户端，通过父子进程的私有调试管道加载界面脚本，不开放 TCP 调试端口。**脚本能够访问聊天页面内容**，请只使用可信来源的版本。检查更新会访问 GitHub。提交 [Issue](https://github.com/YZLSHAKE/codex-prism-mac/issues) 时请写明 macOS、客户端和 Prism 版本，移除截图与日志中的私人内容。

已在 Apple Silicon、macOS 26.5.2、ChatGPT.app 26.1212.32238 和 Node.js 24.15.0 的隔离配置上验证主窗口及更新回退。其他客户端版本、已登录场景和分离窗口的表现可能不同。更多细节见[使用说明](使用说明.md)。

## 开发与测试

| 目录 | 用途 |
| --- | --- |
| `launch.mjs`、`mac/` | 启动流程、Swift 启动器、图标及打包 |
| `src/runtime/`、`assets/` | 设置面板、光效、桌宠和内置媒体 |
| `src/cdp/`、`src/daemon/`、`src/config/` | 私有管道、窗口同步与本地存储 |
| `src/updates/`、[tools/](tools/README.md) | 更新下载、验签、维护者签名工具和离线恢复 |
| `test/` | Node.js 测试和隔离浏览器回归测试 |

```sh
npm test
npm run test:renderer
npm run build
```

浏览器测试额外需要 `playwright-core` 和 Chrome。设置 `PRISM_PREVIOUS_DIR` 指向旧版源码可测试跨版本升级。欢迎在 [Issues](https://github.com/YZLSHAKE/codex-prism-mac/issues) 提交可复现的适配问题和功能建议。

## 支持与致谢

所有功能免费。可以给本仓库点 Star，或在 v0.3.5 起的「系统 → 支持 Mac 版开发」中自愿赞助维护者 **YZLSHAKE**。回退至 v0.3.4 会恢复上游作者的赞助入口。

本项目基于 [XiGuaOhh/codex-prism](https://github.com/XiGuaOhh/codex-prism) v0.3.3 移植，原作是 [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)。未获 OpenAI 或上游作者背书。按 [GPL-3.0-only](LICENSE) 发布，详见 [NOTICE](NOTICE) 和 [第三方署名](THIRD_PARTY_NOTICES.md)。
