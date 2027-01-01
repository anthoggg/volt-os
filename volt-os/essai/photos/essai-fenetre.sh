#!/bin/bash
# Utilise la vraie fenêtre, au clavier et à la souris, avec un faux iCloud et un faux téléphone. Images dans $1.
# PYFAUX : python avec icloudpd (source) et pillow ; PYGTK : python avec GTK.
ici=$(cd "$(dirname "$0")" && pwd); sortie=$1; mkdir -p "$sortie"
export HOME=$(mktemp -d) LANG=C.UTF-8 VOLT_ATTENTES=1,1 VOLT_RESERVE=0.5 PYTHONDONTWRITEBYTECODE=1; export FAUX=$HOME/faux
mkdir -p "$FAUX/tel" "$HOME/bin" "$HOME/.local/share/volt-photos/outil/bin"
cp "$ici/faux-adb.py" "$HOME/bin/adb"; chmod +x "$HOME/bin/adb"; export PATH=$HOME/bin:$PATH
printf '#!/bin/sh\nexec %s %s/faux-icloudpd.py "$@"\n' "$PYFAUX" "$ici" > "$HOME/.local/share/volt-photos/outil/bin/icloudpd"; chmod +x "$HOME/.local/share/volt-photos/outil/bin/icloudpd"
n=150; echo $n > "$FAUX/nombre"; echo 900000 > "$FAUX/debit"; echo 128 > "$FAUX/grosse"
if [ -z "$DISPLAY" ]; then export DISPLAY=:77; Xvfb :77 -screen 0 1000x860x24 >/dev/null 2>&1 & sleep 2; fi
photo() { import -window root "$sortie/$1.png"; }
clic() { xdotool key --clearmodifiers Return; }
"${PYGTK:-/usr/bin/python3}" "$ici/../../systeme/usr/local/lib/volt/photos/fenetre.py" > "$sortie/fenetre.log" 2>&1 & f=$!
sleep 4; w=$(xdotool search --name "Photos iCloud" | tail -1); xdotool windowfocus "$w"; photo 1-sans-telephone
echo unauthorized > "$FAUX/etat"; sleep 3; photo 2-autoriser; echo device > "$FAUX/etat"; sleep 3
xdotool type --delay 30 "moi@exemple.fr"; xdotool key Tab; xdotool type --delay 30 "faux"; sleep .5; photo 3-pret; clic; sleep 5; photo 4-mauvais-mot-de-passe
xdotool type --delay 30 "bon"; sleep .5; clic; sleep 5; photo 5-code
xdotool type --delay 50 "123456"; sleep .5; clic; sleep 30; photo 6-transfert; echo 2000000 > "$FAUX/debit"; sleep 22; photo 6b-grosse-video; echo 9000000 > "$FAUX/debit"
for i in $(seq 90); do [ "$(find "$FAUX/tel" -type f | wc -l)" -ge $n ] && break; sleep 1; done; sleep 12; photo 7-fini
echo "Fichiers sur le faux téléphone : $(find "$FAUX/tel" -type f | wc -l) sur $n"; kill $f; cat "$sortie/fenetre.log"
