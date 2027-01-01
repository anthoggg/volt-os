#!/bin/bash
# Debian 13 neuf : un paquet fait avec outils/applis-web.sh s'installe, apparaît dans le menu Xfce et s'ouvre dans Firefox.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq firefox-esr libgarcon-common libgarcon-1-dev xfce4-panel curl gcc pkg-config libglib2.0-bin desktop-file-utils zenity xfce4-terminal sudo xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m lino; mkdir -p /tmp/a/pages/essai /tmp/a/icones; cd /tmp/a
printf 'essai\tÉssai d’appli\tUne page\thttps://introuvable.invalid/x\n' > l.tsv
cat > pages/essai/index.html <<'H'
<!doctype html><meta charset=utf-8><title>depart</title><script>let n=+(localStorage.n||0)+1;localStorage.n=n;document.title="COPIE-"+n</script><h1>Copie du PC</h1>
H
echo '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8" fill="red"/></svg>' > icones/essai.svg
bash $V/outils/applis-web.sh l.tsv pages icones /tmp/essai.deb; chmod 644 /tmp/essai.deb
apt-get install -yq /tmp/essai.deb > /tmp/i 2>&1; ok "paquet installé" "dpkg -s mes-applis | grep -q '^Status: install ok'"
ok "fichiers .desktop valides" "! desktop-file-validate /usr/share/applications/mes-applis-*.desktop | grep error"
cat > m.c <<'C'
#include <garcon/garcon.h>
static void v(GarconMenu*m,int n){const char*k=garcon_menu_element_get_name(GARCON_MENU_ELEMENT(m));g_print("%*s[%s]\n",n,"",k?k:"?");GList*l;for(l=garcon_menu_get_elements(m);l;l=l->next)if(GARCON_IS_MENU(l->data))v(l->data,n+2);else if(GARCON_IS_MENU_ITEM(l->data))g_print("%*s%s\n",n+2,"",garcon_menu_item_get_name(l->data));}
int main(){garcon_set_environment("XFCE");GarconMenu*m=garcon_menu_new_applications();GError*e=NULL;if(!garcon_menu_load(m,NULL,&e)){g_print("%s\n",e->message);return 1;}v(m,0);}
C
gcc m.c -o m $(pkg-config --cflags --libs garcon-1) && XDG_MENU_PREFIX=xfce- ./m > /tmp/menu.txt; cat /tmp/menu.txt
ok "dossier « Mes applis » dans le menu" "grep -A1 'Mes applis' /tmp/menu.txt | grep -q 'ssai'"
chmod 777 /r; export DISPLAY=:9; Xvfb :9 -screen 0 1200x800x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
ouvrir() { su lino -c "export DISPLAY=:9 XDG_CURRENT_DESKTOP=XFCE; dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec $1'" >/tmp/j 2>&1 </dev/null & }
titre() { xwininfo -root -tree | grep -o 'COPIE-[0-9]*' | head -1; }
ouvrir "mon-appli essai"; for i in $(seq 40); do sleep 1; [ -n "$(titre)" ] && break; done; echo "fenêtre : $(titre)"; import -window root /r/appli.png
ok "sans Internet, la copie s'ouvre" '[ "$(titre)" = COPIE-1 ]'; sleep 12; pkill -u lino firefox; sleep 6; pkill -9 -u lino
ouvrir "mon-appli essai --sans-internet"; for i in $(seq 40); do sleep 1; [ -n "$(titre)" ] && break; done; echo "fenêtre : $(titre)"
ok "ce qui a été fait est gardé" '[ "$(titre)" = COPIE-2 ]'; pkill -9 -u lino
# double-clic sur un .deb
cp -r $s/usr/local/bin/volt-deb /usr/local/bin/; cp $s/usr/share/applications/volt-deb.desktop /usr/share/applications/; cp $s/etc/xdg/mimeapps.list /etc/xdg/; update-desktop-database
ok "double-clic sur .deb" "su lino -c 'XDG_CURRENT_DESKTOP=XFCE gio mime application/vnd.debian.binary-package' | head -1 | grep -q volt-deb.desktop"; su lino -c 'gio info -a standard::content-type /tmp/essai.deb' | tail -1
ouvrir "volt-deb /tmp/essai.deb"; sleep 6; import -window root /r/volt-deb.png; ok "fenêtre de confirmation" "xwininfo -root -tree | grep -q 'Installer cette application'"; pkill -9 -u lino
dpkg -r mes-applis >/dev/null; echo "lino ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/x; su lino -c "volt-deb /tmp/essai.deb --installer" </dev/null 2>&1 | tail -5; ok "installation par volt-deb" "dpkg -s mes-applis | grep -q '^Status: install ok'"
echo "FIN $e"; exit $e
