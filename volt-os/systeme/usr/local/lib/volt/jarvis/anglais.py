"""Le prof d'anglais. On parle avec lui à voix haute ; il corrige, traduit, et donne des leçons. Tout se passe sur le PC.
Dans tout ce qu'il dit, l'anglais est entre accolades : chaque langue a sa voix."""
import datetime, difflib, hashlib, json, os, re, time, urllib.request

import actions, regles_en, reglages
from lecons import LECONS, NIVEAUX, THEMES

DOSSIER = os.path.expanduser("~/.local/share/jarvis")
SUIVI = os.path.join(DOSSIER, "anglais.json")
VOIX = os.path.join(DOSSIER, "voix", "en_US-joe-medium.onnx")
BASE = "https://huggingface.co/rhasspy/piper-voices/resolve/8d2c956a41f53fda9e69322732b123196795ab29/en/en_US/joe/medium/en_US-joe-medium.onnx"
EMPREINTES = {"": "abf4b998e34045cbd00eaf050de2de620f81ded6eb8b85a24b022a1c2b3f08d2", ".json": "9b91a652090ffa8a49e36569afa9acc8ead2b3a22a950e8e6ca11914f3e85d56"}
SCHEMA = {"type": "object", "required": ["correction", "erreur", "reponse", "traduction"], "properties": {k: {"type": "string"} for k in ("correction", "erreur", "reponse", "traduction")}}
COURT = {1: "Use only very easy words, the present tense, and sentences of 8 words or less.", 2: "Use simple everyday English and short sentences.", 3: "Use natural English, two sentences at most."}
VITESSE = {1: 1.3, 2: 1.12, 3: 1.0}


def voix_prete():
    """Télécharge la voix anglaise (60 Mo) la première fois, et vérifie que c'est la bonne. Rend True si elle est là."""
    for bout, empreinte in EMPREINTES.items():
        f = VOIX + bout
        if os.path.exists(f):
            continue
        os.makedirs(os.path.dirname(f), exist_ok=True)
        try:
            h = hashlib.sha256()
            with urllib.request.urlopen(BASE + bout, timeout=60) as r, open(f + ".part", "wb") as s:
                while x := r.read(1 << 18):
                    h.update(x)
                    s.write(x)
            if h.hexdigest() != empreinte:
                os.unlink(f + ".part")
                return False
            os.replace(f + ".part", f)
        except OSError:
            return False
    return True


# ---------------------------------------------------------------- comparer deux phrases anglaises
COURTES = [(r"\bcan'?t\b|\bcannot\b", "can not"), (r"\bwon't\b", "will not"), (r"n't\b", " not"), (r"\bi'?m\b", "i am"), (r"'re\b", " are"), (r"'ve\b", " have"), (r"'ll\b", " will"), (r"'d\b", " would"), (r"\blet's\b", "let us"),
           (r"\b(he|she|it|that|there|what|where|who|how|here)'s\b", r"\1 is"), (r"\bok\b", "okay"), (r"\btwo thousand (?:and )?twenty\b|\btwenty twenty\b", "2020")]
UNITES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
DIZAINES = "twenty thirty forty fifty sixty seventy eighty ninety".split()


def nombre(m):
    n = int(m.group())
    return UNITES[n] if n < 20 else DIZAINES[n // 10 - 2] + (" " + UNITES[n % 10] if n % 10 else "") if n < 100 else str(n)


def simple(t):
    """Une forme unique pour comparer : « I'm 25! » et « I am twenty-five » sont pareils."""
    t = t.lower().replace("’", "'")
    for a, b in COURTES:
        t = re.sub(a, b, t)
    t = re.sub(r"\b\d{1,2}\b(?::00)?", lambda m: nombre(re.match(r"\d+", m.group())), t)
    return " ".join(re.findall(r"[a-zà-ÿ0-9]+", t))


def proche(a, b):
    return difflib.SequenceMatcher(None, simple(a).split(), simple(b).split()).ratio()


FR = set("je tu il elle nous vous ils elles le la les un une des du et est suis es sont ai as avons avez ont pas ne que qui quoi comment pourquoi ou dans pour avec sur ce cette ca c'est j'ai mon ma mes ton ta veux peux dit dire veut anglais".split())
EN = set("i you he she it we they the a an and is am are have has do does did not to of in on at my your his her this that what where how why can will would like go went was were with for yes no".split())


def langue_de(t):
    """Pour ce qui est écrit au clavier : français ou anglais ?"""
    m = actions.plat(t).split()
    if re.search("[éèêàçùœ]", t.lower()):
        return "fr"
    return "fr" if sum(x in FR for x in m) > sum(x in EN for x in m) else "en"


def suivi():
    try:
        with open(SUIVI, encoding="utf-8") as f:
            return {"niveau": 1, "lecons": {}, "corriges": [], "minutes": 0, "cours": 0, **json.load(f)}
    except (OSError, ValueError):
        return {"niveau": 1, "lecons": {}, "corriges": [], "minutes": 0, "cours": 0}


def garder(s):
    os.makedirs(DOSSIER, exist_ok=True)
    with open(SUIVI + ".part", "w", encoding="utf-8") as f:
        json.dump(s, f, ensure_ascii=False)
    os.replace(SUIVI + ".part", SUIVI)


class Cours:
    def __init__(self, cerveau):
        self.cerveau = cerveau
        self.actif, self.prevu = False, None
        self.suivi = suivi()

    niveau = property(lambda s: s.suivi["niveau"])
    vitesse = property(lambda s: VITESSE[s.niveau])

    # ---------------------------------------------------------------- début, menus, fin
    def prevoir(self, quoi=""):
        """Appelé par l'action « anglais » : le cours commence juste après."""
        self.prevu = quoi or "theme:libre"

    def ouvrir(self):
        quoi, self.prevu = self.prevu, None
        if not self.actif:
            self.actif, self.debut, self.mode, self.theme, self.n = True, time.time(), "parler", "libre", 0
            self.fil, self.histoire, self.dit, self.corrections, self.question, self.repete, self.dernier = [], [], 0, [], None, None, ("", "")
            self.suivi["cours"] += 1
        yield from self.choisir(quoi)

    def choisir(self, quoi):
        """Un choix fait à la voix ou en cliquant : theme:restaurant, lecon:4, lecon:suite, niveau:2, revision, fin."""
        a, _, b = quoi.partition(":")
        if not self.actif:
            self.prevu = quoi
            yield from self.ouvrir()
        elif a == "fin":
            yield from self._fin()
        elif a == "niveau":
            self.suivi["niveau"] = max(1, min(3, int(b)))
            garder(self.suivi)
            yield self._dit(f"Niveau {NIVEAUX[self.niveau]}.")
            yield from self._relance()
        elif a == "lecon":
            yield from self._lecon(self._suivante() if b in ("", "suite") else max(1, min(len(LECONS), int(b))))
        elif a == "revision":
            yield from self._revision()
        else:
            self.mode, self.theme, self.question, self.repete, self.histoire = "parler", b if b in THEMES else "libre", None, None, []
            yield from self._premiere()

    def _suivante(self):
        """La première leçon pas encore réussie, à partir de son niveau."""
        if self.mode == "lecon" and self.n and self.n < len(LECONS):
            return self.n + 1
        debut = next(i for i, l in enumerate(LECONS, 1) if l[0] == self.niveau)
        return next((i for i in list(range(debut, len(LECONS) + 1)) + list(range(1, debut)) if self.suivi["lecons"].get(str(i), 0) < .7), 1)

    def _dit(self, t, fr=""):
        if "{" in t:
            self.dernier = (" ".join(re.findall(r"\{([^{}]*)\}", t)), fr)
        return "texte", t

    def _panneau(self):
        n = self.n if self.mode == "lecon" else 0
        d = {"mode": self.mode, "theme": self.theme, "niveau": self.niveau, "fil": self.fil[-4:], "question": self.question and self.question["fr"], "dit": self.dit, "corriges": len(self.corrections)}
        if n:
            l = LECONS[n - 1]
            d |= {"titre": f"Leçon {n} : {l[1]}", "regle": l[2], "exemples": l[3], "ou": [self.i, len(self.a_dire)], "bonnes": self.bonnes}
        elif self.mode == "revision":
            d |= {"titre": "Révision", "ou": [self.i, len(self.a_dire)], "bonnes": self.bonnes}
        d["lecons"] = [[i, l[0], l[1], self.suivi["lecons"].get(str(i))] for i, l in enumerate(LECONS, 1)]
        d["themes"] = {k: v[0] for k, v in THEMES.items()}
        d["a_revoir"] = len(self.suivi["corriges"])
        return "panneau", d

    def _fin(self):
        m, n = max(1, round((time.time() - self.debut) / 60)), len(self.corrections)
        self.suivi["minutes"] += m
        garder(self.suivi)
        self.actif = False
        yield "panneau", {"mode": "fin", "minutes": m, "dit": self.dit, "corrections": self.corrections[-12:], "total": self.suivi["minutes"], "cours": self.suivi["cours"]}
        yield "texte", (f"Fin du cours. {m} minute{'s' if m > 1 else ''}, {self.dit} phrase{'s' if self.dit > 1 else ''} en anglais, "
                        + ((f"{n} corrigées. Elles sont gardées" if n > 1 else "une corrigée. Elle est gardée") + " pour la prochaine révision." if n else "aucune faute à corriger." if self.dit else "à bientôt pour la suite."))

    # ---------------------------------------------------------------- ce qu'il répond
    def repondre(self, texte, langue=None):
        texte = re.sub(r"(?i)\ble son( suivant)", r"leçon\1", texte)      # « leçon suivante », souvent mal entendu
        langue = langue or langue_de(texte)
        c = self._commande(actions.plat(texte), langue)
        if c is not None:
            yield from c
        elif self.mode != "parler" and self.question:
            yield from self._verifier(texte, langue)
        elif langue == "fr":
            yield from self._aider(texte)
        else:
            yield from self._parler(texte)

    def _commande(self, p, langue):
        ch, n = lambda m: re.search(m, p), len(p.split())
        if n < 9 and ch(r"\b(fin|arrete[rz]?|arretons|termine[rz]?|finir|quitte[rz]?|stop)\b.*\b(cours|anglais|lecon|la|lesson|class)\b|^\s*(stop|fini|c'est fini|on arrete|j'arrete|au revoir|goodbye|good bye|bye|bye bye)\s*$"):
            return self._fin()
        if n < 9 and ch(r"\b(repete[rz]?|redis|redites|repeat|say (?:that|it) again|plus lentement|moins vite|slower|more slowly)\b"):
            return self._repeter()
        if n < 10 and ch(r"\btradui[ts]|\btraduction\b|\bveut dire quoi\b|\bqu'est ce que ca veut dire\b|\b(pas|rien) compris\b|\bcomprends? pas\b|\btranslate\b|\bwhat does (it|that) mean\b|^\s*i (do not|don't|didn't|did not) understand\s*$") and not (self.question and langue == "en"):
            return self._traduire()
        if self.question and n < 7 and ch(r"^\s*(passe|suivante?|question suivante|next|skip|(je )?(ne )?sais pas|je (ne )?sais (pas|plus)|aucune idee|i do not know|i don't know|no idea)\s*$"):
            return self._verifier("", langue)
        if mm := ch(r"^\s*let'?s talk about (?:the |a |my )?(?:(restaurant)|(travel|travell?ing|trips?|holidays?)|(job interview|interview)|(workshop|machines?)|(work|job))\s*$"):
            return self.choisir("theme:" + ("restaurant", "voyage", "entretien", "atelier", "travail")[mm.lastindex - 1])
        if langue != "fr" and not ch(r"\b(lecons?|revisons|reviser|parlons|plus (facile|difficile|dur|simple))\b|^\s*(lesson (number )?\d+|next lesson|revision|easier|harder)( please)?\s*$"):
            return None
        if mm := ch(r"\b(?:lecons?|lesson)\b\s*(?:numero |number )?(\d+|suivante|next)?"):
            return self.choisir("lecon:" + (mm.group(1) if (mm.group(1) or "").isdigit() else "suite"))
        if ch(r"\brevis(er?|ons|ion)s?\b"):
            return self.choisir("revision")
        if n < 9 and ch(r"\bplus (facile|simple)|\btrop (dur|difficile|complique)|\beasier\b"):
            return self.choisir(f"niveau:{self.niveau - 1}")
        if n < 9 and ch(r"\bplus (dur|difficile|complique)|\btrop (facile|simple)|\bharder\b"):
            return self.choisir(f"niveau:{self.niveau + 1}")
        for k, m in (("restaurant", r"restaurant|restau"), ("voyage", r"voyages?|vacances|touriste"), ("entretien", r"entretien|embauche"), ("atelier", r"atelier|machines?|pannes?"), ("travail", r"travail|boulot|collegues?"), ("libre", r"libre|autre chose|autre sujet|autre theme|change de (?:theme|sujet)")):
            if n < 9 and ch(r"\b(theme|parlons|parler|on parle|passe|sujet|autre|libre|simule|joue)\b") and ch(rf"\b({m})\b"):
                return self.choisir("theme:" + k)
        return None

    def _repeter(self):
        if self.repete or not self.question:
            yield "texte", "{" + (self.repete or self.dernier[0] or "I'm listening.") + "}"
        else:
            yield "texte", self._enonce()

    def _traduire(self):
        en, fr = self.dernier
        if en and not fr:
            r = self.cerveau.json([{"role": "user", "content": f"Traduis en français, sans rien ajouter : {en}"}], {"type": "object", "required": ["traduction"], "properties": {"traduction": {"type": "string"}}}, 120)
            fr = (r or {}).get("traduction", "")
        yield "texte", f"Ça veut dire : {fr}" if fr else "Je n'arrive pas à traduire ça."

    def _relance(self):
        if self.question:
            yield "texte", self._enonce()
        elif self.dernier[0]:
            yield "texte", "{" + self.dernier[0] + "}"
        yield self._panneau()

    # ---------------------------------------------------------------- la conversation
    def _consigne(self):
        return (f"You are Jarvis, a friendly English teacher. You talk with {reglages.prenom()}, a French adult who is learning English ({['beginner', 'intermediate', 'advanced'][self.niveau - 1]}). Scene: {THEMES[self.theme][1]}. "
                "Answer in JSON with four keys. "
                "correction: the student's last sentence, with only its grammar mistakes fixed. Never rephrase, never improve the style, keep every word that is not wrong. If it is already correct, copy it exactly. "
                "erreur: en français, une phrase courte qui explique la faute. Vide s'il n'y a pas de faute. "
                f"reponse: your answer to the student, in English. Stay in the scene, react to what he said, then ask ONE new question. {COURT[self.niveau]} "
                "traduction: the French translation of reponse.")

    PREMIERES = {"libre": ("Hello! How was your day?", "Bonjour ! Comment s'est passée votre journée ?"), "travail": ("Hi! What are you working on today?", "Salut ! Sur quoi travaillez-vous aujourd'hui ?"), "atelier": ("Hello. The machine has stopped. What is the problem?", "Bonjour. La machine s'est arrêtée. Quel est le problème ?"),
                 "restaurant": ("Good evening, and welcome! Do you have a reservation?", "Bonsoir et bienvenue ! Avez-vous une réservation ?"), "voyage": ("Hello, can I help you? Where do you want to go?", "Bonjour, puis-je vous aider ? Où voulez-vous aller ?"), "entretien": ("Good morning. Please sit down. Can you tell me about yourself?", "Bonjour. Asseyez-vous. Pouvez-vous vous présenter ?")}

    def _premiere(self):
        en, fr = self.PREMIERES[self.theme]
        self.histoire.append({"role": "assistant", "content": en})
        self.fil.append({"jarvis": en, "fr": fr})
        yield self._panneau()
        yield self._dit("{" + en + "}", fr)

    def _parler(self, texte):
        r = self.cerveau.json([{"role": "system", "content": self._consigne()}] + self.histoire[-8:] + [{"role": "user", "content": texte}], SCHEMA, 320)
        if not r or not str(r.get("reponse", "")).strip():
            yield "texte", "Mon modèle de langage ne répond pas. Réessayez dans un instant."
            return
        self.dit += 1
        propre = lambda k: re.sub(r"[{}]", "", str(r.get(k) or "")).strip()
        juste, rep, fr = propre("correction"), propre("reponse"), propre("traduction")
        # Un petit modèle invente parfois une faute : on ne corrige que si la phrase change vraiment, et pas trop
        if not juste or simple(juste) == simple(texte):      # les deux fautes que le modèle laisse parfois passer
            juste = re.sub(r"(?i)\bI have ((?:\d+|[a-z]+(?:[- ][a-z]+)?) years)(?: old)?\b(?! of)", r"I am \1 old", re.sub(r"(?i)\bI(?: am|'m) agree\b", "I agree", texte))
        faux = bool(juste) and simple(juste) != simple(texte) and proche(juste, texte) > .34
        e = {"vous": texte, "jarvis": rep, "fr": fr}
        regle = regles_en.expliquer(simple(texte), simple(juste)) if faux else None
        if faux and not regle:      # pas une faute connue : on lui demande si la phrase était vraiment fausse
            d = self.cerveau.json([{"role": "user", "content": f'Is this spoken English sentence grammatically acceptable, even if it could be said differently? Sentence: "{texte}"'}],
                                  {"type": "object", "required": ["acceptable"], "properties": {"acceptable": {"type": "boolean"}}}, 20)
            faux = not (d or {}).get("acceptable", False)
        if faux:
            p = propre("erreur")
            e |= {"juste": juste, "pourquoi": regle[0] if regle else p if 8 < len(p) < 190 and langue_de(p) == "fr" else ""}
            if regle and regle[1]:
                e["lecon"] = regle[1]
            self._noter(texte, juste, e["pourquoi"])
        self.histoire += [{"role": "user", "content": texte}, {"role": "assistant", "content": rep}]
        self.fil.append(e)
        yield self._panneau()
        if faux:
            yield "texte", "On dit plutôt : {" + juste + "}"
            if e["pourquoi"]:
                yield "source", e["pourquoi"]
        yield self._dit("{" + rep + "}", fr)

    def _noter(self, faux, juste, pourquoi):
        self.corrections.append([faux, juste, pourquoi])
        c = [x for x in self.suivi["corriges"] if x[1] != juste] + [[faux, juste, pourquoi, datetime.date.today().isoformat()]]
        self.suivi["corriges"] = c[-60:]
        garder(self.suivi)

    def _aider(self, texte):
        """Il a parlé français : on lui donne la phrase en anglais, et il la répète."""
        t = re.sub(r"(?i)^\s*(?:jarvis\s*,?\s*)?(?:comment (?:est-ce qu'|est ce qu')?(?:on dit|dit[- ]on|je dis|tu dis|dire)|traduis(?:-moi)?)\s*:?\s*|\s*(?:en anglais)?\s*[?.!]*\s*$", "", texte).strip() or texte
        r = self.cerveau.json([{"role": "user", "content": f"Traduis cette phrase française en anglais simple et naturel. Donne seulement la traduction. Phrase : {t}"}], {"type": "object", "required": ["anglais"], "properties": {"anglais": {"type": "string"}}}, 120)
        en = re.sub(r"[{}]", "", str((r or {}).get("anglais", ""))).strip()
        if not en:
            yield "texte", "Je n'ai pas réussi à traduire. Essayez avec d'autres mots."
            return
        self.fil.append({"vous": t, "aide": en})
        yield self._panneau()
        yield self._dit("En anglais : {" + en + "} À vous.", t)

    # ---------------------------------------------------------------- les leçons et la révision
    def _lecon(self, n):
        _, titre, regle, exemples, q = LECONS[n - 1]
        self.mode, self.n, self.i, self.bonnes, self.repete, self.fil = "lecon", n, 0, 0, None, []
        self.a_dire = [{"fr": f, "ok": r, "enonce": f"Comment dit-on : {f}"} for f, r in q]
        self.question = self.a_dire[0]
        yield self._panneau()
        yield "texte", f"Leçon {n}. {titre.split(' : ')[0]}."
        yield "texte", regle
        for en, fr in exemples:
            yield "texte", "{" + en + "} " + fr
        yield "texte", "À vous. " + self._enonce()

    def _revision(self):
        l = self.suivi["corriges"][:5]
        if not l:
            yield "texte", "Vous n'avez encore rien à réviser. Parlons un peu d'abord."
            yield from self.choisir("theme:libre")
            return
        self.mode, self.n, self.i, self.bonnes, self.repete, self.fil = "revision", 0, 0, 0, None, []
        self.a_dire = [{"fr": x[0], "ok": [x[1]], "enonce": "Corrigez cette phrase : {" + x[0] + "}", "pourquoi": x[2]} for x in l]
        self.question = self.a_dire[0]
        yield self._panneau()
        yield "texte", ("Révision. " + (f"Voici {len(l)} phrases que vous aviez mal dites. " if len(l) > 1 else "Voici une phrase que vous aviez mal dite. ")) + self._enonce()

    def _enonce(self):
        return self.question["enonce"]

    def _verifier(self, texte, langue):
        q = self.question
        if self.repete:      # il vient de répéter la bonne phrase : on continue, qu'elle soit parfaite ou non
            bon = proche(texte, self.repete) > .8
            self.repete = None
            yield "texte", "Voilà." if bon else "D'accord, on y reviendra."
            yield from self._suite()
            return
        self.dit += bool(texte)
        bon = bool(texte) and any(simple(texte) == simple(r) for r in q["ok"])
        juste = max(q["ok"], key=lambda r: proche(texte, r)) if texte else q["ok"][0]
        juste = juste[0].upper() + juste[1:] + ("?" if re.match(r"(?i)(are|is|do|does|did|can|could|may|have you|where|what|how|who|when|why)\b", juste) else "" if juste[-1] in ".?!" else ".")
        self.fil.append({"consigne": q["fr"], "vous": texte, "juste": "" if bon else juste, "bon": bon, "pourquoi": q.get("pourquoi", "") if not bon else ""})
        if bon:
            self.bonnes += 1
            if self.mode == "revision":      # il le sait maintenant : on l'enlève de la liste
                self.suivi["corriges"] = [x for x in self.suivi["corriges"] if x[1] != q["ok"][0]]
                garder(self.suivi)
            yield self._panneau()
            yield "texte", ("{Perfect!}", "{Very good!}", "{That's right!}")[self.i % 3]
            yield from self._suite()
            return
        if texte and self.mode == "lecon" and langue != "fr":      # elle reviendra dans la révision
            regle = regles_en.expliquer(simple(texte), simple(juste))
            self._noter(texte, juste, regle[0] if regle else "")
        self.repete = juste
        yield self._panneau()
        yield self._dit(("Presque. " if texte and proche(texte, juste) > .7 else "") + "Je dirais : {" + juste + "} Répétez.", q["fr"])

    def _suite(self):
        self.i += 1
        if self.i < len(self.a_dire):
            self.question = self.a_dire[self.i]
            yield self._panneau()
            yield "texte", self._enonce()
            return
        n = len(self.a_dire)
        if self.mode == "lecon":
            k = str(self.n)
            self.suivi["lecons"][k] = max(self.suivi["lecons"].get(k, 0), round(self.bonnes / n, 2))
            garder(self.suivi)
        self.question = None
        yield self._panneau()
        yield "texte", (f"{'Leçon' if self.mode == 'lecon' else 'Révision'} terminée : {self.bonnes} sur {n}. " + ("Bravo. " if self.bonnes == n else "") + "Dites « leçon suivante », ou parlons un peu.")
        en, fr = ("What do you want to talk about?", "De quoi voulez-vous parler ?")
        self.mode, self.theme, self.histoire = "parler" if self.mode == "revision" else self.mode, "libre", [{"role": "assistant", "content": en}]
        yield self._dit("{" + en + "}", fr)
