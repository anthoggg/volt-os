#!/bin/bash
# Refabrique la page de l'Atelier. À lancer depuis ce dossier.
#   ./fabriquer.sh        le logiciel seulement (Node.js)
#   ./fabriquer.sh 3d     aussi la machine, les matières et la lumière (Blender en Python : pip install bpy, environ 15 minutes)
set -e; cd "$(dirname "$0")"; P=../../systeme/usr/local/lib/volt/atelier/page; py=${PYTHON:-python3}
if [ "$1" = 3d ]; then
  mkdir -p tex sortie page; $py b3d/hall.py 48; $py b3d/tourner.py sortie/hall.hdr:sortie/hall_m.hdr:1; $py b3d/matieres.py; $py b3d/fond.py
  $py b3d/sonde.py; $py b3d/tourner.py sortie/sonde.hdr:tex/sonde.hdr:1; $py b3d/export.py 80 2048; $py b3d/encoder.py
  cp tex/{alu,peint,plast,fonte,tapis,beton,fond}.webp tex/sonde.hdr page/*.webp sortie/poste.bin $P/
fi
[ -d node_modules ] || npm install --no-audit --no-fund
cp src/index.html src/style.css $P/; npx esbuild src/app.js --bundle --minify --legal-comments=eof --format=esm --outfile=$P/app.js
