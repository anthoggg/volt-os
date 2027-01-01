"""jarvis --micro : enregistre 5 secondes, dit ce qu'il entend et le rejoue, pour trouver ce qui cloche."""
import subprocess, time

import numpy as np

import voix


def decibels(a):
    return 20 * np.log10(max(1e-6, float(np.sqrt(np.mean(a ** 2)))))


def principal():
    noms, source = voix.sources()
    print("Micros :", *(("-> " if n == source else "   ") + n for n in noms), sep="\n  ")
    print("Réglage :", subprocess.run(["pactl", "get-source-volume", source], capture_output=True, text=True).stdout.split("balance")[0].strip())
    o = voix.Oreille()
    o.charger()
    for s in ("3", "2", "1"):
        print(s, end=" ", flush=True)
        time.sleep(.7)
    print("\nPARLE : « Quelle heure est-il ? »")
    p = subprocess.Popen(["parec", "--rate=16000", "--channels=2", "--format=s16le"] + ([f"--device={source}"] if source else []), stdout=subprocess.PIPE)
    a = np.frombuffer(p.stdout.read(16000 * 4 * 5), np.int16).reshape(-1, 2).astype(np.float32) / 32768
    p.kill()
    print("Merci, j'analyse.\n")
    g, d = a[:, 0] - a[:, 0].mean(), a[:, 1] - a[:, 1].mean()
    print(f"Voie gauche {decibels(g):.0f} dB, droite {decibels(d):.0f} dB, mélangées {decibels((g + d) / 2):.0f} dB, décalage {a.mean():.3f}, saturé {100 * np.mean(np.abs(a) > .98):.1f} %")
    for nom, son in (("brut", (g + d) / 2), ("gauche nettoyée", voix.nettoyer(g)), ("droite nettoyée", voix.nettoyer(d))):
        t = time.time()
        print(f"{nom:16} -> {o.transcrire(son)!r} ({time.time() - t:.1f} s)")
    print("\nÉcoute : je rejoue ce que le micro a pris.")
    subprocess.run(["pacat", "--raw", "--rate=16000", "--channels=1", "--format=s16le"], input=(voix.nettoyer(g) * 32767 * .8).astype(np.int16).tobytes())


if __name__ == "__main__":
    principal()
