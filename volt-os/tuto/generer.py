#!/usr/bin/env python3
"""Fabrique le tuto (tuto.html, tuto.json, kali.tsv) à partir des fichiers texte de ce dossier.
Pour ajouter une commande : une ligne de plus dans commandes.txt, puis relance la construction."""
import html, json, os, re, sys
ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ICI, "../systeme/usr/share/volt/tuto")

def lire(nom, n):
    sec, lignes = "", []
    for i, l in enumerate(open(os.path.join(ICI, nom), encoding="utf-8"), 1):
        l = l.rstrip("\n")
        if l.startswith("## "): sec = l[3:]; continue
        if not l.strip() or l.startswith("# "): continue
        c = [x.strip() for x in l.split(" ¦ ")]
        if len(c) != n: sys.exit(f"{nom}, ligne {i} : {len(c)} colonnes au lieu de {n}\n  {l}")
        lignes.append((sec, *c))
    return lignes

cmd = [dict(s=s, n=n, d=d, e=e, f=f) for s, n, d, e, f in lire("commandes.txt", 4)]
kali = [dict(s=s, n=n, d=d, e=e, c=c, p=p, v=int(v)) for s, n, d, e, c, p, v in lire("kali.txt", 6)]
apps = [dict(s=s, n=n, d=d, t=t, i=i) for s, n, d, t, i in lire("applications.txt", 4)]
for a in apps:
    if a["t"] not in ("apt", "flatpak"): sys.exit(f"applications.txt : type inconnu pour {a['n']}")
guides = json.load(open(os.path.join(ICI, "guides.json"), encoding="utf-8"))

E = html.escape
slug = lambda t: re.sub(r"[^a-z0-9]+", "-", t.lower().translate(str.maketrans("éèêàâîôûùç", "eeeaaiouuc"))).strip("-")

def exemple(e): return f'<div class="ex"><code>{E(e)}</code><button type="button" class="cp" aria-label="Copier la commande">Copier</button></div>'

def bloc(b):
    h = f'<article class="fiche" id="{slug(b["t"])}"><h3>{b["t"]}</h3>'
    h += b.get("html", "")
    if "liste" in b: h += "<ol>" + "".join(f"<li>{x}</li>" for x in b["liste"]) + "</ol>"
    if "table" in b:
        t = b["table"]
        h += '<div class="tab"><table><thead><tr>' + "".join(f"<th>{x}</th>" for x in t[0]) + "</tr></thead><tbody>"
        h += "".join("<tr>" + "".join(f"<td>{x}</td>" for x in l) + "</tr>" for l in t[1:]) + "</tbody></table></div>"
    return h + "</article>"

def groupes(items, rendu, pre):
    out, ordre = [], []
    for x in items:
        if x["s"] not in ordre: ordre.append(x["s"])
    for s in ordre:
        out.append(f'<div class="groupe" id="{pre}-{slug(s)}"><h3 class="gt">{E(s)}</h3>' + "".join(rendu(x) for x in items if x["s"] == s) + "</div>")
    return "".join(out), [(f"{pre}-{slug(s)}", s) for s in ordre]

def r_cmd(c):
    return (f'<article class="ligne" data-n="{E(c["n"])}"><h4>{E(c["n"])}</h4><div class="corps"><p>{E(c["d"])}</p>'
            f'{exemple(c["e"])}<p class="fait">{E(c["f"])}</p></div></article>')
NIV = {1: "Débutant", 2: "Intermédiaire", 3: "Avancé"}
def r_kali(c):
    return (f'<article class="ligne" data-n="{E(c["n"])}"><h4>{E(c["n"])}<span class="niv n{c["v"]}">{NIV[c["v"]]}</span></h4><div class="corps"><p>{E(c["d"])}</p>'
            f'{exemple(c["e"])}<p class="fait">{E(c["c"])} <a href="https://www.kali.org/tools/{c["p"]}/">Page officielle</a></p></div></article>')

def r_app(a):
    return f'<article class="ligne app" data-n="{E(a["n"])}"><h4>{E(a["n"])}</h4><div class="corps"><p>{E(a["d"])}</p></div></article>'

hc, nc = groupes(cmd, r_cmd, "c")
hk, nk = groupes(kali, r_kali, "k")
ha, na = groupes(apps, r_app, "a")
nav, corps = [], []
for g in guides:
    nav.append(f'<li><a href="#{g["id"]}">{g["titre"]}</a></li>')
    corps.append(f'<section id="{g["id"]}"><h2>{g["titre"]}</h2>' + "".join(bloc(b) for b in g["blocs"]) + "</section>")
    if g["id"] == "quotidien":
        nav.append(f'<li><a href="#applications">Applications à ajouter</a><ul>' + "".join(f'<li><a href="#{i}">{E(s)}</a></li>' for i, s in na) + "</ul></li>")
        corps.append(f'<section id="applications"><h2>Applications à ajouter</h2><p class="intro">{len(apps)} applications gratuites, dans <b>Centre @NOM@ → Choisir des applications</b>. Une application installée prend de la place sur le disque, mais pas de mémoire tant qu\'elle est fermée. Deux exceptions restent actives en arrière-plan : KDE Connect et OpenSnitch.</p>{ha}</section>')
        nav.append(f'<li><a href="#commandes">Les commandes</a><ul>' + "".join(f'<li><a href="#{i}">{E(s)}</a></li>' for i, s in nc) + "</ul></li>")
        corps.append(f'<section id="commandes"><h2>Les commandes Linux</h2><p class="intro">Voici les {len(cmd)} commandes qui servent vraiment. Linux en compte des milliers d\'autres, et leur nombre change avec chaque logiciel installé. Pour voir toutes celles de ton PC : <code>compgen -c | sort -u | less</code>. Pour comprendre l\'une d\'elles : <code>man nom</code>.</p>{hc}</section>')
    if g["id"] == "kali-guide":
        nav.append(f'<li><a href="#outils">Les outils Kali</a><ul>' + "".join(f'<li><a href="#{i}">{E(s)}</a></li>' for i, s in nk) + "</ul></li>")
        corps.append(f'<section id="outils"><h2>Les outils Kali</h2><p class="intro">{len(kali)} outils à connaître, classés par usage. Kali en contient plusieurs centaines : la liste complète est sur <a href="https://www.kali.org/tools/">kali.org/tools</a>. Pour les outils avancés, la fiche dit à quoi ils servent et où apprendre. Leur maîtrise passe par un laboratoire.</p>{hk}</section>')

page = open(os.path.join(ICI, "modele.html"), encoding="utf-8").read()
page = page.replace("{{NAV}}", "".join(nav)).replace("{{CORPS}}", "".join(corps))
os.makedirs(SORTIE, exist_ok=True)
w = lambda n, t: open(os.path.join(SORTIE, n), "w", encoding="utf-8").write(t)
w("tuto.html", page)
w("tuto.json", json.dumps(dict(commandes=cmd, kali=kali, apps=apps, guides=guides), ensure_ascii=False))
w("applications.tsv", "".join("\t".join((a["s"], a["n"], a["d"], a["t"], a["i"])) + "\n" for a in apps))
w("kali.tsv", "".join("\t".join((c["s"], c["n"], c["d"], c["e"], c["c"], c["p"], str(c["v"]))) + "\n" for c in kali))
print(f"tuto : {len(cmd)} commandes, {len(kali)} outils Kali, {len(apps)} applications, {sum(len(g['blocs']) for g in guides)} fiches pratiques")
