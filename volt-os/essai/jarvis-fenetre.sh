#!/bin/bash
# Fenêtre complète, avec un faux micro : on joue une question, on regarde l'écran.
export DISPLAY=:9 LANG=C.UTF-8; Xvfb :9 -screen 0 1280x800x24 >/dev/null 2>&1 & sleep 2
export XDG_RUNTIME_DIR=/tmp/run-a; mkdir -p -m 700 $XDG_RUNTIME_DIR
pulseaudio --start --exit-idle-time=-1; sleep 1
pactl load-module module-null-sink sink_name=hp >/dev/null; pactl load-module module-null-sink sink_name=micro >/dev/null
pactl set-default-sink hp; pactl set-default-source micro.monitor
xfwm4 >/dev/null 2>&1 & sleep 1
mkdir -p ~/.config/jarvis; echo '{"appel": false, "grand": false}' > ~/.config/jarvis/reglages.json   # cet essai regarde la petite fenêtre
photo() { import -window root /r/$1.png; }
/opt/volt-jarvis/python/bin/python3 -B - <<'P'
import sys, wave; sys.path.insert(0, "/usr/local/lib/volt/jarvis"); import voix
b = voix.Bouche(); b.charger()
for n, t in (("heure", "Quelle heure est-il ?"), ("eteins", "Éteins l'ordinateur."), ("non", "Non."), ("appel", "Hé, Djarvisse."), ("calcul", "Combien font douze fois huit ?")):
    hz, s = b.synthese(t); w = wave.open(f"/tmp/{n}.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(hz); w.writeframes(s); w.close()
P
/opt/volt-jarvis/python/bin/python3 -B - <<'P'
import subprocess, sys, threading, time, numpy as np; sys.path.insert(0, "/usr/local/lib/volt/jarvis"); import voix
o = voix.Oreille(); o.charger_appel()
import glob, urllib.request, wave
from piper import PiperVoice
for e in ("", ".json"): urllib.request.urlretrieve("https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/ryan/medium/en_US-ryan-medium.onnx" + e, "/tmp/r.onnx" + e)
m = list(PiperVoice.load("/tmp/r.onnx").synthesize("Hey Jarvis!")); w = wave.open("/tmp/ryan.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(m[0].sample_rate); w.writeframes(b"".join(x.audio_int16_bytes for x in m)); w.close()
a = np.frombuffer(b"".join(x.audio_int16_bytes for x in m), np.int16) // 30; w = wave.open("/tmp/ryan-faible.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(m[0].sample_rate); w.writeframes(np.stack([a, -a], 1).tobytes()); w.close()
for n in ("appel", "heure", "ryan", "ryan-faible", "appel"):
    o.meilleure = 0.0
    k = time.time(); threading.Timer(1.5, lambda: subprocess.run(["paplay", "--device=micro", f"/tmp/{n}.wav"])).start()
    print("micro,", n, ":", o.attendre_appel(lambda: time.time() - k < 5), f"{time.time() - k:.1f} s, note {o.meilleure:.2f}")
P
(sleep 6; paplay --device=micro /tmp/heure.wav) & jarvis --micro
# Micro très faible, et dont les deux voies s'annulent quand on les mélange
/opt/volt-jarvis/python/bin/python3 -B - <<'P'
import wave, numpy as np
w = wave.open("/tmp/heure.wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) // 25; hz = w.getframerate()
w = wave.open("/tmp/inverse.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(hz); w.writeframes(np.stack([a, -a], 1).tobytes()); w.close()
P
(sleep 6; paplay --device=micro /tmp/inverse.wav) & jarvis --micro
parecord --device=hp.monitor --file-format=wav /tmp/sortie.wav &
for q in "Mets le volume à 30 %" "Monte le son" "Coupe le son" "Remets le son" "Ouvre le bloc-notes" "Mets la musique en pause" "Fais une capture d'écran"; do echo "- $q : $(jarvis --texte "$q")"; done
sleep 3; pactl get-sink-volume hp | head -1; pactl get-sink-mute hp; wmctrl -l; pkill mousepad
jarvis > /r/jarvis.log 2>&1 & sleep 3; photo 1-reveil
sleep 60; photo 2-pret
jarvis; sleep 1.2; photo 3-ecoute; paplay --device=micro /tmp/heure.wav; sleep 1.5; photo 4-reflechit; sleep 9; photo 5-heure
jarvis; sleep 1; paplay --device=micro /tmp/eteins.wav; sleep 11; photo 6-confirme; paplay --device=micro /tmp/non.wav; sleep 10; photo 7-annule
f=$(xdotool search --name '^Jarvis$' | tail -1); xdotool windowfocus $f; xdotool type --delay 60 "Pourquoi la mer est salee ?"; xdotool key Return; sleep 45; photo 8-question
sed -i 's/"appel": false/"appel": true/' ~/.config/jarvis/reglages.json 2>/dev/null || { mkdir -p ~/.config/jarvis; echo '{"appel": true}' > ~/.config/jarvis/reglages.json; }
sleep 12; xdotool type --delay 60 "merci"; xdotool key Return; sleep 8; photo 9-appel-actif
paplay --device=micro /tmp/ryan.wav; sleep 1.2; photo 10-appel-entendu; paplay --device=micro /tmp/calcul.wav; sleep 9; photo 11-calcul
jarvis; sleep 1.2; paplay --device=micro /tmp/inverse.wav; sleep 8; photo 12-micro-inverse
ps -o rss,args -u anthony | sort -n | tail -5
pkill -TERM -f jarvis/fenetre.py; sleep 3; echo "après fermeture :"; pgrep -af "ollama|fenetre.py" || echo "plus rien ne tourne"
pkill parecord; /opt/volt-jarvis/python/bin/python3 -c "
import wave, numpy as np; w = wave.open('/tmp/sortie.wav'); a = np.frombuffer(w.readframes(w.getnframes()), np.int16); n = w.getframerate() * w.getnchannels()
print('son émis, par tranche de 5 s :', [int(np.abs(a[i:i + 5 * n]).max()) for i in range(0, len(a), 5 * n)])"
cat /r/jarvis.log
