"""Ce que « voient » les pièces posées sur la table : le poste lui-même et le hall. Rend les reflets crédibles."""
import os; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys; src = open(R + "/b3d/poste.py").read(); exec(src); S = bpy.context.scene; bpy.context.view_layer.update()
for o in bpy.data.objects:
    k = o.get("dyn")
    if k and k.startswith("D_piece"): o.hide_render = True
    elif k in REP: o.matrix_world = REP[k] @ o.matrix_world
w = bpy.data.worlds.new("w"); S.world = w; w.use_nodes = True; t = w.node_tree; im = t.nodes.new("ShaderNodeTexEnvironment"); im.image = bpy.data.images.load(R + "/sortie/hall_m.hdr"); t.links.new(im.outputs[0], t.nodes["Background"].inputs[0])
c = bpy.data.cameras.new("c"); c.type = "PANO"; c.panorama_type = "EQUIRECTANGULAR"; c.clip_start = .005; o = bpy.data.objects.new("c", c); S.collection.objects.link(o); o.location = (.30, -.13, 1.16); o.rotation_euler = (math.pi / 2, 0, 0); S.camera = o
S.render.engine = "CYCLES"; S.cycles.samples = 48; S.cycles.use_denoising = True; S.render.resolution_x, S.render.resolution_y = 1024, 512; S.render.image_settings.file_format = "HDR"; S.view_settings.view_transform = "Standard"; S.render.filepath = R + "/sortie/sonde.hdr"; bpy.ops.render.render(write_still=True)
