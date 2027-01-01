#!/bin/bash
# Debian 13 neuf : les essais de « Santé du PC », le test dans le terminal, la fenêtre et la surveillance.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq python3 python3-gi python3-gi-cairo gir1.2-gtk-3.0 xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool fonts-noto-core adwaita-icon-theme libnotify-bin librsvg2-common >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m -s /bin/bash lino; cp -r $s/usr/local/. /usr/local/; cp -r $s/usr/share/icons/hicolor /usr/share/icons/; cp $s/usr/share/applications/volt-sante.desktop /usr/share/applications/; chmod -R a+rX /usr/local; chmod 777 /r; mkdir -p /run/user/1000 && chown lino:lino /run/user/1000
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino LANG=C.UTF-8 VOLT_DUREE=15; cd; $1"; }
ok "jugements et alertes" "python3 -B $V/essai/sante.py"
ok "test au repos dans le terminal" "moi 'volt-sante repos 12' | tee /dev/stderr | grep -q 'Processeur : '"
ok "test en effort dans le terminal" "moi 'volt-sante effort 12' | tee /dev/stderr | grep -q 'Puissance de calcul'"
Xvfb :9 -screen 0 1100x800x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-sante'" > /tmp/f 2>&1 </dev/null & sleep 14; import -window root /r/sante.png; grep -iE "error|traceback" /tmp/f
ok "la fenêtre s'ouvre" "xdotool search --name 'Santé du PC' >/dev/null"; ok "la surveillance est partie avec elle" "pgrep -f veille.py"
sleep 50; ps -o rss=,pcpu= -p $(pgrep -f veille.py | head -1) | awk '{print "       surveillance : " $1/1024 " Mo, " $2 " %"}'; ok "le journal se remplit" "[ -s /home/lino/.local/state/volt/sante.jsonl ]"
W=$(xdotool search --name 'Santé du PC' | tail -1); xdotool windowclose $W; sleep 2; moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-sante 1'" >/dev/null 2>&1 </dev/null & sleep 6; import -window root /r/sante-repos.png; pkill -f fenetre.p[y]
echo "FIN $e"; exit $e
