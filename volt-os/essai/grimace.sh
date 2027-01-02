#!/bin/bash
# Debian 13 neuf : Grimace dans sa fenêtre, puis, dans le même Firefox piloté : le lecteur de visage, une vidéo à imiter (un visage inventé), un film rangé en MP4.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq python3 sudo xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool iproute2 ca-certificates fonts-noto-core firefox-esr firefox-esr-l10n-fr libgl1-mesa-dri ffmpeg xdg-user-dirs pulseaudio >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m -s /bin/bash lino; cp -r $s/usr/local/. /usr/local/; cp $s/usr/share/applications/volt-grimace.desktop /usr/share/applications/; mkdir -p /etc/firefox /run/user/1000; cp -r $s/etc/firefox/. /etc/firefox/; chown lino:lino /run/user/1000; chmod 700 /run/user/1000
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino LANG=fr_FR.UTF-8 LC_ALL=C.UTF-8 PYTHONDONTWRITEBYTECODE=1; cd; $1"; }
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
echo "--- La fenêtre"
moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-grimace'" > /tmp/g 2>&1 </dev/null & for i in $(seq 60); do sleep 1; xdotool search --onlyvisible --class volt-grimace >/dev/null 2>&1 && break; done; sleep 30; import -window root /r/grimace.png
ok "une fenêtre, à son nom" "[ \$(xdotool search --onlyvisible --class volt-grimace | wc -l) = 1 ]"; ok "rien d'ouvert vers l'extérieur" "! ss -ltnH | awk '{print \$4}' | grep -vE '^127|^\[::1\]'"
moi 'timeout 20 volt-grimace'; ok "deuxième lancement : toujours une seule fenêtre" "[ \$(xdotool search --onlyvisible --class volt-grimace | wc -l) = 1 ]"
xdotool windowclose $(xdotool search --onlyvisible --class volt-grimace | tail -1); sleep 8; ok "tout s'arrête avec la fenêtre" "! pgrep -f grimace/serveur.py"
echo "--- Le lecteur de visage et les films"; moi "pulseaudio --start --exit-idle-time=-1; pactl load-module module-null-sink"
moi "volt-grimace --sans-fenetre" > /tmp/url 2>/tmp/err & sleep 3; cat /tmp/url; U=$(head -1 /tmp/url)
ok "sans jeton, le serveur refuse" "python3 -c \"import urllib.request,sys; urllib.request.urlopen('${U%%/index*}/api/suivi')\" 2>&1 | grep -q 403"
cp $V/essai/visage.mp4 /tmp/visage.mp4; cat > /tmp/p.py <<'P'
"""Un petit pilote pour Firefox (protocole Marionette), sans rien installer."""
import base64, json, os, shutil, socket, subprocess, sys, time
U = open("/tmp/url").readline().strip(); pr = os.path.expanduser("~/.local/share/volt/grimace/fenetre"); ko = 0
def ok(t, v, d=""):
    global ko; ko += not v; print("OK     " if v else "RATÉ   ", t, "" if v else d, flush=True)
f = subprocess.Popen(["firefox-esr", "--headless", "--marionette", "--no-remote", "--profile", pr], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(60):
    try: c = socket.create_connection(("127.0.0.1", 2828), 3); break
    except OSError: time.sleep(1)
c.settimeout(400)
def lire():
    n = b""
    while (x := c.recv(1)) != b":": n += x
    b = b""
    while len(b) < int(n): b += c.recv(int(n) - len(b))
    return json.loads(b)
lire(); k = 0
def cmd(q, **p):
    global k; k += 1; d = json.dumps([0, k, q, p]).encode(); c.sendall(str(len(d)).encode() + b":" + d); r = lire()
    if r[2]: raise RuntimeError(str(r[2])[:600])
    return r[3]
js = lambda s, *a: cmd("WebDriver:ExecuteAsyncScript", script="const fin=arguments[arguments.length-1];(async()=>{" + s + "})().then(fin,e=>fin('ERREUR '+e+' '+(e&&e.stack||'')))", args=list(a), newSandbox=False, sandbox=None).get("value")
photo = lambda n: open(f"/r/{n}.png", "wb").write(base64.b64decode(cmd("WebDriver:TakeScreenshot", full=False)["value"]))
try:
    cmd("WebDriver:NewSession", capabilities={"alwaysMatch": {"timeouts": {"script": 380000, "pageLoad": 120000}}}); cmd("WebDriver:SetTimeouts", script=380000, pageLoad=120000, implicit=0); cmd("WebDriver:SetWindowRect", width=1400, height=860); cmd("WebDriver:Navigate", url=U)
    print(js("for(let i=0;i<200&&!window.GRIMACE;i++)await new Promise(r=>setTimeout(r,300)); return window.GRIMACE?'prêt':'absent'")); js("[...document.querySelectorAll('#onglets button')].find(b=>b.textContent=='Webcam').click(); await new Promise(r=>setTimeout(r,1500))"); photo("webcam-avant")
    js("[...document.querySelectorAll('#corps button')].find(b=>b.textContent=='Ajouter le lecteur').click()"); t = time.time(); e = {}
    while time.time() - t < 200:
        time.sleep(2); x = js("return document.querySelector('#corps').innerText"); print("  ", x[:110].replace("\n", " "))
        if "Téléchargement :" not in x: break
    d = os.path.expanduser("~/.local/share/volt/grimace/lecteur"); ok("lecteur ajouté, empreintes vérifiées", len(os.listdir(d)) == 4, str(os.listdir(d)))
    if len(os.listdir(d)) == 4:
        shutil.copy("/tmp/visage.mp4", d + "/visage.mp4"); print("   ouverture du lecteur :", js("const t=performance.now(); const r=await Promise.race([VOLT.ouvrirLecteur().then(()=>'prêt'),new Promise(r=>setTimeout(()=>r('trop long'),150000))]); return r+' en '+Math.round(performance.now()-t)+' ms'"))
        js("GRIMACE.S.cle.castShadow=false; GRIMACE.creer('un homme blond, yeux bleus'); await new Promise(r=>setTimeout(r,1500))"); js("fetch('/mp/visage.mp4').then(r=>r.blob()).then(b=>VOLT.suivre(new File([b],'v.mp4',{type:'video/mp4'}))); await new Promise(r=>setTimeout(r,8000))"); print("   vidéo :", js("const v=VOLT.video; return v?[v.readyState,v.paused,v.currentTime,v.error&&v.error.message].join():'absente, '+document.querySelector('#mot').textContent")); print(js("""GRIMACE.voix; const b=await (await fetch('/mp/visage.mp4')).blob(); window.suite=[]; window.errs=[]; addEventListener('error',e=>errs.push(String(e.message))); VOLT.suivre(new File([b],'v.mp4',{type:'video/mp4'}));
          const v=GRIMACE, t0=performance.now(); let n=0; await new Promise(r=>{const h=setInterval(()=>{const d=VOLT.dernier; if(d){n++; const s=k=>+d.l.find(c=>c.categoryName==k).score.toFixed(2); suite.push([((performance.now()-t0)/1000).toFixed(1),s('jawOpen'),s('mouthSmileLeft'),s('eyeBlinkLeft'),s('browInnerUp'),+d.brut.y.toFixed(2)])} if((!d&&n>3)||performance.now()-t0>90000){clearInterval(h);r()}},100)}); return n+' mesures, '+document.querySelector('#mot').textContent+errs.join()"""))
        l = js("return suite"); [print("  ", x) for x in l[:: max(1, len(l) // 24)]]; col = lambda i: [x[i] for x in l] or [0]; ok("il voit la bouche s'ouvrir", max(col(1)) > .25 and min(col(1)) < .1); ok("il voit le sourire", max(col(2)) > .35); ok("il voit les yeux se fermer", max(col(3)) > .35); ok("il voit les sourcils se lever", max(col(4)) > .3); ok("il voit la tête tourner, du bon côté", max(col(5)) > .2, str((min(col(5)), max(col(5)))))
        photo("webcam-apres")
    js("GRIMACE.jouer('langue'); GRIMACE.creer('une banane avec des lunettes'); await new Promise(r=>setTimeout(r,2500)); GRIMACE.jouer('langue'); await new Promise(r=>setTimeout(r,2500))"); photo("banane"); print(js("await GRIMACE.filmer(false); await new Promise(r=>setTimeout(r,6000)); GRIMACE.arreter(); for(let i=0;i<60&&document.querySelector('#resultat').hidden;i++)await new Promise(r=>setTimeout(r,300)); [...document.querySelectorAll('#resultat button')].find(b=>b.textContent=='Enregistrer').click(); for(let i=0;i<100&&!/Rangé|pas pu/.test(document.querySelector('#mot').textContent);i++)await new Promise(r=>setTimeout(r,500)); return document.querySelector('#mot').textContent"))
    v = [os.path.join(a, x) for a, _, b in os.walk(os.path.expanduser("~")) for x in b if x.startswith("grimace-") and "lecteur" not in a]; print(v); r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_name,width,height:format=duration", "-of", "csv=p=0", v[0]], capture_output=True, text=True).stdout if v else ""; print(r); ok("film rangé en MP4 (H.264, vertical)", "h264" in r and "1080,1920" in r)
    if v: subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "2", "-i", v[0], "-frames:v", "1", "/r/film.png"])
except Exception as x: ok("pilotage", False, repr(x))
finally: f.terminate()
sys.exit(ko > 0)
P
chmod 777 /r; moi "python3 /tmp/p.py" || e=1; echo "erreurs du serveur :"; tail -8 /tmp/err; pkill -f grimace/serveur.py; echo "FIN $e"
