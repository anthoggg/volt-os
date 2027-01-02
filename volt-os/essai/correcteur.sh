#!/bin/bash
# Debian 13 neuf : le correcteur seul (Grammalecte), puis avec le renfort (LanguageTool), dans une vraie fenêtre, avec un vrai texte à remplacer.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq sudo locales python3 python3-gi gir1.2-gtk-3.0 python3-grammalecte xclip xdotool xvfb xfwm4 dbus-x11 mousepad imagemagick procps wget fonts-noto-core fonts-inter arc-theme papirus-icon-theme >/tmp/apt 2>&1 || tail -3 /tmp/apt
echo "fr_FR.UTF-8 UTF-8" >> /etc/locale.gen; locale-gen >/dev/null; export LANG=fr_FR.UTF-8
useradd -m -s /bin/bash lino; echo "lino ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/x; chmod 440 /etc/sudoers.d/x
cp -r $s/usr/local/. /usr/local/; cp -r $s/usr/share/icons/. /usr/share/icons/; cp $s/usr/share/applications/volt-corriger.desktop /usr/share/applications/; chmod -R a+rX /usr/local; chmod 755 /usr/local/bin/*; chmod 777 /r
mkdir -p /run/user/1000; chown lino:lino /run/user/1000; chmod 700 /run/user/1000
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
cat > /tmp/env <<'X'
export DISPLAY=:9 HOME=/home/lino LANG=fr_FR.UTF-8 XDG_RUNTIME_DIR=/run/user/1000 GTK_THEME=Arc DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/1000/bus
cd
X
moi() { su lino -c ". /tmp/env; $1"; }
moi "dbus-daemon --session --address=unix:path=/run/user/1000/bus --fork"; moi "xfwm4 >/dev/null 2>&1 &" ; sleep 2
cat > /tmp/phrases.py <<'X'
"""Chaque phrase fausse doit devenir la bonne ; une phrase juste ne doit pas bouger."""
import sys, time; sys.path.insert(0, "/usr/local/lib/volt/correcteur")
import astuces, moteur
plus = len(sys.argv) > 1; m = moteur.Moteur(); ko = 0
P = [("J'ai changer le vérin.", "J'ai changé le vérin.", "er"), ("Je vous envoi le rapport demain.", "Je vous envoie le rapport demain.", "verbe"), ("La machine a été réparé hier par l'équipe du matin.", "La machine a été réparée hier par l'équipe du matin.", "accord-etre"),
     ("Il faut vérifié les contact NO et NF.", "Il faut vérifier les contacts NO et NF.", "er"), ("Si j'aurais su, j'aurais commandé la pièce.", "Si j'avais su, j'aurais commandé la pièce.", "si"), ("Ils mange a la cantine.", "Ils mangent à la cantine.", "verbe"),
     ("On à remplacé les deux capteur de la machine.", "On a remplacé les deux capteurs de la machine.", "a"), ("C'est moi qui a fait le réglage.", "C'est moi qui ai fait le réglage.", "verbe"), ("Je pense que sa va marcher.", "Je pense que ça va marcher.", "sa"),
     ("Les pièces que j'ai contrôlé sont bonnes.", "Les pièces que j'ai contrôlées sont bonnes.", "accord-avoir"), ("Vous pouvez me joindre au atelier.", "Vous pouvez me joindre à l'atelier.", "elision"), ("Nous avons rencontrer un problème avec le gravage laser.", "Nous avons rencontré un problème avec le gravage laser.", "er"),
     ("Tu est en retard.", "Tu es en retard.", "verbe"), ("Les opérateurs on fini leur poste.", "Les opérateurs ont fini leur poste.", "on"), ("Je doit finir avant midi.", "Je dois finir avant midi.", "verbe"), ("Ces l'équipe B qui commence.", "C'est l'équipe B qui commence.", "cest"),
     ("Il ma dit que la résistance est trop haute.", "Il m'a dit que la résistance est trop haute.", "ma"), ("Je suis aller voir le chef d'équipe.", "Je suis allé voir le chef d'équipe.", "er"), ("La maintenance a prit le moteur.", "La maintenance a pris le moteur.", "participe"), ("Cette outil est cassé.", "Cet outil est cassé.", "genre"),
     ("Les vérins sont bloquer.", "Les vérins sont bloqués.", "er"), ("Je voulait savoir si tu viens.", "Je voulais savoir si tu viens.", "verbe"), ("Malgré que le test soit bon, la pièce est rebutée.", "Bien que le test soit bon, la pièce est rebutée.", "malgre"),
     ("La machine fonctionne parfaitement et la production a repris à dix heures.",) * 2 + (None,), ("Nous avons remplacé le distributeur, puis nous avons relancé un lot complet.",) * 2 + (None,), ("Pouvez-vous m'envoyer la référence du capteur, s'il vous plaît ?",) * 2 + (None,), ("Bonjour,\nJ'ai finit le rapport.\n\nCordialement,\nPaul", "Bonjour,\nJ'ai fini le rapport.\n\nCordialement,\nPaul", "participe")]
if plus: P += [("Les capteurs son en panne depuis se matin.", "Les capteurs sont en panne depuis ce matin.", None), ("Le test est pas bon.", "Le test n'est pas bon.", "ne"), ("😀 Les opérateurs on fini.", "😀 Les opérateurs ont fini.", "on")]
t = time.time()
for faux, juste, cle in P:
    r, l = moteur.corriger_tout(faux, m.complet if plus else m.verifier); c = [f.cle for _, _, f in l]; bon = r == juste and (cle is None or cle in c); ko += not bon
    print("OK     " if bon else "RATÉ   ", repr(faux), "→", repr(r), c if bon else f"{c} attendu {juste!r} {cle}")
print(f"{len(P)} phrases en {time.time() - t:.1f} s, {ko} ratées"); reste = [f for f in m.verifier("Le gravage de l'épure et le test diélectrique.")]; print("mots du métier acceptés :", not reste, reste); m.fermer(); sys.exit(min(1, ko))
X
photo() { import -window root /r/$1.png; }; fen() { xdotool search --onlyvisible --class volt-corriger 2>/dev/null | tail -1; }
clic() { xdotool mousemove --window "$w" "$1" "$2"; sleep .3; xdotool click 1; }
essai_fenetre() { # le texte part d'un vrai éditeur, et y revient corrigé
  printf "Bonjour,\nIl faut vérifié les contact de la machine. Les opérateurs on fini leur poste.\nJ'ai changer le vérin se matin, sa marche.\nMerci." > /home/lino/rapport.txt; chown lino /home/lino/rapport.txt
  moi "mousepad /home/lino/rapport.txt >/dev/null 2>&1 &"; sleep 5; ed=$(xdotool search --onlyvisible --class mousepad | tail -1); xdotool windowactivate --sync "$ed"; sleep .5; xdotool key ctrl+a; sleep .7
  moi "volt-corriger >/tmp/fen.log 2>&1 &"; for i in $(seq 30); do sleep 1; [ -n "$(fen)" ] && break; done; echo "fenêtre ouverte en $i s"; sleep ${2:-4}; photo "$1-1"
  w=$(fen); xdotool windowactivate --sync "$w"; eval "$(xdotool getwindowgeometry --shell "$w")"; echo "fenêtre $WIDTH x $HEIGHT"
  clic $((WIDTH - 375)) $((HEIGHT - 34)); sleep ${2:-4}; photo "$1-2"          # Tout corriger
  clic $((WIDTH - 120)) $((HEIGHT - 34)); sleep 3; photo "$1-3"                  # Remplacer dans mon texte
  xdotool key ctrl+s; sleep 1.5; echo "--- le fichier, après :"; cat /home/lino/rapport.txt; echo; echo "---"; cat /tmp/fen.log
}
echo "=== Grammalecte seul"; moi "python3 /tmp/phrases.py"; ok "les phrases, sans renfort" "[ $? = 0 ]"
moi "volt-corriger --texte 'Je doit partir, les machine son arrêté.'"; essai_fenetre seul
ok "le texte corrigé est revenu dans l'éditeur" "grep -q 'Il faut vérifier les contacts' /home/lino/rapport.txt && grep -q 'opérateurs ont fini' /home/lino/rapport.txt && grep -q \"J'ai changé le vérin ce matin\" /home/lino/rapport.txt"
ok "le nombre de fautes est retenu, pas le texte" "grep -q '\"er\"' /home/lino/.local/share/volt/correcteur.json && ! grep -rqi 'vérin' /home/lino/.local/share/volt /run/user/1000 2>/dev/null"; cat /home/lino/.local/share/volt/correcteur.json; echo
moi "volt-corriger --vide >/dev/null 2>&1 &"; sleep 2; w=$(fen); xdotool windowactivate --sync "$w"; clic 300 24; sleep 1; photo progres; ok "un seul correcteur tourne" "[ $(pgrep -fc '[c]orrecteur/fenetre.py') = 1 ]"; pkill -f correcteur/fenetre.py; pkill mousepad; sleep 1
echo "=== Avec le renfort"; moi "volt-installer correcteur" 2>&1 | tail -4; du -sh /opt/volt-correcteur; moi "python3 /tmp/phrases.py plus"; ok "les phrases, avec le renfort" "[ $? = 0 ]"
essai_fenetre renfort 11; ok "« ça marche » est trouvé grâce au renfort" "grep -q 'ça marche' /home/lino/rapport.txt"; ps -eo rss,args --sort=-rss | head -4 | cut -c1-120; pkill -f correcteur/fenetre.py; sleep 1.5; ok "le renfort s'arrête avec le correcteur" "! pgrep -f languagetool-server >/dev/null"
desktop-file-validate /usr/share/applications/volt-corriger.desktop 2>/dev/null; echo "FIN $e"
