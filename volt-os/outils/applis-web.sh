#!/bin/bash
# Transforme des pages web en applications Debian : une icône, une entrée de menu, et une copie qui marche sans Internet.
# applis-web.sh liste.tsv pages icones sortie.deb
#   liste.tsv : code<TAB>Nom<TAB>à quoi ça sert<TAB>lien en ligne (facultatif)
#   pages/<code>/index.html et icones/<code>.svg
set -euo pipefail
[ $# -eq 4 ] || { sed -n '2,6p' "$0"; exit 2; }
liste=$1 pages=$2 icones=$3 sortie=$4; r=$(mktemp -d); trap 'rm -rf "$r"' EXIT; chmod 755 "$r"
mkdir -p "$r"/{DEBIAN,opt/mes-applis,usr/bin,usr/share/applications,usr/share/icons/hicolor/scalable/apps,usr/share/desktop-directories,etc/xdg/menus/applications-merged}

cat > "$r/usr/bin/mon-appli" <<'L'
#!/bin/bash
# mon-appli <code> [--sans-internet] : la version en ligne quand il y a Internet, sinon la copie du PC
code=${1//[^a-z0-9-]/}; d=/opt/mes-applis/$code; page=file://$d/index.html
[ -n "$code" ] && [ -f "$d/index.html" ] || { ls /opt/mes-applis; exit 1; }
if [ "${2:-}" != --sans-internet ] && [ -s "$d/lien" ]; then
  lien=$(cat "$d/lien"); site=$(cut -d/ -f1-3 <<< "$lien")
  if curl -s -o /dev/null --max-time 5 "$site/robots.txt"; then page=$lien
  else notify-send -i "mes-applis-$code" "Pas d'Internet" "La copie du PC s'ouvre. Ce que tu y fais reste sur ce PC." 2>/dev/null || true; fi
fi
for n in firefox-esr firefox; do command -v "$n" >/dev/null && exec "$n" --new-window "$page"; done
exec xdg-open "$page"
L
chmod 755 "$r/usr/bin/mon-appli"

while IFS=$'\t' read -r code nom role lien; do
  [ -n "$code" ] || continue
  cp -r "$pages/$code" "$r/opt/mes-applis/$code"
  [ -z "${lien:-}" ] || echo "$lien" > "$r/opt/mes-applis/$code/lien"
  cp "$icones/$code.svg" "$r/usr/share/icons/hicolor/scalable/apps/mes-applis-$code.svg"
  { printf '[Desktop Entry]\nType=Application\nName=%s\nComment=%s\nExec=mon-appli %s\nIcon=mes-applis-%s\nTerminal=false\nCategories=X-MesApplis;\nStartupNotify=false\n' "$nom" "$role" "$code" "$code"
    [ -z "${lien:-}" ] || printf 'Actions=SansInternet;\n\n[Desktop Action SansInternet]\nName=Ouvrir la copie du PC (sans Internet)\nExec=mon-appli %s --sans-internet\n' "$code"
  } > "$r/usr/share/applications/mes-applis-$code.desktop"
done < "$liste"

printf '[Desktop Entry]\nType=Directory\nName=Mes applis\nIcon=applications-games\n' > "$r/usr/share/desktop-directories/mes-applis.directory"
cat > "$r/etc/xdg/menus/applications-merged/mes-applis.menu" <<'M'
<!DOCTYPE Menu PUBLIC "-//freedesktop//DTD Menu 1.0//EN" "http://www.freedesktop.org/standards/menu-spec/1.0/menu.dtd">
<Menu>
  <Name>Applications</Name>
  <Menu>
    <Name>MesApplis</Name>
    <Directory>mes-applis.directory</Directory>
    <Include><Category>X-MesApplis</Category></Include>
  </Menu>
</Menu>
M
echo /etc/xdg/menus/applications-merged/mes-applis.menu > "$r/DEBIAN/conffiles"
cat > "$r/DEBIAN/control" <<C
Package: mes-applis
Version: ${VERSION:-$(date +%Y.%m.%d)}
Section: misc
Priority: optional
Architecture: all
Depends: curl
Recommends: firefox-esr | firefox, libnotify-bin
Installed-Size: $(du -sk "$r/opt" | cut -f1)
Maintainer: ${AUTEUR:-moi <moi@localhost>}
Description: Mes applis
 $(cut -f2 "$liste" | paste -sd, | sed 's/,/, /g').
C
find "$r" -type d -exec chmod 755 {} + ; find "$r" -type f ! -path '*/usr/bin/*' -exec chmod 644 {} +
dpkg-deb --root-owner-group -Zxz --build "$r" "$sortie" >/dev/null
echo "$sortie : $(du -h "$sortie" | cut -f1)"
