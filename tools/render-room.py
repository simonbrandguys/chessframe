# Renderar ett rum rakt framifrån: vägg, ekgolv, golvlist och en skänk. Produkten läggs på i webbläsaren.
# Bildens bredd motsvarar 200 cm vägg, höjden 235 cm (30 cm golv under vägglinjen).
import bpy, sys, math
from mathutils import Vector
argv = sys.argv[sys.argv.index('--') + 1:]
out, scale, samples = argv[0], float(argv[1]), int(argv[2])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.samples = samples
sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1200, 1410
sc.render.resolution_percentage = int(scale * 100)
sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = out
sc.render.threads_mode = 'FIXED'; sc.render.threads = 2
sc.view_settings.view_transform = 'Filmic' if 'Filmic' in [i.identifier for i in bpy.types.ColorManagedViewSettings.bl_rna.properties['view_transform'].enum_items] else 'AgX'
sc.view_settings.exposure = 0.0

def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']
def box(name, size, loc, material):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(material)
    return o
def bevel(o, w=0.003):
    b = o.modifiers.new('bevel', 'BEVEL'); b.width = w; b.segments = 3
    for p in o.data.polygons: p.use_smooth = False

# --- material
wallm, n, l, b = mat('wall')
b.inputs['Base Color'].default_value = (0.86, 0.855, 0.83, 1); b.inputs['Roughness'].default_value = 0.92
nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 420; nz.inputs['Detail'].default_value = 6
bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.035
l.new(nz.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])

def wood(name, c1, c2, rough, grain_scale, plank=None):
    m, n, l, b = mat(name)
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping')
    l.new(tc.outputs['Object'], mp.inputs['Vector'])
    mp.inputs['Scale'].default_value = grain_scale
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 6; nz.inputs['Detail'].default_value = 9; nz.inputs['Roughness'].default_value = 0.62
    l.new(mp.outputs['Vector'], nz.inputs['Vector'])
    ramp = n.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position = 0.32; ramp.color_ramp.elements[1].position = 0.72
    ramp.color_ramp.elements[0].color = c1; ramp.color_ramp.elements[1].color = c2
    l.new(nz.outputs['Fac'], ramp.inputs['Fac'])
    col = ramp.outputs['Color']
    if plank:
        br = n.new('ShaderNodeTexBrick'); br.offset = 0.37; br.inputs['Scale'].default_value = 1
        br.inputs['Brick Width'].default_value = plank[0]; br.inputs['Row Height'].default_value = plank[1]
        br.inputs['Mortar Size'].default_value = 0.0012; br.inputs['Mortar'].default_value = (0.05, 0.035, 0.02, 1)
        br.inputs['Color1'].default_value = (1, 1, 1, 1); br.inputs['Color2'].default_value = (0.78, 0.78, 0.78, 1)
        mb = n.new('ShaderNodeMapping'); mb.inputs['Location'].default_value = (40.3, 40.07, 0); l.new(tc.outputs['Object'], mb.inputs['Vector']); l.new(mb.outputs['Vector'], br.inputs['Vector'])
        mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'; mix.inputs['Factor'].default_value = 1
        l.new(col, mix.inputs['A']); l.new(br.outputs['Color'], mix.inputs['B']); col = mix.outputs['Result']
    l.new(col, b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.04
    l.new(nz.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m
# golvplankor löper mot kameran (y), ådringen sträcks längs plankan
floorm = wood('floor', (0.36, 0.23, 0.12, 1), (0.56, 0.4, 0.23, 1), 0.38, (0.5, 14, 14), plank=(1.9, 0.15))
walnut = wood('walnut', (0.10, 0.052, 0.026, 1), (0.22, 0.12, 0.06, 1), 0.42, (0.6, 24, 24))
paint, n, l, b = mat('paint'); b.inputs['Base Color'].default_value = (0.84, 0.835, 0.815, 1); b.inputs['Roughness'].default_value = 0.45
metal, n, l, b = mat('metal'); b.inputs['Base Color'].default_value = (0.03, 0.03, 0.03, 1); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = 0.4
ceram, n, l, b = mat('ceramic'); b.inputs['Base Color'].default_value = (0.78, 0.76, 0.71, 1); b.inputs['Roughness'].default_value = 0.55
def cloth(name, c):
    m, n, l, b = mat(name); b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = 0.8; return m

# --- rum
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 1.6), rotation=(math.radians(90), 0, 0)); w = bpy.context.object; w.scale = (8, 3.4, 1); bpy.ops.object.transform_apply(scale=True); w.data.materials.append(wallm)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -4, 0)); f = bpy.context.object; f.scale = (8, 8, 1); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); f.rotation_euler = (0, 0, math.radians(90)); f.data.materials.append(floorm)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, -4, 2.7), rotation=(math.radians(180), 0, 0)); c = bpy.context.object; c.scale = (8, 8, 1); c.data.materials.append(paint)
sk = box('skirting', (8, 0.014, 0.09), (0, -0.007, 0.045), paint); bevel(sk, 0.004)

# --- skänk: 140 bred, 50 hög, 40 djup, på 14 cm ben
body = box('body', (1.4, 0.4, 0.5), (0, -0.21, 0.39), walnut); bevel(body, 0.004)
for i in range(3):
    d = box('door%d' % i, (0.458, 0.016, 0.478), (-0.464 + i * 0.464, -0.418, 0.39), walnut); bevel(d, 0.002)
for x in (-0.62, 0.62):
    for y in (-0.06, -0.36):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.012, depth=0.14, location=(x, y, 0.07)); bpy.context.object.data.materials.append(metal)
# --- på skänken: vas och två böcker
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.085, location=(-0.47, -0.2, 0.735), segments=48, ring_count=24); v = bpy.context.object; v.scale = (1, 1, 1.15); bpy.ops.object.shade_smooth(); v.data.materials.append(ceram)
bpy.ops.mesh.primitive_cylinder_add(radius=0.032, depth=0.09, location=(-0.47, -0.2, 0.855), vertices=48); nk = bpy.context.object; bpy.ops.object.shade_smooth(); nk.data.materials.append(ceram)
bk = box('book1', (0.27, 0.2, 0.032), (0.42, -0.2, 0.656), cloth('c1', (0.09, 0.13, 0.11, 1))); bk.rotation_euler = (0, 0, math.radians(6)); bevel(bk, 0.002)
bk = box('book2', (0.24, 0.17, 0.026), (0.425, -0.205, 0.685), cloth('c2', (0.55, 0.5, 0.42, 1))); bk.rotation_euler = (0, 0, math.radians(-4)); bevel(bk, 0.002)

# --- ljus: stort fönsterljus snett från vänster, mjuk utfyllnad från rummet
bpy.ops.object.light_add(type='AREA', location=(-3.3, -2.6, 1.9)); L = bpy.context.object
L.data.shape = 'RECTANGLE'; L.data.size = 1.5; L.data.size_y = 2.0; L.data.energy = 350; L.data.color = (1.0, 0.96, 0.9)
L.rotation_euler = (Vector((0.4, 0, 1.2)) - L.location).to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.light_add(type='AREA', location=(1.5, -4.5, 2.4)); F = bpy.context.object
F.data.size = 4; F.data.energy = 45; F.data.color = (0.92, 0.95, 1.0)
F.rotation_euler = (Vector((0, 0, 1.0)) - F.location).to_track_quat('-Z', 'Y').to_euler()
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.9, 0.92, 0.95, 1); world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.12

# --- kamera: rakt mot väggen, förskjuten nedåt i bild så att lodräta linjer förblir lodräta
bpy.ops.object.camera_add(location=(0, -3.6, 1.2), rotation=(math.radians(90), 0, 0)); cam = bpy.context.object; sc.camera = cam
cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36; cam.data.lens = 36 / (2 * (1.0 / 3.6))
cam.data.shift_y = -(1.2 - 0.875) / 2.0
bpy.ops.render.render(write_still=True)
