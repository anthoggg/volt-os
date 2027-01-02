#!/bin/bash
# Le grand écran de Jarvis, en vrai : Firefox, voix de synthèse dans un faux micro, panneaux, passage en petit, fermeture.
export DISPLAY=:8 LANG=fr_FR.UTF-8 MOZ_WEBRENDER=1; Xvfb :8 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2
export XDG_RUNTIME_DIR=/tmp/run-g; mkdir -p -m 700 $XDG_RUNTIME_DIR; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
pulseaudio --start --exit-idle-time=-1; sleep 1
pactl load-module module-null-sink sink_name=hp >/dev/null; pactl load-module module-null-sink sink_name=micro >/dev/null; pactl set-default-sink hp; pactl set-default-source micro.monitor
xfwm4 >/dev/null 2>&1 & sleep 1
photo() { import -window root "/r/g$1.png"; }
vu() { xdotool search --onlyvisible --class "$1" 2>/dev/null | head -1; }
attendre() { for i in $(seq "$2"); do eval "$1" && return 0; sleep 1; done; return 1; }
ecrire() { xdotool mousemove 800 640; xdotool type --delay 45 "$1"; xdotool key Return; }
# la page est dans Firefox ; la petite fenêtre est la même classe, mais n'est pas un Firefox
ff() { pgrep -u "$(id -u)" -f "jarvis-fenetre" >/dev/null; }
/opt/volt-jarvis/python/bin/python3 -B - <<'P'
import sys, wave; sys.path.insert(0, "/usr/local/lib/volt/jarvis"); import voix
b = voix.Bouche(); b.charger()
for n, t in (("brief", "Fais-moi mon brief."), ("piece", "Montre-moi le vérin."), ("demonte", "Démonte le."), ("memoire", "Montre ta mémoire.")):
    hz, s = b.synthese(t); w = wave.open(f"/tmp/g_{n}.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(hz); w.writeframes(s); w.close()
import anglais, shutil, os
anglais.voix_prete(); b.charger_anglaise(anglais.VOIX)      # l'élève. Puis on l'efface : Jarvis doit la télécharger lui-même
for n, t in (("e1", "{I am tired.}"), ("e2", "{He is a french.}"), ("e3", "{He is French.}"), ("fin", "Fin du cours.")):
    hz, s = b.synthese(t); w = wave.open(f"/tmp/g_{n}.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(hz); w.writeframes(s); w.close()
shutil.rmtree(os.path.dirname(anglais.VOIX))
P
mkdir -p ~/.config/jarvis ~/Projets; echo '{"grand": true, "ville": "Lyon"}' > ~/.config/jarvis/reglages.json
t=$SECONDS; jarvis >/r/grand.log 2>&1 & attendre ff 30; ok "le grand écran s'ouvre tout seul" ff
attendre '[ "$(wmctrl -l | grep -c Jarvis)" = 1 ]' 40; echo "fenêtre après $((SECONDS-t)) s"; sleep 20; photo 1-accueil; echo "ouvert en $((SECONDS-t)) s"
ok "la petite fenêtre reste cachée" '[ "$(wmctrl -l | grep -c Jarvis)" = 1 ]'; wmctrl -l
xdotool mousemove 585 520 click 1; sleep 2; photo 2-accord     # « Oui, souvenez-vous »
/opt/volt-jarvis/python/bin/python3 -B -c "
import sys; sys.path.insert(0, '/usr/local/lib/volt/jarvis'); import actions
try: print('météo :', actions._prevoir('Lyon')[0]['name'])
except Exception as x: print('météo :', type(x).__name__, x)
print(actions.previsions())"
ok "son accord est noté" 'grep -q "\"souvenirs\": true" ~/.config/jarvis/reglages.json'; cat ~/.config/jarvis/reglages.json | tr -d '\n'; echo
silence() { for i in $(seq 60); do pgrep -x pacat >/dev/null || { sleep 1.5; pgrep -x pacat >/dev/null || return; }; sleep .5; done; }   # il a fini de parler
parler() { silence; jarvis; sleep "${3:-1.3}"; photo "$2-ecoute"; paplay --device=micro "/tmp/g_$1.wav"; }
ecrire "Mon objectif du jour est de finir l'exercice 3"; sleep 6; ecrire "Rappelle-moi mardi a 14 heures de passer au garage"; sleep 8
parler brief 3; sleep 9; photo 4-brief; sleep 14
parler piece 5; sleep 12; photo 6-piece; parler demonte 7; sleep 9; photo 8-demonte
ecrire "Je suis protege ?"; sleep 12; photo 9-protege
parler memoire 10; sleep 9; photo 11-memoire
ok "il a entendu et gardé les échanges" 'grep -qiE "bri(ef|ève)" ~/.local/share/jarvis/echanges.json && grep -qi "vérin" ~/.local/share/jarvis/echanges.json'
python3 -c "import json,os; [print('  ', x['s'], '|', x['q'], '->', x['r'][:150]) for x in json.load(open(os.path.expanduser('~/.local/share/jarvis/echanges.json')))]"
repondre() { silence; sleep 1; paplay --device=micro "/tmp/g_$1.wav"; sleep "${2:-9}"; }
ecrire "Une lecon d'anglais"; sleep 25; photo 20-lecon; repondre e1; photo 21-juste; repondre e2; photo 22-faute; repondre e3; photo 23-repete; repondre fin 12; photo 24-fin; cat ~/.local/share/jarvis/anglais.json; echo
ok "la voix anglaise est venue toute seule" '[ -s ~/.local/share/jarvis/voix/en_US-joe-medium.onnx ]'; ok "le cours s'est fait à la voix, du début à la fin" 'grep -q "\"cours\": 1" ~/.local/share/jarvis/anglais.json && grep -q "\"minutes\": [1-9]" ~/.local/share/jarvis/anglais.json'
echo "processeur, écran ouvert :"; top -b -n 2 -d 3 -u "$(id -un)" | tail -12 | awk 'NR>1{print $9"%",$10"%",$12}' | head -6
ecrire "Mets-toi en petit"; sleep 5; ok "« en petit » ferme le grand et montre la petite fenêtre" '! ff && [ "$(wmctrl -l | grep -c Jarvis)" = 1 ]'; photo 12-petit
w=$(xdotool search --onlyvisible --name '^Jarvis$' | tail -1); xdotool windowfocus "$w"; sleep 1; xdotool type --delay 45 "grand ecran"; xdotool key Return; attendre ff 15; sleep 12; ok "« grand écran » le rouvre" 'ff && [ "$(wmctrl -l | grep -c Jarvis)" = 1 ]'; photo 13-grand
wmctrl -c Jarvis; sleep 6; ok "fermer la fenêtre arrête tout" '! pgrep -f jarvis/fenetre.py >/dev/null && ! ff'; pgrep -af "fenetre.py|ollama" 
echo '{"grand": true, "souvenirs": true, "appel": true}' > ~/.config/jarvis/reglages.json; jarvis >>/r/grand.log 2>&1 & attendre ff 30; sleep 16; wmctrl -c Jarvis; sleep 5
ok "avec « Hey Jarvis », il reste à l'écoute, fenêtre fermée" 'pgrep -f jarvis/fenetre.py >/dev/null && ! ff'; jarvis; sleep 3; photo 14-rappele
pkill -TERM -f jarvis/fenetre.py; sleep 4; ok "plus rien ne tourne" '! pgrep -f "fenetre.py|jarvis-fenetre" >/dev/null'
cat /r/grand.log | head -30; echo "FIN GRAND $e"
