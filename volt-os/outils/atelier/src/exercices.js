// Les exercices. Ici on regarde seulement si la machine fait ce qui est demandé ; le programme est à écrire.
class Ex {
  taux = .17; tapisForce = true
  recommencer() { this.fait = this.criteres.map(() => false); this.erreur = ""; this.vu = null; this.avant = null; this.debut() }
  debut() { } get reussi() { return !!this.fait && this.fait.every(Boolean) }
  rate(t) { this.erreur = t; this.fait = this.criteres.map(() => false); this.debut() }
  regarder(p, c, s, dt, a) {
    if (this.reussi) return; const nv = this.vu == null ? [] : p.evts.filter(e => e[0] > this.vu).map(e => e[2]); this.vu = p.no; const e = { ...c, ...s }, av = this.avant; this.monte = new Set; this.tombe = new Set
    if (av) for (const n in e) { if (e[n] && !av[n]) this.monte.add(n); if (!e[n] && av[n]) this.tombe.add(n) } this.avant = e; this.suivre(p, p.t, c, s, nv, dt, a)
  }
}
class E1 extends Ex {
  nom = "Aller-retour"; but = "Un appui sur S1 : le vérin sort jusqu'au bout, puis il rentre."
  regles = ["S1 est un bouton à impulsion : un appui bref doit suffire.", "1Y1 commande un distributeur monostable : il faut le garder à 1 pendant toute la sortie.", "Si on garde le doigt sur S1, le vérin ne fait qu'un seul cycle."]
  criteres = ["3 cycles complets, un par appui", "S1 gardé enfoncé : un seul cycle"]
  indices = ["Le bouton est relâché avant la fin de la course. Qu'est-ce qui doit se souvenir de la demande ?", "Cherche deux choses : ce qui fait démarrer la sortie, et le capteur qui doit l'arrêter.", "Pour le doigt qui reste sur S1, regarde le contact « front montant » dans la barre d'outils."]
  debut() { this.demande = null; this.pris = true; this.n = 0; this.tenu = false; this.fin = null }
  suivre(p, t, c, s, nv) {
    if (this.monte.has("BpDepart")) { this.demande = t; this.pris = false; this.tenu = true; this.fin = null } if (!c.BpDepart) this.tenu = false
    for (const e of nv) if (e == "part") { if (this.demande == null || this.pris || t - this.demande > 1) return this.rate("Le vérin est parti sans nouvel appui sur S1."); this.pris = true } else if (e == "demi-tour") return this.rate("Le vérin est rentré avant d'atteindre 1S2."); else if (e == "rentre" && this.pris) { this.n++; this.fin = this.tenu ? t : null }
    this.fait[0] ||= this.n >= 3; if (this.fin != null && this.tenu && t - this.fin > 1) this.fait[1] = true
  }
}
class E2 extends Ex {
  nom = "Pas de pièce, pas de cycle"; but = "Le cycle ne part que s'il y a une pièce devant le vérin. Le voyant vert dit « prêt »."
  regles = ["S1 lance un cycle seulement si B1 voit une pièce et si le vérin est rentré.", "H1 (vert) est allumé quand la machine est prête : vérin rentré et pièce présente. Sinon il est éteint.", "Pour l'essai sans pièce, clique sur « Vider le magasin »."]
  criteres = ["2 cycles avec une pièce", "Magasin vide : S1 ne fait rien", "H1 dit toujours la vérité"]
  indices = ["Garde ton programme de l'exercice 1. Il ne manque que des conditions au départ.", "H1 ne dépend que de deux capteurs, et il n'a pas besoin de mémoire."]
  debut() { this.n = 0; this.vide = null; this.on = this.off = this.faux = 0; this.avec = false; this.etait = [true, true] }
  suivre(p, t, c, s, nv, dt) {
    const pret = c.VerinRentre && c.PiecePresente; if (this.monte.has("BpDepart")) { const [r, q] = this.etait; this.avec = r && q; this.vide = r && !q ? t : null }
    for (const e of nv) if (e == "part") { if (this.vide != null) return this.rate("Le vérin est parti alors qu'il n'y avait pas de pièce.") } else if (e == "rentre" && this.avec) this.n++
    this.etait = [c.VerinRentre, c.PiecePresente]; if (this.vide != null && t - this.vide > 1) { this.fait[1] = true; this.vide = null } this.fait[0] ||= this.n >= 2
    if (!!s.VoyantVert == !!pret) { this.faux = 0; if (pret) this.on += dt; else this.off += dt } else if ((this.faux += dt) > .4) { this.on = this.off = 0; this.fait[2] = false; this.erreur = s.VoyantVert ? "H1 est allumé alors que la machine n'est pas prête." : "La machine est prête, mais H1 est éteint." }
    this.fait[2] ||= this.on > 1 && this.off > 1
  }
}
class E3 extends Ex {
  nom = "Marche automatique"; but = "Commutateur sur AUTO : un appui sur S1 lance la production, et les cycles s'enchaînent tout seuls."
  regles = ["S3 = 1 : AUTO. Après un appui sur S1, le vérin recommence tant qu'il y a des pièces.", "S3 = 0 : MANU. Un appui, un cycle, comme avant.", "Si on repasse en MANU pendant un cycle, le cycle se termine, puis la machine s'arrête.", "Magasin vide : le vérin attend. Il repart tout seul quand on remplit."]
  criteres = ["5 cycles à la suite en AUTO, un seul appui", "Retour en MANU : le cycle finit, puis arrêt", "Magasin vide puis rempli : ça repart tout seul"]
  indices = ["Il y a deux mémoires : « la production est en marche » et « le vérin doit sortir ».", "La première se met à 1 avec S1 en AUTO. Qu'est-ce qui la remet à 0 ?", "La deuxième peut démarrer de deux façons : un appui, ou la production en marche avec une pièce."]
  debut() { this.n = 0; this.manu = null; this.vide = 0 }
  suivre(p, t, c, s, nv, dt) {
    if (this.monte.has("BpDepart")) this.debut(); if (this.tombe.has("ModeAuto")) this.manu = this.n && p.pos > .02 ? [null] : null
    for (const e of nv) if (e == "part") { if (this.manu && this.manu[0] != null) return this.rate("La machine est repartie alors que le commutateur est sur MANU."); if (this.vide > 1.2 && c.ModeAuto) this.fait[2] = true; this.vide = 0 } else if (e == "demi-tour") return this.rate("Le vérin est rentré avant d'atteindre 1S2."); else if (e == "rentre") { if (c.ModeAuto) this.n++; if (this.manu) this.manu[0] = t }
    if (this.manu && this.manu[0] != null && t - this.manu[0] > 1.5) { this.fait[1] = true; this.manu = null } if (c.ModeAuto && this.n && !p.pile.length) this.vide += dt; this.fait[0] ||= this.n >= 5
  }
}
class E4 extends Ex {
  nom = "Arrêt d'urgence"; but = "AU coupe tout. Après, rien ne repart sans réarmement."
  regles = ["AU est un contact NF : il vaut 1 quand tout va bien, 0 quand on a frappé dessus.", "Dès que AU tombe à 0 : plus de sortie du vérin, et H2 (rouge) s'allume.", "Quand on déverrouille AU, rien ne bouge, même si on appuie sur S1.", "Il faut réarmer avec S2. Ensuite S1 marche à nouveau et H2 est éteint.", "Sur une vraie machine, l'arrêt d'urgence coupe aussi l'énergie par un relais de sécurité câblé. Le programme seul ne suffit jamais."]
  criteres = ["AU pendant la sortie : 1Y1 retombe aussitôt", "H2 allumé pendant l'arrêt", "AU déverrouillé sans réarmer : S1 ne fait rien", "S2 puis S1 : la machine repart"]
  indices = ["Il te faut une mémoire « machine en défaut ».", "Elle se met à 1 quand ArretOK passe à 0. Quand a-t-elle le droit de revenir à 0 ?", "Toutes les conditions de sortie du vérin doivent regarder cette mémoire."]
  debut() { this.phase = "marche"; this.tc = this.essai = null; this.rouge = 0; this.sortait = false }
  suivre(p, t, c, s, nv, dt) {
    if (this.tombe.has("ArretOK")) { this.phase = "arret"; this.tc = p.pos > .02 && this.sortait ? t : null; this.rouge = 0; this.essai = null } this.sortait = !!s.SortirVerin; if (this.phase == "marche") return
    if (this.tc != null && t - this.tc > .3) { this.tc = null; if (s.SortirVerin) return this.rate("AU est enclenché, mais 1Y1 est resté à 1."); this.fait[0] = true }
    if (!c.ArretOK) { this.rouge = s.VoyantRouge ? this.rouge + dt : 0; this.fait[1] ||= this.rouge > .5; this.phase = "arret" } else if (this.phase == "arret") this.phase = "deverrouille"
    if (this.phase == "deverrouille") { if (nv.includes("part")) return this.rate("Le vérin est parti avant le réarmement."); if (this.monte.has("BpDepart")) this.essai = t; if (this.essai && t - this.essai > .8) { this.fait[2] = true; this.essai = null } if (this.monte.has("BpRearmement")) this.phase = "rearme" }
    else if (this.phase == "rearme" && nv.includes("rentre")) { this.fait[3] ||= !s.VoyantRouge; this.phase = "marche" }
  }
}
class E5 extends Ex {
  nom = "Capteur en panne"; but = "Le vérin sort, mais 1S2 ne répond pas. La machine doit s'en rendre compte toute seule."
  regles = ["Si 1S2 n'arrive pas 2 secondes après le début de la sortie, c'est un défaut : 1Y1 retombe.", "H2 clignote tant que le défaut n'est pas réarmé.", "Une fois la panne réparée, S2 efface le défaut. S1 relance un cycle normal.", "Crée la panne avec « Débrancher 1S2 » ou « Couper l'air »."]
  criteres = ["1Y1 retombe environ 2 s après", "H2 clignote", "Réparé, S2, S1 : un cycle complet"]
  indices = ["Une temporisation TON compte le temps pendant qu'une condition reste vraie. Laquelle ?", "Le défaut est une mémoire, comme à l'exercice 4. Tu peux utiliser la même, ou une deuxième.", "Pour clignoter, regarde dans Outils → Objets système : un bit change d'état tout seul."]
  debut() { this.t1 = null; this.defaut = false; this.ch = []; this.repare = 0 }
  suivre(p, t, c, s, nv) {
    const panne = p.sans_air || p.capteur_coupe; if (this.monte.has("SortirVerin")) this.t1 = t
    if (panne && this.t1 != null) { const d = t - this.t1; if (!s.SortirVerin) { this.t1 = null; if (d >= 1.5 && d <= 3) { this.fait[0] = this.defaut = true; this.ch = [] } else if (d > .3) return this.rate(`1Y1 est retombé au bout de ${d.toFixed(1).replace(".", ",")} s. Il faut environ 2 s.`) } else if (d > 3.5) return this.rate("1S2 ne répond pas depuis plus de 3 secondes, et 1Y1 est toujours à 1.") }
    if (this.defaut) { if (this.monte.has("VoyantRouge") || this.tombe.has("VoyantRouge")) this.ch = [...this.ch.filter(x => t - x < 4), t]; const e = this.ch.slice(1).map((x, i) => x - this.ch[i]).slice(-3); if (e.length >= 3 && e.every(x => x >= .1 && x <= 1.5)) this.fait[1] = true; if (!panne && this.monte.has("BpRearmement")) this.repare = 1; if (this.repare && nv.includes("rentre") && !panne) this.fait[2] = true }
  }
}
class E6 extends Ex {
  nom = "Trier les pièces"; but = "B2 repère les pièces mauvaises. La soufflette doit les envoyer au rebut, et elles seules."; taux = .35
  regles = ["Pièce bonne : bouton vert. Pièce mauvaise : bouton rouge, un contact NC s'est glissé dans la série.", "B2 passe à 1 quand une pièce mauvaise passe devant le contrôle.", "La soufflette 2Y1 est plus loin sur le tapis : la pièce y arrive environ 0,7 s après B2.", "Un jet court suffit. S'il dure trop longtemps, il emporte aussi la pièce suivante."]
  criteres = ["3 pièces mauvaises au rebut", "5 pièces bonnes dans le bac, sans aucune erreur"]
  indices = ["Une temporisation retarde un signal, une autre fabrique une impulsion de durée fixe.", "Regarde ce que fait un %TM réglé en TON, puis en TP. L'un peut lancer l'autre.", "B2 est court : il retombe avant la fin du délai. Il faut garder l'information."]
  debut() { this.m = this.b = 0 }
  suivre(p, t, c, s, nv) { for (const e of nv) { if (e == "soufflee-bonne") return this.rate("Une pièce bonne est partie au rebut."); if (e == "bac-mauvaise") return this.rate("Une pièce mauvaise est arrivée dans le bac des bonnes."); this.m += e == "soufflee-mauvaise"; this.b += e == "bac-bonne" } this.fait = [this.m >= 3, this.b >= 5] }
}
class E7 extends Ex {
  nom = "Commander le tapis"; but = "Le tapis ne doit tourner que quand il sert. Il tourne quand une pièce arrive, et il s'arrête quand la pièce est tombée dans le bac."; tapisForce = false
  regles = ["KM1 est le contacteur du moteur de tapis. Dans cet exercice, c'est ton programme qui le commande.", "Dès que le vérin a poussé une pièce sur le tapis, KM1 passe à 1.", "B3 voit la pièce en bout de tapis. Une fois la pièce tombée, KM1 revient à 0 en moins de 3 secondes.", "Tapis arrêté au démarrage."]
  criteres = ["3 pièces amenées jusqu'au bac", "Le tapis s'arrête après la dernière pièce", "Jamais plus de 3 s à vide"]
  indices = ["Il faut une mémoire « tapis en marche ». Quel capteur dit qu'une pièce vient d'être posée ?", "B3 passe à 1 quand la pièce arrive, puis à 0 quand elle tombe. Quel front t'intéresse ?", "Si tu poses plusieurs pièces de suite, demande-toi comment savoir s'il en reste sur le tapis. Un compteur sait monter et descendre."]
  debut() { this.n = 0; this.vide = 0; this.bloq = 0; this.ok = 0 }
  suivre(p, t, c, s, nv, dt) {
    for (const e of nv) if (e == "bac-bonne" || e == "bac-mauvaise") this.n++; const occ = p.tapis.length > 0
    if (occ && !s.MoteurTapis && p.pos <= .02) { if ((this.bloq += dt) > 2.5) return this.rate("Une pièce attend sur le tapis, mais KM1 est à 0.") } else this.bloq = 0
    if (!occ && s.MoteurTapis) { this.ok = 0; if ((this.vide += dt) > 3) return this.rate("Le tapis tourne à vide depuis plus de 3 secondes.") } else this.vide = 0
    this.fait[0] = this.n >= 3; if (!occ && !s.MoteurTapis && this.n >= 1) this.ok += dt; if (this.ok > 1) { this.fait[1] = true; if (this.n >= 3) this.fait[2] = true }
  }
}
class E8 extends Ex {
  nom = "Faire un lot de 5"; but = "En AUTO, la machine pousse 5 pièces, puis elle s'arrête et allume H3. S2 autorise le lot suivant."
  regles = ["S1 lance le lot, commutateur sur AUTO.", "Après 5 pièces poussées, le vérin s'arrête tout seul et H3 (orange) s'allume.", "Lot fini : S1 ne fait rien tant qu'on n'a pas appuyé sur S2.", "S2 éteint H3 et remet le compte à zéro. S1 lance alors un nouveau lot de 5."]
  criteres = ["Un lot de 5 pièces, pas une de plus", "H3 allumé quand le lot est fini", "S1 sans S2 : rien ne bouge", "S2 puis S1 : un deuxième lot de 5"]
  indices = ["Il existe un bloc qui compte : %C. Regarde ses entrées dans Configuration → Compteurs.", "Quel événement compte une pièce, une seule fois ? La sortie .D du compteur dit que le compte est bon.", "Le bit « lot fini » bloque le départ et allume H3. S2 remet le compteur à zéro."]
  debut() { this.n = 0; this.lot = 0; this.repos = 0; this.essai = null; this.phase = 0 }
  suivre(p, t, c, s, nv, dt) {
    for (const e of nv) { if (e == "part") { if (this.phase == 1) return this.rate("Le vérin est reparti alors que le lot est fini."); this.repos = 0 } if (e == "rentre") this.n++ } if (this.n > 5) return this.rate("Le lot dépasse 5 pièces."); this.repos = p.pos <= .02 ? this.repos + dt : 0
    if (this.phase == 0 && this.n == 5 && this.repos > 1.5) { this.phase = 1; if (!this.lot) this.fait[0] = true; else this.fait[3] = true; this.lot++; this.orange = 0 }
    if (this.phase == 1) { this.orange = s.VoyantOrange ? (this.orange || 0) + dt : 0; if (this.orange > .5) this.fait[1] = true; if (this.monte.has("BpDepart")) this.essai = t; if (this.essai && t - this.essai > .8) { this.fait[2] = true; this.essai = null } if (this.monte.has("BpRearmement")) { this.phase = 0; this.n = 0; this.essai = null } }
  }
}
class E9 extends Ex {
  nom = "Le cycle en GRAFCET"; but = "Le même cycle que l'exercice 2, mais écrit en GRAFCET : attendre, sortir, rentrer."
  regles = ["Ajoute un programme de type GRAFCET, avec une étape initiale et au moins trois étapes.", "S1, une pièce présente et le vérin rentré : on quitte l'étape initiale.", "Chaque étape commande ce qu'elle doit, et la transition attend le bon capteur.", "Vérin sorti : attendre 0,5 s avant de rentrer. Une durée s'écrit 0,5s/X1 (0,5 s après l'activation de l'étape 1)."]
  criteres = ["Le GRAFCET a au moins 3 étapes", "3 cycles complets", "0,5 s d'attente vérin sorti"]
  indices = ["Dessine d'abord les étapes sur papier : une étape par chose que fait la machine.", "L'attente peut être une étape à part, qui garde le vérin sorti.", "Une étape qui commande 1Y1 en N relâche 1Y1 dès qu'elle est quittée."]
  debut() { this.n = 0; this.att = 0; this.bon = true }
  suivre(p, t, c, s, nv, dt, a) {
    const g = (a?.p.pou || []).filter(x => x.lang == "SFC"), ecrit = a ? a.refs.filter(r => r.mode == "E" && r.a == "%Q0.0") : []; this.fait[0] = g.some(x => x.etapes.length >= 3) && ecrit.length > 0 && ecrit.every(r => a.p.pou[r.pou].lang == "SFC")
    if (c.VerinSorti) this.att += dt; for (const e of nv) if (e == "sorti") this.att = 0; else if (e == "demi-tour") return this.rate("Le vérin est rentré avant d'atteindre 1S2."); else if (e == "rentre") { this.n++; this.bon = this.att > .4 && this.att < 1; if (!this.bon) { this.erreur = `Le vérin est resté sorti ${this.att.toFixed(1).replace(".", ",")} s. Il faut 0,5 s.`; this.fait[2] = false } else this.fait[2] = true; this.att = 0 }
    this.fait[1] = this.n >= 3
  }
}
class E10 extends Ex {
  nom = "L'écran de l'opérateur"; but = "L'écran du pupitre affiche le nombre de pièces poussées, et un bouton à l'écran remet le compte à zéro."
  regles = ["Dans Visualisation, ajoute une « Valeur » reliée à un mot, par exemple %MW0.", "Le programme compte les pièces poussées dans ce mot.", "Ajoute un « Bouton » relié à un bit, par exemple %M10. Quand on le touche, le compte revient à 0."]
  criteres = ["L'écran affiche le bon compte sur 3 pièces", "Le bouton de l'écran remet à 0"]
  indices = ["Pour ajouter 1 à un mot, il y a le bloc « Opération ».", "Attention : tant que le contact est fermé, l'opération recommence à chaque cycle. Comment ne la faire qu'une fois ?"]
  debut() { this.n = null; this.haut = 0 }
  suivre(p, t, c, s, nv, dt, a) {
    const w = (a?.p.ecran || []).filter(x => x.t == "valeur"), b = (a?.p.ecran || []).filter(x => x.t == "bouton"); this.n ??= { k: 0 }; for (const e of nv) if (e == "rentre") this.n.k++; const vals = w.map(x => a.valeur(x.a)); this.n.b ??= vals.slice(); if (this.n.b.length != vals.length) this.n = { k: 0, b: vals.slice() }
    if (p.pos <= .02 && this.n.k >= 3 && vals.some((v, i) => v - this.n.b[i] == this.n.k)) { this.fait[0] = true; this.haut = 1 } if (this.haut && b.length && a.toucheEcran && t - a.toucheEcran < 1 && vals.some(v => v === 0)) this.fait[1] = true
    if (this.n.k >= 4 && !this.fait[0]) this.erreur = w.length ? "Le nombre affiché n'est pas le nombre de pièces poussées." : "Il n'y a pas encore de « Valeur » sur l'écran."
  }
}
export const EXERCICES = [E1, E2, E3, E4, E5, E6, E7, E8, E9, E10]
