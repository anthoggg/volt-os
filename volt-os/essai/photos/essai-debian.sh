#!/bin/bash
# Dans un Debian 13 neuf : paquets prévus, installation du vrai icloudpd par l'outil, puis la fenêtre avec un faux iCloud.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; ici=$(cd "$(dirname "$0")" && pwd); s=$ici/../../systeme
apt-get update -q >/dev/null; apt-get install -yq adb android-sdk-platform-tools-common python3-gi gir1.2-gtk-3.0 python3-venv xvfb xauth xdotool imagemagick adwaita-icon-theme fonts-inter dbus-x11 xfwm4 >/dev/null 2>&1
echo "adb : $(adb --version | head -1)"; grep -l 18d1 /usr/lib/udev/rules.d/* /lib/udev/rules.d/* 2>/dev/null | sort -u; grep -m2 -E "uaccess|plugdev" /usr/lib/udev/rules.d/51-android.rules
cp -r $s/usr/local/. /usr/local/; python3 - <<'P'
import sys; sys.path.insert(0, "/usr/local/lib/volt/photos"); import os, moteur
os.makedirs(moteur.BASE); m = moteur.Moteur(lambda e, **i: print(e, i)); m.mail = "x@y.fr"
print("vrai icloudpd installé :", m._installer()); m.ferme = True
P
python3 -m venv /tmp/v; /tmp/v/bin/pip download -q --no-deps --platform any --only-binary :all: -d /tmp/w icloudpd==1.37.1; /tmp/v/bin/pip install -q /tmp/w/*.whl pillow
PYFAUX=/tmp/v/bin/python PYGTK=/usr/bin/python3 dbus-run-session -- bash "$ici/essai-fenetre.sh" /r
