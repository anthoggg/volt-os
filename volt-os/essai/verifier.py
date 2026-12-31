#!/usr/bin/env python3
"""Démarre l'ISO dans une machine virtuelle, y tape des commandes et photographie l'écran.
   sudo python3 verifier.py image.iso dossier_de_sortie"""
import glob, os, re, socket, subprocess, sys, time
ISO, SORTIE = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
os.makedirs(SORTIE, exist_ok=True)
rapport = open(f"{SORTIE}/rapport.txt", "w", encoding="utf-8")
def note(t): print(t, flush=True); rapport.write(t + "\n"); rapport.flush()

class VM:
    def __init__(self, nom, *options):
        self.nom, self.n = nom, 0
        self.m, self.s = f"/tmp/{nom}.mon", f"/tmp/{nom}.ser"
        for f in (self.m, self.s):
            if os.path.exists(f): os.remove(f)
        kvm = ["-enable-kvm", "-cpu", "host"] if os.path.exists("/dev/kvm") else []
        self.p = subprocess.Popen(["qemu-system-x86_64", *kvm, "-m", "4096", "-smp", "2", "-display", "none", "-vga", "none",
            "-device", "virtio-vga,xres=1366,yres=768", "-device", "qemu-xhci", "-device", "usb-tablet", "-nic", "user,model=virtio-net-pci",
            "-monitor", f"unix:{self.m},server,nowait", "-serial", f"unix:{self.s},server,nowait", *options])
        time.sleep(2)
        self.ser = socket.socket(socket.AF_UNIX); self.ser.connect(self.s); self.ser.settimeout(1); self.tampon = ""
    def moniteur(self, c):
        k = socket.socket(socket.AF_UNIX); k.connect(self.m); k.settimeout(2)
        try: k.recv(4096)
        except OSError: pass
        k.sendall((c + "\n").encode()); time.sleep(1); k.close()
    def photo(self, nom):
        self.n += 1; f = f"{SORTIE}/{self.nom}-{self.n:02d}-{nom}"
        self.moniteur(f"screendump {f}.ppm"); time.sleep(1)
        if os.path.exists(f + ".ppm"):
            subprocess.run(["convert", f + ".ppm", "-colors", "255", f + ".png"]); os.remove(f + ".ppm")
    def lire(self, duree):
        fin = time.time() + duree
        while time.time() < fin:
            try:
                d = self.ser.recv(65536)
                if not d: break
                self.tampon += d.decode("utf-8", "replace")
            except OSError: pass
            yield self.tampon
    def attendre(self, motif, duree):
        for t in self.lire(duree):
            if re.search(motif, t): return True
        return False
    def ecrire(self, t): self.ser.sendall(t.encode())
    def commande(self, c, duree=60):
        self.tampon = ""; self.ecrire(f"{c}; echo FIN\"DE\"COMMANDE\n")
        ok = self.attendre(r"FINDECOMMANDE", duree)
        t = re.sub(r"\x1b\[[0-9;?]*[a-zA-Z]|\x1b\][^\x07]*\x07|\r", "", self.tampon)
        t = t.split("FINDECOMMANDE")[0]
        t = t.split('COMMANDE\n', 1)[-1]
        return (t.strip() or "(rien)") + ("" if ok else "\n[délai dépassé]")
    def fin(self):
        try: self.moniteur("quit")
        except OSError: pass
        time.sleep(1); self.p.kill()

# --- 1. Le menu de démarrage, tel que sur un vrai PC (ancien BIOS, puis UEFI)
ovmf = [f for f in ("/usr/share/OVMF/OVMF_CODE_4M.fd", "/usr/share/OVMF/OVMF_CODE.fd") if os.path.exists(f)]
for nom, opt in [("bios", [])] + ([("uefi", ["-drive", f"if=pflash,format=raw,readonly=on,file={ovmf[0]}"])] if ovmf else []):
    v = VM(nom, "-cdrom", ISO, "-boot", "d", *opt)
    time.sleep(7); v.photo("menu"); time.sleep(75); v.photo("bureau"); v.fin()

# --- 2. Le système lui-même, avec un terminal
subprocess.run("mkdir -p /tmp/cd && mount -o loop,ro '%s' /tmp/cd" % ISO, shell=True, check=True)
v = VM("test", "-cdrom", ISO, "-kernel", glob.glob("/tmp/cd/live/vmlinuz")[0], "-initrd", glob.glob("/tmp/cd/live/initrd.img")[0], "-append",
       "boot=live components username=volt hostname=volt locales=fr_FR.UTF-8 keyboard-layouts=fr timezone=Europe/Paris console=tty0 console=ttyS0,115200")
connecte = False
for _ in range(20):
    v.ecrire("\n")
    if v.attendre(r"(login:|\$)\s*$", 10):
        if re.search(r"login:\s*$", v.tampon):
            v.ecrire("volt\n"); v.attendre(r"(assword|asse).*:\s*$", 10); v.ecrire("live\n"); time.sleep(4)
        v.tampon = ""; v.ecrire("echo BON\"JOUR\"\n")
        if v.attendre("BONJOUR", 8): connecte = True; break
note(f"Terminal ouvert : {'oui' if connecte else 'NON'}")
time.sleep(45); v.photo("bureau")
v.commande("stty cols 200; export TERM=dumb DISPLAY=:0 XDG_RUNTIME_DIR=/run/user/$(id -u) PAGER=cat; export DBUS_SESSION_BUS_ADDRESS=unix:path=$XDG_RUNTIME_DIR/bus XAUTHORITY=$HOME/.Xauthority")
for titre, c in [
    ("Mémoire au repos", "free -m"),
    ("Système", "grep PRETTY /etc/os-release; uname -r; dpkg -l | grep -c ^ii"),
    ("Langue et clavier", "locale | head -2; grep XKBLAYOUT /etc/default/keyboard; setxkbmap -query | tail -2; date"),
    ("Services en échec", "systemctl --failed --no-legend"),
    ("Pare-feu", "sudo ufw status verbose | head -4"),
    ("Ports à l'écoute", "sudo ss -tulpnH | awk '{print $1,$5,$7}'"),
    ("Les plus gourmands", "ps -eo rss,comm --sort=-rss | head -14"),
    ("Bureau", "ls -la ~ ~/Bureau; cat ~/.config/user-dirs.dirs | grep DESKTOP; ls ~/.config/volt"),
    ("Fond d'écran", "xfconf-query -c xfce4-desktop -l -v | grep last-image; ls -l /usr/share/images/desktop-base/desktop-background; readlink -f /usr/share/images/desktop-base/desktop-background"),
    ("Barre des tâches", "xfconf-query -c xfce4-panel -l -v | head -40"),
    ("Thèmes", "xfconf-query -c xsettings -p /Net/ThemeName; xfconf-query -c xfwm4 -p /general/theme; fc-match Inter; fc-match 'JetBrains Mono'"),
    ("Logithèque", "flatpak remotes; ls /etc/apt/sources.list.d; cat /etc/apt/sources.list"),
    ("Tuto", "tuto wifi | head -12"),
    ("Bilan", "bilan"),
    ("Commandes maison", "for c in tuto kali bilan batterie volt-centre volt-installer volt-packs volt-maj; do command -v $c || echo MANQUE $c; done"),
    ("Outils", "for c in steam flatpak distrobox podman libreoffice firefox-esr gufw keepassxc timeshift thonny btop ncdu rg fdfind batcat magick yt-dlp mat2 lynis gamemoderun mangohud adb gh jstest-gtk powerprofilesctl calamares magick tldr; do command -v $c >/dev/null || echo absent $c; done"),
    ("Clé de signature partagée (doit être vide)", "ls /var/lib/dkms/mok* 2>/dev/null"),
    ("Internet", "nmcli -t -f STATE,CONNECTIVITY general; ping -c1 -W3 debian.org | tail -2"),
    ("Erreurs du journal", "journalctl -b -p err --no-pager | tail -25"),
    ("Erreurs de la session", "tail -30 ~/.xsession-errors"),
]:
    note(f"\n### {titre}\n{v.commande(c)}")
for nom, c, attente in [
    ("menu", "xfce4-popup-whiskermenu", 5), ("centre", "volt-centre", 6), ("kali", "volt-kali-menu", 6), ("applications", "volt-packs", 6),
    ("fichiers", "thunar", 6), ("tuto", "xdg-open /usr/share/volt/tuto/tuto.html", 25), ("word", "libreoffice --writer", 30),
    ("logitheque", "gnome-software", 30), ("installateur", "calamares-install-debian", 25)]:
    v.commande(f"({c} >/tmp/{nom}.log 2>&1 &)"); time.sleep(attente); v.photo(nom)
    v.commande("pkill -x zenity; pkill thunar; pkill firefox; pkill soffice; pkill -f gnome-software; pkill -x xfce4-popup-whis; true"); time.sleep(3)
note("\n### Mémoire après usage\n" + v.commande("free -m"))
note("\n### Journal de l'installateur\n" + v.commande("cat /tmp/installateur.log | tail -20; pgrep -a calamares"))
v.fin(); subprocess.run(["umount", "/tmp/cd"])
