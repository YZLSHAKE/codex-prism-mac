#!/bin/zsh -f
# GPL-3.0-only · macOS · 2026-12-17
cd "${0:A:h}" || exit 1
unset NODE_OPTIONS NODE_PATH
typeset -aU candidates
candidates=(/opt/homebrew/bin/node /usr/local/bin/node
  /opt/homebrew/opt/node@{24,22}/bin/node /usr/local/opt/node@{24,22}/bin/node
  "$HOME"/.nvm/versions/node/v*/bin/node(NOn) "$HOME"/.volta/bin/node)
for dir in "${path[@]}"; do
  [[ "$dir" == /* ]] && candidates+=("$dir/node")
done
for exe in "${candidates[@]}"; do
  [[ -f "$exe" && -x "$exe" ]] || continue
  version=$("$exe" --version 2>/dev/null) || continue
  [[ "$version" == v<22->.<->.<-> ]] && exec "$exe" launch.mjs
done
echo '没有找到可用的 Node.js 22 或更新版本。请从 nodejs.org 安装 LTS 版本后重试。' >&2
exit 1
