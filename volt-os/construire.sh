#!/bin/bash
# Fabrique l'image ISO, dans un conteneur Debian 13. GitHub le fait tout seul (voir LISEZMOI).
# Sur n'importe quel Linux avec docker ou podman : sudo ./construire.sh
set -euo pipefail
. "$(dirname "$0")/commun.sh"
[ "$(id -u)" = 0 ] || erreur "lance : sudo ./construire.sh"
if [ ! -e /.dockerenv ] && [ ! -e /run/.containerenv ]; then
  # Jamais directement sur ton système : tout se passe dans un conteneur jetable
  moteur=$(command -v docker || command -v podman) || erreur "installe docker ou podman, ou passe par GitHub (voir LISEZMOI)"
  exec "$moteur" run --rm --privileged -v "$ICI:/projet" -w /projet docker.io/library/debian:trixie bash ./construire.sh
fi
[ "$(codename)" = trixie ] || erreur "le conteneur doit être Debian 13 (trixie)"
[[ $CODE =~ ^[a-z][a-z0-9-]*$ ]] || erreur "CODE doit être en minuscules, sans accent ni espace"
[[ $NOM =~ ^[[:alnum:]\ ._-]+$ ]] || erreur "NOM ne peut contenir que des lettres, chiffres, espaces, points et tirets"

export DEBIAN_FRONTEND=noninteractive
titre "Outils de fabrication"
sources_debian /etc/apt/sources.list.d/debian.sources; rm -f /etc/apt/sources.list
apt-get update
apt-get install -y --no-install-recommends live-build debootstrap python3 apt-utils ca-certificates xz-utils cpio

T="$ICI/travail"; rm -rf "$T"; mkdir -p "$T" "$ICI/sortie"; cd "$T"

titre "Réglages de l'image"
lb config \
  --distribution trixie --architecture amd64 \
  --archive-areas "main contrib non-free non-free-firmware" \
  --mirror-bootstrap http://deb.debian.org/debian/ --mirror-binary http://deb.debian.org/debian/ \
  --security true --updates true \
  --debian-installer none \
  --firmware-chroot false --firmware-binary false \
  --memtest none --checksums sha256 --cache-packages false --apt-recommends true \
  --bootappend-live "boot=live components quiet splash username=$SESSION_ESSAI user-fullname=$CODE hostname=$CODE locales=fr_FR.UTF-8 keyboard-layouts=fr timezone=Europe/Paris" \
  --bootappend-live-failsafe "boot=live components username=$SESSION_ESSAI user-fullname=$CODE hostname=$CODE locales=fr_FR.UTF-8 keyboard-layouts=fr timezone=Europe/Paris nomodeset" \
  --iso-application "$NOM" --iso-publisher "$NOM" --iso-volume "${CODE^^}_${VERSION}" \
  --image-name "$CODE"

titre "Vérification des paquets"
filtrer_paquets > /tmp/paquets
if grep -q '^INDISPENSABLE:' /tmp/paquets; then
  sed -n 's/^INDISPENSABLE:/   manque : /p' /tmp/paquets; erreur "un paquet indispensable n'existe pas"
fi
cp /tmp/paquets config/package-lists/volt.list.chroot
echo "$(wc -l < /tmp/paquets) paquets retenus"

titre "Fichiers du système"
inclus=config/includes.chroot_after_packages; [ -d "$inclus" ] || inclus=config/includes.chroot
preparer_systeme "$inclus"
mkdir -p config/hooks/normal
cp "$ICI/personnaliser.sh" config/hooks/normal/9000-volt.hook.chroot
nommer config/hooks/normal; chmod +x config/hooks/normal/9000-volt.hook.chroot

# Chaque PC doit créer sa propre clé de signature : jamais de clé commune dans une ISO publique
printf '#!/bin/sh\nrm -f /var/lib/dkms/mok.*\n# Serveur de mail installé par ricochet, inutile ici\napt-get purge -y exim4-base exim4-config exim4-daemon-light || true\nexit 0\n' > config/hooks/normal/9010-cles.hook.chroot
chmod +x config/hooks/normal/9010-cles.hook.chroot

titre "Menu de démarrage"
# On ne fournit que les fichiers modifiés : live-build les pose par-dessus les siens
B=/usr/share/live/build/bootloaders
mkdir -p config/bootloaders/isolinux config/bootloaders/grub-pc
sed 's/^timeout .*/timeout 100/' "$B/isolinux/isolinux.cfg" > config/bootloaders/isolinux/isolinux.cfg   # 10 secondes
{ cat "$B/grub-pc/config.cfg"; printf '\nset timeout=10\nset timeout_style=menu\n'; } > config/bootloaders/grub-pc/config.cfg
cp "$ICI/images/demarrage.svg" config/bootloaders/splash.svg

titre "Démarreurs fournis hors connexion à l'installateur"
# L'installateur les cherche sur la clé USB : on y place un petit dépôt de paquets.
R=config/includes.binary; mkdir -p "$R/pool/main" "$R/dists/trixie/main/binary-amd64"
chown _apt "$R/pool/main" 2>/dev/null || true
for p in grub-efi grub-pc grub-pc-bin grub-efi-amd64 grub-efi-amd64-bin grub-efi-amd64-signed grub-efi-amd64-unsigned grub-common \
         grub2-common shim-signed shim-signed-common shim-unsigned shim-helpers-amd64-signed efibootmgr mokutil os-prober \
         cryptsetup cryptsetup-bin cryptsetup-initramfs keyutils; do
  (cd "$R/pool/main" && apt-get download "$p" >/dev/null 2>&1) || echo "   ignoré : $p"
done
(cd "$R"
 apt-ftparchive packages pool > dists/trixie/main/binary-amd64/Packages
 gzip -9k dists/trixie/main/binary-amd64/Packages
 apt-ftparchive -o APT::FTPArchive::Release::Origin="$NOM" -o APT::FTPArchive::Release::Suite=stable \
   -o APT::FTPArchive::Release::Codename=trixie -o APT::FTPArchive::Release::Components=main \
   -o APT::FTPArchive::Release::Architectures=amd64 release dists/trixie > /tmp/Release
 mv /tmp/Release dists/trixie/Release)
echo "$(ls "$R/pool/main" | wc -l) paquets sur la clé"

titre "Fabrication (environ une heure)"
lb build 2>&1 | tee "$ICI/sortie/journal.txt"

iso=$(find . -maxdepth 1 -name '*.iso' | head -1)
[ -n "$iso" ] || erreur "aucune image produite. Les dernières lignes de sortie/journal.txt disent pourquoi."
mv "$iso" "$ICI/sortie/$CODE-$VERSION.iso"
cd "$ICI/sortie"; sha256sum "$CODE-$VERSION.iso" > "$CODE-$VERSION.iso.sha256"
titre "Terminé"; ls -lh "$ICI/sortie"
