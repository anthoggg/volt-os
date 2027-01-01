#!/bin/bash
# Debian 13 neuf : LMMS par volt-packs, son réglage de départ, et Jarvis qui l'ouvre.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
place() { df --output=used -BM / | tail -1 | tr -dc 0-9; }
apt-get update -q >/dev/null; apt-get install -yq python3 sudo locales xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool zenity libgtk-3-bin libnotify-bin fonts-noto-core pipewire pipewire-pulse wireplumber pulseaudio-utils python3-numpy >/tmp/apt 2>&1 || tail -3 /tmp/apt
echo "fr_FR.UTF-8 UTF-8" >> /etc/locale.gen; locale-gen >/dev/null; export LANG=fr_FR.UTF-8
useradd -m -s /bin/bash lino; chown lino:lino /home/lino; echo "lino ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/x; chmod 440 /etc/sudoers.d/x
cp -r $s/usr/local/. /usr/local/; mkdir -p /usr/share/volt; cp -r $s/usr/share/volt/. /usr/share/volt/; chmod -R a+rX /usr/local /usr/share/volt; chmod 755 /usr/local/bin/*; chmod 777 /r
mkdir -p /run/user/1000 && chown lino:lino /run/user/1000 && chmod 700 /run/user/1000
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino LANG=fr_FR.UTF-8 XDG_CURRENT_DESKTOP=XFCE; cd; $1"; }
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9; su lino -c "DISPLAY=:9 xfwm4" >/dev/null 2>&1 &

echo "--- volt-packs LMMS"
p=$(place); moi "volt-packs LMMS" </dev/null >/tmp/packs 2>&1; tail -6 /tmp/packs; echo "place prise $(( $(place)-p )) Mo"; dpkg-query -W lmms fluid-soundfont-gm
ok "volt-packs annonce que tout est installé" "grep -q 'Tout est installé' /tmp/packs"
ok "LMMS installé, avec sa banque de sons" "[ -x /usr/bin/lmms ] && [ -s /usr/share/sounds/sf2/FluidR3_GM.sf2 ]"
ok "réglage de départ, au nom de l'utilisateur" "grep -q FluidR3_GM /home/lino/.lmmsrc.xml && [ \$(stat -c %U /home/lino/.lmmsrc.xml) = lino ]"
cp /home/lino/.lmmsrc.xml /tmp/depart.xml; echo "<!-- à moi -->" > /home/lino/.lmmsrc.xml; moi "volt-packs LMMS" </dev/null >/dev/null 2>&1; ok "relancé, il n'écrase pas un réglage existant" "grep -q 'à moi' /home/lino/.lmmsrc.xml"
cp /tmp/depart.xml /home/lino/.lmmsrc.xml; chown lino:lino /home/lino/.lmmsrc.xml

echo "--- Les autres applications s'installent comme avant"
moi "volt-packs mbpoll Inconnue" </dev/null >/tmp/p2 2>&1; tail -2 /tmp/p2; ok "mbpoll installé, l'inconnue signalée" "command -v mbpoll >/dev/null && grep -q 'Inconnue (inconnue' /tmp/p2"

echo "--- Du son, comme sur le PC (PipeWire, sortie factice)"
cat > /tmp/session.sh <<'P'
#!/bin/bash
pipewire & sleep 1; wireplumber & pipewire-pulse & sleep 3
pactl load-module module-null-sink sink_name=essai >/dev/null; pactl set-default-sink essai; pactl info | grep -E "Server Name|Default Sink|Nom du serveur|par défaut"
"$@"
P
chmod 755 /tmp/session.sh
m=$(find /usr/share/lmms/projects -name '*.mmp*' | sort | head -1); echo "morceau de démonstration : $m"; moi "timeout 200 lmms render '$m' -o /home/lino/demo.wav -f wav" >/tmp/rendu 2>&1; tail -c 200 /tmp/rendu | tr '\r' '\n' | tail -2
python3 - <<'P' | tee /tmp/niveau
import wave, numpy as np
w = wave.open("/home/lino/demo.wav"); a = np.frombuffer(w.readframes(w.getframerate() * 60), np.int16)
m = int(np.abs(a.astype(int)).max()); print("durée", round(w.getnframes() / w.getframerate()), "s, niveau max", m, "SON" if m > 1000 else "MUET")
P
ok "un morceau exporté en WAV contient bien du son" "grep -q SON /tmp/niveau"

echo "--- Jarvis"
for a in "ouvre LMMS" "ouvre FL Studio" "lance le logiciel de musique"; do moi "python3 -B -c 'import sys; sys.path.insert(0,\"/usr/local/lib/volt/jarvis\"); import actions; print(\"$a\", actions.comprendre(\"$a\"))'"; done
fen() { xdotool search --onlyvisible --name LMMS 2>/dev/null | while read -r w; do xdotool getwindowname "$w"; done | sort -u | tr '\n' '|'; }
cat > /tmp/j.py <<'P'
import sys, time
sys.path.insert(0, "/usr/local/lib/volt/jarvis")
import actions
for q in ("LMMS", "FL Studio", "le logiciel de musique", "un logiciel de musique"):
    vu = []; vrai, actions.lancer = actions.lancer, lambda *a: vu.append(a); actions.ouvrir(q); actions.lancer = vrai; print("JARVIS", q, vu)
print(actions.executer(*actions.comprendre("Jarvis, ouvre FL Studio")), flush=True); time.sleep(70)
P
chmod 644 /tmp/j.py; moi "dbus-run-session -- /tmp/session.sh python3 -B /tmp/j.py" >/tmp/j 2>&1 &
for i in $(seq 45); do sleep 1; [ -n "$(fen)" ] && break; done; sleep 12; import -window root /r/lmms.png; echo "fenêtres : $(fen)"; grep "JARVIS\|ouvert" /tmp/j
if fen | grep -q Configuration; then grep -n "mixer\|app " /home/lino/.lmmsrc.xml; fi
ok "LMMS s'ouvre directement, sans la fenêtre de réglage audio" "! fen | grep -q Configuration"
moi "pactl list sink-inputs" 2>/dev/null | grep -iE "application.name" | head -3
ok "« ouvre FL Studio » lance LMMS" "pgrep -x 'lmms|lmms.real' >/dev/null && [ -n \"\$(fen)\" ]"
ok "les 4 façons de le demander trouvent LMMS" "[ \$(grep -c 'JARVIS.*lmms.desktop' /tmp/j) = 4 ]"
ok "LMMS a gardé la banque de sons" "grep -q FluidR3_GM /home/lino/.lmmsrc.xml"
echo "FIN $e"; exit $e
