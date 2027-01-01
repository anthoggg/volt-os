"""Le dessin du poste et du pupitre (Cairo)."""
import math

BLEU, GRIS, ACIER, FONCE = (0.35, 0.66, 1), (0.42, 0.49, 0.58), (0.78, 0.82, 0.87), (0.10, 0.14, 0.21)
VERT, ROUGE, ORANGE, JAUNE = (0.27, 0.85, 0.49), (1, 0.36, 0.32), (1, 0.68, 0.22), (0.97, 0.79, 0.2)
L, H = 1000, 430            # taille de la scène, ensuite agrandie à la fenêtre
TAPIS_X, TAPIS_L, SOL = 470, 400, 250


def boite(c, x, y, l, h, r, rvb, bord=None, e=1.5):
    c.new_sub_path()
    for a, b, k in ((x + l - r, y + r, -1), (x + l - r, y + h - r, 0), (x + r, y + h - r, 1), (x + r, y + r, 2)):
        c.arc(a, b, r, k * math.pi / 2, (k + 1) * math.pi / 2)
    c.close_path()
    c.set_source_rgb(*rvb)
    if bord:
        c.fill_preserve()
        c.set_source_rgb(*bord)
        c.set_line_width(e)
        c.stroke()
    else:
        c.fill()


def texte(c, x, y, t, taille=13, rvb=(0.82, 0.88, 0.96), gras=False, place="milieu"):
    c.select_font_face("Sans", 0, 1 if gras else 0)
    c.set_font_size(taille)
    l = c.text_extents(t).x_advance
    c.move_to(x - (l / 2 if place == "milieu" else l if place == "droite" else 0), y)
    c.set_source_rgb(*rvb)
    c.show_text(t)
    c.new_path()
    return l


def led(c, x, y, on, rvb=VERT, r=6):
    if on:
        c.set_source_rgba(*rvb, 0.25)
        c.arc(x, y, r * 2, 0, 7)
        c.fill()
    c.arc(x, y, r, 0, 7)
    c.set_source_rgb(*(rvb if on else (0.19, 0.24, 0.32)))
    c.fill_preserve()
    c.set_source_rgb(0.45, 0.53, 0.63)
    c.set_line_width(1)
    c.stroke()


def etiquette(c, x, y, repere, on, rvb=VERT, cote="droite"):
    led(c, x, y, on, rvb)
    texte(c, x + (11 if cote == "droite" else -11), y + 5, repere, 14, (1, 1, 1) if on else (0.7, 0.78, 0.88), True, "gauche" if cote == "droite" else "droite")


def piece(c, x, y, mauvaise, t=34):
    boite(c, x - t / 2, y - t, t, t, 4, (0.86, 0.47, 0.42) if mauvaise else (0.93, 0.74, 0.35), (0.25, 0.17, 0.08), 1.5)
    c.set_source_rgb(0.25, 0.17, 0.08)
    c.set_line_width(2)
    if mauvaise:                     # une fissure
        c.move_to(x - 9, y - t + 2)
        for a, b in ((-2, -24), (-7, -17), (3, -11), (-1, -2)):
            c.line_to(x + a, y + b)
    else:
        c.arc(x, y - t / 2, 7, 0, 7)
    c.stroke()


def scene(c, larg, haut, v):
    """v : photo de l'état du poste, prise par la fenêtre."""
    k = min(larg / L, haut / H)
    c.translate((larg - L * k) / 2, (haut - H * k) / 2)
    c.scale(k, k)
    s, cap = v["s"], v["c"]
    # bâti
    boite(c, 40, SOL, 920, 16, 3, ACIER, (0.4, 0.46, 0.54))
    for x in (70, 420, 790):
        boite(c, x, SOL + 16, 22, 150, 2, (0.55, 0.61, 0.69), (0.35, 0.4, 0.48))
    boite(c, 30, SOL + 160, 940, 10, 3, (0.24, 0.29, 0.37))
    # distributeur et tuyaux d'air
    sortir = s["SortirVerin"] and v["air"]
    for x, plein in ((92, sortir), (246, v["air"] and not s["SortirVerin"])):
        c.set_line_width(6)
        c.set_source_rgb(*(BLEU if plein else (0.3, 0.36, 0.45)))
        c.move_to(x, SOL - 36)
        c.line_to(x, SOL + 52)
        c.stroke()
    boite(c, 78, SOL + 46, 184, 46, 5, (0.2, 0.25, 0.33), (0.45, 0.52, 0.62))
    boite(c, 132 + (14 if s["SortirVerin"] else -14), SOL + 54, 76, 30, 3, ACIER)
    etiquette(c, 96, SOL + 70, "", s["SortirVerin"], ORANGE)
    texte(c, 170, SOL + 112, "1Y1  distributeur", 14, (1, 1, 1) if s["SortirVerin"] else (0.7, 0.78, 0.88), True)
    if not v["air"]:
        texte(c, 170, SOL + 132, "air coupé", 14, ROUGE, True)
    # vérin : corps, piston vu par transparence, tige
    bout = 272 + 128 * v["pos"]
    boite(c, 262, SOL - 64, bout - 262, 12, 2, (0.88, 0.91, 0.95), (0.5, 0.56, 0.64), 1)
    boite(c, 76, SOL - 80, 190, 44, 5, (0.62, 0.68, 0.76), (0.36, 0.42, 0.5), 2)
    boite(c, 96, SOL - 70, 150, 24, 2, (0.13, 0.18, 0.26))
    px = 100 + 128 * v["pos"]
    c.set_source_rgba(*BLEU, 0.5 if sortir else 0.10)
    c.rectangle(97, SOL - 69, px - 97, 22)
    c.fill()
    c.set_source_rgba(*BLEU, 0.5 if v["air"] and not s["SortirVerin"] else 0.10)
    c.rectangle(px + 12, SOL - 69, 234 - px, 22)
    c.fill()
    boite(c, px + 8, SOL - 62, 246 - px, 8, 1, (0.88, 0.91, 0.95))
    boite(c, px, SOL - 70, 12, 24, 1, (0.95, 0.96, 0.98))
    boite(c, bout - 4, SOL - 74, 12, 62, 2, (0.30, 0.36, 0.46), (0.6, 0.67, 0.76))
    etiquette(c, 106, SOL - 96, "1S1", cap["VerinRentre"])
    etiquette(c, 200, SOL - 96, "1S2", cap["VerinSorti"])
    if v["coupe"]:
        c.set_source_rgb(*ROUGE)
        c.set_line_width(3)
        c.move_to(192, SOL - 104)
        c.line_to(238, SOL - 88)
        c.stroke()
    # magasin
    for x in (276, 318):
        boite(c, x, 26, 6, SOL - 62 if x == 318 else SOL - 66 - 26, 2, (0.46, 0.55, 0.66))
    n = v["magasin"]
    for i in range(min(n, 4)):
        piece(c, 300, SOL - 38 - 36 * i - (36 * v["chute"] if v["piece"] is not None else 0), False)
    if v["piece"] is not None:
        piece(c, max(300, bout + 25), SOL - 36 * v["chute"], v["piece"])
    texte(c, 300, 18, f"magasin : {n}", 14, (0.82, 0.88, 0.96) if n else ORANGE, True)
    etiquette(c, 346, SOL - 20, "B1", cap["PiecePresente"])
    # tapis
    boite(c, TAPIS_X - 22, SOL - 4, TAPIS_L + 30, 24, 12, (0.16, 0.20, 0.27), (0.45, 0.52, 0.62), 2)
    for i in range(6):
        x, a = TAPIS_X - 8 + i * 80, v["t"] * 3
        c.arc(x, SOL + 8, 8, 0, 7)
        c.set_source_rgb(0.5, 0.57, 0.66)
        c.fill()
        c.set_source_rgb(0.16, 0.2, 0.27)
        c.set_line_width(2)
        c.move_to(x, SOL + 8)
        c.line_to(x + 7 * math.cos(a), SOL + 8 + 7 * math.sin(a))
        c.stroke()
    # contrôle B2 et soufflette
    xb, xs = TAPIS_X + 0.20 * TAPIS_L, TAPIS_X + 0.38 * TAPIS_L
    boite(c, xb - 20, SOL - 128, 40, 34, 4, (0.2, 0.25, 0.33), (0.5, 0.57, 0.66))
    c.set_source_rgba(*((1, 0.36, 0.32, 0.35) if cap["PieceMauvaise"] else (0.35, 0.66, 1, 0.13)))
    c.move_to(xb - 6, SOL - 94)
    c.line_to(xb + 6, SOL - 94)
    c.line_to(xb + 16, SOL - 4)
    c.line_to(xb - 16, SOL - 4)
    c.fill()
    etiquette(c, xb - 12, SOL - 142, "B2", cap["PieceMauvaise"], ROUGE)
    boite(c, xs - 11, SOL - 112, 22, 40, 3, (0.66, 0.72, 0.8), (0.36, 0.42, 0.5))
    boite(c, xs - 5, SOL - 72, 10, 14, 1, (0.45, 0.52, 0.62))
    etiquette(c, xs - 14, SOL - 126, "2Y1", s["Soufflette"], ORANGE)
    if s["Soufflette"] and v["air"]:
        for i in range(5):
            y = SOL - 56 + ((v["t"] * 260 + i * 11) % 52)
            c.set_source_rgba(0.75, 0.9, 1, 0.75)
            c.set_line_width(2.5)
            c.move_to(xs - 9 + 4.5 * i, y)
            c.line_to(xs - 9 + 4.5 * i, y + 8)
            c.stroke()
    for p in v["tapis"]:
        piece(c, TAPIS_X + p[0] * TAPIS_L, SOL - 4, p[1])
    # bacs
    for x, l, rvb, nb, nom in ((xs - 50, 104, ROUGE, v["rebut"], "rebut"), (TAPIS_X + TAPIS_L - 4, 110, VERT, v["bons"], "bonnes")):
        h = 74
        c.set_source_rgba(*rvb, 0.12)
        c.rectangle(x, SOL + 62, l, h)
        c.fill()
        c.set_source_rgb(*rvb)
        c.set_line_width(3)
        c.move_to(x, SOL + 62)
        c.line_to(x, SOL + 62 + h)
        c.line_to(x + l, SOL + 62 + h)
        c.line_to(x + l, SOL + 62)
        c.stroke()
        texte(c, x + l / 2, SOL + 106, str(nb), 30, (1, 1, 1), True)
        texte(c, x + l / 2, SOL + 127, nom, 14, (0.82, 0.88, 0.96))
    for f in v["chutes"]:            # pièces qui tombent
        piece(c, f[0], f[1], f[2])


# --- Le pupitre : tout est cliquable
BOUTONS = {"s1": (90, 56, 30), "s2": (200, 56, 30), "s3": (310, 56, 30), "au": (690, 56, 38)}


def pupitre(c, larg, haut, v):
    k = min(larg / 780, haut / 124)
    c.translate((larg - 780 * k) / 2, (haut - 124 * k) / 2)
    c.scale(k, k)
    boite(c, 4, 4, 772, 116, 10, (0.66, 0.70, 0.75), (0.86, 0.89, 0.92), 2)
    for x, y in ((18, 18), (762, 18), (18, 106), (762, 106)):
        c.arc(x, y, 5, 0, 7)
        c.set_source_rgb(0.45, 0.5, 0.56)
        c.fill()
    noir = (0.1, 0.13, 0.18)

    def rond(x, y, r, rvb, appuye):
        c.arc(x, y, r + 5, 0, 7)
        c.set_source_rgb(0.92, 0.94, 0.96)
        c.fill()
        c.arc(x, y + (2 if appuye else 0), r - (2 if appuye else 0), 0, 7)
        c.set_source_rgb(*(tuple(q * 0.72 for q in rvb) if appuye else rvb))
        c.fill()

    rond(*BOUTONS["s1"], (0.1, 0.62, 0.32), v["s1"])
    rond(*BOUTONS["s2"], (0.16, 0.42, 0.84), v["s2"])
    texte(c, 90, 110, "S1  Départ", 13, noir, True)
    texte(c, 200, 110, "S2  Réarmer", 13, noir, True)
    x, y, r = BOUTONS["s3"]
    rond(x, y, r, (0.13, 0.16, 0.2), False)
    c.save()
    c.translate(x, y)
    c.rotate(0.7 if v["auto"] else -0.7)
    boite(c, -6, -27, 12, 54, 4, (0.93, 0.95, 0.97))
    c.restore()
    texte(c, 262, 32, "MANU", 11, noir, not v["auto"])
    texte(c, 358, 32, "AUTO", 11, noir, v["auto"])
    texte(c, 310, 110, "S3", 13, noir, True)
    for x, nom, rvb, on in ((430, "H1", VERT, v["s"]["VoyantVert"]), (500, "H2", ROUGE, v["s"]["VoyantRouge"]), (570, "H3", ORANGE, v["s"]["VoyantOrange"])):
        if on:
            c.set_source_rgba(*rvb, 0.45)
            c.arc(x, 56, 31, 0, 7)
            c.fill()
        c.arc(x, 56, 22, 0, 7)
        c.set_source_rgb(0.92, 0.94, 0.96)
        c.fill()
        c.arc(x, 56, 17, 0, 7)
        c.set_source_rgb(*(rvb if on else tuple(q * 0.33 for q in rvb)))
        c.fill()
        texte(c, x, 110, nom, 13, noir, True)
    x, y, r = BOUTONS["au"]
    c.arc(x, y, r + 8, 0, 7)
    c.set_source_rgb(*JAUNE)
    c.fill()
    c.arc(x, y + 2, r - (5 if v["au"] else 0), 0, 7)
    c.set_source_rgb(*((0.62, 0.08, 0.07) if v["au"] else (0.85, 0.13, 0.11)))
    c.fill()
    texte(c, x, y + 7, "STOP", 15, (1, 1, 1), True)
    texte(c, 628, 110, "AU", 13, noir, True)
    if v["au"]:
        texte(c, 628, 92, "enclenché", 10, (0.6, 0.06, 0.05), True)


def sous_la_souris(larg, haut, mx, my):
    k = min(larg / 780, haut / 124)
    x, y = (mx - (larg - 780 * k) / 2) / k, (my - (haut - 124 * k) / 2) / k
    return next((n for n, (a, b, r) in BOUTONS.items() if math.hypot(x - a, y - b) <= r + 9), None)


def courbe(c, larg, haut, valeurs):
    """Temps des derniers cycles."""
    boite(c, 0, 0, larg, haut, 8, (0.045, 0.07, 0.125), (0.14, 0.2, 0.31), 1)
    v = valeurs[-20:]
    if not v:
        return texte(c, larg / 2, haut / 2 + 5, "Aucun cycle pour l'instant", 13, (0.6, 0.68, 0.78))
    m = max(max(v), 0.1) * 1.25
    e = (larg - 24) / 20
    for i, t in enumerate(v):
        h = (haut - 34) * t / m
        boite(c, 12 + i * e + 2, haut - 10 - h, e - 4, h, min(3, h / 2), BLEU)
    texte(c, 12, 17, f"Temps des {len(v)} derniers cycles" if len(v) > 1 else "Temps du dernier cycle", 12, (0.7, 0.78, 0.88), place="gauche")
    texte(c, larg - 12, 17, f"{v[-1]:.2f} s".replace(".", ","), 12, (1, 1, 1), True, "droite")
