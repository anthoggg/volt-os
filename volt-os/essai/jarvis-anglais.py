"""Le cours d'anglais avec les vraies voix, la vraie reconnaissance et le vrai modèle de langage."""
import json, os, re, sys, time, wave
import numpy as np
from scipy.signal import resample_poly
sys.path.insert(0, "/usr/local/lib/volt/jarvis")
import actions, anglais, cerveau, voix
ko = 0
def ok(t, v):
    global ko
    ko += not v; print("OK     " if v else "RATÉ   ", t, flush=True)
t = time.time(); ok(f"voix anglaise téléchargée et vérifiée", anglais.voix_prete()); print(f"   en {time.time() - t:.0f} s,", os.path.getsize(anglais.VOIX) // 10**6, "Mo"); t = time.time(); ok("la deuxième fois, rien à télécharger", anglais.voix_prete() and time.time() - t < .1)
b = voix.Bouche(); b.charger(); b.charger_anglaise(anglais.VOIX); b.vitesse = 1.3
def garder(nom, hz, son):
    with wave.open(f"/r/{nom}.wav", "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(hz); f.writeframes(son)
t = time.time(); hz, son = b.synthese(voix.bilingue(anglais.LECONS[1][2])); a = np.frombuffer(son, np.int16); ok(f"une règle lue à deux voix : {len(a) / hz:.1f} s de son, préparées en {time.time() - t:.1f} s", len(a) / hz > 8 and np.abs(a).max() > 3000); garder("regle", hz, son)
o = voix.Oreille(); o.charger()
def dit(v, t):
    m = list(v.synthesize(t)); a = np.frombuffer(b"".join(x.audio_int16_bytes for x in m), np.int16).astype(np.float32) / 32768; a = resample_poly(a, 16000, m[0].sample_rate); return np.concatenate([np.zeros(6400), a / np.abs(a).max() * .5, np.zeros(6400)]).astype(np.float32)
print("--- ce que Jarvis entend"); bons = 0
L = [("en", b.anglaise, "I work in a factory near Lyon."), ("en", b.anglaise, "Yesterday I go to the gym."), ("en", b.anglaise, "The machine does not work."), ("en", b.anglaise, "Yes, I do."), ("fr", b.voix, "Comment on dit il faut remplacer le capteur ?"), ("fr", b.voix, "Fin du cours."), ("fr", b.voix, "Je n'ai pas compris."), ("fr", b.voix, "Leçon suivante."), ("fr", b.voix, "Parlons du restaurant."),
     ("accent", b.voix, "Aïe am véri taïeurde toudé."), ("accent", b.voix, "Maï brozeur livz ine Parisse ande hi weurks ate naïte."), ("accent", b.voix, "Aïe wante tou leurne innegliche for maï weurke."), ("accent", b.voix, "Aïe laïke plé-ing vidéo guémz."), ("accent", b.voix, "Ze machine ize broquenne."),
     ("fr", b.voix, "Je voudrais apprendre des mots pour mon travail."), ("fr", b.voix, "Qu'est-ce que ça veut dire ?"), ("fr", b.voix, "Est-ce que tu peux répéter plus lentement ?")]
for l, v, p in L:
    t = time.time(); r, x = o.transcrire_cours(dit(v, p), anglais.langue_de); bon = x == ("fr" if l == "fr" else "en"); bons += bon; print(f"  {'bien' if bon else 'MAL '} [{x}] {time.time() - t:.1f} s {o.mesure}  {p}  →  {r}", flush=True)
ok(f"la bonne langue : {bons} sur {len(L)}", bons >= len(L) - 1)
print("--- le professeur"); c = cerveau.Cerveau(); c.demarrer(); P = anglais.Cours(c); P.prevoir("theme:libre")
def joue(g):
    r = []
    for k, x in g:
        if k != "panneau": print(f"     {'(écran) ' if k == 'source' else ''}{x}", flush=True); r.append(x)
    return " ".join(r)
joue(P.ouvrir()); bons = inventees = 0; T = []
F = [("Yesterday I go to work.", "went"), ("I have 30 years.", "i am (30|thirty)"), ("My brother work in a hospital.", "works"), ("He don't like football.", "does not|doesn't"), ("I am agree with you.", "i agree"), ("She is more tall than me.", "taller"), ("I work here since five years.", "(have|ve) (worked|been working).*for|for five"), ("I didn't went to the party.", "did(n't| not) go"), ("There is three machines.", "there are"), ("If I will have money, I will buy a car.", "if i have")]
J = ["I like playing video games.", "I am an operator in a factory.", "Yes, I play football every Sunday.", "The sensor is broken."]
for p, r in F:
    t = time.time(); print("  >", p); n = len(P.corrections); joue(P.repondre(p, "en")); T.append(time.time() - t); juste = P.corrections[-1][1] if len(P.corrections) > n else ""; bon = bool(re.search(r, juste.lower())); bons += bon; print("    ", "corrigé" if bon else f"PAS CORRIGÉ ({juste})")
for p in J: print("  >", p); n = len(P.corrections); joue(P.repondre(p, "en")); inventees += len(P.corrections) > n
ok(f"fautes corrigées : {bons} sur {len(F)}", bons >= 8); ok(f"fautes inventées sur des phrases justes : {inventees} sur {len(J)}", inventees <= 1); print(f"  {np.mean(T):.1f} s par réponse, sans carte graphique")
print("  > comment on dit il faut remplacer le capteur ?"); r = joue(P.repondre("comment on dit il faut remplacer le capteur ?", "fr")); ok("aide en français", re.search("replace the sensor|sensor", r)); joue(P.repondre("traduis", "fr")); joue(P.repondre("fin du cours", "fr")); ok("cours fini", not P.actif)
c.fermer(); print("FIN ANGLAIS", ko)
