#!/bin/bash
# Refabrique le grand écran de Jarvis (Node.js). À lancer depuis ce dossier.
#   Pour l'essayer sans voix : cd ../../systeme/usr/local/lib/volt/jarvis && python3 ecran.py --essai, puis ouvrir l'adresse affichée
set -e; cd "$(dirname "$0")"; P=../../systeme/usr/local/lib/volt/jarvis/page; mkdir -p "$P"
[ -d node_modules ] || npm install --no-audit --no-fund
rm -f ../../systeme/usr/local/lib/volt/jarvis/page/lot-*.js; cp src/index.html src/style.css "$P/"
npx esbuild src/app.js --bundle --splitting --minify --legal-comments=none --format=esm --target=firefox128 --outdir="$P" --chunk-names=lot-[hash]
