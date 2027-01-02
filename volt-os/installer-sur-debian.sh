#!/bin/bash
# Plan B, sans fabriquer d'ISO : transforme un Debian 13 (Xfce) déjà installé.
#   sudo bash installer-sur-debian.sh
# Avec --maj (utilisé par « volt-maj ») : applique les nouveautés sans toucher aux réglages personnels.
set -euo pipefail
mode=${1:-}
. "$(dirname "$0")/commun.sh"
[ "$(id -u)" = 0 ] || erreur "lance : sudo ./installer-sur-debian.sh"
[ "$(codename)" = trixie ] || erreur "ce script est prévu pour Debian 13 (trixie) seulement"
if [ "$mode" != --maj ]; then
  qui=${SUDO_USER:-}; [ -n "$qui" ] && [ "$qui" != root ] || erreur "lance-le depuis ta session normale, avec sudo"
  maison=$(getent passwd "$qui" | cut -d: -f6)
fi

if [ "$mode" = --maj ]; then
  titre "Copie du système, pour pouvoir revenir en arrière"
  command -v timeshift >/dev/null || { apt-get update -q && apt-get install -yq timeshift; } >/dev/null 2>&1 || true
  if ! bash "$ICI/systeme/usr/local/lib/volt/retour" copier "avant la mise à jour" && [ -t 0 ]; then
    read -rp "Continuer sans copie ? [o/N] " r; [[ $r == [oOyY]* ]] || { echo "Rien n'a été changé."; exit 1; }
  fi
fi

if [ "$mode" != --maj ]; then
titre "Sources de logiciels"
s=/root/volt-sauvegarde-$(date +%Y%m%d-%H%M%S); mkdir -p "$s"
cp -a /etc/apt/sources.list /etc/apt/sources.list.d "$s/" 2>/dev/null || true
[ -s /etc/apt/sources.list ] && mv /etc/apt/sources.list /etc/apt/sources.list.avant-volt
sources_debian /etc/apt/sources.list.d/debian.sources
fi
apt-get update

titre "Installation des logiciels"
filtrer_paquets > /tmp/paquets
! grep '^INDISPENSABLE:' /tmp/paquets || erreur "un paquet indispensable n'existe pas"
# L'installateur et le démarreur sont déjà réglés sur un système installé : on n'y touche pas
grep -vE '^(calamares|grub-|shim-|efibootmgr)' /tmp/paquets > /tmp/paquets2
xargs -a /tmp/paquets2 apt-get install -y

titre "Bureau et réglages"
tmp=$(mktemp -d); preparer_systeme "$tmp"
rm -rf "$tmp/etc/calamares" "$tmp/etc/default/keyboard"
# Seulement utile après l'installation par l'ISO : ailleurs, ces sections sont déjà déclarées
[ -e /etc/apt/sources.list.d/volt.sources ] || rm -f "$tmp/etc/apt/sources.list.d/volt.sources"
# --no-overwrite-dir : ne change jamais les droits des dossiers existants comme / ou /etc
rm -f /usr/local/lib/volt/atelier/page/lot-*.js /usr/local/lib/volt/jarvis/page/lot-*.js   # morceaux de l'ancienne version
tar -C "$tmp" -cf - . | tar -C / --no-overwrite-dir -xf -; rm -rf "$tmp"
if [ "$mode" != --maj ]; then
if [ -d "$maison/.config/xfce4" ]; then cp -a "$maison/.config/xfce4" "$s/xfce4-de-$qui"; rm -rf "$maison/.config/xfce4"; fi
install -d -o "$qui" -g "$qui" "$maison/.config"
cp -r /etc/skel/.config/xfce4 "$maison/.config/"; chown -R "$qui:$qui" "$maison/.config/xfce4"
pkill -u "$qui" xfconfd || true
fi
p=$(mktemp); cp "$ICI/personnaliser.sh" "$p"
sed -i -e "s/@NOM@/$NOM/g" -e "s/@VERSION@/$VERSION/g" "$p"; bash "$p"; rm -f "$p"
for u in $(getent passwd | awk -F: '$3 >= 1000 && $3 < 60000 { print $1 }'); do usermod -aG dialout "$u" || true; done      # parler aux cartes ESP32 et Arduino par le câble USB
update-grub || true
titre "Terminé"
[ "$mode" = --maj ] || echo "Redémarre le PC. Tes anciens réglages sont dans $s"
