"""L'Atelier dans le vrai Firefox de Debian, avec une vraie souris et un vrai clavier (protocole Marionette).
firefox.py <dossier de la page> <dossier des images>"""
import base64, functools, http.server, json, os, re, socket, subprocess, sys, tempfile, threading, time
PAGE, IMG = sys.argv[1:3]; ko = 0
CSP = re.search(r'"(default-src[^"]+)"', open(os.path.join(PAGE, "../serveur.py"), encoding="utf-8").read()).group(1)
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
    def end_headers(s): s.send_header("Content-Security-Policy", CSP); super().end_headers()
    def log_message(s, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=PAGE)); threading.Thread(target=srv.serve_forever, daemon=True).start()
profil = tempfile.mkdtemp(); open(profil + "/user.js", "w").write('user_pref("webgl.force-enabled",true);user_pref("browser.shell.checkDefaultBrowser",false);user_pref("datareporting.policy.dataSubmissionEnabled",false);user_pref("intl.accept_languages","fr");')
ff = subprocess.Popen(["firefox-esr", "--marionette", "--no-remote", "--profile", profil, "--width", "1600", "--height", "960", "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(60):
    try: s = socket.create_connection(("127.0.0.1", 2828), 2); break
    except OSError: time.sleep(1)
s.settimeout(200); f = s.makefile("rb")
def lire():
    n = b""
    while (c := f.read(1)) != b":": n += c
    return json.loads(f.read(int(n)))
lire(); num = 0
def cmd(nom, **p):
    global num; num += 1; d = json.dumps([0, num, nom, p]).encode(); s.sendall(str(len(d)).encode() + b":" + d); r = lire()
    if r[2]: raise RuntimeError(nom + " : " + r[2]["message"][:400])
    return r[3]
def js(c, *a): return cmd("WebDriver:ExecuteScript", script=c, args=list(a))["value"]
def attendre(c, t=90):
    for _ in range(t * 5):
        if js("return !!(" + c + ")"): return True
        time.sleep(.2)
    print("       jamais vrai :", c); return False
def souris(*l): cmd("WebDriver:PerformActions", actions=[{"type": "pointer", "id": "s", "parameters": {"pointerType": "mouse"}, "actions": [{"type": "pointerMove", "x": int(a[1]), "y": int(a[2]), "duration": 30} if a[0] == "va" else {"type": {"bas": "pointerDown", "haut": "pointerUp"}[a[0]], "button": a[1] if len(a) > 1 else 0} if a[0] != "attend" else {"type": "pause", "duration": a[1]} for a in l]}])
def clic(x, y): souris(("va", x - 6, y - 3), ("va", x, y), ("bas",), ("haut",)); time.sleep(.25)
def clicd(x, y): souris(("va", x - 6, y - 3), ("va", x, y), ("bas", 2), ("haut", 2)); time.sleep(.3)
def glisse(a, b): souris(("va", *a), ("bas",), ("va", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), ("va", b[0] - 3, b[1]), ("va", *b), ("attend", 150), ("haut",)); time.sleep(.4)
def touches(*l): cmd("WebDriver:PerformActions", actions=[{"type": "key", "id": "k", "actions": [{"type": t, "value": c} for k in l for c in ([k] if len(k) == 1 else k) for t in ("keyDown", "keyUp")]}]); time.sleep(.2)
def ou(sel, n=0): r = js("const e=document.querySelectorAll(arguments[0])[arguments[1]];if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]", sel, n); assert r, "introuvable : " + sel; return r
def texte(sel, t): r = js("const e=[...document.querySelectorAll(arguments[0])].find(e=>e.textContent.includes(arguments[1]));if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]", sel, t); assert r, f"introuvable : {sel} « {t} »"; return r
def photo(n): open(f"{IMG}/ff-{n}.png", "wb").write(base64.b64decode(cmd("WebDriver:TakeScreenshot", full=False)["value"]))
def ok(n, v, d=""):
    global ko; ko += not v; print(("OK     " if v else "RATÉ   "), n, "" if v else d, flush=True)
def rien(n): time.sleep(.3); r = js("return [document.querySelectorAll('.sugg').length,document.querySelectorAll('.bulle').length]"); ok(n, r == [0, 0], f"listes et bulles restées : {r}"); js("document.querySelectorAll('.sugg').forEach(e=>e.remove())")
ENTREE, ECHAP = "\ue007", "\ue00c"
def case(c, l=0, r=0): return js("const g=document.querySelectorAll('svg.grille')[arguments[2]],b=g.getBoundingClientRect(),n=g.querySelectorAll('.el').length;return [b.x+b.width*(arguments[0]+.5)/11,b.y+b.height*(arguments[1]+.55)/Math.max(1,Math.round(b.height/80))]", c, l, r)
try:
    cmd("WebDriver:NewSession"); cmd("WebDriver:SetTimeouts", script=180000); U = f"http://127.0.0.1:{srv.server_port}/index.html?machine=1&q=0"; cmd("WebDriver:Navigate", url=U); attendre("window.app&&app.editeur"); print(js("return navigator.userAgent"), js("return [innerWidth,innerHeight]"))
    print("--- Programmation : la liste des noms")
    L = lambda: js("return Object.values(app.projet.pou[0].reseaux[0].c).filter(e=>e.t!='-').map(e=>e.t+' '+(e.a||'?'))")
    clic(*ou("#barre .ot", 0)); clic(*case(1)); ok("la liste s'ouvre sous le contact", js("return document.querySelectorAll('.sugg').length") == 1); clic(600, 800); photo("liste"); rien("clic à côté : la liste se ferme")
    clic(*case(1)); touches("S1"); time.sleep(.2); photo("s1"); touches(ENTREE); print("      ", L()); ok("« S1 » veut dire le bouton S1", "NO %I0.2" in L(), str(L())); rien("touche Entrée : tout se ferme")
    clic(*ou("#barre .ot", 5)); clic(*case(10)); clic(*texte(".sugg div", "SortirVerin")); print("      ", L()); ok("choix à la souris", "() %Q0.0" in L(), str(L())); rien("choix à la souris : tout se ferme")
    clic(*case(1)); touches(ECHAP); touches(ECHAP); rien("touche Échap : tout se ferme"); clic(*case(1)); clic(*ou("header nav [data-m='3']")); rien("changement d'onglet : tout se ferme"); clic(*ou("header nav [data-m='2']"))
    clic(*case(1)); js("const i=document.querySelector('.bulle input');i.value='%S1'"); touches(ENTREE); print("      ", L(), js("return app.auto.messages")); ok("« %S1 » : un avis prévient", "BpDepart" in json.dumps(js("return app.auto.messages"), ensure_ascii=False)); photo("avis"); rien("après %S1")
    print("--- Ladder : clic droit, parallèle, glisser, supprimer"); VIDE = "app.outil=null;app.modifier(()=>{app.projet.pou[0].reseaux=[{nom:'',com:'',h:2,v:{'0,2':1,'0,3':1},c:{...Object.fromEntries(Array.from({length:10},(_,i)=>['0,'+i,{t:'-'}])),'0,1':{t:'NO',a:'%I0.2'},'0,10':{t:'()',a:'%Q0.2'},'1,2':{t:'NO',a:'%M5'}}}]});app.barreOutils()"; js(VIDE); time.sleep(.3)
    R = lambda: js("const r=app.projet.pou[0].reseaux[0];return JSON.stringify([Object.entries(r.c).filter(x=>x[1].t!='-').map(x=>x[0]+x[1].t+(x[1].a||'?')),Object.keys(r.v).sort()])")
    cel = lambda c, l, dy=.5: js("const b=document.querySelector('svg.grille').getBoundingClientRect(),W=(b.width-24)/11;return [b.x+12+W*(arguments[0]+.5),b.y+66*(arguments[1]+arguments[2])]", c, l, dy); menu_ = lambda: js("return [...document.querySelectorAll('.menu button')].map(b=>b.textContent)")
    ok("avis : en parallèle d'un simple fil", "simple fil" in json.dumps(js("return app.auto.messages"), ensure_ascii=False)); glisse(cel(2, 1), cel(1, 1)); ok("glissé sous le contact", R() == '[["0,1NO%I0.2","0,10()%Q0.2","1,1NO%M5"],["0,1","0,2"]]' and not js("return app.auto.messages.length"), R())
    clicd(*cel(1, 1)); m = menu_(); photo("menu"); ok("clic droit : notre menu", "Supprimer" in m and "Mettre en parallèle" in m, str(m)); clic(*js("const b=[...document.querySelectorAll('.menu button')].find(b=>b.textContent=='Supprimer').getBoundingClientRect();return [b.x+40,b.y+12]")); ok("supprimer enlève la branche", R() == '[["0,1NO%I0.2","0,10()%Q0.2"],[]]', R())
    clicd(*cel(1, 0)); clic(*texte(".menu button", "Mettre en parallèle")); touches("%M5"); touches(ENTREE); ok("clic droit, mettre en parallèle", R() == '[["0,1NO%I0.2","0,10()%Q0.2","1,1NO%M5"],["0,1","0,2"]]', R()); clic(*texte(".selb button", "Supprimer")); ok("bouton Supprimer sous le schéma", R() == '[["0,1NO%I0.2","0,10()%Q0.2"],[]]', R())
    clic(*ou("#barre .ot", 0)); clic(*cel(3, 1, .2)); touches("%M5"); touches(ENTREE); ok("contact posé sous la ligne : il se met sous le bon contact", R() == '[["0,1NO%I0.2","0,10()%Q0.2","1,1NO%M5"],["0,1","0,2"]]', R()); js("app.outil=null;app.barreOutils()"); clic(*cel(1, 1)); touches(ECHAP); touches(ECHAP); touches("\ue017"); ok("touche Suppr", R() == '[["0,1NO%I0.2","0,10()%Q0.2"],[]]', R()); rien("rien ne traîne")
    js("app.modifier(()=>{app.projet.pou.push({nom:'T',lang:'ST',texte:''},{nom:'G',lang:'SFC',etapes:[{n:0,init:true,act:[]},{n:1,act:[]}],trans:[{id:0,de:[0],vers:[1],cond:''}]})});app.pouSel=1;app.module(2)"); clic(*ou("textarea.src")); touches("Bp"); ok("la liste s'ouvre dans le texte", js("return document.querySelectorAll('.sugg').length") == 1); clic(*ou("header nav [data-m='1']")); rien("texte structuré : changement d'onglet")
    js("app.pouSel=2;app.module(2)"); time.sleep(.3); clic(*ou(".gr .trans,.gr [aria-label^='Transition']")); touches("Ve"); clic(600, 800); rien("GRAFCET : clic à côté d'une transition"); clicd(*ou("[aria-label^='Étape 1']")); photo("grafcet"); clic(*texte(".menu button", "Supprimer l'étape")); ok("GRAFCET : clic droit, supprimer une étape", js("return app.projet.pou[2].etapes.length") == 1)
    print("--- Les trois langages"); js("app.change=false;app.prefs.projet=null;app.passe=[];return app.nouveau()"); time.sleep(.6); L3 = lambda: js("return app.projet.pou.map(p=>p.lang+(p.off?' pause':'')).join()"); clic(*ou(".langs button", 1)); ok("onglet GRAFCET", L3() == "SFC" and js("return document.querySelectorAll('.etape').length") == 1, L3())
    clic(*ou(".plus[aria-label^='Ajouter une étape']")); touches("S1"); touches(ENTREE); clic(*ou(".plus[aria-label$='étape 1']")); touches("H1"); touches(ENTREE); clic(*texte(".plus", "revenir")); touches("S2"); touches(ENTREE); photo("langages"); ok("GRAFCET de deux étapes avec les « + »", js("return [app.projet.pou[0].trans.map(t=>t.cond).join(),app.projet.pou[0].etapes[1].act[0].a,app.auto.messages.length]") == ["S1,S2", "%Q0.2", 0], str(js("return app.projet.pou[0]"))); rien("rien ne traîne")
    clic(*ou(".plus[aria-label$='étape 0']")); touches("1S1"); touches(ENTREE); ok("un capteur tapé comme action va dans la condition", js("return app.projet.pou[0].trans[0].cond") == "S1 . VerinRentre" and js("return app.projet.pou[0].etapes[0].act.length") == 0, str(js("return app.projet.pou[0]"))); touches(ENTREE); rien("condition : rien ne traîne")
    clic(*ou(".langs button", 0)); clic(*texte(".dia button", "en pause")); ok("Ladder à côté, GRAFCET en pause", L3() == "SFC pause,LD", L3()); clic(*ou(".langs button", 1)); ok("retour sur le GRAFCET", js("return app.pouSel") == 0 and js("return document.querySelectorAll('.etape').length") == 2); rien("onglets : rien ne traîne")
    clic(*ou(".langs button", 2)); clic(*texte(".dia button", "Garder les deux")); clic(*ou("textarea.src")); touches("VoyantRouge := S2;"); time.sleep(.5); photo("st"); ok("onglet ST : une ligne tapée au clavier", js("return app.projet.pou.find(p=>p.lang=='ST').texte") == "VoyantRouge := S2;" and not js("return app.auto.messages.some(m=>m.grave)"), str(js("return [app.projet.pou.at(-1),app.auto.messages]")))
    print("--- Ma machine"); js("app.change=false;app.choisirMachine()"); attendre("document.querySelector('.modeles')"); clic(*texte(".modele", "Robot trieur")); attendre("document.querySelector('#chantier #scene')&&app.libre.vl&&app.libre.vl.g.visible", 120); time.sleep(3)
    ec = lambda *p: js("const q=app.vue.ecranDe(arguments),b=app.vue.toile.getBoundingClientRect();return [b.left+q[0],b.top+q[1]]", *p); E = lambda: js("return app.projet.machine.el.length"); n = E()
    clic(*ou(".pc", 4)); clic(*ec(.5, .1, .9)); ok("poser une pièce : clic, puis clic dans la 3D", E() == n + 1, f"{n} → {E()}"); photo("machine")
    a, b = ou(".pc", 4), ec(.5, -.38, .9); souris(("va", *a), ("bas",), ("va", a[0] + 30, a[1] + 5), ("va", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), ("va", b[0] - 20, b[1]), ("va", *b), ("attend", 200), ("haut",)); time.sleep(.4); ok("poser une pièce en la glissant", E() == n + 2, f"{n} → {E()}"); touches(ECHAP)
    p0 = js("return app.projet.machine.el.find(d=>d.nom=='BC2').p"); a, b = ec(.46, -.28, .93), ec(.40, -.05, .9); souris(("va", *a), ("bas",), ("va", a[0] + 8, a[1] - 8), ("va", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), ("va", *b), ("attend", 200), ("haut",)); time.sleep(.4); p1 = js("return app.projet.machine.el.find(d=>d.nom=='BC2').p"); ok("déplacer un bac", p0 != p1, f"{p0} {p1}")
    n = E(); clicd(*ec(.5, .1, .93)); photo("menu3d"); clic(*texte(".menu button", "Supprimer")); ok("3D : clic droit, supprimer", E() == n - 1, f"{n} → {E()}")
    a = ec(.14, -.12, .98); clic(*a); ok("choisir le robot", js("return document.querySelector('.gnom').value") == "R1"); clic(*ou(".gnom")); js("document.querySelector('.gnom').select()"); touches("Bras"); clic(*ec(-.5, -.2, .9)); ok("renommer, puis cliquer dans la 3D : le nom est gardé", js("return app.projet.machine.el.some(d=>d.nom=='Bras')"))
    clic(*ec(.14, -.12, .98)); clic(*texte("#insp button", "Viser dans la 3D")); clic(*ec(.10, .22, .975)); ok("apprendre un point au robot", js("return app.projet.machine.el.find(d=>d.t=='robot').points.length") == 2); photo("robot")
    clic(*texte(".seg.grand button", "Faire tourner")); time.sleep(1); ok("l'automate démarre", js("return app.auto.run")); a = ec(-.5, -.38, .955); souris(("va", *a), ("bas",), ("attend", 250)); v = js("return app.valeur('BP1')"); souris(("haut",)); time.sleep(.6); ok("bouton dans la 3D", v == 1 and js("return app.valeur('BP1')") == 0, str(v))
    clic(*ec(-.66, .22, 1.05)); clic(*ou("#insp .seg button", 2)); time.sleep(1); ok("commander une sortie à la main : une pièce tombe", js("return app.libre.M.pieces.length") == 1); photo("marche")
    clic(*texte(".seg.grand button", "Construire")); touches("\ue009") if False else None; js("app.retour(-1)"); ok("annuler", js("return app.projet.machine.el.find(d=>d.t=='robot').points.length") == 1); print("images par seconde :", js("return Math.round(1/(app._im||1))"))
except Exception as x: ko += 1; print("RATÉ    essai arrêté :", x); 
try: photo("fin")
except Exception: pass
ff.terminate(); print("TOUT EST BON" if not ko else f"{ko} RATÉS"); sys.exit(bool(ko))
