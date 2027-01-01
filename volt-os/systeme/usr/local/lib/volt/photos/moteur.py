"""Transfert des photos iCloud vers un téléphone Android, sans fenêtre : prévient par « dire(evenement, **infos) ».

icloudpd télécharge dans un dossier de passage ; chaque fichier est copié par câble, vérifié sur le téléphone, puis
vidé sur le PC. Il reste un fichier creux de même taille (0 octet sur le disque) : icloudpd sait ainsi qu'il est déjà pris.
Rien n'est jamais supprimé d'iCloud. Le mot de passe reste en mémoire, il n'est écrit nulle part."""
import collections, fcntl, glob, json, os, pty, queue, re, select, shlex, shutil, signal, subprocess, termios, threading, time, traceback

VERSION = "1.37.1"  # icloudpd
BASE = os.path.expanduser("~/.local/share/volt-photos")
OUTIL, SESSION, TRANSIT, LOT, COPIES, JOURNAL = (os.path.join(BASE, n) for n in ("outil", "session", "transit", "lot", "copies.jsonl", "journal.txt"))
ALBUM = "/sdcard/Pictures/iCloud-"  # + année. Pas dans DCIM, que Google Photos peut envoyer tout seul
GO = 1 << 30
RESERVE = float(os.environ.get("VOLT_RESERVE", 8)) * GO  # à garder libre sur le PC
AVANCE = float(os.environ.get("VOLT_AVANCE", 20)) * GO   # téléchargé mais pas encore copié, au plus
SILENCE = float(os.environ.get("VOLT_SILENCE", 600))  # secondes sans aucune nouvelle d'iCloud avant de relancer
ATTENTES = [int(x) for x in os.environ.get("VOLT_ATTENTES", "30,60,120,300,600").split(",")]
WEB = ("Apple bloque l'accès aux photos. Sur ton iPhone ou ton iPad : Réglages, ton nom, iCloud. Active « Accéder aux données iCloud "
       "sur le Web » et désactive « Protection avancée des données ». Puis réessaie.")

# Une photo précise n'a pas pu être prise (les autres lignes ERROR d'icloudpd ne concernent pas une photo, ou sont retentées aussitôt)
IDENTIFIANT = re.compile(r"_[A-Za-z0-9_-]{7}(?=(_HEVC)?(-adjusted)?\.[^.]+$)")  # ajouté par icloudpd : deux photos peuvent avoir le même nom
ECHEC = re.compile(r" ERROR +(Could not (connect to iCloud to )?download|Could not find URL|Could not create|Connection lost while|Got .* from byte|.*(size does not exist for|but iCloud says it has))")


class Telephone:
    """Le téléphone branché, par adb."""
    def __init__(self):
        self.etat, self.serie, self.nom = "absent", None, "ton téléphone"

    def _adb(self, *a, delai=60):
        return subprocess.run(["adb", *a], stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, errors="replace", timeout=delai)

    def regarder(self):
        try:
            lignes = [l.split(None, 1) for l in self._adb("devices", delai=20).stdout.splitlines()[1:] if l.strip() and not l.startswith("*")]
        except (OSError, subprocess.TimeoutExpired):
            lignes = []
        etats = {s: e.strip() for s, e in (l for l in lignes if len(l) == 2)}
        prets = [s for s, e in etats.items() if e.split()[0] == "device"]
        if prets:
            if self.serie != prets[0] or self.etat != "pret":
                self.serie = prets[0]
                self.nom = self.shell("getprop ro.product.model").strip() or "téléphone"
            self.etat = "pret"
        else:
            e = " ".join(etats.values())
            self.etat = "autoriser" if "unauthorized" in e or "authorizing" in e else "droits" if "no permissions" in e else "absent"
        return self.etat

    def shell(self, commande, delai=60):
        try:
            return self._adb("-s", self.serie or "", "shell", commande, delai=delai).stdout.replace("\r", "")
        except (OSError, subprocess.TimeoutExpired):
            return ""

    def libre(self):
        try:
            return int(self.shell("df -k /sdcard").strip().splitlines()[-1].split()[-3]) * 1024
        except (ValueError, IndexError):
            return None

    def copier(self, fichiers, dossier, delai):
        """Copie, puis renvoie {nom: taille} tel que le téléphone le voit."""
        self.shell(f"mkdir -p {shlex.quote(dossier)}")
        try:
            self._adb("-s", self.serie, "push", *fichiers, dossier + "/", delai=delai)
        except (OSError, subprocess.TimeoutExpired):
            pass
        return self.tailles([dossier + "/" + os.path.basename(f) for f in fichiers])

    def tailles(self, chemins):
        vu = {}
        for i in range(0, len(chemins), 200):
            for l in self.shell("stat -c '%s %n' " + " ".join(map(shlex.quote, chemins[i:i + 200])) + " 2>/dev/null").splitlines():
                t, _, n = l.partition(" ")
                if t.isdigit():
                    vu[n] = int(t)
        return vu

    def galerie(self):
        self.shell("content call --method scan_volume --uri content://media --arg external_primary", delai=600)


class Moteur:
    def __init__(self, dire):
        self.dire, self.tel = dire, Telephone()
        self.arret, self.actif, self.ferme = False, False, False
        self.reponses = queue.Queue()
        self.mdp, self.verrou = None, threading.Lock()
        self.total, self.cette_fois, self.en_attente, self.copie = 0, {}, 0, None
        self._lire_copies()
        threading.Thread(target=self._veiller, daemon=True).start()

    # --- Ce qui est déjà copié
    def _lire_copies(self):
        self.copies = {}
        try:
            for l in open(COPIES, encoding="utf-8"):
                try:
                    n, t, c = json.loads(l)
                    self.copies[n] = (t, c)
                except ValueError:
                    pass  # dernière ligne coupée
        except OSError:
            pass
        self.noms = {c.lower() for _, c in self.copies.values()}
        for n, (t, _) in self.copies.items():  # arrêt au mauvais moment : le fichier creux doit avoir la bonne taille
            f = os.path.join(TRANSIT, n)
            try:
                s = os.stat(f)
                if s.st_size != t or s.st_blocks * 512 > 65536:
                    self._creuser(f, t)
            except FileNotFoundError:
                os.makedirs(os.path.dirname(f), exist_ok=True)
                open(f, "wb").close()
                self._creuser(f, t)

    def _creuser(self, f, taille):
        s = os.stat(f)
        os.truncate(f, 0)
        os.truncate(f, taille)
        os.utime(f, ns=(s.st_atime_ns, s.st_mtime_ns))

    def _chemin(self, rel):
        """Où le ranger sur le téléphone : sous son nom d'origine, sauf s'il est déjà pris (Android ne distingue pas IMG et img)."""
        d, n = ALBUM + (os.path.dirname(rel).replace("/", "-") or "sans-date") + "/", os.path.basename(rel)
        simple = IDENTIFIANT.sub("", n)
        return d + (n if (d + simple).lower() in self.noms else simple)

    def _noter(self, rel, taille, chemin):
        with open(COPIES, "a", encoding="utf-8") as j:
            j.write(json.dumps([rel, taille, chemin], ensure_ascii=False) + "\n")
            j.flush()
            os.fsync(j.fileno())
        self._creuser(os.path.join(TRANSIT, rel), taille)
        self.copies[rel] = self.cette_fois[rel] = (taille, chemin)

    def photos(self):
        """Nombre de photos et vidéos copiées (la petite vidéo d'une Live Photo ne compte pas)."""
        return len({re.sub(r"_HEVC$", "", os.path.splitext(n)[0]) for n in self.copies})

    # --- Commandes de la fenêtre
    def demarrer(self, mail, mdp=None, live=False):
        if self.actif:
            return
        self.mail, self.mdp, self.live = mail, mdp, live
        self.arret, self.actif, self.cette_fois, self.recus = False, True, {}, 0
        while not self.reponses.empty():
            self.reponses.get()
        threading.Thread(target=self._tout, daemon=True).start()

    def repondre(self, texte):
        self.reponses.put(texte)

    def arreter(self):
        self.arret = True

    def session(self):
        return os.path.isdir(SESSION) and bool(os.listdir(SESSION))

    def oublier(self):
        self.mdp = None
        shutil.rmtree(SESSION, ignore_errors=True)

    # --- Téléphone : surveillance et copie
    def _veiller(self):
        avant = None
        while not self.ferme:
            self.tel.regarder()
            libre = self.tel.libre() if self.tel.etat == "pret" else None
            m = (self.tel.etat, self.tel.nom, libre and round(libre / GO))
            if m != avant:
                avant = m
                self.dire("telephone", etat=self.tel.etat, nom=self.tel.nom, libre=libre)
            time.sleep(2 if self.tel.etat != "pret" else 5)

    def _a_copier(self, tous=False):
        """Fichiers pas encore sur le téléphone. Sauf si « tous » : ceux qu'icloudpd a fini d'écrire depuis 2 secondes."""
        l, t = [], time.time()
        for dossier, sous, noms in os.walk(TRANSIT):
            for n in noms:
                f = os.path.join(dossier, n)
                rel = os.path.relpath(f, TRANSIT)
                if n.endswith(".part") or n.startswith(".") or rel in self.copies:
                    continue
                try:
                    s = os.stat(f)
                except FileNotFoundError:
                    continue
                if (tous or t - s.st_ctime > 2) and s.st_size:
                    l.append((rel, s.st_size))
        self.en_attente = sum(x[1] for x in l)
        return sorted(l)

    def recu(self):
        """Octets déjà reçus du fichier en cours de téléchargement : une grosse vidéo peut durer plusieurs minutes."""
        plus_recent = (0, 0)
        for dossier in glob.glob(TRANSIT + "/*/"):
            for e in os.scandir(dossier):
                if e.name.endswith(".part"):
                    try:
                        s = e.stat()
                        plus_recent = max(plus_recent, (s.st_mtime, s.st_size))
                    except FileNotFoundError:
                        pass
        return plus_recent[1] if time.time() - plus_recent[0] < 90 else 0

    def _copier(self, fin):
        while not self.arret:
            try:
                return self._copier_tout(fin)
            except Exception:
                self._ecrire(traceback.format_exc())
                self.dire("etape", texte="Petit problème pendant la copie, je recommence…")
                self._dormir(5)

    def _copier_tout(self, fin):
        galerie, rate = time.time(), 0
        while not self.arret:
            l = self._a_copier()
            if not l:
                if fin.is_set():
                    break
                time.sleep(1 + len(self.copies) / 10000)
                continue
            if self.tel.etat != "pret":
                time.sleep(1)
                continue
            an, lot, octets = os.path.dirname(l[0][0]), [], 0
            for rel, t in l:
                if os.path.dirname(rel) == an and len(lot) < 25 and (not lot or octets + t < GO):
                    lot.append((rel, t))
                    octets += t
            libre = self.tel.libre()
            if libre is not None and libre < octets + GO:
                self.dire("plein", nom=self.tel.nom)
                self._dormir(20)
                continue
            for f in os.listdir(LOT):
                os.remove(os.path.join(LOT, f))
            envoi = {}
            for rel, t in lot:  # un second nom pour le même fichier, sans rien recopier sur le PC
                c = self._chemin(rel)
                self.noms.add(c.lower())
                os.link(os.path.join(TRANSIT, rel), os.path.join(LOT, os.path.basename(c)))
                envoi[c] = (rel, t)
            self.dire("copie", nom=os.path.basename(c), annee=an)
            self.copie = octets
            vu = self.tel.copier([os.path.join(LOT, os.path.basename(c)) for c in envoi], os.path.dirname(c), 120 + octets / 2e6)
            self.copie = None
            bons = [(rel, t, c) for c, (rel, t) in envoi.items() if vu.get(c) == t]
            for b in bons:
                self._noter(*b)
            self.noms -= {c.lower() for c in envoi} - {b[2].lower() for b in bons}
            if bons:
                rate = 0
                self.dire("avance", photos=self.photos(), total=self.total)
            else:  # câble débranché, ou refus du téléphone
                rate += 1
                self.tel.regarder()
                if rate >= 5 and self.tel.etat == "pret":
                    self.dire("copie_refusee", nom=self.tel.nom)
                self._dormir(min(5 * rate, 30))
            if time.time() - galerie > 600:
                galerie = time.time()
                self.tel.galerie()

    def _dormir(self, s):
        fin = time.time() + s
        while time.time() < fin and not self.arret:
            time.sleep(.5)

    # --- iCloud
    def _installer(self):
        try:
            v = subprocess.run([OUTIL + "/bin/icloudpd", "--version"], capture_output=True, text=True).stdout
        except OSError:
            v = ""
        if VERSION in v:
            return True
        self.dire("etape", texte="Première fois : je prépare l'outil (1 minute)…")
        for c in (["/usr/bin/python3", "-m", "venv", "--clear", OUTIL],
                  [OUTIL + "/bin/pip", "install", "-q", "--disable-pip-version-check", "--only-binary", ":all:", f"icloudpd=={VERSION}"]):
            r = subprocess.run(c, capture_output=True, text=True)
            if r.returncode:
                self._ecrire(r.stdout + r.stderr)
                return False
        return True

    def _ecrire(self, texte):
        with open(JOURNAL, "a", encoding="utf-8") as j:
            j.write(texte.replace(self.mail, "(compte)").rstrip() + "\n")

    def _tout(self):
        fin, copie = threading.Event(), threading.Thread()
        try:
            os.umask(0o077)
            for d in (BASE, SESSION, TRANSIT, LOT):
                os.makedirs(d, mode=0o700, exist_ok=True)
            open(JOURNAL, "w").close()
            if self._installer():
                copie = threading.Thread(target=self._copier, args=(fin,), daemon=True)
                copie.start()
                r, i = self._enchainer()
            else:
                r, i = "erreur", {"texte": "L'outil n'a pas pu s'installer. Vérifie Internet, puis réessaie."}
        except Exception as e:  # jamais de blocage sans message
            self._ecrire(traceback.format_exc())
            r, i = "erreur", {"texte": f"Problème imprévu : {e}"}
        if r != "fini":
            self.arret = True
            copie.is_alive() and self.dire("etape", texte="J'arrête après les photos en cours…")
        fin.set()
        copie.is_alive() and copie.join()
        if r == "fini":
            self.tel.galerie()
            self.oublier()
        self.arret, self.actif, self.mdp = True, False, None
        self.dire(r, **i)

    def _enchainer(self):
        """Une passe par photothèque (la tienne, puis les partagées), reprise tant qu'il manque quelque chose."""
        essais, totaux, ignorer, illisibles = 0, {}, set(), set()
        a_faire, connues, erreurs, passes = ["PrimarySync"], None, {}, 1
        while not self.arret:
            if not a_faire:
                while self._a_copier(tous=True) and not self.arret:
                    self.dire("etape", texte="Tout est téléchargé, je termine la copie…" if self.tel.etat == "pret" else "Branche ton téléphone pour terminer la copie.")
                    self._dormir(2)
                perdus = None if self.arret else self._verifier()
                if perdus is None:
                    self._dormir(2)
                    continue
                if (perdus or any(erreurs.values())) and passes < 3:
                    self.dire("etape", texte="Je reprends les photos qui manquent…")
                    self._dormir(ATTENTES[0])
                    passes, a_faire = passes + 1, list(connues)
                    continue
                return "fini", dict(photos=self.photos(), total=self.total, nouvelles=len(self.cette_fois), manque=max(perdus, sum(map(len, erreurs.values()))), partagee=bool(illisibles), classement="PrimarySync" in ignorer)
            if shutil.disk_usage(TRANSIT).free < RESERVE and not self._a_copier(tous=True):
                return "erreur", dict(texte=f"Le PC n'a presque plus de place : libère au moins {RESERVE / GO:.0f} Go, puis réessaie.")
            if a_faire[0] == "liste":
                r, i = self._passe(["--list-libraries"], lambda t: None)
            else:
                def compter(t):
                    totaux[a_faire[0]] = t
                    self.total = sum(totaux.values())
                r, i = self._passe(["--library", a_faire[0]] + ["--ignore-indexing-state"] * (a_faire[0] in ignorer), compter)
            partagee = a_faire[0] == "liste" or a_faire[0].startswith("SharedSync-")
            if r == "classement" and a_faire[0] not in ignorer:  # souvent, Apple le dit alors que tout est lisible : on lit quand même
                ignorer.add(a_faire[0])
                self.dire("etape", texte="Apple range encore ta photothèque, je continue quand même…")
                continue
            if partagee and (r == "classement" or r == "refus" or r == "attendre" and essais >= 2):  # ne bloque pas le reste
                illisibles.add(a_faire[0])
                totaux.pop(a_faire[0], None)
                self.total = sum(totaux.values())
                r, i = "fini", [] if a_faire[0] == "liste" else set()
            if r == "classement":
                r = "attendre"
            if r == "fini":
                essais = 0
                if a_faire[0] == "liste":
                    connues = ["PrimarySync"] + i
                    a_faire = i
                else:
                    erreurs[a_faire.pop(0)] = i
                    if connues is None:
                        a_faire = ["liste"]
            elif r == "place":  # assez d'avance : on attend que la copie suive
                while self.en_attente > AVANCE / 10 and not self.arret:
                    self.dire("etape", texte="J'attends que la copie sur le téléphone avance…" if self.tel.etat == "pret" else "Branche ton téléphone pour continuer.")
                    self._dormir(3)
                    self._a_copier()
                essais = 0
            elif r == "refus":
                return "erreur", dict(texte=i)
            elif r == "attendre":
                if essais >= 40:
                    return "erreur", dict(texte="Ça ne passe toujours pas. Vérifie Internet et réessaie plus tard : rien n'est perdu.")
                s = ATTENTES[-1] if "Apple" in i else ATTENTES[min(essais, len(ATTENTES) - 1)]
                essais = 1 if self.recus else essais + 1  # il avançait avant la coupure
                self.dire("etape", texte=f"{i} Je réessaie tout seul dans {max(1, round(s / 60))} min.")
                self._dormir(s)
        return "arrete", {}

    def _verifier(self):
        """Relit sur le téléphone tout ce qui a été copié cette fois. Ce qui manque sera repris. None : pas de téléphone."""
        self.dire("etape", texte="Dernière vérification sur le téléphone…")
        attendu = {c: (r, t) for r, (t, c) in self.cette_fois.items()}
        vu = self.tel.tailles(list(attendu))
        if self.tel.regarder() != "pret":
            return None
        perdus = [r for c, (r, t) in attendu.items() if vu.get(c) != t]
        if perdus:
            for r in perdus:
                self.noms.discard(self.copies.pop(r)[1].lower())
                self.cette_fois.pop(r)
                os.path.exists(os.path.join(TRANSIT, r)) and os.remove(os.path.join(TRANSIT, r))
            with open(COPIES + ".n", "w", encoding="utf-8") as j:
                j.writelines(json.dumps([r, t, c], ensure_ascii=False) + "\n" for r, (t, c) in self.copies.items())
            os.replace(COPIES + ".n", COPIES)
        return len(perdus)

    def _demander(self, p, quoi, **i):
        self.dire("question", quoi=quoi, **i)
        while not self.arret and p.poll() is None:
            try:
                return self.reponses.get(timeout=.5)
            except queue.Empty:
                pass
        return None

    def _passe(self, options, compter):
        """Lance icloudpd une fois. Renvoie fini (+ photos en échec, ou photothèques partagées), place, classement, attendre, refus (+ texte) ou arret."""
        self.dire("etape", texte="Connexion à iCloud…")
        commande = ["setsid", "-c", OUTIL + "/bin/icloudpd", "--password-provider", "console", "--log-level", "info", "--no-progress-bar",
                    "--cookie-directory", SESSION, "--directory", TRANSIT, "--folder-structure", "{:%Y}", "--size", "adjusted", "--file-match-policy", "name-id7"]
        commande += ([] if self.live else ["--skip-live-photos"]) + options + ["--username", self.mail]
        maitre, esclave = pty.openpty()
        r = termios.tcgetattr(esclave)
        r[3] &= ~termios.ECHO  # les réponses ne doivent pas revenir dans le journal
        termios.tcsetattr(esclave, termios.TCSANOW, r)
        fcntl.ioctl(esclave, termios.TIOCSWINSZ, b"\x32\x00\x2c\x01\x00\x00\x00\x00")  # lignes larges
        p = subprocess.Popen(commande, stdin=esclave, stdout=esclave, stderr=esclave, cwd=BASE, env={**os.environ, "LANG": "C.UTF-8", "LC_ALL": "C.UTF-8", "TERM": "dumb"})
        os.close(esclave)
        ecrire = lambda t: os.write(maitre, (t + "\n").encode())
        reste, dernieres, numeros, mdp_envoye, raison, controle = b"", collections.deque(maxlen=60), [], False, None, 0
        vivant, taille = time.time(), 0
        erreurs, partagees, self.recus = set(), [], 0
        try:
            while True:
                if select.select([maitre], [], [], .5)[0]:
                    try:
                        d = os.read(maitre, 65536)
                    except OSError:
                        d = b""
                    if not d:
                        break
                    vivant = time.time()
                    *lignes, reste = (reste + d).replace(b"\r", b"").split(b"\n")
                    for l in lignes:
                        l = l.decode(errors="replace")
                        dernieres.append(l)
                        self._ecrire(l)
                        if m := re.match(r"\s+([a-z]): (.+)", l):
                            numeros.append((m[1], m[2].strip()))
                        elif m := re.search(r"Downloading (\d+|the first|a|an|\?+) .*(photo|video)", l):
                            compter(int(m[1]) if m[1].isdigit() else 1)
                            self.dire("connecte", photos=self.photos(), total=self.total)
                        elif re.search(r" INFO +Downloaded ", l):
                            self.recus += 1
                        elif ECHEC.search(l):
                            erreurs.add(l[20:])
                        elif re.fullmatch(r"SharedSync-\S+", l):
                            partagees.append(l)
                elif p.poll() is not None:
                    break
                q = reste.decode(errors="replace")
                if "iCloud Password for" in q and q.rstrip().endswith(":"):
                    if self.mdp and not mdp_envoye:
                        t = self.mdp
                    else:
                        t = self._demander(p, "mdp", refuse=mdp_envoye)
                        self.mdp = t
                    reste, mdp_envoye = b"", True
                    t and ecrire(t)
                    self.dire("etape", texte="Connexion à iCloud…")
                elif "authentication code" in q and q.rstrip().endswith(":"):
                    t = self._demander(p, "code", numeros=list(numeros) if "device index" in q else [], sms="over SMS" in q)
                    reste, numeros = b"", []
                    t and ecrire(t)
                    self.dire("etape", texte="J'envoie la demande à Apple…" if t and len(t) == 1 else "Je vérifie le code…")
                if time.time() - controle > 2:
                    controle = time.time()
                    if self.arret:
                        raison = "arret"
                    elif self.en_attente > AVANCE or shutil.disk_usage(TRANSIT).free < RESERVE:
                        raison = "place"
                    t, taille = taille, self.recu()
                    if t != taille:
                        vivant = time.time()
                    elif time.time() - vivant > SILENCE:  # plus rien ne bouge : on relance, il reprendra au même endroit
                        raison = "attendre"
                    if raison:
                        self._tuer(p)
                        break
            if not raison:  # il a fini d'écrire : on le laisse se terminer
                try:
                    p.wait(20)
                except subprocess.TimeoutExpired:
                    pass
        finally:
            self._tuer(p)
            os.close(maitre)
        if raison or self.arret:
            return raison or "arret", "Le téléchargement ne bougeait plus."
        t = "\n".join([*dernieres, reste.decode(errors="replace")])
        if p.returncode == 0 and "--list-libraries" in options:
            return "fini", partagees
        if sum("connect to iCloud" in e or "Connection lost" in e for e in erreurs) >= 5:  # Internet coupé pendant qu'il continuait la liste
            return "attendre", "La connexion a coupé."
        if p.returncode == 0 and "been downloaded" in t:
            return "fini", erreurs
        if re.search(r"Failed to (verify|send) two-factor", t):
            return "refus", "Le code n'est pas passé. Réessaie : Apple en enverra un nouveau."
        if "Invalid email/password" in t or "no password was provided" in t:
            self.mdp = None
            m = re.search(r'Apple says: "(.+?)" \((.+?)\)', t)
            if m and m[2] != "-20101":
                return "refus", f"Apple refuse la connexion : {m[1]}"
            return "refus", "Apple refuse cette adresse ou ce mot de passe. Vérifie-les sur icloud.com avant de réessayer."
        if re.search(r"Web access to iCloud|ACCESS_DENIED|Webservice not available|not activated|private db access disabled", t):
            return "refus", WEB
        if re.search(r"temporar\w* refusing|\b(429|503)\b|[Tt]oo many", t):
            return "attendre", "Apple demande de patienter."
        if "not finished indexing" in t:  # icloudpd a déjà demandé plusieurs fois
            return "classement", "Apple range encore ta photothèque."
        if self.total or re.search(r"[Cc]annot connect|[Cc]onnection|timed out|resolve|[Nn]etwork", t):
            return "attendre", "La connexion a coupé."
        return "refus", "iCloud a répondu quelque chose d'inattendu : " + " ".join([l for l in t.splitlines() if l.strip()][-2:])[-300:]

    def _tuer(self, p):
        for s, attente in ((signal.SIGTERM, 8), (signal.SIGKILL, 5)):
            if p.poll() is not None:
                return
            try:
                os.killpg(p.pid, s)
                p.wait(attente)
            except (ProcessLookupError, subprocess.TimeoutExpired):
                pass
