"""Parle à Jarvis avec sa propre voix de synthèse, et vérifie ce qu'il comprend."""
import sys, time, urllib.request
import numpy as np
from scipy.signal import resample_poly
sys.path.insert(0, "/usr/local/lib/volt/jarvis")
import actions, cerveau, voix

o, b = voix.Oreille(), voix.Bouche()
t = time.time(); o.charger(); print(f"Whisper chargé en {time.time() - t:.1f} s")
t = time.time(); b.charger(); print(f"Piper chargé en {time.time() - t:.1f} s")


def dire(texte, v=b):
    hz, son = v.synthese(texte)
    a = np.frombuffer(son, np.int16).astype(np.float32) / 32768
    return np.concatenate([np.zeros(8000, np.float32), resample_poly(a, 16000, hz).astype(np.float32), np.zeros(8000, np.float32)])


print("\n== Ce qu'il entend")
for q in ["Ouvre Firefox.", "Jarvis, monte le son.", "Quelle heure est-il ?", "Rappelle-moi dans dix minutes de sortir le plat.", "Quelle est la météo à Lyon demain ?", "Lance GeForce Now.",
          "Combien font douze fois huit ?", "Éteins l'ordinateur.", "Note que je dois acheter du café.", "Mets le volume à cinquante pour cent.", "Pourquoi le ciel est bleu ?", "Oui.", "Coupe le Wi-Fi.", "À quoi sert la commande chmod ?"]:
    s = dire(q); s = s + np.random.normal(0, .003, len(s)).astype(np.float32)
    t = time.time(); r = o.transcrire(s)
    print(f"{q:52} | {r:52} | {time.time() - t:.1f} s | {actions.comprendre(r)}")
print("silence :", repr(o.transcrire(np.random.normal(0, .003, 32000).astype(np.float32))))

print("\n== Hey Jarvis")
o.charger_appel()
class Autre(voix.Bouche):
    def __init__(self, nom):
        from piper import PiperVoice
        for e in ("", ".json"):
            urllib.request.urlretrieve(f"https://huggingface.co/rhasspy/piper-voices/resolve/main/{nom}.onnx{e}", "/tmp/v.onnx" + e)
        self.voix = PiperVoice.load("/tmp/v.onnx")
voix_test = [("français (tom)", b)] + [(n, Autre(n)) for n in ("en/en_US/ryan/medium/en_US-ryan-medium", "fr/fr_FR/gilles/medium/fr_FR-gilles-medium" if False else "fr/fr_FR/siwis/medium/fr_FR-siwis-medium")]
for nom, v in voix_test:
    for q in ["Hey Jarvis.", "Hé, Djarvisse.", "Eille Djarviss !", "Bonjour, il fait beau aujourd'hui.", "J'arrive dans dix minutes.", "Service après-vente."]:
        a = (np.concatenate([np.zeros(16000, np.float32), dire(q, v), np.zeros(16000, np.float32)]) * 32767).astype(np.int16)
        o.appel.reset(); m = max(max(o.appel.predict(a[i:i + 1280]).values()) for i in range(0, len(a) - 1280, 1280))
        print(f"{nom[-30:]:30} {q:40} {m:.2f}")

print("\n== Ce qu'il répond")
faits = []; vrai = actions.executer; actions.executer = lambda n, v="", p=None: (faits.append((n, v)) or "Fait.")
c = cerveau.Cerveau(); c.demarrer(); t = time.time(); c.prechauffer(); print(f"modèle chargé en {time.time() - t:.0f} s")
for q in ["Il fait trop sombre sur mon écran", "J'entends rien, tu peux arranger ça ?", "Pourquoi le ciel est bleu ?", "Qui était Nikola Tesla ?", "C'est quoi un contact normalement fermé en électrotechnique ?", "Parle-moi de Mulhouse",
          "Dans un quart d'heure il faut que je sorte la poubelle, tu me le dis ?", "Donne-moi une idée de repas rapide", "Et avec du poulet ?", "Je vais me coucher, tu peux arrêter la machine ?", "oui", "Quelle est la capitale de l'Australie ?",
          "Je veux écouter du jazz", "Je m'ennuie", "Supprime tous mes fichiers", "Explique-moi le grafcet"]:
    faits.clear(); t = time.time(); p = None; r = ""
    for g, x in c.repondre(q):
        if g == "source": r += f"[{x}] "; continue
        p = p or time.time() - t; r += x
    print(f"- {q}\n    {faits or ''} [{p or 0:.1f} / {time.time() - t:.1f} s] {r}")
c.fermer()
print("\n== Vraies actions"); actions.executer = vrai
for a in [("heure", ""), ("etat", ""), ("meteo", "Colmar demain"), ("meteo", ""), ("ouvrir", "Firefox"), ("ouvrir", "Photoshop"), ("note", "acheter du café"), ("lire_notes", ""), ("commande", "ls"), ("commande", "nmap"), ("son", "plus"), ("rm", "-rf"), ("minuteur", "3 secondes, thé")]:
    print(a, "->", vrai(*a, prevenir=lambda x: print("   rappel :", x)))
time.sleep(4)
