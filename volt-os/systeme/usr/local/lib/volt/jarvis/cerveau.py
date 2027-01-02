"""Le cerveau de Jarvis : un modèle de langage qui tourne sur le PC, avec Ollama."""
import datetime, json, os, re, subprocess, time, urllib.parse, urllib.request

import actions, memoire, reglages

RACINE = "/opt/volt-jarvis"
PORT = 11436  # un port à part, pour ne pas gêner un Ollama déjà installé. Il n'écoute que ce PC.
URL = f"http://127.0.0.1:{PORT}"
MODELES = os.path.expanduser("~/.local/share/jarvis/modeles")
SAVOIR = re.compile(r"\b(?:qui (?:est|etait|sont|etaient)(?: ce que c'est)?|c'est quoi|c'est qui|qu'est ce (?:que c'est (?:que |qu')|que |qu')|(?:parle|parlez) moi (?:d'|de |du |des )|(?:definition|histoire|vie) (?:d'|de |du |des ))\s*")
# Une vraie question se passe de l'outil : la réponse vient deux à trois fois plus vite
QUESTION = re.compile(r"\s*(?:(?:he|hey|dis|ok)\s+)?(?:jarvis\s+)?(?:et|pourquoi|comment|qui|que|quels?|quelles?|qu'est|c'est quoi|ou|quand|combien|est ce qu|explique|raconte|parle|donne|dis moi|definition|penses|connais|sais tu|quoi)\b")


def modele():
    m = reglages.lire("modele")
    if m:
        return m
    try:
        return open(RACINE + "/modele").read().strip()
    except OSError:
        return "qwen3.5:4b"


def environnement():
    return {**os.environ, "OLLAMA_HOST": f"127.0.0.1:{PORT}", "OLLAMA_MODELS": MODELES, "OLLAMA_NO_CLOUD": "1", "OLLAMA_NOHISTORY": "1",
            "OLLAMA_KEEP_ALIVE": "10m", "OLLAMA_NUM_PARALLEL": "1", "OLLAMA_CONTEXT_LENGTH": "4096", "OLLAMA_FLASH_ATTENTION": "1"}


class Cerveau:
    def __init__(self):
        self.serveur = None
        self.memoire = []      # les derniers échanges, oubliés à la fermeture
        self.attente = None    # action qui attend un oui
        self.arret = False
        self.action = ""       # la dernière action reconnue, pour ranger le souvenir au bon endroit

    # --- Ollama ne tourne que pendant que Jarvis est ouvert
    def demarrer(self):
        if not self._repond():
            os.makedirs(MODELES, exist_ok=True)
            # setpriv : si Jarvis s'arrête brutalement, Ollama s'arrête aussi
            self.serveur = subprocess.Popen(["setpriv", "--pdeathsig", "TERM", RACINE + "/ollama/bin/ollama", "serve"], env=environnement(), start_new_session=True,
                                            stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            for _ in range(60):
                if self._repond():
                    break
                time.sleep(0.5)

    def prechauffer(self):
        """Charge le modèle à l'avance : la première réponse arrive plus vite."""
        try:
            for _ in self._discuter([{"role": "system", "content": self._consigne(True)}, {"role": "user", "content": "Bonjour"}], True, 1):
                pass
        except OSError:
            pass

    def fermer(self):
        if self.serveur:
            self.serveur.terminate()
            self.serveur = None

    def _repond(self):
        try:
            urllib.request.urlopen(URL + "/api/version", timeout=1).close()
            return True
        except OSError:
            return False

    def _consigne(self, outils):
        m = datetime.datetime.now()
        return (f"Tu es Jarvis, l'assistant vocal de {reglages.prenom()}, sur son PC sous Volt OS (Linux, Debian 13). "
                "Réponds en français, en une à trois phrases courtes, lues à voix haute : ni liste, ni emoji, ni symbole. "
                "Tu es courtois, efficace, avec une pointe d'humour, et tu vouvoies. "
                + ("Pour agir sur le PC, appelle l'outil agir. Ne dis jamais avoir agi sans l'avoir appelé. Pour discuter, réponds sans outil. " if outils else
                   "Ne prétends pas agir sur le PC. ")
                + (f"Ce qu'il t'a demandé de retenir sur lui : {' ; '.join(f['v'] for f in memoire.faits()[-15:])}. " if memoire.faits() else "")
                + "Si tu n'es pas sûr d'un fait, dis-le au lieu d'inventer. Tu ne connais pas l'actualité récente. "
                f"Nous sommes le {actions.JOURS[m.weekday()]} {m.day} {actions.MOIS[m.month - 1]} {m.year}.")

    def _outil(self):
        liste = " ; ".join(f"{n} = {d}" + (f" (valeur : {v})" if v else "") for n, (d, v) in actions.ACTIONS.items())
        return [{"type": "function", "function": {
            "name": "agir", "description": "Agit sur le PC de l'utilisateur. Actions possibles : " + liste,
            "parameters": {"type": "object", "required": ["action"], "properties": {
                "action": {"type": "string", "enum": list(actions.ACTIONS)}, "valeur": {"type": "string"}}}}}]

    def _discuter(self, messages, outils, limite=400):
        corps = {"model": modele(), "messages": messages, "stream": True, "think": False,
                 "options": {"temperature": 0.2, "num_predict": limite, "num_ctx": 4096}}
        if outils:
            corps["tools"] = self._outil()
        r = urllib.request.Request(URL + "/api/chat", json.dumps(corps).encode(), {"Content-Type": "application/json"})
        with urllib.request.urlopen(r, timeout=180) as f:
            for ligne in f:
                if self.arret:
                    return
                d = json.loads(ligne)
                if d.get("error"):
                    raise OSError(d["error"])
                yield d.get("message", {})

    def json(self, messages, schema, limite=300):
        """Une réponse rangée, pour le cours d'anglais. None si le modèle n'a pas répondu correctement."""
        corps = {"model": modele(), "messages": messages, "stream": False, "think": False, "format": schema,
                 "options": {"temperature": 0.2, "num_predict": limite, "num_ctx": 4096}}
        r = urllib.request.Request(URL + "/api/chat", json.dumps(corps).encode(), {"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(r, timeout=180) as f:
                d = json.loads(json.load(f)["message"]["content"])
            return d if isinstance(d, dict) else None
        except (OSError, ValueError, KeyError) as e:
            print("Ollama :", e)
            return None

    def _wikipedia(self, texte):
        """Un petit modèle se trompe facilement sur les faits : on lui donne le début de l'article Wikipédia."""
        p = actions.plat(texte)
        m = SAVOIR.search(p)
        if not m or not reglages.lire("internet"):
            return None
        sujet = re.sub(r"^(?:un|une|le|la|les|des|du|de|ce|cet|cette)\s+|^l['’]", "", texte[m.end():].strip(" ?.!"), flags=re.I).strip()
        if len(sujet) < 2 or len(sujet) > 80:
            return None
        base = "https://fr.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=extracts|pageprops&ppprop=disambiguation&exintro=1&explaintext=1&exsentences=4&"
        titre = sujet[0].upper() + sujet[1:]
        for quoi in ("titles=" + urllib.parse.quote(titre), "generator=search&gsrlimit=1&gsrsearch=" + urllib.parse.quote(sujet)):
            try:  # d'abord l'article qui porte ce nom, sinon le premier résultat de recherche
                page = next(iter(actions.telecharger_json(base + quoi)["query"]["pages"].values()))
                if page.get("extract") and "pageprops" not in page:
                    return page["title"], page["extract"][:1200]
            except (OSError, ValueError, KeyError, StopIteration):
                pass
        return None

    def _agir(self, nom, valeur, prevenir):
        if nom in actions.A_CONFIRMER:
            self.attente = (nom, valeur)
            return actions.A_CONFIRMER[nom]
        return actions.executer(nom, valeur, prevenir)

    def repondre(self, texte, prevenir=None):
        """Rend la réponse par morceaux : ("texte", …) à dire, ("source", …) à afficher seulement."""
        self.arret = False
        if self.attente:
            (nom, valeur), self.attente = self.attente, None
            if re.match(r"\s*(oui|ouais|louis|ok|d'accord|vas y|je confirme|confirme|bien sur|allez)\b", actions.plat(texte)):
                yield "texte", actions.executer(nom, valeur, prevenir)
                return
            if re.match(r"\s*(non|no|nan|annule|surtout pas|laisse)\b", actions.plat(texte)):
                yield "texte", "Très bien, je ne fais rien."
                return
        connu = actions.comprendre(texte)
        self.action = connu[0] if connu else ""
        if connu:
            direct = connu[0] == "veille"  # demandé mot pour mot : pas besoin de confirmer
            yield "texte", connu[1] if connu[0] == "dire" else actions.executer(*connu) if direct else self._agir(*connu, prevenir)
            return
        question, wiki = texte, self._wikipedia(texte)
        if wiki:
            yield "source", f"Wikipédia : {wiki[0]}"
            question = f"{texte}\n\nVoici le début de l'article Wikipédia « {wiki[0]} ». Sers-t'en s'il répond à la question, sinon ignore-le :\n{wiki[1]}"
        # Avec un texte venu d'Internet, pas d'outil non plus : une page ne doit pas pouvoir commander le PC
        outils = not wiki and not QUESTION.match(actions.plat(texte))
        messages = [{"role": "system", "content": self._consigne(outils)}] + self.memoire[-8:] + [{"role": "user", "content": question}]
        dit, actes = "", []
        try:
            for essai in (outils, False):
                for m in self._discuter(messages, essai):
                    actes += m.get("tool_calls") or []
                    if m.get("content"):
                        dit += m["content"]
                        yield "texte", m["content"]
                if dit.strip() or actes or self.arret or not essai:
                    break
        except OSError as e:
            yield "texte", "Mon modèle de langage ne répond pas. Fermez-moi puis rouvrez-moi, ou réinstallez-moi depuis le Centre." if not dit else ""
            print("Ollama :", e)
            return
        for a in actes[:2]:
            arg = a.get("function", {}).get("arguments") or {}
            nom, valeur = str(arg.get("action", "")), arg.get("valeur", "")
            self.action = nom
            if nom in actions.A_CONFIRMER_SI_DEVINE:
                self.attente, r = (nom, valeur), actions.A_CONFIRMER_SI_DEVINE[nom]
            else:
                r = self._agir(nom, valeur, prevenir)
            dit += (" " if dit else "") + r
            yield "texte", (" " if dit != r else "") + r
        if not dit.strip():
            dit = "Je n'ai pas de réponse à ça."
            yield "texte", dit
        self.memoire += [{"role": "user", "content": texte}, {"role": "assistant", "content": dit}]
        self.memoire = self.memoire[-8:]
