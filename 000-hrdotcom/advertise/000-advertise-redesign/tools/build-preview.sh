#!/usr/bin/env bash
# Usage: tools/build-preview.sh pages/01-advertise-hub.html
# Renders a page body inside the 2026 template, the way the CMS does: the page replaces $desc_long,
# CMS tokens are blanked, $public points at the live CDN, jQuery is loaded and loadPopup is stubbed.
# Supports #goal=<id> on the preview URL to click a goal on load.
set -e
dir="$(cd "$(dirname "$0")/.." && pwd)"
src="$1"; name="$(basename "$src" .html)"
tpl="$dir/template/000-template-Advertise_2026.html"
out="$dir/preview/$name.preview.html"
{
  echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
  echo "<title>Preview $name</title><style>body{margin:0;background:#fff;font-family:Roboto,Arial,sans-serif}</style>"
  echo '<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script></head><body>'
  echo '<script>function loadPopup(id){alert("CMS lead form popup: "+id)}</script>'
  awk -v page="$src" '/\$desc_long/ { while ((getline line < page) > 0) print line; next } { print }' "$tpl" \
    | sed -e 's#\$public#https://public-cdn.hr.com#g' -e 's#\$designAttribute:[A-Za-z0-9_]*##g' -e 's#\$storyToolBar##g' -e 's#\$vendorLeadForm##g'
  echo '<script>window.addEventListener("load",function(){var m=location.hash.match(/goal=([a-z]+)/);if(m){var b=document.querySelector("[data-goal="+m[1]+"]");if(b)b.click();}})</script></body></html>'
} > "$out"
echo "$out"
