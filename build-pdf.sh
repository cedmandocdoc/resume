#!/usr/bin/env bash
# Renders Resume.md -> Resume.pdf via marked (md->html) and headless Chrome.
set -euo pipefail
cd "$(dirname "$0")"

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
BODY="$(npx -y marked --gfm --breaks < Resume.md)"

cat > Resume.html <<HTML
<!doctype html>
<html><head><meta charset="utf-8"><title>Cedrick Mandocdoc — Resume</title>
<style>
  @page { size: Letter; margin: 0.35in 0.5in; }
  html { font-size: 9.3pt; }
  body { font-family: -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif; color: #111; line-height: 1.25; margin: 0; }
  h1 { font-size: 20pt; margin: 0 0 2pt; letter-spacing: -0.01em; }
  h1 + p { margin: 0 0 5pt; line-height: 1.35; }
  h1 + p strong:first-child { font-size: 11.5pt; }
  h1 + p + p { margin: 0 0 2pt; color: #333; }
  h2 { font-size: 9.6pt; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1.2px solid #222; padding-bottom: 1.5pt; margin: 7.5pt 0 3.5pt; }
  h3 { font-size: 10.2pt; margin: 5.5pt 0 0.5pt; }
  h3 + p { margin: 0 0 2pt; }
  h4 { font-size: 9.6pt; margin: 4pt 0 0.5pt; }
  h4 + p { margin: 0 0 1.5pt; }
  p { margin: 0 0 3pt; }
  ul { margin: 1pt 0 3pt; padding-left: 13pt; }
  li { margin: 0 0 1.2pt; }
  em { color: #444; }
  a { color: #111; text-decoration: none; }
  hr { display: none; }
  h2, h3, h4, h3 + p, h4 + p { page-break-after: avoid; break-after: avoid; }
  li, h3 + p, h4 + p { page-break-inside: avoid; break-inside: avoid; }
</style></head><body>
$BODY
</body></html>
HTML

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/Resume.pdf" "file://$PWD/Resume.html" 2>/dev/null
rm Resume.html
echo "wrote Resume.pdf"
