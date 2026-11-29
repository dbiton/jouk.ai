#!/bin/sh
# Compiles each logo sheet (*.tex) to a PDF and a PNG preview.
# Needs tectonic (brew install tectonic); the PNG step uses macOS's sips.
set -eu
cd "$(dirname "$0")"
for tex in *.tex; do
  name="${tex%.tex}"
  tectonic "$tex"
  sips -s format png "$name.pdf" --out "$name.png" >/dev/null
  echo "Wrote logo/$name.pdf and logo/$name.png"
done

# the chosen logo also becomes the site's SVG files (needs npm install)
mkdir -p ../public
node export-svg.mjs
