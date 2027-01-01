"""Fausse imprimante Bambu Lab (MQTT chiffré) : vérifie la lecture de l'état, les refus et l'empreinte. Ne remplace pas un essai sur une vraie imprimante."""
import json, os, ssl, struct, subprocess, sys, tempfile, threading, socket
t = tempfile.mkdtemp(); os.environ["HOME"] = t
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../systeme/usr/local/lib/volt/atelier"))
import imprimante as I
def cle(n):
    subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", f"{t}/{n}.k", "-out", f"{t}/{n}.c", "-days", "2", "-subj", f"/CN={n}"], check=True, capture_output=True)
    c = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); c.load_cert_chain(f"{t}/{n}.c", f"{t}/{n}.k"); return c
etat = {}
def serveur(ctx):
    s = socket.create_server(("127.0.0.1", 0))
    def un(c):
        try:
            c = ctx.wrap_socket(c, server_side=True)
            def p():
                b = c.recv(1)[0]; l = k = 0
                while True:
                    o = c.recv(1)[0]; l |= (o & 127) << k; k += 7
                    if o < 128: break
                d = b""
                while len(d) < l: d += c.recv(l - len(d))
                return b, d
            _, d = p(); u = d[10:]; mots = []
            while u: n = struct.unpack(">H", u[:2])[0]; mots.append(u[2:2 + n].decode()); u = u[2 + n:]
            bon = mots[1:] == ["bblp", "12345678"]
            c.sendall(bytes([0x20, 2, 0, 0 if bon else 5]))
            if not bon: return
            _, d = p(); assert b"device/01P00A/report" in d; c.sendall(bytes([0x90, 3, 0, 1, 0]))
            b, d = p(); assert b"pushall" in d
            for m in ({"info": {}}, {"print": {"wifi_signal": "-40dBm"}}, {"print": {**etat, "gros": "x" * 9000}}):
                c.sendall(I._paquet(0x30, I._mot("device/01P00A/report") + json.dumps(m).encode()))
            p()
        except (OSError, IndexError): pass
    def boucle():
        while True: threading.Thread(target=un, args=(s.accept()[0],), daemon=True).start()
    threading.Thread(target=boucle, daemon=True).start(); return s.getsockname()[1]
a, b = serveur(cle("a")), serveur(cle("b")); vrai = I.lire; port = [a]; I.lire = lambda r, **k: vrai(r, port=port[0], delai=3)
def ok(n, v, attendu): print("OK     " if attendu in v else "RATÉ   ", n, "→", v); return attendu in v
r = [ok("sans réglage", I.etat(), "pas encore réglée")]
etat.update(gcode_state="RUNNING", mc_percent=42, mc_remaining_time=95, layer_num=80, total_layer_num=190)
try: I.regler("127.0.0.1", "01p00a", "mauvais1"); r.append(False)
except I.Erreur as e: r.append(ok("mauvais code", str(e), "refuse le code"))
r.append(ok("réglage", I.regler(" 127.0.0.1", "01p00a ", "12345678"), "42 %"))
r.append(ok("droits du fichier", oct(os.stat(I.REGLAGES).st_mode & 0o777), "0o600"))
r.append(ok("en cours", I.etat(), "1 heure 35, couche 80 sur 190"))
for e, m in (("IDLE", "libre"), ("FINISH", "terminée"), ("PAUSE", "pause"), ("FAILED", "échoué"), ("TRUC", "ne comprends pas")): etat["gcode_state"] = e; r.append(ok(e, I.etat(), m))
port[0] = b; r.append(ok("autre appareil à la même adresse", I.etat(), "n'est pas l'imprimante enregistrée"))
port[0] = 1; r.append(ok("éteinte", I.etat(), "ne trouve pas"))
sys.exit(not all(r))
