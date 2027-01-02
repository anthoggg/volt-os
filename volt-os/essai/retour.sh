#!/bin/bash
# Une vraie machine virtuelle Debian 13 : copie du système, dégâts, retour en arrière depuis le Bureau, puis depuis le menu de démarrage du PC.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd)
apt-get update -q >/dev/null; apt-get install -yq --no-install-recommends qemu-system-x86 qemu-utils openssh-client curl ca-certificates genisoimage python3 ovmf >/tmp/apt 2>&1 || tail -3 /tmp/apt
ls -l /dev/kvm; cd /tmp; curl -fsSL -o d.qcow2 https://cloud.debian.org/images/cloud/trixie/latest/debian-13-generic-amd64.qcow2 || exit 1; qemu-img resize -q d.qcow2 30G; ssh-keygen -q -t ed25519 -N '' -f cle
cat > user-data <<X
#cloud-config
users: [{name: lino, sudo: "ALL=(ALL) NOPASSWD:ALL", shell: /bin/bash, ssh_authorized_keys: ["$(cat cle.pub)"]}]
X
echo "instance-id: v1" > meta-data; genisoimage -quiet -output seed.iso -volid cidata -joliet -rock user-data meta-data
cp /usr/share/OVMF/OVMF_VARS_4M.fd vars.fd; tar -C "$V" -cf volt.tar systeme/usr/local systeme/etc/grub.d systeme/etc/systemd/system systeme/etc/default/grub.d
qemu-img create -q -f qcow2 b.qcow2 30G
cat > chiffrer.sh <<'X'
# Recopie la machine sur un disque chiffré, avec /boot à part : comme un Debian installé avec le disque chiffré.
set -e; export DEBIAN_FRONTEND=noninteractive; D=/dev/$(lsblk -dno NAME,TYPE,MOUNTPOINTS | awk '$2=="disk"{print $1}' | while read -r d; do lsblk -no MOUNTPOINTS "/dev/$d" | grep -q . || echo "$d"; done | grep vd | head -1); echo "disque $D"
apt-get install -yq cryptsetup cryptsetup-initramfs rsync dosfstools fdisk grub-efi-amd64 >/dev/null 2>&1
printf 'label: gpt\nsize=300M,type=U\nsize=1G\ntype=L\n' | sfdisk -q $D; sleep 2; mkfs.vfat -F32 ${D}1 >/dev/null; mkfs.ext4 -q ${D}2; echo -n secret | cryptsetup luksFormat -q --pbkdf-memory 65536 ${D}3 -; echo -n secret | cryptsetup open ${D}3 disque_crypt -; mkfs.ext4 -q /dev/mapper/disque_crypt
mount /dev/mapper/disque_crypt /mnt; mkdir -p /mnt/boot; mount ${D}2 /mnt/boot; mkdir -p /mnt/boot/efi; mount ${D}1 /mnt/boot/efi; rsync -aHAXx / /mnt/; u() { blkid -s UUID -o value "$1"; }
echo "UUID=$(u /dev/mapper/disque_crypt) / ext4 errors=remount-ro 0 1
UUID=$(u ${D}2) /boot ext4 defaults 0 2
UUID=$(u ${D}1) /boot/efi vfat umask=0077 0 1" > /mnt/etc/fstab; echo "disque_crypt UUID=$(u ${D}3) none luks,discard" > /mnt/etc/crypttab
sed -i 's/^GRUB_CMDLINE_LINUX=.*/GRUB_CMDLINE_LINUX="console=tty0 console=ttyS0,115200"/' /mnt/etc/default/grub; rm -f /mnt/etc/default/grub.d/*cloud*
for m in dev dev/pts proc sys run; do mount --bind /$m /mnt/$m; done; mount -t efivarfs efivarfs /mnt/sys/firmware/efi/efivars 2>/dev/null || true
chroot /mnt sh -c 'update-initramfs -u -k all && grub-install --target=x86_64-efi --efi-directory=/boot/efi --removable --no-nvram && update-grub' 2>&1 | tail -4; sync; echo prêt
X
cat > /tmp/vm.py <<'P'
"""Pilote la machine virtuelle : SSH pour l'ordinaire, la console série pour le menu de démarrage."""
import re, socket, subprocess, sys, threading, time
tout = []; s = q = None
def lancer(*disques):
    """Allume la machine ; à chaque demande de la phrase secrète, quelqu'un la tape."""
    global s, q
    q = subprocess.Popen(["qemu-system-x86_64", "-enable-kvm", "-cpu", "host", "-m", "4096", "-smp", "4"] + [x for d in disques for x in ("-drive", f"file={d},if=virtio")] + ["-cdrom", "/tmp/seed.iso", "-drive", "if=pflash,format=raw,readonly=on,file=/usr/share/OVMF/OVMF_CODE_4M.fd", "-drive", "if=pflash,format=raw,file=/tmp/vars.fd", "-nic", "user,model=virtio-net-pci,hostfwd=tcp:127.0.0.1:2222-:22", "-display", "none", "-serial", "unix:/tmp/serie,server=on,wait=off"])
    time.sleep(2); c = s = socket.socket(socket.AF_UNIX); s.connect("/tmp/serie")
    def suivre():
        try:
            for x in iter(lambda: c.recv(4096), b""):
                tout.append(x.decode(errors="replace"))
                t = "".join(tout); n = t.count("Please unlock disk")
                if n > suivre.n: suivre.n = n; time.sleep(1); c.sendall(b"secret\r")
        except OSError: pass
    suivre.n = "".join(tout).count("Please unlock disk"); threading.Thread(target=suivre, daemon=True).start()
lancer("/tmp/d.qcow2", "/tmp/b.qcow2")
ko = 0
def ok(t, v, d=""):
    global ko; ko += not v; print("OK     " if v else "RATÉ   ", t, "" if v else d, flush=True)
def ssh(c, t=900):
    try: r = subprocess.run(["ssh", "-i", "/tmp/cle", "-p", "2222", "-o", "StrictHostKeyChecking=no", "-o", "UserKnownHostsFile=/dev/null", "-o", "ConnectTimeout=4", "-o", "LogLevel=ERROR", "lino@127.0.0.1", c], capture_output=True, text=True, timeout=t)
    except subprocess.TimeoutExpired: return None
    return None if r.returncode == 255 else (r.stdout + r.stderr).strip()
def pret(t=240):
    f = time.time() + t
    while time.time() < f:
        if (r := ssh("cat /proc/sys/kernel/random/boot_id", 10)): return r
        time.sleep(3)
def serie(motif, t=240, depuis=0):
    f = time.time() + t
    while time.time() < f:
        if m := re.search(motif, "".join(tout)[depuis:]): return m
        time.sleep(1)
def copie(f, d): subprocess.run(["scp", "-q", "-i", "/tmp/cle", "-P", "2222", "-o", "StrictHostKeyChecking=no", "-o", "UserKnownHostsFile=/dev/null", f, "lino@127.0.0.1:" + d], check=True)
try:
    ok("la machine démarre", pret()); copie("/tmp/chiffrer.sh", "chiffrer.sh"); print(ssh("sudo cloud-init status --wait >/dev/null; sudo apt-get update -q >/dev/null; sudo bash chiffrer.sh")); ssh("sudo poweroff", 20); q.wait(90); lancer("/tmp/b.qcow2"); b0 = pret(); ok("le disque chiffré démarre", b0 and "crypt" in (ssh("findmnt -no SOURCE /") or ""), ssh("findmnt")); copie("/tmp/volt.tar", "volt.tar"); print(ssh("sudo cloud-init status --wait >/dev/null; lsblk -f; sudo apt-get update -q >/dev/null; sudo DEBIAN_FRONTEND=noninteractive apt-get install -yq timeshift >/dev/null 2>&1; dpkg-query -W timeshift"))
    print(ssh("""mkdir v; tar -C v -xf volt.tar; grep -rlI '@NOM@' v | xargs sed -i 's/@NOM@/Volt OS/g'; sudo cp -r v/systeme/. /; sudo chmod 755 /etc/grub.d/42_volt_retour /usr/local/lib/volt/retour /usr/local/bin/volt-retour; sudo chown -R root:root /etc/grub.d /usr/local /etc/systemd/system
sudo sed -i 's/^GRUB_CMDLINE_LINUX=.*/GRUB_CMDLINE_LINUX="console=tty0 console=ttyS0,115200"/' /etc/default/grub; sudo systemctl daemon-reload; sudo update-grub 2>&1 | tail -2; sudo grep -A14 'volt-retour' /boot/grub/grub.cfg"""))
    ok("la ligne est dans le menu de démarrage, une seule fois", ssh("sudo grep -c \"^menuentry 'Revenir en arri\" /boot/grub/grub.cfg") == "1"); ok("GRUB accepte le menu", ssh("sudo grub-script-check /boot/grub/grub.cfg && echo bon") == "bon")
    ssh("echo avant | sudo tee /etc/temoin; echo mien > ~/perso"); t = time.time(); print(ssh("volt-retour copier 'avant la mise à jour'")); print(f"   première copie en {time.time() - t:.0f} s"); print(ssh("volt-retour liste; sudo cat /etc/timeshift/timeshift.json | head -40")); ok("la copie existe", "avant la mise" in (ssh("volt-retour liste") or ""))
    ssh("echo après | sudo tee /etc/temoin; sudo DEBIAN_FRONTEND=noninteractive apt-get install -yq cowsay >/dev/null 2>&1; echo encore > ~/perso2; sudo rm /usr/bin/less; echo nouveau | sudo tee /boot/temoin"); t = time.time(); print(ssh("volt-retour copier 'deuxième'")); print(f"   deuxième copie en {time.time() - t:.0f} s")
    print("--- retour depuis le Bureau, première copie"); n = len("".join(tout)); ssh("printf '2\\noui\\n' | timeout 600 volt-retour >/tmp/r 2>&1", 700); time.sleep(8); b1 = pret(400); ok("le PC a redémarré", b1 and b1 != b0, b1)
    ok("le système est revenu", ssh("cat /etc/temoin; [ -e /usr/games/cowsay ] && echo encore-la; [ -e /usr/bin/less ] && echo less; [ -e /boot/temoin ] && echo boot") == "avant\nless", ssh("cat /etc/temoin; ls /usr/games /usr/bin/less /boot; cat /tmp/r")); ok("les fichiers personnels n'ont pas bougé", ssh("cat ~/perso ~/perso2") == "mien\nencore", ssh("ls ~")); ok("les copies sont toujours là", len((ssh("volt-retour liste") or "").split("\n")) >= 2, ssh("volt-retour liste"))
    print("--- le Bureau ne démarre plus : retour depuis le menu de démarrage"); ssh("echo cassé | sudo tee /etc/temoin; sudo systemctl mask ssh.service ssh.socket; sudo grub-reboot volt-retour; sudo systemctl reboot"); n = len("".join(tout)); m = serie(r"Ton choix : ", 200, n); ok("l'écran de retour s'affiche sans le Bureau", m, "".join(tout)[-1500:])
    if m:
        l = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]", "", "".join(tout)[n:]); print(l[-900:]); nb = len(re.findall(r"^\s+(\d+)\) ", l, re.M)); k = len("".join(tout)); s.sendall(f"{nb}\r".encode()); ok("il demande confirmation", serie(r"oui pour continuer", 30, k)); s.sendall(b"oui\r"); b2 = pret(500); ok("le PC a redémarré normalement", b2 and b2 != b1); ok("le système est revenu", ssh("cat /etc/temoin") == "avant", ssh("cat /etc/temoin")); ok("mode normal", ssh("systemctl is-active multi-user.target") == "active")
    for i in range(4): ssh(f"volt-retour copier 'essai {i}'")
    l = (ssh("volt-retour liste") or "").split("\n"); print("\n".join(l)); ok("il garde trois copies au plus", len(l) == 3)
    ssh("sudo fallocate -l $(($(df --output=avail -B1 / | tail -1) - 5*1024**3)) /gros"); r = ssh("volt-retour copier plein; echo code $?"); print(r); ok("disque presque plein : il refuse, sans rien casser", "Pas assez de place" in r and "code 1" in r)
finally:
    q.kill(); open("/r/serie.txt", "w").write("".join(tout))
print("FIN", ko)
P
timeout 1700 python3 /tmp/vm.py
