#!/bin/bash
# Essai de Jarvis dans un Debian 13 neuf (conteneur). Résultats dans /r
set -x
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8
apt-get update -q >/dev/null
apt-get install -yq sudo wget ca-certificates python3 python3-gi xdg-user-dirs xfconf pulseaudio dbus-x11 xvfb xdotool imagemagick wmctrl adwaita-icon-theme librsvg2-common fonts-dejavu procps util-linux xfwm4 firefox-esr mousepad locales fonts-inter libgl1-mesa-dri gir1.2-gtk-3.0 >/dev/null 2>&1; echo 'fr_FR.UTF-8 UTF-8' >> /etc/locale.gen; locale-gen >/dev/null
. /src/volt-os/commun.sh; t=$(mktemp -d); preparer_systeme "$t"; cp -a "$t/usr/." /usr/; gtk-update-icon-cache -q -f /usr/share/icons/hicolor
useradd -m -c "Anthony" -s /bin/bash anthony; echo "anthony ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/a; chmod 777 /r
python3 -B /src/volt-os/essai/jarvis-journee.py | grep -v "^OK"
if [ "${ESSAI:-}" = oreille ] || [ "${ESSAI:-}" = grand ]; then # sans le modèle de langage : la reconnaissance de la voix, ou le grand écran
  sed -i '/dire "3\/5/,/^FIN$/d' /usr/local/bin/volt-installer; bash -n /usr/local/bin/volt-installer
  su - anthony -c "volt-installer jarvis" 2>&1 | grep -v "%" | tail -5
  if [ "$ESSAI" = grand ]; then su - anthony -c "xdg-user-dirs-update; timeout 600 dbus-run-session bash /src/volt-os/essai/jarvis-grand.sh"; exit; fi
  su - anthony -c "/opt/volt-jarvis/python/bin/python3 -B /src/volt-os/essai/jarvis-oreille.py"; exit
fi
echo "== NVIDIA"; ( wget -q https://developer.download.nvidia.com/compute/cuda/repos/debian13/x86_64/cuda-keyring_1.1-1_all.deb -O /tmp/c.deb && dpkg -i /tmp/c.deb && sed -i 's/^Components: main$/Components: main contrib non-free non-free-firmware/' /etc/apt/sources.list.d/debian.sources && apt-get update -q >/dev/null; apt-get install -s nvidia-driver nvidia-driver-cuda nvidia-kernel-open-dkms | grep -E "^Inst .*(nvidia|cuda)" | cut -c1-90 )
rm -f /etc/apt/sources.list.d/cuda*; apt-get update -q >/dev/null
echo "== Installation"; time su - anthony -c "volt-installer jarvis" 2>&1 | grep -v "%" | tail -60
[ "${ESSAI:-}" = anglais ] && { su - anthony -c "/opt/volt-jarvis/python/bin/python3 -B /src/volt-os/essai/jarvis-anglais.py"; exit; }
du -sh /opt/volt-jarvis/* /home/anthony/.local/share/jarvis; ls -la /opt/volt-jarvis
echo "== Deuxième passage"; time su - anthony -c "volt-installer jarvis" 2>&1 | grep -v "%" | tail -15
su - anthony -c "/opt/volt-jarvis/python/bin/python3 -B /src/volt-os/essai/jarvis.py"
echo "== Fenêtre"; su - anthony -c "xdg-user-dirs-update; dbus-run-session bash /src/volt-os/essai/jarvis-fenetre.sh"
ps aux | grep -E "ollama|jarvis" | grep -v grep; echo "== Fini"
