"""Petites fabriques de formes, en mètres. Chaque pièce a ses arêtes cassées : c'est ce qui accroche la lumière."""
import bpy, bmesh, math
from mathutils import Vector as V, Matrix as Mx
MATS = {  # nom : couleur, rugosité, métal
 "alu": ((.78, .79, .80), .34, 1), "alu_fonte": ((.62, .63, .65), .5, 1), "chrome": ((.86, .87, .88), .09, 1), "inox": ((.66, .66, .66), .28, 1), "acier_noir": ((.05, .05, .055), .42, .6),
 "laiton": ((.83, .62, .28), .25, 1), "peint_gris": ((.58, .60, .60), .42, 0), "peint_sombre": ((.055, .075, .10), .42, 0), "peint_bleu": ((.02, .11, .28), .38, 0), "stratifie": ((.50, .515, .525), .36, 0), "plaque": ((.70, .71, .70), .5, 0),
 "pl_noir": ((.022, .022, .024), .45, 0), "pl_gris": ((.40, .42, .43), .5, 0), "pl_clair": ((.66, .67, .66), .48, 0), "pl_blanc": ((.82, .82, .80), .42, 0), "pl_vert": ((.03, .36, .13), .42, 0), "pl_rouge": ((.55, .02, .02), .36, 0),
 "pl_bleu": ((.02, .13, .45), .36, 0), "pl_jaune": ((.88, .60, .02), .42, 0), "pl_orange": ((.80, .25, .02), .42, 0), "caoutchouc": ((.02, .02, .02), .75, 0), "tuyau_bleu": ((.02, .19, .62), .25, 0), "tuyau_noir": ((.015, .015, .017), .3, 0),
 "cable_gris": ((.20, .21, .22), .55, 0), "cable_noir": ((.018, .018, .02), .5, 0), "cable_orange": ((.75, .22, .02), .5, 0), "fil_bleu": ((.02, .07, .35), .45, 0), "fil_rouge": ((.5, .02, .02), .45, 0), "bac_rouge": ((.50, .03, .025), .4, 0), "bac_vert": ((.02, .30, .12), .4, 0),
 "verre": ((.9, .95, 1), .05, 0), "ecran": ((.02, .03, .05), .12, 0), "trou": ((.01, .01, .01), .6, 0), "sol": ((.26, .26, .255), .3, 0), "etiquette": ((.8, .8, .8), .4, 0), "led": ((.1, .1, .1), .3, 0), "tapis": ((.035, .10, .075), .6, 0)}
_m = {}
def mat(n):
    if n not in _m:
        m = _m[n] = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; c, r, k = MATS[n.split("#")[0]]
        b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = k
    return _m[n]
COURANT = {"parent": None, "grand": False, "pc": ""}
def _obj(nom, me, m, biseau=0, seg=2, lisse=True, angle=35, grain=None):
    o = bpy.data.objects.new(nom, me); bpy.context.scene.collection.objects.link(o)
    if not me.materials: me.materials.append(mat(m))
    if lisse: me.polygons.foreach_set("use_smooth", [True] * len(me.polygons))
    if biseau:
        b = o.modifiers.new("b", "BEVEL"); b.width, b.segments, b.limit_method, b.angle_limit, b.harden_normals = biseau, seg, "ANGLE", math.radians(angle), True
    elif lisse:
        e = o.modifiers.new("e", "EDGE_SPLIT"); e.split_angle = math.radians(angle)
    o["grand"] = COURANT["grand"]; o["dyn"] = COURANT["parent"] or ""; o["pc"] = COURANT["pc"]
    if grain is not None: o["grain"] = grain
    return o
def _mesh(nom, bm):
    me = bpy.data.meshes.new(nom); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return me
def pose(o, M): o.matrix_world = M @ o.matrix_world; return o
def boite(c, d, m, b=.0012, seg=2, nom="b", rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=d, verts=bm.verts); o = _obj(nom, _mesh(nom, bm), m, min(b, min(d) * .45), seg)
    o.matrix_world = Mx.Translation(c) @ (rot or Mx()); return o
AX = {"x": Mx.Rotation(math.pi / 2, 4, "Y"), "y": Mx.Rotation(-math.pi / 2, 4, "X"), "z": Mx(), "-x": Mx.Rotation(-math.pi / 2, 4, "Y"), "-y": Mx.Rotation(math.pi / 2, 4, "X"), "-z": Mx.Rotation(math.pi, 4, "X")}
def cyl(p, axe, r, h, m, b=.0006, n=32, seg=2, r2=None, nom="c"):
    """p : centre de la base, le cylindre part dans le sens de l'axe."""
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h); bmesh.ops.translate(bm, vec=(0, 0, h / 2), verts=bm.verts)
    o = _obj(nom, _mesh(nom, bm), m, min(b, h * .4, r * .4) if b else 0, seg, angle=40); o.matrix_world = Mx.Translation(p) @ (AX[axe] if isinstance(axe, str) else axe); return o
def tour(p, axe, profil, m, n=40, nom="t", angle=38):
    """Pièce tournée : profil [(rayon, hauteur)…]."""
    bm = bmesh.new(); an = []
    for r, z in profil: an.append([bm.verts.new((max(r, 1e-5) * math.cos(2 * math.pi * i / n), max(r, 1e-5) * math.sin(2 * math.pi * i / n), z)) for i in range(n)] if r > 1e-5 else [bm.verts.new((0, 0, z))])
    for a, b in zip(an, an[1:]):
        for i in range(n):
            q = [a[i % len(a)], a[(i + 1) % len(a)], b[(i + 1) % len(b)], b[i % len(b)]]; q = list(dict.fromkeys(q))
            if len(q) > 2: bm.faces.new(q)
    o = _obj(nom, _mesh(nom, bm), m, 0, angle=angle); o.matrix_world = Mx.Translation(p) @ (AX[axe] if isinstance(axe, str) else axe); return o
def extr(p, axe, contour, h, m, b=.0006, trou=None, nom="e", angle=30):
    """Extrusion d'un contour 2D (x, y) le long de l'axe."""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in contour]); r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, h), verts=[v for v in r["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); o = _obj(nom, _mesh(nom, bm), m, b, 2, angle=angle); o.matrix_world = Mx.Translation(p) @ (AX[axe] if isinstance(axe, str) else axe); return o
def vis(p, axe, d, m="inox"):
    """Vis à tête cylindrique, six pans creux."""
    r, h, a, pr = d * .8, d, d * .46, d * .55; n = 24; bm = bmesh.new(); k = lambda R, z, N=n: [bm.verts.new((R * math.cos(2 * math.pi * i / N), R * math.sin(2 * math.pi * i / N), z)) for i in range(N)]
    c = [k(r, 0), k(r, h - d * .1), k(r - d * .1, h)]; hx, fd = k(a, h, 6), k(a, h - pr, 6)
    for A, B in zip(c, c[1:]): [bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i])) for i in range(n)]
    for j in range(6): bm.faces.new([c[2][(4 * j + q) % n] for q in range(5)] + [hx[(j + 1) % 6], hx[j]]); bm.faces.new((hx[j], hx[(j + 1) % 6], fd[(j + 1) % 6], fd[j]))
    bm.faces.new(fd); o = _obj("vis", _mesh("vis", bm), m, 0, angle=30); o.matrix_world = Mx.Translation(p) @ (AX[axe] if isinstance(axe, str) else axe); return o
def tuyau(pts, r, m, n=10, pas=.006, nom="tu", raide=False):
    """Tuyau ou câble lisse passant par les points (Catmull-Rom)."""
    P = [V(p) for p in pts]; L = []
    if raide or len(P) < 3: L = P
    else:
        Q = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]
        for i in range(1, len(Q) - 2):
            a, b, c, d = Q[i - 1:i + 3]; k = max(2, int((c - b).length / pas))
            for j in range(k): t = j / k; L.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
        L.append(P[-1])
    bm = bmesh.new(); an = []; u = None
    for i, p in enumerate(L):
        t = (L[min(i + 1, len(L) - 1)] - L[max(i - 1, 0)]).normalized(); u = (u - t * u.dot(t)).normalized() if u else t.orthogonal().normalized(); w = t.cross(u)
        an.append([bm.verts.new(p + (u * math.cos(2 * math.pi * j / n) + w * math.sin(2 * math.pi * j / n)) * r) for j in range(n)])
    for a, b in zip(an, an[1:]): [bm.faces.new((a[j], a[(j + 1) % n], b[(j + 1) % n], b[j])) for j in range(n)]
    bm.faces.new(an[0][::-1]); bm.faces.new(an[-1]); return _obj(nom, _mesh(nom, bm), m, 0, angle=60)
def plaquette(nom, M, l, h, m="etiquette"):
    """Étiquette : un rectangle, dessiné ensuite dans la page. Centre et face vers +Z de M."""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new("UVMap"); f = bm.faces.new([bm.verts.new((x * l / 2, y * h / 2, 0)) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    for lo, t in zip(f.loops, ((0, 0), (1, 0), (1, 1), (0, 1))): lo[uv].uv = t
    me = bpy.data.meshes.new(nom); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(nom, me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat(m)); o.matrix_world = M; o["etiq"] = 1; o["dyn"] = COURANT["parent"] or "" if COURANT["pc"] else ""; o["pc"] = COURANT["pc"]; o["grand"] = False; return o
def profil45(s=.045):
    k = s / .045; q = [(.0225, .005), (.018, .005), (.018, .0098), (.0152, .0098), (.0105, .0052), (.0105, -.0052), (.0152, -.0098), (.018, -.0098), (.018, -.005), (.0225, -.005), (.0225, -.0207), (.0207, -.0225)]; r = []
    for i in range(4): r += [(x, y) if i == 0 else (y, -x) if i == 1 else (-x, -y) if i == 2 else (-y, x) for x, y in q]
    return [(x * k, y * k) for x, y in r]
def profile(a, axe, L, s=.045, bouchon=""):
    # coupé en tronçons : la lumière précalculée suit mieux la longueur
    o = extr(a, axe, profil45(s), L, "alu", .0006, angle=25, nom="prof"); o["long"] = 1; A = AX[axe].to_3x3() @ V((0, 0, 1))
    for c, p in (("-", V(a)), ("+", V(a) + A * L)):
        if c in bouchon: e = .003; d = [s * .99] * 3; d["xyz".index(axe[-1])] = e; boite(p + A * (e / 2 if c == "+" else -e / 2), d, "pl_noir", .0008)
    return o
