#!/usr/bin/env bash
# Renders og/card.html -> site/og.png (1200x630 link-preview image) with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --window-size=1200,630 --virtual-time-budget=5000 \
  --screenshot="$PWD/site/og.png" "file://$PWD/og/card.html" 2>/dev/null
echo "wrote site/og.png"
