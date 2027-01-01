#!/bin/bash
# Vérifie les copies datées : contenu, rien en double, copie sur clé USB, tri des anciennes.
v=$(cd "$(dirname "$0")/.." && pwd)/systeme/usr/local/bin/volt-sauvegarde; export HOME=$(mktemp -d) USER=moi; export VOLT_MEDIA=$HOME/media VOLT_SAUVE=$HOME/Sauvegardes; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
n() { find "$1" -maxdepth 1 -type d -name '20*' 2>/dev/null | wc -l; }
bash $v --auto; ok "rien à copier" '[ $(n $VOLT_SAUVE) = 0 ]'
mkdir -p "$HOME/Projets/Automates/Poste Ladder/build"; echo un > "$HOME/Projets/Automates/Poste Ladder/main.ld"; echo gros > "$HOME/Projets/Automates/Poste Ladder/build/x.o"; echo fixe > $HOME/Projets/fixe.txt
bash $v --auto; d=$(ls -d $VOLT_SAUVE/20*); ok "première copie" '[ "$(cat "$d/Projets/Automates/Poste Ladder/main.ld")" = un ] && [ ! -e "$d/Projets/Automates/Poste Ladder/build" ]'
mv "$d" $VOLT_SAUVE/2026-12-31_10h00; bash $v --auto | grep -q "Rien n'a changé"; ok "rien de neuf, pas de copie en plus" '[ $(n $VOLT_SAUVE) = 1 ]'
echo deux > "$HOME/Projets/Automates/Poste Ladder/main.ld"; mkdir -p $VOLT_MEDIA/SAUVEGARDE; bash $v --auto; ok "nouvelle copie, l'ancienne intacte" '[ $(n $VOLT_SAUVE) = 2 ] && [ "$(cat "$VOLT_SAUVE/2026-12-31_10h00/Projets/Automates/Poste Ladder/main.ld")" = un ]'
ok "fichier inchangé stocké une seule fois" '[ $(stat -c %h $VOLT_SAUVE/2026-12-31_10h00/Projets/fixe.txt) = 2 ]'
ok "copie sur la clé" '[ "$(cat $VOLT_MEDIA/SAUVEGARDE/Volt/20*/Projets/Automates/*/main.ld)" = deux ]'
for m in 01 02 03; do for j in 03 17; do mkdir -p $VOLT_SAUVE/2025-$m-${j}_08h00; done; done; for i in $(seq 10 28); do mkdir -p $VOLT_SAUVE/2026-11-${i}_08h00; done
echo trois > $HOME/Projets/fixe.txt; sleep 1; mv $(ls -d $VOLT_SAUVE/2027* | tail -1) $VOLT_SAUVE/2026-12-31_11h00 2>/dev/null; bash $v --auto
ok "garde 20 copies et une par mois ancien" '[ -d $VOLT_SAUVE/2025-01-17_08h00 ] && [ ! -d $VOLT_SAUVE/2025-01-03_08h00 ] && [ -d $VOLT_SAUVE/2025-03-17_08h00 ] && [ -d $VOLT_SAUVE/2026-12-31_10h00 ]'; ls $VOLT_SAUVE | tr '\n' ' '
echo; echo "FIN $e"; exit $e
