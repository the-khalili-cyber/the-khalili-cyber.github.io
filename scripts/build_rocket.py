"""Build the 3D Timeline Rocket (.blend + .glb) in Blender 5.2 headless.

Run with:
  /Applications/Blender.app/Contents/MacOS/Blender --background --python scripts/build_rocket.py
"""

import math
from pathlib import Path
import bmesh
import bpy
from mathutils import Matrix, Vector

ROOT = Path(__file__).resolve().parents[1]
BLEND_OUT = ROOT / "blender" / "timeline-rocket.blend"
GLB_OUT = ROOT / "public" / "models" / "timeline-rocket.glb"

BLEND_OUT.parent.mkdir(parents=True, exist_ok=True)
GLB_OUT.parent.mkdir(parents=True, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_material(
    name,
    base_color=(0.9, 0.94, 0.98, 1.0),
    metallic=0.2,
    roughness=0.2,
    transmission=0.0,
    ior=1.46,
    emission=None,
):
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
        bsdf.inputs["Coat Roughness"].default_value = 0.04
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = emission
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = 2.5
    return mat


def set_smooth(obj):
    if obj.data.polygons:
        obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
    obj.data.update()


def create_lathe_mesh(name, profile, segments=48, cap_top=True, cap_bottom=True):
    """Revolve a list of (radius, z) points around the Blender +Z axis."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()

    rings = []
    for r, z in profile:
        ring = []
        for i in range(segments):
            theta = (i / segments) * math.tau
            ring.append(bm.verts.new((r * math.cos(theta), r * math.sin(theta), z)))
        rings.append(ring)

    bm.verts.ensure_lookup_table()
    for ri in range(len(rings) - 1):
        r0 = rings[ri]
        r1 = rings[ri + 1]
        for i in range(segments):
            inext = (i + 1) % segments
            bm.faces.new((r0[i], r0[inext], r1[inext], r1[i]))

    if cap_bottom and profile[0][0] > 1e-4:
        center = bm.verts.new((0.0, 0.0, profile[0][1]))
        r0 = rings[0]
        for i in range(segments):
            inext = (i + 1) % segments
            bm.faces.new((r0[inext], r0[i], center))

    if cap_top and profile[-1][0] > 1e-4:
        center = bm.verts.new((0.0, 0.0, profile[-1][1]))
        rl = rings[-1]
        for i in range(segments):
            inext = (i + 1) % segments
            bm.faces.new((rl[i], rl[inext], center))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    set_smooth(obj)
    return obj


def create_rocket_body_profile():
    """Smooth ogive nose cone -> sleek fuselage -> subtle tapered boat-tail."""
    pts = []
    # Boat-tail aft section (from z=-0.88 up to z=-0.48)
    aft_steps = 8
    for i in range(aft_steps + 1):
        t = i / aft_steps
        z = -0.88 + t * 0.40
        # Smooth cubic ease from r=0.25 to r=0.39
        s = t * t * (3.0 - 2.0 * t)
        r = 0.25 + (0.39 - 0.25) * s
        pts.append((r, z))

    # Main aerodynamic fuselage (z=-0.48 to z=0.40) with very slight swell
    mid_steps = 8
    for i in range(1, mid_steps + 1):
        t = i / mid_steps
        z = -0.48 + t * 0.88
        swell = math.sin(t * math.pi) * 0.025
        pts.append((0.39 + swell, z))

    # Ogive nose cone (z=0.40 to z=1.18), ending cleanly at nose cap seat
    nose_steps = 18
    for i in range(1, nose_steps + 1):
        t = i / nose_steps
        z = 0.40 + t * 0.78
        # Power-series/ogive taper for a sleek aerospace silhouette
        r = 0.39 * (1.0 - t ** 1.72) ** 0.56
        pts.append((max(r, 0.072), z))

    return pts


def create_nose_cap():
    """Precision metallic nose cone tip cap sitting cleanly on top of the hull."""
    pts = []
    steps = 12
    for i in range(steps + 1):
        t = i / steps
        # Matches hull top seam at z=1.14, r=0.095 -> rounded tip at z=1.32
        z = 1.13 + t * 0.19
        r = 0.096 * math.sqrt(max(0.0, 1.0 - t ** 2.15))
        if i == steps:
            r = 0.008
        pts.append((r, z))
    return create_lathe_mesh("RocketNoseCap", pts, segments=36, cap_top=True, cap_bottom=True)


def create_collar(name, z_center, radius, height=0.068, thickness=0.022):
    """Machined raised structural band around the fuselage."""
    h2 = height * 0.5
    chamfer = height * 0.22
    pts = [
        (radius - 0.015, z_center - h2),
        (radius + thickness * 0.65, z_center - h2 + chamfer * 0.4),
        (radius + thickness, z_center - h2 + chamfer),
        (radius + thickness, z_center + h2 - chamfer),
        (radius + thickness * 0.65, z_center + h2 - chamfer * 0.4),
        (radius - 0.015, z_center + h2),
    ]
    return create_lathe_mesh(name, pts, segments=48, cap_top=False, cap_bottom=False)


def create_swept_fin(name, angle_rad):
    """Sculpted aerodynamic swept delta fin with airfoil taper and beveled edges."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()

    # Define 4 cross-sectional stations along the fin span (X outward from center).
    # Each station has (x, z_leading, z_trailing, half_thickness_lead, half_thickness_mid, half_thickness_trail)
    stations = [
        (0.20, -0.10, -0.92, 0.032, 0.052, 0.020),   # deeply anchored inside hull
        (0.42, -0.32, -0.98, 0.024, 0.044, 0.016),   # emerges cleanly at boat-tail
        (0.68, -0.66, -1.07, 0.015, 0.028, 0.010),   # mid swept wing
        (0.84, -0.90, -1.16, 0.008, 0.013, 0.006),   # sleek fin tip
    ]

    rings = []
    for x, z_le, z_te, t_le, t_mid, t_te in stations:
        z_mid = z_le * 0.56 + z_te * 0.44
        # 6-point hexagonal airfoil cross-section
        profile_pts = [
            (x, 0.0, z_le + 0.01),
            (x, t_le, z_le - 0.03),
            (x, t_mid, z_mid),
            (x, t_te, z_te + 0.03),
            (x, 0.0, z_te),
            (x, -t_te, z_te + 0.03),
            (x, -t_mid, z_mid),
            (x, -t_le, z_le - 0.03),
        ]
        rings.append([bm.verts.new(p) for p in profile_pts])

    n = len(rings[0])
    for ri in range(len(rings) - 1):
        r0 = rings[ri]
        r1 = rings[ri + 1]
        for i in range(n):
            inext = (i + 1) % n
            bm.faces.new((r0[i], r0[inext], r1[inext], r1[i]))

    # Cap root and tip
    bm.faces.new(tuple(reversed(rings[0])))
    bm.faces.new(tuple(rings[-1]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.rotate(
        bm,
        verts=bm.verts,
        cent=(0.0, 0.0, 0.0),
        matrix=Matrix.Rotation(angle_rad, 3, "Z"),
    )

    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)

    # Subtle bevel for crisp light catch on fin edges
    bev = obj.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = 0.008
    bev.segments = 2
    bev.limit_method = "ANGLE"
    bev.angle_limit = math.radians(32)

    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=bev.name)
    set_smooth(obj)
    return obj


def create_viewport():
    """Circular beveled porthole bezel + convex liquid-glass dome facing -Y (Three.js +Z)."""
    z_pos = 0.20
    y_hull = -0.392

    # Outer metallic bezel (torus flattened slightly into a precision machined ring)
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.145,
        minor_radius=0.030,
        major_segments=40,
        minor_segments=16,
        location=(0.0, y_hull, z_pos),
        rotation=(math.radians(90), 0.0, 0.0),
    )
    frame = bpy.context.active_object
    frame.name = "RocketViewportFrame"
    frame.scale = (1.0, 1.0, 0.72)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    set_smooth(frame)

    # Inner dark backing plate just behind glass (merged as a recessed disc on RocketMetal)
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=32,
        radius=0.128,
        depth=0.05,
        location=(0.0, y_hull + 0.025, z_pos),
        rotation=(math.radians(90), 0.0, 0.0),
    )
    backing = bpy.context.active_object
    backing.name = "RocketViewportBacking"
    set_smooth(backing)

    # Convex liquid-glass dome
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=32,
        ring_count=16,
        radius=0.132,
        location=(0.0, y_hull + 0.008, z_pos),
    )
    glass = bpy.context.active_object
    glass.name = "RocketViewportGlass"
    glass.scale = (1.0, 0.56, 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    set_smooth(glass)

    return frame, backing, glass


def create_nozzle():
    """Flared rocket engine bell with thick lip and hollow inner throat."""
    profile = [
        # Outer bell from upper mount down to lip
        (0.245, -0.84),
        (0.225, -0.89),
        (0.205, -0.94),
        (0.232, -1.01),
        (0.265, -1.09),
        (0.276, -1.14),
        # Thick rounded rim lip curving inward
        (0.268, -1.16),
        (0.244, -1.16),
        (0.230, -1.14),
        # Inner bell wall back up into throat
        (0.215, -1.07),
        (0.180, -0.97),
        (0.130, -0.90),
    ]
    return create_lathe_mesh("RocketNozzle", profile, segments=44, cap_top=True, cap_bottom=False)


def create_flame():
    """Sculpted smooth teardrop plasma exhaust plume extending aft from the nozzle."""
    profile = []
    steps = 20
    z_top = -1.04
    z_bottom = -2.02
    for i in range(steps + 1):
        t = i / steps  # 0 at tip (bottom), 1 inside nozzle (top)
        z = z_bottom + t * (z_top - z_bottom)
        # Smooth organic teardrop peaking near the nozzle exit
        if t < 0.001:
            r = 0.004
        else:
            r = 0.215 * (t ** 0.72) * math.sin(min(1.0, t) * math.pi * 0.78) * 1.12
            if t > 0.85:
                # Tuck cleanly into engine throat
                u = (t - 0.85) / 0.15
                r = r * (1.0 - u) + 0.165 * u
        profile.append((max(r, 0.004), z))
    return create_lathe_mesh("RocketFlame", profile, segments=36, cap_top=True, cap_bottom=True)


def build_rocket():
    clear_scene()
    scene = bpy.context.scene

    hull_mat = make_material(
        "RocketHull",
        base_color=(0.91, 0.94, 0.97, 1.0),
        metallic=0.35,
        roughness=0.22,
    )
    metal_mat = make_material(
        "RocketMetal",
        base_color=(0.06, 0.10, 0.16, 1.0),
        metallic=0.92,
        roughness=0.15,
    )
    accent_mat = make_material(
        "RocketAccent",
        base_color=(0.08, 0.72, 0.65, 1.0),
        metallic=0.72,
        roughness=0.24,
    )
    glass_mat = make_material(
        "RocketGlass",
        base_color=(0.65, 0.95, 1.0, 1.0),
        metallic=0.02,
        roughness=0.05,
        transmission=0.90,
        ior=1.48,
    )
    flame_mat = make_material(
        "RocketFlameMat",
        base_color=(0.20, 0.90, 0.85, 1.0),
        metallic=0.0,
        roughness=0.2,
        emission=(0.18, 0.88, 0.92, 1.0),
    )

    root = bpy.data.objects.new("RocketRoot", None)
    scene.collection.objects.link(root)

    # 1. Fuselage + Ogive Nose
    body = create_lathe_mesh("RocketBody", create_rocket_body_profile(), segments=48)
    body.data.materials.append(hull_mat)
    body.parent = root

    # 2. Nose Cap & Structural Collars
    nose_cap = create_nose_cap()
    nose_cap.data.materials.append(metal_mat)
    nose_cap.parent = root

    collar_upper = create_collar("RocketCollar_Upper", z_center=0.45, radius=0.392, height=0.064, thickness=0.024)
    collar_upper.data.materials.append(metal_mat)
    collar_upper.parent = root

    collar_lower = create_collar("RocketCollar_Lower", z_center=-0.42, radius=0.398, height=0.058, thickness=0.022)
    collar_lower.data.materials.append(metal_mat)
    collar_lower.parent = root

    # 3. Three swept delta fins at 120° intervals
    # Offset by 90° so one fin points straight back (+Y Blender / -Z Three.js)
    # and two frame the silhouette cleanly from the front camera view.
    for idx in range(3):
        angle = math.radians(90 + idx * 120)
        fin = create_swept_fin(f"RocketFin_{idx}", angle)
        fin.data.materials.append(accent_mat)
        fin.parent = root

    # 4. Porthole bezel, dark backing, and convex liquid-glass dome
    frame, backing, glass = create_viewport()
    frame.data.materials.append(metal_mat)
    frame.parent = root
    backing.data.materials.append(metal_mat)
    backing.parent = root
    glass.data.materials.append(glass_mat)
    glass.parent = root

    # 5. Engine Bell Nozzle
    nozzle = create_nozzle()
    nozzle.data.materials.append(metal_mat)
    nozzle.parent = root

    # 6. Plasma Exhaust Plume
    flame = create_flame()
    flame.data.materials.append(flame_mat)
    flame.parent = root

    # Save editable Blender source
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))

    # Export optimized GLB for Three.js
    bpy.ops.export_scene.gltf(
        filepath=str(GLB_OUT),
        export_format="GLB",
        export_apply=True,
        export_yup=True,
        export_animations=False,
        export_materials="EXPORT",
    )
    print(f"SAVED_BLEND={BLEND_OUT}")
    print(f"SAVED_GLB={GLB_OUT} ({GLB_OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    build_rocket()
