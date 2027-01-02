"""Ce que Jarvis sait faire sur le PC. Il ne peut rien lancer d'autre que cette liste :
aucune phrase, même venue du modèle de langage, n'est exécutée comme une commande."""
import ast, datetime, difflib, glob, json, operator, os, random, re, shutil, socket, subprocess, threading, time, unicodedata, urllib.parse, urllib.request

import reglages

nb_blocs = 0        # éléments de la pièce affichée, dit par le grand écran
cours = None        # le cours d'anglais, mis par la fenêtre
afficher = None     # mis par la fenêtre : montre un panneau sur le grand écran

JOURS = "lundi mardi mercredi jeudi vendredi samedi dimanche".split()
MOIS = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split()
A_CONFIRMER = {"veille": "Je mets le PC en veille. Vous confirmez ?", "eteindre": "J'éteins le PC. Vous confirmez ?", "redemarrer": "Je redémarre le PC. Vous confirmez ?"}
# Demandé mot pour mot, c'est fait. Deviné par le modèle de langage, il faut un oui.
A_CONFIRMER_SI_DEVINE = {"mode_jeu": "Je me ferme et je laisse toute la place au jeu. Vous confirmez ?", "ranger": "Je range vos téléchargements par genre. Vous confirmez ?", "oublier": "J'efface ce souvenir. Vous confirmez ?", "maj": "J'ouvre la mise à jour du système. Vous confirmez ?"}

# nom : (ce que ça fait, ce qu'il faut donner). Cette liste est aussi montrée au modèle de langage.
ACTIONS = {
    "ouvrir": ("ouvrir une application, un dossier ou un site connu", "son nom"),
    "son": ("régler le volume", "plus, moins, muet, retablir si on n'entend plus rien, ou un nombre de 0 à 100"),
    "luminosite": ("régler la luminosité de l'écran", "plus, moins, ou un nombre de 5 à 100"),
    "heure": ("donner l'heure", ""),
    "date": ("donner la date", ""),
    "batterie": ("donner l'état de la batterie", ""),
    "etat": ("donner la mémoire, la place sur le disque et la température du PC", ""),
    "sante": ("dire si le PC travaille ou chauffe trop, et quel programme en est la cause", ""),
    "meteo": ("donner la météo", "la ville, ou vide"),
    "minuteur": ("lancer un minuteur ou un rappel", "la durée ou le moment, puis le motif. Exemples : 10 minutes, sortir le plat ; demain à 8 heures, appeler le garage"),
    "rappels": ("dire les rappels prévus", ""),
    "brief": ("faire le brief : la journée, la météo, les rappels, l'état du PC", ""),
    "objectif": ("fixer ou rappeler l'objectif du jour", "l'objectif, ou vide"),
    "objectif_fait": ("dire que l'objectif du jour est atteint", ""),
    "equipe": ("dire si la semaine de travail est du matin ou de l'après-midi", "matin, après-midi, ou vide pour demander"),
    "protege": ("faire le bilan de sécurité du PC", ""),
    "ranger": ("ranger le dossier Téléchargements par genre", ""),
    "deranger": ("annuler le dernier rangement des téléchargements", ""),
    "piece": ("montrer une pièce en 3D", "son nom, ou vide pour la dernière"),
    "demonter": ("écarter les éléments de la pièce 3D affichée", ""),
    "remonter": ("remettre ensemble les éléments de la pièce 3D affichée", ""),
    "memoire": ("montrer la mémoire de Jarvis", ""),
    "retenir": ("retenir un fait sur l'utilisateur", "le fait, en une phrase"),
    "oublier": ("oublier un fait retenu", "le sujet"),
    "ecran": ("passer du grand écran à la petite fenêtre", "grand ou petit"),
    "note": ("écrire une note", "le texte de la note"),
    "lire_notes": ("lire les dernières notes", ""),
    "chercher": ("ouvrir une recherche sur Internet", "les mots à chercher"),
    "video": ("trouver une vidéo ou une musique à écouter, sur YouTube", "les mots à chercher"),
    "capture": ("faire une capture d'écran", ""),
    "musique": ("mettre en pause ou passer la musique déjà en cours", "pause, suivant ou precedent"),
    "wifi": ("activer ou couper le Wi-Fi", "oui ou non"),
    "verrouiller": ("verrouiller l'écran", ""),
    "veille": ("mettre le PC en veille", ""),
    "eteindre": ("éteindre ou arrêter le PC, la machine, l'ordinateur", ""),
    "redemarrer": ("redémarrer le PC", ""),
    "maj": ("mettre le système à jour", ""),
    "anglais": ("commencer un cours d'anglais à voix haute : conversation corrigée, leçon ou révision", "rien, leçon, révision, ou un thème : travail, atelier, restaurant, voyage, entretien"),
    "mode_jeu": ("mettre le PC en mode jeu, ou arrêter le mode jeu. Jarvis se ferme pendant le jeu", "oui ou non"),
    "imprimante": ("dire où en est l'imprimante 3D", ""),
    "machine": ("l'Atelier : donner l'état de la machine virtuelle, lancer un cycle ou l'arrêter", "etat, cycle ou arret"),
    "sauvegarde": ("copier les projets dans le dossier Sauvegardes", ""),
    "commande": ("dire à quoi sert une commande Linux ou un outil Kali, sans la lancer", "son nom, comme ls ou nmap"),
}

APPLIS = {  # façon de le dire : morceau du nom du fichier .desktop
    "navigateur": "firefox", "internet": "firefox", "firefox": "firefox", "word": "libreoffice-writer", "traitement de texte": "libreoffice-writer",
    "excel": "libreoffice-calc", "tableur": "libreoffice-calc", "powerpoint": "libreoffice-impress", "libre office": "libreoffice-startcenter",
    "libreoffice": "libreoffice-startcenter", "fichiers": "thunar", "explorateur": "thunar", "terminal": "xfce4-terminal", "console": "xfce4-terminal",
    "parametres": "xfce-settings-manager", "reglages": "xfce-settings-manager", "steam": "com.valvesoftware.steam", "geforce now": "com.nvidia.geforcenow",
    "geforce": "com.nvidia.geforcenow", "ge force now": "com.nvidia.geforcenow", "kali": "volt-kali", "outils kali": "volt-kali", "tuto": "volt-tuto",
    "centre": "volt-centre", "centre volt": "volt-centre", "volt": "volt-centre", "logitheque": "org.gnome.software", "logiciels": "org.gnome.software",
    "gestionnaire des taches": "xfce4-taskmanager", "tor": "torbrowser", "proton": "proton", "vpn": "proton", "bloc notes": "mousepad", "atelier": "volt-atelier", "fabrique": "volt-fabrique", "la fabrique": "volt-fabrique", "pieces 3d": "volt-fabrique", "carte a programmer": "volt-fabrique", "armoire electrique": "volt-atelier", "grimace": "volt-grimace", "grimaces": "volt-grimace", "modificateur de voix": "volt-voix", "changeur de voix": "volt-voix", "rythme": "volt-rythme", "dictee": "volt-dicter", "correcteur": "volt-corriger", "openplc": "openplc-editor", "open plc": "openplc-editor",
    "freecad": "org.freecad.freecad", "free cad": "org.freecad.freecad", "solidworks": "org.freecad.freecad", "solid works": "org.freecad.freecad",
    "lmms": "lmms", "l m m s": "lmms", "fl studio": "lmms", "f l studio": "lmms", "flstudio": "lmms", "logiciel de musique": "lmms", "de musique": "lmms",
}
SITES = {"youtube": "https://www.youtube.com", "gmail": "https://mail.google.com", "google": "https://www.google.com", "netflix": "https://www.netflix.com",
         "github": "https://github.com/anthoggg", "twitch": "https://www.twitch.tv", "claude": "https://claude.ai", "facebook": "https://www.facebook.com",
         "instagram": "https://www.instagram.com", "whatsapp": "https://web.whatsapp.com", "tiktok": "https://www.tiktok.com", "amazon": "https://www.amazon.fr",
         "wikipedia": "https://fr.wikipedia.org", "leboncoin": "https://www.leboncoin.fr", "le bon coin": "https://www.leboncoin.fr"}
DOSSIERS = {"telechargements": "DOWNLOAD", "documents": "DOCUMENTS", "images": "PICTURES", "photos": "PICTURES", "musiques": "MUSIC", "videos": "VIDEOS", "bureau": "DESKTOP"}


def plat(t):
    """Minuscules sans accents ni ponctuation, mais de MÊME longueur : on peut retrouver le texte d'origine."""
    s = []
    for c in t:
        b = unicodedata.normalize("NFD", c)[0].lower()
        b = "'" if b in "’`" else b
        s.append(b if len(b) == 1 and (b.isalnum() or b in "'%+*/.,") else " ")
    s = "".join(s)
    return re.sub(r"[.,](?!\d)", " ", s)


def lancer(*cmd):
    subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)


def lire(*cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=8).stdout.strip()
    except (OSError, subprocess.TimeoutExpired):
        return ""


def reussi(*cmd):
    try:
        return subprocess.run(cmd, capture_output=True, timeout=8).returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def telecharger_json(url):
    r = urllib.request.Request(url, headers={"User-Agent": "Jarvis-VoltOS/1.0 (https://github.com/anthoggg/volt-os)"})
    with urllib.request.urlopen(r, timeout=6) as f:
        return json.load(f)


# --- Ouvrir quelque chose
def _applications():
    dossiers = [os.path.expanduser("~/.local/share")] + os.environ.get("XDG_DATA_DIRS", "/usr/local/share:/usr/share").split(":")
    dossiers += [os.path.expanduser("~/.local/share/flatpak/exports/share"), "/var/lib/flatpak/exports/share"]
    vues = {}
    for d in dossiers:
        for f in glob.glob(os.path.join(d, "applications", "**", "*.desktop"), recursive=True):
            ident = os.path.relpath(f, os.path.join(d, "applications")).replace("/", "-")
            if ident in vues:
                continue
            noms, cache, section = [], False, ""
            try:
                for l in open(f, encoding="utf-8", errors="ignore"):
                    l = l.strip()
                    if l.startswith("["):
                        section = l
                    elif section == "[Desktop Entry]":
                        if re.match(r"(Name|Name\[fr\]|GenericName\[fr\])=", l):
                            noms.append(re.sub(r"\s+", " ", plat(l.split("=", 1)[1])).strip())
                        elif re.match(r"(NoDisplay|Hidden)=true", l, re.I):
                            cache = True
            except OSError:
                continue
            vues[ident] = (noms, cache)
    return vues


def ouvrir(v):
    p = re.sub(r"\s+", " ", plat(v)).strip()
    p = re.sub(r"^(moi |l'application |l'appli |le logiciel |le jeu |le site |le dossier |mon dossier |mes |mon |ma |le |la |les |l'|un |une )+", "", p)
    if not p:
        return "Que dois-je ouvrir ?"
    if p in DOSSIERS:
        d = lire("xdg-user-dir", DOSSIERS[p])
        if os.path.isdir(d):
            lancer("xdg-open", d)
            return f"J'ouvre le dossier {v.strip()}."
    if p in SITES:
        lancer("xdg-open", SITES[p])
        return f"J'ouvre {v.strip()}."
    applis = _applications()
    if p in APPLIS:
        bons = sorted((cache, len(i), i) for i, (_, cache) in applis.items() if APPLIS[p] in i.lower())
        if bons:  # le nom le plus court : « mousepad », pas « mousepad-settings »
            lancer("gtk-launch", bons[0][2])
            return "C'est ouvert."
    visibles = [(n, i) for i, (noms, cache) in applis.items() if not cache for n in noms if n]
    choix = next((i for n, i in visibles if n == p), None)
    choix = choix or next((i for n, i in visibles if len(p) > 3 and (f" {p} " in f" {n} " or (len(n) > 3 and f" {n} " in f" {p} "))), None)
    if not choix:
        proches = difflib.get_close_matches(p, [n for n, _ in visibles], 1, 0.75)
        choix = next((i for n, i in visibles if proches and n == proches[0]), None)
    if choix:
        lancer("gtk-launch", choix)
        return "C'est ouvert."
    return f"Je ne trouve pas {v.strip()} sur ce PC. Vous pouvez l'installer depuis le Centre."


# --- Son et écran
def _nombre(v):
    m = re.search(r"\d+", v)
    if m:
        return int(m.group())
    return next((n for mot, n in NOMBRES.items() if re.search(rf"\b{mot}\b", plat(v))), None)


NOMBRES = {"cent": 100, "quatre vingt dix": 90, "quatre vingt": 80, "soixante dix": 70, "soixante": 60, "cinquante": 50, "quarante": 40, "trente": 30,
           "vingt cinq": 25, "vingt": 20, "quinze": 15, "douze": 12, "dix": 10, "neuf": 9, "huit": 8, "sept": 7, "six": 6, "cinq": 5, "quatre": 4,
           "trois": 3, "deux": 2, "une": 1, "un": 1, "zero": 0}


def son(v):
    p, n, s = plat(v), _nombre(v), "@DEFAULT_SINK@"
    if "muet" in p:
        return "Le son est coupé." if reussi("pactl", "set-sink-mute", s, "1") else "Je n'arrive pas à régler le son."
    if n is None and "retablir" not in p and "plus" not in p and "moins" not in p:
        return "Quel volume voulez-vous ?"
    reussi("pactl", "set-sink-mute", s, "0")
    if "retablir" in p:
        return "Le son est revenu."
    if n is not None and "plus" not in p and "moins" not in p:
        n = min(n, 100)
        ok, r = reussi("pactl", "set-sink-volume", s, f"{n}%"), f"Volume à {n} %."
    else:
        actuel = _volume()
        n = max(0, min(100, actuel + (10 if "plus" in p else -10)))
        ok, r = reussi("pactl", "set-sink-volume", s, f"{n}%"), f"Volume à {n} %."
    return r if ok else "Je n'arrive pas à régler le son."


def _volume():
    m = re.search(r"(\d+)%", lire("pactl", "get-sink-volume", "@DEFAULT_SINK@"))
    return int(m.group(1)) if m else 50


def luminosite(v):
    p, n = plat(v), _nombre(v)
    if n is None and "plus" not in p and "moins" not in p:
        return "Quelle luminosité voulez-vous ?"
    val = "+15%" if "plus" in p else "15%-" if "moins" in p else f"{max(5, min(100, n))}%"
    if reussi("brightnessctl", "--class=backlight", "--min-value=1%", "set", val):
        return "Luminosité réglée."
    return "Je n'arrive pas à régler la luminosité de cet écran."


# --- Renseignements
def heure(_=""):
    m = datetime.datetime.now()
    return f"Il est {m.hour} heure{'s' if m.hour > 1 else ''}{f' {m.minute}' if m.minute else ''}."


def date(_=""):
    j = datetime.date.today()
    return f"Nous sommes le {JOURS[j.weekday()]} {'premier' if j.day == 1 else j.day} {MOIS[j.month - 1]} {j.year}."


def charge():
    for b in sorted(glob.glob("/sys/class/power_supply/BAT*")):
        try:
            return int(open(b + "/capacity").read()), open(b + "/status").read().strip()
        except (OSError, ValueError):
            continue
    return None


def batterie(_=""):
    c = charge()
    if c:
        n, e = c
        return f"Batterie à {n} %, " + {"Charging": "en charge.", "Discharging": "sur batterie.", "Full": "pleine."}.get(e, "sur secteur.")
    return "Je ne vois pas de batterie sur ce PC."


def etat(_=""):
    mem = {l.split(":")[0]: int(l.split()[1]) for l in open("/proc/meminfo") if ":" in l}
    pris, total = (mem["MemTotal"] - mem["MemAvailable"]) / 1048576, mem["MemTotal"] / 1048576
    d = shutil.disk_usage("/")
    r = f"Mémoire utilisée : {pris:.1f} sur {total:.0f} gigaoctets. Il reste {d.free / 1e9:.0f} gigaoctets sur le disque."
    t = []
    for z in glob.glob("/sys/class/thermal/thermal_zone*"):
        try:
            if "x86_pkg" in open(z + "/type").read():
                t.append(int(open(z + "/temp").read()) // 1000)
        except (OSError, ValueError):
            pass
    return (r + (f" Le processeur est à {max(t)} degrés." if t else "")).replace(".", ",", 1)


def sante(_=""):
    import sys, time
    sys.path.insert(0, "/usr/local/lib/volt/sante")
    try:
        import mesures
    except ImportError:
        return etat()
    m = mesures.Mesures()
    m.programmes()
    time.sleep(3)
    x, p = m.lire(carte=False), [a for a in m.programmes() if a[0] not in ("Santé du PC", "Jarvis")]
    d = f"Le processeur travaille à {x['cpu']:.0f} %" + (f", il est à {x['temp']:.0f} degrés" if x["temp"] else "") + "."
    if x["cpu"] < 15 and (x["temp"] or 0) < 75:
        return d + " Tout va bien."
    return d + (f" Ce qui travaille le plus : {p[0][0]}." if p and p[0][1] > 3 else "") + (" Il chauffe beaucoup : dégage les grilles." if (x["temp"] or 0) >= 93 else "")


CIEL = [((0,), "ciel dégagé"), ((1, 2), "quelques nuages"), ((3,), "ciel couvert"), ((45, 48), "brouillard"), (range(51, 58), "bruine"), (range(61, 68), "pluie"),
        (range(71, 78), "neige"), (range(80, 83), "averses"), ((85, 86), "averses de neige"), (range(95, 100), "orages")]


def ciel(c):
    return next((n for codes, n in CIEL if c in codes), "temps variable")


def _prevoir(v):
    """Rend (lieu, prévisions), ou None si la ville est inconnue."""
    g = telecharger_json("https://geocoding-api.open-meteo.com/v1/search?count=1&language=fr&name=" + urllib.parse.quote(v)).get("results")
    if not g:
        return None
    g = g[0]
    return g, telecharger_json(f"https://api.open-meteo.com/v1/forecast?latitude={g['latitude']}&longitude={g['longitude']}&timezone=auto&forecast_days=2"
                               "&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max")


_meteo = [0, None, ""]


def previsions():
    """La météo de la ville déjà connue, pour le grand écran et le brief. Redemandée au plus toutes les 20 minutes."""
    v = reglages.lire("ville")
    if not v or not reglages.lire("internet"):
        return None
    if time.time() - _meteo[0] < 1200 and _meteo[2] == v:
        return _meteo[1]
    try:
        g, d = _prevoir(v)
        j = d["daily"]
        _meteo[:] = [time.time(), {"ville": g["name"], "temp": round(d["current"]["temperature_2m"]), "ciel": ciel(d["current"]["weather_code"]), "min": round(j["temperature_2m_min"][0]),
                                   "max": round(j["temperature_2m_max"][0]), "pluie": j["precipitation_probability_max"][0] or 0, "demain": {"ciel": ciel(j["weather_code"][1]), "min": round(j["temperature_2m_min"][1]), "max": round(j["temperature_2m_max"][1])}}, v]
    except (OSError, ValueError, KeyError, TypeError, IndexError):
        return _meteo[1] if _meteo[2] == v else None
    return _meteo[1]


def meteo(v):
    if not reglages.lire("internet"):
        return "L'accès à Internet est coupé dans mes réglages."
    v = v.strip(" .?!")
    demain = "demain" in plat(v)
    v = re.sub(r"(?i)\b(demain|aujourd'hui|ce soir|maintenant)\b", "", v).strip(" ,") or reglages.lire("ville")
    if not v:
        return "Pour quelle ville ? Dites par exemple : météo à Lyon."
    try:
        r = _prevoir(v)
        if not r:
            return f"Je ne trouve pas la ville {v}."
        g, d = r
    except (OSError, ValueError, KeyError):
        return "Je n'arrive pas à joindre le service météo. Vérifiez Internet."
    reglages.ecrire("ville", g["name"])
    j, i = d["daily"], int(demain)
    pluie = j["precipitation_probability_max"][i]
    fin = f"entre {round(j['temperature_2m_min'][i])} et {round(j['temperature_2m_max'][i])} degrés" + (f", risque de pluie {pluie} %" if pluie else "")
    if demain:
        return f"Demain à {g['name']} : {ciel(j['weather_code'][1])}, {fin}."
    return f"À {g['name']} : {round(d['current']['temperature_2m'])} degrés, {ciel(d['current']['weather_code'])}. Aujourd'hui {fin}."


def commande(v):
    nom = re.sub(r"\s+", " ", plat(v)).strip()
    try:
        t = json.load(open("/usr/share/volt/tuto/tuto.json", encoding="utf-8"))
    except OSError:
        return "Je ne trouve pas le tuto."
    noms = [c.get("n", "").lower() for c in t["commandes"] + t["kali"]]
    if nom not in noms:  # « chmod » s'entend mal : on prend le nom le plus proche
        nom = (difflib.get_close_matches(nom.replace(" ", ""), noms, 1, 0.7) or [nom])[0]
    for c in t["commandes"] + t["kali"]:
        if c.get("n", "").lower() == nom:
            return f"{c['n']} : " + re.sub(r"<[^>]+>", "", c["d"]) + (f" Exemple : {c['e']}" if c.get("e") else "")
    return f"« {v.strip()} » n'est pas dans le tuto."


# --- Minuteur et notes
def _duree(p):
    total, u = 0, {"h": 3600, "m": 60, "s": 1}
    for n, unite in re.findall(r"(\d+|\b(?:" + "|".join(NOMBRES) + r")\b)\s*(heure|minute|seconde|min|h\b|sec)", p):
        total += (int(n) if n.isdigit() else NOMBRES[n]) * u[unite[0]]
    return total + (1800 if re.search(r"demi heure|et demie", p) else 0) + (900 if re.search(r"quart d'heure", p) else 0)


def minuteur(v, prevenir=None):
    import journee
    p = plat(v)
    q = journee.moment(p)       # « à 18 heures » est un moment, « dans 2 heures » une durée
    if q:
        quand, debut, fin = q
        motif = re.sub(r"(?i)^(?:de |d'|que |qu'|pour |il faut que |,|:)+", "", re.sub(r"\s+", " ", v[:debut] + " " + v[fin:]).strip(" .,:")).strip(" .,:")
        journee.ajouter(quand, motif)
        return f"C'est noté, {journee.dire_quand(quand)}{f' : {motif}' if motif else ''}."
    s = _duree(p)
    if not 1 <= s <= 86400:
        return "Pour quand ? Dites par exemple : dans 10 minutes, ou demain à 8 heures."
    m = re.search(r"(?:(?:pour|de|que)\s+|d')(?!\d)((?!(?:" + "|".join(NOMBRES) + r")\b).+)$", re.sub(r"dans\s+.*?(heures?|minutes?|secondes?)", lambda x: " " * len(x.group()), p))
    motif = v[m.start(1):m.end(1)].strip(" .,") if m and not _duree(m.group(1)) else (v.split(",", 1)[1].strip(" .") if "," in v else "")
    motif = re.sub(r"(?i)\s*dans\s+\S+\s+(heures?|minutes?|secondes?)$", "", motif)
    journee.ajouter(datetime.datetime.now() + datetime.timedelta(seconds=s), motif)
    h, r = divmod(s, 3600)
    mi, se = divmod(r, 60)
    dit = " ".join(f"{n} {u}{'s' if n > 1 else ''}" for n, u in ((h, "heure"), (mi, "minute"), (se, "seconde")) if n)
    return f"C'est noté, dans {dit}{f' : {motif}' if motif else ''}."


def rappels(_=""):
    import journee
    l = journee.brief()["rappels"]
    return "Vos rappels : " + " ; ".join(f"{x['v']}, {x['quand']}" for x in l[:5]) + "." if l else "Aucun rappel prévu."


def _notes():
    d = lire("xdg-user-dir", "DOCUMENTS")
    return os.path.join(d if os.path.isdir(d) else os.path.expanduser("~"), "Notes de Jarvis.txt")


def note(v):
    v = v.strip()
    if not v:
        return "Que dois-je noter ?"
    with open(_notes(), "a", encoding="utf-8") as f:
        f.write(f"{datetime.datetime.now():%d/%m/%Y %H:%M}  {v}\n")
    return "C'est noté."


def dernieres_notes(n):
    try:
        return [x.split("  ", 1)[1].strip() for x in open(_notes(), encoding="utf-8") if "  " in x][-n:]
    except OSError:
        return []


def lire_notes(_=""):
    l = dernieres_notes(3)
    return "Vos dernières notes : " + " ; ".join(l) + "." if l else "Vous n'avez pas encore de note."


# --- Internet, musique, système
def chercher(v):
    lancer("xdg-open", "https://duckduckgo.com/?q=" + urllib.parse.quote(v.strip()))
    return f"Je cherche {v.strip()}."


def video(v):
    lancer("xdg-open", "https://www.youtube.com/results?search_query=" + urllib.parse.quote(v.strip()))
    return f"Voici {v.strip()} sur YouTube."


def capture(_=""):
    d = lire("xdg-user-dir", "PICTURES")
    f = os.path.join(d if os.path.isdir(d) else os.path.expanduser("~"), f"Capture {datetime.datetime.now():%Y-%m-%d %H-%M-%S}.png")
    lancer("xfce4-screenshooter", "-f", "-s", f)
    return "Capture enregistrée dans vos images."


def musique(v):
    p = plat(v)
    if p.strip() and not re.search(r"pause|suiv|prec|lecture|reprend|stop|arret", p):
        return video(v)
    a = "next" if "suiv" in p else "previous" if "prec" in p else "play-pause"
    return "Voilà." if reussi("playerctl", a) else "Aucune musique n'est en cours."


def wifi(v):
    oui = not re.search(r"non|off|coupe|desactive", plat(v))
    if reussi("nmcli", "radio", "wifi", "on" if oui else "off"):
        return "Wi-Fi activé." if oui else "Wi-Fi coupé."
    return "Je n'arrive pas à changer le Wi-Fi."


def _systeme(cmd, dit):
    def f(_=""):
        threading.Timer(2.5, lancer, cmd).start()
        return dit
    return f


verrouiller = _systeme(("xflock4",), "Je verrouille.")
veille = _systeme(("systemctl", "suspend"), "Bonne nuit.")
eteindre = _systeme(("systemctl", "poweroff"), "J'éteins. À bientôt.")
redemarrer = _systeme(("systemctl", "reboot"), "Je redémarre.")


def maj(_=""):
    lancer("xfce4-terminal", "--title=Mise à jour", "-x", "volt-installer", "maj", "--pause")
    return "La fenêtre de mise à jour est ouverte. Tapez votre mot de passe dedans."


# --- L'Atelier : trois ordres connus, envoyés à la machine virtuelle. C'est toujours le programme de l'automate qui décide.
def imprimante(_=""):
    try:
        r = subprocess.run(["volt-imprimante"], capture_output=True, text=True, timeout=25)
    except (OSError, subprocess.TimeoutExpired):
        return "L'imprimante ne répond pas."
    return r.stdout.strip() or "L'imprimante ne répond pas."


def machine(v):
    p = plat(v)
    ordre = "arret" if re.search(r"arret|stop|coupe", p) else "depart" if re.search(r"cycle|depart|lance|demarre", p) else "etat"
    try:
        with socket.socket(socket.AF_UNIX) as s:
            s.settimeout(4)
            s.connect(os.path.join(os.environ.get("XDG_RUNTIME_DIR", "/tmp"), "volt-poste.sock"))
            s.sendall(ordre.encode())
            e = json.loads(s.recv(65536))
    except (OSError, ValueError):
        return "L'Atelier n'est pas ouvert. Dites : ouvre l'Atelier."
    if ordre == "arret":
        return "Arrêt d'urgence enclenché."
    if not e["relie"]:
        return "La machine attend : aucun programme ne tourne dans l'automate."
    if ordre == "depart":
        if e["au"]:
            return "L'arrêt d'urgence est enclenché. Déverrouillez-le d'abord."
        return "J'ai appuyé sur départ, le vérin est parti." if e.get("parti") else "J'ai appuyé sur départ, mais le vérin n'est pas parti. Regardez votre programme."
    n, r = e["bonnes"], e["rebut"]
    dit = f"{n} pièce{'s' if n > 1 else ''} bonne{'s' if n > 1 else ''}, {r} au rebut"
    if e["cadence"]:
        dit += f", cadence de {e['cadence']} pièces par heure"
    return dit + "." + (" L'arrêt d'urgence est enclenché." if e["au"] else " Il y a une panne." if e["panne"] else " Le magasin est vide." if not e["magasin"] else "")


def sauvegarde(_=""):
    try:
        r = subprocess.run(["volt-sauvegarde", "--auto"], capture_output=True, text=True, timeout=120)
    except (OSError, subprocess.TimeoutExpired):
        return "La sauvegarde a échoué."
    return (r.stdout.strip().splitlines() or ["La sauvegarde a échoué."])[0]


# --- Le grand écran : chaque action rend la phrase à dire, et montre le détail
def _montrer(nom, **d):
    if afficher:
        afficher(nom, d)


def brief(_=""):
    import journee
    d = journee.brief()
    _montrer("brief", brief=d)
    return journee.dire_brief(d)


def objectif(v):
    import journee
    return journee.objectif(v)


def objectif_fait(_=""):
    import journee
    return journee.objectif_fait()


def equipe(v):
    import journee
    return journee.equipe(v)


def protege(_=""):
    import protection
    b = protection.bilan()
    if b:
        _montrer("protege", bilan=b)
    return protection.dire(b)


def ranger(_=""):
    import rangement
    r = rangement.ranger()
    if r is None:
        return "Je ne trouve pas le dossier Téléchargements."
    if not r["total"]:
        return "Vos téléchargements sont déjà rangés."
    _montrer("range", rangement=r)
    return f"{r['total']} fichier{'s rangés' if r['total'] > 1 else ' rangé'} : " + ", ".join(f"{n} dans {g}" for g, n in r["genres"][:3]) + ". Pour revenir en arrière, dites : annule le rangement."


def deranger(_=""):
    import rangement
    n = rangement.deranger()
    return f"{n} fichier{'s remis' if n > 1 else ' remis'} à sa place.".replace("remis à sa", "remis à leur" if n > 1 else "remis à sa") if n else "Il n'y a pas de rangement à annuler."


def piece(v):
    import pieces
    x = pieces.trouver(v)
    if not x:
        return f"Je ne trouve pas de pièce « {v.strip()} ». Je lis les fichiers STL et 3MF de vos dossiers Projets, Documents et Téléchargements."
    if not afficher:
        return f"J'ai trouvé {x['nom']}. Ouvrez mon grand écran pour la voir."
    _montrer("piece", piece=x)
    return f"Voici : {x['nom']}."


def demonter(_=""):
    if nb_blocs == 1:
        return "Cette pièce est d'un seul bloc, il n'y a rien à démonter."
    _montrer("demonter")
    return f"Voilà ses {nb_blocs} éléments." if afficher and nb_blocs else "Ouvrez d'abord une pièce sur mon grand écran."


def remonter(_=""):
    _montrer("remonter")
    return "La voilà remontée." if afficher and nb_blocs else "Ouvrez d'abord une pièce sur mon grand écran."


def memoire(_=""):
    import memoire as m
    t = m.tout()
    _montrer("memoire", memoire=t)
    n = len(t["faits"])
    return (f"J'ai retenu {n} chose{'s' if n > 1 else ''} sur vous." if n else "Je n'ai encore rien retenu sur vous. Dites : retiens que…") + " Tout reste sur ce PC."


def retenir(v):
    import memoire as m
    return m.retenir(v)


def oublier(v):
    import memoire as m
    return m.oublier(v)


def ecran(v):
    petit = "petit" in plat(v)
    if not afficher:
        return "Le grand écran n'est pas disponible ici."
    afficher("petit" if petit else "grand", {})
    return "Me voilà en petit." if petit else "Me voilà en grand."


# --- Calcul exact, sans passer par le modèle de langage
_OP = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def calcul(p):
    p = re.sub(r"(?<=\d)\s*x\s*(?=\d)", " * ", p)
    for a, b in ((r"divise par", "/"), (r"multiplie par|fois", "*"), (r"plus", "+"), (r"moins", "-"), (r"virgule", "."), (r"egale?s?|euros?", " ")):
        p = re.sub(rf"\s*\b(?:{a})", f" {b} " if b != "." else ".", p)
    p = re.sub(r"(\d+(?:[.,]\d+)?)\s*(?:%|pour ?cents?)\s*(?:de|d')", lambda m: f"0.01 * {m.group(1)} * ", p)
    p = re.sub(r"(?<=\d),(?=\d)", ".", re.sub(r"(?<=\d) (?=\d{3}\b)", "", p)).strip()
    if not re.fullmatch(r"[\d.+\-*/ ]{3,60}", p) or not re.search(r"[+\-*/]", p):
        return None

    def ev(n):
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)):
            return n.value
        if isinstance(n, ast.BinOp) and type(n.op) in _OP:
            return _OP[type(n.op)](ev(n.left), ev(n.right))
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, ast.USub):
            return -ev(n.operand)
        raise ValueError
    try:
        r = round(ev(ast.parse(re.sub(r"(?<![\d.])0+(?=\d)", "", p), mode="eval").body), 4)
    except ZeroDivisionError:
        return "On ne peut pas diviser par zéro."
    except (ValueError, SyntaxError):
        return None
    return f"Ça fait {f'{r:g}' if abs(r) < 1e6 and r != int(r) else int(r) if r == int(r) else r}.".replace(".", ",", 0 if r == int(r) else 1)


AIDE = ("Je peux ouvrir vos applications, régler le son et la luminosité, donner l'heure, la météo et l'état du PC, lancer un minuteur, prendre des notes, "
        "chercher sur Internet, expliquer une commande Linux, et répondre à vos questions. Dites par exemple : ouvre Steam, ou rappelle-moi dans 10 minutes de sortir le plat.")


BLAGUES = [
    "Que dit un électricien quand il est en retard ? Désolé, je ne suis pas au courant.",
    "Pourquoi les programmeurs confondent-ils Halloween et Noël ? Parce que 31 octal égale 25 décimal.",
    "Quel est le comble pour un électricien ? De ne pas être au courant des nouvelles.",
    "Il y a 10 sortes de gens : ceux qui comprennent le binaire, et les autres.",
    "Pourquoi l'ordinateur a-t-il froid ? Parce qu'il a laissé une fenêtre ouverte.",
    "Que fait une fraise sur un cheval ? Tagada, tagada.",
    "Quel est le fruit préféré des profs d'histoire ? La datte.",
    "Pourquoi les robots n'ont-ils jamais peur ? Parce qu'ils ont des nerfs d'acier.",
    "J'ai demandé à Windows de redémarrer. Il me demande encore si je suis sûr.",
    "Que dit une imprimante dans l'eau ? J'ai papier.",
]


def anglais(v):
    """Le cours commence juste après cette phrase (voir anglais.py)."""
    if cours is None:
        return "Le cours d'anglais se fait à voix haute, dans ma fenêtre. Ouvrez-moi, puis dites : parlons anglais."
    p = plat(v)
    n = re.search(r"\d+", p)
    t = next((t for t, m in (("restaurant", "restau"), ("voyage", "voyage|vacances"), ("entretien", "entretien|embauche"), ("atelier", "atelier|machine|panne"), ("travail", "travail|boulot")) if re.search(m, p)), "libre")
    cours.prevoir("revision" if "revis" in p else "lecon:" + (n.group() if n else "suite") if re.search("lecon|grammaire|theorie|regle", p) else "theme:" + t)
    return "Avec plaisir."


def mode_jeu(v):
    """Le mode jeu ferme Jarvis : on lui laisse le temps de finir sa phrase."""
    if re.search(r"non|arr|stop|off", plat(v)):
        lancer("volt-jeu", "off")
        return "J'arrête le mode jeu."
    lancer("sh", "-c", "sleep 6; exec volt-jeu on")
    return "Je vous laisse la place. Pour me retrouver, appuyez sur Windows et G. Bonne partie."


def comprendre(texte):
    """Phrases courantes : réponse immédiate, sans modèle de langage. Rend (action, valeur) ou None."""
    p = plat(texte)
    m = re.match(r"\s*(?:(?:he|hey|eh|ok|dis|bonjour|salut)\s+)?(?:(?:jarvis|djarvis|jarvi|gervais|charvis)\b)?\s*"
                 r"(?:(?:est ce que )?(?:tu peux|peux tu|vous pouvez|pouvez vous|tu pourrais|pourrais tu|je voudrais que tu|j'aimerais que tu|il faudrait)\s+)?(?:me\s+|m')?", p)
    p, t = p[m.end():], texte[m.end():]
    f = re.search(r"\s*(?:s'il (?:te|vous) plait|stp|merci(?: beaucoup)?|maintenant|tout de suite)?\s*$", p)
    p, t = p[:f.start()], t[:f.start()]
    p = re.sub(r"\b(monte|baisse|coupe|augmente|diminue|remets?)( le) (sang|sont)\b", r"\1\2 son ", p)     # mal entendu ; la longueur ne change pas
    ch = lambda motif: re.search(motif, p)
    orig = lambda mm, g=1: t[mm.start(g):mm.end(g)].strip(" .,?!:")

    if not p.strip():
        return ("dire", "Avec plaisir." if re.search(r"\bmerci\b", plat(texte)) else "Oui, je vous écoute.")
    if ch(r"^\s*(stop|tais toi|taisez vous|silence|arrete( de parler)?|chut|c'est bon|laisse tomber|annule)\s*$"):
        return ("dire", "")
    if ch(r"^\s*(que (sais|peux) tu faire|qu'est ce que tu (sais|peux) faire|aide( moi)?|tu sais faire quoi)\s*$"):
        return ("dire", AIDE)
    if ch(r"\bblague\b") and len(p.split()) < 9:
        return ("dire", random.choice(BLAGUES))
    if ch(r"^\s*(qui es tu|t'es qui|comment tu t'appelles|presente toi)\s*$"):
        return ("dire", "Je suis Jarvis, l'assistant de Volt OS. Je fonctionne sur votre PC, votre voix n'en sort pas.")
    if ch(r"\b(brief|briefing|debrief)\b|\bmoi mon (brieve?s?|breves?|brif|bref|brefs)\b|^\s*fais(?: moi)? (le|un) point(?: (sur|de) ma journee)?\s*$|^\s*(resume|raconte)(?: moi)? ma journee|^\s*(c'est quoi|quel est) (le|mon) programme|^\s*quoi de prevu|\bqu'est ce que j'ai (de )?prevu"): return ("brief", "")
    if ch(r"\b(je suis|suis je|on est|le pc est|mon pc est)\b.*\b(protege|en securite)\b|\b(bilan|etat|point|verifie)\b.*\bsecurite\b"): return ("protege", "")
    if ch(r"\bannule\b.*\brangement\b|\bremets?\b.*\btelechargements?\b.*\b(comme avant|en desordre)\b"): return ("deranger", "")
    if ch(r"\b(range|trie|classe|organise)r?\b.*\btelechargements?\b"): return ("ranger", "")
    if ch(r"^\s*(demonte|eclate|ouvre la piece|separe)\b(?!.*\b(disque|cle|usb)\b)"): return ("demonter", "")
    if ch(r"^\s*(remonte|rassemble|referme)\b(?! le (son|volume))"): return ("remonter", "")
    if mm := ch(r"^\s*(?:affiche|montre|fais voir|ouvre|visualise)r?\s+(?:moi )?(?:ma |mes |la |le |les |l'|une? )?(?:derniere )?pieces?\b\s*(?:3d\b)?\s*(?:de |du |d'|nommee |appelee )?(.*)$"): return ("piece", orig(mm))
    if mm := ch(r"^\s*(?:affiche|montre|fais voir|visualise)r?\s+(?:moi )?(?:ma |mon |mes |la |le |les |l'|une? )?(.+?)\s+(?:en )?(?:3d|trois d|trois dimensions)\s*$"): return ("piece", orig(mm))
    if mm := ch(r"^\s*(?:affiche|montre|fais voir)r?\s+(?:moi )?(?:la |le |l'|une? )?((?:verin|robot|pince|ventouse|tapis|perceuse|presse|laser|elevateur|convoyeur|magasin|aiguillage|butee|capteur|cellule|coffret|pupitre|balance|colonne|barriere)\b.*)$"): return ("piece", orig(mm))
    if (mm := ch(r"^\s*(?:affiche|montre|fais voir)r?\s+(?:moi )?(?:la |le |l'|une? )([a-z]+(?: [a-z]+){0,2})\s*$")) and not ch(r"\b(memoire|notes?|rappels?|heure|meteo|date)\b"):
        import pieces                # « vérin » mal entendu, « vrin », reste un vérin
        noms = {" ".join(plat(n).split()) for n in pieces.CATALOGUE.values()} | set(pieces.CATALOGUE)
        if proche := difflib.get_close_matches(" ".join(mm.group(1).split()), noms, 1, .75): return ("piece", proche[0])
    if ch(r"\b(montre|affiche|ouvre|voir)\b.*\b(ta|votre) memoire\b|\b(que|qu'est ce que) (tu|vous) (sais|savez|as retenu|avez retenu|retiens)\b.*\b(de|sur) moi\b"): return ("memoire", "")
    if mm := ch(r"^\s*(?:retiens|souviens toi|memorise|rappelle toi)\s+(?:bien )?(?:que |qu'|de |:)?\s*(.+)$"): return ("retenir", orig(mm))
    if mm := ch(r"^\s*oublie\s+(?:que |qu'|ce que (?:je t'ai|je) (?:dit|ai dit) (?:sur|de) )?(.+)$"): return ("oublier", orig(mm))
    if ch(r"\bobjectif\b.*\b(fait|fini|atteint|termine|rempli)\b|^\s*(j'ai )?(fini|atteint|rempli) mon objectif"): return ("objectif_fait", "")
    if mm := ch(r"^\s*(?:mon )?objectif(?: du jour| d'aujourd'hui| pour aujourd'hui)?\s*(?:c'est|est|sera|:)?\s*(?:de |d')?(.*)$"): return ("objectif", orig(mm))
    if ch(r"\bquel est mon objectif\b"): return ("objectif", "")
    if ch(r"\b(je suis|je travaille|j'etais|suis je|je bosse)\b.*\b(du|de l'|le|l'|d')\s?(matin|apres midi|equipe)\b.*\bsemaine|\bsemaine\b.*\b(je suis|je travaille|suis je|je bosse)\b.*\b(du|de l'|le|l'|d'|de quelle)\s?(matin|apres midi|equipe)\b"): return ("equipe", t)
    if (mm := ch(r"\b(parlons|parler|parle|discuter|discutons|cours|lecons?|apprends?|apprendre|entraine|entrainer|revis\w*|pratiquer|progresser|grammaire)\b.*\banglais\b(.*)$")) and len(p.split()) < 14 and not ch(r"\b(comment|pourquoi|traduis|dit on|on dit|ouvre|cherche|video)\b"):
        return ("anglais", ("révision " if mm.group(1).startswith("revis") else "leçon " if re.match("lecon|grammaire", mm.group(1)) else "") + orig(mm, 2))
    if ch(r"\bmodes? (jeux?|gaming|gamer)\b"): return ("mode_jeu", "non" if ch(r"\b(arrete|coupe|stop|quitte|enleve|desactive|fini)") else "oui")
    if ch(r"\b(grand ecran|en grand|plein ecran)\b"): return ("ecran", "grand")
    if ch(r"\b(petite fenetre|en petit|petit ecran|reduis toi)\b"): return ("ecran", "petit")
    if ch(r"\b(quels sont|lis|montre|liste)\b.*\b(mes |les )rappels\b|^\s*mes rappels\s*$"): return ("rappels", "")
    if mm := ch(r"^\s*(?:rappelle(?:r)?(?: moi)?|previens(?: moi)?|(?:mets|lance|demarre|fais|regle|met)\s+(?:moi )?(?:un )?(?:minuteur|compte a rebours|rappel|chrono(?:metre)?)|minuteur|reveille(?: moi)?)\b(.*)$"):
        return ("minuteur", orig(mm))
    if mm := ch(r"^\s*(?:note[rz]?|prends?(?: en)? note|ajoute (?:a|dans) (?:mes )?notes?)\s*(?:que |qu'|de |d'|:)?\s*(.+)$"):
        return ("note", orig(mm))
    if ch(r"\b(lis|lire|relis|quelles sont|montre)\b.*\bnotes\b"):
        return ("lire_notes", "")
    if ch(r"\b(son|volume|plus fort|moins fort)\b") and not ch(r"\b(luminosite|qui|pourquoi|comment|ouvre)\b"):
        n = _nombre(re.sub(r"\b(un|une)\b", " ", p))
        if ch(r"\b(coupe|muet|enleve|desactive)\b"): return ("son", "muet")
        if ch(r"\b(remets?|retablis?|reactive|active)\b") and n is None: return ("son", "retablir")
        if n is not None and not ch(r"\b(de|d')\s*\d+"): return ("son", str(n))
        if ch(r"\b(monte|augmente|plus)\b"): return ("son", "plus")
        if ch(r"\b(baisse|diminue|moins|descends?)\b"): return ("son", "moins")
    if ch(r"\bluminosite\b"):
        n = _nombre(re.sub(r"\b(un|une)\b", " ", p))
        if n is not None: return ("luminosite", str(n))
        if ch(r"\b(monte|augmente|plus)\b"): return ("luminosite", "plus")
        if ch(r"\b(baisse|diminue|moins|reduis)\b"): return ("luminosite", "moins")
    if ch(r"\bquel(?:le)?s? heures?\b|\bl'heure\s*$|^\s*heure\s*$"):
        return ("heure", "")
    if ch(r"\bquel jour (on est|sommes|est)|\bon est (quel jour|le combien)|\bquelle (est la )?date|\bla date\s*$"):
        return ("date", "")
    if ch(r"\bbatterie\b") and not ch(r"\b(pourquoi|comment|economi)"):
        return ("batterie", "")
    if ch(r"\b(pc|ordinateur|ordi|processeur)\b.*\b(travaille|chauffe|force|souffle|rame|surcharge|sollicite)|\b(qu est ce qui|qui|quoi)\b.*\b(ralentit|fait ramer|fait chauffer)\b|\bca (rame|chauffe)\b"):
        return ("sante", "")
    if ch(r"\b(etat|temperature|sante) (du|de l'|de mon) ?(pc|ordinateur|ordi|systeme|processeur)|\b(memoire|place|espace)\b.*\b(reste|libre|utilise)"):
        return ("etat", "")
    if ch(r"\bmeteo\b|\bquel temps\b|\bil (va )?(pleu|faire (beau|chaud|froid))|\bva t il pleuvoir"):
        mm = ch(r"\b(?:a|au|aux|sur|pour|en)\s+(?!demain|aujourd|ce soir)([a-z][a-z' ]+?)(?:\s+(?:demain|aujourd'hui|ce soir))?\s*$")
        return ("meteo", ((orig(mm) if mm else "") + (" demain" if ch(r"\bdemain\b") else "")).strip())
    if mm := ch(r"(?:cherche|recherche|mets?|lance|joue|trouve|regarde)r?\s+(?:moi )?(.+?)\s+(?:sur|dans) (?:you ?tube|youtube)"):
        return ("video", orig(mm))
    if mm := ch(r"^\s*(?:cherche|recherche|google)r?\s+(?:moi )?(?:sur (?:internet|le web|google|le net) )?(.+?)(?:\s+sur (?:internet|le web|google|le net))?\s*$"):
        return ("chercher", orig(mm))
    if ch(r"\b(impression|imprimante|imprime)\b") and ch(r"\b(ou en est|etat|avance|fini[et]?|termine[er]?|reste|combien|imprime|pourcentage)\b") and not ch(r"\b(document|page|papier|feuille)s?\b"):
        return ("imprimante", "")
    if ch(r"\b(lance|demarre|fais|envoie)\b.*\bcycle\b"): return ("machine", "cycle")
    if ch(r"\barret d'urgence\b|\b(arrete|stoppe)r? (la machine virtuelle|le verin|la production)\b"): return ("machine", "arret")
    if ch(r"\b(ou en est|etat de|combien de pieces|cadence)\b.*\b(machine|production|pieces?|cadence|verin|atelier)\b|\bcombien de pieces\b|\bquelle (est la )?cadence\b"): return ("machine", "etat")
    if ch(r"^\s*(sauvegarde[rz]?|fais (moi )?une (copie|sauvegarde))\b"): return ("sauvegarde", "")
    if ch(r"\bcapture (d'ecran|l'ecran|ecran)|\bscreenshot"):
        return ("capture", "")
    if ch(r"\b(musique|chanson|morceau|titre|piste)\b.*\b(suivant|prochain)|^\s*suivant"): return ("musique", "suivant")
    if ch(r"\b(musique|chanson|morceau|titre|piste)\b.*\bprecedent"): return ("musique", "precedent")
    if ch(r"^\s*(mets?( la musique)? (en )?pause|pause|reprends|(arrete|coupe|remets?|relance) la musique)"): return ("musique", "pause")
    if ch(r"\b(wifi|wi fi)\b"):
        if ch(r"\b(coupe|desactive|etein[st]|arrete|enleve)\b"): return ("wifi", "non")
        if ch(r"\b(active|allume|remets?|reactive)\b"): return ("wifi", "oui")
    if ch(r"\bverrouille"): return ("verrouiller", "")
    if ch(r"\ben veille\b"): return ("veille", "")
    if ch(r"^\s*(etein[st]?|arrete|coupe|ferme|eteindre)( toi)?( (le|l'|mon|ce) ?(pc|ordinateur|ordi|systeme))?\s*$") and ch(r"\b(etein[st]?|eteindre|pc|ordinateur|ordi|systeme)\b"):
        return ("eteindre", "")
    if ch(r"^\s*(redemarre|relance|reboot|redemarrer)( (le|l'|mon|ce) ?(pc|ordinateur|ordi|systeme))?\s*$"): return ("redemarrer", "")
    if ch(r"\b(mets?|mettre|fais)\b.*\b(a jour|mises? a jour)\b|^\s*mise a jour"): return ("maj", "")
    if mm := ch(r"(?:commande|outil)\s+(?:linux |kali )?([a-z0-9.+ ]+?)\s*$"):
        if ch(r"\b(explique|sert|c'est quoi|qu'est ce|que fait|comment)\b") and len(mm.group(1).split()) <= 2: return ("commande", orig(mm))
    if mm := ch(r"^\s*(?:combien (?:ca |sa )?(?:font|fait)|calcule|ca fait combien|c'est combien)\s+(.+)$"):
        r = calcul(mm.group(1))
        if r: return ("dire", r)
    if mm := ch(r"^\s*(?:ouvres?|lances?|demarres?|ouvrir|lancer|va sur|allumes?)\s+(.+)$"):
        return ("ouvrir", re.sub(r"(?i)^moi ", "", orig(mm)))
    return None


def executer(nom, valeur="", prevenir=None):
    if nom not in ACTIONS:
        return "Je ne sais pas faire ça."
    valeur = str(valeur or "")[:300].replace("\n", " ")
    try:
        return minuteur(valeur, prevenir) if nom == "minuteur" else globals()[nom](valeur)
    except Exception as e:  # une action ratée ne doit jamais arrêter Jarvis
        return f"Ça n'a pas marché : {type(e).__name__}."
