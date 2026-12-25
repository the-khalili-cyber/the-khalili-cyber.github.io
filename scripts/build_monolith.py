"""Build the Liquid Glass Exploding Monolith (.blend + .glb) in Blender 5.2 headless.

Run with:
  /Applications/Blender.app/Contents/MacOS/Blender --background --python scripts/build_monolith.py
"""

import math
from pathlib import Path
import bpy
from mathutils import Euler, Vector

ROOT = Path(__file__).resolve().parents[1]
BLEND_OUT = ROOT / "blender" / "obsidian-monolith.blend"
GLB_OUT = ROOT / "public" / "models" / "obsidian-monolith.glb"

BLEND_OUT.parent.mkdir(parents=True, exist_ok=True)
GLB_OUT.parent.mkdir(parents=True, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_material(name, base_color=(0.8, 0.9, 1.0, 1.0), metallic=0.0, roughness=0.05, transmission=0.0, ior=1.46):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    if bsdf is None:
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if "IOR" in bsdf.inputs:
        bsdf.inputs["IOR"].default_value = ior
    if "Coat Weight" in bsdf.inputs and transmission > 0:
        bsdf.inputs["Coat Weight"].default_value = 1.0
    if "Coat Roughness" in bsdf.inputs and transmission > 0:
        bsdf.inputs["Coat Roughness"].default_value = 0.03
    return mat


def shade_smooth(obj):
    if obj.type != "MESH" or not obj.data.polygons:
        return
    obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    obj.data.update()


def add_bevel(obj, width=0.08, segments=4):
    mod = obj.modifiers.new(name="Bevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "NONE"
    return mod


def add_subsurf(obj, levels=1):
    mod = obj.modifiers.new(name="Subsurf", type="SUBSURF")
    mod.levels = levels
    mod.render_levels = levels
    return mod


def apply_modifiers(obj):
    bpy.context.view_layer.objects.active = obj
    for mod in list(obj.modifiers):
        bpy.ops.object.modifier_apply(modifier=mod.name)


def keyframe_bezier(obj):
    ad = obj.animation_data
    if not ad or not ad.action:
        return
    action = ad.action
    # Support both Blender 4.x action.fcurves and Blender 5.x slotted action layers
    fcurves = []
    if hasattr(action, "fcurves") and len(action.fcurves) > 0:
        fcurves.extend(action.fcurves)
    if hasattr(action, "layers"):
        for layer in action.layers:
            for strip in layer.strips:
                if hasattr(strip, "channelbags"):
                    for bag in strip.channelbags:
                        fcurves.extend(bag.fcurves)
    for fc in fcurves:
        for kp in fc.keyframe_points:
            kp.interpolation = "BEZIER"
            kp.handle_left_type = "AUTO_CLAMPED"
            kp.handle_right_type = "AUTO_CLAMPED"


def set_key(obj, frame, loc=None, rot_deg=None, scale=None):
    if loc is not None:
        obj.location = Vector(loc)
        obj.keyframe_insert(data_path="location", frame=frame)
    if rot_deg is not None:
        obj.rotation_euler = Euler(tuple(math.radians(a) for a in rot_deg), "XYZ")
        obj.keyframe_insert(data_path="rotation_euler", frame=frame)
    if scale is not None:
        obj.scale = Vector(scale)
        obj.keyframe_insert(data_path="scale", frame=frame)


def build_monolith():
    clear_scene()
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = 120
    scene.render.fps = 30

    glass_mat = make_material(
        "LiquidGlassShell",
        base_color=(0.76, 0.92, 0.98, 1.0),
        metallic=0.02,
        roughness=0.05,
        transmission=0.92,
        ior=1.46,
    )
    metal_mat = make_material(
        "MachinedMetal",
        base_color=(0.18, 0.23, 0.30, 1.0),
        metallic=0.94,
        roughness=0.16,
        transmission=0.0,
    )
    core_mat = make_material(
        "EnergyCoreMat",
        base_color=(0.13, 0.83, 0.93, 1.0),
        metallic=0.0,
        roughness=0.12,
        transmission=0.0,
    )
    ring_mat = make_material(
        "AuroraRingMat",
        base_color=(0.20, 0.83, 0.60, 1.0),
        metallic=0.0,
        roughness=0.10,
        transmission=0.0,
    )

    root = bpy.data.objects.new("MonolithRoot", None)
    scene.collection.objects.link(root)

    # 1. Inner faceted glowing energy core
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.42, location=(0, 0, 0))
    core = bpy.context.active_object
    core.name = "EnergyCore"
    core.data.materials.append(core_mat)
    shade_smooth(core)
    core.parent = root
    set_key(core, 1, loc=(0, 0, 0), rot_deg=(0, 0, 0), scale=(1.0, 1.0, 1.0))
    set_key(core, 60, loc=(0, 0, 0), rot_deg=(35, 180, 20), scale=(1.18, 1.18, 1.18))
    set_key(core, 120, loc=(0, 0, 0), rot_deg=(0, 360, 0), scale=(1.0, 1.0, 1.0))
    keyframe_bezier(core)

    # 2. Machined inner titanium gimbal rings (CoreFrame)
    frame_specs = [
        ("CoreFrame_Outer", 0.68, 0.036, (90, 0, 0), (15, 120, 30), (90, 360, 0)),
        ("CoreFrame_Inner", 0.56, 0.026, (0, 62, 18), (-45, -140, 48), (0, 62, 378)),
    ]
    for name, major_r, minor_r, r1, r60, r120 in frame_specs:
        bpy.ops.mesh.primitive_torus_add(
            major_radius=major_r,
            minor_radius=minor_r,
            major_segments=56,
            minor_segments=14,
            location=(0, 0, 0),
        )
        ring = bpy.context.active_object
        ring.name = name
        ring.data.materials.append(metal_mat)
        shade_smooth(ring)
        ring.parent = root
        set_key(ring, 1, rot_deg=r1, scale=(1, 1, 1))
        set_key(ring, 60, rot_deg=r60, scale=(1.16, 1.16, 1.16))
        set_key(ring, 120, rot_deg=r120, scale=(1, 1, 1))
        keyframe_bezier(ring)

    # 3. Four sculpted curved liquid-glass monolith plates
    plate_specs = [
        (
            "GlassPlate_Front",
            (0.96, 1.24, 0.16),
            (0, 0, 0.56),
            (0, 0, 0),
            (0.18, 0.14, 1.18),
            (-14, 18, 6),
            (0, 0, 0.58),
            (0, 0, 0),
        ),
        (
            "GlassPlate_Back",
            (0.96, 1.24, 0.16),
            (0, 0, -0.56),
            (0, 0, 0),
            (-0.18, -0.14, -1.18),
            (14, -18, -6),
            (0, 0, -0.58),
            (0, 0, 0),
        ),
        (
            "GlassPlate_Left",
            (0.15, 1.06, 0.88),
            (-0.66, 0, 0),
            (0, 0, 0),
            (-1.26, 0.12, 0.16),
            (8, -22, 16),
            (-0.68, 0, 0),
            (0, 0, 0),
        ),
        (
            "GlassPlate_Right",
            (0.15, 1.06, 0.88),
            (0.66, 0, 0),
            (0, 0, 0),
            (1.26, -0.12, -0.16),
            (-8, 22, -16),
            (0.68, 0, 0),
            (0, 0, 0),
        ),
    ]
    for name, dims, p1, r1, p60, r60, p120, r120 in plate_specs:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
        plate = bpy.context.active_object
        plate.name = name
        plate.scale = Vector(dims)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        add_bevel(plate, width=0.062, segments=3)
        apply_modifiers(plate)
        plate.data.materials.append(glass_mat)
        shade_smooth(plate)
        plate.parent = root
        set_key(plate, 1, loc=p1, rot_deg=r1)
        set_key(plate, 60, loc=p60, rot_deg=r60)
        set_key(plate, 120, loc=p120, rot_deg=r120)
        keyframe_bezier(plate)

    # 4. Four chamfered floating liquid-glass corner lenses (top/bottom caps)
    shard_specs = [
        ("GlassShard_0", (0.58, 0.14, 0.58), (0.34, 0.78, 0.28), (12, 18, 12), (0.78, 1.32, 0.62), (24, 48, 30)),
        ("GlassShard_1", (0.58, 0.14, 0.58), (-0.34, 0.78, -0.28), (-12, -18, 12), (-0.78, 1.32, -0.62), (-24, -48, 28)),
        ("GlassShard_2", (0.58, 0.14, 0.58), (0.34, -0.78, -0.28), (-12, 18, -12), (0.78, -1.32, -0.62), (-26, 44, -26)),
        ("GlassShard_3", (0.58, 0.14, 0.58), (-0.34, -0.78, 0.28), (12, -18, -12), (-0.78, -1.32, 0.62), (26, -44, -28)),
    ]
    for name, dims, p1, r1, p60, r60 in shard_specs:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0))
        shard = bpy.context.active_object
        shard.name = name
        shard.scale = Vector(dims)
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        add_bevel(shard, width=0.055, segments=3)
        apply_modifiers(shard)
        shard.data.materials.append(glass_mat)
        shade_smooth(shard)
        shard.parent = root
        set_key(shard, 1, loc=p1, rot_deg=r1)
        set_key(shard, 60, loc=p60, rot_deg=r60)
        set_key(shard, 120, loc=p1, rot_deg=(r1[0], r1[1] + 90, r1[2]))
        keyframe_bezier(shard)

    # 5. Thin luminous aurora orbital refraction rings
    orbit_specs = [
        ("OrbitRing_A", 1.48, 0.014, (64, 20, 8), (52, 110, 42), (64, 200, 8)),
        ("OrbitRing_B", 1.72, 0.010, (-52, -28, 22), (-36, -120, 56), (-52, -208, 22)),
    ]
    for name, major_r, minor_r, r1, r60, r120 in orbit_specs:
        bpy.ops.mesh.primitive_torus_add(
            major_radius=major_r,
            minor_radius=minor_r,
            major_segments=84,
            minor_segments=10,
            location=(0, 0, 0),
        )
        orb = bpy.context.active_object
        orb.name = name
        orb.data.materials.append(ring_mat)
        shade_smooth(orb)
        orb.parent = root
        set_key(orb, 1, rot_deg=r1, scale=(1, 1, 1))
        set_key(orb, 60, rot_deg=r60, scale=(1.12, 1.12, 1.12))
        set_key(orb, 120, rot_deg=r120, scale=(1, 1, 1))
        keyframe_bezier(orb)

    # Save editable .blend source
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))

    # Export optimized GLB for Three.js
    bpy.ops.export_scene.gltf(
        filepath=str(GLB_OUT),
        export_format="GLB",
        export_apply=True,
        export_yup=True,
        export_animations=True,
        export_materials="EXPORT",
    )
    print(f"SAVED_BLEND={BLEND_OUT}")
    print(f"SAVED_GLB={GLB_OUT} ({GLB_OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build_monolith()
