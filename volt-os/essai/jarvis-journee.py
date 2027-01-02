"""Ce que Jarvis comprend et fait sans voix ni modèle de langage : phrases, rappels, équipes, mémoire, rangement, pièces, et l'accès au grand écran."""
import datetime, http.client, json, os, sys, tempfile, threading, time
os.environ["HOME"] = tempfile.mkdtemp(); os.environ.pop("XDG_CONFIG_HOME", None)
ICI = os.path.dirname(os.path.abspath(__file__)); L = os.path.join(ICI, "../systeme/usr/local/lib/volt/jarvis"); sys.path.insert(0, L if os.path.isdir(L) else "/usr/local/lib/volt/jarvis"); sys.dont_write_bytecode = True
import actions, ecran, journee, memoire, pieces, rangement, reglages
rate = 0
def ok(nom, vrai, detail=""):
    global rate; rate += not vrai; print("OK     " if vrai else "RATÉ   ", nom, "" if vrai else detail)

P = {"Fais-moi mon brief": ("brief", ""), "C'est moi mon briève": ("brief", ""), "Fais le point": ("brief", ""), "Jarvis, je suis protégé ?": ("protege", ""), "Range mes téléchargements": ("ranger", ""), "Annule le rangement": ("deranger", ""), "Affiche ma pièce": ("piece", ""),
     "Affiche la pièce support moteur": ("piece", "support moteur"), "Montre-moi le vérin": ("piece", "vérin"), "Montre-moi le VRIN": ("piece", "verin"), "Affiche la caméra": ("piece", "camera"), "Montre-moi la lune": None, "Démonte-la": ("demonter", ""), "Remonte-la": ("remonter", ""), "Montre ta mémoire": ("memoire", ""),
     "Retiens que mon chien s'appelle Max": ("retenir", "mon chien s'appelle Max"), "Oublie mon chien": ("oublier", "mon chien"), "Mon objectif du jour est de finir l'exercice 3": ("objectif", "finir l'exercice 3"), "Objectif atteint": ("objectif_fait", ""),
     "Cette semaine, je suis du matin": ("equipe", "Cette semaine, je suis du matin"), "Passe en grand écran": ("ecran", "grand"), "Mets-toi en petit": ("ecran", "petit"), "Monte le son": ("son", "plus"), "Jarvis, monte le sang.": ("son", "plus"), "Ouvres Firefox": ("ouvrir", "Firefox"), "Remets le son": ("son", "retablir"), "Ouvre Steam": ("ouvrir", "Steam"),
     "Montre mes notes": ("lire_notes", ""), "Quelle heure est-il ?": ("heure", ""), "Annule": ("dire", ""), "Note que je dois acheter du café": ("note", "je dois acheter du café"), "Rappelle-moi dans 10 minutes de sortir le plat": ("minuteur", "dans 10 minutes de sortir le plat"),
     "Mets à jour le système": ("maj", ""), "Ouvre FL Studio": ("ouvrir", "FL Studio"), "Le PC chauffe ?": ("sante", ""), "Lance un cycle": ("machine", "cycle"), "Éteins le PC": ("eteindre", ""), "Mode jeu": ("mode_jeu", "oui"), "Arrête le mode jeu": ("mode_jeu", "non"), "Parlons anglais": ("anglais", ""), "On peut parler anglais au restaurant ?": ("anglais", "au restaurant"), "Fais-moi une leçon d'anglais": ("anglais", "leçon "), "Apprends-moi l'anglais": ("anglais", ""), "Révisons mon anglais": ("anglais", "révision "), "Comment on dit vérin en anglais ?": None, "Pourquoi le ciel est bleu ?": None, "Explique-moi le grafcet": None}
for q, a in P.items(): ok(f"« {q} »", actions.comprendre(q) == a, actions.comprendre(q))

n = datetime.datetime(2027, 1, 1, 15, 10)   # un vendredi
for q, a in {"demain à 8 heures d'appeler": "02 08:00", "mardi à 14 h 30 de passer": "05 14:30", "à 18 heures": "01 18:00", "à 9h de partir": "02 09:00", "ce soir à 8 heures": "01 20:00", "vendredi à 10 heures": "08 10:00", "à midi et demie": "02 12:30", "à huit heures du soir": "01 20:00", "à 7 heures et quart": "02 07:15", "après-demain à 14h": "03 14:00", "dans 2 heures": None}.items():
    r = journee.moment(actions.plat(q), n); ok(f"moment « {q} »", (r and r[0].strftime("%d %H:%M")) == a, r)
r = journee.moment(actions.plat("demain à 8 heures"), datetime.datetime(2027, 1, 2, 0, 30)); ok("à 0 h 30, « demain à 8 heures » est le matin qui vient", r[0].strftime("%d %H:%M") == "02 08:00", r)
dits = []; journee.prevenir = dits.append; actions.reussi = lambda *a: True
ok("minuteur", actions.executer("minuteur", "1 seconde, le thé") == "C'est noté, dans 1 seconde : le thé."); actions.executer("minuteur", "mardi à 14 h 30 de passer au garage"); actions.executer("minuteur", "mardi à 14 h 30 de passer au garage"); time.sleep(1.6)
ok("le rappel sonne une fois, puis s'efface", dits == ["Rappel : le thé."] and len(journee.rappels()) == 1, (dits, journee.rappels()))
memoire.ecrire("rappels.json", [{"t": time.time() - 60, "v": "arroser"}] + journee.rappels()); ok("un rappel manqué est signalé au retour", journee.reprendre() == ["arroser"] and len(journee.rappels()) == 1)
actions.executer("equipe", "cette semaine je suis du matin"); d = datetime.date.today(); ok("les équipes alternent", [journee.equipe_de(d + datetime.timedelta(7 * k)) for k in range(3)] == ["matin", "apres-midi", "matin"])
actions.executer("objectif", "finir l'exercice 3"); ok("brief", "finir l'exercice 3" in actions.executer("brief"), actions.executer("brief"))
ok("un mot de passe n'entre pas en mémoire", "KeePassXC" in actions.executer("retenir", "mon mot de passe est 1234") and not memoire.faits())
actions.executer("retenir", "mon chien s'appelle Max"); ok("retenir puis oublier", len(memoire.faits()) == 1 and actions.executer("oublier", "mon chien") == "C'est oublié." and not memoire.faits())
memoire.noter("Bonjour", "Bonjour"); ok("sans accord, aucun échange n'est gardé", not memoire.tout()["echanges"]); reglages.ecrire("souvenirs", True); memoire.noter("Ouvre Steam", "C'est ouvert.", "ouvrir"); ok("avec accord, l'échange est gardé", memoire.tout()["echanges"][0]["s"] == "Applis")
ok("fichier lisible par l'utilisateur seul", os.stat(os.path.join(memoire.DOSSIER, "echanges.json")).st_mode & 0o077 == 0)

T = tempfile.mkdtemp(); rangement.dossier = lambda: T
for f in ("a.jpg", "b.PDF", "c.stl", "d.deb", "sans", "x.part", "x", ".cache"): open(f"{T}/{f}", "w").write(f); os.utime(f"{T}/{f}", (1, 1))
os.makedirs(f"{T}/Images"); open(f"{T}/Images/a.jpg", "w").write("déjà là"); os.makedirs(f"{T}/mon dossier")
voir = lambda: sorted(os.path.relpath(os.path.join(a, x), T) for a, _, c in os.walk(T) for x in c); avant = voir(); r = actions.executer("ranger")
ok("rangement", r.startswith("4 fichiers rangés") and voir() == sorted([".cache", "Documents/b.PDF", "Images/a (2).jpg", "Images/a.jpg", "Logiciels/d.deb", "Pièces 3D/c.stl", "sans", "x", "x.part"]), (r, voir()))
ok("tout revient comme avant", "4 fichiers remis" in actions.executer("deranger") and voir() == avant and open(f"{T}/Images/a.jpg").read() == "déjà là", voir())

# Le grand écran : seule notre fenêtre peut parler à Jarvis
a = ecran.Essai(); u = a.ecran.servir(); port = a.ecran.serveur.server_port
def demande(m, c, corps=None, hote=None, jeton=None):
    h = http.client.HTTPConnection("127.0.0.1", port, timeout=5); h.putrequest(m, c, skip_host=True); h.putheader("Host", hote or f"127.0.0.1:{port}")
    if jeton: h.putheader("X-Jeton", jeton)
    b = json.dumps(corps).encode() if corps is not None else b""; h.putheader("Content-Length", str(len(b))); h.endheaders(b); return h.getresponse().status
J = a.ecran.jeton
ok("avec le jeton, l'écran répond", demande("GET", "/api/debut", jeton=J) == 200); ok("sans jeton : refusé", demande("GET", "/api/debut") == 403 and demande("POST", "/api/dire", {"v": "éteins le PC"}) == 403 and demande("GET", "/flux") == 403 and demande("GET", "/piece") == 403)
ok("faux jeton : refusé", demande("POST", "/api/dire", {"v": "x"}, jeton="é".encode().decode("latin-1") + "a") == 403); ok("autre nom de site : refusé", demande("GET", "/index.html", hote="exemple.fr") == 403 and demande("GET", "/api/debut", hote=f"localhost:{port}", jeton=J) == 403)
ok("pas de sortie du dossier", demande("GET", "/../ecran.py") == 404 and demande("GET", "/%2e%2e/ecran.py") == 404); ok("réglage inconnu : refusé", demande("POST", "/api/reglage", {"cle": "modele", "v": True}, jeton=J) == 400)
try: pieces.contenu("f:/etc/passwd"); ok("fichier hors liste : refusé", False)
except KeyError: ok("fichier hors liste : refusé", True)
print("TOUT EST BON" if not rate else f"{rate} ratés"); sys.exit(bool(rate))
