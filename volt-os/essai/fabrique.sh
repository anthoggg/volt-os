#!/bin/bash
# Debian 13 neuf : la Fabrique dans sa fenêtre, puis, dans le même Firefox piloté : une pièce décrite et rangée, un programme lancé et vérifié, isolé du reste.
export DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8; V=$(cd "$(dirname "$0")/.." && pwd); s=$V/systeme; e=0
ok() { if eval "$2"; then echo "OK      $1"; else echo "RATÉ    $1"; e=1; fi; }
apt-get update -q >/dev/null; apt-get install -yq python3 sudo procps xvfb xfwm4 dbus-x11 imagemagick procps x11-utils xdotool iproute2 ca-certificates fonts-noto-core firefox-esr firefox-esr-l10n-fr libgl1-mesa-dri xdg-user-dirs bubblewrap >/tmp/apt 2>&1 || tail -3 /tmp/apt
useradd -m -s /bin/bash lino; cp -r $s/usr/local/. /usr/local/; cp $s/usr/share/applications/volt-fabrique.desktop /usr/share/applications/; mkdir -p /etc/firefox /run/user/1000; cp -r $s/etc/firefox/. /etc/firefox/; chown lino:lino /run/user/1000; chmod 700 /run/user/1000
moi() { su lino -c "export XDG_RUNTIME_DIR=/run/user/1000 DISPLAY=:9 HOME=/home/lino LANG=fr_FR.UTF-8 LC_ALL=C.UTF-8 PYTHONDONTWRITEBYTECODE=1; cd; $1"; }
Xvfb :9 -screen 0 1600x900x24 >/dev/null 2>&1 & sleep 2; export DISPLAY=:9
echo "--- La fenêtre"
moi "dbus-run-session -- bash -c 'xfwm4 & sleep 1; exec volt-fabrique'" > /tmp/g 2>&1 </dev/null & for i in $(seq 60); do sleep 1; xdotool search --onlyvisible --class volt-fabrique >/dev/null 2>&1 && break; done
sleep 12; import -window root /r/fenetre.png
ok "une fenêtre, à son nom" "[ \$(xdotool search --onlyvisible --class volt-fabrique | wc -l) = 1 ]"; ok "rien d'ouvert vers l'extérieur" "! ss -ltnH | awk '{print \$4}' | grep -vE '^127|^\[::1\]'"
xdotool windowclose $(xdotool search --onlyvisible --class volt-fabrique | tail -1); sleep 8; ok "tout s'arrête avec la fenêtre" "! pgrep -f fabrique/serveur.py"
echo "--- Le programme isolé"
sysctl -qw kernel.apparmor_restrict_unprivileged_userns=0 2>/dev/null || true      # une règle d'Ubuntu, sur la machine d'essai
echo "--- Dans la page"
moi "volt-fabrique --sans-fenetre" > /tmp/url 2>/tmp/err & sleep 3; U=$(head -1 /tmp/url)
cat > /tmp/p.py <<'PY'
import base64, json, os, socket, subprocess, sys, time, zipfile
U = open("/tmp/url").readline().strip(); pr = os.path.expanduser("~/.local/share/volt/fabrique/fenetre"); ko = 0
def ok(n, v, d=""):
    global ko; ko |= not v; print("OK     " if v else "RATÉ   ", n, d, flush=True)
f = subprocess.Popen(["firefox-esr", "--marionette", "--headless", "--no-remote", "--profile", pr], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env={**os.environ, "MOZ_WEBRENDER": "1", "LIBGL_ALWAYS_SOFTWARE": "1"})
for _ in range(60):
    try: c = socket.create_connection(("127.0.0.1", 2828)); break
    except OSError: time.sleep(1)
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
js = lambda s, *a: cmd("WebDriver:ExecuteAsyncScript", script="const fin=arguments[arguments.length-1],att=t=>new Promise(r=>setTimeout(r,t));(async()=>{" + s + "})().then(fin,e=>fin('ERREUR '+e+' '+(e&&e.stack||'')))", args=list(a), newSandbox=False, sandbox=None).get("value")
photo = lambda n: open(f"/r/{n}.png", "wb").write(base64.b64decode(cmd("WebDriver:TakeScreenshot", full=False)["value"]))
try:
    cmd("WebDriver:NewSession", capabilities={"alwaysMatch": {"timeouts": {"script": 90000, "pageLoad": 60000}}}); cmd("WebDriver:SetWindowRect", width=1600, height=900); cmd("WebDriver:Navigate", url=U)
    print(js("for(let i=0;i<200&&!window.app?.pret;i++)await att(200); return window.app?.pret?'prête':'absente'"))
    print(js("app.aller('pieces'); const p=document.querySelector('#phrase'); p.value='une boîte de 60 par 40 par 20, écrit « Vis »'; document.querySelector('.pcd').requestSubmit(); await att(1500); return document.querySelector('#lu').innerText+' | '+document.querySelector('#info').innerText")); photo("pieces")
    print(js("[...document.querySelectorAll('.pcb button')][0].click(); await att(1500); return document.querySelector('#avis').textContent")); d = os.path.expanduser("~/Impressions 3D"); l = os.listdir(d) if os.path.isdir(d) else []; ok("la pièce est rangée", len(l) == 1 and "3D/3dmodel.model" in zipfile.ZipFile(os.path.join(d, l[0])).namelist(), str(l))
    r = js("""const C=app.m.carte; C.p.id='bouton'; app.aller('carte'); await att(400); const t=document.querySelector('#ccode'); t.value="from machine import Pin\\nb = Pin(4, Pin.IN, Pin.PULL_UP)\\nl = Pin(5, Pin.OUT)\\nprint('pret')\\nwhile True:\\n    l.value(1 - b.value())\\n"; C.tape(); C.lancer(); await att(2500); C.entree('S1',1); await att(700); const a=C.s['5']; C.entree('S1',0); await att(700); return [a,C.s['5'],document.querySelector('#ccons').innerText]"""); print(r); ok("le programme répond au bouton", r[:2] == [1, 0] and "pret" in r[2]); photo("carte")
    r = js("const C=app.m.carte; C.arreter(); await C.verifier(); return document.querySelector('.arr').innerText"); ok("la mission est vérifiée", "réussie" in r, r.replace("\n", " "))
    r = js("""const r=await app.req('carte-essai',{code:"import os\\ntry:\\n    print('fichiers', len(os.listdir('/home/lino')))\\nexcept OSError:\\n    print('rien')\\nimport socket\\ntry:\\n    socket.create_connection(('1.1.1.1', 80), 2)\\n    print('internet')\\nexcept OSError:\\n    print('pas de reseau')",modules:[],essai:{duree:2}}); return JSON.stringify(r)"""); print(r)
    ok("le programme ne voit ni les fichiers ni Internet", "rien" in r and "pas de reseau" in r)
    js("app.aller('projets'); await att(500)"); photo("projets")
finally: f.terminate()
sys.exit(ko)
PY
chmod 777 /r; moi "python3 /tmp/p.py" || e=1; echo "erreurs du serveur :"; tail -5 /tmp/err; pkill -f fabrique/serveur.py; echo "FIN $e"
