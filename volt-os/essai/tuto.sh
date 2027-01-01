#!/bin/bash
# Debian 13 neuf avec une application qui s'attribue les textes et les dossiers : le tuto doit s'ouvrir dans Firefox.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; s=$(cd "$(dirname "$0")/../systeme" && pwd)
apt-get update -q >/dev/null; apt-get install -yq firefox-esr thunar mousepad xfce4-session exo-utils xdg-utils xdg-user-dirs desktop-file-utils libglib2.0-bin gvfs xvfb xfwm4 dbus-x11 imagemagick procps x11-utils >/dev/null 2>&1
useradd -m lino; mkdir -p /var/lib/flatpak/exports/share/applications
cat > /var/lib/flatpak/exports/share/applications/com.google.AndroidStudio.desktop <<F
[Desktop Entry]
Type=Application
Name=Android Studio
Exec=touch /tmp/studio %F
MimeType=text/plain;inode/directory;
F
update-desktop-database /var/lib/flatpak/exports/share/applications /usr/share/applications
export XDG_DATA_DIRS=/var/lib/flatpak/exports/share:/usr/local/share:/usr/share
voir() { for t in text/html text/plain inode/directory; do echo "  $t : $(su lino -c "XDG_DATA_DIRS=$XDG_DATA_DIRS XDG_CURRENT_DESKTOP=XFCE gio mime $t" | head -1)"; done; }
echo "Avant :"; voir; ls /usr/share/applications | grep -iE "mousepad|thunar\.|firefox"
cp -r $s/usr/local/. /usr/local/; cp -r $s/usr/share/volt /usr/share/; cp $s/usr/share/applications/volt-*.desktop /usr/share/applications/; cp $s/etc/xdg/mimeapps.list /etc/xdg/; chmod -R a+rX /usr/local /usr/share/volt
echo "Après :"; voir
su lino -c 'mkdir -p ~/Desktop ~/.config/volt; cp /usr/share/volt/tuto/tuto.html ~/Desktop/; echo "[Desktop Entry]" > ~/Desktop/autre.desktop; touch ~/.config/volt/premiere-session ~/.config/volt/veille-1; dbus-run-session /usr/local/lib/volt/premiere-session; ls -l ~/Desktop'
chmod 777 /r; export DISPLAY=:9; Xvfb :9 -screen 0 1200x800x24 >/dev/null 2>&1 & sleep 2
su lino -c "export DISPLAY=:9 XDG_CURRENT_DESKTOP=XFCE; dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-tuto'" >/tmp/j 2>&1 </dev/null &
sleep 30; import -window root /r/tuto.png; xwininfo -root -tree | grep -i firefox | head -3; pkill -9 -u lino; exit 0
