# Renderar en springare och en löpare i svarvat trä, med genomskinlig bakgrund och mjuk skugga.
# Springarens huvud är en utsågad profil (från pjäsuppsättningen Chessnut av Alexis Luengas, Apache 2.0) på en svarvad fot.
import bpy, sys, math, json, os
from mathutils import Vector
argv = sys.argv[sys.argv.index('--') + 1:]
out, scale, samples = argv[0], float(argv[1]), int(argv[2])
kn = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'knight.json')))['knight']
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples; sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1200, 1100
sc.render.resolution_percentage = int(scale * 100)
sc.render.film_transparent = True
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.render.filepath = out
sc.render.threads_mode = 'FIXED'; sc.render.threads = 2
MM = 0.001

def wood(name, c1, c2, rough, coat):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); l.new(tc.outputs['Object'], mp.inputs['Vector'])
    mp.inputs['Scale'].default_value = (70, 70, 3)            # ådringen löper på höjden
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 5; nz.inputs['Detail'].default_value = 8; nz.inputs['Roughness'].default_value = 0.6
    l.new(mp.outputs['Vector'], nz.inputs['Vector'])
    ramp = n.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position = 0.3; ramp.color_ramp.elements[1].position = 0.75
    ramp.color_ramp.elements[0].color = c1; ramp.color_ramp.elements[1].color = c2
    l.new(nz.outputs['Fac'], ramp.inputs['Fac']); l.new(ramp.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    for k in ('Coat Weight', 'Clearcoat'):
        if k in b.inputs: b.inputs[k].default_value = coat
    for k in ('Coat Roughness', 'Clearcoat Roughness'):
        if k in b.inputs: b.inputs[k].default_value = 0.18
    return m

def lathe(name, profile, material, seg=96):
    verts, faces = [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r, z in profile: verts.append((r * MM * math.cos(a), r * MM * math.sin(a), z * MM))
    n = len(profile)
    for i in range(seg):
        j = (i + 1) % seg
        for k in range(n - 1): faces.append((i * n + k, j * n + k, j * n + k + 1, i * n + k + 1))
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    for p in me.polygons: p.use_smooth = True
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    w = o.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-6
    me.materials.append(material)
    return o

def profile_cut(name, pts, height, thick, material):
    ys = [p[1] for p in pts]; xs = [p[0] for p in pts]
    k = height / (max(ys) - min(ys))
    base = [x for x, y in pts if y > max(ys) - 1]; cx = (max(base) + min(base)) / 2
    verts = [((x - cx) * k, 0, (max(ys) - y) * k) for x, y in pts]
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], [list(range(len(verts)))]); me.update()
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    s = o.modifiers.new('solid', 'SOLIDIFY'); s.thickness = thick; s.offset = 0
    o.modifiers.new('tri', 'TRIANGULATE')
    bv = o.modifiers.new('bevel', 'BEVEL'); bv.width = 0.0018; bv.segments = 5; bv.limit_method = 'ANGLE'; bv.angle_limit = math.radians(60)
    try: bpy.ops.object.shade_auto_smooth(angle=math.radians(35))
    except Exception: bpy.ops.object.shade_smooth()
    o.select_set(False)
    me.materials.append(material)
    return o

ebony = wood('ebony', (0.006, 0.005, 0.004, 1), (0.022, 0.017, 0.013, 1), 0.36, 0.35)
box = wood('boxwood', (0.4, 0.26, 0.125, 1), (0.6, 0.43, 0.23, 1), 0.36, 0.45)

FOOT = [(0, 0), (20, 0), (20.6, 1.5), (20.6, 5), (19, 6.6), (17.2, 7.6), (16.6, 9), (17.4, 10.6), (16.2, 12.4), (13.6, 14.6)]
# löpare: fot, smalt skaft, krage, droppformat huvud och knopp
BISHOP = FOOT + [(10.4, 18), (8.2, 23), (6.9, 31), (6.3, 40), (6.6, 46.5), (9.6, 49.4), (10.8, 51.2), (9.6, 53), (7.2, 54.4), (7.6, 56.4),
                 (9.4, 60), (11.6, 66), (12.3, 72), (11.6, 78), (9.6, 84), (6.6, 90), (3.8, 94.4), (2.4, 96.2), (3.3, 97.8), (3.9, 99.8), (3.3, 101.8), (1.9, 103), (0, 103.4)]
KFOOT = FOOT + [(13.2, 17), (14.6, 19.5), (16.8, 21.5), (17.4, 23), (17.4, 24.5), (0, 24.5)]

b = lathe('bishop', BISHOP, ebony)
# snedskåran i löparens huvud
bpy.ops.mesh.primitive_cube_add(size=1, location=(0.004, 0, 0.083)); cut = bpy.context.object
cut.scale = (0.03, 0.05, 0.0022); cut.rotation_euler = (0, math.radians(-52), 0); cut.display_type = 'WIRE'; cut.hide_render = True
bo = b.modifiers.new('slot', 'BOOLEAN'); bo.object = cut; bo.operation = 'DIFFERENCE'
b.location = (0.019, 0.034, 0); b.rotation_euler = (0, 0, math.radians(35)); cut.parent = b

kf = lathe('knightfoot', KFOOT, ebony)
kh = profile_cut('knighthead', kn, 0.064, 0.016, ebony); kh.location = (0, 0, 0.0245); kh.parent = kf
kf.location = (-0.014, -0.004, 0); kf.rotation_euler = (0, 0, math.radians(26))

if 'noshadow' not in argv:
    bpy.ops.mesh.primitive_plane_add(size=4, location=(0, 0, 0)); bpy.context.object.is_shadow_catcher = True

def area(loc, size, energy, color=(1, 1, 1), look=(0, 0.02, 0.05)):
    bpy.ops.object.light_add(type='AREA', location=loc); L = bpy.context.object
    L.data.size = size; L.data.energy = energy; L.data.color = color
    L.rotation_euler = (Vector(look) - L.location).to_track_quat('-Z', 'Y').to_euler()
area((-0.5, -0.3, 0.55), 0.6, 5.5, (1.0, 0.96, 0.9))      # huvudljus snett uppifrån vänster
area((0.55, -0.45, 0.2), 0.9, 1.2)                        # utfyllnad
area((0.3, 0.45, 0.3), 0.5, 8, (1.0, 0.97, 0.93))        # kantljus bakifrån
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.95, 0.94, 0.92, 1); world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.1

bpy.ops.object.camera_add(location=(0.02, -0.5, 0.082)); cam = bpy.context.object; sc.camera = cam
cam.rotation_euler = (Vector((0.002, 0, 0.054)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.lens = 105
bpy.ops.render.render(write_still=True)
