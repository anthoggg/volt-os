#!/bin/bash
# Debian 13 neuf : installe l'Atelier comme le Centre, ouvre la fenêtre, envoie un petit programme à l'automate et regarde la machine lui obéir.
# Le programme d'essai recopie un bouton sur une sortie : ce n'est la solution d'aucun exercice.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq sudo wget zenity xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool iproute2 openssl ca-certificates fonts-noto-core >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m -s /bin/bash lino; chown lino:lino /home/lino; echo "lino ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/x; chmod 440 /etc/sudoers.d/x
cp -r $s/usr/local/. /usr/local/; cp -r $s/usr/share/volt /usr/share/ 2>/dev/null; cp $s/usr/share/applications/volt-atelier.desktop /usr/share/applications/; chmod -R a+rX /usr/local; chmod 777 /r
mkdir -p /run/user/1000 && chown lino:lino /run/user/1000 && chmod 700 /run/user/1000
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino; cd; $1"; }
t=$SECONDS; moi "volt-installer atelier" </dev/null > /tmp/i 2>&1; grep -vE '%|^(Get|Selecting|Unpacking|Preparing|Setting|Processing)' /tmp/i | tail -25; echo "durée : $((SECONDS-t)) s"
ok "installation" "[ -x /opt/openplc/OpenPLC-Editor.AppImage ] && moi 'podman images' | grep -q openplc-runtime"
moi "podman images; id; cat /etc/subuid; df -h /home | tail -1"
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-atelier'" > /tmp/atelier 2>&1 </dev/null &
for i in $(seq 90); do sleep 1; ss -ltn | grep -q ':8443' && break; done; sleep 3; import -window root /r/atelier.png
ok "automate démarré par l'Atelier en ${i} s" "ss -ltn | grep -q ':8443'"; cat /tmp/atelier | tail -5; moi "podman ps -a; podman logs openplc 2>&1 | tail -15"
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
moi "$C upload Projets/Automates/Poste-ST $A --create-user --yes --no-json" > /tmp/u 2>&1; r=$?; grep -vE 'dbus|ERROR:' /tmp/u | tail -25; ok "programme envoyé" "[ $r = 0 ]"
etat() { python3 - "$1" <<'P'
import socket,sys
s=socket.socket(socket.AF_UNIX); s.connect("/run/user/1000/volt-poste.sock"); s.sendall(sys.argv[1].encode()); print(s.recv(65536).decode())
P
}
sleep 6; etat etat | tee /tmp/e1; if ! grep -q '"relie": true' /tmp/e1; then moi "$C debug open Projets/Automates/Poste-ST --target 'OpenPLC Runtime v4' $A --no-json; $C debug start --no-json; $C debug close --all" 2>&1 | grep -vE 'dbus|ERROR:' | tail; sleep 6; etat etat | tee /tmp/e1; fi
ok "machine reliée à l'automate" "grep -q '\"relie\": true' /tmp/e1"; ok "sortie commandée : H1 allumé" "grep -q '\"VoyantVert\": 1' /tmp/e1"
etat depart > /tmp/e2; cut -c1-120 /tmp/e2; ok "appui sur S1 : le vérin sort" "grep -q '\"parti\": true' /tmp/e2"
ok "Jarvis lance un cycle" "moi 'python3 -B -c \"import sys; sys.path.insert(0,\\\"/usr/local/lib/volt/jarvis\\\"); import actions; print(actions.executer(*actions.comprendre(\\\"Jarvis, lance un cycle\\\")))\"' | tee /dev/stderr | grep -q 'est parti'"
import -window root /r/atelier-relie.png; moi "podman logs openplc 2>&1 | tail -30"; ps aux --sort=-rss | awk '/plc_main|webserver|python3/ && !/awk/ {print $6/1024" Mo", $3"%", $11,$12,$13}' | head -6
W=$(xdotool search --name '^Atelier$' | tail -1); xdotool windowclose $W; sleep 12; ok "tout s'arrête avec la fenêtre" "! ss -ltn | grep -qE ':8443|:5020'"
moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-atelier'" > /tmp/atelier2 2>&1 </dev/null &
for i in $(seq 40); do sleep 1; etat etat 2>/dev/null | grep -q '"relie": true' && break; done; ok "rouvert : le programme gardé repart tout seul en ${i} s" "etat etat | grep -q '\"VoyantVert\": 1'"; pkill -f fenetre.py
echo "FIN $e"; exit $e
