#!/bin/bash
# Lancé par GitHub Actions.  github.sh iso : fabrique.
set -euo pipefail
cd "$(dirname "$0")"
case ${1:-} in
  iso)
    echo "Libère de la place"
    sudo rm -rf /usr/share/dotnet /usr/local/lib/android /opt/ghc /usr/local/.ghcup /opt/hostedtoolcache /usr/share/swift
    df -h /
    sudo bash ./construire.sh ;;
  *) echo "Usage : github.sh iso"; exit 2 ;;
esac
