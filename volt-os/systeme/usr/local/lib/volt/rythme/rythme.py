"""Le rythme 2x8 : d'après l'équipe de la semaine, l'heure du coucher et du lever. La lumière, le silence et le rappel suivent.
Rien ne tourne tant que l'utilisateur ne l'a pas allumé : ensuite, une petite vérification toutes les 5 minutes."""
import datetime as D, json, os, subprocess, sys
sys.path.insert(0, "/usr/local/lib/volt/jarvis")
import reglages

F = os.path.expanduser("~/.config/volt/rythme.json")
ETAT = os.path.expanduser("~/.cache/volt-rythme.json")
DEFAUT = {"actif": False, "matin": ["05:00", "13:00"], "apres-midi": ["13:00", "21:00"], "avant": 60, "apres": 150, "sommeil": 450, "libre": "23:30", "lumiere": True, "silence": True, "rappel": True, "chaleur": 3400}
J = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]


def charger():
    try:
        with open(F, encoding="utf-8") as f:
            d = json.load(f)
    except (OSError, ValueError):
        d = {}
    return {**DEFAUT, **{k: v for k, v in d.items() if k in DEFAUT}}


def garder(r):
    os.makedirs(os.path.dirname(F), exist_ok=True)
    with open(F + ".tmp", "w", encoding="utf-8") as f:
        json.dump(r, f, ensure_ascii=False, indent=1)
    os.replace(F + ".tmp", F)


def equipe_de(jour):
    """La même règle que Jarvis : un lundi de référence, puis une semaine sur deux."""
    try:
        lundi, e = reglages.lire("equipe").split()
        n = (jour - D.timedelta(jour.weekday()) - D.date.fromisoformat(lundi)).days // 7
    except (ValueError, AttributeError):
        return None
    return e if n % 2 == 0 else "apres-midi" if e == "matin" else "matin"


def heure(jour, t):
    h, m = map(int, t.split(":"))
    return D.datetime.combine(jour, D.time(h, m))


def nuit(soir, r):
    """La nuit qui commence le soir du jour donné : (coucher, lever, pourquoi)."""
    dm = D.timedelta(minutes=1)
    demain = soir + D.timedelta(1)
    a = equipe_de(soir) if soir.weekday() < 5 else None
    b = equipe_de(demain) if demain.weekday() < 5 else None
    fin = heure(soir, r["apres-midi"][1])
    if fin <= heure(soir, r["apres-midi"][0]):        # une équipe qui finit après minuit
        fin += D.timedelta(1)
    if b == "matin":
        lever = heure(demain, r["matin"][0]) - r["avant"] * dm
        coucher = lever - r["sommeil"] * dm
        if a == "apres-midi":                         # ne peut pas arriver une semaine sur deux, mais les horaires peuvent changer
            coucher = max(coucher, fin + 60 * dm)
        return coucher, lever, "travail"
    if a == "apres-midi":
        coucher = fin + r["apres"] * dm
        return coucher, coucher + r["sommeil"] * dm, "apres"
    coucher = heure(soir, r["libre"])
    if coucher.hour < 12:
        coucher += D.timedelta(1)
    return coucher, coucher + r["sommeil"] * dm, "libre"


def etat(n, r):
    """Ce qui doit se passer à l'instant n : (lumière 0 à 1, silence, rappel, nuit)."""
    for s in (n.date() - D.timedelta(1), n.date()):
        c, l, q = nuit(s, r)
        if c - D.timedelta(hours=2) <= n < l:
            k = min(1., (n - c + D.timedelta(hours=2)).total_seconds() / 3600)
            return k, n >= c - D.timedelta(minutes=30), q == "travail" and c - D.timedelta(minutes=45) <= n < c, (c, l, q)
    return 0., False, False, None


def dire(d):
    return f"{d.hour} h" + (f" {d.minute:02}" if d.minute else "")


def x(*a):
    try:
        return subprocess.run(a, capture_output=True, text=True, timeout=15)
    except (OSError, subprocess.TimeoutExpired):
        return None


def appliquer(n=None, r=None):
    r, n = r or charger(), n or D.datetime.now()
    try:
        with open(ETAT) as f:
            av = json.load(f)
    except (OSError, ValueError):
        av = {}
    k, silence, rappel, nu = etat(n, r) if r["actif"] and equipe_de(n.date()) else (0., False, False, None)
    jeu = os.path.exists(os.path.expanduser("~/.config/volt/jeu"))
    temp = int(round((6500 - (6500 - r["chaleur"]) * k) / 100) * 100) if r["lumiere"] and not jeu else 6500
    if temp < 6500:
        x("redshift", "-P", "-O", str(temp))
    elif av.get("temp", 6500) < 6500:
        x("redshift", "-x")
    silence = silence and r["silence"]
    if silence != av.get("silence", False) and not jeu:
        if silence:                                   # s'il avait déjà coupé les notifications, on ne les rallumera pas
            q = x("xfconf-query", "-c", "xfce4-notifyd", "-p", "/do-not-disturb")
            av["deja"] = bool(q and q.stdout.strip() == "true")
        if not av.get("deja"):
            x("xfconf-query", "-c", "xfce4-notifyd", "-p", "/do-not-disturb", "-n", "-t", "bool", "-s", "true" if silence else "false")
    elif jeu:
        silence = av.get("silence", False)
    jour = str(nu[0].date()) if nu else ""
    if rappel and r["rappel"] and av.get("rappel") != jour:
        s = divmod(r["sommeil"], 60)
        x("notify-send", "-i", "volt-rythme", "-t", "20000", "Bientôt l'heure de dormir", f"Demain, tu te lèves à {dire(nu[1])}. Pour dormir {s[0]} h" + (f" {s[1]:02}" if s[1] else "") + f", couche-toi vers {dire(nu[0])}.")
        av["rappel"] = jour
    av.update(temp=temp, silence=silence)
    os.makedirs(os.path.dirname(ETAT), exist_ok=True)
    with open(ETAT, "w") as f:
        json.dump(av, f)
    return temp, silence, rappel


def activer(oui):
    r = charger()
    r["actif"] = oui
    garder(r)
    x("systemctl", "--user", "import-environment", "DISPLAY", "XAUTHORITY")
    x("systemctl", "--user", "daemon-reload")
    x("systemctl", "--user", *(("enable", "--now") if oui else ("disable", "--now")), "volt-rythme.timer")
    appliquer(r=r)
