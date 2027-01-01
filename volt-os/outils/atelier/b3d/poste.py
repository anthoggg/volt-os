"""Le poste d'assemblage, pièce par pièce. X : sens des pièces, Y : vers le fond, Z : en haut."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys; sys.path.insert(0, R + "/b3d"); sys.dont_write_bytecode = True
import bpy, math; bpy.ops.wm.read_factory_settings(use_empty=True)
from outils import *
Z0, WL = .90, .975              # dessus de table, niveau des pièces
X0, LT = -.143, .70             # départ et longueur utile du tapis
G = lambda v: COURANT.__setitem__("grand", v)
def D(n): COURANT["parent"] = n
def T(x, y, z): return Mx.Translation((x, y, z))
def R(a, x): return Mx.Rotation(math.radians(a), 4, x)
FACE = R(90, "X")               # étiquette tournée vers l'avant (−Y)
DESSUS = Mx()
# ---------------------------------------------------------------- sol
G(True); s = boite((0, 0, -.01), (5, 5, .02), "sol", 0); s["sol"] = 1
# ---------------------------------------------------------------- bâti
for x in (-.735, .735):
    for y in (-.28, .28):
        G(True); profile((x, y, .07), "z", .812, bouchon="-"); G(False)
        tour((x, y, 0), "z", [(0, 0), (.036, 0), (.038, .004), (.036, .010), (.020, .018), (.012, .020), (.0075, .021), (.0075, .07), (0, .07)], "pl_noir"); cyl((x, y, .030), "z", .012, .009, "inox", .001, 6)
G(True)
for y in (-.28, .28):
    for z in (.8595, .20): profile((-.7125, y, z), "x", 1.425)
for x in (-.735, .735):
    for z in (.8595, .20): profile((x, -.2575, z), "y", .515)
boite((0, 0, .8915), (1.56, .66, .017), "stratifie", .0015)          # plateau
boite((0, 0, .2285), (1.42, .52, .006), "peint_gris", .001)
for x0, x1 in ((-.705, -.237), (-.231, .231), (.237, .705)):                    # portes tôlées
    boite(((x0 + x1) / 2, -.296, .54), (x1 - x0, .018, .60), "peint_gris", .004, 3)
for s_ in (-1, 1): boite((s_ * .752, 0, .54), (.010, .50, .60), "peint_gris", .002)
G(False)
for x in (-.262, .206, .262):
    boite((x, -.313, .62), (.016, .014, .12), "pl_noir", .004, 3)
for x0 in (-.47, 0, .47):
    for i in range(7): boite((x0, -.3055, .31 + i * .013), (.15, .002, .0055), "pl_noir", .0008)
for x in (-.735, .735):
    for y in (-.28, .28):
        sx, sy = -1 if x > 0 else 1, -1 if y > 0 else 1
        for dz in (.835,): boite((x + sx * .035, y, dz - .0), (.028, .038, .036), "alu_fonte", .003); vis((x + sx * .035, y - .019 * 1, dz), "-y", .006)
for i in range(15):                                                            # trous taraudés du plateau
    for y in (-.28, -.23, .09, .14, .19):
        x = -.70 + i * .10
        if y > -.2 or abs(x - .123) > .09: cyl((x, y, Z0 - .0002), "z", .0042, .0004, "trou", 0, 16)
# ---------------------------------------------------------------- portique arrière
G(True)
for x in (-.62, .62): profile((x, .28, Z0 - .002 + .005), "z", .76, bouchon="+")
profile((-.5975, .28, 1.64), "x", 1.195); profile((-.5975, .28, 1.155), "x", 1.195)
boite((.19, .2525, 1.395), (.80, .004, .41), "plaque", .0008)
G(False)
for x in (-.62, .62):
    for sx in (-1, 1): boite((x + sx * .037, .28, Z0 + .018), (.028, .036, .034), "alu_fonte", .003); vis((x + sx * .040, .28, Z0 + .035), "z", .006)
for x in (-.19, .57):
    for z in (1.205, 1.585): vis((x, .2505, z), "-y", .005)
# goulottes à fentes
def goulotte(x0, x1, z0, z1):
    hor = x1 - x0 > z1 - z0; cx, cz = (x0 + x1) / 2, (z0 + z1) / 2; l, h = x1 - x0, z1 - z0; boite((cx, .2505 - .020, cz), (l, .040, h), "pl_gris", .0012)
    n = int((l if hor else h) / .0125)
    for i in range(n):
        q = (i + .5) * .0125
        for c in (-1, 1):
            if hor: boite((x0 + q, .2305, cz + c * (h / 2)), (.0055, .030, .0012), "trou", 0)
            else: boite((cx + c * (l / 2), .2305, z0 + q), (.0012, .030, .0055), "trou", 0)
goulotte(-.20, .58, 1.560, 1.595); goulotte(-.20, .58, 1.378, 1.408); goulotte(-.20, .58, 1.195, 1.230); goulotte(-.20, -.165, 1.235, 1.555); goulotte(.545, .58, 1.235, 1.555)
for z in (1.485, 1.305):                                                       # rails DIN
    boite((.19, .2475, z), (.70, .0015, .035), "inox", .0003)
    for c in (-1, 1): boite((.19, .2435, z + c * .0155), (.70, .0075, .0012), "inox", .0003)
# ---------------------------------------------------------------- automate compact 14 entrées / 10 sorties
ax, az, ay = .075, 1.485, .238
boite((ax, ay - .030, az), (.116, .062, .094), "pl_blanc", .003, 3); boite((ax, ay - .063, az), (.110, .008, .052), "pl_gris", .002); boite((ax - .018, ay - .0675, az + .004), (.066, .002, .030), "pl_noir", .0008)
for c in (-1, 1):
    boite((ax, ay - .055, az + c * .038), (.108, .016, .013), "pl_vert", .0012)
    for i in range(16): cyl((ax - .0503 + i * .0067, ay - .0628, az + c * .038), "-y", .0021, .0012, "inox", .0003, 14); boite((ax - .0503 + i * .0067, ay - .0642, az + c * .038), (.0034, .0004, .0006), "trou", 0); boite((ax - .0503 + i * .0067, ay - .052, az + c * .0447), (.0042, .007, .0012), "trou", 0)
boite((ax + .036, ay - .0675, az - .006), (.0155, .0025, .0135), "inox", .0006); boite((ax + .036, ay - .0690, az - .006), (.0115, .0012, .0098), "trou", 0); boite((ax + .036, ay - .0675, az + .0135), (.011, .002, .006), "pl_noir", .0006)
def led(n, p, d=(.0026, .0010, .0026), m="led"): D(n); boite(p, d, m, .0004); D(None)
for i in range(14): led(f"D_li{i}", (ax - .0475 + i * .0045, ay - .0690, az + .0125))
for i in range(10): led(f"D_lq{i}", (ax - .0475 + i * .0045, ay - .0690, az - .0005))
for i, n in enumerate(("run", "err", "stat", "pwr")): led(f"D_l_{n}", (ax - .0475 + i * .0130, ay - .0690, az - .0092), (.0040, .0010, .0024))
plaquette("E_api", T(ax - .018, ay - .0687, az + .0060) @ FACE, .064, .0235); plaquette("E_api_nom", T(ax - .030, ay - .0673, az + .0225) @ FACE, .046, .0058)
# alimentation 24 V, disjoncteurs, contacteur KM1, relais de sécurité, bornier
def module(x, l, h, p, c, z=1.485, n=None, t=None):
    boite((x, ay - p / 2, z), (l, p, h), c, .0025, 3)
    if t: plaquette(t, T(x, ay - p - .0004, z + h * .16) @ FACE, l * .86, h * .34)
    for cc in (-1, 1):
        for i in range(n or 3): q = x - l / 2 + l * (i + .5) / (n or 3); boite((q, ay - p * .82, z + cc * (h / 2 - .007)), (l / (n or 3) * .86, p * .34, .0125), "pl_gris", .001); cyl((q, ay - p * .99, z + cc * (h / 2 - .007)), "-y", .0024, .0012, "inox", .0003, 14); boite((q, ay - p * .99 - .0013, z + cc * (h / 2 - .007)), (.0040, .0004, .0007), "trou", 0)
module(-.105, .045, .098, .080, "pl_clair", n=4, t="E_alim"); led("D_l_24v", (-.119, ay - .081, 1.470), (.0045, .0016, .0035))
for k, x in enumerate((-.049, -.030)): module(x, .0175, .083, .058, "pl_blanc", n=1, t=f"E_dj{k}"); boite((x, ay - .066, 1.487), (.010, .016, .014), "pl_bleu", .002)
module(.205, .045, .078, .078, "pl_noir", n=4, t="E_km1"); D("D_km1"); boite((.205, ay - .079, 1.480), (.014, .006, .010), "pl_gris", .001); D(None)
module(.262, .0225, .099, .100, "pl_jaune", n=3, t="E_secu"); led("D_l_secu", (.262, ay - .1012, 1.466), (.0040, .0014, .0030))
for i in range(30):
    x = -.140 + i * .0062; c = "pl_gris" if i % 10 not in (8, 9) else ("pl_bleu" if i % 10 == 8 else "pl_vert"); boite((x, ay - .020, 1.305), (.0059, .042, .050), c, .0008)
    for cc in (-1, 1): cyl((x, ay - .0405, 1.305 + cc * .011), "-y", .0017, .001, "inox", 0, 10); boite((x, ay - .0405, 1.305 + cc * .020), (.0032, .002, .0045), "trou", 0)
for i, x in enumerate((.075, .098, .121, .144)): module(x, .0205, .070, .060, "pl_clair", 1.305, 2); led(f"D_l_rel{i}", (x, ay - .0612, 1.318), (.0036, .0014, .0026)); boite((x, ay - .061, 1.296), (.012, .004, .022), "pl_gris", .001)
for i in range(30):                                                            # fils vers les goulottes
    x = -.140 + i * .0062; c = ("fil_bleu", "fil_rouge", "cable_noir", "fil_bleu")[i % 4]
    tuyau([(x, ay - .038, 1.328), (x, ay - .046, 1.340), (x + .002 * math.sin(i), ay - .036, 1.366), (x, ay - .018, 1.380)], .0011, c, 6, .006); tuyau([(x, ay - .038, 1.282), (x, ay - .045, 1.270), (x - .002 * math.sin(i * 2), ay - .036, 1.244), (x, ay - .018, 1.228)], .0011, c, 6, .006)
for i in range(16):
    x = ax - .0503 + i * .0067
    for c, z1 in ((1, 1.562), (-1, 1.406)): tuyau([(x, ay - .052, az + c * .045), (x, ay - .056, az + c * .053), (x + .0015 * math.sin(3 * i), ay - .042, (az + c * .053 + z1) / 2), (x, ay - .018, z1)], .0010, ("fil_bleu", "cable_noir", "fil_rouge")[i % 3 if c > 0 else (i + 1) % 2], 6, .006)
for x, l in ((-.105, .045), (.205, .045), (.262, .0225)):
    for i in range(3):
        for c, z1 in ((1, 1.562), (-1, 1.406)): q = x - l / 2 + l * (i + .5) / 3; tuyau([(q, ay - .060, 1.485 + c * .047), (q, ay - .066, 1.485 + c * .058), (q, ay - .018, z1)], .0013, ("fil_rouge", "fil_bleu", "cable_noir")[i], 6, .006)
# ---------------------------------------------------------------- colonne lumineuse
cx, cy = .62, .28; cyl((cx, cy, 1.668), "z", .030, .018, "pl_noir", .003); cyl((cx, cy, 1.686), "z", .0105, .050, "alu", .0008); cyl((cx, cy, 1.736), "z", .0285, .026, "pl_noir", .002)
for k, n in enumerate(("v", "o", "r")):
    D("D_col_" + n); tour((cx, cy, 1.763 + k * .047), "z", [(0, 0), (.0268, 0), (.0275, .0015), (.0275, .0405), (.0268, .042), (0, .042)], "led", 48); D(None); cyl((cx, cy, 1.805 + k * .047), "z", .0285, .0045, "pl_noir", .001)
tour((cx, cy, 1.763 + 3 * .047 - .0005), "z", [(.0285, 0), (.0285, .006), (.022, .012), (0, .014)], "pl_noir")
# ---------------------------------------------------------------- socle de glissement, vérin guidé
G(True); boite((-.250, 0, (Z0 + WL) / 2), (.180, .080, WL - Z0), "alu", .0015); boite((-.245, 0, WL - .003), (.166, .062, .0062), "pl_noir", .0008); G(False)
for x in (-.325, -.175):
    for y in (-.033, .033): vis((x, y, WL - .0015), "z", .004)
for y in (-.0275, .0275): boite((-.235, y, WL + .006), (.130, .006, .012), "inox", .0008)
va = WL + .0235                                                                # axe du vérin
G(True); boite((-.560, 0, (Z0 + va - .026) / 2), (.210, .075, va - .026 - Z0), "alu", .0015); G(False)
c = [(.0235, .0045), (.0205, .0045), (.0205, .0072), (.0172, .0072), (.0172, -.0072), (.0205, -.0072), (.0205, -.0045), (.0235, -.0045), (.0235, -.0195), (.0195, -.0235)]; ct = []
for i in range(4): ct += [(x, y) if i == 0 else (y, -x) if i == 1 else (-x, -y) if i == 2 else (-y, x) for x, y in c]
o = extr((-.648, 0, va), "x", ct, .156, "alu", .0006, angle=25)
for x in (-.672, -.492):
    boite((x + .012, 0, va), (.024, .050, .050), "alu_fonte", .004, 3)
    for y in (-.018, .018):
        for z in (-.018, .018): vis((x if x < -.6 else x + .024, y, va + z), "-x" if x < -.6 else "x", .0045)
tour((-.468, 0, va), "x", [(0, 0), (.0165, 0), (.0165, .009), (.0150, .011), (.0125, .011), (.0125, .014), (0, .014)], "alu_fonte")
for y in (-.0195, .0195): vis((-.52 - .055, y * 1.55, va - .0245), "z", .005) if False else None
def raccord(p, axe, coude=None):                                               # raccord instantané et régleur de débit
    A = AX[axe]; o = [cyl((0, 0, 0), "z", .0062, .006, "laiton", .0008, 6), cyl((0, 0, .006), "z", .0058, .012, "pl_noir", .0010), tour((0, 0, .018), "z", [(.0052, 0), (.0056, .001), (.0056, .0030), (.0034, .0038), (.0034, 0)], "pl_bleu", 24)]
    for q in o: q.matrix_world = Mx.Translation(p) @ A @ q.matrix_world
for x in (-.660, -.480): raccord((x, 0, va + .025), "z"); boite((x, 0, va + .034), (.0135, .0135, .010), "pl_noir", .002); cyl((x, -.0065, va + .034), "-y", .0042, .009, "laiton", .0006, 20)
D("D_tige")                                                                    # partie mobile, dessinée vérin rentré
cyl((-.600, 0, va), "x", .0060, .302, "chrome", .0006, 40); cyl((-.298 - .010, 0, va), "x", .0095, .010, "inox", .0008, 6); boite((-.292, 0, WL + .0235), (.010, .050, .040), "alu", .0012); boite((-.2815, 0, WL + .0230), (.011, .044, .036), "pl_blanc", .0015)
for z in (-.0125, .0125): vis((-.297, .016, WL + .0235 + z), "-x", .0035); vis((-.297, -.016, WL + .0235 + z), "-x", .0035)
D(None)
def detecteur(n, x):                                                           # détecteur magnétique dans la rainure
    boite((x, 0, va + .0245), (.030, .0066, .0070), "pl_noir", .0012); D("D_" + n); boite((x - .009, 0, va + .0284), (.0042, .0030, .0012), "led", .0004); D(None)
    tuyau([(x + .014, 0, va + .0245), (x + .024, .002, va + .0265), (x + .030, .020, va + .024), (x + .020, .045, va), (x + .010, .080, Z0 + .012), (x, .150, Z0 + .006), (x - .02, .235, Z0 + .006)], .0014, "cable_noir", 8)
detecteur("1S1", -.630); detecteur("1S2", -.540)
plaquette("E_1S1", T(-.630, -.0240, va + .0115) @ FACE, .022, .0085); plaquette("E_1S2", T(-.540, -.0240, va + .0115) @ FACE, .022, .0085); plaquette("E_1A", T(-.582, -.02402, va - .0135) @ FACE, .060, .010)
# ---------------------------------------------------------------- magasin gravitaire
mx, h0, h1 = -.240, WL + .049, WL + .405
for sx in (-1, 1):
    for sy in (-1, 1):
        k = .0245; q = [(0, 0), (.014, 0), (.014, .002), (.002, .002), (.002, .014), (0, .014)]; q = [(-sx * x, -sy * y) for x, y in q]; q = q if sx * sy > 0 else q[::-1]; extr((mx + sx * k, sy * k, h0), "z", q, h1 - h0, "inox", .0003)
for z in (h0 + .010, (h0 + h1) / 2, h1 - .010):
    for s_ in (-1, 1): boite((mx, s_ * .0295, z), (.070, .008, .014), "alu", .001); boite((mx + s_ * .0305, 0, z), (.009, .052, .014), "alu", .001); vis((mx + s_ * .028, -.0335, z), "-y", .0035)
profile((mx, .075, Z0), "z", .50, .030, bouchon="+")
for z in (h0 + .010, h1 - .010): boite((mx, .0465, z), (.036, .030, .014), "alu", .001)
boite((mx, .075, Z0 + .005), (.060, .060, .010), "alu_fonte", .002); [vis((mx + a * .023, .075 + b * .023, Z0 + .010), "z", .005) for a in (-1, 1) for b in (-1, 1)]
# cellule B1
def cellule(n, x, y, z, axe="-y"):
    s_ = -1 if axe == "-y" else 1; boite((x, y + s_ * .010, z), (.018, .034, .030), "pl_noir", .002, 3); boite((x, y + s_ * .0275, z), (.014, .002, .018), "verre" if False else "pl_rouge", .0006); D("D_" + n); boite((x, y + s_ * .004, z + .0155), (.0075, .0065, .0018), "led", .0006); D(None)
    tuyau([(x, y - s_ * .006, z - .008), (x, y - s_ * .020, z - .010), (x + .004, y - s_ * .034, Z0 + .020), (x + .01, y - s_ * .060, Z0 + .006), (x + .02, .235, Z0 + .006)], .0018, "cable_noir", 8)
cellule("B1", -.170, .062, WL + .024); boite((-.170, .068, (Z0 + WL + .010) / 2), (.014, .016, WL + .010 - Z0), "inox", .001); plaquette("E_B1", T(-.1605, .066, WL + .024) @ R(90, "Z") @ FACE, .020, .009)
# ---------------------------------------------------------------- convoyeur
xa, xb = -.158, .600; xm, lg = (xa + xb) / 2, xb - xa
G(True)
for s_ in (-1, 1): boite((xm, s_ * .0415, WL - .0225), (lg, .005, .046), "peint_sombre", .0012)
G(False)
for x in (-.05, .24, .50):
    for s_ in (-1, 1): boite((x, s_ * .0475, Z0 + .024), (.040, .006, .048), "inox", .001); boite((x, s_ * .0600, Z0 + .003), (.040, .030, .006), "inox", .001); vis((x - .012, s_ * .064, Z0 + .006), "z", .005); vis((x + .012, s_ * .064, Z0 + .006), "z", .005); vis((x, s_ * .0505, Z0 + .034), "-y" if s_ < 0 else "y", .005)
D("D_tapis"); bm = bmesh.new(); uvl = bm.loops.layers.uv.new("UVMap"); ra, N = .0190, 14; ch = []; zc = WL - ra        # bande
Lg = lg - 2 * (ra + .004); xg, xd = xa + ra + .004, xb - ra - .004
for i in range(31): ch.append((xg + Lg * i / 30, WL))
for i in range(1, N + 1): a = math.pi / 2 - math.pi * i / N; ch.append((xd + ra * math.cos(a), zc + ra * math.sin(a)))
for i in range(1, 31): ch.append((xd - Lg * i / 30, zc - ra))
for i in range(1, N): a = -math.pi / 2 - math.pi * i / N; ch.append((xg + ra * math.cos(a), zc + ra * math.sin(a)))
ch.append(ch[0]); d, u = 0, [0]
for a, b in zip(ch, ch[1:]): d += math.hypot(b[0] - a[0], b[1] - a[1]); u.append(d)
vv = [[bm.verts.new((x, y, z)) for y in (-.034, .034)] for x, z in ch]
for i in range(len(ch) - 1):
    f = bm.faces.new((vv[i][0], vv[i + 1][0], vv[i + 1][1], vv[i][1]))
    for lo, t in zip(f.loops, ((u[i], 0), (u[i + 1], 0), (u[i + 1], .068), (u[i], .068))): lo[uvl].uv = t
me = bpy.data.meshes.new("tapis"); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new("tapis", me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat("tapis")); me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); o["dyn"] = "D_tapis"; o["uvok"] = 1; o["grand"] = False; D(None)
boite((xm, 0, WL - .004), (Lg, .066, .004), "inox", .0005)
for n, x in (("D_gal1", xg), ("D_gal2", xd)):
    D(n); tour((x, -.0385, zc), "y", [(0, 0), (.0180, 0), (.0180, .077), (0, .077)], "alu", 36)
    for s_ in (-1, 1): tour((x, s_ * .0440, zc), "-y" if s_ < 0 else "y", [(.0105, 0), (.0105, .004), (.0085, .005), (.0060, .005), (.0060, .0075), (0, .0075)], "inox", 28); boite((x + .004, s_ * .0518, zc), (.0035, .0010, .0035), "trou", 0)
    D(None)
for s_ in (-1, 1):                                                             # guides latéraux
    for a, b in (((xa + .02, .070), (.180, xb - .005)) if s_ < 0 else ((xa + .02, .106), (.140, xb - .005))):
        cyl((a, s_ * .0305, WL + .020), "x", .0035, b - a, "inox", .0008, 16)
        for x in (a + .02, b - .02): cyl((x, s_ * .0305, WL + .020), "-y" if s_ < 0 else "y", .0026, .018, "inox", .0004, 12); boite((x, s_ * .0480, WL + .002), (.012, .0035, .046), "inox", .0008); vis((x, s_ * .0498, WL - .012), "-y" if s_ < 0 else "y", .004)
# motoréducteur M1
boite((xd, .077, zc), (.058, .052, .058), "alu_fonte", .005, 3); cyl((xd, .051, zc), "-y", .016, .006, "alu_fonte", .001)
tour((xd, .103, zc), "y", [(0, 0), (.027, 0), (.027, .006), (.025, .008), (.025, .078), (.027, .080), (.027, .090), (.022, .094), (0, .094)], "peint_sombre", 48)
for i in range(18): a = 2 * math.pi * i / 18; boite((xd + .0262 * math.cos(a), .146, zc + .0262 * math.sin(a)), (.0052, .066, .0016), "peint_sombre", .0004, rot=Mx.Rotation(-a, 4, "Y"))
boite((xd, .140, zc + .034), (.034, .040, .018), "pl_noir", .002); tuyau([(xd, .160, zc + .034), (xd - .01, .185, zc + .030), (xd - .03, .205, Z0 + .02), (xd - .05, .240, Z0 + .008)], .0032, "cable_orange", 10)
plaquette("E_M1", T(xd, .0508 - .0001, zc + .020) @ FACE, .030, .009)
# ---------------------------------------------------------------- contrôle B2 : portique, caméra, éclairage annulaire
xc = X0 + .20 * LT
for s_ in (-1, 1): profile((xc, s_ * .078, Z0), "z", .255, .030); boite((xc, s_ * .078, Z0 + .005), (.058, .052, .010), "alu_fonte", .002); [vis((xc + a * .021, s_ * .078, Z0 + .010), "z", .005) for a in (-1, 1)]
profile((xc, -.100, Z0 + .270), "y", .200, .030, bouchon="+-"); boite((xc, -.0185, Z0 + .247), (.040, .010, .026), "alu", .001)
boite((xc, 0, Z0 + .222), (.046, .046, .060), "pl_noir", .004, 3); boite((xc, -.0236, Z0 + .226), (.030, .001, .020), "pl_gris", .0004); plaquette("E_B2", T(xc, -.0243, Z0 + .226) @ FACE, .027, .016)
tour((xc, 0, Z0 + .192), "-z", [(.0165, 0), (.0165, .016), (.0145, .018), (.0125, .018), (.0125, .004), (0, .002)], "acier_noir"); tour((xc, 0, Z0 + .188), "-z", [(.040, 0), (.040, .012), (.021, .012), (.021, 0)], "pl_noir", 48)
D("D_anneau"); tour((xc, 0, Z0 + .1765), "-z", [(.0375, 0), (.0375, .0012), (.0235, .0012), (.0235, 0)], "led", 48); D(None); D("D_B2"); boite((xc + .014, -.0236, Z0 + .243), (.0055, .0016, .0040), "led", .0006); D(None)
tuyau([(xc, .0230, Z0 + .235), (xc, .050, Z0 + .240), (xc + .004, .100, Z0 + .232), (xc + .006, .110, Z0 + .150), (xc + .004, .118, Z0 + .030), (xc + .01, .150, Z0 + .007), (xc + .02, .235, Z0 + .006)], .0030, "cable_noir", 10)
# ---------------------------------------------------------------- soufflette 2Y1, glissière et bac rouge
xs = X0 + .38 * LT
boite((xs, .078, (Z0 + WL + .020) / 2), (.022, .014, WL + .020 - Z0), "inox", .001); boite((xs, .078, Z0 + .003), (.050, .036, .006), "inox", .001); [vis((xs + a * .018, .084, Z0 + .006), "z", .005) for a in (-1, 1)]
boite((xs, .066, WL + .026), (.026, .030, .024), "alu", .002); tour((xs, .051, WL + .026), "-y", [(.0068, 0), (.0068, .004), (.0040, .010), (.0030, .016), (.0016, .016), (.0016, .004), (0, .004)], "laiton", 24); raccord((xs, .081, WL + .026), "y")
plaquette("E_2Y1", T(xs, .0509, WL + .0335) @ FACE, .022, .0075)
def gouttiere(M, l, L):
    for c, d in (((0, 0, 0), (l, L, .0015)), ((-l / 2, 0, .010), (.0015, L, .021)), ((l / 2, 0, .010), (.0015, L, .021))): o = boite(c, d, "inox", .0004); o.matrix_world = M @ o.matrix_world
gouttiere(T(xs, -.0905, WL - .032) @ R(33, "X"), .082, .096)
def bac(x, y, z, l, p, h, m):
    e, k = .0028, .006; pts = [(-l / 2, -p / 2), (l / 2, -p / 2), (l / 2, p / 2), (-l / 2, p / 2)]; bm = bmesh.new()
    def an(q, zz): return [bm.verts.new((a + (q if a > 0 else -q), b + (q if b > 0 else -q), zz)) for a, b in pts]
    A = [an(-k, 0), an(0, h), an(-e, h), an(-k - e, e)]
    for a, b in zip(A, A[1:]): [bm.faces.new((a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i])) for i in range(4)]
    bm.faces.new(A[0][::-1]); bm.faces.new(A[3]); G(True); o = _o(bm, m); G(False); o.matrix_world = T(x, y, z); boite((x, y - p / 2 - .0030, z + h - .005), (l + .012, .006, .010), m, .002); boite((x, y + p / 2 + .0030, z + h - .005), (l + .012, .006, .010), m, .002); boite((x - l / 2 - .0030, y, z + h - .005), (.006, p, .010), m, .002); boite((x + l / 2 + .0030, y, z + h - .005), (.006, p, .010), m, .002)
import outils
def _o(bm, m): return outils._obj("bac", outils._mesh("bac", bm), m, .0016, 2)
bac(xs, -.195, Z0 + .0005, .120, .118, .066, "bac_rouge"); plaquette("E_bacR", T(xs, -.2513, Z0 + .030) @ R(90 - 5.2, "X"), .070, .026)
# ---------------------------------------------------------------- sortie : cellule B3, glissière et bac vert
cellule("B3", .535, .062, WL + .024); boite((.535, .068, (Z0 + WL + .010) / 2), (.014, .016, WL + .010 - Z0), "inox", .001)
gouttiere(T(.626, 0, WL - .022) @ R(-90, "Z") @ R(0, "Y") @ R(-38, "X"), .078, .062)
bac(.700, 0, Z0 + .0005, .112, .180, .070, "bac_vert"); plaquette("E_bacV", T(.700, -.0873, Z0 + .032) @ R(90 - 5, "X"), .072, .028)
# ---------------------------------------------------------------- îlot de distributeurs
ix, iy = -.600, .165; boite((ix, iy, Z0 + .016), (.112, .070, .032), "alu", .002)
for k, n in enumerate(("1Y1", "2Y1", "res")):
    x = ix - .030 + k * .028; boite((x, iy - .002, Z0 + .052), (.0245, .066, .040), "pl_clair", .002, 3); boite((x, iy - .039, Z0 + .056), (.0230, .022, .030), "pl_noir", .002); cyl((x, iy + .020, Z0 + .072), "z", .0030, .002, "pl_bleu", .0004, 20)
    D("D_ev" + str(k)); boite((x, iy - .041, Z0 + .0717), (.0085, .0060, .0016), "led", .0005); D(None); plaquette(f"E_ev{k}", T(x, iy - .002, Z0 + .07225) @ DESSUS, .018, .012)
    tuyau([(x, iy - .050, Z0 + .050), (x, iy - .062, Z0 + .048), (x + .003, iy - .068, Z0 + .020), (x + .01, iy - .066, Z0 + .006), (x + .07, iy - .05, Z0 + .006), (x + .09, .235, Z0 + .006)], .0019, "cable_noir", 8)
    for c in (0, 1):
        if k < 2: raccord((x - .0055 + .011 * c, iy + .031, Z0 + .046), "y")
for s_ in (-1, 1): tour((ix + s_ * .056, iy + .012, Z0 + .016), "x" if s_ > 0 else "-x", [(0, 0), (.006, 0), (.006, .004), (.0075, .005), (.0075, .020), (.005, .024), (0, .024)], "laiton", 20)
P0 = lambda k, c: (ix - .030 + k * .028 - .0055 + .011 * c, iy + .053, Z0 + .046)
a, b = P0(0, 0), P0(0, 1)
tuyau([a, (a[0], a[1] + .020, a[2] + .008), (-.690, .225, Z0 + .080), (-.720, .140, Z0 + .140), (-.700, .050, Z0 + .175), (-.664, .004, Z0 + .172), (-.660, 0, va + .048)], .0030, "tuyau_bleu", 12)
tuyau([b, (b[0], b[1] + .016, b[2] + .016), (-.590, .222, Z0 + .115), (-.530, .150, Z0 + .175), (-.492, .050, Z0 + .195), (-.480, .006, Z0 + .175), (-.480, 0, va + .048)], .0030, "tuyau_noir", 12)
a = P0(1, 1); tuyau([a, (a[0] + .004, a[1] + .018, a[2]), (-.50, .228, Z0 + .020), (-.30, .215, Z0 + .008), (-.05, .212, Z0 + .008), (.08, .190, Z0 + .012), (xs, .150, Z0 + .050), (xs, .120, WL + .022), (xs, .105, WL + .026)], .0030, "tuyau_bleu", 12)
# ---------------------------------------------------------------- traitement d'air : vanne, filtre, régulateur, manomètre
fx, fy, fz = -.620, .222, 1.400
boite((fx, fy + .032, fz), (.050, .010, .060), "inox", .001); boite((fx - .048, fy, fz + .010), (.040, .044, .044), "peint_sombre", .004, 3); boite((fx, fy, fz + .010), (.046, .046, .050), "peint_sombre", .004, 3); boite((fx + .050, fy, fz + .010), (.046, .046, .050), "peint_sombre", .004, 3)
cyl((fx - .048, fy, fz + .032), "z", .017, .012, "pl_rouge", .002); boite((fx - .048, fy, fz + .048), (.040, .010, .010), "pl_rouge", .002)
tour((fx, fy, fz - .016), "-z", [(.020, 0), (.020, .006), (.0185, .010), (.0185, .052), (.014, .060), (.005, .062), (.005, .070), (0, .070)], "pl_noir", 36); tour((fx, fy, fz - .024), "-z", [(.0192, 0), (.0192, .030)], "verre", 36); cyl((fx + .050, fy, fz + .035), "z", .0170, .026, "pl_noir", .002, 28); cyl((fx + .050, fy, fz + .061), "z", .0120, .004, "pl_gris", .001)
tour((fx + .050, fy - .023, fz + .010), "-y", [(.0205, 0), (.0205, .010), (.0195, .0115), (.0178, .0115), (.0178, .0095), (0, .0095)], "chrome", 48); plaquette("E_mano", T(fx + .050, fy - .0328, fz + .010) @ FACE, .0352, .0352)
D("D_aiguille"); boite((0, 0, .0052), (.0011, .0004, .0150), "pl_rouge", 0); cyl((0, .0003, 0), "-y", .0020, .0010, "pl_noir", .0002, 20); D(None)
tour((fx + .050, fy - .0343, fz + .010), "-y", [(.0178, 0), (.0178, .0004), (0, .0004)], "verre", 48)
raccord((fx + .073, fy, fz + .010), "x"); a = (fx + .095, fy, fz + .010); tuyau([a, (a[0] + .02, a[1], a[2] - .004), (-.505, .215, 1.28), (-.520, .214, 1.10), (-.515, .205, Z0 + .06), (-.530, .185, Z0 + .020), (ix + .082, iy - .006, Z0 + .018)], .0042, "tuyau_noir", 12); cyl((ix + .056, iy - .006, Z0 + .018), "x", .0070, .020, "laiton", .0008, 6)
tuyau([(fx - .068, fy, fz + .010), (fx - .090, fy, fz + .008), (fx - .110, fy + .030, fz - .06), (fx - .105, fy + .055, 1.10), (fx - .100, fy + .060, .60), (fx - .100, fy + .055, .18)], .0052, "tuyau_bleu", 12)
# chemin de câbles derrière la table et descente
G(True); boite((-.02, .242, Z0 + .012), (1.14, .024, .024), "pl_gris", .002); G(False)
tuyau([(.560, .236, Z0 + .020), (.590, .236, Z0 + .05), (.592, .246, 1.10), (.590, .246, 1.20)], .006, "cable_gris", 12); tuyau([(.50, .236, Z0 + .020), (.582, .232, Z0 + .07), (.584, .238, 1.10), (.580, .238, 1.20)], .004, "cable_orange", 10)
# ---------------------------------------------------------------- pupitre incliné
inc = 33; PU = T(0, -.325, .886) @ R(inc, "X")                                 # origine : arête haute ; −Y descend vers l'opérateur
def sur(x, v, h=0): return PU @ T(x, -v, h)                                     # v : distance depuis l'arête haute
G(True); q = [(0, 0), (-.212 * math.cos(math.radians(inc)), -.212 * math.sin(math.radians(inc))), (-.212 * math.cos(math.radians(inc)), -.212 * math.sin(math.radians(inc)) - .045), (0, -.170)]
o = extr((-.62, -.325, .884), Mx.Rotation(math.pi / 2, 4, "Z") @ Mx.Rotation(math.pi / 2, 4, "X"), q, 1.24, "peint_gris", .004, angle=20); o = boite((0, 0, 0), (1.224, .196, .003), "peint_gris", .0012); o.matrix_world = sur(0, .106, .0005); G(False)
for x in (-.600, .600):
    for v in (.018, .194): o = vis((0, 0, 0), "z", .004); o.matrix_world = sur(x, v, .002)
def legende(n, x, v, l=.034, h=.056): o = boite((0, 0, 0), (l, h, .0016), "alu", .0006); o.matrix_world = sur(x, v, .0028); plaquette(n, sur(x, v, .00368), l * .96, h * .97)
def collerette(x, v, r=.0148): o = tour((0, 0, 0), "z", [(r, 0), (r, .0045), (r - .0012, .0062), (r - .0034, .0062), (r - .0034, .001)], "chrome", 48); o.matrix_world = sur(x, v, .0036)
BT = {"s1": (-.500, .100), "s2": (-.415, .100), "s3": (-.325, .100), "h1": (-.235, .100), "h2": (-.170, .100), "h3": (-.105, .100), "au": (.010, .106)}
for n, (x, v) in BT.items():
    if n != "au": legende("E_" + n, x, v - .006); collerette(x, v)
def dyn(n, x, v, h, f):
    D(n); k = len(bpy.data.objects); f(); D(None)
    for o in [o for o in bpy.data.objects if o.get("dyn") == n]: o["repere"] = 1
REP = {}
def poussoir(c): tour((0, 0, 0), "z", [(0, .0068), (.0070, .0066), (.0102, .0074), (.0110, .0070), (.0113, .0055), (.0113, -.002), (0, -.002)], c, 48)
def selecteur(): tour((0, 0, 0), "z", [(.0113, -.002), (.0113, .004), (.0105, .0050), (0, .0050)], "pl_noir", 48); boite((0, 0, .0095), (.0070, .0235, .0110), "pl_noir", .0018, 3); boite((0, .0065, .01515), (.0014, .0085, .0004), "pl_blanc", 0)
def dome(): tour((0, 0, 0), "z", [(0, .0072), (.0050, .0068), (.0088, .0054), (.0108, .0030), (.0113, 0), (.0113, -.002), (0, -.002)], "led", 48)
def champignon(): tour((0, 0, 0), "z", [(0, .0245), (.0110, .0240), (.0170, .0220), (.0198, .0185), (.0200, .0155), (.0185, .0130), (.0110, .0115), (.0100, 0), (0, 0)], "pl_rouge", 56)
for n, f in (("s1", lambda: poussoir("pl_vert")), ("s2", lambda: poussoir("pl_bleu")), ("s3", selecteur), ("h1", dome), ("h2", dome), ("h3", dome), ("au", champignon)):
    x, v = BT[n]; D("D_" + n); f(); D(None); REP["D_" + n] = sur(x, v, .0070 if n != "au" else .0075)
o = cyl((0, 0, 0), "z", .0320, .0022, "pl_jaune", .0006, 56); o.matrix_world = sur(*BT["au"], .0022); plaquette("E_au", sur(*BT["au"], .00445), .0620, .0620); collerette(*BT["au"], .0130)
REP["D_aiguille"] = T(fx + .050, fy - .0332, fz + .010)
# écran opérateur 7 pouces
G(True); o = boite((0, 0, 0), (.212, .152, .010), "pl_noir", .003, 3); o.matrix_world = sur(.300, .104, .0055); G(False); o = boite((0, 0, 0), (.182, .1120, .0006), "verre" if False else "trou", 0); o.matrix_world = sur(.300, .098, .01075); D("D_ecran"); o = plaquette("E_ecran", sur(.300, .098, .0112), .1760, .1056, "ecran"); o["dyn"] = "D_ecran"; D(None); plaquette("E_marque", sur(.300, .1665, .01065), .060, .008); led("D_l_ihm", (0, 0, 0)); bpy.context.view_layer.update(); REP["D_l_ihm"] = sur(.390, .1665, .0104)
plaquette("E_plaque", sur(.505, .060, .00225), .090, .040); plaquette("E_attention", sur(.505, .140, .00225), .040, .036)
plaquette("E_titre", T(-.47, -.3054, .74) @ FACE, .30, .055); plaquette("E_danger", T(0, -.3054, .73) @ FACE, .060, .053); plaquette("E_coffret", T(.19, .2500, 1.5785 - .001) @ FACE, .0001, .0001)
# ---------------------------------------------------------------- la pièce : un petit bloc contact
D("D_piece"); e = .0440; h = .0420
boite((0, 0, h / 2), (e, e, h), "pl_clair", .0016, 2); boite((0, 0, h * .60), (e + .0012, e * .72, .0060), "pl_clair", .0008); boite((0, -e / 2, h * .30), (e * .60, .0012, h * .26), "pl_gris", .0005)
for s_ in (-1, 1):
    for y in (-.0125, .0125): boite((s_ * (e / 2 + .0002), y, h * .36), (.0016, .0110, .0150), "trou", .0004); cyl((s_ * (e / 2 + .0002), y, h * .36), "x" if s_ > 0 else "-x", .0042, .0016, "laiton", .0005, 20); boite((s_ * (e / 2 + .0021), y, h * .36), (.0005, .0068, .0010), "trou", 0)
tour((0, 0, h), "z", [(.0100, -.001), (.0100, .0012), (.0085, .0012), (.0085, -.001)], "pl_gris", 32)
D("D_piece_ok"); tour((0, 0, h), "z", [(0, .0042), (.0060, .0040), (.0072, .0030), (.0075, 0), (0, 0)], "pl_vert", 32); D("D_piece_ko"); tour((0, 0, h), "z", [(0, .0042), (.0060, .0040), (.0072, .0030), (.0075, 0), (0, 0)], "pl_rouge", 32); D(None)
REP["D_piece"] = REP["D_piece_ok"] = REP["D_piece_ko"] = Mx()
