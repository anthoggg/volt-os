#!/bin/bash
# Vérifie que le pilote NVIDIA se compile pour le noyau de Debian 13, lancé par un utilisateur normal.
export DEBIAN_FRONTEND=noninteractive
apt-get update -q >/dev/null; apt-get install -yq sudo wget ca-certificates pciutils initramfs-tools linux-image-amd64 mokutil >/dev/null 2>&1
useradd -m -s /bin/bash anthony; echo "anthony ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/a
install -m755 /src/volt-os/systeme/usr/local/bin/volt-installer /usr/local/bin/
k=$(ls /lib/modules | tail -1)
# Le conteneur n'a ni carte NVIDIA, ni Secure Boot, ni le bon noyau en marche : on les imite
printf '#!/bin/sh\necho "01:00.0 VGA compatible controller [0300]: NVIDIA Corporation TU117M [GeForce GTX 1650 Mobile] [10de:1f99] (rev a1)"\n' > /usr/local/bin/lspci
printf '#!/bin/sh\n[ "$1" = -r ] && { echo %s; exit; }\nexec /usr/bin/uname "$@"\n' "$k" > /usr/local/bin/uname
printf '#!/bin/sh\ncase "$1" in --sb-state) echo SecureBoot enabled;; --import) echo "IMPORT $2 : $(ls -l $2)";; *) echo non;; esac\n' > /usr/local/bin/mokutil
chmod 755 /usr/local/bin/{lspci,uname,mokutil}
su - anthony -c "volt-installer nvidia" 2>&1 | grep -vE "^(Get|Selecting|Preparing|Unpacking|Inst)" | tail -45
dkms status; modinfo -k "$k" nvidia 2>/dev/null | grep -E "^(filename|version|signer|sig_key)"
