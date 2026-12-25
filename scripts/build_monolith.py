"""Build the Organic Liquid Glass Nested Torus Knot (.blend + .glb) in Blender 5.2 headless.

Run with:
  /Applications/Blender.app/Contents/MacOS/Blender --background --python scripts/build_monolith.py
"""

import math
from pathlib import Path
import bmesh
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
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf is None:
        bsdf = mat.node_tree.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = base_color
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if "Transmission Weight" in bsdf.inputs:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if "IOR" in bsdf.inputs:
        bsdf.inputs["IOR"].default_value = ior
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 1.0
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = 0.03
    return mat


def torus_knot_point(t, p=2, q=3, scale=0.52):
    r = math.cos(q * t) + 2.0
    x = r * math.cos(p * t) * scale
    y = r * math.sin(p * t) * scale
    z = -math.sin(q * t) * scale * 1.15
    return Vector((x, y, z))


def create_torus_knot_mesh(name, p=2, q=3, scale=0.46, tube_r=0.22, u_segs=168, v_segs=24):
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()

    rings = []
    eps = 1e-4
    up_hint = Vector((0, 0, 1))

    for i in range(u_segs):
        t = (i / u_segs) * math.tau
        pos = torus_knot_point(t, p=p, q=q, scale=scale)
        nxt = torus_knot_point(t + eps, p=p, q=q, scale=scale)
        tangent = (nxt - pos).normalized()

        # Stable parallel-like frame
        ref = up_hint if abs(tangent.dot(up_hint)) < 0.92 else Vector((1, 0, 0))
        normal = tangent.cross(ref).normalized()
        binormal = tangent.cross(normal).normalized()

        ring = []
        for j in range(v_segs):
            phi = (j / v_segs) * math.tau
            offset = (normal * math.cos(phi) + binormal * math.sin(phi)) * tube_r
            ring.append(bm.verts.new(pos + offset))
        rings.append(ring)

    bm.verts.ensure_lookup_table()
    for i in range(u_segs):
        r0 = rings[i]
        r1 = rings[(i + 1) % u_segs]
        for j in range(v_segs):
            jn = (j + 1) % v_segs
            bm.faces.new((r0[j], r1[j], r1[jn], r0[jn]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    obj.data.update()
    return obj


def keyframe_bezier(obj):
    ad = obj.animation_data
    if not ad or not ad.action:
        return
    action = ad.action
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


def set_key(obj, frame, rot_deg=None, scale=None):
    if rot_deg is not None:
        obj.rotation_euler = Euler(tuple(math.radians(a) for a in rot_deg), "XYZ")
        obj.keyframe_insert(data_path="rotation_euler", frame=frame)
    if scale is not None:
        obj.scale = Vector(scale)
        obj.keyframe_insert(data_path="scale", frame=frame)


def build_sculpture():
    clear_scene()
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = 120
    scene.render.fps = 30

    glass_mat = make_material(
        "LiquidGlassShell",
        base_color=(0.82, 0.94, 1.0, 1.0),
        metallic=0.02,
        roughness=0.04,
        transmission=0.92,
        ior=1.48,
    )
    obsidian_mat = make_material(
        "MachinedMetal",
        base_color=(0.04, 0.08, 0.14, 1.0),
        metallic=0.90,
        roughness=0.14,
        transmission=0.0,
    )
    ring_mat = make_material(
        "AuroraRingMat",
        base_color=(0.20, 0.83, 0.65, 1.0),
        metallic=0.0,
        roughness=0.08,
        transmission=0.0,
    )

    root = bpy.data.objects.new("SculptureRoot", None)
    scene.collection.objects.link(root)

    # 1. Inner Iridescent Obsidian Chrome Torus Knot
    inner = create_torus_knot_mesh(
        "ObsidianCore",
        p=2,
        q=3,
        scale=0.45,
        tube_r=0.145,
        u_segs=160,
        v_segs=22,
    )
    inner.data.materials.append(obsidian_mat)
    inner.parent = root
    set_key(inner, 1, rot_deg=(0, 0, 0), scale=(1.0, 1.0, 1.0))
    set_key(inner, 60, rot_deg=(12, -24, 18), scale=(0.94, 0.94, 0.94))
    set_key(inner, 120, rot_deg=(0, 0, 0), scale=(1.0, 1.0, 1.0))
    keyframe_bezier(inner)

    # 2. Outer Organic Liquid Glass Torus Knot (refracts the obsidian heart inside)
    outer = create_torus_knot_mesh(
        "LiquidGlassKnot",
        p=2,
        q=3,
        scale=0.45,
        tube_r=0.255,
        u_segs=168,
        v_segs=24,
    )
    outer.data.materials.append(glass_mat)
    outer.parent = root
    set_key(outer, 1, rot_deg=(0, 0, 0), scale=(1.0, 1.0, 1.0))
    set_key(outer, 60, rot_deg=(-8, 22, -16), scale=(1.14, 1.14, 1.14))
    set_key(outer, 120, rot_deg=(0, 0, 0), scale=(1.0, 1.0, 1.0))
    keyframe_bezier(outer)

    # 3. Delicate orbital hairline filaments framing the knot
    orbit_specs = [
        ("OrbitRing_A", 1.72, 0.008, (64, 22, 8), (54, 118, 36), (64, 22, 8)),
        ("OrbitRing_B", 1.94, 0.006, (-52, -26, 20), (-40, -110, 48), (-52, -26, 20)),
    ]
    for name, major_r, minor_r, r1, r60, r120 in orbit_specs:
        bpy.ops.mesh.primitive_torus_add(
            major_radius=major_r,
            minor_radius=minor_r,
            major_segments=96,
            minor_segments=8,
            location=(0, 0, 0),
        )
        orb = bpy.context.active_object
        orb.name = name
        orb.data.materials.append(ring_mat)
        orb.data.polygons.foreach_set("use_smooth", [True] * len(orb.data.polygons))
        orb.data.update()
        orb.parent = root
        set_key(orb, 1, rot_deg=r1, scale=(1, 1, 1))
        set_key(orb, 60, rot_deg=r60, scale=(1.08, 1.08, 1.08))
        set_key(orb, 120, rot_deg=r120, scale=(1, 1, 1))
        keyframe_bezier(orb)

    # Save editable Blender source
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
    build_sculpture()
