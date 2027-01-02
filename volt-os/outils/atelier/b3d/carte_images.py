"""Les modules électroniques de la Fabrique, vus de dessus, rendus un par un (mm). python b3d/carte_images.py [noms] → arm/c-<nom>.png"""
import math, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import armoire_images as A; from armoire_images import Piece, mat, neuf
A.PX = 12; A.M = 6
def pcb(p, c="pcb", x=0, y=0, w=None, h=None, r=1.2, trous=()):
    K = dict(pcb=(.012, .05, .16), pcbn=(.012, .014, .02), pcbv=(.01, .13, .045), pcbr=(.28, .012, .012)); m = mat(c, K[c], .32, cc=.6); p.bo(x, y, w or p.w, h or p.h, 0, 1.6, m, r, 5)
    for X, Y in trous: p.cy(X, Y, 2, 1.5, 1.68, "laiton", 0); p.cy(X, Y, 1.3, 1.5, 1.72, "trou", 0)
def broches(p, xs, y, noms, haut=False):
    """La barrette : ses broches sortent en bas du module."""
    p.bo(xs[0] - 1.9, y - 1.3, xs[-1] - xs[0] + 3.8, 2.6, 1.5, 4, "noir", .2)
    for x, n in zip(xs, noms): p.bo(x - .35, y - .35, .7, 4.6, 2.3, 3, "laiton", .12); p.cy(x, y, .9, 1.5, 4.1, "acier", .2); p.tx(n, x, y - 3.2, 1.6, "blanc", taille=1.5, gras=True)
def cms(p, x, y, w=2, h=1.2, c="noir"): p.bo(x - w / 2, y - h / 2, w, h, 1.5, 2.3, c, .1); p.bo(x - w / 2 - .25, y - h / 2, .5, h, 1.5, 2.2, "acier", .05); p.bo(x + w / 2 - .25, y - h / 2, .5, h, 1.5, 2.2, "acier", .05)
H1, H2 = ["VIN", "GND", "13", "12", "14", "27", "26", "25", "33", "32", "35", "34", "39", "36", "EN"], ["3V3", "GND", "15", "2", "4", "16", "17", "5", "18", "19", "21", "RX", "TX", "22", "23"]
def esp32(p):
    pcb(p, "pcbn", r=2, trous=((3.5, 3.5), (3.5, 40.5), (80.5, 3.5), (80.5, 40.5)))
    for y, l in ((3.4, H1), (40.6, H2)):
        p.bo(11, y - 1.9, 62.4, 3.8, 1.5, 8, "noir", .3)
        for i, n in enumerate(l): x = 13.6 + i * 4.06; p.bo(x - .8, y - .8, 1.6, 1.6, 7.9, 8.06, "trou", 0); p.tx(n, x, y + (4.1 if y < 20 else -4.1), 1.6, "blanc", taille=1.75, gras=True)
    p.bo(52, 12.5, 28, 19, 1.5, 2.4, "pcbn" if False else "noir", .3); p.bo(53, 13.5, 19.5, 17, 2.2, 5.4, "acier", .8); p.tx("WIFI + BLUETOOTH", 62.7, 22, 5.4, "encre", taille=1.5, gras=True)
    for k in range(5): p.bo(73.4 + (k % 1), 14.6 + k * 3.3, 5.4, .8, 2.3, 2.5, "laiton", 0)
    for k in range(4): p.bo(73.4 + (0 if k % 2 else 4.6), 14.6 + k * 3.3, .8, 4.1, 2.3, 2.5, "laiton", 0)
    p.bo(-3.5, 15.5, 11, 13, 1, 6, "acier", .9, 4); p.bo(-3.7, 17, 1, 10, 2, 5, "trou", .2)
    for y in (11.3, 32.7): p.bo(10, y - 2.6, 5.2, 5.2, 1.5, 4, "acier", .3); p.cy(12.6, y, 1.5, 3.8, 4.8, "noir", .2)
    p.tx("EN", 18, 11.3, 1.6, "blanc", taille=1.5); p.tx("BOOT", 19, 32.7, 1.6, "blanc", taille=1.5); p.bo(25, 18, 9, 8, 1.5, 3, "noir", .2); p.bo(41, 17, 6, 10, 1.5, 3.4, "noir", .2)
    for i in range(5): cms(p, 24 + i * 5, 31, 1.8, 1.1, "noir" if i % 2 else "papier"); cms(p, 25 + i * 5, 12.8, 1.8, 1.1, "papier" if i % 3 else "orange")
def led(p): pcb(p); p.cy(9, 11, 5, 1.5, 3, "blanc", .3); p.cy(9, 11, 4.2, 2.8, 6.5, mat("lent", (.75, .76, .78), .12, tr=.55, cc=1), .4); __import__("bpy").ops.mesh.primitive_uv_sphere_add(radius=4.2 * A.E, location=p.p(9, 11, 6.4), segments=64, ring_count=32); p.pose(__import__("bpy").context.object, mat("lent", (1, 1, 1)), 0); cms(p, 9, 20.5); broches(p, [5.2, 12.8], 27, ["S", "–"])
def bouton(p): pcb(p); p.bo(4, 4, 14, 14, 1.5, 5, "noir", .6); [p.cy(x, y, .9, 4.8, 5.4, "acier", .2) for x in (5.6, 16.4) for y in (5.6, 16.4)]; p.cy(11, 11, 5, 4.8, 8.6, "rouge", .8); broches(p, [7.2, 14.8], 27, ["S", "–"])
def pot(p): pcb(p); p.bo(4, 4, 18, 17, 1.5, 9, "bleu", .6); p.cy(13, 12.5, 7.6, 8.8, 9.6, "acier", .3, 96); p.cy(13, 12.5, 3.2, 9, 15, "acier", .4); broches(p, [6, 13, 20], 29, ["+", "S", "–"])
def servo(p): p.bo(0, 10, 24, 32, 0, 3, "bleu", .8); [p.cy(12, y, 1.4, 2.8, 3.1, "trou", 0) for y in (12.4, 39.6)]; p.bo(0.6, 14, 22.8, 24, 0, 22, mat("sv", (.02, .1, .5), .28, cc=.8), 1); p.cy(12, 20, 6.4, 21, 27, mat("sv", (0, 0, 0)), .8); p.cy(12, 20, 2.6, 26, 30, "blanc", .3); p.bo(5, 29.5, 14, 6, 21.5, 22.1, "papier", .2); p.tx("SERVO 9 g", 12, 32.5, 22.1, taille=1.5, gras=True); broches(p, [6, 12, 18], 48, ["–", "+", "S"]); [p.ch(x, 42.5, "y", .8, 9, 3.4, m, .2) for x, m in ((6, mat("marron", (.13, .05, .02))), (12, "rouge"), (18, "orange"))]
def bras(p): p.bo(3, 2, 6, 24, 0, 2, "blanc", 2.9, 6); p.cy(6, 20, 5, 0, 4, "blanc", .6); p.cy(6, 20, 1.3, 3.8, 4.4, "acier", .2); [p.cy(6, y, .6, 1.9, 2.05, "trou", 0) for y in (5, 8, 11, 14)]
def anneau(p):
    import bpy; m = mat("pcbn", (.012, .014, .02), .32, cc=.6); bpy.ops.mesh.primitive_torus_add(major_radius=20 * A.E, minor_radius=4 * A.E, location=p.p(25, 25, 1), major_segments=128, minor_segments=8); o = bpy.context.object; o.scale = (1, 1, .22); p.pose(o, m, 0)
    for k in range(12): a = math.radians(30 * k - 90); x, y = 25 + 20 * math.cos(a), 25 + 20 * math.sin(a); o = p.bo(x - 2.5, y - 2.5, 5, 5, 1.6, 3.4, "blanc", .4); o.rotation_euler[2] = -a; p.cy(x, y, 1.9, 3.3, 3.5, mat("neo", (.75, .74, .66), .25), .05)
    p.bo(13, 44, 24, 9, 0, 1.6, m, 1); broches(p, [18, 25, 32], 51, ["+", "S", "–"])
def sonar(p):
    pcb(p, trous=((3, 3), (43, 3)))
    for x in (11.5, 34.5): p.cy(x, 11, 8, 1.5, 12, "acier", .6, 96); p.cy(x, 11, 6.9, 11.8, 12.2, "trou", 0, 96); p.cy(x, 11, 6.6, 11.6, 12.3, mat("grille", (.25, .26, .28), .5, .8, grain=300), .1, 96)
    p.bo(20, 4, 6, 3.4, 1.5, 4.5, "acier", 1.4); p.tx("T", 2.6, 19, 1.6, "blanc", taille=1.8); p.tx("E", 43.6, 19, 1.6, "blanc", taille=1.8); broches(p, [14, 20, 26, 32], 25, ["+", "TRIG", "ECHO", "–"])
def buzzer(p): pcb(p); p.cy(10, 11, 7.5, 1.5, 11, "noir", .8, 96); p.cy(10, 11, 1.6, 10.8, 11.1, "trou", 0); p.tx("+", 5, 6.4, 11, "blanc", taille=2.4); broches(p, [6.2, 13.8], 27, ["S", "–"])
def dht(p): pcb(p); p.bo(2.5, 2, 15, 20, 1.5, 9, "blanc", .8); [p.bo(4.4 + i * 2.9, 4 + j * 3.1, 1.8, 2.1, 8.8, 9.06, "trou", .2) for i in range(4) for j in range(5)]; broches(p, [4.5, 10, 15.5], 29, ["+", "S", "–"])
def barriere(p): pcb(p, trous=((11, 17),)); p.cy(6, 4, 2.6, 1.5, 8, mat("ir", (.02, .02, .03), .1, cc=1), .6); p.cy(16, 4, 2.6, 1.5, 8, mat("irc", (.7, .72, .76), .1, tr=.6, cc=1), .6); p.bo(8, 21.5, 6, 6, 1.5, 5.5, "bleu", .3); p.cy(11, 24.5, 1.8, 5.3, 5.8, "laiton", .1); broches(p, [4.5, 11, 17.5], 34, ["+", "S", "–"])
def lumiere(p): pcb(p); p.cy(9, 9, 4.6, 1.5, 4.4, mat("ldr", (.55, .2, .08), .3, cc=.6), .3); [p.bo(5.8, 6.6 + k * 1.6, 6.4, .5, 4.3, 4.5, "jaune", .1) for k in range(4)]; cms(p, 9, 19); broches(p, [3.8, 9, 14.2], 27, ["+", "S", "–"])
def moteur(p): pcb(p, "pcbr", 0, 24, 30, 20); p.bo(9, 28, 9, 9, 1.5, 3.4, "noir", .2); p.bo(22, 27, 6, 11, 1.5, 9, "bleu", .4); [p.cy(25, y, 1.7, 8.8, 9.2, "acier", .2) for y in (30, 35)]; p.bo(3, 2, 25, 19, 0, 19, "jaune", 1.5); p.ch(-.5, 11.5, "x", 5.5, 8, 10, "acier", .8); p.cy(20, 11.5, 2.7, 18, 27, "blanc", .4); [p.cy(x, y, 1.3, 18.9, 19.3, "trou", 0) for x, y in ((8, 5), (8, 18), (25.5, 5), (25.5, 18))]; broches(p, [8, 15, 22], 42, ["+", "S", "–"])
L = dict(esp32=(84, 44, esp32), led=(18, 29, led), bouton=(22, 29, bouton), pot=(26, 31, pot), servo=(24, 50, servo), bras=(12, 28, bras), anneau=(50, 53, anneau), sonar=(46, 27, sonar), buzzer=(20, 29, buzzer), dht=(20, 31, dht), barriere=(22, 36, barriere), lumiere=(18, 29, lumiere), moteur=(30, 44, moteur))
if __name__ == "__main__":
    for n in (sys.argv[1:] or L): w, h, f = L[n]; neuf(); p = Piece(w, h); f(p); p.rendu("c-" + n); print("fait", n, flush=True)
