"""Trouve les fautes. Grammalecte répond tout de suite ; LanguageTool, s'il est installé, cherche ce que le premier a raté. Rien ne sort du PC."""
import json, os, re, socket, subprocess, time, urllib.parse, urllib.request
from collections import namedtuple

import astuces

# Une faute : où elle est, ce qu'il faut écrire, pourquoi, et sa famille
Faute = namedtuple("Faute", "debut fin mots pourquoi cle source")
SANS = {"apos", "nbsp", "typo", "liga", "unit", "num", "esp", "tab", "ocr", "date", "space", "chim"}   # de la mise en forme, pas des fautes
ORDRE = ["conf", "vmode", "infi", "ppas", "conj", "gn"]
MOTS = os.path.expanduser("~/.config/volt/correcteur-mots.txt")
METIER = set("gravage épure diélectrique grafcet ladder ilot ok usinage désaccoupler rebuter rebutée rebuté réarmer réarmement shunter shunté cadencement poka yoke kanban convoyeur opercule préhenseur ébavurage".split())
DESSINS = re.compile("[\U00010000-\U0010FFFF\u2600-\u27BF\uFE0F]")      # les emojis gênent l'analyse
RENFORT = "/opt/volt-correcteur/LanguageTool"


def lexique():
    try:
        with open(MOTS, encoding="utf-8") as f:
            return {l.strip().lower() for l in f if l.strip()}
    except OSError:
        return set()


def apprendre(mot):
    os.makedirs(os.path.dirname(MOTS), exist_ok=True)
    with open(MOTS, "a", encoding="utf-8") as f:
        f.write(mot.strip() + "\n")


def propre(t):
    t = re.sub(r"\s+", " ", t.replace("\u00a0", " ")).strip()
    return t + ("" if t.endswith((".", "!", "?", "»", "…")) else ".")


class Moteur:
    def __init__(self):
        import grammalecte
        self.g = grammalecte.GrammarChecker("fr")
        self.orth = self.g.getSpellChecker()
        self.perso = lexique() | METIER
        self.renfort = None

    def connu(self, mot):
        return mot.lower() in self.perso

    def verifier(self, texte):
        """Les fautes vues par Grammalecte, dans l'ordre du texte."""
        r, debut = [], 0
        for par in texte.split("\n"):
            if par.strip():
                r += [f._replace(debut=f.debut + debut, fin=f.fin + debut) for f in self._paragraphe(par)]
            debut += len(par) + 1
        return r

    def _paragraphe(self, par):
        g, s = self.g.getParagraphErrors(DESSINS.sub(" ", par), bSpellSugg=True)
        groupes = {}
        for e in g:
            regle = e.get("sRuleId") or ""
            if e.get("sType") in SANS or not e.get("aSuggestions"):
                continue
            groupes.setdefault(re.sub(r"(__b\d+).*", r"\1", regle) + f"/{e['nStart'] // 400}", []).append(e)
        r = []
        for l in groupes.values():
            # « Ils mange » : ils mangent, ou il mange. Ce sont deux façons de corriger la même faute.
            while l:
                e, l = l[0], l[1:]
                proches = [x for x in l if abs(x["nStart"] - e["nEnd"]) < 25 or abs(e["nStart"] - x["nEnd"]) < 25]
                l = [x for x in l if x not in proches]
                if proches and e["sType"] in ("conj", "gn"):
                    tout = [e] + proches
                    d, f = min(x["nStart"] for x in tout), max(x["nEnd"] for x in tout)
                    mots = [par[d:x["nStart"]] + m.strip() + par[x["nEnd"]:f] for x in tout for m in x["aSuggestions"][:2]]
                else:
                    l = proches + l
                    d, f, mots = e["nStart"], e["nEnd"], [str(m) for m in e["aSuggestions"][:6]]
                while f > d and par[f - 1] == " ":      # « au atelier » : la zone mange l'espace, la correction aussi
                    f -= 1
                    mots = [m.rstrip() if m.rstrip()[-1:] not in "’'" else m.rstrip() + "\0" for m in mots]
                r.append(Faute(d, f, tuple(dict.fromkeys(m.replace("’", "'") for m in mots)), propre(e.get("sMessage") or ""), astuces.cle(e["sRuleId"], e["sType"], par[d:f], mots[0].rstrip("\0") if mots else ""), e["sType"]))
        for e in s:
            mot = par[e["nStart"]:e["nEnd"]]
            if self.connu(mot) or re.search(r"[\d_@/\\]", mot) or (mot.isupper() and len(mot) < 7):
                continue
            # un mot inconnu dans une zone déjà corrigée : une seule faute suffit
            if any(f.debut < e["nEnd"] and e["nStart"] < f.fin for f in r):
                continue
            r.append(Faute(e["nStart"], e["nEnd"], tuple(str(m).replace("’", "'") for m in (e.get("aSuggestions") or [])[:6]), "Ce mot n'est pas dans le dictionnaire.", "mot", "orth"))
        # deux fautes au même endroit : on garde la plus sûre
        r.sort(key=lambda f: (ORDRE.index(f.source) if f.source in ORDRE else 9, f.debut))
        garde = []
        for f in r:
            if not any(x.debut < f.fin and f.debut < x.fin for x in garde):
                garde.append(f)
        return sorted(garde, key=lambda f: f.debut)

    # --- le renfort
    def complet(self, texte):
        """Grammalecte, puis ce que LanguageTool voit en plus."""
        r = self.verifier(texte)
        if self.renfort is None:
            self.renfort = Renfort() if os.path.isdir(RENFORT) else False
        if not self.renfort:
            return r
        for f, d, e in self.renfort.verifier(texte):      # d, e : toute la zone vue par LanguageTool, plus large que le mot à changer
            mot = texte[f.debut:f.fin]
            if not any(x.debut < e and d < x.fin for x in r) and not (f.cle == "mot" and (self.connu(mot) or self.orth.isValid(mot))):
                r.append(f)
        return sorted(r, key=lambda f: f.debut)

    def fermer(self):
        if self.renfort:
            self.renfort.fermer()


def remplacer(texte, f, mot):
    """Met le mot corrigé à la place de la faute. \\0 : il se colle au mot suivant (l'atelier)."""
    colle = mot.endswith("\0")
    suite = texte[f.fin:]
    return texte[:f.debut] + mot.rstrip("\0") + (suite.lstrip(" ") if colle else suite)


def corriger_tout(texte, trouver, maxi=300):
    """Corrige faute après faute, en relisant à chaque fois : corriger un mot en répare souvent un autre. Rend (texte, [(avant, après, faute)])."""
    faits, passe = [], set()
    for _ in range(maxi):
        l = [f for f in trouver(texte) if f.mots and f.cle != "mot" and (texte[max(0, f.debut - 12):f.fin + 12], f.mots) not in passe]
        if not l:
            break
        f = min(l, key=lambda f: (ORDRE.index(f.source) if f.source in ORDRE else 9, f.debut))
        passe.add((texte[max(0, f.debut - 12):f.fin + 12], f.mots))
        faits.append((texte[f.debut:f.fin], f.mots[0].rstrip("\0"), f))
        texte = remplacer(texte, f, f.mots[0])
    return texte, faits


class Renfort:
    """LanguageTool, démarré à la demande. Il n'écoute que ce PC et s'arrête avec le correcteur."""
    def __init__(self):
        self.p = None
        self.port = None

    def demarrer(self):
        if self.p and self.p.poll() is None:
            return True
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            self.port = s.getsockname()[1]
        try:
            self.p = subprocess.Popen(["setpriv", "--pdeathsig", "TERM", "java", "-Xmx700m", "-cp", "languagetool-server.jar", "org.languagetool.server.HTTPServer", "--port", str(self.port)],
                                      cwd=RENFORT, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        except OSError:
            return False
        for _ in range(120):
            if self.p.poll() is not None:
                return False
            try:
                urllib.request.urlopen(f"http://127.0.0.1:{self.port}/v2/languages", timeout=2).close()
                return True
            except OSError:
                time.sleep(.25)
        return False

    def verifier(self, texte):
        if not texte.strip() or not self.demarrer():
            return []
        try:
            d = urllib.parse.urlencode({"text": texte, "language": "fr", "level": "picky", "disabledCategories": "TYPOGRAPHY,STYLE,REDUNDANCY,CAT_TYPOGRAPHIE,CAT_TOURS_CRITIQUES,REPETITIONS_STYLE,CAT_REGLES_DE_BASE"}).encode()
            with urllib.request.urlopen(f"http://127.0.0.1:{self.port}/v2/check", d, timeout=60) as f:
                l = json.load(f)["matches"]
        except (OSError, ValueError, KeyError):
            return []
        # LanguageTool compte comme JavaScript : un emoji vaut deux
        place, n = {}, 0
        for i, c in enumerate(texte):
            place[n] = i
            n += 2 if ord(c) > 0xFFFF else 1
        place[n] = len(texte)
        r = []
        for m in l:
            a, b = place.get(m["offset"]), place.get(m["offset"] + m["length"])
            mots = tuple(x["value"] for x in m["replacements"][:6])
            if a is None or b is None or not mots or m["rule"]["category"]["id"] in ("TYPOGRAPHY", "STYLE", "REDUNDANCY"):
                continue
            # « capteurs son » → « capteurs sont » : on ne montre que le mot qui change
            av, zone = texte[a:b], (a, b)
            while " " in av and all(x.split(" ")[0] == av.split(" ")[0] and " " in x for x in mots[:1]):
                k = len(av.split(" ")[0]) + 1
                a, av, mots = a + k, av[k:], tuple(x[k:] for x in mots if x.startswith(av[:k]))
            while " " in av and mots[0].split(" ")[-1] == av.split(" ")[-1] and " " in mots[0]:
                k = len(av.split(" ")[-1]) + 1
                fin = av[-k:]
                b, av, mots = b - k, av[:-k], tuple(x[:-k] for x in mots if x.endswith(fin))
            if mots and av.strip():
                r.append((Faute(a, b, mots, propre(m["message"]), "mot" if m["rule"]["category"]["id"] == "TYPOS" else astuces.cle(m["rule"]["id"], "", av, mots[0]), "lt"), *zone))
        return r

    def fermer(self):
        if self.p and self.p.poll() is None:
            self.p.terminate()
        self.p = None
