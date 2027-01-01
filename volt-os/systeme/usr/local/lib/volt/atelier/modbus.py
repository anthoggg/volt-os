"""Petit îlot d'entrées-sorties Modbus TCP. L'automate vient lire les capteurs et écrire les sorties, comme sur un vrai îlot déporté."""
import socketserver, struct, threading, time


class Ilot:
    def __init__(self, entrees, sorties, mots=16):
        self.entrees, self.sorties, self.mots = [0] * entrees, [0] * sorties, [0] * mots
        self.verrou, self.dernier = threading.Lock(), 0.0
        self.serveur = None

    def relie(self, delai=1.0):
        """Vrai si l'automate a écrit les sorties il y a moins d'une seconde."""
        return time.monotonic() - self.dernier < delai

    def repondre(self, f, d):
        def bits(t):
            a, n = struct.unpack(">HH", d[:4])
            if not 1 <= n <= 2000 or a + n > len(t):
                raise ValueError(2)
            o = bytearray((n + 7) // 8)
            for i in range(n):
                o[i // 8] |= bool(t[a + i]) << i % 8
            return bytes([f, len(o)]) + bytes(o)

        def mots():
            a, n = struct.unpack(">HH", d[:4])
            if not 1 <= n <= 125 or a + n > len(self.mots):
                raise ValueError(2)
            return bytes([f, 2 * n]) + struct.pack(f">{n}H", *self.mots[a:a + n])

        with self.verrou:
            if f == 1:
                return bits(self.sorties)
            if f == 2:
                return bits(self.entrees)
            if f in (3, 4):
                return mots()
            a, v = struct.unpack(">HH", d[:4])
            if f == 5:
                if a >= len(self.sorties):
                    raise ValueError(2)
                self.sorties[a] = int(v == 0xFF00)
            elif f == 6:
                if a >= len(self.mots):
                    raise ValueError(2)
                self.mots[a] = v
            elif f == 15:
                if not 1 <= v <= 1968 or a + v > len(self.sorties) or len(d) < 5 + (v + 7) // 8:
                    raise ValueError(2)
                for i in range(v):
                    self.sorties[a + i] = d[5 + i // 8] >> i % 8 & 1
            elif f == 16:
                if not 1 <= v <= 123 or a + v > len(self.mots) or len(d) < 5 + 2 * v:
                    raise ValueError(2)
                self.mots[a:a + v] = struct.unpack(f">{v}H", d[5:5 + 2 * v])
            else:
                raise ValueError(1)
            if f in (5, 15):
                self.dernier = time.monotonic()
            return bytes([f]) + d[:4]

    def servir(self, port=5020, adresse="127.0.0.1"):
        ilot = self

        class Liaison(socketserver.BaseRequestHandler):
            def lire(self, n):
                b = b""
                while len(b) < n:
                    m = self.request.recv(n - len(b))
                    if not m:
                        raise ConnectionError
                    b += m
                return b

            def handle(self):
                self.request.settimeout(60)
                try:
                    while True:
                        t, p, n, u = struct.unpack(">HHHB", self.lire(7))
                        if p or not 2 <= n <= 254:
                            return
                        d = self.lire(n - 1)
                        try:
                            r = ilot.repondre(d[0], d[1:])
                        except (ValueError, struct.error) as e:
                            r = bytes([d[0] | 0x80, e.args[0] if isinstance(e, ValueError) and e.args[0] in (1, 2) else 3])
                        self.request.sendall(struct.pack(">HHHB", t, 0, len(r) + 1, u) + r)
                except (ConnectionError, OSError):
                    pass

        class Serveur(socketserver.ThreadingTCPServer):
            allow_reuse_address, daemon_threads = True, True

        self.serveur = Serveur((adresse, port), Liaison)
        threading.Thread(target=self.serveur.serve_forever, daemon=True).start()
        return self.serveur.server_address[1]

    def arreter(self):
        if self.serveur:
            self.serveur.shutdown()
            self.serveur.server_close()
