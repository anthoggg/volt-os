"""Les appareils de l'armoire électrique, vus de face, rendus un par un. Dimensions en mm, origine en haut à gauche comme dans composants.js.
   python b3d/armoire_images.py [noms...]   → arm/<nom>.png"""
import bpy, math, sys, os
from mathutils import Vector
E = .1; PX = 8; M = 8; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "arm")
def neuf():
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 36; sc.cycles.use_denoising = True; sc.render.film_transparent = True; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = .55
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.82, .88, 1, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .55
    def aire(p, t, e, c):
        l = bpy.data.lights.new("a", "AREA"); l.energy = e; l.size = t; l.color = c; o = bpy.data.objects.new("a", l); o.location = p; o.rotation_euler = (Vector((0, 0, 0)) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); sc.collection.objects.link(o)
    aire((-14, 16, 26), 9, 2600, (1, .96, .9)); aire((16, 4, 22), 12, 700, (.85, .92, 1)); aire((0, -18, 14), 10, 260, (1, 1, 1)); return sc
MAT = {}
def mat(nom, c, r=.45, m=0, tr=0, em=0, cc=0, grain=0):
    k = bpy.data.materials.get(nom)
    if k: return k
    k = bpy.data.materials.new(nom); k.use_nodes = True; n = k.node_tree; b = n.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*c, 1); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = m; b.inputs["Transmission Weight"].default_value = tr; b.inputs["Coat Weight"].default_value = cc
    if em: b.inputs["Emission Color"].default_value = (*c, 1); b.inputs["Emission Strength"].default_value = em
    if grain:
        t = n.nodes.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = grain; u = n.nodes.new("ShaderNodeBump"); u.inputs["Strength"].default_value = .12; u.inputs["Distance"].default_value = .01; n.links.new(t.outputs[0], u.inputs["Height"]); n.links.new(u.outputs[0], b.inputs["Normal"])
    return k
def C():
    return dict(gris=mat("gris", (.62, .65, .66), .5, grain=60), clair=mat("clair", (.78, .8, .8), .45, grain=60), blanc=mat("blanc", (.86, .87, .86), .4, grain=60), noir=mat("noir", (.022, .024, .027), .42, grain=70), fonce=mat("fonce", (.075, .085, .095), .48, grain=70), trou=mat("trou", (.006, .006, .007), .9), acier=mat("acier", (.66, .67, .68), .28, 1), zinc=mat("zinc", (.5, .51, .53), .38, 1), laiton=mat("laiton", (.72, .5, .2), .3, 1), cuivre=mat("cuivre", (.8, .38, .2), .3, 1), vert=mat("vert", (.012, .3, .07), .35, cc=.5), rouge=mat("rouge", (.55, .012, .012), .33, cc=.5), jaune=mat("jaune", (.85, .52, .01), .4, cc=.2), bleu=mat("bleu", (.02, .14, .42), .4, cc=.3), orange=mat("orange", (.85, .2, .012), .4), encre=mat("encre", (.02, .022, .03), .6), papier=mat("papier", (.9, .9, .88), .7), bleum=mat("bleum", (.035, .13, .25), .38, .25, cc=.5, grain=40), alu=mat("alu", (.56, .57, .58), .42, 1, grain=40))
class Piece:
    def __init__(s, w, h): s.w, s.h = w, h; s.c = C()
    def p(s, x, y, z): return ((x - s.w / 2) * E, (s.h / 2 - y) * E, z * E)
    def pose(s, o, m, b=.5, seg=3):
        o.data.materials.append(s.c[m] if isinstance(m, str) else m)
        if b: k = o.modifiers.new("b", "BEVEL"); k.width = b * E; k.segments = seg; k.limit_method = "ANGLE"; k.harden_normals = False
        for f in o.data.polygons: f.use_smooth = True
        o.modifiers.new("n", "WEIGHTED_NORMAL"); return o
    def bo(s, x, y, w, h, z0, z1, m, b=.6, seg=3):
        bpy.ops.mesh.primitive_cube_add(size=1, location=s.p(x + w / 2, y + h / 2, (z0 + z1) / 2)); o = bpy.context.object; o.scale = (w * E, h * E, (z1 - z0) * E); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); return s.pose(o, m, min(b, w / 2.1, h / 2.1, (z1 - z0) / 2.1), seg)
    def cy(s, x, y, r, z0, z1, m, b=.4, n=64, r2=None):
        if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r * E, depth=(z1 - z0) * E, location=s.p(x, y, (z0 + z1) / 2), vertices=n)
        else: bpy.ops.mesh.primitive_cone_add(radius1=r * E, radius2=r2 * E, depth=(z1 - z0) * E, location=s.p(x, y, (z0 + z1) / 2), vertices=n)
        return s.pose(bpy.context.object, m, b)
    def an(s, x, y, R, r, z, m): bpy.ops.mesh.primitive_torus_add(major_radius=R * E, minor_radius=r * E, location=s.p(x, y, z), major_segments=72, minor_segments=16); return s.pose(bpy.context.object, m, 0)
    def ch(s, x, y, axe, r, l, z, m, b=.5, n=64):
        bpy.ops.mesh.primitive_cylinder_add(radius=r * E, depth=l * E, location=s.p(x, y, z), vertices=n, rotation=(0, math.pi / 2, 0) if axe == "x" else (math.pi / 2, 0, 0)); return s.pose(bpy.context.object, m, b)
    def tx(s, t, x, y, z, m="encre", al="CENTER", taille=3, gras=False):
        u = bpy.data.curves.new("t", "FONT"); u.body = t; u.size = taille * E * 1.35; u.align_x = al; u.align_y = "CENTER"; u.extrude = .004
        f = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if gras else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
        if os.path.exists(f): u.font = bpy.data.fonts.load(f, check_existing=True)
        o = bpy.data.objects.new("t", u); o.location = s.p(x, y, z + .05); bpy.context.scene.collection.objects.link(o); u.materials.append(s.c[m]); return o
    def vis(s, x, y, z, r=3.1, cruci=True):
        """Une borne à vis au fond d'un puits."""
        s.cy(x, y, r + 1.1, z - 1.2, z + .02, "trou", 0); s.an(x, y, r + 1.2, .45, z, "noir"); s.cy(x, y, r, z - 1.1, z + .1, "acier", .35)
        a = .5; s.bo(x - r * .72, y - .42, r * 1.44, .84, z - .2, z + .16, "trou", 0); 
        if cruci: s.bo(x - .42, y - r * .72, .84, r * 1.44, z - .2, z + .16, "trou", 0)
    def trou(s, x, y, w, h, z): s.bo(x - w / 2, y - h / 2, w, h, z - .3, z + .06, "trou", 0)
    def rendu(s, nom, ombre=True):
        sc = bpy.context.scene; W, H = s.w + 2 * M, s.h + 2 * M
        if ombre: bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 0, 0)); bpy.context.object.is_shadow_catcher = True
        c = bpy.data.cameras.new("c"); c.type = "ORTHO"; c.ortho_scale = max(W, H) * E; o = bpy.data.objects.new("c", c); o.location = (0, 0, 40); sc.collection.objects.link(o); sc.camera = o; sc.render.resolution_x = round(W * PX); sc.render.resolution_y = round(H * PX); sc.render.filepath = os.path.join(OUT, nom + ".png"); sc.render.image_settings.color_mode = "RGBA"; bpy.ops.render.render(write_still=True)
# ---------------------------------------------------------------- les appareils
def modulaire(p, w, pas, on, xs, levier="noir", texte="", cal=""):
    """Un appareil modulaire sur rail : corps, nez, bornes en haut et en bas, manette."""
    p.bo(0, 0, w, 90, 0, 44, "clair", .8); p.bo(0, 22, w, 46, 30, 62, "clair", 1)
    for k in range(1, len(xs)): x = (xs[k - 1] + xs[k]) / 2; p.bo(x - .12, 0, .24, 90, 40, 62.05 if False else 44.06, "trou", 0); p.bo(x - .12, 22, .24, 46, 60, 62.06, "trou", 0)
    for x in xs:
        for y in (6, 84): p.vis(x, y, 44)
        for y in (14.5, 75.5): p.trou(x, y, 7, 4.4, 44)
    L = xs[-1] - xs[0] + 9; X = xs[0] - 4.5; p.bo(X, 36, L, 20, 55, 62.1, "fonce", .6); y = 37 if on else 47.5; p.bo(X + .8, y, L - 1.6, 7.5, 60, 71, levier, 1.2, 4); p.bo(X + .8, 38 if not on else 46.5, L - 1.6, 8, 60, 62.3, "vert" if not on else "rouge", .2)
    p.tx("I" if on else "O", xs[0] if len(xs) < 2 else (xs[0] + xs[-1]) / 2, y + 3.75, 71, "blanc", taille=3.4, gras=True)
    if texte: p.tx(texte, w / 2, 27, 62, taille=2.6, gras=True)
    if cal: p.tx(cal, w / 2, 62.5, 62, taille=2.2)
def inter(p, on):
    p.bo(0, 0, 70, 90, 0, 44, "clair", .8); p.bo(0, 20, 70, 50, 30, 56, "clair", 1)
    for x in (10, 27, 43, 60):
        for y in (6, 84): p.vis(x, y, 44, 3.6)
        for y in (15, 75): p.trou(x, y, 8, 4.6, 44)
    for x in (18.5, 35, 51.5): p.bo(x - .12, 0, .24, 90, 40, 44.06, "trou", 0)
    p.cy(35, 45, 20, 55, 58, "jaune", .6, 96); p.cy(35, 45, 15.5, 57, 62, "rouge", 1, 96); a = 0 if on else math.pi / 2
    o = p.bo(35 - 4.2, 45 - 17, 8.4, 34, 60, 74, "rouge", 1.8, 5); o.rotation_euler[2] = a; c = o.location.copy(); k = p.bo(35 - .8, 45 - 15.5, 1.6, 10, 73.5, 74.3, "blanc", .2); d = k.location - c; k.location = c + Vector((d.x * math.cos(a) - d.y * math.sin(a), d.x * math.sin(a) + d.y * math.cos(a), d.z)); k.rotation_euler[2] = a
    p.tx("I ON", 35, 22.6, 58 if False else 56, taille=2.3, gras=True); p.tx("O", 59.5, 45, 56, taille=3, gras=True); p.tx("25 A", 62, 26, 56, taille=2); p.trou(35, 66.5, 5, 3, 56)
def dmoteur(p, on):
    p.bo(0, 0, 54, 90, 0, 48, "fonce", 1); p.bo(2, 20, 50, 50, 40, 62, "gris", 1.2)
    for x in (9, 27, 45):
        for y in (6, 84): p.vis(x, y, 48, 3.6)
        for y in (15, 75): p.trou(x, y, 8, 4.6, 48)
    p.bo(6, 25, 18, 18, 58, 62.3, "noir", 1); p.bo(7.5, 26.5, 15, 15, 60, 66 if not on else 63.2, "vert" if False else "noir", 1.4, 4); p.tx("I", 15, 34, 66 if not on else 63.2, "blanc", taille=6, gras=True)
    p.bo(6, 47, 18, 18, 58, 62.3, "noir", 1); p.bo(7.5, 48.5, 15, 15, 60, 66 if on else 63.2, "rouge", 1.4, 4); p.tx("O", 15, 56, 66 if on else 63.2, "blanc", taille=6, gras=True)
    p.cy(38, 38, 8.5, 61, 62.6, "blanc", .2); p.cy(38, 38, 6, 62, 64.5, "noir", .6); p.bo(37.5, 32.4, 1, 5, 64.3, 64.8, "blanc", 0); p.tx("4 A", 38, 50.5, 62, taille=2.6, gras=True); p.tx("400 V ~", 38, 57, 62, taille=2); p.tx("50 kA", 38, 61, 62, taille=2)
def alim(p):
    p.bo(0, 0, 54, 90, 0, 58, "gris", 1); p.bo(2, 18, 50, 54, 50, 64, "blanc", 1.4)
    for x in (10, 27, 44): p.vis(x, 6, 58); p.trou(x, 13.6, 7, 3.6, 58)
    for x in (16, 38): p.vis(x, 84, 58); p.trou(x, 76.4, 7, 3.6, 58)
    for k in range(9): p.bo(33 + (k % 1), 24 + k * 4.4, 14, 1.9, 63.5, 64.05, "trou", 0)
    p.tx("24 V DC", 17, 30, 64, taille=4.2, gras=True); p.tx("2,5 A", 17, 37.5, 64, taille=3.4); p.tx("100-240 V ~", 17, 45, 64, taille=2); p.cy(9, 63, 2, 63.5, 64.6, "trou", .2); p.tx("DC OK", 19, 63, 64, taille=2.2); p.cy(9, 55, 2.3, 63, 64.3, "orange", .2); p.bo(7.6, 54.7, 2.8, .6, 64.2, 64.5, "trou", 0); p.tx("Réglage", 20, 55, 64, taille=2)
def contacteur(p, on):
    p.bo(0, 0, 66, 90, 0, 54, "fonce", 1); p.bo(2, 19, 62, 52, 50, 70, "gris", 1.4); p.bo(2, 19, 62, 8, 60, 72, "fonce", 1)
    for x in (7, 18, 29):
        for y in (6, 84): p.vis(x, y, 54, 3.5)
        for y in (14.3, 75.7): p.trou(x, y, 7.6, 4, 54)
    for x in (40, 50, 60):
        for y in (6, 84): p.vis(x, y, 54, 2.9)
        for y in (13.6, 76.4): p.trou(x, y, 6, 3.4, 54)
    for x in (12.5, 23.5, 34.5, 45, 55): p.bo(x - .3, 0, .6, 18, 50, 56, "noir", .2); p.bo(x - .3, 72, .6, 18, 50, 56, "noir", .2)
    z = 66 if on else 71.6; p.bo(8, 33, 30, 24, 66, 70.3, "trou", .4); p.bo(9, 34, 28, 22, 60, z, "noir", 1, 4); p.bo(20, 42, 6, 6, z - .5, z + .5, "blanc", .3)
    p.tx("24 V DC", 51, 35, 70, taille=2.9, gras=True); p.tx("9 A", 51, 41, 70, taille=2.6); p.tx("4 kW / 400 V", 51, 46.5, 70, taille=1.9); p.bo(42, 52, 18, 8, 69.5, 70.4, "papier", .2); p.tx("Ui 690 V", 51, 65, 70, taille=1.9)
def thermique(p):
    p.bo(0, 4, 66, 58, 0, 52, "fonce", 1); p.bo(2, 10, 62, 34, 46, 64, "gris", 1.2)
    for x in (7, 18, 29): p.bo(x - 2, -6, 4, 14, 30, 34, "cuivre", .3)
    for x in (6, 15, 24): p.vis(x, 56, 52, 3.1); p.trou(x, 48.6, 6.6, 3, 52)
    for x in (34, 43, 52, 61): p.vis(x, 56, 52, 2.8); p.trou(x, 49, 5.6, 2.8, 52)
    p.cy(15, 27, 10.5, 63, 64.5, "blanc", .2); p.cy(15, 27, 7, 64, 67, "jaune", .8)
    p.bo(30, 16, 12, 9, 63.5, 66, "bleu", 1); p.tx("RESET", 36, 29, 64, taille=2); p.bo(47, 16, 12, 9, 63.5, 66, "rouge", 1); p.tx("STOP", 53, 29, 64, taille=2); p.tx("TEST", 53, 40.5, 64, taille=1.8); p.bo(50, 34, 6, 3, 63.5, 64.06, "trou", .1)
def tempo(p):
    p.bo(0, 0, 40, 90, 0, 48, "gris", 1); p.bo(1, 18, 38, 54, 40, 62, "clair", 1)
    for x in (10, 30): p.vis(x, 6, 48); p.trou(x, 14, 7, 3.6, 48)
    for x in (8, 20, 32): p.vis(x, 84, 48, 2.9); p.trou(x, 76.4, 6, 3.4, 48)
    p.cy(20, 50, 11, 61.5, 62.6, "blanc", .2); p.cy(20, 50, 8, 62, 66, "noir", .8)
    for k in range(11): a = math.radians(-135 + 27 * k); p.tx(str(k), 20 + 13.6 * math.sin(a), 50 - 13.6 * math.cos(a), 62, taille=1.7)
    p.tx("s", 33, 66, 62, taille=2.2); p.cy(10, 25, 1.9, 61.5, 62.8, "trou", .2); p.cy(10, 31, 1.9, 61.5, 62.8, "trou", .2); p.tx("U", 16, 25, 62, taille=2.2); p.tx("R", 16, 31, 62, taille=2.2); p.tx("24 V", 29, 28, 62, taille=2.6, gras=True)
def arrivee(p):
    p.bo(0, 8, 62, 82, 0, 8, "gris", .4)
    for x, m in zip((9, 20, 31, 42, 53), ("gris", "gris", "gris", "bleu", "vert")):
        p.bo(x - 5.2, 30, 10.4, 60, 6, 42, m, .8); p.vis(x, 84, 42, 3.3); p.vis(x, 37, 42, 3.3); p.trou(x, 75, 7, 5, 42); p.trou(x, 46, 7, 5, 42); p.bo(x - 4, 55, 8, 11, 41.5, 42.5, "papier", .2)
        if m == "vert": p.bo(x - 5.2, 68, 10.4, 2.4, 41, 42.12, "jaune", .05); p.bo(x - 5.2, 50, 10.4, 2.4, 41, 42.12, "jaune", .05)
    p.ch(31, 2, "y", 11, 34, 24, "noir", .6); p.cy(31, 2, .1, 0, .1, "noir", 0)
    for x, m in zip((9, 20, 31, 42, 53), ("bleum", "noir", "gris", "bleu", "vert")):
        q = [(31 + (x - 31) * .28, 17), (31 + (x - 31) * .8, 24), (x, 31), (x, 38)]; u = bpy.data.curves.new("f", "CURVE"); u.dimensions = "3D"; u.bevel_depth = 1.5 * E; u.bevel_resolution = 5; t = u.splines.new("BEZIER"); t.bezier_points.add(3)
        for b, (a, d) in zip(t.bezier_points, q): b.co = p.p(a, d, 30); b.handle_left_type = b.handle_right_type = "AUTO"
        o = bpy.data.objects.new("f", u); bpy.context.scene.collection.objects.link(o); cc = {"bleum": mat("brun", (.2, .07, .02), .4), "gris": mat("grisf", (.3, .31, .32), .4)}.get(m) or p.c[m]; u.materials.append(cc)
def bloc(p, xs, m="fonce"):
    """Le bloc de contacts, derrière le bouton : ses deux rangées de bornes dépassent en haut et en bas."""
    p.bo(1, 1, 34, 78, 0, 20, m, 1)
    for x in xs:
        for y in (7, 73): p.vis(x, y, 20, 3)
def tete(p, m, f, z=0):
    p.bo(1.5, 14, 33, 52, 18, 23, "zinc", 1); p.cy(18, 40, 15, 22, 30, "acier", 1, 96); p.cy(18, 40, 12.6, 29.4, 30.1, "trou", .1, 96)
def bouton(p, coul, on, sym):
    bloc(p, [18]); tete(p, None, None); z = 31 if on else 37; p.cy(18, 40, 12, 24, z, coul, 1.2, 96); p.tx(sym, 18, 40, z, "blanc", taille=7, gras=True)
def au(p, on):
    bloc(p, [18]); p.bo(.5, 13, 35, 54, 18, 22, "jaune", 1); p.cy(18, 40, 16.5, 21, 24, "jaune", .8, 96); z = 30 if on else 38; p.cy(18, 40, 9, 22, z, "noir", .5, 96); p.cy(18, 40, 15.4, z, z + 5, "rouge", 2.2, 96); p.cy(18, 40, 13, z + 4.5, z + 9, "rouge", 2.4, 96, r2=9.5)
    for k in range(3):
        a = math.radians(120 * k); u = p.tx("⟳" if False else "➜", 18 + 7.6 * math.cos(a), 40 - 7.6 * math.sin(a), z + 8.6, "blanc", taille=3.4); u.rotation_euler[2] = a + math.pi / 2
def voyant(p, rgb, on):
    bloc(p, [18]); tete(p, None, None); m = mat("lentille", rgb, .18, tr=.0 if on else .15, em=1.15 if on else 0, cc=1); 
    if not on: m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*[v * .32 + .008 for v in rgb], 1)
    p.cy(18, 40, 12.2, 24, 33, m, 1, 96); bpy.ops.mesh.primitive_uv_sphere_add(radius=12 * E, location=p.p(18, 40, 32), segments=96, ring_count=48); o = bpy.context.object; o.scale = (1, 1, .42); p.pose(o, m, 0)
    for k in range(5): p.an(18, 40, 2.4 + 2.1 * k, .12, 32 + 12 * .42 * math.sqrt(max(0, 1 - ((2.4 + 2.1 * k) / 12) ** 2)), m)
def tournant(p, on):
    bloc(p, [18]); tete(p, None, None); p.cy(18, 40, 12, 24, 33, "noir", 1, 96); a = -math.pi / 4 if on else math.pi / 4; o = p.bo(15, 28.5, 6, 23, 32, 41, "noir", 1.6, 5); o.rotation_euler[2] = a; c = o.location.copy(); k = p.bo(17.4, 29.5, 1.2, 8, 40.8, 41.3, "blanc", .1); d = k.location - c; k.location = c + Vector((d.x * math.cos(a) - d.y * math.sin(a), d.x * math.sin(a) + d.y * math.cos(a), d.z)); k.rotation_euler[2] = a; p.tx("0", 6, 24, 23, taille=3, gras=True); p.tx("1", 30, 24, 23, taille=3, gras=True)
def fdc(p, on):
    bloc(p, [10, 26]); p.bo(4, 15, 28, 50, 16, 30, "zinc", 2, 4); p.cy(9, 20, 1.8, 29, 31, "acier", .3); p.cy(27, 60, 1.8, 29, 31, "acier", .3); p.cy(18, 48, 7, 28, 35, "noir", .8); a = math.radians(-38 if on else 0); o = p.bo(15.8, 24, 4.4, 26, 35, 38, "acier", .8); piv = Vector(p.p(18, 48, 36.5)); d = o.location - piv; o.location = piv + Vector((d.x * math.cos(a) - d.y * math.sin(a), d.x * math.sin(a) + d.y * math.cos(a), d.z)); o.rotation_euler[2] = a; X, Y = 18 - 22 * math.sin(a), 48 - 22 * math.cos(a); p.cy(X, Y, 5.4, 34, 41, "noir", .8); p.cy(X, Y, 2, 40.5, 42, "acier", .3)
def moteur(p, six):
    """De profil : la boîte à bornes dessus, l'arbre à droite."""
    z = 34; p.ch(66, 58, "x", 29, 78, z, "bleum", 1.5, 96)
    for k in range(19):
        a = math.radians(-90 + 180 * k / 18 + 90) - math.pi / 2; r = 31.5
        y = 58 + r * math.sin(a); zz = z + r * math.cos(a); o = p.bo(28, y - .7, 76, 1.4, zz - 3.5, zz + 3.5, "bleum", .4); o.rotation_euler[0] = a
    p.ch(108, 58, "x", 32, 8, z, "bleum", 1.5, 96); p.ch(114, 58, "x", 22, 6, z, "bleum", 2, 96); p.ch(24, 58, "x", 32.5, 7, z, "bleum", 1.5, 96); p.ch(11, 58, "x", 31, 22, z, "bleum", 5, 96)
    for k in range(7): p.bo(3.5 + k * 2.6, 40, 1.1, 36, 60, 65.4, "trou", 0)
    p.ch(127, 58, "x", 7, 24, z, "acier", .8, 64); p.bo(118, 56.6, 20, 2.8, z + 5.5, z + 7.6, "zinc", .3)
    p.bo(34, 84, 64, 8, 12, 58, "bleum", 1.5); p.bo(28, 88, 18, 6, 6, 62, "bleum", 1); p.bo(86, 88, 18, 6, 6, 62, "bleum", 1)
    X, W = (16, 112) if six else (38, 64); p.bo(X, 0, W, 27, 20, 74, "alu", 2, 4); p.bo(X + 2.5, 1.8, W - 5, 22.4, 73, 74.3, "noir", 1)
    for x in ((26, 41, 56, 71, 86, 101, 118) if six else (48, 62, 76, 92)): p.cy(x, 7, 5, 73.8, 74.6, "blanc" if x not in (118, 92) else "vert", .3); p.cy(x, 7, 4, 74.5, 77, "laiton", .5, 6); p.cy(x, 7, 1.9, 76.8, 79.5, "laiton", .3)
    p.bo(50, 49, 34, 20, 61, 64, "alu", .5); p.tx("MOT 3~  IP55", 67, 53, 64.2, taille=2.1, gras=True); p.tx("1,1 kW   1430 tr/min", 67, 57.6, 64.2, taille=1.75); p.tx("Δ 400 V 2,5 A" if six else "Δ 230 V   4,3 A", 67, 61.8, 64.2, taille=1.75); p.tx("Y 690 V 1,45 A" if six else "Y 400 V   2,5 A", 67, 65.8, 64.2, taille=1.75)
def rail(p): p.bo(-20, 0, 440, 35, 0, 1, "zinc", 0); p.bo(-20, 0, 440, 5, 0, 7.5, "zinc", .6); p.bo(-20, 30, 440, 5, 0, 7.5, "zinc", .6); [p.bo(6 + k * 22, 14.4, 15, 6.2, .9, 1.06, "trou", .02) for k in range(18)]
def goulotte(p): p.bo(0, 4, 400, 16, 0, 40, "gris", .5); [(p.bo(3 + k * 8, 0, 4.6, 24, 0, 38, "gris", .4)) for k in range(50)]; p.bo(0, 3, 400, 18, 39, 42, "clair", .8)
L = { "arrivee": (62, 90, arrivee), "alim": (54, 90, alim), "thermique": (66, 62, thermique), "tempo": (40, 90, tempo), "moteur": (150, 96, lambda p: moteur(p, 0)), "moteur6": (150, 96, lambda p: moteur(p, 1)), "goulotte": (400, 24, goulotte), "rail": (400, 35, rail) }
for v in (0, 1):
    L[f"inter_{v}"] = (70, 90, lambda p, v=v: inter(p, v)); L[f"dmoteur_{v}"] = (54, 90, lambda p, v=v: dmoteur(p, v)); L[f"disj2_{v}"] = (36, 90, lambda p, v=v: modulaire(p, 36, 18, v, [9, 27], texte="C2", cal="2 A  6 kA")); L[f"disj1_{v}"] = (22, 90, lambda p, v=v: modulaire(p, 22, 18, v, [11], texte="C2", cal="2 A")); L[f"contacteur_{v}"] = (66, 90, lambda p, v=v: contacteur(p, v))
    L[f"marche_{v}"] = (36, 80, lambda p, v=v: bouton(p, "vert", v, "I")); L[f"arret_{v}"] = (36, 80, lambda p, v=v: bouton(p, "rouge", v, "O")); L[f"au_{v}"] = (36, 80, lambda p, v=v: au(p, v)); L[f"tournant_{v}"] = (36, 80, lambda p, v=v: tournant(p, v)); L[f"fdc_{v}"] = (36, 80, lambda p, v=v: fdc(p, v))
    for c, rgb in dict(v=(.05, .8, .18), r=(.95, .03, .02), b=(.9, .93, 1), o=(1, .36, .01)).items(): L[f"voyant_{c}_{v}"] = (36, 80, lambda p, v=v, rgb=rgb: voyant(p, rgb, v))
if __name__ == "__main__":
    for n in (sys.argv[1:] or L):
        w, h, f = L[n]; neuf(); p = Piece(w, h); f(p); p.rendu(n, n not in ("rail", "goulotte")); print("fait", n, flush=True)
