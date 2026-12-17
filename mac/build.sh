#!/bin/bash
# Codex Prism macOS · GPL-3.0-only
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p work outputs
build=$(mktemp -d "$PWD/work/build-XXXXXX")
app="$build/Codex Prism.app"
resources="$app/Contents/Resources"
mkdir -p "$app/Contents/MacOS" "$resources/Prism" "$resources/Source" "$build/Prism.iconset"
cp mac/Info.plist "$app/Contents/"
cp mac/*.swift mac/build.sh "$resources/Source/"
cp -R assets src README.md README.zh-CN.md LICENSE NOTICE THIRD_PARTY_NOTICES.md package.json launch.mjs '启动 Prism.command' "$resources/Prism/"
export SWIFT_MODULE_CACHE_PATH="$PWD/work/swift-cache"
swiftc -module-cache-path "$SWIFT_MODULE_CACHE_PATH" -O -target arm64-apple-macos13.0 mac/Launcher.swift -o "$app/Contents/MacOS/PrismLauncher"
(cd "$build" && swift -module-cache-path "$SWIFT_MODULE_CACHE_PATH" "$OLDPWD/mac/Icon.swift" && iconutil -c icns Prism.iconset -o "$resources/Prism.icns")
plutil -lint "$app/Contents/Info.plist"
codesign --force --sign - "$app"
codesign --verify --strict "$app"
ditto -c -k --norsrc --keepParent "$app" "$build/Codex-Prism-Mac.zip"
mv "$build/Codex-Prism-Mac.zip" outputs/
echo "$app"
