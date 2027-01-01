"""Essaie le moteur de bout en bout : faux iCloud, et faux téléphone (ou vrai Android si VRAI=1)."""
import glob, hashlib, importlib.util, json, os, shutil, stat, subprocess, sys, tempfile, threading, time
ICI = os.path.dirname(os.path.abspath(__file__)); VRAI = os.environ.get("VRAI")
os.environ.update(VOLT_ATTENTES="1,1", VOLT_RESERVE="0.5"); sys.path.insert(0, ICI + "/../../systeme/usr/local/lib/volt/photos"); sys.dont_write_bytecode = True
import moteur
spec = importlib.util.spec_from_file_location("faux", ICI + "/faux-icloudpd.py")
echecs = 0

def preparer(**reglages):
    E = tempfile.mkdtemp(); F = os.environ["FAUX"] = E + "/faux"; os.makedirs(F + "/tel")
    for n, v in {"nombre": 24, "etat": "device", **reglages}.items(): open(f"{F}/{n}", "w").write(str(v))
    for n in ("BASE", "OUTIL", "SESSION", "TRANSIT", "LOT", "COPIES", "JOURNAL"): setattr(moteur, n, E + "/v" + {"BASE": ""}.get(n, "/" + n.lower()))
    os.makedirs(moteur.OUTIL + "/bin"); o = moteur.OUTIL + "/bin/icloudpd"
    open(o, "w").write(f'#!/bin/sh\nexec {os.environ["PYFAUX"]} {ICI}/faux-icloudpd.py "$@"\n'); os.chmod(o, 0o755)
    if not VRAI:
        os.makedirs(E + "/bin"); shutil.copy(ICI + "/faux-adb.py", E + "/bin/adb"); os.chmod(E + "/bin/adb", 0o755)
        os.environ["PATH"] = E + "/bin:" + os.environ["PATH"]
    return F

class Essai:
    def __init__(s, mdp="bon", code="123456", sms=False, **r):
        s.F = preparer(**r); s.ev, s.fin, s.codes = [], threading.Event(), ["b", code] if sms else [code]
        s.m = moteur.Moteur(s.dire); s.mdp = mdp
    def dire(s, e, **i):
        s.ev.append((e, i))
        if e == "question": s.m.repondre(s.codes.pop(0) if i["quoi"] == "code" else "bon")
        if e in ("fini", "erreur", "arrete"): s.fin.set()
    def go(s, attente=90, **k):
        s.fin.clear(); s.m.demarrer("moi@exemple.fr", s.mdp, **k); ok = s.fin.wait(attente); time.sleep(.2); return s.ev[-1] if ok else ("BLOQUÉ", s.ev[-6:])
    def sur_tel(s): return sorted(os.path.relpath(f, s.F + "/tel") for f in glob.glob(s.F + "/tel/**", recursive=True) if os.path.isfile(f))
    def pris(s): return open(s.F + "/pris").read().split() if os.path.exists(s.F + "/pris") else []

def bon(nom, ok, detail=""):
    global echecs; echecs += not ok; print(("OK     " if ok else "ÉCHEC  ") + nom, detail if not ok else "", flush=True)

def contenus(e):
    """Compare chaque fichier du téléphone avec ce que iCloud a envoyé."""
    a = subprocess.run([os.environ["PYFAUX"], "-c", f"""
import importlib.util, hashlib, sys; s = importlib.util.spec_from_file_location('f', {ICI + '/faux-icloudpd.py'!r}); m = importlib.util.module_from_spec(s)
sys.argv = ['x', '--version']
try: s.loader.exec_module(m)
except SystemExit: pass
print(*[hashlib.md5(m.contenu(int(u.split('/')[-2]), u.split('/')[-1])).hexdigest() for u in {sorted(set(e.pris()))!r}])"""], capture_output=True, text=True).stdout.split("\n")
    a = sorted(next(l for l in reversed(a) if len(l) > 30).split())
    return a == sorted(hashlib.md5(open(os.path.join(e.F, "tel", f), "rb").read()).hexdigest() for f in e.sur_tel())

if __name__ == "__main__" and not VRAI:
    e = Essai(); r = e.go(); bon("tout copier", r[0] == "fini" and r[1]["photos"] == 24 and r[1]["manque"] == 0 and len(e.sur_tel()) == 24, (r, e.sur_tel()))
    bon("fichiers identiques", contenus(e))
    bon("noms d'origine gardés, même en double", "Pictures/iCloud-2018/IMG_0000.HEIC" in e.sur_tel() and len({f.lower() for f in e.sur_tel()}) == 24, e.sur_tel())
    bon("dates gardées", all(time.localtime(os.stat(f"{e.F}/tel/{f}").st_mtime).tm_year == int(f.split("iCloud-")[1][:4]) for f in e.sur_tel()))
    bon("rien ne reste sur le PC", int(subprocess.run(["du", "-sk", moteur.TRANSIT], capture_output=True, text=True).stdout.split()[0]) < 100)
    bon("connexion oubliée à la fin", not e.m.session() and e.m.mdp is None)
    bon("mot de passe et code absents du journal", not any(x in open(moteur.JOURNAL).read() for x in ("bon\n", "123456", "moi@exemple.fr")), open(moteur.JOURNAL).read()[:600])
    open(e.F + "/nombre", "w").write("30"); e.codes = ["123456"]; e.mdp = "bon"; r = e.go()
    bon("plus tard, seulement les nouvelles", r[0] == "fini" and r[1]["nouvelles"] == 6 and len(e.pris()) == 30 == len(e.sur_tel()), (r, len(e.pris())))

    e = Essai(sms=True); r = e.go(); q = next(i for x, i in e.ev if x == "question")
    bon("code par SMS", r[0] == "fini" and open(e.F + "/sms").read() == "2" and len(q["numeros"]) == 2, (r, q))
    e = Essai(mdp="faux"); r = e.go(); bon("mauvais mot de passe : un seul essai", r[0] == "erreur" and "mot de passe" in r[1]["texte"] and open(e.F + "/essais-mdp").read() == "x", r)
    e = Essai(code="000000"); r = e.go(); bon("mauvais code", r[0] == "erreur" and "code" in r[1]["texte"], r)
    e = Essai(web=1); r = e.go(); bon("accès web bloqué", r[0] == "erreur" and "Accéder aux données" in r[1]["texte"], r)
    e = Essai(coupe=9); r = e.go(); bon("coupure d'Internet : il reprend seul", r[0] == "fini" and len(e.sur_tel()) == 24 == len(e.pris()), (r, len(e.pris())))
    e = Essai(panne=1); threading.Timer(14, lambda: os.rename(e.F + "/panne", e.F + "/reparee")).start(); r = e.go(); bon("longue panne d'Internet", r[0] == "fini" and r[1]["manque"] == 0 and contenus(e), r)
    moteur.SILENCE = 8; e = Essai(bloque=7); r = e.go(); moteur.SILENCE = 600; bon("iCloud ne répond plus : il relance", r[0] == "fini" and contenus(e), r)
    e = Essai(); v, n = e.m.tel.copier, [0]
    def casse(*a):
        n[0] += 1
        if n[0] == 2: raise OSError("essai")
        return v(*a)
    e.m.tel.copier = casse; r = e.go(); bon("erreur pendant la copie : il continue", r[0] == "fini" and contenus(e), r)
    e = Essai(tronque=1); r = e.go(); bon("copie incomplète : refaite", r[0] == "fini" and contenus(e), r)
    e = Essai(debranche=1); threading.Timer(12, lambda: open(e.F + "/etat", "w").write("device")).start(); r = e.go()
    bon("câble débranché puis rebranché", r[0] == "fini" and contenus(e) and ("telephone", "absent") in [(x, i.get("etat")) for x, i in e.ev], r)
    e = Essai(debit=1500000); threading.Timer(7, lambda: e.m.arreter()).start(); r = e.go(); n = len(e.m.copies); r2 = e.go()
    bon("arrêt puis reprise, sans nouveau code", r[0] == "arrete" and 0 < n < 24 and r2[0] == "fini" and len(e.sur_tel()) == 24 and sum(x == "question" for x, _ in e.ev) == 1, (r, n, r2))
    moteur.AVANCE = 3e6; e = Essai(etat=""); threading.Timer(10, lambda: open(e.F + "/etat", "w").write("device")).start(); r = e.go(); moteur.AVANCE = 20 * moteur.GO
    bon("pas de téléphone : le PC ne se remplit pas", r[0] == "fini" and contenus(e) and open(e.F + "/lancements").read().count("\n") > 1, r)
    e = Essai(libre=1000); threading.Timer(8, lambda: open(e.F + "/libre", "w").write(str(80 << 20))).start(); r = e.go(); bon("téléphone plein : il attend", r[0] == "fini" and "plein" in [x for x, _ in e.ev], r)
    e = Essai(); supprime = lambda: [os.remove(f"{e.F}/tel/{e.sur_tel()[0]}")]; vrai = e.m._verifier; e.m._verifier = lambda: (supprime() if not hasattr(e, "x") else None, setattr(e, "x", 1), vrai())[2]
    r = e.go(); bon("fichier disparu du téléphone : repris", r[0] == "fini" and len(e.sur_tel()) == 24 and len(e.pris()) == 25, (r, len(e.sur_tel()), len(e.pris())))
    e = Essai(); r = e.go(live=True); bon("avec les vidéos des Live Photos", r[0] == "fini" and r[1]["photos"] == 24 and len(e.sur_tel()) == 28 and contenus(e), (r, len(e.sur_tel())))
    e = Essai(partagees=12); r = e.go(); bon("photothèque partagée aussi", r[0] == "fini" and r[1]["photos"] == 36 == r[1]["total"] == len(e.sur_tel()) and contenus(e), (r, len(e.sur_tel())))
    e = Essai(partagees=6, classement="Shared"); r = e.go(); bon("photothèque partagée en cours de classement : lue quand même", r[0] == "fini" and len(e.sur_tel()) == 30 and not r[1]["classement"], r)
    e = Essai(partagees=6, illisible=1); r = e.go(); bon("photothèque partagée illisible : ne bloque pas", r[0] == "fini" and len(e.sur_tel()) == 24 == r[1]["total"] and r[1]["partagee"], r)
    e = Essai(classement="Primary"); r = e.go(); bon("photothèque en cours de classement : lue quand même", r[0] == "fini" and len(e.sur_tel()) == 24 and r[1]["classement"], r)
    e = Essai(); r = e.go(); os.truncate(moteur.TRANSIT + "/" + next(iter(e.m.copies)), 0); m2 = moteur.Moteur(lambda *_, **__: None); f = next(iter(m2.copies)); bon("arrêt brutal réparé", os.stat(moteur.TRANSIT + "/" + f).st_size == m2.copies[f][0])
    print("\nTout est bon." if not echecs else f"\n{echecs} échec(s)."); os._exit(bool(echecs))

if __name__ == "__main__" and VRAI:
    sh = lambda c: subprocess.run(["adb", "shell", c], capture_output=True, text=True).stdout.replace("\r", "")
    e = Essai(nombre=60, partagees=12); print(e.m.tel.regarder(), e.m.tel.nom, "libre :", e.m.tel.libre()); r = e.go(300, live=True); print(r)
    f = [l.split(" ", 2) for l in sh("find /sdcard/Pictures/iCloud-* -type f -exec stat -c '%s %Y %n' {} +").splitlines()]; print(*f[:12], sep="\n")
    bon("vrai Android : tout copié", r[0] == "fini" and r[1]["photos"] == 72 and r[1]["manque"] == 0 and len(f) == len(e.m.copies) == len(set(e.pris())), (r, len(f), len(set(e.pris()))))
    e.sur_tel = lambda: [x[2] for x in f]
    os.makedirs(e.F + "/tel/sdcard", exist_ok=True); subprocess.run(["adb", "pull", "-q", "/sdcard/Pictures", e.F + "/tel/sdcard/"], stdout=subprocess.DEVNULL)
    e.sur_tel = lambda: [os.path.relpath(x, e.F + "/tel") for x in glob.glob(e.F + "/tel/sdcard/**", recursive=True) if os.path.isfile(x)]
    bon("vrai Android : contenu identique", contenus(e))
    bon("vrai Android : dates gardées", all(time.gmtime(int(t)).tm_year == int(n.split("iCloud-")[1][:4]) for _, t, n in f))
    time.sleep(5); g = [l for g in ("images", "video") for l in sh(f"content query --uri content://media/external/{g}/media --projection _display_name:relative_path:datetaken:date_modified").splitlines() if "iCloud-" in l]; print(*g[:8], sep="\n")
    bon("vrai Android : visibles dans la galerie", len(g) == len(f), (len(g), len(f)))
    bon("vrai Android : galerie à la bonne année", all(time.gmtime(int(l.split("date_modified=")[1])).tm_year == int(l.split("iCloud-")[1][:4]) for l in g))
    ancien = set(x[2] for x in f); open(e.F + "/nombre", "w").write("66"); e.codes = ["123456"]; e.sur_tel = None; r = e.go(200, live=True); n = sh("find /sdcard/Pictures/iCloud-* -type f").splitlines()
    bon("vrai Android : plus tard, seulement les nouvelles", r[0] == "fini" and ancien < set(n) and len(n) - len(ancien) == r[1]["nouvelles"], (r, len(n)))
    print("\nTout est bon." if not echecs else f"\n{echecs} échec(s)."); os._exit(bool(echecs))
