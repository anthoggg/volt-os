"""Les oreilles et la bouche de Jarvis. Tout se passe sur le PC : le son n'est ni envoyé, ni enregistré sur le disque."""
import glob, queue, re, subprocess, threading, time

import numpy as np

RACINE = "/opt/volt-jarvis"
HZ = 16000


class Oreille:
    """Micro + Whisper. « Hey Jarvis » est reconnu par un modèle minuscule (openWakeWord)."""

    def __init__(self):
        self.whisper = self.appel = None

    def charger(self):
        from faster_whisper import WhisperModel
        self.whisper = WhisperModel(RACINE + "/whisper", device="cpu", compute_type="int8", cpu_threads=4)

    def charger_appel(self):
        from openwakeword.model import Model
        d = RACINE + "/appel/"
        self.appel = Model(wakeword_models=[d + "hey_jarvis_v0.1.onnx"], inference_framework="onnx",
                           melspec_model_path=d + "melspectrogram.onnx", embedding_model_path=d + "embedding_model.onnx")

    @staticmethod
    def micro():
        return subprocess.Popen(["parec", f"--rate={HZ}", "--channels=1", "--format=s16le", "--latency-msec=60", "--client-name=Jarvis"],
                                stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)

    def ecouter(self, continuer, niveau=None, patience=6, maximum=20):
        """Enregistre une phrase, jusqu'au silence. Rend le son, ou None si personne n'a parlé."""
        from faster_whisper.vad import VadOptions, get_speech_timestamps
        reglage = VadOptions(threshold=0.5, min_speech_duration_ms=150, min_silence_duration_ms=300, speech_pad_ms=100)
        p, morceaux, n, fini, vu = self.micro(), [], 0, None, False
        try:
            while continuer():
                b = p.stdout.read(2560)
                if len(b) < 2560:
                    break
                a = np.frombuffer(b, np.int16)
                morceaux.append(a)
                n += 1
                if niveau:
                    niveau(min(1.0, float(np.sqrt(np.mean((a / 32768.0) ** 2))) * 9))
                if n % 4:
                    continue
                son = np.concatenate(morceaux).astype(np.float32) / 32768.0
                paroles = get_speech_timestamps(son, reglage)
                if paroles:
                    vu = True
                    if len(son) - paroles[-1]["end"] > 0.9 * HZ:
                        fini = son[max(0, paroles[0]["start"] - 3200):paroles[-1]["end"] + 3200]
                        break
                elif len(son) > patience * HZ:
                    break
                if len(son) > maximum * HZ:
                    fini = son
                    break
        finally:
            p.kill()
            p.wait()
        if fini is None and vu and morceaux:
            fini = np.concatenate(morceaux).astype(np.float32) / 32768.0
        return fini

    def transcrire(self, son):
        seg, _ = self.whisper.transcribe(son, language="fr", beam_size=3, condition_on_previous_text=False, without_timestamps=True,
                                         hotwords="Jarvis Firefox Steam GeForce NOW LibreOffice YouTube Kali Volt OS Wi-Fi")
        t = " ".join(s.text.strip() for s in seg if s.no_speech_prob < 0.7).strip()
        # Phrases que Whisper invente parfois dans le bruit
        return "" if re.search(r"(?i)sous-titr|amara\.org|merci d'avoir regard", t) else t

    def attendre_appel(self, continuer, seuil=0.35):
        """Tourne jusqu'à entendre « Hey Jarvis ». Rend True, ou False si on l'arrête."""
        self.appel.reset()
        p = self.micro()
        try:
            while continuer():
                b = p.stdout.read(2560)
                if len(b) < 2560:
                    time.sleep(1)
                    return False
                if max(self.appel.predict(np.frombuffer(b, np.int16)).values()) > seuil:
                    return True
        finally:
            p.kill()
            p.wait()
        return False


class Bouche:
    """Piper lit les phrases l'une après l'autre, dès qu'elles sont prêtes."""

    def __init__(self):
        self.voix, self.file, self.lecteur, self.numero = None, queue.Queue(), None, 0
        self.occupe = threading.Event()

    def charger(self):
        from piper import PiperVoice
        self.voix = PiperVoice.load(glob.glob(RACINE + "/voix/*.onnx")[0])
        threading.Thread(target=self._boucle, daemon=True).start()

    def dire(self, phrase):
        phrase = propre(phrase)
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
        morceaux = list(self.voix.synthesize(phrase))
        return morceaux[0].sample_rate, b"".join(m.audio_int16_bytes for m in morceaux)

    def _boucle(self):
        while True:
            n, phrase = self.file.get()
            try:
                if n == self.numero:
                    hz, son = self.synthese(phrase)
                    if n == self.numero:
                        self.lecteur = subprocess.Popen(["pacat", "--raw", f"--rate={hz}", "--channels=1", "--format=s16le", "--latency-msec=80", "--client-name=Jarvis"],
                                                        stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
                        self.lecteur.communicate(son)
            except (OSError, ValueError, IndexError, BrokenPipeError):
                pass
            if self.file.empty():
                self.occupe.clear()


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
