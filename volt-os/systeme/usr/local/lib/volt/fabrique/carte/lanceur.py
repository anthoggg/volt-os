"""Fait tourner un programme MicroPython sans carte : les broches, les servos, les LED et les capteurs sont simulés.
Une ligne JSON arrive avec le programme, puis les gestes de l'utilisateur ; chaque changement repart en une ligne JSON.
En mode « essai », l'horloge est fausse : une minute se joue en un instant, avec des gestes prévus d'avance."""
import builtins, heapq, json, math, os, random, sys, threading, time, types

VRAI, SORTIE = time, os.fdopen(os.dup(1), "w", encoding="utf-8", buffering=1)
ENTREE_SEULE = {34, 35, 36, 39}
BROCHES = {1, 2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33} | ENTREE_SEULE
ANALOGIQUES = {32, 33, 34, 35, 36, 39, 25, 26, 27, 14, 12, 13, 15, 2, 4}


class Stop(BaseException):
    pass


class Monde:
    """L'état des broches, et ce que les modules branchés dessus renvoient."""
    def __init__(self, modules, entrees, essai):
        self.m, self.e, self.essai = modules, dict(entrees or {}), essai
        self.t0, self.t, self.file, self.no = VRAI.monotonic(), 0.0, [], 0
        self.trace, self.sortie, self.etat, self.irq, self.verrou = [], {}, {}, {}, threading.RLock()
        self.attente, self.imprime = {}, 0
        if essai:
            for t, k, v in essai.get("gestes", []):
                self.prevoir(t, lambda k=k, v=v: self.geste(k, v))
            self.fin = float(essai.get("duree", 5))

    # --- le temps
    def prevoir(self, t, f):
        self.no += 1
        heapq.heappush(self.file, (t, self.no, f))

    def maintenant(self):
        return self.t if self.essai else VRAI.monotonic() - self.t0

    def passer(self, d):
        d = max(0.0, float(d))
        if not self.essai:
            self.envoyer()
            if d:
                VRAI.sleep(d)
            return
        but = self.t + d
        while self.file and self.file[0][0] <= but:
            t, _, f = heapq.heappop(self.file)
            self.t = max(self.t, t)
            if self.t >= self.fin:
                raise Stop
            f()
        self.t = but
        if self.t >= self.fin:
            raise Stop

    def coup(self, us=25):
        """Chaque appel prend un tout petit peu de temps, comme sur la vraie carte."""
        if self.essai:
            self.passer(us * 1e-6)

    # --- ce qui sort
    def noter(self, k, v):
        if self.sortie.get(k) == v:
            return
        self.sortie[k] = v
        if self.essai:
            self.trace.append([round(self.t, 5), k, v])
        else:
            with self.verrou:
                self.attente[k] = v

    def envoyer(self):
        with self.verrou:
            a, self.attente = self.attente, {}
        if a:
            SORTIE.write(json.dumps({"s": a}) + "\n")

    def ecrire(self, t):
        if self.essai:
            self.trace.append([round(self.t, 5), "print", t[:200]])
        else:
            SORTIE.write(json.dumps({"p": t}, ensure_ascii=False) + "\n")

    # --- ce qui entre
    def geste(self, k, v):
        avant = {n: self.niveau(n) for n in self.irq}
        self.e[k] = v
        for n, a in avant.items():
            b = self.niveau(n)
            if a != b:
                f, quand, br = self.irq[n]
                if f and quand & (1 if b else 2):
                    f(br)

    def module(self, n, r=None):
        for m in self.m:
            for role, b in m["b"].items():
                if b == n and (r is None or role == r):
                    return m, role
        return None, None

    def niveau(self, n):
        """Ce que lit une broche en entrée : 0 ou 1."""
        m, role = self.module(n)
        tire = self.etat.get(n, {}).get("tire")
        if m is None or role in ("led", "servo", "anneau", "buzzer", "moteur", "trig"):
            return 1 if tire == "haut" else 0 if tire == "bas" else random.getrandbits(1) if tire is None else 0
        v = self.e.get(m["r"])
        if m["t"] == "bouton":                         # entre la broche et la masse
            return 0 if v else (1 if tire == "haut" else 0 if tire == "bas" else random.getrandbits(1))
        if m["t"] == "barriere":                       # sortie à 0 quand un objet est devant
            return 0 if v else 1
        if m["t"] == "pot":
            return 1 if (v or 0) > .5 else 0
        return 1 if v else 0

    def analogique(self, n):
        m, _ = self.module(n)
        if m and m["t"] in ("pot", "lumiere"):
            v = min(1, max(0, float(self.e.get(m["r"], .5))))
            return max(0, min(1, v + random.gauss(0, .0012)))
        return random.random() * .25                   # rien de branché : la mesure flotte


M = None


class Pin:
    IN, OUT, OPEN_DRAIN, PULL_UP, PULL_DOWN, IRQ_RISING, IRQ_FALLING = 1, 3, 7, 2, 1, 1, 2

    def __init__(self, n, mode=-1, pull=-1, value=None):
        if isinstance(n, Pin):
            n = n.n
        if not isinstance(n, int) or isinstance(n, bool):
            raise TypeError(f"Pin attend un numéro de broche, pas {n!r}")
        if n in (6, 7, 8, 9, 10, 11):
            raise ValueError(f"la broche {n} est réservée à la mémoire de la carte")
        if n not in BROCHES | {0}:
            raise ValueError(f"la broche {n} n'existe pas sur cette carte")
        self.n = n
        if mode != -1 or n not in M.etat:
            self.init(mode if mode != -1 else Pin.IN, pull, value)

    def init(self, mode=-1, pull=-1, value=None):
        if mode in (Pin.OUT, Pin.OPEN_DRAIN) and self.n in ENTREE_SEULE:
            raise ValueError(f"la broche {self.n} sait seulement lire, elle ne peut rien commander")
        M.etat[self.n] = {"mode": mode, "tire": "haut" if pull == Pin.PULL_UP else "bas" if pull == Pin.PULL_DOWN else None}
        if mode in (Pin.OUT, Pin.OPEN_DRAIN):
            self.sortir(1 if value else 0)

    def sortir(self, v):
        M.etat[self.n]["v"] = v
        M.noter(str(self.n), v)

    def value(self, v=None):
        M.coup()
        e = M.etat[self.n]
        if v is None:
            return e.get("v", 0) if e["mode"] != Pin.IN else M.niveau(self.n)
        if e["mode"] == Pin.IN:
            raise ValueError(f"la broche {self.n} est en entrée : mets Pin.OUT pour la commander")
        self.sortir(1 if v else 0)

    __call__ = value

    def on(self):
        self.value(1)

    def off(self):
        self.value(0)

    def toggle(self):
        self.value(not M.etat[self.n].get("v", 0))

    def irq(self, handler=None, trigger=3, **_):
        M.irq[self.n] = (handler, trigger, self)

    def __repr__(self):
        return f"Pin({self.n})"


class Signal:
    def __init__(self, p, *a, invert=False, **k):
        self.p, self.i = p if isinstance(p, Pin) else Pin(p, *a, **k), invert

    def value(self, v=None):
        r = self.p.value(None if v is None else bool(v) != self.i)
        return None if v is not None else int(bool(r) != self.i)

    def on(self):
        self.value(1)

    def off(self):
        self.value(0)


class PWM:
    def __init__(self, p, freq=5000, duty=None, duty_u16=None, duty_ns=None, **_):
        self.n = p.n if isinstance(p, Pin) else Pin(p, Pin.OUT).n
        if self.n in ENTREE_SEULE:
            raise ValueError(f"la broche {self.n} sait seulement lire, elle ne peut rien commander")
        M.etat[self.n] = {"mode": Pin.OUT, "tire": None}
        self.f, self.d = 5000, .5 if duty is None and duty_u16 is None and duty_ns is None else 0.0
        self.freq(freq)
        for g, v in ((self.duty, duty), (self.duty_u16, duty_u16), (self.duty_ns, duty_ns)):
            if v is not None:
                g(v)
        self.dire()

    def dire(self):
        M.noter(str(self.n), ["pwm", self.f, round(self.d, 5)])

    def init(self, freq=None, duty=None, duty_u16=None, duty_ns=None):
        for g, v in ((self.freq, freq), (self.duty, duty), (self.duty_u16, duty_u16), (self.duty_ns, duty_ns)):
            if v is not None:
                g(v)

    def freq(self, f=None):
        M.coup()
        if f is None:
            return self.f
        if not 1 <= f <= 40_000_000:
            raise ValueError("la fréquence doit être entre 1 et 40000000")
        self.f = int(f)
        self.dire()

    def regle(self, v, maxi, nom):
        M.coup()
        if v is None:
            return round(self.d * maxi)
        if not isinstance(v, int):
            raise TypeError(f"{nom} attend un nombre entier, pas {v!r} : entoure ton calcul avec int( )")
        if not 0 <= v <= maxi:
            raise ValueError(f"{nom} va de 0 à {maxi}, pas {v}")
        self.d = v / maxi
        self.dire()

    def duty(self, v=None):
        return self.regle(v, 1023, "duty")

    def duty_u16(self, v=None):
        return self.regle(v, 65535, "duty_u16")

    def duty_ns(self, v=None):
        return self.regle(v, int(1e9 / self.f), "duty_ns")

    def deinit(self):
        self.d = 0.0
        M.noter(str(self.n), 0)


class ADC:
    ATTN_0DB, ATTN_2_5DB, ATTN_6DB, ATTN_11DB = 0, 1, 2, 3
    WIDTH_9BIT, WIDTH_10BIT, WIDTH_11BIT, WIDTH_12BIT = 9, 10, 11, 12

    def __init__(self, p, atten=0, **_):
        self.n, self.a = p.n if isinstance(p, Pin) else Pin(p).n, atten
        if self.n not in ANALOGIQUES:
            raise ValueError(f"la broche {self.n} ne sait pas mesurer une tension")

    def atten(self, a):
        self.a = a

    def width(self, _):
        pass

    def brut(self):
        M.coup(60)
        return min(1.0, M.analogique(self.n) * 3.3 / (1.1, 1.5, 2.2, 3.3)[self.a])

    def read(self):
        return round(self.brut() * 4095)

    def read_u16(self):
        return round(self.brut() * 65535)

    def read_uv(self):
        return round(self.brut() * (1.1, 1.5, 2.2, 3.3)[self.a] * 1e6)


class Timer:
    ONE_SHOT, PERIODIC = 0, 1

    def __init__(self, i=0, **k):
        self.g = 0
        if k:
            self.init(**k)

    def init(self, *, mode=1, period=-1, freq=None, callback=None):
        self.g += 1
        g, p = self.g, (1 / freq if freq else period / 1000)
        if p <= 0:
            raise ValueError("period doit être plus grand que 0")

        def sonne():
            if g != self.g:
                return
            if mode == Timer.PERIODIC:
                M.prevoir(M.t + p, sonne)
            callback and callback(self)
        if M.essai:
            return M.prevoir(M.t + p, sonne)

        def fil():
            while g == self.g:
                VRAI.sleep(p)
                if g == self.g and callback:
                    try:
                        callback(self)
                    except BaseException as e:
                        erreur(e)
                        os._exit(1)
                    M.envoyer()
                if mode == Timer.ONE_SHOT:
                    return
        threading.Thread(target=fil, daemon=True).start()

    def deinit(self):
        self.g += 1


def time_pulse_us(p, niveau, attente=1_000_000):
    m, role = M.module(p.n)
    if m and m["t"] == "sonar" and role == "echo":
        d = float(M.e.get(m["r"], 50))
        if 2 <= d <= 400:
            us = int(d * 58.2 + random.gauss(0, 6))
            if us < attente:
                M.passer(us * 1e-6)
                return us
    M.passer(attente * 1e-6)
    return -1


class NeoPixel:
    def __init__(self, p, n, bpp=3, timing=1):
        if p.n in ENTREE_SEULE:
            raise ValueError(f"la broche {p.n} sait seulement lire, elle ne peut rien commander")
        self.pin, self.n, self.bpp, self.l = p, n, bpp, [(0, 0, 0)] * n

    def __len__(self):
        return self.n

    def __setitem__(self, i, c):
        if not isinstance(c, (tuple, list)) or len(c) < 3:
            raise TypeError("une couleur s'écrit avec trois nombres : (rouge, vert, bleu)")
        for v in c:
            if not isinstance(v, int) or not 0 <= v <= 255:
                raise ValueError(f"chaque couleur va de 0 à 255, en entier, pas {v!r}")
        self.l[i] = tuple(c)

    def __getitem__(self, i):
        return self.l[i]

    def fill(self, c):
        for i in range(self.n):
            self[i] = c

    def write(self):
        M.coup(30 * self.n)
        M.noter(str(self.pin.n), ["neo", [list(c[:3]) for c in self.l]])


class DHT:
    def __init__(self, p):
        self.p, self.der, self.v = p, -9, None

    def measure(self):
        m, _ = M.module(self.p.n)
        M.passer(.02)
        if not m or m["t"] != "dht":
            raise OSError("le capteur DHT ne répond pas : vérifie sa broche")
        if M.maintenant() - self.der < self.ecart:
            raise OSError(f"trop vite : ce capteur a besoin de {self.ecart} seconde{'s' if self.ecart > 1 else ''} entre deux mesures")
        self.der = M.maintenant()
        v = M.e.get(m["r"]) or [21, 50]
        self.v = (round(float(v[0]), 1), round(float(v[1]), 1))

    def temperature(self):
        return self.v[0] if self.v else 0

    def humidity(self):
        return self.v[1] if self.v else 0


class DHT22(DHT):
    ecart = 2


class DHT11(DHT):
    ecart = 1


def installer():
    """Donne au programme les mêmes modules que MicroPython."""
    def mod(nom, **k):
        m = types.ModuleType(nom)
        m.__dict__.update(k)
        sys.modules[nom] = m
        return m
    PWR = lambda *a: 240_000_000
    for n in ("machine", "umachine"):
        mod(n, Pin=Pin, PWM=PWM, ADC=ADC, Timer=Timer, Signal=Signal, time_pulse_us=time_pulse_us, freq=PWR, reset=lambda: (_ for _ in ()).throw(Stop()), unique_id=lambda: b"volt-os", disable_irq=lambda: 0, enable_irq=lambda s: None)
    mod("neopixel", NeoPixel=NeoPixel)
    mod("dht", DHT11=DHT11, DHT22=DHT22)
    mod("micropython", const=lambda x: x, schedule=lambda f, a: f(a))
    builtins.const = lambda x: x
    ms, us = (lambda: M.coup(8) or int(M.maintenant() * 1e3) & 0x3FFFFFFF), (lambda: M.coup(8) or int(M.maintenant() * 1e6) & 0x3FFFFFFF)
    dif = lambda a, b: ((a - b + 0x20000000) & 0x3FFFFFFF) - 0x20000000

    def dormir(s):
        if s < 0:
            raise ValueError("on ne peut pas attendre un temps négatif")
        M.passer(s)
    for n in ("time", "utime"):
        mod(n, sleep=dormir, sleep_ms=lambda x: dormir(x / 1e3), sleep_us=lambda x: dormir(x / 1e6), ticks_ms=ms, ticks_us=us, ticks_diff=dif, ticks_add=lambda a, b: (a + b) & 0x3FFFFFFF, time=lambda: M.coup(8) or (int(M.maintenant()) + 820_000_000), localtime=lambda *a: VRAI.localtime()[:8], gmtime=lambda *a: VRAI.gmtime()[:8])
    for u, v in (("urandom", "random"), ("ujson", "json"), ("umath", "math")):
        sys.modules[u] = __import__(v)


class Ecran:
    """Ce que le programme affiche, ligne par ligne."""
    encoding = "utf-8"

    def __init__(self):
        self.b = ""

    def write(self, t):
        self.b += str(t)
        while "\n" in self.b:
            l, self.b = self.b.split("\n", 1)
            M.ecrire(l[:500])
            M.coup(200)
        return len(t)

    def flush(self):
        pass


FR = {"IndentationError": "l'alignement au début de la ligne n'est pas bon", "TabError": "des tabulations et des espaces sont mélangés au début des lignes", "ZeroDivisionError": "division par zéro"}


def expliquer(e, code):
    n, t = type(e).__name__, str(e)
    if isinstance(e, SyntaxError):
        l, ligne = e.lineno, (e.text or "").rstrip()
        m = e.msg or ""
        d = ("il manque les deux-points « : » à la fin de la ligne" if "expected ':'" in m else "la parenthèse ou le crochet n'est pas refermé" if "was never closed" in m else "les guillemets ne sont pas refermés" if "unterminated string" in m
             else "il faut décaler la ligne suivante vers la droite, avec 4 espaces" if "expected an indented block" in m else "cette ligne est trop décalée vers la droite" if "unexpected indent" in m else "pour comparer, on écrit == et pas =" if "Maybe you meant '=='" in m
             else FR.get(n, "Python ne comprend pas cette ligne"))
        return l, d
    l, tb, ici = None, e.__traceback__, False
    while tb:
        ici = tb.tb_frame.f_code.co_filename == __file__ and isinstance(e, (ValueError, TypeError, OSError))
        if tb.tb_frame.f_code.co_filename == "<programme>":
            l = tb.tb_lineno
        tb = tb.tb_next
    if isinstance(e, NameError) and getattr(e, "name", None):
        return l, f"« {e.name} » n'existe pas. Vérifie l'orthographe, les majuscules, ou l'import en haut du programme"
    if isinstance(e, AttributeError) and getattr(e, "name", None):
        return l, f"« {e.name} » n'existe pas ici. Vérifie l'orthographe"
    if isinstance(e, ModuleNotFoundError):
        return l, f"le module « {e.name} » n'existe pas dans cette carte virtuelle"
    if isinstance(e, ImportError):
        return l, f"import impossible : {t}"
    return l, FR.get(n) or (t if ici and "object" not in t and "argument" not in t else f"{n} : {t}")


def erreur(e):
    l, d = expliquer(e, "")
    x = {"erreur": d, "ligne": l}
    M.envoyer()
    SORTIE.write(json.dumps(x, ensure_ascii=False) + "\n")
    return x


def principal():
    global M
    d = json.loads(sys.stdin.readline())
    essai = d.get("essai")
    random.seed(4 if essai else None)
    M = Monde(d.get("modules") or [], (essai or {}).get("entrees") if essai else d.get("entrees"), essai)
    installer()
    sys.stdout = sys.stderr = Ecran()
    fini, err = threading.Event(), None
    if not essai:
        def ecoute():
            for l in sys.stdin:
                try:
                    g = json.loads(l)
                    M.geste(g["r"], g["v"])
                except BaseException as e:
                    if not isinstance(e, (ValueError, KeyError)):
                        erreur(e)
                        os._exit(1)
            os._exit(0)

        def battre():
            while not fini.is_set():
                M.envoyer()
                VRAI.sleep(.02)
        threading.Thread(target=ecoute, daemon=True).start()
        threading.Thread(target=battre, daemon=True).start()
    espace = {"__name__": "__main__", "__builtins__": builtins}
    try:
        exec(compile(d["code"], "<programme>", "exec"), espace)
        if essai:                                      # le programme est fini, mais ses minuteurs continuent
            while M.file:
                M.passer(M.file[0][0] - M.t + 1e-9)
        elif M.irq or threading.active_count() > 3:
            threading.Event().wait()
    except Stop:
        pass
    except SystemExit:
        pass
    except BaseException as e:
        err = e
    if sys.stdout.b:
        sys.stdout.write("\n")
    if essai:
        x = {"trace": M.trace[:60000], "t": round(M.t, 4)}
        if err:
            l, q = expliquer(err, "")
            x.update(erreur=q, ligne=l)
        SORTIE.write(json.dumps(x, ensure_ascii=False) + "\n")
    elif err:
        erreur(err)
    fini.set()
    M.envoyer()
    SORTIE.flush()
    os._exit(1 if err else 0)


principal()
