"""Range le dossier Téléchargements, et sait tout remettre comme avant."""
import os, shutil, subprocess, time

import memoire

GENRES = {"Images": "jpg jpeg png gif webp svg bmp tif tiff heic avif ico", "Vidéos": "mp4 mkv avi mov webm m4v", "Musique": "mp3 wav flac ogg m4a aac opus mid midi mmp mmpz",
          "Documents": "pdf doc docx odt xls xlsx ods csv ppt pptx odp txt md rtf epub", "Pièces 3D": "stl 3mf step stp obj fcstd f3d dxf dwg sldprt iges igs gcode",
          "Archives": "zip rar 7z tar gz xz bz2 zst tgz", "Logiciels": "deb rpm appimage flatpakref flatpakrepo run exe msi iso img apk jar sh"}
GENRE = {"." + e: g for g, l in GENRES.items() for e in l.split()}


def dossier():
    try:
        d = subprocess.run(["xdg-user-dir", "DOWNLOAD"], capture_output=True, text=True, timeout=5).stdout.strip()
    except (OSError, subprocess.TimeoutExpired):
        d = ""
    return d if d and os.path.isdir(d) and os.path.realpath(d) != os.path.realpath(os.path.expanduser("~")) else None


def _libre(d, nom):
    b, e = os.path.splitext(nom)
    c, i = os.path.join(d, nom), 2
    while os.path.lexists(c):
        c, i = os.path.join(d, f"{b} ({i}){e}"), i + 1
    return c


def ranger():
    """Ne touche ni aux dossiers, ni aux fichiers cachés, ni aux téléchargements en cours. Rien n'est supprimé ni remplacé."""
    d = dossier()
    if not d:
        return None
    noms = os.listdir(d)
    encours = {n.rsplit(".", 1)[0] for n in noms if n.endswith((".part", ".crdownload"))}
    faits, compte = [], {}
    for n in sorted(noms):
        c = os.path.join(d, n)
        g = GENRE.get(os.path.splitext(n)[1].lower())
        if n.startswith(".") or not g or n in encours or os.path.islink(c) or not os.path.isfile(c) or time.time() - os.path.getmtime(c) < 5:
            continue
        os.makedirs(os.path.join(d, g), exist_ok=True)
        vers = _libre(os.path.join(d, g), n)
        try:
            shutil.move(c, vers)
        except OSError:
            continue
        faits.append([n, os.path.relpath(vers, d)])
        compte[g] = compte.get(g, 0) + 1
    if faits:
        memoire.ecrire("rangement.json", {"dossier": d, "faits": faits, "t": int(time.time())})
    reste = [n for n in os.listdir(d) if not n.startswith(".") and os.path.isfile(os.path.join(d, n))]
    return {"total": len(faits), "genres": sorted(compte.items(), key=lambda x: -x[1]), "reste": len(reste), "exemples": [f[1] for f in faits[:40]]}


def deranger():
    r = memoire.lire("rangement.json", None)
    if not r or not r["faits"]:
        return 0
    d, n = r["dossier"], 0
    for avant, apres in r["faits"]:
        c = os.path.join(d, apres)
        if os.path.isfile(c):
            shutil.move(c, _libre(d, avant))
            n += 1
    for g in {a.split(os.sep)[0] for _, a in r["faits"]}:
        try:
            os.rmdir(os.path.join(d, g))     # seulement s'il est vide
        except OSError:
            pass
    memoire.ecrire("rangement.json", {**r, "faits": []})
    return n
