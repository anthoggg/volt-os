# Fabrique : les sources

La page de la Fabrique (pièces 3D, carte à programmer, projets). Il faut `three` et `esbuild` :

    npm install three esbuild
    npx esbuild src/app.js --bundle --minify --format=esm --target=firefox115 --outfile=page/app.js

Les images des modules viennent de `outils/atelier/b3d/carte_images.py` (Blender en Python).
La carte simulée est dans `systeme/usr/local/lib/volt/fabrique/carte/lanceur.py`.
Les lettres gravées sur les pièces viennent de Noto Sans Bold (licence SIL OFL 1.1).
