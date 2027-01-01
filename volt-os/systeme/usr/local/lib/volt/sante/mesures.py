"""Santé du PC : mesures, jugement, test en effort. Rien ne sort du PC."""
import glob, hashlib, json, multiprocessing, os, re, shutil, subprocess, time

R = os.environ.get("VOLT_RACINE", "")           # pour les essais
ETAT = os.path.expanduser("~/.local/state/volt")
JOURNAL, TESTS = os.path.join(ETAT, "sante.jsonl"), os.path.join(ETAT, "sante-tests.json")
TIC = os.sysconf("SC_CLK_TCK")


def lire(f, defaut=""):
    try:
        with open(R + f, errors="replace") as q:
            return q.read().strip()
    except OSError:
        return defaut


def nb(t, defaut=None):
    try:
        return float(t)
    except (TypeError, ValueError):
        return defaut


def virgule(x, n=1):
    return f"{x:.{n}f}".replace(".", ",")


# ce que l'utilisateur connaît plutôt que le nom du programme
NOMS = [(r"^(firefox|web content|isolated|webextens|rdd process|utility proc|socket proc|gpu process|privileged|file:// )", "Firefox"), (r"^(steam|srt-|pressure-vessel|reaper|fossilize)", "Steam"), (r"^(ollama|llama)", "Jarvis (cerveau)"), (r"whisper", "Jarvis (oreille)"), (r"^(piper|openwakeword)", "Jarvis (voix)"),
        (r"^(kworker|ksoftirq|irq/|migration|rcu|kswapd|kcompactd|scsi|nvme|jbd2|btrfs|dmcrypt|kcryptd|khugepaged|napi|kthread|cpuhp|idle_inject|ksmd|oom_reaper)", "Noyau Linux et pilotes"), (r"^(xorg|xwayland)", "Affichage (Xorg)"), (r"^xfwm4", "Fenêtres (xfwm4)"), (r"^(xfce4-panel|wrapper-|panel-)", "Barre des tâches"), (r"^(packagekit|apt|dpkg|unattended|gdbus-apt|update-manager|flatpak)", "Mises à jour"),
        (r"^(pipewire|wireplumber|pulseaudio)", "Son"), (r"^(networkmanager|wpa_suppl|iwd)", "Wi-Fi"), (r"^(opensnitch)", "OpenSnitch"), (r"^(tumbler)", "Vignettes des fichiers"), (r"^(thunar)", "Fichiers (Thunar)"), (r"^(freshclam|clamd|clamscan)", "Antivirus ClamAV"), (r"^(openplc|plc_main|conmon|podman)", "OpenPLC"), (r"^(systemd|dbus|polkit|udev|upower|accounts|rtkit|cron|rsyslog|thermald|power-prof)", "Services du système"), (r"^(boosteroid)", "Boosteroid"), (r"^(geforcenow|gfn)", "GeForce NOW"), (r"^(bambu)", "Bambu Studio"), (r"^(blueman|bluetooth|obexd)", "Bluetooth")]
CONSEILS = {"Firefox": "Un onglet travaille sans arrêt (vidéo, pub, jeu). Tape about:processes dans Firefox pour voir lequel.", "Steam": "Steam télécharge ou prépare un jeu. Laisse-le finir, ou quitte-le avec Steam → Quitter.", "Jarvis (cerveau)": "Jarvis garde son cerveau en mémoire quelques minutes après une question. S'il reste là tout le temps, ferme Jarvis.", "Jarvis (oreille)": "Jarvis écoute le micro en continu. Ferme-le si tu ne t'en sers pas.", "Noyau Linux et pilotes": "Un pilote ou le disque chiffré travaille. Redémarre ; si ça revient, copie le résultat et envoie-le-moi.", "Affichage (Xorg)": "Quelque chose bouge à l'écran en permanence : vidéo, animation, fenêtre qui clignote.", "Fenêtres (xfwm4)": "Quelque chose bouge à l'écran en permanence.", "Mises à jour": "Une mise à jour est en cours. C'est normal : attends la fin et refais le test.", "Vignettes des fichiers": "Il prépare les miniatures d'un dossier. Ça s'arrête tout seul.", "Antivirus ClamAV": "Une analyse est en cours.", "OpenPLC": "L'automate OpenPLC tourne. Il s'arrête quand tu fermes l'Atelier.", "Atelier": "L'Atelier dessine la machine en 3D. Ferme-le quand tu ne t'en sers pas."}


def nom_de(comm, cmd):
    c = comm.lower()
    if "volt/atelier" in cmd or "volt-atelier" in cmd:
        return "Atelier"
    if "volt/sante" in cmd:
        return "Santé du PC"
    if "volt/jarvis" in cmd:
        return "Jarvis"
    for m, n in NOMS:
        if re.search(m, c):
            return n
    if re.match(r"python|bash|sh$|node|java|perl|electron", c):
        for a in cmd.split("\0")[1:]:
            if a in ("-c", "-e", "-"):
                break
            if a and not a.startswith("-"):
                return os.path.basename(a)[:28].replace("\n", " ") or comm
    return comm


class Mesures:
    def __init__(self):
        self.cpu0 = self.dsk0 = self.prc0 = None
        self.fils, self.t0 = {}, 0
        self.hw = self._capteurs()
        self.cartes = [os.path.dirname(f) for f in glob.glob(R + "/sys/bus/pci/devices/*/vendor") if open(f).read().strip() == "0x10de" and self._classe(f).startswith("0x03")]
        self.nv, self.nv_t, self.nv_calme = {}, 0, 0
        self.lire()

    @staticmethod
    def _classe(f):
        try:
            return open(os.path.join(os.path.dirname(f), "class")).read().strip()
        except OSError:
            return ""

    @staticmethod
    def _capteurs():
        r = {"cpu": [], "disque": [], "vent": []}
        for h in sorted(glob.glob(R + "/sys/class/hwmon/hwmon*")):
            h = h[len(R):]
            n = lire(h + "/name")
            if n in ("coretemp", "k10temp", "zenpower"):
                t = sorted(glob.glob(R + h + "/temp*_input"))
                paquet = [f for f in t if re.match(r"Package|Tctl|Tdie", lire(f[len(R):].replace("_input", "_label")))]
                r["cpu"] += [f[len(R):] for f in (paquet or t)]
            elif n in ("nvme", "drivetemp"):
                r["disque"].append(h + "/temp1_input")
            r["vent"] += [f[len(R):] for f in sorted(glob.glob(R + h + "/fan*_input"))]
        if not r["cpu"]:
            r["cpu"] = [z[len(R):] + "/temp" for z in glob.glob(R + "/sys/class/thermal/thermal_zone*") if "x86_pkg" in lire(z[len(R):] + "/type")]
        return r

    def lire(self, carte=True):
        t = time.monotonic()
        m = {"t": time.time()}
        # processeur
        v = {}
        for l in lire("/proc/stat").splitlines():
            if l.startswith("cpu"):
                c = l.split()
                x = [int(a) for a in c[1:9]]
                v[c[0]] = (sum(x), x[3] + x[4])
        if self.cpu0:
            p = {k: max(0.0, min(100.0, 100 * (1 - (b - self.cpu0[k][1]) / (a - self.cpu0[k][0])))) for k, (a, b) in v.items() if k in self.cpu0 and a > self.cpu0[k][0]}
            m["cpu"], m["coeurs"] = p.get("cpu", 0.0), [p[k] for k in sorted((k for k in p if k != "cpu"), key=lambda k: int(k[3:]))]
        else:
            m["cpu"], m["coeurs"] = 0.0, []
        self.cpu0 = v
        f = [nb(open(x).read()) for x in glob.glob(R + "/sys/devices/system/cpu/cpu[0-9]*/cpufreq/scaling_cur_freq")]
        f = [x for x in f if x]
        m["ghz"] = sum(f) / len(f) / 1e6 if f else None
        d = [nb(lire(x)) for x in self.hw["cpu"]]
        d = [x / 1000 for x in d if x]
        m["temp"] = max(d) if d else None
        d = [nb(lire(x)) for x in self.hw["disque"]]
        d = [x / 1000 for x in d if x]
        m["temp_disque"] = max(d) if d else None
        m["vent"] = [int(x) for x in (nb(lire(x)) for x in self.hw["vent"]) if x is not None]
        m["frein"] = sum(nb(open(x).read(), 0) for x in glob.glob(R + "/sys/devices/system/cpu/cpu[0-9]*/thermal_throttle/package_throttle_count")[:1])
        # mémoire
        k = {l.split(":")[0]: int(l.split()[1]) for l in lire("/proc/meminfo").splitlines() if ":" in l and len(l.split()) > 1}
        tot = k.get("MemTotal", 1)
        m["mem_go"], m["mem"] = tot / 1048576, 100 * (1 - k.get("MemAvailable", tot) / tot)
        m["swap_go"] = (k.get("SwapTotal", 0) - k.get("SwapFree", 0)) / 1048576
        # attente : part du temps où les programmes patientent faute de place
        for r in ("cpu", "memory", "io"):
            g = re.search(r"some avg10=([\d.]+)", lire("/proc/pressure/" + r))
            m["attente_" + r] = float(g.group(1)) if g else 0.0
        # disque
        s = [0, 0]
        for l in lire("/proc/diskstats").splitlines():
            c = l.split()
            if re.fullmatch(r"nvme\d+n\d+|sd[a-z]+|mmcblk\d+|vd[a-z]+", c[2]):
                s[0] += int(c[5])
                s[1] += int(c[9])
        if self.dsk0 and t > self.t0:
            m["lu"], m["ecrit"] = ((s[i] - self.dsk0[i]) * 512 / 1e6 / (t - self.t0) for i in (0, 1))
        else:
            m["lu"] = m["ecrit"] = 0.0
        self.dsk0, self.t0 = s, t
        d = shutil.disk_usage("/")
        m["libre_go"], m["libre"] = d.free / 1e9, 100 * d.free / d.total
        # batterie
        for b in glob.glob(R + "/sys/class/power_supply/BAT*"):
            b = b[len(R):]
            w = nb(lire(b + "/power_now"))
            if w is None:
                w = (nb(lire(b + "/current_now"), 0) * nb(lire(b + "/voltage_now"), 0)) / 1e6
            plein = nb(lire(b + "/energy_full")) or nb(lire(b + "/charge_full"))
            neuf = nb(lire(b + "/energy_full_design")) or nb(lire(b + "/charge_full_design"))
            m["bat"] = {"pct": nb(lire(b + "/capacity"), 0), "etat": lire(b + "/status"), "w": w / 1e6, "sante": 100 * plein / neuf if plein and neuf else None}
            break
        m["profil"] = lire("/sys/firmware/acpi/platform_profile")
        m["nv"] = self._nvidia(t, carte)
        return m

    def _nvidia(self, t, interroger):
        """La carte NVIDIA dort quand personne ne s'en sert. La questionner la réveille : on la laisse donc tranquille si elle dort ou ne fait rien."""
        if not self.cartes:
            return None
        e = lire(self.cartes[0][len(R):] + "/power/runtime_status")
        if e == "suspended":
            self.nv = {"dort": True}
            return self.nv
        if interroger and shutil.which("nvidia-smi") and t - self.nv_t > (40 if self.nv_calme > 3 else 2.5):
            self.nv_t = t
            try:
                r = subprocess.run(["nvidia-smi", "--query-gpu=utilization.gpu,temperature.gpu,power.draw,memory.used,memory.total", "--format=csv,noheader,nounits"], capture_output=True, text=True, timeout=6).stdout.split(",")
                v = [nb(x.strip()) for x in r]
                self.nv = {"dort": False, "util": v[0], "temp": v[1], "w": v[2], "mem": v[3], "mem_tot": v[4]}
                self.nv_calme = self.nv_calme + 1 if (v[0] or 0) < 2 else 0
            except (OSError, subprocess.TimeoutExpired, IndexError):
                self.nv = {"dort": False}
        return self.nv or {"dort": False}

    def programmes(self):
        """Ce que chaque programme a consommé depuis l'appel d'avant : [(nom, % du PC, Mo)], du plus gourmand au plus calme."""
        t, neuf, g, mem = time.monotonic(), {}, {}, {}
        page = os.sysconf("SC_PAGE_SIZE") / 1e6
        for d in os.listdir(R + "/proc"):
            if not d.isdigit():
                continue
            s = lire(f"/proc/{d}/stat")
            if not s:
                continue
            a, b = s.index("("), s.rindex(")")
            c = s[b + 2:].split()
            cle, j, n = (d, c[19]), int(c[11]) + int(c[12]), None
            if self.prc0 and cle in self.prc0[1]:
                avant, n = self.prc0[1][cle]
            else:
                avant = 0 if self.prc0 and nb(c[19], 0) / TIC > self.prc0[2] else j
            if n is None:
                n = nom_de(s[a + 1:b], lire(f"/proc/{d}/cmdline"))
            neuf[cle] = (j, n)
            mem[n] = mem.get(n, 0) + int(c[21]) * page
            g[n] = g.get(n, 0) + max(0, j - avant)
        duree, nc = (t - self.prc0[0] if self.prc0 else 0), os.cpu_count() or 1
        self.prc0 = (t, neuf, nb(lire("/proc/uptime").split(" ")[0], 0))
        return sorted(((n, 100 * x / TIC / duree / nc if duree else 0.0, mem[n]) for n, x in g.items()), key=lambda x: -x[1])


def fiche():
    c = re.search(r"model name\s*:\s*(.*)", lire("/proc/cpuinfo"))
    return {"pc": " ".join(x for x in (lire("/sys/class/dmi/id/sys_vendor"), lire("/sys/class/dmi/id/product_name")) if x) or "PC", "cpu": re.sub(r"\(R\)|\(TM\)|CPU|@.*", "", c.group(1)).replace("  ", " ").strip() if c else "", "fils": os.cpu_count() or 1, "noyau": os.uname().release}


# ---------------------------------------------------------------- jugement au repos
BON, MOYEN, TROP = 0, 1, 2
MOTS = ["Normal", "Un peu élevé", "Trop"]


def niveau(x, a, b):
    return BON if x <= a else MOYEN if x <= b else TROP


def juger_repos(l, prog):
    """l : mesures prises pendant le test. Renvoie les constantes, les coupables et la conclusion."""
    moy = lambda f: (lambda v: sum(v) / len(v) if v else None)([x for x in (f(m) for m in l) if x is not None])
    c = []

    def ajoute(nom, val, normal, n):
        c.append({"nom": nom, "val": val, "normal": normal, "n": n})
    cpu = moy(lambda m: m["cpu"])
    moi = sum(x[1] for x in prog if x[0] == "Santé du PC")
    cpu = max(0.0, cpu - moi)
    ajoute("Processeur", virgule(cpu) + " %", "moins de 5 %", niveau(cpu, 5, 12))
    t = moy(lambda m: m["temp"])
    if t is not None:
        ajoute("Température du processeur", f"{t:.0f} °C", "moins de 60 °C", niveau(t, 60, 72))
    v = [max(m["vent"]) for m in l if m["vent"]]
    if v:
        x = sum(v) / len(v)
        ajoute("Ventilateur", "arrêté" if x < 100 else f"{x:.0f} tours/min", "moins de 3000", niveau(x, 3000, 4200))
    g = moy(lambda m: m["ghz"])
    if g:
        ajoute("Vitesse du processeur", virgule(g, 2) + " GHz", "elle varie tout le temps", BON)
    mem = moy(lambda m: m["mem"])
    ajoute("Mémoire utilisée", f"{mem:.0f} % ({virgule(mem * l[-1]['mem_go'] / 100)} Go sur {l[-1]['mem_go']:.0f})", "moins de 50 %", niveau(mem, 50, 75))
    if l[-1]["swap_go"] > .3:
        ajoute("Mémoire débordée sur le disque", virgule(l[-1]["swap_go"]) + " Go", "presque rien", niveau(l[-1]["swap_go"], 1, 3))
    d = moy(lambda m: m["lu"] + m["ecrit"])
    ajoute("Activité du disque", virgule(d) + " Mo/s", "moins de 2 Mo/s", niveau(d, 2, 10))
    if l[-1]["temp_disque"]:
        ajoute("Température du disque", f"{l[-1]['temp_disque']:.0f} °C", "moins de 60 °C", niveau(l[-1]["temp_disque"], 60, 70))
    ajoute("Place libre sur le disque", f"{l[-1]['libre_go']:.0f} Go", "plus de 15 %", BON if l[-1]["libre"] > 15 else MOYEN if l[-1]["libre"] > 7 else TROP)
    nv = [m["nv"] for m in l if m["nv"]]
    if nv:
        dort = sum(1 for x in nv if x.get("dort")) / len(nv)
        w = next((x["w"] for x in reversed(nv) if x.get("w") is not None), None)
        ajoute("Carte NVIDIA", "endormie" if dort > .8 else "réveillée" + (f", {virgule(w)} W" if w is not None else ""), "endormie", BON if dort > .8 else MOYEN if w is None or w < 12 else TROP)
    b = [m["bat"] for m in l if m.get("bat")]
    if b:
        if b[-1]["etat"] == "Discharging":
            w = sum(x["w"] for x in b) / len(b)
            if w > .5:
                ajoute("Consommation sur batterie", virgule(w) + " W", "moins de 15 W", niveau(w, 15, 25))
        if b[-1]["sante"]:
            s = min(100, b[-1]["sante"])
            ajoute("Santé de la batterie", f"{s:.0f} % de sa capacité d'origine", "plus de 80 %", BON if s >= 80 else MOYEN if s >= 60 else TROP)
    coupables = [(n, x, CONSEILS.get(n, "")) for n, x, _ in prog if x >= .8 and n != "Santé du PC"][:5]
    grave = {x["nom"]: x["n"] for x in c}
    travail = max(grave["Processeur"], grave["Activité du disque"])
    if travail == TROP:
        titre, n = "Oui, ton PC travaille trop au repos", TROP
        texte = (f"Surtout à cause de : {coupables[0][0]}." if coupables else "Regarde les lignes en rouge.")
    elif grave.get("Température du processeur", 0) == TROP or grave.get("Ventilateur", 0) == TROP:
        titre, n = "Ton PC travaille peu, mais il chauffe", TROP
        texte = "Regarde s'il est posé sur du tissu ou si les grilles sont bouchées par la poussière."
    elif max(grave.values()) >= MOYEN:
        titre, n = "Ton PC va bien, avec un point à surveiller", MOYEN
        texte = "À surveiller : " + ", ".join(x["nom"].lower() for x in c if x["n"]) + "."
    else:
        titre, n, texte = "Ton PC se repose bien", BON, "Rien ne travaille pour rien."
    return {"quand": time.time(), "genre": "repos", "titre": titre, "texte": texte, "n": n, "constantes": c, "coupables": coupables, "cpu": cpu, "temp": t}


# ---------------------------------------------------------------- test en effort
def _moudre(fin, compte, i):
    os.nice(5)
    bloc = bytes(1 << 20)
    while time.monotonic() < fin.value:
        for _ in range(8):
            hashlib.sha256(bloc).digest()
        compte[i] += 8


class Effort:
    """Pousse tous les cœurs. Chaque cœur compte les Mo calculés : si le rythme baisse, c'est que le PC se freine."""
    def __init__(self, duree=60, fils=None):
        self.n = fils or os.cpu_count() or 1
        self.fin = multiprocessing.Value("d", time.monotonic() + duree, lock=False)
        self.compte = multiprocessing.Array("d", self.n, lock=False)
        self.p = [multiprocessing.Process(target=_moudre, args=(self.fin, self.compte, i), daemon=True) for i in range(self.n)]
        for p in self.p:
            p.start()

    def total(self):
        return sum(self.compte)

    def arreter(self):
        self.fin.value = 0
        for p in self.p:
            p.join(2)
            if p.is_alive():
                p.terminate()


def vitesse_disque(mo=400):
    """Écrit puis relit un fichier temporaire, sans passer par la mémoire tampon quand c'est possible."""
    d = os.path.expanduser("~/.cache")
    os.makedirs(d, exist_ok=True)
    if shutil.disk_usage(d).free < (mo + 1500) * 1e6:
        return None
    f, r = os.path.join(d, "volt-essai-disque"), {}
    try:
        bloc = os.urandom(4 << 20)
        t = time.monotonic()
        with open(f, "wb", buffering=0) as q:
            for _ in range(mo // 4):
                q.write(bloc)
            os.fsync(q.fileno())
        r["ecrit"] = mo * 1.048576 / (time.monotonic() - t)
        q = os.open(f, os.O_RDONLY)
        os.posix_fadvise(q, 0, 0, os.POSIX_FADV_DONTNEED)
        t, n = time.monotonic(), 0
        while x := os.read(q, 4 << 20):
            n += len(x)
        os.close(q)
        r["lu"] = n / 1e6 / (time.monotonic() - t)
    except OSError:
        return None
    finally:
        try:
            os.unlink(f)
        except OSError:
            pass
    return r


def juger_effort(l, rythme, disque, avant):
    """l : mesures ; rythme : [(t, Mo/s)]."""
    c, T = [], [m["temp"] for m in l if m["temp"] is not None]
    k = max(1, len(rythme) // 6)
    debut, fin = sum(x for _, x in rythme[:k]) / k, sum(x for _, x in rythme[-k:]) / k
    perte = max(0.0, 100 * (1 - fin / debut)) if debut else 0.0
    score = sum(x for _, x in rythme) / len(rythme) if rythme else 0
    c.append({"nom": "Puissance de calcul", "val": f"{score:.0f} Mo/s", "normal": f"{avant['score']:.0f} au test d'avant" if avant else "premier test : ta référence", "n": BON if not avant else niveau(100 * (1 - score / avant["score"]), 8, 20)})
    c.append({"nom": "Il ralentit en chauffant", "val": f"{perte:.0f} %", "normal": "moins de 20 %", "n": niveau(perte, 20, 35)})
    if T:
        c.append({"nom": "Température la plus haute", "val": f"{max(T):.0f} °C", "normal": "moins de 92 °C", "n": niveau(max(T), 92, 98)})
    freins = l[-1]["frein"] - l[0]["frein"] if l else 0
    if T:
        c.append({"nom": "Freinages pour surchauffe", "val": f"{freins:.0f}", "normal": "aucun ou peu", "n": niveau(freins, 20, 400)})
    g = [m["ghz"] for m in l if m["ghz"]]
    if g:
        c.append({"nom": "Vitesse tenue", "val": virgule(sum(g[-k:]) / k, 2) + " GHz", "normal": "stable à la fin", "n": BON})
    v = [max(m["vent"]) for m in l if m["vent"]]
    if v:
        c.append({"nom": "Ventilateur au plus fort", "val": f"{max(v):.0f} tours/min", "normal": "il doit accélérer", "n": BON if max(v) > 500 or not T or max(T) < 80 else TROP})
    if disque:
        c.append({"nom": "Disque : écriture", "val": f"{disque['ecrit']:.0f} Mo/s", "normal": "plus de 300", "n": BON if disque["ecrit"] > 300 else MOYEN if disque["ecrit"] > 90 else TROP})
        c.append({"nom": "Disque : lecture", "val": f"{disque['lu']:.0f} Mo/s", "normal": "plus de 400", "n": BON if disque["lu"] > 400 else MOYEN if disque["lu"] > 120 else TROP})
    n = max(x["n"] for x in c)
    if perte > 35 or freins > 400 or (T and max(T) > 98):
        titre, texte = "Il chauffe trop quand il travaille", "Il se freine pour se protéger. Surélève l'arrière, dégage les grilles, et fais nettoyer la poussière si ça continue."
    elif n == TROP:
        titre, texte = "Un point est faible", "Regarde la ligne en rouge."
    elif n == MOYEN:
        titre, texte = "Il tient l'effort, avec un point à surveiller", "À surveiller : " + ", ".join(x["nom"].lower() for x in c if x["n"]) + "."
    else:
        titre, texte = "Il tient bien l'effort", "Il garde sa vitesse et sa température reste correcte."
    return {"quand": time.time(), "genre": "effort", "titre": titre, "texte": texte, "n": n, "constantes": c, "coupables": [], "score": score, "temp": max(T) if T else None}


# ---------------------------------------------------------------- mémoire des tests
def tests():
    try:
        with open(TESTS, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return []


def garder(r):
    os.makedirs(ETAT, exist_ok=True)
    with open(TESTS + ".part", "w", encoding="utf-8") as f:
        json.dump((tests() + [r])[-40:], f, ensure_ascii=False)
    os.replace(TESTS + ".part", TESTS)


def en_texte(r):
    f = fiche()
    l = [f"Santé du PC, test {'au repos' if r['genre'] == 'repos' else 'en effort'}, {time.strftime('%d/%m/%Y %H:%M', time.localtime(r['quand']))}", f"{f['pc']}, {f['cpu']}, {f['fils']} fils, Linux {f['noyau']}", "", r["titre"] + ". " + r["texte"], ""]
    l += [f"{'!!' if x['n'] == TROP else ' !' if x['n'] else '  '} {x['nom']} : {x['val']}  (normal : {x['normal']})" for x in r["constantes"]]
    if r["coupables"]:
        l += ["", "Ce qui travaille le plus :"] + [f"   {n} : {virgule(x)} %" for n, x, _ in r["coupables"]]
    return "\n".join(l)
