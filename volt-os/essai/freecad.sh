#!/bin/bash
# Debian 13 neuf : FreeCAD (Flatpak) par volt-packs, ses réglages, l'ancien FreeCAD de Debian à retirer, et Jarvis qui l'ouvre.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
place() { df --output=used -BM / | tail -1 | tr -dc 0-9; }
apt-get update -q >/dev/null; apt-get install -yq python3 sudo locales flatpak xvfb xfwm4 dbus-x11 imagemagick procps xdotool zenity libgtk-3-bin libnotify-bin fonts-noto-core >/tmp/apt 2>&1 || tail -3 /tmp/apt
echo "fr_FR.UTF-8 UTF-8" >> /etc/locale.gen; locale-gen >/dev/null; export LANG=fr_FR.UTF-8
useradd -m -s /bin/bash lino; chown lino:lino /home/lino; echo "lino ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/x; chmod 440 /etc/sudoers.d/x
cp -r $s/usr/local/. /usr/local/; mkdir -p /usr/share/volt; cp -r $s/usr/share/volt/. /usr/share/volt/; chmod -R a+rX /usr/local /usr/share/volt; chmod 755 /usr/local/bin/*; chmod 777 /r
mkdir -p /run/user/1000 /run/dbus && chown lino:lino /run/user/1000 && chmod 700 /run/user/1000; dbus-daemon --system --fork
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino LANG=fr_FR.UTF-8 XDG_CURRENT_DESKTOP=XFCE XDG_DATA_DIRS=/var/lib/flatpak/exports/share:/usr/local/share:/usr/share; cd; $1"; }
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9; su lino -c "DISPLAY=:9 xfwm4" >/dev/null 2>&1 &
vieux() { dpkg-query -W -f '${db:Status-Abbrev}\t${Package} ${Version}\n' 'freecad*' 'libfreecad*' 2>/dev/null | grep ^ii; }
menu() { find /usr/share/applications /var/lib/flatpak/exports/share/applications -iname '*freecad*.desktop'; }

echo "--- L'ancien FreeCAD de Debian, comme sur un PC qui l'a déjà"
apt-get install -yq --no-install-recommends freecad >/tmp/vieux 2>&1 || tail -3 /tmp/vieux; vieux
mkdir -p "/home/lino/Pièces"; echo piece > "/home/lino/Pièces/support.FCStd"; chown -R lino:lino /home/lino

echo "--- volt-packs FreeCAD, d'abord en gardant l'ancien (réponse n)"
cat > /tmp/packs.py <<'X'
"""Lance volt-packs dans un vrai terminal, comme le Centre, et répond à la question. packs.py n|o fichier"""
import os, pty, pwd, select, subprocess, sys, termios, time
u = pwd.getpwnam("lino"); pid, fd = pty.fork()
if pid == 0:
    os.initgroups("lino", u.pw_gid); os.setgid(u.pw_gid); os.setuid(u.pw_uid); os.chdir(u.pw_dir)
    os.environ.update(HOME=u.pw_dir, USER="lino", LOGNAME="lino", XDG_RUNTIME_DIR="/run/user/1000", LANG="fr_FR.UTF-8", TERM="xterm")
    os.execvp("dbus-run-session", ["dbus-run-session", "--", "volt-packs", "FreeCAD"])
t, b, vu, dit, avant = time.time(), b"", 0, 0, None
while time.time() - t < (1100 if not dit else t2 - t + 90):
    a = termios.tcgetattr(fd); e = f"Entrée comprise : {bool(a[0] & termios.ICRNL)}, lignes : {bool(a[3] & termios.ICANON)}, écho : {bool(a[3] & termios.ECHO)}"
    if e != avant: print(f"  [{time.time() - t:5.1f} s] {e}   après « {b[-60:].decode(errors='replace').split(chr(10))[-1].strip()} »"); avant = e
    if select.select([fd], [], [], 1)[0]:
        try: x = os.read(fd, 65536)
        except OSError: break
        if not x: break
        b += x
    if os.waitpid(pid, os.WNOHANG)[0]: break
    if "dans le menu ? [O/n]".encode() in b[vu:] and not dit:
        dit = 1; time.sleep(.5); os.write(fd, sys.argv[1].encode() + b"\r"); t2 = time.time()
else:
    print("TROP LONG"); print(subprocess.run("ps -eo pid,ppid,pgid,sid,tpgid,stat,wchan:20,args --forest | grep -v 'ps -eo' | tail -45 | cut -c1-170", shell=True, capture_output=True, text=True).stdout)
    print(b[-1500:].decode(errors="replace")); 
if dit: print(f"fini {time.time() - t2:.0f} s après la réponse")
open(sys.argv[2], "wb").write(b)
X
filtre() { tr '\r' '\n' | grep -aE "FreeCAD :|FreeCAD est installé, mais|ancien FreeCAD|enlever|Tes pièces|Tout est installé|Pas installé|Ferme ta session|rror|rreur" | uniq | tail -15; }
pas() { echo "[$((SECONDS / 60)) min $((SECONDS % 60)) s] $1"; }
pas "début"; p=$(place); t=$SECONDS; python3 /tmp/packs.py n /tmp/p1; filtre </tmp/p1; echo "durée $((SECONDS-t)) s, place prise $(( $(place)-p )) Mo"
ok "FreeCAD installé en Flatpak" "flatpak info org.freecad.FreeCAD >/tmp/info 2>&1"; grep -iE "version|runtime :|runtime:|install" /tmp/info
ok "volt-packs va jusqu'au bout" "grep -aq 'Tout est installé' /tmp/p1"
ok "« n » garde l'ancien" "vieux | grep -q freecad"
pas "première installation finie"; echo "--- puis en l'enlevant (réponse o)"
python3 /tmp/packs.py o /tmp/p2; filtre </tmp/p2
ok "l'ancien FreeCAD est parti" "! vieux | grep -q ."
ok "le nouveau est toujours là" "flatpak info org.freecad.FreeCAD >/dev/null 2>&1"
ok "un seul FreeCAD dans le menu" "[ \$(menu | wc -l) = 1 ]"; menu
ok "les pièces de l'utilisateur sont intactes" "[ -s '/home/lino/Pièces/support.FCStd' ]"
cat > /home/lino/lire.py <<'P'
import FreeCAD as A
p = "User parameter:BaseApp/Preferences/"
print("LU", "|".join(A.ParamGet(p + g).GetString(c, "-") for g, c in (("General", "Language"), ("General", "AutoloadModule"), ("View", "NavigationStyle"))), ".".join(A.Version()[:3]))
P
cat > /home/lino/changer.py <<'P'
import FreeCAD as A
A.ParamGet("User parameter:BaseApp/Preferences/View").SetString("NavigationStyle", "Gui::BlenderNavigationStyle"); A.saveParameter()
P
sed 's/Gui::BlenderNavigationStyle/Gui::SolidWorksNavigationStyle/' /home/lino/changer.py > /home/lino/remettre.py
fc() { moi "timeout -k 5 200 dbus-run-session -- flatpak run --command=FreeCADCmd org.freecad.FreeCAD /home/lino/$1 </dev/null >/tmp/fc.txt 2>&1"; grep -a LU /tmp/fc.txt || tail -5 /tmp/fc.txt; }
L=$(fc lire.py); echo "$L"; ok "français, Part Design et souris SolidWorks" "[[ '$L' == *'LU French|PartDesignWorkbench|Gui::SolidWorksNavigationStyle'* ]]"
ls -la /home/lino/.local/share/volt 2>/dev/null; ok "rien ne traîne dans le dossier personnel" "[ -z \"\$(ls -A /home/lino/.local/share/volt 2>/dev/null)\" ]"
fc changer.py; moi "dbus-run-session -- bash /usr/local/lib/volt/apres/FreeCAD" </dev/null >/tmp/apres.txt 2>&1; cat /tmp/apres.txt; L=$(fc lire.py); echo "$L"; ok "un réglage déjà choisi n'est pas écrasé" "[[ '$L' == *'Gui::BlenderNavigationStyle'* ]]"; fc remettre.py

pas "réglages lus"; echo "--- Jarvis l'ouvre"
cat > /tmp/j.py <<'P'
import sys, time
sys.path.insert(0, "/usr/local/lib/volt/jarvis")
import actions
for q in ("FreeCAD", "free cad", "SolidWorks", "solid works"):
    vu = []; vrai, actions.lancer = actions.lancer, lambda *a: vu.append(a); actions.ouvrir(q); actions.lancer = vrai; print("JARVIS", q, vu)
print(actions.executer(*actions.comprendre("Jarvis, lance SolidWorks")), flush=True); time.sleep(170)
P
chmod 644 /tmp/j.py; moi "dbus-run-session -- python3 -B /tmp/j.py" >/tmp/j 2>&1 &
fen() { xdotool search --onlyvisible --name FreeCAD 2>/dev/null | while read -r w; do xdotool getwindowname "$w"; done | sort -u | tr '\n' '|'; }
for i in $(seq 90); do sleep 1; [ -n "$(fen)" ] && break; done; echo "fenêtre après $i s"; sleep 25; import -window root /r/freecad.png; echo "fenêtres : $(fen)"; grep "JARVIS\|ouvert\|trouve" /tmp/j
ok "« lance SolidWorks » ouvre FreeCAD" "[ -n \"\$(fen)\" ]"
ok "les 4 façons de le demander trouvent FreeCAD" "[ \$(grep -c 'JARVIS.*org.freecad.FreeCAD.desktop' /tmp/j) = 4 ]"
w=$(xdotool search --onlyvisible --name FreeCAD | tail -1); xdotool windowactivate --sync "$w" 2>/dev/null; sleep 1; xdotool key --clearmodifiers ctrl+n; sleep 12; import -window root /r/freecad2.png
for i in 1 2; do tr "\r" "\n" </tmp/p$i | grep -av "%" | tail -40 > /r/volt-packs-$i.txt; done
echo "FIN $e"; exit $e
