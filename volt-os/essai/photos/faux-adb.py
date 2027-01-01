#!/usr/bin/env python3
"""Faux téléphone pour les essais : FAUX/tel est sa mémoire, FAUX/etat son état (device, unauthorized ou vide)."""
import os, shutil, subprocess, sys, time
D = os.environ["FAUX"]; a = sys.argv[1:]
lire = lambda n, d="": open(f"{D}/{n}").read().strip() if os.path.exists(f"{D}/{n}") else d
etat = lire("etat")
if a[0] == "devices":
    print("List of devices attached" + (f"\nFAUX123\t{etat}" if etat else "") + "\n"); sys.exit()
if a[0] == "-s": a = a[2:]
if etat != "device": print("error: device not found"); sys.exit(1)
if a[0] == "shell":
    c = a[1]
    if c.startswith("df"): print(f"Filesystem 1K-blocks Used Available Use% Mounted on\n/dev/fuse 9 9 {lire('libre', str(80 << 20))} 9% /storage/emulated")
    elif "getprop" in c: print("Pixel 9")
    elif c.startswith("content"): open(f"{D}/galerie", "a").write("x")
    else: print(subprocess.run(["sh", "-c", c.replace("/sdcard", f"{D}/tel")], capture_output=True, text=True).stdout.replace(f"{D}/tel", "/sdcard"), end="")
elif a[0] == "push":
    for f in a[1:-1]:
        v = a[-1].replace("/sdcard", f"{D}/tel"); shutil.copy2(f, v); v += os.path.basename(f)
        if os.path.exists(f"{D}/tronque"): os.rename(f"{D}/tronque", f"{D}/tronque-fait"); os.truncate(v, 100)
        if os.path.exists(f"{D}/debranche"): os.rename(f"{D}/debranche", f"{D}/debranche-fait"); open(f"{D}/etat", "w").close(); sys.exit(1)
