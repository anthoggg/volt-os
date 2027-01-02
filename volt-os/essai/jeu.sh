#!/bin/bash
# Debian 13 neuf : le mode jeu met tout en pause, puis remet tout. La carte graphique et le profil de puissance sont simulés.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq python3 xfconf xfwm4 xvfb xdotool dbus-x11 xterm procps libnotify-bin xfce4-notifyd xfce4-power-manager xdg-user-dirs psmisc desktop-file-utils >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m -s /bin/bash lino; cp -r $s/usr/local/. /usr/local/; cp -r $s/usr/share/applications/. /usr/share/applications/; chmod -R a+rX /usr/local; chmod 755 /usr/local/bin/* /usr/local/lib/volt/premiere-session; mkdir -p /run/user/1000; chown lino:lino /run/user/1000; chmod 777 /r
cat > /usr/local/bin/notify-send <<'X'
#!/bin/bash
printf '%s\n' "$*" >> /tmp/notes
X
cat > /usr/local/bin/powerprofilesctl <<'X'
#!/bin/bash
case $1 in get) cat /tmp/profil ;; set) echo "$2" > /tmp/profil ;; esac
X
printf '#!/bin/bash\necho 3712\n' > /usr/local/bin/nvidia-smi
# un faux Jarvis, qui a le même nom de programme que le vrai
mkdir -p /opt/volt/jarvis; cat > /opt/volt/jarvis/fenetre.py <<'X'
import signal, sys, time
signal.signal(signal.SIGTERM, lambda *_: (open("/tmp/jarvis-ferme", "a").write("x"), sys.exit(0)))
while True: time.sleep(.2)
X
printf '#!/bin/bash\nexec python3 /opt/volt/jarvis/fenetre.py\n' > /usr/local/bin/jarvis; chmod 755 /usr/local/bin/*; echo balanced > /tmp/profil; touch /tmp/notes /tmp/jarvis-ferme; chmod 666 /tmp/profil /tmp/notes /tmp/jarvis-ferme
Xvfb :9 -screen 0 1280x720x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
moi() { su lino -c "export DISPLAY=:9 HOME=/home/lino LANG=C.UTF-8 XDG_RUNTIME_DIR=/run/user/1000 XDG_CURRENT_DESKTOP=XFCE DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/1000/bus; cd; $1"; }
moi "dbus-daemon --session --address=unix:path=/run/user/1000/bus --fork"; moi "xfwm4 --compositor=on >/dev/null 2>&1 &"; sleep 3
q() { moi "xfconf-query -c $1 -p $2 2>/dev/null"; }; etat() { echo "effets=$(q xfwm4 /general/use_compositing) silence=$(q xfce4-notifyd /do-not-disturb) présentation=$(q xfce4-power-manager /xfce4-power-manager/presentation-mode) puissance=$(cat /tmp/profil) jarvis=$(pgrep -fc '[j]arvis/fenetre') atelier=$(xdotool search --onlyvisible --class volt-atelier 2>/dev/null | wc -l)"; }
moi "xfconf-query -c xfwm4 -p /general/use_compositing -n -t bool -s true"; moi "setsid -f jarvis >/dev/null 2>&1"; moi "xterm -class volt-atelier -e sleep 999 >/dev/null 2>&1 &"; sleep 3
A=$(etat); echo "avant    $A"; moi volt-jeu; sleep 1; J=$(etat); echo "en jeu   $J"
ok "tout est en pause" "[ '$J' = 'effets=false silence=true présentation=true puissance=performance jarvis=0 atelier=0' ]"; ok "Jarvis a été fermé proprement" "[ -s /tmp/jarvis-ferme ]"; moi "volt-jeu etat"
moi "volt-jeu on" >/dev/null; ok "deux fois de suite : il garde les anciens réglages" "grep -q 'use_compositing true' /home/lino/.config/volt/jeu"
moi volt-jeu; sleep 2; B=$(etat); echo "après    $B"; ok "tout est revenu" "[ '$B' = '$A' ]"; ok "rien ne traîne" "[ ! -e /home/lino/.config/volt/jeu ]"
echo "--- PC éteint pendant le jeu"; moi volt-jeu >/dev/null; pkill -f jarvis/fenetre; moi /usr/local/lib/volt/premiere-session; C=$(etat); echo "session  $C"; ok "l'ouverture de session remet les réglages" "[[ '$C' = effets=true\ silence=\ présentation=\ puissance=balanced* ]]"
ok "raccourcis posés" "[ \"\$(q xfce4-keyboard-shortcuts '/commands/custom/\\<Super\\>g')\" = volt-jeu ] && [ \"\$(q xfce4-keyboard-shortcuts '/commands/custom/\\<Super\\>c')\" = volt-corriger ]"
moi "xfconf-query -c xfce4-keyboard-shortcuts -p '/commands/custom/<Super>g' -n -t string -s perso; rm ~/.config/volt/raccourcis-1; /usr/local/lib/volt/premiere-session"; ok "un raccourci à toi n'est pas écrasé" "[ \"\$(q xfce4-keyboard-shortcuts '/commands/custom/\\<Super\\>g')\" = perso ]"
echo "--- la surveillance pendant le jeu"; cat > /tmp/v.py <<'X'
import os, sys; sys.path.insert(0, "/usr/local/lib/volt/sante"); import veille as V
def joue(jeu):
    os.makedirs(os.path.dirname(V.JEU), exist_ok=True); open(V.JEU, "w").close() if jeu else os.path.exists(V.JEU) and os.unlink(V.JEU)
    l = []; v = V.Veille(mes=object(), dire=lambda a, b: l.append(a)); v.coupable = lambda *a: "jeu"
    for t in range(0, 300, 5): v.regarder(dict(temp=97, cpu=99, mem=50, attente_memory=0, libre=50, libre_go=200, nv={"temp": 70}), t)
    return l
n, j = joue(False), joue(True); print("sans jeu :", n); print("en jeu   :", j); joue(False); sys.exit(0 if len(n) == 2 and len(j) == 1 and "chauffe" in j[0] else 1)
X
moi "python3 /tmp/v.py"; ok "en jeu, seule la chaleur prévient" "[ $? = 0 ]"; echo "--- messages"; cat /tmp/notes; desktop-file-validate /usr/share/applications/volt-jeu.desktop /usr/share/applications/volt-corriger.desktop && echo "fichiers de menu valides"; echo "FIN $e"
