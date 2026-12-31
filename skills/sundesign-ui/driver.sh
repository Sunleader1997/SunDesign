#!/usr/bin/env bash
# SunDesign UI — 截图 / 验证驱动（无头浏览器，零依赖）
#
# 用法（相对仓库根，或安装后的 .codebuddy/skills/sundesign-ui/）：
#   driver.sh shot  [out.png]              # 演示页首屏（终值态，1280x1300）
#   driver.sh full  [out.png]              # 演示页整页（终值态，1280x5600）
#   driver.sh modal [out.png]              # 错误弹窗展开态（1280x900）
#   driver.sh collapse [out.png]           # 头部滚动收起态（1280x900）
#   driver.sh page <file-or-url> <out.png> [height]   # 截任意页面（验证你自己的 UI）
#
# 环境变量：
#   SUNDESIGN_BROWSER  指定浏览器可执行文件（默认自动探测 Edge/Chrome/Chromium）
#
# 说明：终值截图一律带 --force-prefers-reduced-motion，
# 避免无头模式下 IntersectionObserver 延迟导致数值停在 0（见 SKILL.md Gotchas）。
set -euo pipefail

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEMO="$SKILL_DIR/demo/index.html"

find_browser() {
  if [ -n "${SUNDESIGN_BROWSER:-}" ]; then echo "$SUNDESIGN_BROWSER"; return; fi
  local candidates=(
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    "msedge" "google-chrome" "chromium" "chromium-browser" "chrome"
  )
  for c in "${candidates[@]}"; do
    if command -v "$c" >/dev/null 2>&1 || [ -x "$c" ]; then echo "$c"; return; fi
  done
  echo "ERROR: 未找到浏览器，用 SUNDESIGN_BROWSER=/path/to/browser 指定" >&2
  exit 1
}

shoot() { # shoot <url> <out.png> <width> <height> [额外浏览器参数...]
  local url="$1" out="$2" w="$3" h="$4"; shift 4
  "$BROWSER" --headless --disable-gpu --no-sandbox --hide-scrollbars \
    --force-prefers-reduced-motion "$@" \
    --screenshot="$out" --window-size="${w},${h}" "$url" 2>/dev/null | true
  if [ ! -s "$out" ]; then echo "ERROR: 截图失败 -> $out" >&2; exit 1; fi
  echo "OK $out ($(wc -c < "$out" | tr -d ' ') bytes)"
}

BROWSER="$(find_browser)"
MODE="${1:-shot}"

case "$MODE" in
  shot)
    OUT="${2:-/tmp/sundesign-shot.png}"
    shoot "file://$DEMO" "$OUT" 1280 1300
    ;;
  full)
    OUT="${2:-/tmp/sundesign-full.png}"
    shoot "file://$DEMO" "$OUT" 1280 5600
    ;;
  modal)
    OUT="${2:-/tmp/sundesign-modal.png}"
    TMP="$SKILL_DIR/demo/.tmp-modal-open.html"
    # 临时把错误弹窗置为 is-open，截完即删（不污染工作区）
    sed 's/class="modal" id="modal-danger"/class="modal is-open" id="modal-danger"/' \
      "$DEMO" > "$TMP"
    shoot "file://$TMP" "$OUT" 1280 900
    rm -f "$TMP"
    ;;
  collapse)
    OUT="${2:-/tmp/sundesign-collapse.png}"
    TMP="$SKILL_DIR/demo/.tmp-collapse.html"
    # 临时注入滚动脚本触发头部收起，截完即删（不污染工作区）。
    # 不用 --virtual-time-budget：虚拟时钟下收起高度会被截成 0（见 SKILL.md Gotchas）
    sed 's|</body>|<script>window.addEventListener("load",function(){var c=document.querySelector(".app-content");if(c){c.scrollTop=320;c.dispatchEvent(new Event("scroll"));}});</script></body>|' \
      "$DEMO" > "$TMP"
    shoot "file://$TMP" "$OUT" 1280 900
    rm -f "$TMP"
    ;;
  page)
    SRC="${2:?用法: driver.sh page <file-or-url> <out.png> [height]}"
    OUT="${3:?缺 out.png}"
    H="${4:-1200}"
    case "$SRC" in
      http://*|https://*|file://*) URL="$SRC" ;;
      *) URL="file://$(cd "$(dirname "$SRC")" && pwd)/$(basename "$SRC")" ;;
    esac
    shoot "$URL" "$OUT" 1280 "$H"
    ;;
  *)
    echo "用法: driver.sh shot|full|modal|collapse|page ..." >&2
    exit 1
    ;;
esac
