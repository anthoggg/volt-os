#!/bin/bash
# Lancé par GitHub Actions.  github.sh iso : fabrique.  github.sh photos : démarre l'ISO et la photographie.
set -euo pipefail
cd "$(dirname "$0")"
case ${1:-} in
  iso)
    echo "Libère de la place"
    sudo rm -rf /usr/share/dotnet /usr/local/lib/android /opt/ghc /usr/local/.ghcup /opt/hostedtoolcache /usr/share/swift
    df -h /
    sudo bash ./construire.sh ;;
  photos)
    sudo apt-get update -q
    sudo apt-get install -y -q qemu-system-x86 ovmf socat imagemagick
    sudo bash essai/photo.sh "$(ls sortie/*.iso)" sortie/photos ;;
  *) echo "Usage : github.sh {iso|photos}"; exit 2 ;;
esac
