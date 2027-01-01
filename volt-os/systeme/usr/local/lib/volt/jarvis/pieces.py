"""Les pièces 3D que Jarvis peut montrer : tes fichiers STL et 3MF, et le catalogue de l'Atelier."""
import difflib, os, subprocess

import actions

ATELIER = "/usr/local/lib/volt/atelier/page/"
CATALOGUE = {"verin": "Vérin", "pince": "Pince", "ventouse": "Ventouse", "tapis": "Tapis roulant", "robot": "Robot 6 axes",
             "perceuse": "Perceuse", "presse": "Presse", "laser": "Laser de gravure", "axe": "Axe motorisé", "elevateur": "Élévateur", "magasin": "Magasin de pièces", "rotatif": "Vérin rotatif",
             "aiguillage": "Aiguillage", "butee": "Butée", "cellule": "Cellule photoélectrique", "inductif": "Capteur inductif", "fincourse": "Fin de course", "camera": "Caméra de contrôle",
             "colonnelum": "Colonne lumineuse", "coffret": "Coffret électrique", "pupitre": "Pupitre", "balance": "Balance"}
EXT = (".stl", ".3mf")
GROS = 120_000_000


def fichiers():
    racines = {os.path.expanduser("~/" + n) for n in ("Projets", "Impressions 3D", "Modèles", "FreeCAD")}
    for n in ("DOCUMENTS", "DOWNLOAD", "DESKTOP"):
        d = actions.lire("xdg-user-dir", n)
        if d and os.path.realpath(d) != os.path.realpath(os.path.expanduser("~")):
            racines.add(d)
    vus = {}
    for r in racines:
        for d, sous, noms in os.walk(r):
            if d[len(r):].count(os.sep) >= 4:
                sous[:] = []
            sous[:] = [s for s in sous if not s.startswith(".") and s != "node_modules"]
            for n in noms:
                if n.lower().endswith(EXT) and not n.startswith("."):
                    c = os.path.realpath(os.path.join(d, n))
                    try:
                        s = os.stat(c)
                    except OSError:
                        continue
                    if 0 < s.st_size <= GROS:
                        vus[c] = s.st_mtime
            if len(vus) > 400:
                break
    return sorted(vus, key=vus.get, reverse=True)[:60]


def liste():
    l = [{"id": "f:" + c, "nom": os.path.splitext(os.path.basename(c))[0], "genre": "Vos pièces", "type": os.path.splitext(c)[1].lower()[1:]} for c in fichiers()]
    if os.path.isfile(ATELIER + "pieces.bin"):
        l += [{"id": "c:" + k, "nom": n, "genre": "Catalogue de l'Atelier", "type": "atelier"} for k, n in CATALOGUE.items()]
    return l


def contenu(ident):
    """Le fichier d'une pièce de la liste. Un chemin qui n'y est pas est refusé."""
    if ident == "catalogue":
        c = ATELIER + "pieces.bin"
    elif ident.startswith("f:") and ident[2:] in fichiers():
        c = ident[2:]
    else:
        raise KeyError(ident)
    with open(c, "rb") as f:
        return f.read()


def trouver(v):
    l = liste()
    if not l:
        return None
    p = " ".join(actions.plat(v).split())
    if p in ("", "piece", "derniere", "derniere piece"):
        return l[0] if l[0]["id"].startswith("f:") else next(x for x in l if x["id"] == "c:verin")
    noms = [" ".join(actions.plat(x["nom"].replace("_", " ")).split()) for x in l]
    for essai in (lambda n: n == p, lambda n: f" {p} " in f" {n} ", lambda n: len(n) > 3 and f" {n} " in f" {p} ", lambda n: p.split()[0] in n.split()):
        for n, x in zip(noms, l):
            if essai(n):
                return x
    proche = difflib.get_close_matches(p, noms, 1, .7)
    return l[noms.index(proche[0])] if proche else None
