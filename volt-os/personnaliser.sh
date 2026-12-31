#!/bin/bash
# Applique la personnalisation @NOM@. S'exécute en administrateur :
#  - pendant la fabrication de l'ISO, à l'intérieur du futur système
#  - ou sur un Debian 13 déjà installé (voir installer-sur-debian.sh)
set -u
echo "== Personnalisation @NOM@"
essaie() { "$@" || echo "   (ignoré : $*)"; }

# --- Français partout
sed -i 's/^# *\(fr_FR.UTF-8 UTF-8\)/\1/' /etc/locale.gen
grep -q '^fr_FR.UTF-8 UTF-8' /etc/locale.gen || echo 'fr_FR.UTF-8 UTF-8' >> /etc/locale.gen
locale-gen
update-locale LANG=fr_FR.UTF-8 LANGUAGE=fr_FR:fr
ln -sf /usr/share/zoneinfo/Europe/Paris /etc/localtime
echo Europe/Paris > /etc/timezone

# --- Nom du système. ID reste « debian » : Steam, distrobox et les pilotes en ont besoin.
if [ ! -e /usr/lib/os-release.debian ]; then
  dpkg-divert --quiet --local --no-rename --divert /usr/lib/os-release.debian --add /usr/lib/os-release
  cp /usr/lib/os-release /usr/lib/os-release.debian
fi
if [ -e /usr/lib/os-release.debian ]; then
  sed -e 's/^PRETTY_NAME=.*/PRETTY_NAME="@NOM@ @VERSION@ (Debian 13)"/' /usr/lib/os-release.debian > /usr/lib/os-release
fi

# live-build remplace le lien /etc/os-release par un vrai fichier : il faut le changer aussi
if [ -f /etc/os-release ] && [ ! -L /etc/os-release ]; then
  sed -i -e 's/^PRETTY_NAME=.*/PRETTY_NAME="@NOM@ @VERSION@ (Debian 13)"/' /etc/os-release
fi

# --- Fond d'écran et logo de démarrage
if [ -d /usr/share/images/desktop-base ]; then
  essaie update-alternatives --install /usr/share/images/desktop-base/desktop-background desktop-background /usr/share/volt/fond.png 200
  essaie update-alternatives --set desktop-background /usr/share/volt/fond.png
fi
if [ -d /usr/share/plymouth/themes/spinner ]; then
  cp /usr/share/volt/logo.png /usr/share/plymouth/themes/spinner/watermark.png
  essaie plymouth-set-default-theme spinner
fi
command -v gtk-update-icon-cache >/dev/null && essaie gtk-update-icon-cache -q -f /usr/share/icons/hicolor
command -v update-desktop-database >/dev/null && essaie update-desktop-database -q

# --- Sécurité : pare-feu actif dès le premier démarrage
if [ -f /etc/ufw/ufw.conf ]; then
  sed -i 's/^ENABLED=.*/ENABLED=yes/' /etc/ufw/ufw.conf
  essaie systemctl enable ufw
fi
essaie systemctl enable NetworkManager
essaie systemctl enable unattended-upgrades

# --- Heure : réglée par Internet. À côté de Windows, l'horloge du PC reste à l'heure locale, comme il l'attend.
essaie systemctl enable systemd-timesyncd
if [ -d /run/systemd/system ] && [ -d /boot/efi/EFI/Microsoft ]; then
  systemctl start systemd-timesyncd
  for i in $(seq 20); do [ "$(timedatectl show -p NTPSynchronized --value)" = yes ] && break; sleep 2; done
  if [ "$(timedatectl show -p NTPSynchronized --value)" = yes ]; then essaie timedatectl set-local-rtc 1
  else echo "   Heure pas encore réglée par Internet : relance volt-maj plus tard"; fi
fi

# --- Légèreté : la logithèque ne reste pas en mémoire quand elle est fermée
for f in /etc/xdg/autostart/org.gnome.Software.desktop /etc/xdg/autostart/gnome-software-service.desktop; do
  [ -f "$f" ] && ! grep -q '^Hidden=true' "$f" && sed -i '/^\[Desktop Entry\]/a Hidden=true' "$f"
done
for service in NetworkManager-wait-online smartmontools cups-browsed ModemManager; do
  systemctl disable "$service" >/dev/null 2>&1 || true   # inutiles au quotidien ; cups-browsed a déjà eu des failles graves
done

# --- Logithèque : ajoute Flathub (adresse et clé viennent de flathub.org)
if command -v flatpak >/dev/null; then
  essaie flatpak remote-add --system --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
fi

# --- Nom affiché par l'installateur
for f in /etc/calamares/branding/*/branding.desc; do
  [ -f "$f" ] && sed -i -e 's/^\( *productName:\).*/\1 "@NOM@"/' -e 's/^\( *shortProductName:\).*/\1 "@NOM@"/' \
    -e 's/^\( *versionedName:\).*/\1 "@NOM@ @VERSION@"/' -e 's/^\( *shortVersionedName:\).*/\1 "@NOM@ @VERSION@"/' "$f"
done
f=/usr/share/applications/calamares-install-debian.desktop
if [ -f "$f" ]; then sed -i -e '/^Name\[fr\]/d' -e 's/^Name=.*/Name=Installer @NOM@/' -e 's/^Comment=.*/Comment=Installe le système sur ce PC/' "$f"; fi
echo "== Personnalisation terminée"
exit 0
