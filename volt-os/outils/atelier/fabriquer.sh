#!/bin/bash
# Refabrique la page de l'Atelier. À lancer depuis ce dossier.
#   ./fabriquer.sh          le logiciel seulement (Node.js)
#   ./fabriquer.sh 3d       aussi le poste 01, les matières et la lumière (Blender en Python : pip install bpy, environ 15 minutes)
#   ./fabriquer.sh pieces   aussi les pièces et le hall de « Ma machine » (après « 3d », environ 30 minutes)
set -e; cd "$(dirname "$0")"; P=../../systeme/usr/local/lib/volt/atelier/page; py=${PYTHON:-python3}; mkdir -p tex sortie page
if [ "$1" = 3d ]; then
  $py b3d/hall.py 48; $py b3d/tourner.py sortie/hall.hdr:sortie/hall_m.hdr:1; $py b3d/matieres.py; $py b3d/fond.py
  $py b3d/sonde.py; $py b3d/tourner.py sortie/sonde.hdr:tex/sonde.hdr:1; $py b3d/export.py 80 2048; $py b3d/encoder.py
  cp tex/{alu,peint,plast,fonte,tapis,beton,fond}.webp tex/sonde.hdr page/*.webp sortie/poste.bin $P/
fi
if [ "$1" = pieces ]; then
  $py b3d/tourner.py sortie/hall.hdr:tex/hall.hdr:1; $py b3d/export_pieces.py 48; $py b3d/export_pieces.py 48 --vignettes; $py b3d/vignettes.py; $py b3d/hall_export.py 320; $py b3d/hall_ecrire.py
  cp tex/hall.hdr tex/sol.webp sortie/pieces.bin page/hall.bin page/vignettes.webp $P/
fi
[ -d node_modules ] || npm install --no-audit --no-fund
rm -f $P/lot-*.js; cp src/index.html src/style.css $P/; npx esbuild src/app.js --bundle --splitting --minify --legal-comments=eof --format=esm --outdir=$P --chunk-names=lot-[hash]
