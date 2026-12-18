#!/usr/bin/env bash
# Usage: tools/build-standalone-preview.sh pages/05a-research-building-stronger-return.html
# Renders a standalone page body (no advertise template) with Bootstrap 3 and the legacy market_solution.css,
# $public to the CDN, tokens blanked, loadPopup stubbed, media-cdn 2026 images swapped to ../images until uploaded.
set -e
dir="$(cd "$(dirname "$0")/.." && pwd)"
src="$1"; name="$(basename "$src" .html)"
out="$dir/preview/$name.preview.html"
{
  echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
  echo "<title>Preview $name</title>"
  echo '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/3.4.1/css/bootstrap.min.css">'
  echo '<link rel="stylesheet" href="https://public-cdn.hr.com/remoteimages/website-images/2022_siteupdate/market_solution/css/market_solution.css">'
  echo '<style>body{margin:0;background:#fff;font-family:Roboto,Arial,sans-serif}</style>'
  echo '<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script></head><body>'
  echo '<script>function loadPopup(id){alert("CMS lead form popup: "+id)}</script>'
  sed -e 's#\$public#https://public-cdn.hr.com#g' -e 's#\$designAttribute:[A-Za-z0-9_]*##g' -e 's#\$vendorLeadForm##g' \
      -e 's#https://media-cdn.hr.com/2026/\(adv-[a-z-]*\.\(jpg\|png\)\)#../images/\1#g' "$dir/$src"
  echo '</body></html>'
} > "$out"
echo "$out"
