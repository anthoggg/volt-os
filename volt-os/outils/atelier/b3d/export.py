"""Lumière précalculée (sans la lampe principale, calculée en direct) puis export compact pour la page."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys, time, json, struct, os
ESS, TAILLE = int(sys.argv[1]), int(sys.argv[2]); t0 = time.time()
exec(open(R + "/b3d/poste.py").read())
import numpy as np
S = bpy.context.scene; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); SRC = list(bpy.data.objects)
def dire(*a): print("[%.0f s]" % (time.time() - t0), *a, flush=True)
def faire(o):
    """Maillage final, dans le repère du monde (ou du mobile), avec des coordonnées de matière en mètres et le grain dans la longueur."""
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    n = len(me.vertices); co = np.empty(n * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); nl = len(me.loops)
    if not o.get("etiq") and not o.get("uvok"):
        ech = np.array(o.matrix_world.to_scale()); L = co * ech; ext = L.max(0) - L.min(0) if n else np.ones(3); g = int(np.argmax(ext)); vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi)
        pn = np.empty(len(me.polygons) * 3, np.float32); me.polygons.foreach_get("normal", pn); pn = np.abs(pn.reshape(-1, 3)); lt = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_total", lt); dom = np.repeat(np.argmax(pn, 1), lt)
        P = L[vi]; uv = np.zeros((nl, 2), np.float32); h = (hash(o.name) % 997) / 97.
        for d in range(3):
            k = dom == d; ax = [a for a in range(3) if a != d]; ax.sort(key=lambda a: a != g); uv[k, 0], uv[k, 1] = P[k][:, ax[0]] + h, P[k][:, ax[1]] + h * .37
        l = me.uv_layers[0] if me.uv_layers else me.uv_layers.new(name="UVMap"); l.data.foreach_set("uv", uv.ravel())
    for l in list(me.uv_layers)[1:]: me.uv_layers.remove(l)
    me.uv_layers[0].name = "UVMap"; me.transform(o.matrix_world); return me
def joindre(nom, mes):
    obs = [bpy.data.objects.new(nom, m) for m in mes]
    for o in obs: S.collection.objects.link(o)
    bpy.ops.object.select_all(action="DESELECT"); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = nom; return o
G_, P_, E_, DY, sol = [], [], [], {}, None
for o in SRC:
    m = faire(o)
    if o.get("etiq") and not o.get("dyn"): E_.append((o.name, m))
    elif o.get("sol"): sol = m
    elif o.get("dyn"): DY.setdefault(o["dyn"], []).append(m)
    elif o.get("grand"): G_.append(m)
    else: P_.append(m)
for o in SRC: bpy.data.objects.remove(o)
grand, petit, osol = joindre("grand", G_), joindre("petit", P_), joindre("sol", [sol]); mob = {k: joindre(k, v) for k, v in DY.items()}; eti = {n: joindre(n, [m]) for n, m in E_}
dire("pièces réunies", len(grand.data.polygons), len(petit.data.polygons), len(mob))
for k, o in mob.items():
    if k in REP: o.matrix_world = REP[k]
    if k.startswith("D_piece"): o.hide_render = True
# --- deuxième jeu de coordonnées pour la lumière des grandes surfaces
def seul(o): bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
for o, m in ((grand, .0015), (osol, .001)):
    l = o.data.uv_layers.new(name="LM"); o.data.uv_layers.active = l; seul(o); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    if o is osol: bpy.ops.uv.cube_project(cube_size=5, correct_aspect=False, scale_to_bounds=True)
    else: bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=m, area_weight=0, correct_aspect=True, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=m, shape_method='CONCAVE')
    bpy.ops.object.mode_set(mode="OBJECT")
dire("dépliage fait")
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; t = w.node_tree; im = t.nodes.new("ShaderNodeTexEnvironment"); im.image = bpy.data.images.load(R + "/sortie/hall_m.hdr"); t.links.new(im.outputs[0], t.nodes["Background"].inputs[0])
S.render.engine = "CYCLES"; C = S.cycles; C.samples = ESS; C.use_denoising = False; C.max_bounces = 5; C.diffuse_bounces = 4; C.caustics_reflective = False; B = S.render.bake; B.use_pass_direct = B.use_pass_indirect = True; B.use_pass_color = False; B.margin = 6
def cuire_image(o, n):
    i = bpy.data.images.new("lm_" + o.name, n, n, float_buffer=True, alpha=False); i.colorspace_settings.name = "Non-Color"
    for m in o.data.materials: q = m.node_tree.nodes.new("ShaderNodeTexImage"); q.image = i; q.name = "cible"; m.node_tree.nodes.active = q; [setattr(x, "select", x == q) for x in m.node_tree.nodes]
    seul(o); o.data.uv_layers["LM"].active = True; o.data.uv_layers.active = o.data.uv_layers["LM"]; bpy.ops.object.bake(type="DIFFUSE", target="IMAGE_TEXTURES", use_clear=True, margin=6, uv_layer="LM"); a = np.empty(n * n * 4, np.float32); i.pixels.foreach_get(a); a = a.reshape(n, n, 4)[..., :3]
    for m in o.data.materials: m.node_tree.nodes.remove(m.node_tree.nodes["cible"])
    dire("lumière", o.name, n, a.mean(), a.max()); return a
def cuire_sommets(o):
    c = o.data.color_attributes.new("L", "FLOAT_COLOR", "CORNER"); o.data.color_attributes.active_color = c; seul(o); bpy.ops.object.bake(type="DIFFUSE", target="VERTEX_COLORS", use_clear=True); a = np.empty(len(o.data.loops) * 4, np.float32); o.data.color_attributes["L"].data.foreach_get("color", a); dire("sommets", o.name); return a.reshape(-1, 4)[:, :3]
for m in bpy.data.materials:
    if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0   # le métal n'a pas de lumière diffuse : on veut quand même son ombre
LM = cuire_image(grand, TAILLE); LS = cuire_image(osol, 512); VC = cuire_sommets(petit); np.savez(R + "/sortie/lumiere.npz", lm=LM, ls=LS)
# --- export
buf = bytearray(); liste = []
def bloc(a): 
    while len(buf) % 4: buf.append(0)
    d = len(buf); buf.extend(a.tobytes()); return d
def sortir(o, nom, lum=None, lmuv=False):
    me = o.data; me.calc_loop_triangles(); T_ = len(me.loop_triangles); nl = len(me.loops); tri = np.empty(T_ * 3, np.int32); me.loop_triangles.foreach_get("loops", tri); mt = np.empty(T_, np.int32); me.loop_triangles.foreach_get("material_index", mt)
    vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); no = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get("vector", no); no = no.reshape(-1, 3); uv = np.empty(nl * 2, np.float32); me.uv_layers["UVMap"].data.foreach_get("uv", uv); uv = uv.reshape(-1, 2)
    if lmuv: u2 = np.empty(nl * 2, np.float32); me.uv_layers["LM"].data.foreach_get("uv", u2); u2 = u2.reshape(-1, 2)
    if lum is not None: q = np.zeros((len(me.vertices), 3)); nb = np.zeros(len(me.vertices)); np.add.at(q, vi, lum); np.add.at(nb, vi, 1); lv = (q / nb[:, None])[vi]
    for k, mm in enumerate(me.materials):
        s = tri.reshape(-1, 3)[mt == k].ravel()
        if not len(s): continue
        p = co[vi[s]]; lo, hi = p.min(0), np.maximum(p.max(0) - p.min(0), 1e-6); pq = np.round((p - lo) / hi * 65535).astype(np.uint16); nq = np.round(np.clip(no[s], -1, 1) * 127).astype(np.int8); u = uv[s]; ulo = np.floor(u.min(0)) if nom[0] != "E" else np.zeros(2); uq = (u - ulo).astype(np.float32); cols = [pq.astype(np.int64), nq.astype(np.int64), np.round(uq * 2048).astype(np.int64)]
        if lmuv: lq = np.round(np.clip(u2[s], 0, 1) * 65535).astype(np.uint16); cols.append(lq.astype(np.int64))
        if lum is not None: vq = np.round(np.sqrt(np.clip(lv[s], 0, 8) / 8) * 255).astype(np.uint8); cols.append((vq // 2).astype(np.int64))
        _, ix, inv = np.unique(np.concatenate(cols, 1), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); nv = len(ix)
        ordre = np.full(nv, -1); r = np.unique(inv, return_index=True)[1]; rang = np.argsort(np.argsort(r)); inv = rang[inv]; ix = ix[np.argsort(r)]   # sommets rangés dans l'ordre d'usage
        e = {"n": nom, "m": mm.name.split(".")[0], "nv": nv, "ni": len(inv), "lo": [round(float(x), 6) for x in lo], "hi": [round(float(x), 6) for x in hi]}
        pad = np.zeros((nv, 1)); e["p"] = bloc(np.concatenate([pq[ix], pad], 1).astype(np.uint16)); e["no"] = bloc(np.concatenate([nq[ix], pad], 1).astype(np.int8)); e["uv"] = bloc(uq[ix].astype(np.float16)); e["ix"] = bloc(inv.astype(np.uint32 if nv > 65535 else np.uint16)); e["w"] = 4 if nv > 65535 else 2
        if lmuv: e["lm"] = bloc(lq[ix])
        if lum is not None: e["l"] = bloc(np.concatenate([vq[ix], pad], 1).astype(np.uint8))
        liste.append(e)
sortir(grand, "G", lmuv=True); sortir(petit, "P", lum=VC); sortir(osol, "SOL", lmuv=True)
for n, o in eti.items(): sortir(o, n)
for n, o in mob.items(): sortir(o, n)
rep = {k: [round(v, 6) for c in m.col for v in c] for k, m in REP.items()}
j = json.dumps({"mailles": liste, "reperes": rep, "sol": {"x0": X0, "lt": LT, "wl": WL, "mx": mx}}, separators=(",", ":")).encode()
while len(j) % 4: j += b" "
open(R + "/sortie/poste.bin", "wb").write(b"VP3D" + struct.pack("<I", len(j)) + j + buf); dire("export", len(buf) / 1e6, "Mo", sum(e["ni"] for e in liste) // 3, "triangles", sum(e["nv"] for e in liste), "sommets", len(liste), "mailles")
