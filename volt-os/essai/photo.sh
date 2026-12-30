#!/bin/bash
# Démarre l'ISO dans une machine virtuelle et prend des photos de l'écran.
#   essai/photo.sh image.iso dossier
iso=$1; mkdir -p "$2"; dossier=$(cd "$2" && pwd)
acc=(); [ -w /dev/kvm ] && acc=(-enable-kvm -cpu host)
ovmf=$(ls /usr/share/OVMF/OVMF_CODE_4M.fd /usr/share/OVMF/OVMF_CODE.fd 2>/dev/null | head -1)
essai() { # nom, options supplémentaires
  nom=$1; shift; mon=$(mktemp -u)
  echo "Essai : $nom"
  qemu-system-x86_64 "${acc[@]}" -m 4096 -smp 2 -vga std -display none -no-reboot -nic user \
    -monitor "unix:$mon,server,nowait" -cdrom "$iso" -boot d "$@" &
  pid=$!
  dis() { echo "$1" | socat - "unix-connect:$mon" >/dev/null 2>&1; }
  sleep 12; dis "screendump $dossier/$nom-1-menu.ppm"
  dis "sendkey ret"
  for n in 2 3 4; do sleep 60; dis "screendump $dossier/$nom-$n.ppm"; done
  dis quit; sleep 2; kill "$pid" 2>/dev/null; wait "$pid" 2>/dev/null
}
essai bios
[ -n "$ovmf" ] && essai uefi -drive "if=pflash,format=raw,readonly=on,file=$ovmf"
for f in "$dossier"/*.ppm; do convert "$f" "${f%.ppm}.png" && rm "$f"; done
ls -l "$dossier"
