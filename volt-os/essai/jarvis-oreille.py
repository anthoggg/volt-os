"""Compare des réglages et des modèles Whisper avec du son abîmé, comme un vrai micro de PC portable."""
import sys, time, urllib.request
import numpy as np
from scipy.signal import butter, fftconvolve, resample_poly, sosfilt
from piper import PiperVoice
from faster_whisper import WhisperModel
H = "https://huggingface.co/rhasspy/piper-voices/resolve/main/fr/fr_FR/"
V = {}
for n in ("siwis/medium/fr_FR-siwis-medium", "gilles/low/fr_FR-gilles-low", "upmc/medium/fr_FR-upmc-medium"):
    for e in ("", ".json"):
        urllib.request.urlretrieve(H + n + ".onnx" + e, "/tmp/v.onnx" + e)
    V[n.split("/")[0]] = PiperVoice.load("/tmp/v.onnx")
Q = ["Quelle heure est-il ?", "Mets le volume à trente.", "Pourquoi le ciel est bleu ?", "Ouvre Firefox.", "Lance Steam.", "Éteins l'ordinateur.", "Quelle est la météo à Lyon demain ?", "Raconte-moi une blague.", "Coupe le son.", "Rappelle-moi dans dix minutes de sortir le plat."]
rng = np.random.default_rng(1)
def dire(v, t):
    m = list(v.synthesize(t)); a = np.frombuffer(b"".join(x.audio_int16_bytes for x in m), np.int16).astype(np.float32) / 32768
    a = resample_poly(a, 16000, m[0].sample_rate); return np.concatenate([np.zeros(6400), a / max(1e-6, np.abs(a).max()) * .5, np.zeros(6400)]).astype(np.float32)
def piece(a, n=.25):  # écho d'une pièce
    r = rng.normal(0, 1, int(16000 * n)) * np.exp(-np.arange(int(16000 * n)) / (16000 * n / 5)); r[0] = 6
    return fftconvolve(a, r / np.abs(r).sum() * 3)[:len(a)].astype(np.float32)
rose = lambda n: (lambda x: x / x.std())(sosfilt(butter(1, 500, fs=16000, output="sos"), rng.normal(0, 1, n))).astype(np.float32)
CAS = {
    "net": lambda a: a,
    "très faible": lambda a: a * .01 + rose(len(a)) * .0003,
    "souffle": lambda a: a * .2 + rose(len(a)) * .012,
    "écho + souffle": lambda a: piece(a) * .2 + rose(len(a)) * .006,
    "décalage continu": lambda a: a * .05 + .2 + rose(len(a)) * .002,
    "saturé": lambda a: np.clip(piece(a) * 12 + rose(len(a)) * .1, -1, 1),
}
def nettoyer(a):
    a = sosfilt(butter(4, 90, "highpass", fs=16000, output="sos"), a - a.mean()).astype(np.float32)
    return a * (.7 / max(1e-4, np.percentile(np.abs(a), 99.7)))
sons = {(c, v, q): f(dire(V[v], q)) for c, f in CAS.items() for v in V for q in Q}
import unicodedata, re
def mots(t): return re.sub(r"[^a-z0-9 ]", " ", unicodedata.normalize("NFD", t.lower().replace("30", "trente").replace("10", "dix")).encode("ascii", "ignore").decode()).split()
def erreur(a, b):
    a, b = mots(a), mots(b); d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1] / len(a)
MOTS = "Jarvis Firefox Steam GeForce NOW LibreOffice YouTube Kali Volt OS Wi-Fi"
for nom, hw, net, bs in (("small", MOTS, 0, 3), ("small", None, 0, 3), ("small", None, 1, 5), ("medium", None, 1, 1), ("large-v3-turbo", None, 1, 1), ("large-v3-turbo", "Jarvis, Firefox, Steam", 1, 1)):
    m = WhisperModel("/opt/volt-jarvis/whisper" if nom == "small" else nom, device="cpu", compute_type="int8", cpu_threads=4)
    print(f"\n## {nom}, mots-clés={bool(hw)}, nettoyé={net}, beam={bs}", flush=True)
    for c in CAS:
        e, t, rate = [], time.time(), []
        for (c2, v, q), s in sons.items():
            if c2 != c: continue
            seg, _ = m.transcribe(nettoyer(s) if net else s, language="fr", beam_size=bs, condition_on_previous_text=False, without_timestamps=True, hotwords=hw)
            r = " ".join(x.text.strip() for x in seg); e.append(erreur(q, r))
            if e[-1] > .3: rate.append(f"{q} → {r[:60]}")
        print(f"{c:18} erreurs {100 * np.mean(e):5.1f} %   {(time.time() - t) / len(e):.1f} s/phrase   {rate[:3]}", flush=True)
