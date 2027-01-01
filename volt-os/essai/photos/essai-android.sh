#!/bin/bash
# Même transfert, mais vers un vrai Android (émulateur) : copie par adb, dates, noms, galerie.
set -e
export ANDROID_AVD_HOME=$HOME/avd; mkdir -p "$ANDROID_AVD_HOME"
ici=$(cd "$(dirname "$0")" && pwd); S=$ANDROID_HOME; export PATH=$S/platform-tools:$S/emulator:$S/cmdline-tools/latest/bin:$PATH
img="system-images;android-35;google_apis;x86_64"
yes | sdkmanager --licenses >/dev/null 2>&1 || true
sdkmanager "$img" emulator platform-tools >/dev/null
echo no | avdmanager create avd -n essai -k "$img" --force >/dev/null
emulator -avd essai -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect >/tmp/emulateur.log 2>&1 &
timeout 240 adb wait-for-device; timeout 600 bash -c 'until [ "$(adb shell getprop sys.boot_completed | tr -d "\r")" = 1 ]; do sleep 3; done'; sleep 20
python3 -m venv /tmp/v; /tmp/v/bin/pip download -q --no-deps --platform any --only-binary :all: -d /tmp/w icloudpd==1.37.1; /tmp/v/bin/pip install -q /tmp/w/*.whl pillow
VRAI=1 PYFAUX=/tmp/v/bin/python /tmp/v/bin/python "$ici/essai-moteur.py"
