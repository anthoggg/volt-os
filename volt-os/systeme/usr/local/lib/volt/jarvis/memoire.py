"""La mémoire de Jarvis : un fichier sur ce PC, lisible par toi seul. Rien n'y entre sans ton accord, sauf ce que tu lui demandes de retenir."""
import json, os, re, threading, time, unicodedata

import reglages

DOSSIER = os.path.expanduser("~/.local/share/jarvis")
MAXIMUM = 4000
verrou = threading.RLock()
THEMES = {"PC": "etat sante son luminosite batterie wifi maj veille eteindre redemarrer verrouiller capture protege ranger deranger commande sauvegarde",
          "Atelier": "machine imprimante piece demonter remonter", "Journée": "heure date meteo brief minuteur objectif objectif_fait equipe rappels",
          "Musique": "video musique", "Applis": "ouvrir ecran", "Notes": "note lire_notes retenir oublier memoire", "Recherches": "chercher"}


def lire(nom, defaut):
    try:
        with open(os.path.join(DOSSIER, nom), encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return defaut


def ecrire(nom, valeur):
    with verrou:
        os.makedirs(DOSSIER, mode=0o700, exist_ok=True)
        c = os.path.join(DOSSIER, nom)
        with open(os.open(c + ".part", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w", encoding="utf-8") as f:
            json.dump(valeur, f, ensure_ascii=False)
        os.replace(c + ".part", c)


def _plat(t):
    return "".join(c for c in unicodedata.normalize("NFD", t.lower()) if not unicodedata.combining(c))


# --- Les échanges : seulement si l'utilisateur a dit oui
def noter(question, reponse, action=""):
    if reglages.lire("souvenirs") is not True or not question.strip():
        return
    theme = next((t for t, a in THEMES.items() if action in a.split()), "Questions") if action else "Questions"
    with verrou:
        l = lire("echanges.json", [])
        l.append({"t": int(time.time()), "q": question.strip()[:300], "r": reponse.strip()[:600], "s": theme})
        ecrire("echanges.json", l[-MAXIMUM:])


# --- Ce qu'il doit retenir : une phrase par fait
def faits():
    return lire("faits.json", [])


def retenir(v):
    v = v.strip(" .")
    if not v:
        return "Que dois-je retenir ?"
    if re.search(r"(?i)\b(mots? de passe|mdp|code (pin|secret|de carte)|cryptogramme|phrase secr[eè]te|cl[eé] de r[eé]cup[eé]ration)\b", v):
        return "Je préfère ne pas garder ça : un mot de passe ou un code se range dans KeePassXC, pas dans ma mémoire."
    with verrou:
        l = faits()
        if _plat(v) not in [_plat(f["v"]) for f in l]:
            l.append({"t": int(time.time()), "v": v[0].upper() + v[1:300]})
            ecrire("faits.json", l[-60:])
    return "C'est retenu."


def oublier(v):
    mots = [m for m in re.findall(r"\w+", _plat(v)) if len(m) > 2 and m not in ("que", "mon", "mes", "les", "des", "une", "sur", "est", "tout", "toute")]
    if not mots:
        return "Que dois-je oublier ? Pour tout effacer, ouvrez ma mémoire."
    with verrou:
        l = faits()
        reste = [f for f in l if not all(m in _plat(f["v"]) for m in mots)]
        if len(reste) == len(l):
            return f"Je n'ai rien retenu sur « {v.strip(' .')} »."
        ecrire("faits.json", reste)
    return "C'est oublié."


def effacer(quoi, t=0):
    with verrou:
        if quoi == "tout":
            for n in ("faits.json", "echanges.json"):
                try:
                    os.unlink(os.path.join(DOSSIER, n))
                except OSError:
                    pass
        elif quoi == "echange":
            ecrire("echanges.json", [e for e in lire("echanges.json", []) if e["t"] != t])
        elif quoi == "fait":
            ecrire("faits.json", [f for f in faits() if f["t"] != t])


def tout():
    return {"accord": reglages.lire("souvenirs"), "faits": faits(), "echanges": lire("echanges.json", [])}
