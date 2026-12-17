// Codex Prism · macOS launcher · GPL-3.0-only
import AppKit

func alert(_ message: String, client: NSRunningApplication? = nil) -> Never {
    NSApplication.shared.setActivationPolicy(.accessory)
    NSApp.activate(ignoringOtherApps: true)
    let dialog = NSAlert()
    dialog.messageText = "Codex Prism"
    dialog.informativeText = message
    if let image = Bundle.main.url(forResource: "Prism", withExtension: "icns") {
        dialog.icon = NSImage(contentsOf: image)
    }
    if let client {
        dialog.addButton(withTitle: "返回当前窗口")
        dialog.addButton(withTitle: "取消")
        if dialog.runModal() == .alertFirstButtonReturn { client.activate(options: []) }
    } else {
        dialog.addButton(withTitle: "好")
        dialog.runModal()
    }
    exit(1)
}

if let client = NSRunningApplication.runningApplications(withBundleIdentifier: "com.openai.codex").first {
    alert("ChatGPT / Codex 已经在运行。若面板已启用，按 ⌥⇧P 即可打开。\n\n若从原图标启动，请等任务结束后按 ⌘Q 完全退出，再打开 Codex Prism。", client: client)
}
let task = Process()
let output = Pipe()
task.executableURL = URL(fileURLWithPath: "/bin/zsh")
task.arguments = ["-f", Bundle.main.resourceURL!.appendingPathComponent("Prism/启动 Prism.command").path]
task.standardOutput = FileHandle.nullDevice
task.standardError = output
task.standardInput = FileHandle.nullDevice
do { try task.run() } catch { alert("无法运行 Prism 启动器。\n" + error.localizedDescription) }
let data = output.fileHandleForReading.readDataToEndOfFile()
task.waitUntilExit()
if task.terminationStatus != 0 {
    let reason = String(decoding: data, as: UTF8.self).trimmingCharacters(in: .whitespacesAndNewlines)
    alert(reason.isEmpty ? "启动失败，请查看 ~/.codex-prism/daemon.log。" : String(reason.prefix(450)))
}
NSRunningApplication.runningApplications(withBundleIdentifier: "com.openai.codex").first?.activate(options: [])
