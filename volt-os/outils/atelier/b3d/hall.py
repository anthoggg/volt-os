"""Le hall d'usine, rendu en image HDR 360° depuis la place du poste. Sert d'éclairage, de reflets et d'arrière-plan."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import bpy, math, random, sys
S = bpy.context.scene; bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; random.seed(4)
def mat(n, rgb, r=.6, m=0, e=0, bosse=0, ech=8):
    M = bpy.data.materials.new(n); M.use_nodes = True; b = M.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = r; b.inputs["Metallic"].default_value = m
    if e: b.inputs["Emission Color"].default_value = (*rgb, 1); b.inputs["Emission Strength"].default_value = e
    if bosse:
        t, n2, l = M.node_tree, M.node_tree.nodes, M.node_tree.links
        k = n2.new("ShaderNodeTexNoise"); k.inputs["Scale"].default_value = ech; k.inputs["Detail"].default_value = 8; c = n2.new("ShaderNodeTexCoord"); l.new(c.outputs["Object"], k.inputs["Vector"])
        x = n2.new("ShaderNodeMix"); x.data_type = "RGBA"; x.inputs["A"].default_value = (*[q * (1 - bosse) for q in rgb], 1); x.inputs["B"].default_value = (*[min(1, q * (1 + bosse)) for q in rgb], 1)
        l.new(k.outputs["Fac"], x.inputs["Factor"]); l.new(x.outputs["Result"], b.inputs["Base Color"])
    return M
def boite(x, y, z, l, p, h, M, rz=0, bis=.01):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + h / 2), rotation=(0, 0, rz)); o = bpy.context.object; o.scale = (l, p, h); bpy.ops.object.transform_apply(location=False, rotation=False); o.data.materials.append(M)
    if bis: b = o.modifiers.new("b", "BEVEL"); b.width = bis; b.segments = 2
    return o
def tube(a, b, r, M):
    import mathutils; a, b = mathutils.Vector(a), mathutils.Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a + b) / 2, rotation=d.to_track_quat("Z", "Y").to_euler(), vertices=12); bpy.context.object.data.materials.append(M)
beton, mur, bas = mat("beton", (.23, .23, .225), .22, 0, 0, .28, 1.3), mat("mur", (.44, .46, .48), .8, 0, 0, .06, 3), mat("bas", (.07, .12, .20), .5)
acier, bleu, orange, jaune = mat("acier", (.22, .25, .29), .45, .3), mat("bleu", (.03, .12, .32), .4), mat("orange", (.75, .22, .03), .4), mat("jaune", (.85, .55, .02), .5)
gris, blanc, noir, vert = mat("gris", (.55, .57, .58), .4), mat("blanc", (.8, .8, .78), .45), mat("noir", (.02, .02, .025), .4), mat("vert", (.03, .30, .12), .5)
carton, bois, alu = mat("carton", (.45, .29, .15), .9, 0, 0, .1, 5), mat("bois", (.42, .27, .14), .8, 0, 0, .2, 9), mat("alu", (.7, .71, .73), .3, 1)
L, P, H = 15, 13, 7.5        # demi-largeur, demi-profondeur, hauteur
boite(0, 0, -.2, 2 * L, 2 * P, .2, beton, bis=0)
for x, y, l, p in ((0, P, 2 * L, .2), (0, -P, 2 * L, .2), (L, 0, .2, 2 * P), (-L, 0, .2, 2 * P)):
    boite(x, y, 0, l, p, H, mur, bis=0); boite(x * .992, y * .99, 0, l, p, 1.4, bas, bis=0)
boite(0, 0, H, 2 * L, 2 * P, .2, mat("toit", (.24, .26, .28), .8), bis=0)
ciel = mat("ciel", (.72, .86, 1), 1, 0, 4.2)
for y in (-7.5, 0, 7.5):      # bandes de toiture vitrées
    for x in range(-12, 13, 4): boite(x, y, H - .04, 3.2, 1.1, .03, ciel, bis=0)
fen = mat("fenetre", (.78, .89, 1), 1, 0, 3.4)
for x in range(-12, 13, 4):
    boite(x, P - .12, 4.3, 3, .05, 1.7, fen, bis=0); boite(x, P - .16, 4.3, .06, .08, 1.7, gris, bis=0); boite(x, P - .16, 5.1, 3, .08, .06, gris, bis=0)
for y in range(-12, 13, 6):   # charpente
    for z in (H - .35, H - 1.0): boite(0, y, z, 2 * L, .12, .14, acier, bis=0)
    for i in range(-15, 15): tube((i, y, H - 1), (i + .5, y, H - .3), .03, acier); tube((i + .5, y, H - .3), (i + 1, y, H - 1), .03, acier)
    for x in (-L + .25, L - .25): boite(x, y, 0, .28, .28, H - .3, acier)
lampe = mat("lampe", (1, .93, .82), 1, 0, 55)
for x in range(-12, 13, 4):   # luminaires
    for y in (-9, -3.6, 1.8, 7.2): boite(x, y, H - 1.55, 1.3, .26, .09, blanc); boite(x, y, H - 1.57, 1.2, .2, .02, lampe, bis=0); tube((x - .5, y, H - 1.45), (x - .5, y, H - 1), .008, acier); tube((x + .5, y, H - 1.45), (x + .5, y, H - 1), .008, acier)
for x0, x1, y0, y1 in ((-L, L, -2.6, -2.5), (-L, L, 3.2, 3.3), (-5.2, -5.1, -P, -2.6), (5.1, 5.2, 3.3, P)): boite((x0 + x1) / 2, (y0 + y1) / 2, 0, x1 - x0, y1 - y0, .002, jaune, bis=0)
for x in range(-13, 14, 3):   # rayonnages
    if abs(x) < 2: continue
    for dx in (-1.35, 1.35):
        for dy in (-.5, .5): boite(x + dx, P - 1.1 + dy, 0, .09, .07, 3.6, bleu)
    for z in (.15, 1.25, 2.35, 3.45):
        for dy in (-.5, .5): boite(x, P - 1.1 + dy, z, 2.7, .05, .11, orange)
        boite(x, P - 1.1, z + .11, 2.6, 1, .03, bois)
        for k in range(3):
            if random.random() < .85: h = random.uniform(.35, .75); boite(x - .85 + .85 * k, P - 1.1, z + .14, random.uniform(.55, .78), random.uniform(.6, .9), h, random.choice([carton, carton, bleu, gris, carton]), random.uniform(-.05, .05))
def machine(x, y, rz, c):     # silhouettes de machines voisines
    import mathutils; R = mathutils.Matrix.Rotation(rz, 3, "Z")
    def b(dx, dy, z, l, p, h, M): v = R @ mathutils.Vector((dx, dy, 0)); return boite(x + v.x, y + v.y, z, l, p, h, M, rz)
    b(0, 0, .12, 2.2, 1.3, .8, c); b(0, 0, 0, 2, 1.1, .12, noir)
    for dx in (-1.05, 0, 1.05):
        for dy in (-.6, .6): b(dx, dy, .92, .05, .05, 1.2, alu)
    b(0, 0, 2.12, 2.2, 1.3, .22, c); b(.5, .1, .92, .5, .5, .7, gris); b(-.5, 0, .92, .35, .4, .45, orange); b(1.35, -.45, .7, .5, .25, .5, blanc); b(1.35, -.585, .85, .36, .01, .22, mat("ecran", (.12, .45, .85), .3, 0, 2.2)); b(.9, .5, 2.34, .07, .07, .1, vert)
    for k, e in enumerate([(.05, .9, .25), (1, .5, .05), (.9, .05, .05)]): b(.9, .5, 2.44 + .08 * k, .07, .07, .075, mat("v%d" % k, e, .3, 0, 5 if k == 0 else .25))
for a in ((-7.5, 6.3, 0, blanc), (-3.6, 7.2, 0, gris), (6.8, 7, 0, blanc), (10.8, 6, 0, gris), (-9.5, -5.5, math.pi, blanc), (4.8, -6.2, math.pi, gris), (9.6, -6, math.pi, blanc), (11.5, .4, math.pi / 2, blanc), (-11.8, .6, -math.pi / 2, gris), (.6, -8.3, math.pi, blanc)): machine(*a)
for x, y in ((-5.9, 4.3), (4.2, 4.6), (-3.2, -4.4), (7.4, -4)): boite(x, y, 0, 1.2, .8, .14, bois); [boite(x + dx, y, .14 + .32 * k, .55, .7, .3, random.choice([carton, bleu, gris])) for k in range(random.randint(1, 3)) for dx in (-.28, .29)]
def bras(x, y, a):            # bras robot
    boite(x, y, 0, .6, .6, .5, gris); tube((x, y, .5), (x, y, .95), .2, orange); q = (x + .5 * math.cos(a), y + .5 * math.sin(a), 1.75); tube((x, y, .95), q, .11, orange); tube(q, (q[0] + .85 * math.cos(a), q[1] + .85 * math.sin(a), 1.55), .08, orange)
bras(-5.2, 9.4, -1); bras(3.3, 8.2, -2.1); bras(8.3, -8.4, 2)
for y in (-10.5, 5.2): tube((-L, y, 4.6), (L, y, 4.6), .16, alu); boite(0, y + .5, 4.4, 2 * L, .3, .06, gris, bis=0)
for x in (-6.2, 6.2): boite(x, P - .2, 0, 1.1, .1, 2.2, mat("porte%d" % x, (.25, .33, .36), .5))
boite(-2.2, P - .13, 1.5, .9, .03, .6, vert); boite(2.2, P - .13, 1.4, .25, .2, .6, mat("ext", (.7, .03, .02), .3))
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.5, .6, .75, 1); w.node_tree.nodes["Background"].inputs[1].default_value = .02
c = bpy.data.cameras.new("c"); c.type = "PANO"; c.panorama_type = "EQUIRECTANGULAR"
o = bpy.data.objects.new("c", c); S.collection.objects.link(o); o.location = (0, -.25, 1.25); o.rotation_euler = (math.pi / 2, 0, 0); S.camera = o
S.render.engine = "CYCLES"; C = S.cycles
C.device = "CPU"; C.samples = int(sys.argv[-1]); C.use_denoising = True; C.max_bounces = 6; C.sample_clamp_indirect = 6; C.caustics_reflective = C.caustics_refractive = False
S.render.resolution_x, S.render.resolution_y = (2048, 1024) if C.samples >= 40 else (1024, 512); S.render.image_settings.file_format = "HDR"; S.render.filepath = R + "/sortie/hall.hdr"; S.view_settings.view_transform = "Standard"
bpy.ops.render.render(write_still=True)
