#!/bin/bash
# Vérifie que les pilotes de manette Xbox se compilent pour le noyau de Debian 13, lancés par un utilisateur normal.
export DEBIAN_FRONTEND=noninteractive
apt-get update -q >/dev/null; apt-get install -yq sudo ca-certificates usbutils initramfs-tools linux-image-amd64 mokutil kmod >/dev/null 2>&1
sed -i 's/^Components: main$/Components: main contrib non-free non-free-firmware/' /etc/apt/sources.list.d/debian.sources
useradd -m -s /bin/bash anthony; echo "anthony ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/a
install -m755 /src/volt-os/systeme/usr/local/bin/volt-installer /usr/local/bin/
k=$(ls /lib/modules | tail -1)
printf '#!/bin/sh\n[ "$1" = -r ] && { echo %s; exit; }\nexec /usr/bin/uname "$@"\n' "$k" > /usr/local/bin/uname
printf '#!/bin/sh\necho rien\n' > /usr/local/bin/lsusb; chmod 755 /usr/local/bin/{uname,lsusb}
echo "===== Bluetooth"; su - anthony -c "volt-installer manette" 2>&1 | grep -vE "^(Get|Selecting|Preparing|Unpacking|Setting)" | tail -40; a=$?
printf '#!/bin/sh\necho "ID 045e:02fe Microsoft Corp. XBOX ACC"\n' > /usr/local/bin/lsusb
echo "===== Adaptateur"; su - anthony -c "volt-installer manette" 2>&1 | grep -vE "^(Get|Selecting|Preparing|Unpacking|Setting)" | tail -40
echo "===== Résultat"; dkms status; dkms status | grep -q "xpadneo.*installed" && dkms status | grep -q "xone.*installed"
