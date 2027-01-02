"""Les oreilles et la bouche de Jarvis. Tout se passe sur le PC : le son n'est ni envoyé, ni enregistré sur le disque."""
import glob, queue, re, subprocess, threading, time

import numpy as np

RACINE = "/opt/volt-jarvis"
HZ = 16000
BLOC = 1280           # 80 ms


def sources():
    """Micros du PC, sans les « monitor » qui réécoutent les haut-parleurs."""
    try:
        t = subprocess.run(["pactl", "list", "short", "sources"], capture_output=True, text=True, timeout=5).stdout
        d = subprocess.run(["pactl", "get-default-source"], capture_output=True, text=True, timeout=5).stdout.strip()
    except (OSError, subprocess.TimeoutExpired):
        return [], ""
    noms = [l.split("\t")[1] for l in t.splitlines() if "\t" in l]
    vrais = [n for n in noms if not n.endswith(".monitor") and not n.startswith("volt_")]   # volt_micro : le modificateur de voix
    return vrais or noms, d if d in vrais or not vrais else vrais[0]


class Micro:
    """Lit le micro en stéréo et garde la meilleure des deux voies : sur certains portables, elles s'annulent quand on les mélange."""

    def __init__(self):
        _, source = sources()
        self.p = subprocess.Popen(["parec", f"--rate={HZ}", "--channels=2", "--format=s16le", "--latency-msec=60", "--client-name=Jarvis"]
                                  + ([f"--device={source}"] if source else []), stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
        self.energie, self.moyenne = np.zeros(2), np.zeros(2)

    def lire(self):
        """80 ms de son, entre -1 et 1, ou None si le micro s'arrête."""
        b = self.p.stdout.read(BLOC * 4)
        if len(b) < BLOC * 4:
            return None
        a = np.frombuffer(b, np.int16).reshape(-1, 2).astype(np.float32) / 32768
        self.moyenne += .1 * (a.mean(0) - self.moyenne)
        a = a - self.moyenne.astype(np.float32)
        self.energie = .98 * self.energie + (a ** 2).mean(0)
        return a[:, int(self.energie[1] > self.energie[0] * 1.5)]

    def fermer(self):
        self.p.kill()
        self.p.wait()


def nettoyer(a, maximum=60):
    """Enlève les grondements et met la voix à un bon niveau."""
    from scipy.signal import butter, sosfilt
    a = sosfilt(butter(4, 90, "highpass", fs=HZ, output="sos"), a - a.mean()).astype(np.float32)
    return np.clip(a * min(maximum, .7 / max(1e-5, float(np.percentile(np.abs(a), 99.7)))), -1, 1)


class Oreille:
    """Micro + Whisper. « Hey Jarvis » est reconnu par un modèle minuscule (openWakeWord)."""

    def __init__(self):
        self.whisper = self.appel = None
        self.note = self.meilleure = 0.0

    def charger(self):
        from faster_whisper import WhisperModel
        self.whisper = WhisperModel(RACINE + "/whisper", device="cpu", compute_type="int8", cpu_threads=4)

    def charger_appel(self):
        from openwakeword.model import Model
        d = RACINE + "/appel/"
        self.appel = Model(wakeword_models=[d + "hey_jarvis_v0.1.onnx"], inference_framework="onnx",
                           melspec_model_path=d + "melspectrogram.onnx", embedding_model_path=d + "embedding_model.onnx")

    def ecouter(self, continuer, niveau=None, patience=6, maximum=20, silence=0.9):
        """Enregistre une phrase, jusqu'au silence. Rend le son, ou None si personne n'a parlé."""
        from faster_whisper.vad import VadOptions, get_speech_timestamps
        reglage = VadOptions(threshold=0.5, min_speech_duration_ms=150, min_silence_duration_ms=300, speech_pad_ms=100)
        p, morceaux, n, fini, vu = Micro(), [], 0, None, False
        try:
            while continuer():
                a = p.lire()
                if a is None:
                    break
                morceaux.append(a)
                n += 1
                if niveau:
                    niveau(min(1.0, float(np.sqrt(np.mean(a ** 2))) * 9))
                if n % 4:
                    continue
                son = np.concatenate(morceaux)
                paroles = get_speech_timestamps(nettoyer(son), reglage)
                if paroles:
                    vu = True
                    if len(son) - paroles[-1]["end"] > silence * HZ:
                        fini = son[max(0, paroles[0]["start"] - 4800):paroles[-1]["end"] + 4800]
                        break
                elif len(son) > patience * HZ:
                    break
                if len(son) > maximum * HZ:
                    fini = son
                    break
        finally:
            p.fermer()
        if fini is None and vu and morceaux:
            fini = np.concatenate(morceaux)
        return fini

    def transcrire(self, son):
        seg, _ = self.whisper.transcribe(son, language="fr", beam_size=3, condition_on_previous_text=False, without_timestamps=True,
                                         hotwords="Jarvis Firefox Steam GeForce NOW LibreOffice YouTube Kali Volt OS Wi-Fi")
        t = " ".join(s.text.strip() for s in seg if s.no_speech_prob < 0.7).strip()
        # Phrases que Whisper invente parfois dans le bruit
        return "" if re.search(r"(?i)sous-titr|amara\.org|merci d'avoir regard", t) else t

    def transcrire_cours(self, son, langue_de, aide=.25):
        """Pendant le cours d'anglais : rend (phrase, langue). On écoute d'abord en anglais. Si ce qui sort est du français, ou si
        c'est peu sûr, on écoute aussi en français et on garde ce qui a le plus de sens. « aide » : l'avantage donné à l'anglais,
        parce qu'avec un accent français, l'anglais ressemble à du français."""
        def essai(l):
            seg, _ = self.whisper.transcribe(son, language=l, beam_size=5, condition_on_previous_text=False, without_timestamps=True)
            seg = [s for s in seg if s.no_speech_prob < 0.7]
            return " ".join(s.text.strip() for s in seg).strip(), sum(s.avg_logprob for s in seg) / len(seg) if seg else -9
        en, n = essai("en")
        t, langue, self.mesure = en, "en", (en, round(n, 2))
        if en and (langue_de(en) == "fr" or n < -.3):
            fr, m = essai("fr")
            self.mesure += (fr, round(m, 2))
            if fr and (langue_de(en) == "fr" or m > n + aide):
                t, langue = fr, "fr"
        return ("" if re.search(r"(?i)sous-titr|amara\.org|merci d'avoir regard|thanks? (?:you )?for watching|^\W*$", t) else t), langue

    def attendre_appel(self, continuer, seuil=0.35):
        """Tourne jusqu'à entendre « Hey Jarvis ». Rend True, ou False si on l'arrête."""
        self.appel.reset()
        p, pic = Micro(), .2
        try:
            while continuer():
                a = p.lire()
                if a is None:
                    time.sleep(1)
                    return False
                pic = max(float(np.abs(a).max()), pic * .99, .016)
                gain = max(1.0, .5 / pic)  # micro trop faible : on amplifie
                self.note = max(self.appel.predict((np.clip(a * gain, -1, 1) * 32767).astype(np.int16)).values())
                self.meilleure = max(self.meilleure, self.note)
                if self.note > seuil:
                    return True
        finally:
            p.fermer()
        return False


class Bouche:
    """Piper lit les phrases l'une après l'autre, dès qu'elles sont prêtes."""

    def __init__(self):
        self.voix, self.anglaise, self.vitesse = None, None, 1.0      # la voix anglaise ne sert que pendant le cours
        self.file, self.lecteur, self.numero = queue.Queue(), None, 0
        self.occupe = threading.Event()
        self.niveau = None         # appelé 20 fois par seconde avec la force de la voix, pour l'animation

    def charger(self):
        from piper import PiperVoice
        self.voix = PiperVoice.load(glob.glob(RACINE + "/voix/*.onnx")[0])
        threading.Thread(target=self._boucle, daemon=True).start()

    def charger_anglaise(self, fichier):
        from piper import PiperVoice
        if not self.anglaise:
            self.anglaise = PiperVoice.load(fichier)

    def dire(self, phrase):
        phrase = bilingue(phrase)
        if phrase and self.voix:
            self.occupe.set()
            self.file.put((self.numero, phrase))

    def taire(self):
        self.numero += 1
        if self.lecteur:
            try:
                self.lecteur.kill()
            except OSError:
                pass

    def attendre(self):
        while self.occupe.is_set():
            time.sleep(0.05)

    def synthese(self, phrase):
        if "{" not in phrase:
            morceaux = list(self.voix.synthesize(phrase))
            return morceaux[0].sample_rate, b"".join(m.audio_int16_bytes for m in morceaux)
        # Entre accolades : de l'anglais, avec la voix anglaise. Le tout fait un seul son, sans coupure.
        from piper.config import SynthesisConfig
        hz, sons = self.voix.config.sample_rate, []
        for bout in re.split(r"(\{[^{}]*\})", phrase):
            anglais = bout.startswith("{")
            bout = bout.strip("{} ")
            if not re.search(r"\w", bout) or (anglais and not self.anglaise):
                continue
            v = self.anglaise if anglais else self.voix
            for m in v.synthesize(bout, SynthesisConfig(length_scale=(v.config.length_scale or 1) * self.vitesse) if anglais else None):
                a = np.frombuffer(m.audio_int16_bytes, np.int16)
                if m.sample_rate != hz:
                    n = round(len(a) * hz / m.sample_rate)
                    a = np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a).astype(np.int16)
                sons += [a, np.zeros(hz * (22 if anglais else 9) // 100, np.int16)]
        return hz, np.concatenate(sons).tobytes() if sons else b""

    def _boucle(self):
        while True:
            n, phrase = self.file.get()
            try:
                if n == self.numero:
                    hz, son = self.synthese(phrase)
                    if n == self.numero:
                        self.lecteur = subprocess.Popen(["pacat", "--raw", f"--rate={hz}", "--channels=1", "--format=s16le", "--latency-msec=80", "--client-name=Jarvis"],
                                                        stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
                        if self.niveau:
                            threading.Thread(target=self._suivre, args=(self.lecteur, hz, son), daemon=True).start()
                        self.lecteur.communicate(son)
            except (OSError, ValueError, IndexError, BrokenPipeError):
                pass
            if self.file.empty():
                self.occupe.clear()

    def _suivre(self, lecteur, hz, son):
        a, pas, t = np.frombuffer(son, np.int16).astype(np.float32) / 32768, hz // 20, time.monotonic() + .12
        for i in range(0, len(a) - pas, pas):
            time.sleep(max(0, t + i / hz - time.monotonic()))
            if lecteur.poll() is not None:
                break
            self.niveau(min(1.0, float(np.sqrt(np.mean(a[i:i + pas] ** 2))) * 5))


def bilingue(t):
    """Nettoie chaque morceau, et garde les accolades qui entourent l'anglais."""
    b = [(x.startswith("{"), propre(x)) for x in re.split(r"(\{[^{}]*\})", t)]
    return " ".join("{" + x + "}" if a else x for a, x in b if x).strip()


def propre(t):
    """Enlève ce qui se lit mal à voix haute."""
    t = re.sub(r"```.*?```", " ", t, flags=re.S)
    t = re.sub(r"https?://\S+", " le lien affiché ", t)
    t = re.sub(r"[*_#`|<>\[\]{}~]|[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F]", " ", t)
    return re.sub(r"\s+", " ", t.replace("Wi-Fi", "Wifi")).strip()


def phrases(tampon):
    """Coupe un texte qui arrive petit à petit. Rend (phrases complètes, reste)."""
    finies = []
    while m := re.search(r"(?<=[.!?…;:])\s+|\n+", tampon):
        if m.start() < 12 and len(tampon) < 200 and not tampon[:m.start()].strip():
            tampon = tampon[m.end():]
            continue
        finies.append(tampon[:m.start()])
        tampon = tampon[m.end():]
    return finies, tampon
