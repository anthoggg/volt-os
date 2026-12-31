#!/usr/bin/env python3
"""Démarre l'ISO dans une machine virtuelle, y tape des commandes et photographie l'écran.
   sudo python3 verifier.py image.iso dossier_de_sortie [scenario.txt]
   Avec un scénario, il rejoue des clics et des touches : c'est ainsi que l'installation est testée."""
import glob, json, os, re, shutil, socket, subprocess, sys, time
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
        machine = [] if os.environ.get("ANCIEN_PC") else ["-machine", "q35"]   # q35 : PC récent, sans lecteur de disquette
        self.p = subprocess.Popen(["qemu-system-x86_64", *machine, *kvm, "-m", "4096", "-smp", "2", "-display", "none", "-vga", "none",
            "-device", "virtio-vga,xres=1280,yres=800", "-device", "qemu-xhci", "-device", "usb-tablet", "-nic", "user,model=virtio-net-pci",
            "-monitor", f"unix:{self.m},server,nowait", "-qmp", f"unix:/tmp/{nom}.qmp,server,nowait", "-serial", f"unix:{self.s},server,nowait", *options])
        time.sleep(2)
        self.ser = socket.socket(socket.AF_UNIX); self.ser.connect(self.s); self.ser.settimeout(1); self.tampon = ""
    def moniteur(self, c):
        k = socket.socket(socket.AF_UNIX); k.connect(self.m); k.settimeout(2)
        try: k.recv(4096)
        except OSError: pass
        k.sendall((c + "\n").encode()); time.sleep(0.3); k.close()
    def souris(self, x, y, clics=1):
        q = socket.socket(socket.AF_UNIX); q.connect(f"/tmp/{self.nom}.qmp"); q.settimeout(1)
        def dis(o):
            q.sendall((json.dumps(o) + "\n").encode()); time.sleep(0.08)
            try: q.recv(4096)
            except OSError: pass
        dis({"execute": "qmp_capabilities"})
        pos = [{"type": "abs", "data": {"axis": a, "value": int(v * 32767 / m)}} for a, v, m in (("x", x, 1280), ("y", y, 800))]
        dis({"execute": "input-send-event", "arguments": {"events": pos}}); time.sleep(0.2)
        for _ in range(clics):
            for bas in (True, False):
                dis({"execute": "input-send-event", "arguments": {"events": [{"type": "btn", "data": {"button": "left", "down": bas}}]}})
        q.close()
    def texte(self, t):  # lettres minuscules, sur un clavier azerty
        carte = {"a": "q", "q": "a", "z": "w", "w": "z", "m": "semicolon", " ": "spc", "-": "6"}
        for c in t: self.moniteur("sendkey " + carte.get(c, c))
    def photo(self, nom):
        self.n += 1; f = f"{SORTIE}/{self.nom}-{self.n:02d}-{nom}"
        self.moniteur(f"screendump {f}.ppm"); time.sleep(1.5)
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
        t = t.split('COMMANDE\n', 1)[-1] if 'COMMANDE\n' in t else t
        return (t.strip() or "(rien)") + ("" if ok else "\n[délai dépassé]")
    def fin(self):
        try: self.moniteur("quit")
        except OSError: pass
        time.sleep(1); self.p.kill()

def ouvrir_terminal(v):
    for _ in range(20):
        v.ecrire("\n")
        if v.attendre(r"(login:|\$)\s*$", 10):
            if re.search(r"login:\s*$", v.tampon):
                v.ecrire("volt\n"); v.attendre(r"(assword|asse).*:\s*$", 10); v.ecrire("live\n"); time.sleep(4)
            v.tampon = ""; v.ecrire("echo BON\"JOUR\"\n")
            if v.attendre("BONJOUR", 8):
                v.commande("stty cols 200; export LC_ALL=C.UTF-8 TERM=dumb DISPLAY=:0 XDG_RUNTIME_DIR=/run/user/$(id -u) PAGER=cat; export DBUS_SESSION_BUS_ADDRESS=unix:path=$XDG_RUNTIME_DIR/bus XAUTHORITY=$HOME/.Xauthority")
                return True
    return False
# Comme une vraie clé USB
CLE = ["-drive", f"id=cle,if=none,format=raw,readonly=on,file={ISO}", "-device", "usb-storage,drive=cle,bootindex=1"]
NOYAU = [*CLE, "-kernel", "/tmp/cd/live/vmlinuz", "-initrd", "/tmp/cd/live/initrd.img", "-append",
         "boot=live components username=volt hostname=volt locales=fr_FR.UTF-8 keyboard-layouts=fr timezone=Europe/Paris console=tty0 console=ttyS0,115200"]

if len(sys.argv) > 3:
    subprocess.run("mkdir -p /tmp/cd && mount -o loop,ro '%s' /tmp/cd" % ISO, shell=True, check=True)
    subprocess.run(["qemu-img", "create", "-q", "-f", "qcow2", "/tmp/disque.qcow2", "40G"], check=True)
    shutil.copy("/usr/share/OVMF/OVMF_VARS_4M.fd", "/tmp/vars.fd")
    uefi = ["-drive", "if=pflash,format=raw,readonly=on,file=/usr/share/OVMF/OVMF_CODE_4M.fd", "-drive", "if=pflash,format=raw,file=/tmp/vars.fd",
            "-drive", "file=/tmp/disque.qcow2,if=virtio,cache=unsafe"]
    v = None
    for ligne in open(sys.argv[3], encoding="utf-8").read().splitlines():
        o, _, a = ligne.strip().partition(" ")
        if not o: continue
        print(">", o, a, flush=True)
        if o == "boot":
            if v: v.fin()
            v = VM(a, *uefi, *(NOYAU if a == "iso" else []))
            if a == "iso": note(f"Terminal : {ouvrir_terminal(v)}")
        elif o == "attends": time.sleep(float(a))
        elif o == "photo": v.photo(a)
        elif o in ("clic", "double"): v.souris(*map(int, a.split()), 2 if o == "double" else 1); time.sleep(1)
        elif o == "touche": v.moniteur("sendkey " + a); time.sleep(0.5)
        elif o == "texte": v.texte(a)
        elif o == "hote": note(f"\n### Machine de test\n" + subprocess.run(a, shell=True, capture_output=True, text=True).stdout)
        elif o == "cmd": note(f"\n### {a}\n{v.commande(a, 900)}")
        else: note(f"ordre inconnu : {o}")
    if v: v.fin()
    subprocess.run(["umount", "/tmp/cd"]); sys.exit(0)

# --- 1. Le menu de démarrage, tel que sur un vrai PC (ancien BIOS, puis UEFI)
ovmf = [f for f in ("/usr/share/OVMF/OVMF_CODE_4M.fd", "/usr/share/OVMF/OVMF_CODE.fd") if os.path.exists(f)]
for nom, opt in [("bios", [])] + ([("uefi", ["-drive", f"if=pflash,format=raw,readonly=on,file={ovmf[0]}"])] if ovmf else []):
    v = VM(nom, *CLE, *opt)
    time.sleep(7); v.photo("menu"); time.sleep(75); v.photo("bureau"); v.fin()

# --- 2. Le système lui-même, avec un terminal
subprocess.run("mkdir -p /tmp/cd && mount -o loop,ro '%s' /tmp/cd" % ISO, shell=True, check=True)
v = VM("test", *NOYAU)
note(f"Terminal ouvert : {'oui' if ouvrir_terminal(v) else 'NON'}")
time.sleep(45); v.photo("bureau")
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
    ("logitheque", "gnome-software", 30)]:
    v.commande(f"({c} >/tmp/{nom}.log 2>&1 &)"); time.sleep(attente); v.photo(nom)
    v.commande("pkill -x zenity; pkill -i thunar; pkill firefox; pkill soffice; pkill -f gnome-software; pkill -x xfce4-popup-whis; true"); time.sleep(3)
note("\n### Mémoire après usage\n" + v.commande("free -m"))
v.fin(); subprocess.run(["umount", "/tmp/cd"])
