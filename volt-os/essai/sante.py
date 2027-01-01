"""Essais de « Santé du PC » : jugement au repos, jugement en effort, alertes. Sans matériel."""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../systeme/usr/local/lib/volt/sante"))
import mesures as M, veille as V
ko = 0
def ok(n, v):
    global ko; ko += not v; print("OK  " if v else "RATÉ", n)
base = {"cpu": 2.0, "temp": 46.0, "vent": [2200], "ghz": 1.1, "mem": 24.0, "mem_go": 15.5, "swap_go": 0, "lu": 0, "ecrit": .2, "temp_disque": 38, "libre": 60, "libre_go": 250, "nv": {"dort": True}, "bat": None, "frein": 0, "attente_memory": 0, "attente_cpu": 0, "attente_io": 0}
r = lambda p=(), **k: M.juger_repos([{**base, **k}] * 40, list(p))
ok("PC calme : tout va bien", r()["n"] == 0)
x = r([("Firefox", 17, 900), ("Santé du PC", 3, 60)], cpu=21); ok("trop au repos, avec le coupable et un conseil : " + x["titre"] + " " + x["texte"], x["n"] == 2 and "Firefox" in x["texte"] and x["coupables"][0][2] and abs(x["cpu"] - 18) < .1)
ok("chaud sans travailler", "chauffe" in r(temp=79)["titre"]); ok("carte NVIDIA réveillée : à surveiller", r(nv={"dort": False, "w": 5})["n"] == 1); ok("mémoire pleine", r(mem=82)["n"] >= 1 and [c for c in r(mem=82)["constantes"] if c["n"] == 2])
ry = [(i, 3000) for i in range(58)]; l = [{**base, "temp": 84.0, "vent": [4000]}] * 58; e = M.juger_effort(l, ry, {"ecrit": 900, "lu": 1500}, None); ok("effort tenu", e["n"] == 0)
e = M.juger_effort([{**base, "temp": 99.0, "frein": i * 20, "vent": [5600]} for i in range(58)], [(i, 3000 - 25 * i) for i in range(58)], None, {"score": 3000}); ok("surchauffe reconnue : " + e["titre"], e["n"] == 2 and "chauffe" in e["titre"])
class Faux: pass
d = []; v = V.Veille(Faux(), lambda a, b: d.append(a)); v.coupable = lambda m=False: "Steam"
def minutes(n, **k):
    global T
    for _ in range(int(n * 12)): T += 5; v.regarder({**base, **k}, T)
T = 0; minutes(10); ok("rien à signaler : silence", not d); minutes(1, cpu=99); ok("une minute à fond : silence", not d); minutes(1, cpu=99); ok("ça dure : une alerte " + str(d), len(d) == 1); minutes(20, cpu=99); ok("pas de répétition", len(d) == 1)
minutes(1, temp=97.0); ok("surchauffe signalée " + d[-1], len(d) == 2); minutes(1, mem=95); ok("mémoire signalée", len(d) == 3); minutes(5); ok("retour au calme", len(d) == 3)
for c, n in (("Isolated Web Co", "Firefox"), ("steamwebhelper", "Steam"), ("kworker/u16:3", "Noyau Linux et pilotes"), ("ollama_llama_se", "Jarvis (cerveau)"), ("Xorg", "Affichage (Xorg)"), ("gimp-3.0", "gimp-3.0")): ok(f"{c} → {n}", M.nom_de(c, "") == n)
m = M.Mesures(); m.programmes(); x = sum(i * i for i in range(6_000_000)); a, p = m.lire(), m.programmes(); ok(f"vraies mesures : processeur {a['cpu']:.0f} %, premier {p[0][0]} {p[0][1]:.0f} %", 0 < a["cpu"] <= 100 and p[0][1] > 5); print("FIN", ko); sys.exit(bool(ko))
