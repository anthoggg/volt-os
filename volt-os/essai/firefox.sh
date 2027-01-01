#!/bin/bash
# Debian 13 neuf : l'Atelier dans Firefox, à la souris et au clavier.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); chmod 777 /r
apt-get update -q >/dev/null; apt-get install -yq python3 xvfb fonts-noto-core firefox-esr firefox-esr-l10n-fr libgl1-mesa-dri >/tmp/apt 2>&1 || tail -3 /tmp/apt
Xvfb :9 -screen 0 1600x960x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9 HOME=/tmp/maison; mkdir -p $HOME
timeout 1200 python3 -B "$V/essai/firefox.py" "$V/systeme/usr/local/lib/volt/atelier/page" /r; echo "FIN $?"
