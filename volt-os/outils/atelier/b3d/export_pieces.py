"""Catalogue : ombre de contact aux sommets, export compact (pieces.bin) et vignettes. export_pieces.py [échantillons] [--vignettes] [nom…]"""
import sys, os, json, struct, time; R0 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ARGS = [a for a in sys.argv[1:] if a[0] != "-"]; ESS = int(ARGS[0]) if ARGS else 16; VIG = "--vignettes" in sys.argv; SEUL = set(ARGS[1:])
exec(open(R0 + "/b3d/pieces.py").read()); import numpy as np
S = bpy.context.scene; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); t0 = time.time()
G = {}
for o in list(bpy.data.objects):
    if o.get("pc"): G.setdefault(o["pc"], {}).setdefault("E_nom" if o.name.startswith("E_nom") and not o["dyn"] else ("E_nom@" + o["dyn"]) if o.name.startswith("E_nom") else ("E_val@" + o["dyn"]) if o.name.startswith("E_val") else o["dyn"], []).append(o)
def faire(o):
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); nl = len(me.loops); n = len(me.vertices); co = np.empty(n * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    if not o.get("etiq") and not o.get("uvok"):
        L = co * np.array(o.matrix_world.to_scale()); ext = L.max(0) - L.min(0); g = int(np.argmax(ext)); vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi); pn = np.empty(len(me.polygons) * 3, np.float32); me.polygons.foreach_get("normal", pn); lt = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_total", lt); dom = np.repeat(np.argmax(np.abs(pn.reshape(-1, 3)), 1), lt); Pq = L[vi]; uv = np.zeros((nl, 2), np.float32); h = (sum(map(ord, o.name)) % 97) / 97.
        for d in range(3): k = dom == d; ax = [a for a in range(3) if a != d]; ax.sort(key=lambda a: a != g); uv[k, 0], uv[k, 1] = Pq[k][:, ax[0]] + h, Pq[k][:, ax[1]] + h * .37
        l = me.uv_layers[0] if me.uv_layers else me.uv_layers.new(name="UVMap"); l.data.foreach_set("uv", uv.ravel())
    for l in list(me.uv_layers)[1:]: me.uv_layers.remove(l)
    me.uv_layers[0].name = "UVMap"; me.transform(o.matrix_world); return me
def joindre(nom, mes):
    obs = [bpy.data.objects.new(nom, m) for m in mes]; [S.collection.objects.link(o) for o in obs]; bpy.ops.object.select_all(action="DESELECT"); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    return bpy.context.view_layer.objects.active
J = {p: {n: joindre(p + "/" + n, [faire(o) for o in l]) for n, l in d.items()} for p, d in G.items()}
for d in G.values(): [bpy.data.objects.remove(o) for l in d.values() for o in l]
S.render.engine = "CYCLES"; C = S.cycles; C.samples = ESS; w = bpy.data.worlds.new("w"); S.world = w; w.light_settings.distance = .12; print("prêt %.0f s" % (time.time() - t0), flush=True)
REPOS = {"porte": {"vantail": T(0, 0, 0)}}
ROB = {"j1": T(0, 0, .200)}; ROB["j2"] = ROB["j1"] @ R(20, "Y"); ROB["j3"] = ROB["j2"] @ T(0, 0, .260) @ R(88, "Y"); ROB["j4"] = ROB["j3"]; ROB["j5"] = ROB["j4"] @ T(0, 0, .240) @ R(72, "Y"); ROB["j6"] = ROB["j5"]
COP = {("tapis", "pied"): [T(x, 0, 0) for x in (-.24, .24)], ("tapis", "gpied"): [T(x, 0, 0) for x in (-.24, .24)], ("rouleaux", "gpied"): [T(x, 0, 0) for x in (-.24, .24)], ("rouleaux", "pied"): [T(x, 0, 0) for x in (-.24, .24)], ("rouleaux", "rouleau"): [T(-.28 + .04 * i, 0, 0) for i in range(15)], ("plateau", "nid"): [R(60 * i, "Z") for i in range(6)], ("glissiere", "gout"): [T(0, 0, .055) @ R(18, "Y")], ("glissiere", "support"): [T(-.10, 0, 0)], ("guide", "pied"): [T(-.11, 0, 0), T(.11, 0, 0)], ("fincourse", "levier"): [T(-.006, -.0195, .100)], ("tournant", "bp"): [T(0, .004, .058) @ R(40, "Z")], ("arret", "bp"): [T(0, .004, .0585)], ("potentiometre", "bp"): [T(0, .004, .054)], ("barriere", "mg"): [T(0, -.25, 0)], ("barriere", "md"): [T(0, .25, 0)], ("barriere", ""): [T(0, -.25, 0)], ("barriere", "led"): [T(0, -.25, 0)], ("barriere", "E_nom"): [T(0, -.25, 0)], **{("robot", k): [m] for k, m in ROB.items()}}
CACHES = {"rayon", "marques"}
buf = bytearray(); cat = {}
def bloc(a):
    while len(buf) % 4: buf.append(0)
    d = len(buf); buf.extend(a.tobytes()); return d
for o in bpy.data.objects: o.hide_render = True
def cuire(o):
    me = o.data; c = me.color_attributes.new("L", "FLOAT_COLOR", "CORNER"); me.color_attributes.active_color = c; bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.bake(type="AO", target="VERTEX_COLORS", use_clear=True); a = np.empty(len(me.loops) * 4, np.float32); me.color_attributes["L"].data.foreach_get("color", a); return a.reshape(-1, 4)[:, :3]
def ecrire(o, lum):
    me = o.data; me.calc_loop_triangles(); nT = len(me.loop_triangles); nl = len(me.loops); tri = np.empty(nT * 3, np.int32); me.loop_triangles.foreach_get("loops", tri); mt = np.empty(nT, np.int32); me.loop_triangles.foreach_get("material_index", mt); vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); no = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get("vector", no); no = no.reshape(-1, 3); uv = np.empty(nl * 2, np.float32); me.uv_layers["UVMap"].data.foreach_get("uv", uv); uv = uv.reshape(-1, 2); r = []
    if lum is not None: q = np.zeros((len(me.vertices), 3)); nb = np.zeros(len(me.vertices)); np.add.at(q, vi, lum); np.add.at(nb, vi, 1); lv = (q / np.maximum(nb, 1)[:, None])[vi]
    for k, mm in enumerate(me.materials):
        s = tri.reshape(-1, 3)[mt == k].ravel()
        if not len(s): continue
        p = co[vi[s]]; lo, hi = p.min(0), np.maximum(p.max(0) - p.min(0), 1e-6); pq = np.round((p - lo) / hi * 65535).astype(np.uint16); nq = np.round(np.clip(no[s], -1, 1) * 127).astype(np.int8); uq = uv[s].astype(np.float32); cols = [pq.astype(np.int64), nq.astype(np.int64), np.round(uq * 4096).astype(np.int64)]
        if lum is not None: vq = np.round(np.clip(lv[s], 0, 1) * 255).astype(np.uint8); cols.append((vq[:, :1] // 3).astype(np.int64))
        _, ix, inv = np.unique(np.concatenate(cols, 1), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); nv = len(ix); f = np.unique(inv, return_index=True)[1]; rang = np.argsort(np.argsort(f)); inv = rang[inv]; ix = ix[np.argsort(f)]; pad = np.zeros((nv, 1)); e = {"m": mm.name.split(".")[0], "nv": nv, "ni": len(inv), "lo": [round(float(x), 6) for x in lo], "hi": [round(float(x), 6) for x in hi], "w": 2}; assert nv < 65536
        e["p"] = bloc(np.concatenate([pq[ix], pad], 1).astype(np.uint16)); e["no"] = bloc(np.concatenate([nq[ix], pad], 1).astype(np.int8)); e["uv"] = bloc(uq[ix].astype(np.float16)); e["ix"] = bloc(inv.astype(np.uint16))
        if lum is not None: e["l"] = bloc(vq[ix][:, :1].repeat(4, 1).astype(np.uint8))
        r.append(e)
    return r
if VIG:
    w.use_nodes = True; t = w.node_tree; im = t.nodes.new("ShaderNodeTexEnvironment"); im.image = bpy.data.images.load(R0 + "/sortie/hall_m.hdr"); t.links.new(im.outputs[0], t.nodes["Background"].inputs[0]); t.nodes["Background"].inputs[1].default_value = 1.1; cam = bpy.data.objects.new("c", bpy.data.cameras.new("c")); S.collection.objects.link(cam); S.camera = cam; cam.data.lens = 70; lamp = bpy.data.lights.new("l", "AREA"); lamp.energy = 14; lamp.size = .7; lo_ = bpy.data.objects.new("l", lamp); S.collection.objects.link(lo_); S.render.film_transparent = True; S.render.resolution_x, S.render.resolution_y = 264, 200; C.use_denoising = True; C.samples = 40; S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.render.image_settings.file_format = "PNG"; os.makedirs(R0 + "/sortie/vig", exist_ok=True); bpy.data.materials["teinte"].node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.02, .16, .42, 1)
    v = bpy.data.materials.get("verre"); v.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = .18
    for p, d in J.items():
        if SEUL and p not in SEUL or p == "marques": continue
        tmp = []
        for n, o in d.items():
            if n in CACHES: continue
            for M in COP.get((p, n.split("@")[0] if n in ("E_nom",) else n.split("@")[1] if "@" in n else n), [Mx()]): q = o.copy(); S.collection.objects.link(q); q.matrix_world = M; q.hide_render = False; tmp.append(q)
        bpy.context.view_layer.update(); pts = [q.matrix_world @ V(c) for q in tmp for c in q.bound_box]; a = V([min(x[i] for x in pts) for i in range(3)]); b = V([max(x[i] for x in pts) for i in range(3)]); c = (a + b) / 2; r = (b - a).length / 2; dr = V((.62, -1.0, .62)).normalized(); cam.location = c + dr * r * 5.5; cam.data.clip_start = .01; cam.rotation_euler = (-dr).to_track_quat("-Z", "Y").to_euler(); lo_.location = c + V((-.9, -.9, 1.7)).normalized() * r * 4.5; lo_.rotation_euler = (c - lo_.location).to_track_quat("-Z", "Y").to_euler(); lamp.size = r * 2; lamp.energy = 95 * r * r; S.render.filepath = f"{R0}/sortie/vig/{p}.png"; bpy.ops.render.render(write_still=True); [bpy.data.objects.remove(q) for q in tmp]; print("vignette", p, flush=True)
    sys.exit()
nt = 0
for p, d in J.items():
    if SEUL and p not in SEUL: continue
    cat[p] = {}
    for n, o in d.items():
        for M in COP.get((p, n), [Mx()])[:1]: o.matrix_world = M
        o.hide_render = False
    for n, o in d.items(): plat = n.startswith("E_") or n in ("ecran", "rayon"); cat[p][n] = ecrire(o, None if plat else cuire(o)); nt += sum(e["ni"] for e in cat[p][n]) // 3
    for o in d.values(): o.hide_render = True; o.matrix_world = Mx()
    print(p, {n: sum(e["ni"] for e in l) // 3 for n, l in cat[p].items()}, "%.0f s" % (time.time() - t0), flush=True)
j = json.dumps(cat, separators=(",", ":")).encode()
while len(j) % 4: j += b" "
open(R0 + "/sortie/pieces.bin", "wb").write(b"VPC1" + struct.pack("<I", len(j)) + j + buf); print("export", round(len(buf) / 1e6, 2), "Mo", nt, "triangles", len(cat), "pièces")
