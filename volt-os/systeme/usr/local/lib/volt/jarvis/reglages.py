"""Réglages de Jarvis, dans ~/.config/jarvis/reglages.json"""
import json, os, pwd

FICHIER = os.path.join(os.environ.get("XDG_CONFIG_HOME", os.path.expanduser("~/.config")), "jarvis", "reglages.json")
DEFAUT = {"voix": True, "appel": False, "internet": True, "ville": "", "prenom": "", "modele": "", "grand": True, "souvenirs": None, "equipe": ""}


def tout():
    try:
        return {**DEFAUT, **json.load(open(FICHIER, encoding="utf-8"))}
    except (OSError, ValueError):
        return dict(DEFAUT)


def lire(cle):
    return tout()[cle]


def ecrire(cle, valeur):
    d = tout()
    if d.get(cle) == valeur:
        return
    d[cle] = valeur
    os.makedirs(os.path.dirname(FICHIER), exist_ok=True)
    with open(FICHIER + ".tmp", "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
    os.replace(FICHIER + ".tmp", FICHIER)


def prenom():
    p = lire("prenom")
    if p:
        return p
    u = pwd.getpwuid(os.getuid())
    return (u.pw_gecos.split(",")[0].split() or [u.pw_name])[0].capitalize()
