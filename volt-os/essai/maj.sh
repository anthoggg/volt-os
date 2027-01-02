#!/bin/bash
# Debian 13 neuf : la mise à jour comme « Récupérer les modifications » la fait, puis l'ouverture de session et les nouveautés.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq sudo locales ca-certificates >/tmp/apt 2>&1
sed -i 's/^Components: main$/Components: main contrib non-free non-free-firmware/' /etc/apt/sources.list.d/debian.sources 2>/dev/null; dpkg --add-architecture i386
useradd -m -s /bin/bash lino; cp -r "$V" /root/volt-os; printf '#!/bin/sh\nexit 0\n' > /usr/local/sbin/update-grub; chmod +x /usr/local/sbin/update-grub
mkdir -p /home/lino/.config/volt; touch /home/lino/.config/volt/premiere-session /home/lino/.config/volt/veille-1; chown -R lino:lino /home/lino      # un PC déjà installé
t=$SECONDS; bash /root/volt-os/installer-sur-debian.sh --maj > /r/maj.log 2>&1; c=$?; echo "mise à jour en $((SECONDS - t)) s, code $c"; tail -4 /r/maj.log; ok "la mise à jour va au bout" "[ $c = 0 ] && grep -q Terminé /r/maj.log"
ok "les nouveaux paquets sont là" "dpkg -s python3-grammalecte xclip xdotool >/dev/null 2>&1"
for f in volt-jeu volt-corriger; do ok "$f et son menu" "[ -x /usr/local/bin/$f ] && [ -e /usr/share/applications/$f.desktop ] && [ -e /usr/share/icons/hicolor/scalable/apps/$f.svg ]"; done; ok "aucun @NOM@ oublié" "! grep -rl '@NOM@' /usr/local/bin /usr/share/volt /usr/share/applications 2>/dev/null | grep ."
ok "l'Atelier a le mode dépannage" "grep -q 'pannes possible\|poserPanne' /usr/local/lib/volt/atelier/page/app.js && ls /usr/local/lib/volt/atelier/page/lot-*.js >/dev/null"; ok "Jarvis a le cours d'anglais" "[ -e /usr/local/lib/volt/jarvis/lecons.py ]"; ok "le tuto a les nouvelles fiches" "grep -q 'Mode dépannage : trouver la panne' /usr/share/volt/tuto/tuto.html"
mkdir -p /run/user/1000; chown lino:lino /run/user/1000; chmod 700 /run/user/1000
su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 LANG=fr_FR.UTF-8; cd; dbus-run-session -- bash -c '/usr/local/lib/volt/premiere-session; for t in g c; do xfconf-query -c xfce4-keyboard-shortcuts -p \"/commands/custom/<Super>\$t\"; done'" | tee /tmp/t; ok "les raccourcis sont posés à l'ouverture de session" "[ \"\$(tr '\n' ' ' < /tmp/t)\" = 'volt-jeu volt-corriger ' ]"
su lino -c "cd; volt-corriger --texte 'Les vérins sont bloquer et je doit les changé.'; volt-jeu etat; python3 -B /usr/local/lib/volt/jarvis/actions.py; volt-sante repos 3 >/dev/null 2>&1; echo santé \$?"; echo "FIN $e"
