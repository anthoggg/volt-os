"""Le modificateur de voix pour de vrai : une voix de synthèse parle dans un faux micro, une « application d'appel » écoute Micro Volt."""
import glob, os, re, subprocess, sys, time, unicodedata, wave
import numpy as np
from piper import PiperVoice
from faster_whisper import WhisperModel
sys.path.insert(0, "/usr/local/lib/volt/voix")
from moteur import FS, VOIX
ko = 0
def ok(t, v, d=""):
    global ko; ko += not v; print("OK     " if v else "RATÉ   ", t, "" if v else d, flush=True)
def sh(c, t=60): return subprocess.run(c, shell=True, capture_output=True, text=True, timeout=t).stdout.strip()
print(sh("pactl info | grep -i 'server name'")); sh("pactl load-module module-null-sink sink_name=casque; pactl load-module module-null-sink sink_name=faux channels=1 channel_map=mono rate=48000; pactl load-module module-remap-source master=faux.monitor source_name=faux_micro channels=1 channel_map=mono; pactl set-default-sink casque; pactl set-default-source faux_micro")
print(sh("pactl list short sources")); v = PiperVoice.load(glob.glob("/opt/volt-jarvis/voix/*.onnx")[0]); PH = ["Bonjour à tous, est-ce que vous m'entendez bien ce soir ?", "On se retrouve demain matin devant le stade avec les copains."]
def dire(t):
    m = list(v.synthesize(t)); a = np.frombuffer(b"".join(x.audio_int16_bytes for x in m), np.int16).astype(np.float32) / 32768; n = int(len(a) * FS / m[0].sample_rate); a = np.interp(np.linspace(0, len(a) - 1, n), np.arange(len(a)), a); return (a / np.abs(a).max() * .35).astype(np.float32)
son = np.concatenate([x for p in PH for x in (dire(p), np.zeros(FS // 3, np.float32))]); F = f"--raw --format=float32le --rate={FS} --channels=1"
def parler(x, essais=3):
    """Joue x dans le faux micro et rend ce que l'application d'appel reçoit. Si le faux micro lui-même est resté muet, c'est l'essai qui a raté : on recommence."""
    for k in range(essais):
        a, b = (subprocess.Popen(f"parec {F} --latency-msec=20 --device={d}".split(), stdout=open(f"/tmp/{d}.raw", "wb")) for d in ("volt_micro", "faux_micro")); time.sleep(.6); p = subprocess.Popen(f"pacat --playback {F} --latency-msec=30 --device=faux".split(), stdin=subprocess.PIPE); p.stdin.write(x.tobytes()); p.stdin.close(); p.wait(); time.sleep(1.2); a.terminate(); b.terminate(); a.wait(); b.wait()
        y, z = (np.fromfile(f"/tmp/{d}.raw", np.float32) for d in ("volt_micro", "faux_micro")); z = z if len(z) else np.zeros(1)
        if np.abs(z).max() > .05: break
        print("   (le faux micro est resté muet : essai à refaire)", flush=True)
    if not len(y) or np.abs(y).max() < .01: print("    ENTRÉE", round(float(np.abs(z).max()), 2), "SORTIE muette ;", sh("volt-voix etat"), sh("pactl list short source-outputs; pactl list short sink-inputs; pactl list short sinks; pactl list short sources"))
    return y if len(y) else np.zeros(FS, np.float32)
def f0(x):
    l = []
    for i in range(0, len(x) - 4800, 2400):
        d = x[i:i + 4800]; d = d - d.mean(); e = np.sqrt(np.mean(d ** 2))
        if e < .02: continue
        S = np.fft.irfft(np.abs(np.fft.rfft(d, 9600)) ** 2); S = S / S[0]; k = 90 + int(np.argmax(S[90:900]))
        if S[k] > .5: l.append(FS / next((j for j in range(90, k) if S[j] > .85 * S[k] and S[j] >= S[j - 1] and S[j] >= S[j + 1]), k))
    return float(np.median(l)) if l else 0
mots = lambda t: re.sub(r"[^a-z ]", " ", unicodedata.normalize("NFD", t.lower()).encode("ascii", "ignore").decode()).split()
def compris(x):
    y = np.interp(np.arange(0, len(x), 3), np.arange(len(x)), np.convolve(x, np.ones(3) / 3, "same")).astype(np.float32); t = " ".join(s.text for s in W.transcribe(y, language="fr", beam_size=5)[0]); a, b = mots(" ".join(PH)), mots(t); return sum(m in b for m in a) / len(a), t
W = WhisperModel(glob.glob("/opt/volt-jarvis/oreille*")[0] if glob.glob("/opt/volt-jarvis/oreille*/model.bin") else "small", device="cpu", compute_type="int8")
app = subprocess.Popen(["volt-voix", "normal"], stderr=open("/tmp/voix.err", "w")); time.sleep(6); subprocess.run("import -window root /r/voix.png", shell=True)
s = sh("pactl list sources"); ok("« Micro Volt » apparaît parmi les micros", "Description: Micro Volt" in s, s[-600:]); ok("il devient le micro habituel", sh("pactl get-default-source") == "volt_micro", sh("pactl get-default-source"))
y = parler(son); ref = f0(son); r, t = compris(y); print(f"voix d'origine : {ref:.0f} Hz ; sans effet : {f0(y):.0f} Hz, {r:.0%} des mots, niveau {np.sqrt(np.mean(y**2))/np.sqrt(np.mean(son**2)):.2f}"); ok("sans effet, la voix passe intacte", r > .85, t)
def garder(n, x):
    with wave.open(f"/r/{n}.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(FS); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
DUR = {"fantome", "sousleau", "salle", "demon"}
for k in VOIX:
    if k == "normal": continue
    sh(f"volt-voix {k}"); time.sleep(.7); y = parler(son); mu = np.abs(y).max() < .01; y = parler(son) if mu else y; ko += mu; print("RATÉ    muet au premier essai" if mu else "", end=""); r, t = compris(y); h = f0(y); c = VOIX[k][2].get("couches", [(1,)])[0][0]; print(f"{k:13} {h:4.0f} Hz (x{h/ref:.2f}, voulu x{c})  mots compris {r:.0%}  crête {np.abs(y).max():.2f}   {t.strip()[:90]}", flush=True); garder(k, y)
    if k not in DUR: ok(f"{k} : on comprend encore la phrase", r >= .55, t)
# le retard : un clic, vu en même temps à l'entrée et à la sortie
import threading
for vx, maxi in (("normal", 90), ("robot", 130)):
  sh(f"volt-voix {vx}"); time.sleep(.5); L = []
  for _ in range(4):
      a, b = (subprocess.Popen(f"parec {F} --latency-msec=10 --device={d}".split(), stdout=subprocess.PIPE) for d in ("faux_micro", "volt_micro")); ta = {}
      pass
      def voir(n, p):
          d = 0
          while x := p.stdout.read(960):
              if len(x) % 4 == 0 and np.abs(np.frombuffer(x, np.float32)).max() > .05 and n not in ta: ta[n] = time.time()
      for n, p in (("a", a), ("b", b)): threading.Thread(target=voir, args=(n, p), daemon=True).start()
      time.sleep(.8); tt = np.arange(FS // 3) / FS; z = (np.sign(np.sin(2 * np.pi * 130 * tt)) * .3).astype(np.float32); subprocess.run(f"pacat --playback {F} --latency-msec=20 --device=faux".split(), input=z.tobytes()); time.sleep(.5); a.kill(); b.kill()
      if len(ta) == 2: L.append((ta["b"] - ta["a"]) * 1000)
  print(vx, "retard mesuré (ms) :", [round(x) for x in L]); ok(f"{vx} : retard de moins de {maxi} ms", L and sorted(L)[len(L) // 2] < maxi, L)
pid = sh("pgrep -f voix/fenetre.py | head -1"); print("processeur :", sh(f"top -b -d 3 -n 2 -p {pid} | tail -1")); subprocess.run("import -window root /r/voix-robot.png", shell=True)
sh("volt-voix arret"); time.sleep(1.5); ok("arrêt : le vrai micro redevient le micro habituel", sh("pactl get-default-source") == "faux_micro", sh("pactl get-default-source")); ok("arrêt : le micro virtuel disparaît", "volt_micro" not in sh("pactl list short sources"))
sh("volt-voix souris"); time.sleep(1.5); app.terminate(); time.sleep(2); ok("fermer la fenêtre remet tout en place", "volt_" not in sh("pactl list short sources") and sh("pactl get-default-source") == "faux_micro", sh("pactl list short sources")); print(open("/tmp/voix.err").read()[-800:]); print("FIN", ko)
