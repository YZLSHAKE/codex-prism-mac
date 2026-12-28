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
  <a href="README.zh-CN.md"><b>简体中文</b></a> · English　｜　
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/latest/download/Codex-Prism-Mac.zip"><b>Download for Mac ↓</b></a> ·
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases">Releases</a> ·
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/issues">Report an issue</a>
</p>

Give the ChatGPT / Codex desktop client a glass composer that catches the light as your pointer moves. Pick a quiet palette for daytime, switch to a video wallpaper at night, and glance at the top of the window to see whether a task is editing, testing or waiting for you.

An unofficial Mac port maintained by **YZLSHAKE**. Prism launches the official client without modifying its app bundle. To return to the original interface, quit and reopen the client from its own icon.

[Trailer](#trailer) · [Install](#install) · [Gallery](#gallery) · [Try it](#try-it) · [Updates](#updates) · [FAQ](#faq) · [Development](#development)

## Trailer

<p align="center">
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.mp4"><img src="docs/images/trailer.gif" width="544" alt="The composer lights up as the pointer moves, then snow falls as you type" /></a><br />
  <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.mp4"><b>▶ Download the trailer</b></a> · 00:48 · 1080p · 43 MiB · <a href="https://github.com/YZLSHAKE/codex-prism-mac/releases/download/v0.3.6/Codex-Prism-Mac.srt">Chinese and English subtitles (SRT)</a>
</p>

See the composer glow and snow fall as you type. Jump to **00:08** for the gallery, **00:16** to import an MP4, **00:23** to switch videos or **00:33** to pick your companions.

**v0.3.6 fixes black thumbnails on some MP4 imports.** If an older preview is still black, reimport the same file under **Gallery → Local** to refresh it in place. The two custom videos in the trailer are not bundled with the app.

## Install

> **Crashes when starting dictation or voice mode?** [Download the full Mac app](https://github.com/YZLSHAKE/codex-prism-mac/releases/latest/download/Codex-Prism-Mac.zip). Quit the client with ⌘Q, replace Codex Prism.app and relaunch it. v0.3.7 adds the missing microphone and other privacy descriptions to the launcher. Live UI updates cannot replace an older launcher. macOS may show Codex Prism on the permission prompt. If you previously declined, check System Settings → Privacy & Security → Microphone.

You need an **Apple Silicon Mac, macOS 13 or later, [Node.js 22+](https://nodejs.org/en/download)** and a compatible official desktop client. Keep `ChatGPT.app` or `Codex.app` in `/Applications` or `~/Applications`. Run `node -v` in Terminal to check your Node version.

1. [Download Codex-Prism-Mac.zip](https://github.com/YZLSHAKE/codex-prism-mac/releases/latest/download/Codex-Prism-Mac.zip), unzip it and drag **Codex Prism.app** to Applications.
2. Save your work and wait for active tasks to finish. Press **⌘Q** to quit ChatGPT / Codex completely. Closing a window can leave the client running.
3. Open **Codex Prism**. Press **⌥⇧P** (Option + Shift + P) to open the panel and **Esc** to close it. You can keep the launcher in your Mac Dock.

> The app is ad hoc signed and has no Apple notarization. macOS may block the first launch. Check the source and compare your download against `SHA256SUMS.txt` on the [release page](https://github.com/YZLSHAKE/codex-prism-mac/releases/latest). You can also review and run the source below.

<details>
<summary><b>Run from source or build the app yourself</b></summary>

Choose **Code → Download ZIP**, extract the archive and keep the folder intact. You can run Prism without `npm install`. Quit the official client before starting.

| Method | Steps |
| --- | --- |
| Double-click | Open `启动 Prism.command`. Close Terminal after the connection succeeds. |
| Terminal | Run `node launch.mjs` from the folder containing that file. |
| Build the app | Install Xcode Command Line Tools, run `npm run build` and extract `outputs/Codex-Prism-Mac.zip`. |

The built app still requires Node.js. If you only want the colors, open [native-themes.html](native-themes.html) from the downloaded source in a browser. Copy the theme code into the client’s appearance settings. Back up your current colors first.

</details>

## Gallery

### A different view behind your editor

Open **Gallery → Scenes** to try Aurora, Afterglow, Moonrise, Haze, Dunes or Lagoon. Choose **Prism Spectrum** for a bundled 12-second video loop. Import your own image or video and adjust dimming, blur and panel opacity separately.

<p align="center"><img src="docs/images/gallery.gif" width="800" alt="Switching between skies and landscapes in Prism Gallery" /></p>

| Glass and color | Pixel companions |
| --- | --- |
| [![Charcoal palette and glass controls](docs/images/appearance.jpg)](docs/images/appearance.jpg) | [![Companions against the Moonrise wallpaper](docs/images/companions.jpg)](docs/images/companions.jpg) |
| Choose Obsidian, Charcoal, Crystal or Alabaster. Set the refraction strength and let your wallpaper supply the accent color. | Line up one to four pets. Pick Cat, Clawd, Whale or Dragon, dress them for winter or let snow fall while you type. |
| **Video wallpaper** | **Task feedback** |
| [![Prism Spectrum video wallpaper](docs/images/spectrum.jpg)](docs/images/spectrum.jpg) | [![Live testing status in the title bar](docs/images/task.jpg)](docs/images/task.jpg) |
| Lower the frame rate while reading. Pause the video during scrolling and typing, then let it resume automatically. | See editing, testing and approval states at the top. A line of light runs around the composer when work begins or ends. |

<p align="center"><img src="docs/images/pets.gif" width="480" alt="Four winter companions reacting to typing" /></p>

*Captured with the Mac renderer in an isolated demo window. The projects, conversations and task data are examples. GIFs are sped up.*

## Try it

- **Recreate the first launch.** Under Look, choose Charcoal and Amber, set intensity to 81% and refraction to 58%, select New chat for character ripples and turn off the wallpaper.
- **Match the cover.** Select [Aurora](docs/images/gallery.jpg), enable automatic wallpaper color sampling under Look, and pick your team under Pets. Selecting an accent manually turns off sampling.
- **Save battery.** In [Motion](docs/images/motion.jpg), pause idle effects, free graphics resources when hidden and lower video FPS when idle. Lightweight Prism keeps the wallpaper, caret and pets while turning off character ripples, moving edge highlights and refraction.
- **Try task feedback.** Open Motion → Task feedback and turn on progress at the top. The preview buttons demonstrate the effects locally without sending a message or running a command.

| Keys | Action |
| --- | --- |
| ⌥⇧P | Toggle the panel |
| 1–5 | Switch tabs while focus is inside the panel and outside a text field |
| Esc | Dismiss a dialog or close the panel |

## Updates

**Wallpaper only visible in the sidebar?** v0.3.9 restores video and image wallpapers behind the conversation in newer Codex versions. Install it under **System → Live UI updates → Check for updates** to keep your existing overlay settings.

After installing UI v0.3.8 or later on launchers v0.3.4–v0.3.6, follow the full app replacement instructions. If you choose **Later**, reopen them under **System → Live UI updates → Installation steps**. The full v0.3.7 app already includes the voice fix.

From v0.3.4, use **System → Live UI updates → Check for updates** to request a stable release from this repository. Downloads start after confirmation. Prism verifies the project, version, file list and ECDSA P-256 signature before switching windows. You can **restore the previous UI once, offline**. Your settings and wallpaper library stay in place.

The UI signature covers the update package only. Launcher and background service changes require a full app download. Installations older than v0.3.4 also need a full upgrade first.

## FAQ

<details>
<summary>Why is the panel missing or the client already running?</summary>

Launch Codex Prism and press ⌥⇧P. If the client is already open, wait for your tasks to finish, press ⌘Q and start Prism again. Check your Node version, app location and `~/.codex-prism/daemon.log`. A new client layout may require a compatibility update.

</details>

<details>
<summary>How can I recover if the panel stops opening after an update?</summary>

Quit the client. Run `npm run update:reset` from the source folder to back up the update cache. If you only have the app, press ⇧⌘G in Finder, go to `~/.codex-prism` and rename `ui-update.json` to an unused backup name. Restart to use the bundled UI. Leave the other files in place to keep your settings and gallery.

</details>

<details>
<summary>Which wallpapers can I import?</summary>

Use PNG, JPEG, WebP, GIF or AVIF images up to 25 MiB each, or MP4 and WebM videos up to 50 MiB each. Video playback depends on client codec support. The local gallery holds up to 16 imports.

</details>

<details>
<summary>How do I disable or uninstall Prism?</summary>

Quit with ⌘Q and reopen the official app from its own icon. To uninstall, remove Codex Prism.app or the extracted source folder. Back up `~/.codex-prism` before removing local settings, logs or wallpaper copies. Switch back manually if you imported a native theme.

</details>

## Privacy and compatibility

The launcher checks the official client and loads scripts through a private pipe between processes, without opening a TCP debugging port. **These scripts can access the chat page.** Run only builds you trust. Checking for updates contacts GitHub. When [reporting an issue](https://github.com/YZLSHAKE/codex-prism-mac/issues), include your macOS, client and Prism versions and redact private details from logs and screenshots.

Main-window and update tests used an isolated Apple Silicon profile with macOS 26.5.2, ChatGPT.app 26.1212.32238 and Node.js 24.15.0. Other client versions, signed-in sessions and detached windows may behave differently. See the [Chinese usage guide](使用说明.md) for details.

## Development

| Location | Contents |
| --- | --- |
| `launch.mjs`, `mac/` | Startup, Swift launcher, icon and build script |
| `src/runtime/`, `assets/` | Panel, optics, pets and bundled media |
| `src/cdp/`, `src/daemon/`, `src/config/` | Private pipe, window sync and local storage |
| `src/updates/`, [tools/](tools/README.md) | Downloads, signature verification, release signing and offline recovery |
| `test/` | Node.js tests and isolated browser regressions |

```sh
npm test
npm run test:renderer
npm run build
```

The renderer suite additionally needs `playwright-core` and Chrome. Set `PRISM_PREVIOUS_DIR` to an older source directory to exercise cross-version updates. [Issues](https://github.com/YZLSHAKE/codex-prism-mac/issues) are welcome for reproducible compatibility problems and feature requests.

## Support and credits

All features are free. Star this repository or, from v0.3.5, use **System → Support the Mac port** to leave an optional tip for **YZLSHAKE**. Rolling back to v0.3.4 restores the upstream author’s sponsorship panel.

Adapted from [XiGuaOhh/codex-prism](https://github.com/XiGuaOhh/codex-prism) v0.3.3, based on [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism). This port is independent of OpenAI and the upstream authors. Licensed under [GPL-3.0-only](LICENSE). See [NOTICE](NOTICE) and [third-party credits](THIRD_PARTY_NOTICES.md).
