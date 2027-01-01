"""Demande à une imprimante Bambu Lab où elle en est, en restant sur ton réseau. Lecture seule : rien ne peut lancer ni arrêter une impression."""
import hashlib, json, os, socket, ssl, struct, sys, time

REGLAGES = os.path.expanduser("~/.config/volt/imprimante.json")
ETATS = {"IDLE": "L'imprimante est libre.", "FINISH": "L'impression est terminée.", "FAILED": "La dernière impression a échoué.", "PAUSE": "L'impression est en pause.",
         "PREPARE": "L'imprimante se prépare.", "SLICING": "L'imprimante prépare le fichier."}


class Erreur(Exception):
    pass


def _paquet(t, corps):
    n, l = len(corps), b""
    while True:
        o, n = n % 128, n // 128
        l += bytes([o | (128 if n else 0)])
        if not n:
            return bytes([t]) + l + corps


def _mot(s):
    b = s.encode()
    return struct.pack(">H", len(b)) + b


def lire(r, port=8883, delai=8):
    """r : ip, numero (de série), code (d'accès). Rend l'état brut envoyé par l'imprimante."""
    c = ssl.create_default_context()
    c.check_hostname, c.verify_mode = False, ssl.CERT_NONE     # l'imprimante signe elle-même son certificat : on retient son empreinte
    try:
        s = c.wrap_socket(socket.create_connection((r["ip"], port), 4))
    except (OSError, ValueError):
        raise Erreur("Je ne trouve pas l'imprimante sur le réseau. Est-elle allumée ?")
    with s:
        e = hashlib.sha256(s.getpeercert(True)).hexdigest()
        if r.get("empreinte", e) != e:
            raise Erreur("L'appareil qui répond n'est pas l'imprimante enregistrée. Refais le réglage si tu en as changé.")
        s.settimeout(delai)
        s.sendall(_paquet(0x10, _mot("MQTT") + bytes([4, 0xC2]) + struct.pack(">H", 30) + _mot("volt-os") + _mot("bblp") + _mot(r["code"])))

        def n_octets(n):
            b = b""
            while len(b) < n:
                m = s.recv(n - len(b))
                if not m:
                    raise Erreur("L'imprimante a coupé la liaison.")
                b += m
            return b

        def recevoir():
            t, l, k = n_octets(1)[0], 0, 0
            while True:
                o = n_octets(1)[0]
                l |= (o & 127) << k
                k += 7
                if not o & 128:
                    return t, n_octets(l)
        try:
            t, d = recevoir()
            if t != 0x20 or d[1]:
                raise Erreur("L'imprimante refuse le code d'accès. Relis-le sur son écran.")
            s.sendall(_paquet(0x82, b"\0\1" + _mot(f"device/{r['numero']}/report") + b"\0"))
            s.sendall(_paquet(0x30, _mot(f"device/{r['numero']}/request") + json.dumps({"pushing": {"sequence_id": "0", "command": "pushall", "version": 1, "push_target": 1}}).encode()))
            fin = time.monotonic() + delai
            while time.monotonic() < fin:
                t, d = recevoir()
                if t >> 4 == 9 and d[2] == 0x80:
                    raise Erreur("L'imprimante ne reconnaît pas ce numéro de série.")
                if t >> 4 != 3:
                    continue
                k = 2 + struct.unpack(">H", d[:2])[0] + (2 if t & 6 else 0)
                try:
                    p = json.loads(d[k:]).get("print", {})
                except ValueError:
                    continue
                if "gcode_state" in p:
                    s.sendall(b"\xe0\0")
                    return p, e
        except (socket.timeout, TimeoutError):
            pass
        except OSError:
            raise Erreur("La liaison avec l'imprimante a été coupée.")
    raise Erreur("L'imprimante ne répond pas. Vérifie son numéro de série.")


def phrase(p):
    etat = p.get("gcode_state", "")
    if etat != "RUNNING":
        return ETATS.get(etat, "L'imprimante est allumée, mais je ne comprends pas son état.")
    r = f"Impression à {p.get('mc_percent', 0)} %"
    m = int(p.get("mc_remaining_time") or 0)
    if m:
        h, mi = divmod(m, 60)
        r += ". Il reste environ " + (f"{h} heure{'s' if h > 1 else ''}" + (f" {mi}" if mi else "") if h else f"{mi} minute{'s' if mi > 1 else ''}")
    if p.get("total_layer_num"):
        r += f", couche {p.get('layer_num', 0)} sur {p['total_layer_num']}"
    return r + "."


def etat():
    try:
        r = json.load(open(REGLAGES, encoding="utf-8"))
    except (OSError, ValueError):
        return "L'imprimante n'est pas encore réglée. Ouvre le Centre, puis « Relier l'imprimante 3D »."
    try:
        return phrase(lire(r)[0])
    except Erreur as e:
        return str(e)


def regler(ip, numero, code):
    r = {"ip": ip.strip(), "numero": numero.strip().upper(), "code": code.strip()}
    p, r["empreinte"] = lire(r)
    os.makedirs(os.path.dirname(REGLAGES), exist_ok=True)
    f = os.open(REGLAGES, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    os.fchmod(f, 0o600)
    with os.fdopen(f, "w") as x:
        json.dump(r, x)
    return phrase(p)


if __name__ == "__main__":
    if sys.argv[1:] == ["--regler"]:       # ip, numéro et code arrivent par l'entrée standard, jamais dans la liste des programmes
        try:
            print(regler(*sys.stdin.read().split("\n")[:3]))
        except (Erreur, TypeError) as e:
            sys.exit(str(e) if isinstance(e, Erreur) else "Il manque une case.")
    else:
        print(etat())
