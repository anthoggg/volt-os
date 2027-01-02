"""La journée : rappels, objectif du jour, équipe, et le brief. Tout est rangé sur ce PC."""
import datetime, os, re, shutil, subprocess, threading, time

import actions, memoire, reglages

J, M = actions.JOURS, actions.MOIS
prevenir = None        # mis par la fenêtre : dit le rappel à voix haute
_minuteries = {}


def _dire_heure(d):
    return f"{d.hour} h" + (f" {d.minute:02}" if d.minute else "")


def dire_quand(d, maintenant=None):
    n = (d.date() - (maintenant or datetime.datetime.now()).date()).days
    return ("" if n == 0 and (maintenant or datetime.datetime.now()).hour >= 4 else f"{J[d.weekday()]} " if n == 0 else "demain " if n == 1 else f"{J[d.weekday()]} " if n < 7 else f"le {d.day} {M[d.month - 1]} ") + f"à {_dire_heure(d)}"


# --- Un moment dit en français : « à 18 h 30 », « demain à huit heures », « mardi à 14 h »
def moment(p, maintenant=None):
    """Rend (date, début, fin) ou None. p : texte sans accents, de même longueur que l'original."""
    ici = maintenant or datetime.datetime.now()
    mots = "|".join(sorted(actions.NOMBRES, key=len, reverse=True))
    m = re.search(rf"\b(?:a|vers)\s+(\d{{1,2}}|{mots}|midi|minuit)(?:\s*(?:heures?|h)\b)?(?:\s*(\d{{1,2}}|et demie?|et quart|moins le quart|{mots})\b)?(?:\s+(?:du|de l'|ce)\s*(matin|soir|apres midi))?", p)
    if not m or (m.group(1) not in ("midi", "minuit") and not re.search(r"\bheures?\b|\d\s*h\b|\bh\b", m.group())):
        return None
    h = {"midi": 12, "minuit": 0}.get(m.group(1), actions.NOMBRES.get(m.group(1)))
    h = int(m.group(1)) if h is None else h
    x = m.group(2)
    mi = 0 if not x else {"et demie": 30, "et demi": 30, "et quart": 15, "moins le quart": -15}.get(x, actions.NOMBRES.get(x))
    mi = int(x) if mi is None else mi
    if m.group(3) in ("soir", "apres midi") and h < 12:
        h += 12
    if h > 23 or mi > 59:
        return None
    debut, fin = m.start(), m.end()
    jour = ici.date()
    d = re.search(r"\b(apres demain|demain|aujourd'hui|ce soir|" + "|".join(J) + r")(?: prochain)?\b", p)
    if d:
        debut, fin = min(debut, d.start()), max(fin, d.end())
        if d.group(1) in J:
            jour += datetime.timedelta((J.index(d.group(1)) - ici.weekday()) % 7)
        else:
            jour += datetime.timedelta({"demain": 1, "apres demain": 2}.get(d.group(1), 0))
            if ici.hour < 4 and h > 4 and "demain" in d.group(1):
                jour -= datetime.timedelta(1)     # à 1 h du matin, « demain à 8 heures », c'est après la nuit
            if d.group(1) == "ce soir" and h < 12:
                h += 12
    q = datetime.datetime.combine(jour, datetime.time(h)) + datetime.timedelta(minutes=mi)
    if q <= ici:
        q += datetime.timedelta(7 if d and d.group(1) in J else 1)
    return q, debut, fin


# --- Rappels : gardés dans un fichier, ils survivent à la fermeture de Jarvis
def rappels():
    return sorted(memoire.lire("rappels.json", []), key=lambda r: r["t"])


def ajouter(quand, motif):
    r = {"t": quand.timestamp(), "v": motif[:200]}
    if motif and any(abs(x["t"] - r["t"]) < 60 and x["v"].lower() == r["v"].lower() for x in rappels()):
        return r                  # déjà noté
    memoire.ecrire("rappels.json", rappels() + [r])
    _armer(r)
    return r


def enlever(t):
    memoire.ecrire("rappels.json", [r for r in rappels() if abs(r["t"] - t) > .5])
    m = _minuteries.pop(round(t, 1), None)
    if m:
        m.cancel()


def _armer(r):
    attente = r["t"] - time.time()
    if attente > 6 * 86400:      # trop loin : Jarvis le reprendra à son prochain démarrage
        return
    m = threading.Timer(max(.1, attente), _sonner, (r,))
    m.daemon = True
    _minuteries[round(r["t"], 1)] = m
    m.start()


def _sonner(r):
    if all(abs(x["t"] - r["t"]) > .5 for x in rappels()):
        return
    enlever(r["t"])
    texte = f"Rappel : {r['v']}." if r["v"] else "Le minuteur est terminé."
    actions.reussi("notify-send", "-u", "critical", "Jarvis", texte)
    if prevenir:
        prevenir(texte)


def reprendre():
    """Au démarrage : remet les rappels en route, et rend ceux qui ont été manqués."""
    manques = []
    for r in rappels():
        if r["t"] <= time.time():
            enlever(r["t"])
            if r["v"]:
                manques.append(r["v"])
        else:
            _armer(r)
    return manques


# --- Objectif du jour
def objectif(v):
    v = v.strip(" .")
    if not v:
        o = du_jour()
        return f"Votre objectif du jour : {o['v']}." + (" C'est fait." if o["fait"] else "") if o else "Vous n'avez pas d'objectif aujourd'hui. Dites par exemple : mon objectif du jour est de finir l'exercice 3."
    memoire.ecrire("objectif.json", {"jour": str(datetime.date.today()), "v": v[:200], "fait": False})
    return "C'est votre objectif du jour."


def du_jour():
    o = memoire.lire("objectif.json", None)
    return o if o and o.get("jour") == str(datetime.date.today()) else None


def objectif_fait(_=""):
    o = du_jour()
    if not o:
        return "Vous n'avez pas d'objectif aujourd'hui."
    memoire.ecrire("objectif.json", {**o, "fait": True})
    return "Bravo, objectif atteint."


# --- Équipe en deux-huit : on donne la semaine en cours, les suivantes alternent
EQUIPES = {"matin": "du matin", "apres-midi": "de l'après-midi"}


def equipe(v):
    p = actions.plat(v)
    if re.search(r"\b(aucune|plus|journee|normal)", p):
        reglages.ecrire("equipe", "")
        return "Je ne suis plus vos équipes."
    e = "matin" if "matin" in p else "apres-midi" if re.search(r"apres ?midi|soir", p) else None
    if not e:
        a = equipe_de(datetime.date.today())
        return f"Cette semaine, vous êtes {EQUIPES[a]}." if a else "Dites-moi par exemple : cette semaine, je suis du matin."
    d = datetime.date.today()
    if "prochaine" in p:
        e = "apres-midi" if e == "matin" else "matin"
    reglages.ecrire("equipe", f"{d - datetime.timedelta(d.weekday())} {e}")
    return f"C'est noté : {EQUIPES[e]} cette semaine, puis une semaine sur deux."


def equipe_de(jour):
    try:
        lundi, e = reglages.lire("equipe").split()
        n = ((jour - datetime.timedelta(jour.weekday())) - datetime.date.fromisoformat(lundi)).days // 7
    except ValueError:
        return None
    return e if n % 2 == 0 else ("matin" if e == "apres-midi" else "apres-midi")


# --- Le brief
def _sauvegarde():
    d = os.path.expanduser("~/Sauvegardes")
    try:
        x = max(n for n in os.listdir(d) if n.startswith("20"))
        return datetime.datetime.strptime(x[:10], "%Y-%m-%d").date()
    except (OSError, ValueError):
        return None


def brief():
    """Tout ce qu'il faut pour commencer la journée, sans rien inventer."""
    n = datetime.datetime.now()
    lundi = n.date() - datetime.timedelta(n.weekday())
    d = {"salut": ("Bonsoir" if n.hour >= 18 or n.hour < 4 else "Bonjour") + " " + reglages.prenom(), "objectif": du_jour(),
         "equipe": EQUIPES.get(equipe_de(n.date())) if n.weekday() < 5 else None,
         "equipe_suivante": EQUIPES.get(equipe_de(lundi + datetime.timedelta(7))) if n.weekday() >= 4 else None, "meteo": actions.previsions()}
    d["rappels"] = [{"t": r["t"], "quand": dire_quand(datetime.datetime.fromtimestamp(r["t"]), n), "v": r["v"] or "Minuteur", "jour": datetime.datetime.fromtimestamp(r["t"]).date() == n.date()} for r in rappels()][:12]
    d["notes"] = actions.dernieres_notes(4)
    libre = shutil.disk_usage("/").free / 1e9
    s, b = _sauvegarde(), actions.charge()
    d["pc"] = [{"nom": "Batterie", "v": f"{b[0]} %" + (", en charge" if b[1] == "Charging" else ""), "ok": b[0] > 20 or b[1] != "Discharging"}] if b else []
    d["pc"] += [{"nom": "Place libre", "v": f"{libre:.0f} Go", "ok": libre > 15},
                {"nom": "Dernière copie des projets", "v": "aucune" if not s else {0: "aujourd'hui", 1: "hier"}.get((n.date() - s).days, f"il y a {(n.date() - s).days} jours"), "ok": bool(s)}]
    return d


def dire_brief(d):
    n = datetime.datetime.now()
    p = [f"{d['salut']}. Nous sommes {J[n.weekday()]} {'premier' if n.day == 1 else n.day} {M[n.month - 1]}."]
    m = d["meteo"]
    if m:
        p.append(f"À {m['ville']}, {m['ciel']}, {m['temp']} degrés, entre {m['min']} et {m['max']} aujourd'hui" + (f", risque de pluie {m['pluie']} %." if m["pluie"] >= 30 else "."))
    if d["equipe"]:
        p.append(f"Vous êtes {d['equipe']} cette semaine.")
    elif d["equipe_suivante"]:
        p.append(f"La semaine prochaine, vous êtes {d['equipe_suivante']}.")
    o = d["objectif"]
    if o:
        p.append(f"Votre objectif : {o['v']}, c'est fait." if o["fait"] else f"Votre objectif du jour : {o['v']}.")
    r = [x for x in d["rappels"] if x["jour"]]
    if r:
        p.append(f"Vous avez {len(r)} rappel{'s' if len(r) > 1 else ''} aujourd'hui : " + ", ".join(f"{x['v']} {x['quand']}" for x in r[:3]) + ".")
    elif d["rappels"]:
        x = d["rappels"][0]
        p.append(f"Rien de prévu aujourd'hui. Le prochain rappel : {x['v']}, {x['quand']}.")
    else:
        p.append("Aucun rappel prévu.")
    mal = [x for x in d["pc"] if not x["ok"]]
    p.append("Côté PC, tout va bien." if not mal else "Côté PC, à surveiller : " + ", ".join("vos projets n'ont pas encore de copie" if x["v"] == "aucune" else f"{x['nom'].lower()}, {x['v']}" for x in mal) + ".")
    return " ".join(p)
