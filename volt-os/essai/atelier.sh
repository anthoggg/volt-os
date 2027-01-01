#!/bin/bash
# Debian 13 neuf : ouvre l'Atelier dans sa fenêtre, fait tourner un petit programme sur son automate, puis recommence avec OpenPLC.
# Les programmes d'essai recopient un bouton sur une sortie : ce n'est la solution d'aucun exercice.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq python3 sudo wget zenity xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool iproute2 openssl ca-certificates fonts-noto-core firefox-esr firefox-esr-l10n-fr libgl1-mesa-dri libnotify-bin >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m -s /bin/bash lino; chown lino:lino /home/lino; echo "lino ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/x; chmod 440 /etc/sudoers.d/x
cp -r $s/usr/local/. /usr/local/; cp -r $s/usr/share/volt /usr/share/ 2>/dev/null; cp $s/usr/share/applications/volt-atelier.desktop /usr/share/applications/; mkdir -p /etc/firefox; cp -r $s/etc/firefox/. /etc/firefox/; chmod -R a+rX /usr/local /etc/firefox; chmod 777 /r
mkdir -p /run/user/1000 && chown lino:lino /run/user/1000 && chmod 700 /run/user/1000
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino LANG=C.UTF-8; cd; $1"; }
etat() { python3 - "$1" <<'P'
import socket,sys
s=socket.socket(socket.AF_UNIX); s.settimeout(8); s.connect("/run/user/1000/volt-poste.sock"); s.sendall(sys.argv[1].encode()); print(s.recv(65536).decode())
P
}
ouvrir() { moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-atelier'" > /tmp/atelier 2>&1 </dev/null & for i in $(seq 90); do sleep 1; etat etat 2>/dev/null | grep -q "$1" && break; done; echo "       prêt en $i s"; }
fermer() { xdotool windowclose $(xdotool search --onlyvisible --class volt-atelier | tail -1); sleep 12; }
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9

echo "--- L'Atelier seul, avec son automate"
mkdir -p /home/lino/Projets/Automates /home/lino/.config/volt
echo '{"v":1,"nom":"Essai","run1":true,"pou":[{"nom":"Recopie","lang":"ST","texte":"SortirVerin := BpDepart;\nVoyantVert := NOT BpDepart;"}]}' > /home/lino/Projets/Automates/Essai.volt
echo '{"page":{"projet":"Essai","ex":0,"reussis":[],"qual":1}}' > /home/lino/.config/volt/atelier.json; chown -R lino:lino /home/lino
ouvrir '"VoyantVert": 1'; sleep 25; import -window root /r/atelier.png; cat /tmp/atelier | tail -5; etat etat | tee /tmp/e1
ok "programme du projet démarré, H1 allumé" "grep -q '\"VoyantVert\": 1' /tmp/e1 && grep -q '\"relie\": true' /tmp/e1"
ok "une seule fenêtre, à son nom" "[ \$(xdotool search --onlyvisible --class volt-atelier | wc -l) = 1 ]"
ok "rien d'ouvert vers l'extérieur" "! ss -ltnH | awk '{print \$4}' | grep -vE '^127|^\[::1\]'"; ss -ltnp | tail -n +2
etat depart > /tmp/e2; cut -c1-120 /tmp/e2; ok "appui sur S1 : le vérin sort" "grep -q '\"parti\": true' /tmp/e2"
ok "Jarvis lance un cycle" "moi 'python3 -B -c \"import sys; sys.path.insert(0,\\\"/usr/local/lib/volt/jarvis\\\"); import actions; print(actions.executer(*actions.comprendre(\\\"Jarvis, lance un cycle\\\")))\"' | tee /dev/stderr | grep -q 'est parti'"
ok "deuxième lancement : pas de deuxième fenêtre" "moi 'timeout 20 volt-atelier'; [ \$(xdotool search --onlyvisible --class volt-atelier | wc -l) = 1 ]"
ps aux --sort=-rss | awk '/firefox|serveur.py/ && !/awk/ {m+=$6; print $6/1024" Mo", $3"%", $11,$12}' | head -4
fermer; ok "tout s'arrête avec la fenêtre" "! [ -e /run/user/1000/volt-poste.sock ] && ! pgrep -f serveur.py"
ok "le projet est gardé" "grep -q Recopie /home/lino/Projets/Automates/Essai.volt"

echo "--- Ma machine : un distributeur, un tapis et un bac construits dans l'Atelier"
cp $V/essai/machine.volt /home/lino/Projets/Automates/Convoyeur.volt; echo '{"page":{"projet":"Convoyeur","ex":0,"reussis":[],"qual":2}}' > /home/lino/.config/volt/atelier.json; chown -R lino:lino /home/lino/Projets /home/lino/.config/volt
ouvrir '"bonnes": [1-9]'; etat etat | tee /tmp/e1; ok "la machine construite tourne : des pièces arrivent dans le bac" "grep -q '\"bonnes\": [1-9]' /tmp/e1 && grep -q '\"relie\": true' /tmp/e1"
sleep 20; import -window root /r/atelier-machine.png; F=$(xdotool search --onlyvisible --class volt-atelier | tail -1); xdotool windowactivate --sync $F mousemove 500 62 2>/dev/null; import -window root /r/atelier-machine2.png
ok "aucune pièce tombée" "etat etat | grep -q '\"rebut\": 0'"; fermer; ok "le projet de la machine est gardé" "python3 -c 'import json; p=json.load(open(\"/home/lino/Projets/Automates/Convoyeur.volt\")); assert len(p[\"machine\"][\"el\"]) == 8'"

echo "--- Avec OpenPLC"
t=$SECONDS; moi "volt-installer atelier" </dev/null > /tmp/i 2>&1; grep -vE '%|^(Get|Selecting|Unpacking|Preparing|Setting|Processing)' /tmp/i | tail -12; echo "durée : $((SECONDS-t)) s"
ok "installation" "[ -x /opt/openplc/OpenPLC-Editor.AppImage ] && moi 'podman images' | grep -q openplc-runtime"
echo '{"page":{"projet":"Essai","ex":0,"reussis":[],"qual":0,"mode":"api"}}' > /home/lino/.config/volt/atelier.json; chown lino:lino /home/lino/.config/volt/atelier.json
ouvrir capteurs; for i in $(seq 90); do sleep 1; ss -ltn | grep -q ':8443' && break; done; ok "automate démarré par l'Atelier en ${i} s" "ss -ltn | grep -q ':8443'"
ok "projets déjà câblés" "[ -f /home/lino/Projets/Automates/Poste-Ladder/devices/remote/PosteVirtuel.json ]"
cat > /home/lino/Projets/Automates/Poste-ST/pous/programs/main.st <<'P'
PROGRAM main
  VAR
    Bouton AT %IX0.2 : BOOL;
    Sortie AT %QX0.0 : BOOL;
    Lampe AT %QX0.2 : BOOL;
  END_VAR
  Sortie := Bouton;
  Lampe := NOT Bouton;
END_PROGRAM
P
C="volt-openplc --no-sandbox --cli"; A="--host 127.0.0.1 --credentials essai:Essai-1234"
moi "$C compile Projets/Automates/Poste-Ladder --no-json" > /tmp/c 2>&1; r=$?; [ $r = 0 ] || tail -5 /tmp/c; ok "projet vide accepté par l'éditeur" "[ $r = 0 ]"
moi "$C upload Projets/Automates/Poste-ST $A --create-user --yes --no-json" > /tmp/u 2>&1; r=$?; grep -vE 'dbus|ERROR:' /tmp/u | tail -8; ok "programme envoyé" "[ $r = 0 ]"
sleep 6; etat etat | tee /tmp/e1; if ! grep -q '"relie": true' /tmp/e1; then moi "$C debug open Projets/Automates/Poste-ST --target 'OpenPLC Runtime v4' $A --no-json; $C debug start --no-json; $C debug close --all" 2>&1 | grep -vE 'dbus|ERROR:' | tail; sleep 6; etat etat | tee /tmp/e1; fi
ok "machine reliée à l'automate" "grep -q '\"relie\": true' /tmp/e1"; ok "sortie commandée : H1 allumé" "grep -q '\"VoyantVert\": 1' /tmp/e1"
etat depart > /tmp/e2; cut -c1-120 /tmp/e2; ok "appui sur S1 : le vérin sort" "grep -q '\"parti\": true' /tmp/e2"; import -window root /r/atelier-openplc.png
fermer; ok "tout s'arrête avec la fenêtre" "! ss -ltn | grep -qE ':8443|:5020'"
ouvrir '"relie": true'; ok "rouvert : le programme gardé repart tout seul" "etat etat | grep -q '\"VoyantVert\": 1'"; pkill -f serveur.p[y]
echo "FIN $e"; exit $e
