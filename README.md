# Codex Prism for macOS

English · [简体中文](README.zh-CN.md)

Add glass effects, color themes, image and video wallpapers, a task status bar, and pixel companions to the ChatGPT / Codex desktop client on Apple Silicon. This experimental port uses a separate launcher and leaves the original app bundle unchanged.

## Install and launch

You need an Apple Silicon Mac, [Node.js 22 or later](https://nodejs.org/en/download), and a compatible official client. Keep `ChatGPT.app` or `Codex.app` in `/Applications` or `~/Applications`.

Select **Code → Download ZIP** in this repository. Extract the archive and keep the folder intact. Once your tasks finish, quit the client with **⌘Q**, then choose one method below. You can run Prism without `npm install`.

| Method | Steps |
| --- | --- |
| Double-click | Open `启动 Prism.command` in the extracted folder. Close Terminal once it confirms the connection. |
| Terminal | Open Terminal in the repository root, alongside `launch.mjs`, and run `node launch.mjs`. |
| Build a Mac app | Install Xcode Command Line Tools and run `npm run build` in the repository root. Extract `outputs/Codex-Prism-Mac.zip`, drag `Codex Prism.app` to Applications, and launch it from there. |

Build the Mac app if you want a launcher in your Dock. It still requires Node.js and uses an ad hoc signature for local use. It has not been notarized by Apple. No Homebrew formula or one-click installer is available yet.

Press **Option + Shift + P** to open the panel and **Esc** to close it. To return to the original interface, quit with **⌘Q** and reopen the official app from its own icon. Settings, wallpaper copies, and logs live in `~/.codex-prism`.

## UI updates and rollback

Press **Option + Shift + P → System → Live UI updates → Check for updates**. Prism contacts the Mac repository’s GitHub Releases feed only on request. After confirmation it downloads the UI package, verifies the publisher signature, and switches all windows. You can restore the previous UI once, offline, from the same panel. Settings and wallpapers stay in place.

Install version 0.3.4 or later to get the updater. Launcher and service upgrades require a full installation. If the panel stops opening, quit the client and run `npm run update:reset` from the source directory. This backs up the update cache. Start Prism again to use the bundled interface.

## Repository contents

| Path | Purpose |
| --- | --- |
| `启动 Prism.command`, `launch.mjs` | Locate Node.js, verify the client, and start Prism |
| `src/` | Themes, effects, companions, window communication, and settings |
| `mac/` | Swift launcher, icon source, and build script |
| `assets/` | Bundled video wallpapers and preview |
| `native-themes.html` | Offline palette picker. Open it in a browser to copy a theme code without running Prism |
| `tools/` | Maintainer signing tools and offline recovery command |
| `test/` | Unit tests and simulated desktop UI tests |

Prism loads scripts through a private debugging pipe. These scripts can access chat content on the page. Run only code you trust. See the [usage guide in Chinese](使用说明.md).

## License and credits

This unofficial macOS port is based on [XiGuaOhh/codex-prism](https://github.com/XiGuaOhh/codex-prism) v0.3.3, derived from [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism). OpenAI and the upstream authors do not endorse this port. Starting with v0.3.5, optional tips support YZLSHAKE’s work on the Mac port and the Star link points to this repository. All features are free. Rolling back to v0.3.4 restores the upstream author’s sponsorship panel.

Licensed under [GPL-3.0-only](LICENSE). See [NOTICE](NOTICE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for modifications and credits.
