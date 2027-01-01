"""Le hall en vraie 3D pour « Ma machine » : lumière cuite aux sommets, et lumière du sol en image."""
import os; RAC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys, os, struct, json, time; ECH = int(sys.argv[1]) if len(sys.argv) > 1 else 64
src = open(RAC + "/b3d/hall.py").read(); src = src[:src.index("c = bpy.data.cameras.new")].replace("for x0, x1, y0, y1 in ((-L, L, -2.6, -2.5), (-L, L, 3.2, 3.3), (-5.2, -5.1, -P, -2.6), (5.1, 5.2, 3.3, P)):", "for x0, x1, y0, y1 in ():").replace("vertices=12)", "vertices=8)"); exec(src)
import numpy as np, bmesh; from PIL import Image
t0 = time.time(); O = [o for o in bpy.data.objects if o.type == "MESH"]; sol = next(o for o in O if o.data.materials[0].name == "beton"); blanc_ = mat("blancmat", (.8, .8, .8), 1); sol.data.materials[0] = blanc_; R = [o for o in O if o != sol]
S.render.engine = "CYCLES"; C = S.cycles; C.device = "CPU"; C.max_bounces = 6; C.sample_clamp_indirect = 6; C.caustics_reflective = C.caustics_refractive = False; S.view_settings.view_transform = "Standard"
# lumière du sol, 30 x 26 m (« sanssol » : garde celle d'avant)
if "sanssol" not in sys.argv:
    c = bpy.data.cameras.new("c"); c.type = "ORTHO"; c.ortho_scale = 30; o = bpy.data.objects.new("c", c); S.collection.objects.link(o); o.location = (0, 0, .03); c.clip_start = .001; S.camera = o; C.samples = 128; C.use_denoising = True; W, H_ = 900, 780; S.render.resolution_x, S.render.resolution_y = W, H_; S.render.image_settings.file_format = "HDR"; S.render.filepath = RAC + "/sortie/sol.hdr"; bpy.ops.render.render(write_still=True)
    i = bpy.data.images.load(RAC + "/sortie/sol.hdr"); i.colorspace_settings.name = "Non-Color"; a = np.empty(W * H_ * 4, np.float32); i.pixels.foreach_get(a); a = a.reshape(H_, W, 4)[::-1, :, :3] / .8; Image.fromarray((np.clip(np.sqrt(a / 8), 0, 1) * 255).round().astype("uint8")).save(RAC + "/tex/sol.webp", quality=96, method=6); print("sol", a.mean(), "%.0f s" % (time.time() - t0), flush=True)
# tout le reste en un seul objet, faces trop grandes découpées
for o in bpy.data.objects: o.select_set(False)
for o in R: o.select_set(True)
bpy.context.view_layer.objects.active = R[0]
bpy.ops.object.convert(target="MESH"); bpy.ops.object.join(); hall = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); bm = bmesh.new(); bm.from_mesh(hall.data)
bm.faces.ensure_lookup_table(); dehors = [f for f in bm.faces if abs(f.calc_center_median().x) > 15.05 or abs(f.calc_center_median().y) > 13.05 or f.calc_center_median().z > 7.55 or (f.normal.z < -.9 and f.calc_center_median().z < .2)]; bmesh.ops.delete(bm, geom=dehors, context="FACES")
for k in range(7):
    e = [e for e in bm.edges if e.calc_length() > .9]
    if not e: break
    bmesh.ops.subdivide_edges(bm, edges=e, cuts=1, use_grid_fill=True)
bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(hall.data); bm.free(); me = hall.data; print("faces", len(me.polygons), "%.0f s" % (time.time() - t0), flush=True)
ca = me.color_attributes.new("lum", "FLOAT_COLOR", "CORNER"); me.color_attributes.active_color = ca; C.samples = ECH; C.use_denoising = False; S.render.bake.target = "VERTEX_COLORS"; S.render.bake.margin = 0
bpy.ops.object.bake(type="COMBINED", pass_filter={"DIRECT", "INDIRECT", "DIFFUSE", "EMIT"}, target="VERTEX_COLORS"); print("cuisson %.0f s" % (time.time() - t0), flush=True)
n = len(me.loops); col = np.empty(n * 4, np.float32); ca.data.foreach_get("color", col); col = col.reshape(n, 4)[:, :3]; co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); vi = np.empty(n, np.int32); me.loops.foreach_get("vertex_index", vi); no = np.empty(len(me.polygons) * 3, np.float32); me.polygons.foreach_get("normal", no); no = no.reshape(-1, 3)[np.repeat(np.arange(len(me.polygons)), 3)]; np.savez(RAC + "/sortie/hall_brut.npz", p=co[vi], c=col, n=no)
