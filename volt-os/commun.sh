# Fonctions partagées par construire.sh et installer-sur-debian.sh
ICI=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
. "$ICI/reglages.conf"
titre() { printf '\n\033[1;36m=== %s\033[0m\n' "$*"; }
erreur() { printf '\n\033[1;31mERREUR : %s\033[0m\n' "$*" >&2; exit 1; }

codename() { (. /etc/os-release; echo "${VERSION_CODENAME:-}"); } # sous-shell : os-release écraserait VERSION

sources_debian() { # chemin du fichier à écrire
  local cle=/usr/share/keyrings/debian-archive-keyring.gpg
  [ -e "$cle" ] || cle=${cle%.gpg}.pgp
  cat > "$1" <<FIN
Types: deb
URIs: http://deb.debian.org/debian
Suites: trixie trixie-updates
Components: main contrib non-free non-free-firmware
Signed-By: $cle

Types: deb
URIs: http://security.debian.org/debian-security
Suites: trixie-security
Components: main contrib non-free non-free-firmware
Signed-By: $cle
FIN
}

# Garde les paquets qui existent. S'arrête s'il manque un paquet indispensable.
filtrer_paquets() { # sortie : un paquet par ligne
  local l nom requis
  while read -r l; do
    l=${l%%#*}; l=${l//[[:space:]]/}; [ -n "$l" ] || continue
    requis=; [ "${l:0:1}" = '!' ] && requis=1
    nom=${l#!}
    if [ -n "$(apt-cache show "$nom" 2>/dev/null)" ]; then echo "$nom"
    elif [ -n "$requis" ]; then echo "INDISPENSABLE:$nom"
    else echo "   paquet introuvable, ignoré : $nom" >&2; fi
  done < "$ICI/paquets.txt"
}

# Copie le système dans un dossier et y met le nom choisi
preparer_systeme() { # dossier de destination
  python3 "$ICI/tuto/generer.py" "$ICI/systeme/usr/share/volt/tuto"
  mkdir -p "$1"; cp -a "$ICI/systeme/." "$1/"
  chown -R root:root "$1"
  # Un passage par Windows ou le site de GitHub fait perdre les droits : on les remet
  chmod -R u=rwX,go=rX "$1"; chmod 755 "$1"/usr/local/bin/* "$1"/usr/local/lib/volt/*
  nommer "$1"
}
nommer() { # remplace @NOM@ et @VERSION@ dans les fichiers texte
  grep -rlIE '@NOM@|@VERSION@|@DEPOT@' "$1" | while read -r f; do
    sed -i -e "s/@NOM@/$NOM/g" -e "s/@VERSION@/$VERSION/g" -e "s|@DEPOT@|$DEPOT|g" "$f"
  done || true
}
