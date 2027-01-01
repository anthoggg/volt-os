#!/bin/bash
# Installe l'appli officielle Boosteroid dans un Debian 13 neuf et l'ouvre. Image dans /r.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8
apt-get update -q >/dev/null; apt-get install -yq wget xvfb imagemagick xfwm4 dbus-x11 pulseaudio mesa-va-drivers libgl1-mesa-dri >/dev/null 2>&1
wget -q -O /tmp/b.deb https://boosteroid.com/linux/installer/boosteroid-install-x64.deb || { echo "Téléchargement refusé"; exit 1; }
ls -l /tmp/b.deb; sha256sum /tmp/b.deb; dpkg-deb -f /tmp/b.deb; chmod 644 /tmp/b.deb
echo "--- scripts"; mkdir /tmp/c; dpkg-deb -e /tmp/b.deb /tmp/c; for f in preinst postinst prerm postrm; do [ -f /tmp/c/$f ] && { echo "## $f"; head -60 /tmp/c/$f; }; done
echo "--- installation"; apt-get install -yq sudo >/dev/null 2>&1; bash "$(dirname "$0")/../systeme/usr/local/bin/volt-installer" boosteroid 2>&1 | grep -v "%" | tail -25
echo "--- fichiers"; dpkg -L "$(dpkg-deb -f /tmp/b.deb Package)" | grep -vE "/(lib|qml|plugins|translations)/" | grep -v include | head -12; cat /usr/share/applications/Boosteroid*.desktop
b=$(find /opt -type f -name Boosteroid -perm -u+x | head -1); echo "--- bibliothèques absentes ($b)"; ldd "$b" | grep "not found"; find /opt/Boost* -name '*.so*' -type f | while read -r f; do LD_LIBRARY_PATH=$(dirname "$b")/../lib ldd "$f" 2>/dev/null | grep "not found" | sed "s|^|${f##*/} :|"; done | sort -u | head -20
useradd -m lino; export DISPLAY=:9; Xvfb :9 -screen 0 1280x800x24 >/dev/null 2>&1 & sleep 2; chmod 777 /r
su lino -c "export DISPLAY=:9; dbus-run-session -- bash -c 'xfwm4 & sleep 2; exec $b'" >/tmp/journal 2>&1 </dev/null &
sleep 30; import -window root /r/boosteroid.png; echo "--- en marche"; pgrep -a Boosteroid; head -c 3000 /tmp/journal; pkill -9 -u lino; exit 0
