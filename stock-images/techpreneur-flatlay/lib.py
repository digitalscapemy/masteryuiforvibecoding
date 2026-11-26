"""Pustaka flatlay Blender: bahan, geometri, teks, prop, latar, cahaya, susun atur.

Semua prop dibina dengan kod (tiada model / gambar AI). Unit = meter, permukaan meja z = 0,
kamera pandang lurus ke bawah.
"""
import bpy, bmesh, math, os, random
from mathutils import Vector

EXPOSURE = 0.0
TARGET_E = 0.9
try:
    import json as _json
    _meas = _json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "light_meas.json")))
    GAIN = {k: TARGET_E / v for k, v in _meas.items()}
except Exception:
    GAIN = {}

# ======================================================================
# font (semua OFL / Apache, selamat untuk jualan stok)
# ======================================================================
FONT_DIRS = ["C:/Windows/Fonts", os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\Windows\Fonts")]
FONT_FILES = {
    "poppins_b": "Poppins-Bold.ttf", "poppins_sb": "Poppins-SemiBold.ttf",
    "poppins_xb": "Poppins-ExtraBold.ttf", "poppins_l": "Poppins-Light.ttf",
    "mont_xb": "Montserrat-ExtraBold.ttf", "mont_b": "Montserrat-Bold.ttf",
    "mont_bl": "Montserrat-Black.ttf", "mont_m": "Montserrat-Medium.ttf",
    "inter_b": "Inter-Bold-slnt=0.ttf", "inter": "Inter-Regular.ttf", "inter_sb": "Inter-SemiBold.ttf",
    "roboto_b": "Roboto-Bold.ttf", "roboto_bl": "Roboto-Black.ttf", "roboto": "Roboto-Regular.ttf",
    "kalam": "Kalam-Bold.ttf", "kalam_r": "Kalam-Regular.ttf",
    "bebas": "BebasNeue-Regular.ttf", "anton": "Anton.ttf",
    "mono": "CascadiaMono-SemiBold.ttf", "mono_b": "CascadiaMono-Bold.ttf",
    "rubik_b": "Rubik-Bold.ttf", "rubik": "Rubik-Regular.ttf",
}
_FONTS = {}


def font(key):
    if key in _FONTS:
        return _FONTS[key]
    fn = FONT_FILES[key]
    for d in FONT_DIRS:
        p = os.path.join(d, fn)
        if os.path.exists(p):
            _FONTS[key] = bpy.data.fonts.load(p, check_existing=True)
            return _FONTS[key]
    raise FileNotFoundError(fn)


# ======================================================================
# warna
# ======================================================================
def hexc(h, a=1.0):
    h = h.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin(r), lin(g), lin(b), a)


def jit(c, rng, amt=0.06):
    k = 1 + rng.uniform(-amt, amt)
    return (min(c[0] * k, 1), min(c[1] * k, 1), min(c[2] * k, 1), 1)


# ======================================================================
# bahan
# ======================================================================
_MATS = {}


def _new_mat(name):
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (600, 0)
    return m, nt, out


def _bump(nt, b, kind, scale, strength):
    tc = nt.nodes.new("ShaderNodeTexCoord")
    if kind == "noise":
        t = nt.nodes.new("ShaderNodeTexNoise")
        t.inputs["Scale"].default_value = scale
        t.inputs["Detail"].default_value = 8
    else:
        t = nt.nodes.new("ShaderNodeTexVoronoi")
        t.inputs["Scale"].default_value = scale
    nt.links.new(tc.outputs["Object"], t.inputs["Vector"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = strength
    bp.inputs["Distance"].default_value = 0.002
    nt.links.new(t.outputs[0] if kind != "noise" else t.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])


def mat(color, rough=0.5, metal=0.0, coat=0.0, trans=0.0, bump=None, sss=0.0, name="m", alpha=1.0):
    key = ("p", tuple(round(c, 4) for c in color), rough, metal, coat, trans, bump, sss, alpha)
    if key in _MATS:
        return _MATS[key]
    m, nt, out = _new_mat(name)
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    b.inputs["Base Color"].default_value = color
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if coat:
        b.inputs["Coat Weight"].default_value = coat
        b.inputs["Coat Roughness"].default_value = 0.08
    if trans:
        b.inputs["Transmission Weight"].default_value = trans
        b.inputs["IOR"].default_value = 1.45
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
    if bump:
        _bump(nt, b, *bump)
    nt.links.new(b.outputs[0], out.inputs["Surface"])
    _MATS[key] = m
    return m


def emat(color, strength=1.2):
    key = ("e", tuple(round(c, 4) for c in color), strength)
    if key in _MATS:
        return _MATS[key]
    m, nt, out = _new_mat("screen")
    e = nt.nodes.new("ShaderNodeEmission")
    e.inputs["Color"].default_value = color
    e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs[0], out.inputs["Surface"])
    _MATS[key] = m
    return m


def glass(tint=(1, 1, 1, 1), rough=0.02):
    return mat(tint, rough=rough, trans=1.0, name="glass")


def _ramp_mat(name, kind, c1, c2, scale, rough=0.6, extra=None):
    key = ("r", name, kind, tuple(c1), tuple(c2), scale, rough, tuple(tuple(e) for e in extra) if extra else None)
    if key in _MATS:
        return _MATS[key]
    m, nt, out = _new_mat(name)
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    b.inputs["Roughness"].default_value = rough
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = c1
    ramp.color_ramp.elements[1].color = c2
    if kind == "wood":
        mp.inputs["Scale"].default_value = (1, 22, 1)
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale * 0.4
        n.inputs["Detail"].default_value = 10
        n.inputs["Distortion"].default_value = 0.6
        w = nt.nodes.new("ShaderNodeTexWave")
        w.wave_type = "RINGS"
        w.inputs["Scale"].default_value = scale * 0.25
        w.inputs["Distortion"].default_value = 12
        w.inputs["Detail"].default_value = 4
        w.inputs["Detail Scale"].default_value = 2
        nt.links.new(mp.outputs[0], n.inputs["Vector"])
        nt.links.new(mp.outputs[0], w.inputs["Vector"])
        mx = nt.nodes.new("ShaderNodeMath")
        mx.operation = "MULTIPLY_ADD"
        mx.inputs[1].default_value = 0.45
        nt.links.new(n.outputs["Fac"], mx.inputs[0])
        nt.links.new(w.outputs["Fac"], mx.inputs[2])
        ramp.color_ramp.elements[0].position = 0.3
        ramp.color_ramp.elements[1].position = 0.85
        nt.links.new(mx.outputs[0], ramp.inputs["Fac"])
        bp = nt.nodes.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = 0.08
        nt.links.new(mx.outputs[0], bp.inputs["Height"])
        nt.links.new(bp.outputs[0], b.inputs["Normal"])
    elif kind == "marble":
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = 12
        n.inputs["Distortion"].default_value = 4
        nt.links.new(mp.outputs[0], n.inputs["Vector"])
        w = nt.nodes.new("ShaderNodeTexWave")
        w.inputs["Scale"].default_value = scale * 0.5
        w.inputs["Distortion"].default_value = 14
        w.inputs["Detail"].default_value = 6
        nt.links.new(n.outputs["Color"], w.inputs["Vector"])
        ramp.color_ramp.elements[0].position = 0.0
        ramp.color_ramp.elements[1].position = 0.06
        el = ramp.color_ramp.elements.new(0.07)
        el.color = c1
        ramp.color_ramp.elements[0].color = c2
        ramp.color_ramp.elements[1].color = c1
        nt.links.new(w.outputs["Fac"], ramp.inputs["Fac"])
    elif kind == "terrazzo":
        v = nt.nodes.new("ShaderNodeTexVoronoi")
        v.inputs["Scale"].default_value = scale
        v.inputs["Randomness"].default_value = 1
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = scale * 1.5
        nt.links.new(mp.outputs[0], nz.inputs["Vector"])
        dist = nt.nodes.new("ShaderNodeMix")
        dist.data_type = "VECTOR"
        dist.inputs[0].default_value = 0.012 * 55 / scale
        nt.links.new(mp.outputs[0], dist.inputs[4])
        nt.links.new(nz.outputs["Color"], dist.inputs[5])
        nt.links.new(dist.outputs[1], v.inputs["Vector"])
        chips = extra or [(0.8, 0.3, 0.2, 1), (0.2, 0.3, 0.6, 1), (0.9, 0.8, 0.5, 1)]
        # warna cip ikut sel
        ramp2 = nt.nodes.new("ShaderNodeValToRGB")
        ramp2.color_ramp.interpolation = "CONSTANT"
        ramp2.color_ramp.elements[0].color = c1
        ramp2.color_ramp.elements[1].position = 0.7
        ramp2.color_ramp.elements[1].color = chips[0]
        for i, cc in enumerate(chips[1:]):
            e = ramp2.color_ramp.elements.new(0.8 + 0.1 * i)
            e.color = cc
        sep = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(v.outputs["Color"], sep.inputs[0])
        nt.links.new(sep.outputs[0], ramp2.inputs["Fac"])
        th = nt.nodes.new("ShaderNodeMath")
        th.operation = "LESS_THAN"
        th.inputs[1].default_value = 0.33
        nt.links.new(v.outputs["Distance"], th.inputs[0])
        mix = nt.nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        nt.links.new(th.outputs[0], mix.inputs[0])
        mix.inputs[6].default_value = c1
        nt.links.new(ramp2.outputs["Color"], mix.inputs[7])
        nt.links.new(mix.outputs[2], b.inputs["Base Color"])
        nt.links.new(b.outputs[0], out.inputs["Surface"])
        _MATS[key] = m
        return m
    else:  # concrete / paper / linen / felt / cork: noise halus
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = 10
        nt.links.new(mp.outputs[0], n.inputs["Vector"])
        ramp.color_ramp.elements[0].position = 0.3
        ramp.color_ramp.elements[1].position = 0.7
        nt.links.new(n.outputs["Fac"], ramp.inputs["Fac"])
        src = n.outputs["Fac"]
        if kind == "linen":
            w = nt.nodes.new("ShaderNodeTexWave")
            w.inputs["Scale"].default_value = 900
            w.bands_direction = "DIAGONAL"
            nt.links.new(mp.outputs[0], w.inputs["Vector"])
            src = w.outputs["Fac"]
        bp = nt.nodes.new("ShaderNodeBump")
        bp.inputs["Strength"].default_value = {"concrete": 0.25, "paper": 0.04, "linen": 0.12,
                                               "felt": 0.35, "cork": 0.5}.get(kind, 0.1)
        bp.inputs["Distance"].default_value = 0.001
        if kind in ("felt", "cork"):
            n2 = nt.nodes.new("ShaderNodeTexNoise")
            n2.inputs["Scale"].default_value = 1400 if kind == "felt" else 600
            nt.links.new(mp.outputs[0], n2.inputs["Vector"])
            src = n2.outputs["Fac"]
        nt.links.new(src, bp.inputs["Height"])
        nt.links.new(bp.outputs[0], b.inputs["Normal"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(b.outputs[0], out.inputs["Surface"])
    _MATS[key] = m
    return m


def wood(tone="light"):
    c = {"light": ("#d6b48c", "#c09468"), "dark": ("#5e3d24", "#452c19"),
         "honey": ("#d9a861", "#bb8546"), "white": ("#ece3d6", "#dccfbd")}[tone]
    return _ramp_mat("wood", "wood", hexc(c[0]), hexc(c[1]), 6, 0.55)


def lined_paper(paper, line):
    key = ("lined", tuple(paper), tuple(line))
    if key in _MATS:
        return _MATS[key]
    m, nt, out = _new_mat("lined")
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    b.inputs["Roughness"].default_value = 0.9
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs[0])
    mul = nt.nodes.new("ShaderNodeMath")
    mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = 1 / 0.008
    nt.links.new(sep.outputs[1], mul.inputs[0])
    fr = nt.nodes.new("ShaderNodeMath")
    fr.operation = "FRACT"
    nt.links.new(mul.outputs[0], fr.inputs[0])
    lt = nt.nodes.new("ShaderNodeMath")
    lt.operation = "LESS_THAN"
    lt.inputs[1].default_value = 0.08
    nt.links.new(fr.outputs[0], lt.inputs[0])
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    nt.links.new(lt.outputs[0], mix.inputs[0])
    mix.inputs[6].default_value = paper
    mix.inputs[7].default_value = line
    nt.links.new(mix.outputs[2], b.inputs["Base Color"])
    nt.links.new(b.outputs[0], out.inputs["Surface"])
    _MATS[key] = m
    return m


def gradient_mat(c_center, c_edge, rough=0.3):
    """warna jejari (untuk kopi / crema)."""
    key = ("grad", tuple(c_center), tuple(c_edge))
    if key in _MATS:
        return _MATS[key]
    m, nt, out = _new_mat("grad")
    b = nt.nodes.new("ShaderNodeBsdfPrincipled")
    b.inputs["Roughness"].default_value = rough
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (22, 22, 22)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    g = nt.nodes.new("ShaderNodeTexGradient")
    g.gradient_type = "SPHERICAL"
    nt.links.new(mp.outputs[0], g.inputs["Vector"])
    r = nt.nodes.new("ShaderNodeValToRGB")
    r.color_ramp.elements[0].color = c_edge
    r.color_ramp.elements[1].color = c_center
    r.color_ramp.elements[1].position = 0.6
    nt.links.new(g.outputs["Fac"], r.inputs["Fac"])
    nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    nt.links.new(b.outputs[0], out.inputs["Surface"])
    _MATS[key] = m
    return m


# ======================================================================
# geometri
# ======================================================================
def _smooth_sides(bm, lim=0.7):
    bm.normal_update()
    for f in bm.faces:
        f.smooth = abs(f.normal.z) < lim


def bm_box(w, d, h):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h + h / 2))
    return bm


def bm_rrect(w, d, h, r, seg=8):
    """slab segi empat bucu bulat (dalam pelan), bawah z=0."""
    r = min(r, w / 2 - 1e-5, d / 2 - 1e-5)
    pts = []
    for cx, cy, a0 in ((w / 2 - r, d / 2 - r, 0), (-w / 2 + r, d / 2 - r, 90),
                       (-w / 2 + r, -d / 2 + r, 180), (w / 2 - r, -d / 2 + r, 270)):
        for i in range(seg + 1):
            a = math.radians(a0 + 90 * i / seg)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return bm_prism(pts, h)


def bm_prism(pts, h):
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, 0)) for x, y in pts]
    f = bm.faces.new(vs)
    bm.normal_update()
    if f.normal.z > 0:
        f.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    for v in [e for e in ext["geom"] if isinstance(e, bmesh.types.BMVert)]:
        v.co.z += h
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bm_cyl(r, h, seg=64, r2=None, open_top=False):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=seg, radius1=r,
                          radius2=r if r2 is None else r2, depth=h)
    for v in bm.verts:
        v.co.z += h / 2
    if open_top:
        bm.normal_update()
        top = [f for f in bm.faces if f.normal.z > 0.9]
        bmesh.ops.delete(bm, geom=top, context="FACES_ONLY")
    _smooth_sides(bm)
    return bm


def bm_sphere(r, u=48, v=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=r)
    for f in bm.faces:
        f.smooth = True
    return bm


def bm_torus(R, r, seg=64, rseg=14, arc=2 * math.pi):
    bm = bmesh.new()
    closed = arc >= 2 * math.pi - 1e-6
    n = seg if closed else seg + 1
    rings = []
    for i in range(n):
        a = arc * i / seg
        ring = []
        for j in range(rseg):
            b = 2 * math.pi * j / rseg
            rr = R + r * math.cos(b)
            ring.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), r * math.sin(b))))
        rings.append(ring)
    for i in range(seg):
        r1, r2 = rings[i], rings[(i + 1) % n]
        for j in range(rseg):
            f = bm.faces.new((r1[j], r2[j], r2[(j + 1) % rseg], r1[(j + 1) % rseg]))
            f.smooth = True
    if not closed:
        bm.faces.new(rings[0])
        bm.faces.new(list(reversed(rings[-1])))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm


def bm_poly(pts, z=0.0):
    """muka rata (contoh carta) pada ketinggian z, menghadap atas."""
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, z)) for x, y in pts]
    f = bm.faces.new(vs)
    bm.normal_update()
    if f.normal.z < 0:
        f.normal_flip()
    return bm


def coll():
    return bpy.context.scene.collection


def ob(name, bm, m, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), bevel=0.0,
       seg=3, solidify=0.0):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    coll().objects.link(o)
    if m:
        me.materials.append(m)
        if m.name.startswith("glass"):
            o.visible_shadow = False  # tanpa caustics, kaca akan jadi hitam
    if solidify:
        s = o.modifiers.new("sol", "SOLIDIFY")
        s.thickness = solidify
        s.offset = -1
    if bevel:
        b = o.modifiers.new("bev", "BEVEL")
        b.width = bevel
        b.segments = seg
        b.limit_method = "ANGLE"
        b.angle_limit = math.radians(40)
    o.parent = parent
    o.location = loc
    o.rotation_euler = rot
    o.scale = scale
    return o


def group(name, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    coll().objects.link(e)
    e.parent = parent
    e.location = loc
    e.rotation_euler = rot
    return e


def text(body, fkey, size, m, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), extrude=0.0,
         align="CENTER", valign="CENTER", spacing=1.0, line=1.0, bevel=0.0, width=None):
    cu = bpy.data.curves.new("txt", "FONT")
    cu.body = body
    cu.font = font(fkey)
    cu.size = size
    cu.extrude = extrude
    cu.bevel_depth = bevel
    cu.align_x = align
    cu.align_y = valign
    cu.space_character = spacing
    cu.space_line = line
    o = bpy.data.objects.new("txt", cu)
    coll().objects.link(o)
    o.data.materials.append(m)
    o.parent = parent
    o.location = (loc[0], loc[1], loc[2] + extrude)
    o.rotation_euler = rot
    if width:
        fit_text(o, width)
    return o


def fit_text(o, width, height=None):
    bpy.context.view_layer.update()
    d = o.dimensions
    k = 1.0
    if d.x > 0:
        k = width / d.x
    if height and d.y > 0:
        k = min(k, height / d.y)
    o.data.size *= k
    bpy.context.view_layer.update()
    return o


# ======================================================================
# skrin (UI rekaan sendiri, tiada jenama)
# ======================================================================
def _plane(parent, w, h, x, y, z, m, r=0.0):
    bm = bm_rrect(w, h, 0.00001, r, seg=4) if r else bm_box(w, h, 0.00001)
    return ob("ui", bm, m, parent, (x, y, z))


def ui(parent, w, h, P, kind, rng, label=None, rr=0.0):
    """lukis UI dalam kawasan w x h berpusat di parent, menghadap +z."""
    dark = P.get("screen_dark", True)
    bgc = hexc("#11151c") if dark else hexc("#f4f5f7")
    fg = hexc("#e9edf2") if dark else hexc("#1b2330")
    sub = hexc("#5d6878") if dark else hexc("#aab2bf")
    card = hexc("#1b212b") if dark else hexc("#ffffff")
    a1, a2, a3 = P["a1"], P["a2"], P["a3"]
    S = 1.25
    z = 0.0
    def L():
        nonlocal z
        z += 0.00006
        return z
    _plane(parent, w, h, 0, 0, L(), emat(bgc, S), rr)
    def txt(s, k, size, x, y, c=fg, align="LEFT"):
        return text(s, k, size, emat(c, S), parent, (x, y, L()), align=align)
    pad = min(w, h) * 0.07
    if kind == "dashboard":
        _plane(parent, w, h * 0.09, 0, h / 2 - h * 0.045, L(), emat(card, S))
        txt("Overview", "inter_b", h * 0.045, -w / 2 + pad, h / 2 - h * 0.045)
        vals = ["+128%", "$42.7K", "3,910"] if not label else [label, "+64%", "12.4K"]
        cw = (w - pad * 4) / 3
        for i in range(3):
            cx = -w / 2 + pad + cw / 2 + i * (cw + pad)
            cy = h / 2 - h * 0.22
            _plane(parent, cw, h * 0.18, cx, cy, L(), emat(card, S), h * 0.02)
            txt(vals[i], "poppins_b", h * 0.06, cx - cw / 2 + pad * 0.6, cy - h * 0.015, (a1, a2, a3)[i])
            _plane(parent, cw * 0.45, h * 0.012, cx - cw / 2 + pad * 0.6 + cw * 0.225, cy + h * 0.05, L(), emat(sub, S))
        # carta bar
        bx0, by0 = -w / 2 + pad, -h / 2 + pad
        bw, bh = w * 0.5, h * 0.42
        _plane(parent, bw + pad, bh + pad, bx0 + bw / 2, by0 + bh / 2, L(), emat(card, S), h * 0.02)
        n = 9
        for i in range(n):
            v = 0.25 + 0.7 * (i / (n - 1)) ** 1.3 + rng.uniform(-0.08, 0.08)
            bwid = bw / n * 0.6
            _plane(parent, bwid, bh * 0.85 * v, bx0 + (i + 0.5) * bw / n, by0 + bh * 0.85 * v / 2 + pad * 0.3,
                   L(), emat(a1 if i == n - 1 else sub, S))
        # carta garis
        lx0 = bx0 + bw + pad * 1.6
        lw = w / 2 - pad - lx0
        _plane(parent, lw + pad, bh + pad, lx0 + lw / 2, by0 + bh / 2, L(), emat(card, S), h * 0.02)
        line_chart(parent, lx0, by0 + pad * 0.3, lw, bh * 0.8, L(), a2, S, rng)
    elif kind == "code":
        lines = [("def ", a2), ("launch", a1), ("(idea):", fg)]
        rows = [
            [("def ", a2), ("launch", a1), ("(idea):", fg)],
            [("    mvp = ", fg), ("build", a1), ("(idea)", fg)],
            [("    users = ", fg), ("test", a1), ("(mvp)", fg)],
            [("    if ", a2), ("users.love():", fg)],
            [("        return ", a2), ("scale", a3), ("(mvp)", fg)],
            [("    return ", a2), ("iterate", a3), ("(idea)", fg)],
            [("", fg)],
            [("# ", sub), (label or "ship it today", sub)],
        ]
        _plane(parent, w, h * 0.08, 0, h / 2 - h * 0.04, L(), emat(card, S))
        for i, c in enumerate((hexc("#ff5f57"), hexc("#febc2e"), hexc("#28c840"))):
            ob("dot", bm_cyl(h * 0.015, 0.00001, 24), emat(c, S), parent, (-w / 2 + pad * 0.6 + i * h * 0.045, h / 2 - h * 0.04, L()))
        fs = h * 0.052
        for r_i, row in enumerate(rows):
            x = -w / 2 + pad
            y = h / 2 - h * 0.17 - r_i * fs * 1.7
            txt(f"{r_i + 1:>2}", "mono", fs, x, y, sub)
            x += fs * 2.2
            for s, c in row:
                if not s:
                    continue
                t = txt(s, "mono", fs, x, y, c)
                bpy.context.view_layer.update()
                x += t.dimensions.x + fs * 0.6 * (len(s) - len(s.rstrip()))
    elif kind == "headline":
        _plane(parent, w * 0.86, h * 0.62, 0, 0, L(), emat(a1, S * 0.9), h * 0.05)
        t = text(label or "LAUNCH", "poppins_xb", h * 0.2, emat(hexc("#ffffff"), S), parent, (0, h * 0.04, L()))
        fit_text(t, w * 0.7, h * 0.3)
        _plane(parent, w * 0.3, h * 0.08, 0, -h * 0.16, L(), emat(fg if not dark else hexc("#ffffff"), S), h * 0.04)
    elif kind == "chart":
        txt(label or "Monthly growth", "inter_b", h * 0.05, -w / 2 + pad, h / 2 - pad)
        txt("+312%", "poppins_b", h * 0.11, -w / 2 + pad, h / 2 - pad - h * 0.12, a1)
        line_chart(parent, -w / 2 + pad, -h / 2 + pad, w - 2 * pad, h * 0.5, L(), a1, S, rng, fill=True, n=12)
    elif kind == "chat":
        y = h / 2 - pad
        msgs = [(0, 0.6), (1, 0.45), (0, 0.7), (1, 0.55), (0, 0.4)]
        for side, frac in msgs:
            bw = w * frac * 0.75
            bh = h * 0.075
            x = -w / 2 + pad + bw / 2 if side == 0 else w / 2 - pad - bw / 2
            _plane(parent, bw, bh, x, y - bh / 2, L(), emat(card if side == 0 else a1, S), bh * 0.45)
            y -= bh + h * 0.035
        if label:
            txt(label, "inter_b", h * 0.045, w / 2 - pad, y - h * 0.02, a1, "RIGHT")
    elif kind == "kanban":
        cols = 3
        cw = (w - pad * (cols + 1)) / cols
        for i in range(cols):
            cx = -w / 2 + pad + cw / 2 + i * (cw + pad)
            txt(("To do", "Doing", "Done")[i], "inter_b", h * 0.045, cx - cw / 2, h / 2 - pad)
            for j in range(rng.randint(2, 4)):
                ch = h * rng.uniform(0.12, 0.18)
                cy = h / 2 - pad * 2.2 - j * (h * 0.21) - ch / 2
                _plane(parent, cw, ch, cx, cy, L(), emat(card, S), h * 0.015)
                _plane(parent, cw * 0.3, h * 0.018, cx - cw * 0.3, cy + ch * 0.25, L(), emat((a1, a2, a3)[(i + j) % 3], S), h * 0.009)
    elif kind == "calendar":
        txt(label or "Launch week", "inter_b", h * 0.06, -w / 2 + pad, h / 2 - pad)
        g = 7
        cs = (w - pad * 2) / g
        hi = rng.randint(8, 25)
        for k in range(35):
            r_, c_ = divmod(k, 7)
            cx = -w / 2 + pad + cs * (c_ + 0.5)
            cy = h / 2 - pad * 2.6 - r_ * cs * 0.78
            if cy < -h / 2 + pad * 0.5:
                break
            col = a1 if k == hi else card
            _plane(parent, cs * 0.82, cs * 0.66, cx, cy, L(), emat(col, S), cs * 0.12)
            txt(str(k % 31 + 1), "inter_sb", cs * 0.24, cx, cy, fg if k != hi else hexc("#ffffff"), "CENTER")
    elif kind == "watch":
        ob("ring", bm_torus(min(w, h) * 0.36, min(w, h) * 0.03, 64, 8), emat(a1, S), parent, (0, 0, L()), scale=(1, 1, 0.01))
        txt(label or "10:09", "poppins_b", h * 0.2, 0, 0, fg, "CENTER")
    elif kind == "lock":
        txt(label or "09:41", "poppins_sb", h * 0.11, 0, h * 0.28, fg, "CENTER")
        for i in range(3):
            _plane(parent, w * 0.84, h * 0.085, 0, -h * 0.02 - i * h * 0.11, L(), emat(card, S), h * 0.025)
            ob("ic", bm_cyl(h * 0.022, 0.00001, 24), emat((a1, a2, a3)[i], S), parent, (-w * 0.34, -h * 0.02 - i * h * 0.11, L()))
    elif kind == "blank":
        pass
    return parent


def line_chart(parent, x0, y0, w, h, z, color, S, rng, fill=False, n=8):
    pts = []
    for i in range(n):
        v = 0.15 + 0.75 * (i / (n - 1)) ** 1.6 + rng.uniform(-0.07, 0.07)
        pts.append((x0 + w * i / (n - 1), y0 + h * max(0.05, min(v, 1))))
    th = h * 0.025
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        L = math.hypot(xb - xa, yb - ya)
        ob("seg", bm_box(L + th, th, 0.00001), emat(color, S), parent,
           ((xa + xb) / 2, (ya + yb) / 2, z + 0.00004), (0, 0, math.atan2(yb - ya, xb - xa)))
    if fill:
        c = (color[0] * 0.35, color[1] * 0.35, color[2] * 0.35, 1)
        for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
            ob("fill", bm_poly([(xa, y0), (xb, y0), (xb, yb), (xa, ya)], z), emat(c, S), parent)
    ob("dot", bm_cyl(th * 1.6, 0.00001, 24), emat(color, S), parent, (pts[-1][0], pts[-1][1], z + 0.00008))


# ======================================================================
# prop  (setiap fungsi: (P, rng, **opt) -> empty, berpusat di asal)
# ======================================================================
def P_laptop(P, rng, screen="dashboard", label=None, angle=128, color=None):
    g = group("laptop")
    body = mat(color or P.get("metal", hexc("#c9ccd1")), 0.32, 0.9)
    W, D, H = 0.31, 0.215, 0.011
    ob("base", bm_rrect(W, D, H, 0.012), body, g, bevel=0.002)
    key = ob("key", bm_rrect(0.0158, 0.0158, 0.0016, 0.002, 3), mat(hexc("#22252a"), 0.55), g,
             (-W / 2 + 0.028, 0.006, H))
    a = key.modifiers.new("ax", "ARRAY")
    a.count = 14
    a.use_relative_offset = False
    a.use_constant_offset = True
    a.constant_offset_displace = (0.0183, 0, 0)
    a2 = key.modifiers.new("ay", "ARRAY")
    a2.count = 5
    a2.use_relative_offset = False
    a2.use_constant_offset = True
    a2.constant_offset_displace = (0, 0.0183, 0)
    ob("pad", bm_rrect(0.11, 0.068, 0.0004, 0.006), mat(P.get("metal", hexc("#c9ccd1")), 0.45, 0.8), g,
       (0, -D / 2 + 0.045, H))
    hinge = group("hinge", g, (0, D / 2, H), (math.radians(-angle), 0, 0))
    L = 0.205
    ob("lid", bm_rrect(W, L, 0.006, 0.012), body, hinge, (0, -L / 2, 0), bevel=0.0015)
    ob("bezel", bm_rrect(W - 0.006, L - 0.006, 0.00001, 0.01), mat(hexc("#0b0c0e"), 0.2), hinge,
       (0, -L / 2, -0.00005), (math.pi, 0, 0))
    scr = group("screen", hinge, (0, -L / 2 - 0.002, -0.0002), (math.pi, 0, 0))
    ui(scr, W - 0.03, L - 0.03, P, screen, rng, label)
    return g


def _device(P, rng, w, d, h, r, screen, label, color, back):
    g = group("device")
    bodyc = color or P.get("dev", hexc("#1d1f23"))
    body = mat(bodyc, 0.3, 0.6 if not back else 0.2, coat=0.5)
    ob("body", bm_rrect(w, d, h, r), body, g, bevel=0.0015)
    if back:
        ob("cam", bm_rrect(w * 0.42, w * 0.42, 0.0018, r * 0.8), mat(jit(bodyc, rng, 0.15), 0.25, 0.3, 0.6), g,
           (-w / 2 + w * 0.27, d / 2 - w * 0.27, h), bevel=0.0006)
        for dx, dy in ((-0.25, 0.25), (0.25, -0.25), (-0.25, -0.25)):
            ob("lens", bm_cyl(w * 0.075, 0.0016), mat(hexc("#0d0e10"), 0.08, 0.2), g,
               (-w / 2 + w * 0.27 + dx * w * 0.4 * 0.75, d / 2 - w * 0.27 + dy * w * 0.4 * 0.75, h + 0.0018), bevel=0.0004)
        return g
    ob("glass", bm_rrect(w - 0.002, d - 0.002, 0.0003, r * 0.9), mat(hexc("#050607"), 0.05, coat=1), g, (0, 0, h))
    scr = group("scr", g, (0, 0, h + 0.00035))
    ui(scr, w - 0.007, d - 0.008, P, screen, rng, label, rr=r * 0.75)
    return g


def P_phone(P, rng, screen="lock", label=None, color=None, back=False):
    return _device(P, rng, 0.072, 0.150, 0.008, 0.01, screen, label, color, back)


def P_tablet(P, rng, screen="dashboard", label=None, color=None):
    g = _device(P, rng, 0.178, 0.252, 0.0065, 0.012, screen, label, color, False)
    return g


def P_watch(P, rng, label=None, color=None):
    g = group("watch")
    strap = mat(color or P["a2"], 0.7, bump=("noise", 400, 0.1))
    ob("s1", bm_rrect(0.022, 0.085, 0.0035, 0.008), strap, g, (0, 0.06, 0))
    ob("s2", bm_rrect(0.022, 0.095, 0.0035, 0.008), strap, g, (0, -0.065, 0))
    ob("case", bm_rrect(0.040, 0.048, 0.011, 0.011), mat(P.get("metal", hexc("#c9ccd1")), 0.25, 1), g, bevel=0.002)
    ob("glass", bm_rrect(0.036, 0.044, 0.0004, 0.009), mat(hexc("#050607"), 0.05, coat=1), g, (0, 0, 0.011))
    scr = group("scr", g, (0, 0, 0.0115))
    ui(scr, 0.032, 0.040, {**P, "screen_dark": True}, "watch", rng, label, rr=0.008)
    return g


def P_cup(P, rng, kind="latte", color=None, saucer=True):
    g = group("cup")
    cer = mat(color or P.get("ceramic", hexc("#f4f1ec")), 0.12, coat=0.6)
    r, h = 0.041, 0.072
    if saucer:
        ob("saucer", bm_cyl(0.068, 0.006, 96), cer, g, bevel=0.002)
        ob("rim", bm_torus(0.062, 0.0025, 96, 10), cer, g, (0, 0, 0.006))
    z0 = 0.006 if saucer else 0
    ob("cup", bm_cyl(r, h, 96, r2=r * 1.08, open_top=True), cer, g, (0, 0, z0), solidify=0.004)
    liquid = {"latte": gradient_mat(hexc("#e9d3b4"), hexc("#7a4a26")),
              "black": mat(hexc("#2a1608"), 0.08), "tea": mat(hexc("#9b4a14"), 0.05, trans=0.3),
              "matcha": gradient_mat(hexc("#c9dc8c"), hexc("#86a84a"))}[kind]
    ob("liq", bm_cyl(r * 1.06 - 0.004, 0.001, 96), liquid, g, (0, 0, z0 + h * 0.82))
    if kind == "latte":  # corak latte ringkas
        ob("art", bm_cyl(0.012, 0.0006, 48), mat(hexc("#f3e6d2"), 0.3), g, (0.002, 0, z0 + h * 0.82 + 0.001), scale=(1.2, 1, 1))
    ob("handle", bm_torus(0.017, 0.0048, 48, 12), cer, g, (r + 0.012, 0, z0 + h * 0.55), (math.pi / 2, 0, 0))
    return g


def P_notebook(P, rng, color=None, label=None, fkey="poppins_b", band=True):
    g = group("notebook")
    cover = mat(color or P["a2"], 0.75, bump=("noise", 300, 0.15))
    ob("cover", bm_rrect(0.148, 0.210, 0.013, 0.006), cover, g, bevel=0.001)
    if band:
        ob("band", bm_box(0.006, 0.212, 0.0135), mat(hexc("#202020"), 0.6), g, (0.056, 0, 0))
    if label:
        t = text(label, fkey, 0.016, mat(P.get("foil", hexc("#d8b45a")), 0.3, 0.9), g, (-0.006, 0.02, 0.013), extrude=0.0002)
        fit_text(t, 0.095, 0.08)
    return g


def P_notebook_open(P, rng, label=None, fkey="kalam", ink=None, doodle=True):
    g = group("nbopen")
    ob("cover", bm_rrect(0.31, 0.215, 0.004, 0.006), mat(P["a2"], 0.75), g)
    pm = lined_paper(hexc("#fbfaf6"), hexc("#bfd3e6"))
    pages = {}
    for s in (-1, 1):
        pages[s] = ob("page", bm_box(0.146, 0.205, 0.006), pm, g, (s * 0.0745, 0, 0.004), (0, s * math.radians(-1.8), 0))
    ob("spine", bm_box(0.004, 0.205, 0.007), mat(hexc("#d8d4cc"), 0.9), g, (0, 0, 0.004))
    if label:
        t = text(label, fkey, 0.018, mat(ink or hexc("#1d2a44"), 0.6), pages[1], (0, 0.01, 0.0063), align="CENTER", line=1.1)
        fit_text(t, 0.11, 0.15)
    if doodle:
        for i in range(4):
            ob("ln", bm_box(rng.uniform(0.05, 0.1), 0.0012, 0.00001), mat(hexc("#7d8aa3"), 0.7), pages[-1],
               (0, 0.06 - i * 0.024, 0.0062))
    return g


def P_pen(P, rng, color=None, length=0.138):
    g = group("pen")
    c = mat(color or P.get("ink_pen", hexc("#1b1d22")), 0.25, 0.4, coat=0.8)
    r = 0.0048
    ob("body", bm_cyl(r, length * 0.78, 48), c, g, (-length * 0.39, 0, r), (0, math.pi / 2, 0))
    ob("cap", bm_cyl(r * 1.05, length * 0.22, 48), mat(P.get("metal", hexc("#c9ccd1")), 0.2, 1), g,
       (length * 0.39 - 0.0, 0, r), (0, math.pi / 2, 0))
    ob("tip", bm_cyl(r, 0.014, 48, r2=0.0006), mat(P.get("metal", hexc("#c9ccd1")), 0.2, 1), g,
       (-length * 0.39, 0, r), (0, -math.pi / 2, 0))
    ob("clip", bm_box(0.04, 0.0022, 0.0015), mat(P.get("metal", hexc("#c9ccd1")), 0.2, 1), g,
       (length * 0.32, 0, 2 * r))
    return g


def P_pencil(P, rng, color=None):
    g = group("pencil")
    r = 0.0038
    L = 0.15
    ob("body", bm_cyl(r, L, 6), mat(color or hexc("#f2c230"), 0.45), g, (-L / 2, 0, r), (0, math.pi / 2, 0))
    ob("wood", bm_cyl(r, 0.016, 24, r2=0.0012), mat(hexc("#e3c49a"), 0.8), g, (-L / 2, 0, r), (0, -math.pi / 2, 0))
    ob("lead", bm_cyl(0.0012, 0.004, 16, r2=0.0002), mat(hexc("#2b2b2b"), 0.4), g, (-L / 2 - 0.016, 0, r), (0, -math.pi / 2, 0))
    ob("ferr", bm_cyl(r * 1.05, 0.01, 32), mat(hexc("#c9c9c9"), 0.3, 1), g, (L / 2, 0, r), (0, math.pi / 2, 0))
    ob("eraser", bm_cyl(r, 0.008, 32), mat(hexc("#e88a8f"), 0.8), g, (L / 2 + 0.01, 0, r), (0, math.pi / 2, 0), bevel=0.001)
    return g


def P_sticky(P, rng, label=None, color=None, n=3, fkey="kalam"):
    g = group("sticky")
    c = color or P["a3"]
    for i in range(n):
        ob("note", bm_box(0.076, 0.076, 0.0006), mat(jit(c, rng, 0.04), 0.85), g,
           (rng.uniform(-0.002, 0.002), rng.uniform(-0.002, 0.002), i * 0.0006),
           (0, 0, math.radians(rng.uniform(-3, 3) if i < n - 1 else 0)))
    if label:
        t = text(label, fkey, 0.014, mat(P.get("marker", hexc("#1d2333")), 0.7), g, (0, 0, n * 0.0006 + 0.0002), line=1.05)
        fit_text(t, 0.058, 0.055)
    return g


def P_glasses(P, rng, color=None):
    g = group("glasses")
    fr = mat(color or hexc("#151515"), 0.25, coat=0.8)
    z = 0.012
    for s in (-1, 1):
        ob("rim", bm_torus(0.024, 0.0024, 64, 10), fr, g, (s * 0.031, 0, z), scale=(1.1, 0.82, 1))
        ob("lens", bm_cyl(0.0235, 0.0012, 64), glass(), g, (s * 0.031, 0, z - 0.0006), scale=(1.1, 0.82, 1))
        ob("arm", bm_box(0.004, 0.12, 0.003), fr, g, (s * 0.052, 0.055, 0.003), (0, 0, math.radians(s * 5)))
    ob("bridge", bm_torus(0.006, 0.0018, 24, 8, math.pi), fr, g, (0, 0.006, z), (0, 0, 0))
    return g


def P_headphones(P, rng, color=None):
    g = group("headphones")
    c = mat(color or P.get("dev", hexc("#1d1f23")), 0.55)
    ob("band", bm_torus(0.085, 0.009, 64, 12, math.pi), c, g, (0, 0, 0.012), scale=(1, 1.05, 0.7))
    for s in (-1, 1):
        ob("cup", bm_cyl(0.04, 0.028, 64), c, g, (s * 0.085, -0.008, 0), bevel=0.006)
        ob("cush", bm_torus(0.028, 0.011, 64, 12), mat(hexc("#2a2b2f"), 0.8), g, (s * 0.085, -0.008, 0.03))
    return g


def P_mouse(P, rng, color=None):
    g = group("mouse")
    c = mat(color or P.get("dev", hexc("#e8e8e8")), 0.3, coat=0.4)
    ob("shell", bm_sphere(1), c, g, (0, 0, 0), scale=(0.031, 0.056, 0.019))
    ob("wheel", bm_cyl(0.004, 0.003, 24), mat(hexc("#3a3a3a"), 0.5), g, (0, 0.028, 0.0155), (0, math.pi / 2, 0))
    ob("seam", bm_box(0.0007, 0.036, 0.004), mat(hexc("#777777"), 0.5), g, (0, 0.036, 0.012))
    return g


def P_keyboard(P, rng, color=None, keys=None):
    g = group("keyboard")
    body = mat(color or P.get("dev", hexc("#e9e9eb")), 0.35, 0.3)
    ob("base", bm_rrect(0.34, 0.118, 0.009, 0.008), body, g, bevel=0.0015)
    kc = mat(keys or hexc("#f7f7f7"), 0.45)
    k = ob("key", bm_rrect(0.0176, 0.0176, 0.0035, 0.003, 3), kc, g, (-0.34 / 2 + 0.017, -0.118 / 2 + 0.034, 0.009), bevel=0.0008)
    for ax, cnt, off in (("ax", 16, (0.0198, 0, 0)), ("ay", 4, (0, 0.0198, 0))):
        a = k.modifiers.new(ax, "ARRAY")
        a.count = cnt
        a.use_relative_offset = False
        a.use_constant_offset = True
        a.constant_offset_displace = off
    ob("space", bm_rrect(0.11, 0.0176, 0.0035, 0.003, 3), kc, g, (0, -0.118 / 2 + 0.0135, 0.009), bevel=0.0008)
    return g


def P_rocket(P, rng, color=None, accent=None):
    g = group("rocket")
    body = mat(color or hexc("#f2f2f2"), 0.25, coat=0.6)
    acc = mat(accent or P["a1"], 0.3, coat=0.6)
    r = 0.021
    ob("body", bm_cyl(r, 0.085, 64), body, g, (-0.045, 0, r), (0, math.pi / 2, 0))
    ob("nose", bm_cyl(r, 0.042, 64, r2=0.001), acc, g, (0.04, 0, r), (0, math.pi / 2, 0))
    ob("nozzle", bm_cyl(r * 0.75, 0.012, 48, r2=r * 0.55), mat(hexc("#555a60"), 0.3, 1), g, (-0.045, 0, r), (0, -math.pi / 2, 0))
    for s in (-1, 1):
        ob("fin", bm_prism([(-0.046, 0), (-0.012, 0), (-0.05, s * 0.026)] if s > 0 else
                           [(-0.046, 0), (-0.05, s * 0.026), (-0.012, 0)], 0.004), acc, g, (0, s * r * 0.6, 0), bevel=0.001)
    ob("win", bm_cyl(0.0085, 0.002, 48), mat(hexc("#7fb6e6"), 0.05, coat=1), g, (0.008, 0, 2 * r - 0.001))
    ob("winr", bm_torus(0.0085, 0.0016, 48, 8), mat(hexc("#c9ccd1"), 0.2, 1), g, (0.008, 0, 2 * r))
    return g


def P_bulb(P, rng, glow=False):
    g = group("bulb")
    r = 0.03
    ob("glass", bm_sphere(r), glass(), g, (0.012, 0, r))
    ob("neck", bm_cyl(r * 0.55, 0.022, 48, r2=0.013), glass(), g, (-0.005, 0, r), (0, -math.pi / 2, 0))
    base = mat(hexc("#c8c3b8"), 0.3, 1)
    ob("base", bm_cyl(0.0135, 0.026, 48), base, g, (-0.026, 0, r), (0, -math.pi / 2, 0))
    for i in range(4):
        ob("thr", bm_torus(0.0135, 0.0016, 48, 8), base, g, (-0.03 - i * 0.005, 0, r), (0, math.pi / 2, 0))
    ob("tip", bm_cyl(0.006, 0.005, 24), mat(hexc("#2b2b2b"), 0.5), g, (-0.052, 0, r), (0, -math.pi / 2, 0))
    ob("fil", bm_torus(0.006, 0.0006, 32, 6, math.pi), emat(hexc("#ffb347"), 40 if glow else 0.6), g, (0.012, 0, r), (0, math.pi / 2, 0))
    if glow:
        l = bpy.data.lights.new("bulb", "POINT")
        l.energy = 1.2
        l.color = (1, 0.72, 0.4)
        l.shadow_soft_size = 0.004
        l["fixed"] = True
        lo = bpy.data.objects.new("bulb", l)
        coll().objects.link(lo)
        lo.parent = g
        lo.location = (0.012, 0, r)
    return g


def P_coins(P, rng, layout="stacks", n=7, color=None):
    g = group("coins")
    c = mat(color or hexc("#cf9d3a"), 0.3, 1, bump=("noise", 900, 0.15))
    r, h = 0.0135, 0.0024
    pos = []
    if layout == "stacks":
        heights = [3, 5, 7] if rng.random() < 0.6 else [rng.randint(2, 7) for _ in range(3)]
        for i, k in enumerate(heights):
            for j in range(k):
                pos.append((i * 0.034 + j * 0.0028, j * 0.0034 + rng.uniform(-0.0006, 0.0006), j * h))
    else:
        for i in range(n):
            pos.append((rng.uniform(-0.05, 0.05), rng.uniform(-0.035, 0.035), 0))
    for x, y, z in pos:
        ob("coin", bm_cyl(r, h, 48), c, g, (x, y, z), (0, 0, rng.uniform(0, 6.28)), bevel=0.0005)
        ob("face", bm_cyl(r * 0.74, 0.00035, 48), mat(color or hexc("#c8952f"), 0.42, 1), g, (x, y, z + h), bevel=0.0002)
        ob("rim", bm_torus(r * 0.86, 0.00045, 48, 6), c, g, (x, y, z + h))
    return g


def P_report(P, rng, label="Q3 REPORT", kind="bars"):
    g = group("report")
    ob("paper", bm_box(0.21, 0.297, 0.0006), mat(hexc("#fdfdfb"), 0.9, bump=("noise", 200, 0.03)), g)
    z = 0.0007
    ink = mat(hexc("#1e2633"), 0.6)
    t = text(label, "mont_xb", 0.016, ink, g, (-0.085, 0.12, z), align="LEFT")
    fit_text(t, 0.12, 0.02)
    for i in range(3):
        ob("l", bm_box(0.17 - i * 0.03, 0.003, 0.00001), mat(hexc("#c3c8d0"), 0.8), g, (-0.0 - i * 0.015, 0.098 - i * 0.008, z))
    if kind in ("bars", "both"):
        for i in range(7):
            v = 0.02 + 0.07 * (i / 6) ** 1.2 + rng.uniform(-0.008, 0.008)
            ob("bar", bm_box(0.014, v, 0.00001), mat((P["a1"], P["a2"], P["a3"])[i % 3] if i == 6 else P["a1"], 0.6), g,
               (-0.075 + i * 0.024, -0.02 + v / 2, z))
        ob("ax", bm_box(0.17, 0.0012, 0.00001), ink, g, (0, -0.02, z))
    if kind in ("pie", "both"):
        cx, cy, R = 0.0, -0.085 if kind == "both" else 0.0, 0.045
        a0 = 0
        for frac, col in zip((0.45, 0.3, 0.25), (P["a1"], P["a2"], P["a3"])):
            a1_ = a0 + frac * 2 * math.pi
            pts = [(cx, cy)] + [(cx + R * math.cos(a0 + (a1_ - a0) * k / 24), cy + R * math.sin(a0 + (a1_ - a0) * k / 24)) for k in range(25)]
            ob("pie", bm_poly(pts, z), mat(col, 0.6), g)
            a0 = a1_
    for i in range(5):
        ob("l", bm_box(0.17 * rng.uniform(0.6, 1), 0.0025, 0.00001), mat(hexc("#c3c8d0"), 0.8), g,
           (0, -0.115 - i * 0.007 if kind != "both" else -0.138 + 0.0 - i * 0.0, z))
    return g


def P_cards(P, rng, label="FOUNDER", color=None, n=5):
    g = group("cards")
    c = color or hexc("#fbfaf7")
    for i in range(n):
        ob("card", bm_box(0.085, 0.055, 0.0004), mat(jit(c, rng, 0.01), 0.85), g,
           (rng.uniform(-0.002, 0.002), rng.uniform(-0.002, 0.002), i * 0.0004), (0, 0, math.radians(rng.uniform(-3, 3) if i < n - 1 else 0)))
    z = n * 0.0004
    ob("logo", bm_cyl(0.007, 0.00001, 6), mat(P["a1"], 0.5), g, (-0.028, 0.008, z), (0, 0, math.radians(30)))
    t = text(label, "mont_b", 0.0065, mat(hexc("#1d2330"), 0.6), g, (-0.017, 0.008, z), align="LEFT", spacing=1.25)
    fit_text(t, 0.05, 0.008)
    ob("l", bm_box(0.04, 0.0012, 0.00001), mat(hexc("#9aa1ad"), 0.7), g, (0.0, -0.012, z))
    return g


def P_calculator(P, rng, color=None, label="1,000,000"):
    g = group("calc")
    ob("body", bm_rrect(0.078, 0.14, 0.012, 0.008), mat(color or hexc("#2b2e33"), 0.5), g, bevel=0.002)
    ob("disp", bm_rrect(0.064, 0.026, 0.0005, 0.003), mat(hexc("#b8c4a8"), 0.3), g, (0, 0.045, 0.012))
    t = text(label, "mono", 0.008, mat(hexc("#202820"), 0.5), g, (0.028, 0.045, 0.0126), align="RIGHT")
    fit_text(t, 0.055, 0.012)
    for r_ in range(5):
        for c_ in range(4):
            col = P["a1"] if c_ == 3 else hexc("#4a4e55")
            ob("btn", bm_rrect(0.012, 0.0095, 0.002, 0.002, 3), mat(col, 0.45), g,
               (-0.024 + c_ * 0.016, 0.017 - r_ * 0.0145, 0.012), bevel=0.0005)
    return g


def P_gear(P, rng, r=0.035, teeth=12, color=None):
    g = group("gear")
    pts = []
    for i in range(teeth):
        for k, (ang, rad) in enumerate(((0.0, r), (0.28, r), (0.42, r * 0.8), (0.86, r * 0.8))):
            a = 2 * math.pi * (i + ang) / teeth
            pts.append((rad * math.cos(a), rad * math.sin(a)))
    ob("gear", bm_prism(pts, 0.008), mat(color or P["a1"], 0.35, 0.6 if color is None else 0.0), g, bevel=0.001)
    ob("hub", bm_cyl(r * 0.32, 0.0085, 48), mat(hexc("#2d2f33"), 0.4, 0.7), g, bevel=0.0008)
    return g


def P_magnifier(P, rng, color=None):
    g = group("mag")
    ob("rim", bm_torus(0.035, 0.004, 64, 12), mat(color or hexc("#1d1f23"), 0.3), g, (0, 0, 0.005))
    ob("lens", bm_cyl(0.034, 0.003, 64), glass(), g, (0, 0, 0.0035))
    ob("handle", bm_cyl(0.0065, 0.085, 32), mat(color or hexc("#1d1f23"), 0.35), g, (0.039, 0, 0.0065), (0, math.pi / 2, 0), bevel=0.001)
    return g


def P_clipboard(P, rng, label="MVP CHECKLIST", items=4):
    g = group("clip")
    ob("board", bm_rrect(0.23, 0.32, 0.004, 0.01), wood("light") if rng.random() < 0.5 else mat(P["a2"], 0.5), g)
    ob("paper", bm_box(0.205, 0.28, 0.0005), mat(hexc("#fdfdfb"), 0.9), g, (0, -0.012, 0.004))
    ob("clip", bm_rrect(0.09, 0.03, 0.008, 0.004), mat(hexc("#c9ccd1"), 0.25, 1), g, (0, 0.145, 0.004), bevel=0.002)
    z = 0.0046
    ink = mat(hexc("#1e2633"), 0.6)
    t = text(label, "mont_xb", 0.013, ink, g, (-0.085, 0.095, z), align="LEFT")
    fit_text(t, 0.15, 0.016)
    for i in range(items):
        y = 0.06 - i * 0.04
        ob("box", bm_box(0.014, 0.014, 0.00001), mat(P["a1"] if i < items - 1 else hexc("#c3c8d0"), 0.6), g, (-0.078, y, z))
        ob("line", bm_box(0.12 * rng.uniform(0.6, 1), 0.003, 0.00001), mat(hexc("#c3c8d0"), 0.8), g, (-0.005, y, z), )
        if i < items - 1:
            ob("ck", bm_box(0.009, 0.0022, 0.00001), mat(hexc("#ffffff"), 0.6), g, (-0.077, y, z + 0.00002), (0, 0, math.radians(-50)))
    return g


def P_plant(P, rng, pot=None):
    g = group("plant")
    ob("pot", bm_cyl(0.046, 0.065, 64, r2=0.05), mat(pot or P.get("ceramic", hexc("#efe9df")), 0.35), g, bevel=0.002)
    ob("soil", bm_cyl(0.045, 0.002, 48), mat(hexc("#3a2a1e"), 0.95, bump=("noise", 400, 0.6)), g, (0, 0, 0.06))
    base = hexc("#7fa57a")
    for ring, (cnt, rad, sz, tilt) in enumerate(((5, 0.006, 0.011, 70), (7, 0.014, 0.017, 55), (9, 0.022, 0.022, 35), (11, 0.03, 0.026, 18))):
        for i in range(cnt):
            a = 2 * math.pi * i / cnt + ring * 0.4
            c = jit(tuple(base[k] * (0.75 + ring * 0.1) for k in range(3)) + (1,), rng, 0.08)
            ob("leaf", bm_sphere(1, 24, 12), mat(c, 0.45, sss=0.1), g,
               (rad * math.cos(a), rad * math.sin(a), 0.068 + (3 - ring) * 0.006),
               (0, math.radians(tilt) , a), scale=(sz, sz * 0.42, sz * 0.18))
    return g


def P_sprig(P, rng, color=None, length=0.2):
    g = group("sprig")
    c = color or hexc("#93a98d")
    ob("stem", bm_cyl(0.0012, length, 12), mat(hexc("#6f7f63"), 0.6), g, (-length / 2, 0, 0.0012), (0, math.pi / 2, 0))
    n = 9
    for i in range(n):
        x = -length / 2 + 0.02 + i * (length - 0.03) / n
        s = 0.009 + 0.009 * (1 - i / n)
        for side in (-1, 1):
            ob("leaf", bm_sphere(1, 24, 10), mat(jit(c, rng, 0.08), 0.6, sss=0.1), g,
               (x + rng.uniform(-0.003, 0.003), side * s * 0.9, 0.002), (0, 0, rng.uniform(-0.3, 0.3)),
               scale=(s, s * 0.9, 0.0012))
    return g


def P_earbuds(P, rng, color=None):
    g = group("buds")
    c = mat(color or hexc("#f4f4f4"), 0.15, coat=0.8)
    ob("case", bm_rrect(0.06, 0.048, 0.022, 0.02), c, g, bevel=0.006)
    ob("seam", bm_box(0.061, 0.0006, 0.001), mat(hexc("#b9b9b9"), 0.4), g, (0, 0.006, 0.0215))
    ob("led", bm_cyl(0.0012, 0.0004, 12), emat(hexc("#61d36b"), 3), g, (0, -0.012, 0.022))
    return g


def P_paperclips(P, rng, color=None, n=3):
    g = group("clips")
    c = mat(color or hexc("#c9ccd1"), 0.2, 1)
    for i in range(n):
        x, y, a = rng.uniform(-0.02, 0.02), rng.uniform(-0.02, 0.02), rng.uniform(0, 3.14)
        ob("c1", bm_torus(0.006, 0.0006, 32, 6), c, g, (x, y, 0.0006), (0, 0, a), (1, 3.2, 1))
        ob("c2", bm_torus(0.0042, 0.0006, 32, 6), c, g, (x + 0.001 * math.cos(a), y + 0.001 * math.sin(a), 0.0016), (0, 0, a), (1, 3.0, 1))
    return g


def P_blocks(P, rng, word="IDEA", rows=None, color=None, ink=None, fkey="poppins_b", s=0.038):
    g = group("blocks")
    rows = rows or [word]
    tones = ["light", "honey", "white"]
    wm = wood(color if color in tones else "light")
    inkm = mat(ink or hexc("#1c2230"), 0.6)
    for ri, rw in enumerate(rows):
        n = len(rw)
        for i, ch in enumerate(rw):
            if ch == " ":
                continue
            x = (i - (n - 1) / 2) * (s + 0.004) + rng.uniform(-0.0015, 0.0015)
            y = -ri * (s + 0.01) + rng.uniform(-0.0015, 0.0015) + (len(rows) - 1) * (s + 0.01) / 2
            a = math.radians(rng.uniform(-4, 4))
            b = group("b", g, (x, y, 0), (0, 0, a))
            ob("cube", bm_box(s, s, s), wm, b, bevel=0.003)
            t = text(ch, fkey, s * 0.72, inkm, b, (0, 0, s), extrude=0.0003)
    return g


def P_tiles(P, rng, word="PITCH", color=None, ink=None, s=0.036, fkey="roboto_b"):
    g = group("tiles")
    c = mat(color or hexc("#efe4cf"), 0.45, coat=0.3)
    inkm = mat(ink or hexc("#1c2230"), 0.6)
    n = len(word)
    for i, ch in enumerate(word):
        if ch == " ":
            continue
        x = (i - (n - 1) / 2) * (s + 0.003)
        b = group("t", g, (x, rng.uniform(-0.001, 0.001), 0), (0, 0, math.radians(rng.uniform(-2, 2))))
        ob("tile", bm_box(s, s, 0.006), c, b, bevel=0.0012)
        text(ch, fkey, s * 0.62, inkm, b, (0, 0, 0.006), extrude=0.0002)
    return g


def P_letterboard(P, rng, label="BUILD\nSHIP\nREPEAT", frame="light", felt=None, fkey="bebas"):
    g = group("board")
    W, D = 0.30, 0.22
    ob("frame", bm_rrect(W, D, 0.018, 0.004), wood(frame), g, bevel=0.002)
    ob("felt", bm_box(W - 0.024, D - 0.024, 0.0005), _ramp_mat("felt", "felt", felt or hexc("#141414"),
                                                             tuple(c * 1.25 for c in (felt or hexc("#141414"))[:3]) + (1,), 300, 1.0), g, (0, 0, 0.018))
    for i in range(14):
        ob("gr", bm_box(W - 0.024, 0.0007, 0.00002), mat(hexc("#050505"), 1), g, (0, -D / 2 + 0.012 + (i + 0.5) * (D - 0.024) / 14, 0.0185))
    t = text(label, fkey, 0.03, mat(hexc("#f5f3ef"), 0.5), g, (0, 0, 0.0185), extrude=0.0007, line=0.95)
    fit_text(t, W - 0.06, D - 0.05)
    return g


def P_chalkboard(P, rng, label="Plan\nBuild\nLaunch", fkey="kalam"):
    g = group("chalk")
    W, D = 0.26, 0.19
    ob("frame", bm_rrect(W, D, 0.012, 0.004), wood("honey"), g, bevel=0.002)
    ob("slate", bm_box(W - 0.026, D - 0.026, 0.0005), _ramp_mat("slate", "concrete", hexc("#232826"), hexc("#2f3532"), 40, 0.9), g, (0, 0, 0.012))
    t = text(label, fkey, 0.03, mat(hexc("#ecebe6"), 0.95, bump=("noise", 900, 0.6)), g, (0, 0, 0.0126), extrude=0.0001)
    fit_text(t, W - 0.07, D - 0.06)
    return g


def P_card(P, rng, label="Think big,\nstart small.", fkey="poppins_b", w=0.15, d=0.1, color=None, ink=None, accent=True):
    g = group("card")
    ob("card", bm_box(w, d, 0.001), mat(color or hexc("#fbfaf7"), 0.85, bump=("noise", 250, 0.04)), g)
    t = text(label, fkey, 0.012, mat(ink or hexc("#1c2230"), 0.6), g, (0, 0.004 if accent else 0, 0.0011), line=1.05)
    fit_text(t, w * 0.78, d * 0.62)
    if accent:
        ob("acc", bm_box(w * 0.18, 0.0025, 0.00001), mat(P["a1"], 0.6), g, (0, -d * 0.36, 0.0011))
    return g


def P_lettering(P, rng, label="SCALE", fkey="anton", width=0.32, color=None, depth=0.008):
    g = group("letters")
    t = text(label, fkey, 0.05, mat(color or P["a1"], 0.5), g, (0, 0, 0), extrude=depth / 2, bevel=0.0008, line=0.9)
    fit_text(t, width)
    return g


def P_target(P, rng):
    g = group("target")
    cols = [hexc("#f5f2ec"), P["a1"], hexc("#f5f2ec"), P["a1"], hexc("#1d2330")]
    for i, c in enumerate(cols):
        ob("ring", bm_cyl(0.07 - i * 0.014, 0.012 + i * 0.0003, 96), mat(c, 0.6), g)
    dart = group("dart", g, (0.012, 0.005, 0.02), (0, 0, math.radians(35)))
    ob("shaft", bm_cyl(0.0028, 0.07, 24), mat(hexc("#c9ccd1"), 0.2, 1), dart, (0.0, 0, 0.003), (0, math.pi / 2, 0))
    for s in (-1, 1):
        ob("fl", bm_prism([(0.05, 0), (0.08, 0), (0.08, s * 0.012)] if s > 0 else [(0.05, 0), (0.08, s * 0.012), (0.08, 0)], 0.001), mat(P["a2"], 0.4), dart, (0, 0, 0.003))
    return g


def P_clock(P, rng, color=None):
    g = group("clock")
    ob("body", bm_cyl(0.05, 0.03, 96), mat(color or P["a2"], 0.35, coat=0.4), g, bevel=0.004)
    ob("face", bm_cyl(0.043, 0.0005, 96), mat(hexc("#fbfaf7"), 0.5), g, (0, 0, 0.03))
    for i in range(12):
        a = 2 * math.pi * i / 12
        ob("tick", bm_box(0.002, 0.006 if i % 3 else 0.009, 0.0003), mat(hexc("#1d2330"), 0.5), g,
           (0.036 * math.sin(a), 0.036 * math.cos(a), 0.0305), (0, 0, -a))
    for ang, L, wd in ((math.radians(-60), 0.022, 0.003), (math.radians(60), 0.032, 0.002)):
        ob("hand", bm_box(wd, L, 0.0006), mat(hexc("#1d2330"), 0.5), g,
           (L / 2 * math.sin(-ang), L / 2 * math.cos(ang), 0.031), (0, 0, ang))
    ob("pin", bm_cyl(0.003, 0.002, 24), mat(P["a1"], 0.4), g, (0, 0, 0.031))
    return g


def P_piggy(P, rng, color=None):
    g = group("piggy")
    c = mat(color or hexc("#f2a7b5"), 0.35, coat=0.5)
    ob("body", bm_sphere(1), c, g, (0, 0, 0.035), scale=(0.07, 0.048, 0.042))
    ob("snout", bm_cyl(0.016, 0.012, 48), c, g, (0.068, 0, 0.038), (0, math.pi / 2, 0), bevel=0.003)
    for s in (-1, 1):
        ob("ear", bm_cyl(0.012, 0.012, 3, r2=0.001), c, g, (0.035, s * 0.028, 0.072), (0, 0, s * 0.3))
        ob("eye", bm_sphere(0.003), mat(hexc("#1a1a1a"), 0.2), g, (0.052, s * 0.02, 0.058))
        ob("nos", bm_cyl(0.0025, 0.001, 16), mat(hexc("#b86f7e"), 0.5), g, (0.075, s * 0.006, 0.0465), (0, math.pi / 2, 0))
    ob("slot", bm_box(0.03, 0.004, 0.002), mat(hexc("#7a3e4b"), 0.6), g, (-0.005, 0, 0.077))
    return g


def P_cloud(P, rng, color=None):
    g = group("cloud")
    c = mat(color or hexc("#ffffff"), 0.6, sss=0.05)
    for x, y, r in ((-0.04, 0, 0.026), (0, 0.012, 0.034), (0.04, 0, 0.026), (0.015, -0.01, 0.026), (-0.018, -0.008, 0.024)):
        ob("puff", bm_sphere(r), c, g, (x, y, r * 0.45), scale=(1, 1, 0.55))
    return g


def P_ssd(P, rng, color=None):
    g = group("ssd")
    ob("body", bm_rrect(0.058, 0.09, 0.009, 0.008), mat(color or P["a2"], 0.4, 0.5), g, bevel=0.002)
    ob("led", bm_cyl(0.0012, 0.0004, 12), emat(hexc("#61d36b"), 3), g, (0, -0.035, 0.009))
    return g


def P_charger(P, rng, color=None):
    g = group("charger")
    ob("puck", bm_cyl(0.045, 0.008, 96), mat(color or hexc("#f4f4f4"), 0.3), g, bevel=0.002)
    ob("ring", bm_torus(0.03, 0.0008, 64, 6), mat(hexc("#c8c8c8"), 0.4), g, (0, 0, 0.008))
    return g


def P_bank_card(P, rng, color=None):
    g = group("bcard")
    ob("card", bm_rrect(0.0856, 0.054, 0.0008, 0.003), mat(color or P["a1"], 0.35, 0.2, coat=0.6), g)
    ob("chip", bm_rrect(0.012, 0.009, 0.0003, 0.0012), mat(hexc("#d4b46a"), 0.3, 1), g, (-0.026, 0.004, 0.0008))
    for i in range(3):
        ob("w", bm_torus(0.006 + i * 0.003, 0.0004, 32, 6, math.pi / 2), mat(hexc("#ffffff"), 0.4), g, (0.03, 0.018, 0.0008), (0, 0, -math.pi / 4))
    return g


def P_cable(P, rng, color=None):
    """kabel berlingkar ringkas."""
    g = group("cable")
    c = mat(color or hexc("#f4f4f4"), 0.5)
    for i in range(3):
        ob("loop", bm_torus(0.03 + i * 0.006, 0.0018, 64, 8), c, g, (rng.uniform(-0.003, 0.003), 0, 0.0018 + i * 0.0035), scale=(1, 0.7, 1))
    return g


def P_dice_cube(P, rng, icons=("$", "%", "+"), s=0.04):
    """kiub ikon (simbol bisnes)."""
    g = group("icons")
    for i, ic in enumerate(icons):
        b = group("ic", g, (i * (s + 0.008) - (len(icons) - 1) * (s + 0.008) / 2, 0, 0), (0, 0, math.radians(rng.uniform(-6, 6))))
        ob("c", bm_box(s, s, s), mat((P["a1"], P["a2"], P["a3"])[i % 3], 0.35, coat=0.4), b, bevel=0.005)
        text(ic, "poppins_b", s * 0.62, mat(hexc("#ffffff"), 0.4), b, (0, 0, s), extrude=0.0004)
    return g


def P_folder(P, rng, color=None, label="PITCH DECK"):
    g = group("folder")
    c = color or P["a3"]
    ob("back", bm_rrect(0.24, 0.31, 0.002, 0.004), mat(jit(c, rng, 0.08), 0.7), g)
    ob("paper", bm_box(0.22, 0.29, 0.0006), mat(hexc("#fdfdfb"), 0.9), g, (0.006, 0.006, 0.002))
    ob("front", bm_prism([(-0.12, -0.155), (0.12, -0.155), (0.12, 0.08), (-0.04, 0.12), (-0.12, 0.12)], 0.002), mat(c, 0.7), g, (0, 0, 0.0027))
    t = text(label, "mont_xb", 0.014, mat(hexc("#ffffff"), 0.6), g, (-0.1, -0.12, 0.0048), align="LEFT")
    fit_text(t, 0.16, 0.018)
    return g


PROPS = {k[2:]: v for k, v in globals().items() if k.startswith("P_")}


# ======================================================================
# latar
# ======================================================================
def background(kind, P, W, H, rng):
    S = max(W, H) * 3
    c = P["bg"]
    if kind == "solid":
        m = _ramp_mat("bg", "paper", c, tuple(x * 0.93 for x in c[:3]) + (1,), 6, 0.9)
    elif kind == "paper":
        m = _ramp_mat("bg", "paper", c, tuple(x * 0.9 for x in c[:3]) + (1,), 30, 0.95)
    elif kind == "linen":
        m = _ramp_mat("bg", "linen", c, tuple(x * 0.88 for x in c[:3]) + (1,), 40, 1.0)
    elif kind == "felt":
        m = _ramp_mat("bg", "felt", c, tuple(x * 0.85 for x in c[:3]) + (1,), 60, 1.0)
    elif kind == "concrete":
        m = _ramp_mat("bg", "concrete", c, tuple(x * 0.78 for x in c[:3]) + (1,), 8, 0.85)
    elif kind == "cork":
        m = _ramp_mat("bg", "cork", hexc("#b9875a"), hexc("#8f6240"), 120, 0.9)
    elif kind.startswith("wood"):
        m = wood(kind.split("_")[1])
    elif kind == "marble":
        vein = P.get("vein", hexc("#9a9a9a"))
        vein = tuple(c[i] * 0.55 + vein[i] * 0.45 for i in range(3)) + (1,)
        m = _ramp_mat("bg", "marble", c, vein, 0.9, 0.5)
    elif kind == "terrazzo":
        m = _ramp_mat("bg", "terrazzo", c, c, 26, 0.4, extra=[P["a1"], P["a2"], P["a3"], hexc("#ffffff")])
    elif kind == "split":
        m = _ramp_mat("bg", "paper", c, tuple(x * 0.93 for x in c[:3]) + (1,), 6, 0.9)
        m2 = _ramp_mat("bg2", "paper", P["bg2"], tuple(x * 0.93 for x in P["bg2"][:3]) + (1,), 6, 0.9)
        ang = P.get("split_angle", rng.choice([0, math.pi / 2, math.radians(30), math.radians(-35)]))
        ob("bg", bm_box(S, S, 0.001), m, None, (0, 0, -0.001))
        o = ob("bg2", bm_box(S, S, 0.001), m2, None, (math.cos(ang) * S / 2 + P.get("split_off", 0) * math.cos(ang),
                                                      math.sin(ang) * S / 2 + P.get("split_off", 0) * math.sin(ang), -0.0005), (0, 0, ang))
        return
    elif kind == "grid":  # kertas grid / cutting mat
        m = _ramp_mat("bg", "paper", c, tuple(x * 0.95 for x in c[:3]) + (1,), 6, 0.9)
        ob("bg", bm_box(S, S, 0.001), m, None, (0, 0, -0.001))
        lc = mat(P.get("gridline", tuple(x * 0.8 for x in c[:3]) + (1,)), 0.9)
        step = 0.04
        n = int(max(W, H) / step) + 4
        for i in range(-n // 2, n // 2 + 1):
            ob("gx", bm_box(0.0008, max(W, H) * 1.6, 0.00001), lc, None, (i * step, 0, 0))
            ob("gy", bm_box(max(W, H) * 1.6, 0.0008, 0.00001), lc, None, (0, i * step, 0))
        return
    ob("bg", bm_box(S, S, 0.001), m, None, (0, 0, -0.001))


# ======================================================================
# cahaya + kamera + render
# ======================================================================
def lighting(kind, W, H, rng, P):
    w = bpy.data.worlds.new("w")
    bpy.context.scene.world = w
    try:
        w.use_nodes = True
    except Exception:
        pass
    bg = w.node_tree.nodes.get("Background") or w.node_tree.nodes.new("ShaderNodeBackground")
    bg.inputs["Color"].default_value = (0.8, 0.82, 0.86, 1)
    bg.inputs["Strength"].default_value = 0.18
    out = w.node_tree.nodes.get("World Output") or w.node_tree.nodes.new("ShaderNodeOutputWorld")
    w.node_tree.links.new(bg.outputs[0], out.inputs[0])
    S = max(W, H)

    def area(energy, size, loc, color=(1, 1, 1)):
        l = bpy.data.lights.new("a", "AREA")
        l.energy = energy
        l.size = size
        l.color = color
        o = bpy.data.objects.new("a", l)
        coll().objects.link(o)
        o.location = loc
        o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
        return o

    def sun(energy, angle_deg, direction, color=(1, 0.97, 0.92)):
        l = bpy.data.lights.new("s", "SUN")
        l.energy = energy
        l.angle = math.radians(angle_deg)
        l.color = color
        o = bpy.data.objects.new("s", l)
        coll().objects.link(o)
        o.rotation_euler = Vector(direction).to_track_quat("-Z", "Y").to_euler()
        return o

    side = rng.choice([-1, 1])
    if kind == "soft":       # cahaya tingkap lembut
        area(260 * S, S * 1.6, (side * S * 1.3, S * 0.4, S * 1.6))
        area(45 * S, S * 2, (-side * S, -S * 0.6, S * 2.2))
    elif kind == "top":      # kotak cahaya studio atas, bayang minimum
        # sedikit ke sisi supaya pantulan lampu terkeluar bingkai (permukaan gelap kekal gelap)
        area(320 * S, S * 1.4, (side * S * 1.1, S * 0.7, S * 1.9))
        area(80 * S, S * 1.4, (-side * S * 1.1, -S * 0.7, S * 1.9))
        bg.inputs["Strength"].default_value = 0.25
    elif kind == "sun":      # matahari keras, bayang tajam & panjang
        sun(3.2, 1.2, (side * 1.0, -0.55, -0.9))
        bg.inputs["Strength"].default_value = 0.45
    elif kind == "blinds":   # matahari melalui bidai: jalur bayang
        d = Vector((side * 0.9, -0.5, -1.0)).normalized()
        sun(3.4, 0.6, d)
        bg.inputs["Strength"].default_value = 0.45
        # bilah bidai di atas, tak nampak kamera
        hgt = 0.9
        for i in range(-10, 11):
            sa = math.radians(rng.choice([28, -32, 60]))
            ox, oy = -d.x * hgt / -d.z, -d.y * hgt / -d.z
            o = ob("slat", bm_box(S * 4, 0.035, 0.004), mat((0, 0, 0, 1)), None,
                   (ox - math.sin(sa) * i * 0.07, oy + math.cos(sa) * i * 0.07, hgt), (0, 0, sa))
            o.visible_camera = False
    elif kind == "leaf":     # bayang daun (gobo)
        d = Vector((side * 0.8, -0.6, -1.0)).normalized()
        sun(3.2, 1.0, d)
        bg.inputs["Strength"].default_value = 0.45
        hgt = 0.8
        cx, cy = -d.x * hgt / -d.z, -d.y * hgt / -d.z
        for i in range(26):
            a = rng.uniform(0, 6.28)
            rad = rng.uniform(0.1, 0.4)
            o = ob("lf", bm_sphere(1, 16, 8), mat((0, 0, 0, 1)), None,
                   (cx + S * 0.45 * side + rad * math.cos(a), cy + S * 0.3 + rad * math.sin(a), hgt),
                   (0, 0, a), (0.07, 0.025, 0.002))
            o.visible_camera = False
    elif kind == "warm":     # petang hangat
        sun(2.4, 3.0, (side * 1.0, -0.8, -0.7), (1, 0.85, 0.68))
        area(35 * S, S * 2, (-side * S, S, S * 2), (0.8, 0.88, 1))
        bg.inputs["Strength"].default_value = 0.3


    # kalibrasi: permukaan albedo a kelihatan ~a * TARGET_E
    g = GAIN.get(kind, 1.0)
    for l in bpy.data.lights:
        if not l.get("fixed"):
            l.energy *= g
    bg.inputs["Strength"].default_value *= g


def camera(W, H, scene):
    cam = bpy.data.cameras.new("cam")
    o = bpy.data.objects.new("cam", cam)
    coll().objects.link(o)
    scene.camera = o
    dist = 3.0
    o.location = (0, 0, dist)
    o.rotation_euler = (0, 0, 0)
    cam.sensor_fit = "HORIZONTAL" if W >= H else "VERTICAL"
    cam.sensor_width = 36
    cam.sensor_height = 36
    span = W if W >= H else H
    cam.lens = 36 * dist / span
    cam.clip_end = 20
    return o


def setup_render(scene, aspect, samples, scale):
    scene.render.engine = "CYCLES"
    cy = scene.cycles
    cy.samples = samples
    cy.use_adaptive_sampling = True
    cy.adaptive_threshold = 0.015
    cy.use_denoising = True
    cy.max_bounces = 8
    cy.transmission_bounces = 8
    cy.caustics_reflective = False
    cy.caustics_refractive = False
    try:
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "OPTIX"
        prefs.get_devices()
        for d in prefs.devices:
            d.use = d.type == "OPTIX"
        cy.device = "GPU"
    except Exception as e:
        print("GPU?", e)
    res = {"L": (3840, 2560), "P": (2560, 3840), "S": (3200, 3200), "W": (3840, 2160)}[aspect]
    scene.render.resolution_x, scene.render.resolution_y = res
    scene.render.resolution_percentage = scale
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = EXPOSURE
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 95


# ======================================================================
# susun atur
# ======================================================================
def footprint(g):
    bpy.context.view_layer.update()
    xs, ys = [], []
    inv = g.matrix_world.inverted()
    def walk(o):
        for c in o.children:
            if c.type in ("MESH", "FONT"):
                for v in c.bound_box:
                    p = inv @ (c.matrix_world @ Vector(v))
                    xs.append(p.x)
                    ys.append(p.y)
            walk(c)
    walk(g)
    if not xs:
        return 0.01, 0.01, 0, 0
    return max(xs) - min(xs), max(ys) - min(ys), (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2


def _corners(x, y, w, d, a):
    ca, sa = math.cos(a), math.sin(a)
    return [(x + ca * dx - sa * dy, y + sa * dx + ca * dy) for dx, dy in
            ((w / 2, d / 2), (-w / 2, d / 2), (-w / 2, -d / 2), (w / 2, -d / 2))]


def _overlap(A, B, gap):
    """SAT antara dua segi empat berputar (x, y, w, d, a)."""
    for (x, y, w, d, a) in (A, B):
        for ang in (a, a + math.pi / 2):
            ax = (math.cos(ang), math.sin(ang))
            pa = [p[0] * ax[0] + p[1] * ax[1] for p in _corners(*A)]
            pb = [p[0] * ax[0] + p[1] * ax[1] for p in _corners(*B)]
            if max(pa) + gap < min(pb) or max(pb) + gap < min(pa):
                return False
    return True


def layout(items, W, H, rng, mode, keepouts=(), gap=0.018, margin=0.03):
    """items: dict(g, w, d, fixed=(x,y,a)|None, bleed, region). Letak & kembalikan senarai yang diterima."""
    placed = [(*k, 0.0) if len(k) == 4 else k for k in keepouts]
    out = []
    order = sorted(items, key=lambda it: (it.get("fixed") is None, -it["w"] * it["d"]))
    for it in order:
        w, d = it["w"], it["d"]
        ok = False
        for attempt in range(1500):
            if it.get("fixed"):
                x, y, a = it["fixed"]
            else:
                if mode == "knolling":
                    a = rng.choice([0, math.pi / 2]) + math.radians(rng.uniform(-0.6, 0.6))
                elif mode == "diagonal":
                    a = math.radians(rng.choice([45, -135]) + rng.uniform(-6, 6))
                elif mode == "radial":
                    a = None
                else:
                    a = rng.uniform(-math.pi, math.pi) if it.get("free_rot", True) else math.radians(rng.uniform(-12, 12))
                rx0, rx1, ry0, ry1 = it.get("region", (-W / 2, W / 2, -H / 2, H / 2))
                bleed = it.get("bleed", 0.0)
                x = rng.uniform(rx0 - bleed * w, rx1 + bleed * w)
                y = rng.uniform(ry0 - bleed * d, ry1 + bleed * d)
                if mode == "radial":
                    a = math.atan2(y, x) + math.pi / 2
                if mode == "diagonal" and abs(x * 0.6 - y) > H * 0.32:
                    continue
            cs = _corners(x, y, w, d, a)
            if not it.get("fixed"):
                bleed = it.get("bleed", 0.0)
                lim_x, lim_y = W / 2 - margin, H / 2 - margin
                if bleed:
                    inside = sum(1 for px, py in cs if abs(px) <= lim_x and abs(py) <= lim_y)
                    cx_in = abs(x) <= W / 2 - min(w, d) * 0.2 and abs(y) <= H / 2 - min(w, d) * 0.2
                    if inside < 2 or not cx_in:
                        continue
                elif any(abs(px) > lim_x or abs(py) > lim_y for px, py in cs):
                    continue
            if any(_overlap((x, y, w, d, a), p, gap) for p in placed):
                if it.get("fixed"):
                    ok = True  # yang tetap sentiasa diterima
                    break
                continue
            ok = True
            break
        if not ok:
            # tak muat: buang
            for c in list(it["g"].children_recursive):
                bpy.data.objects.remove(c, do_unlink=True)
            bpy.data.objects.remove(it["g"], do_unlink=True)
            continue
        g = it["g"]
        ox, oy = it["off"]
        ca, sa = math.cos(a), math.sin(a)
        g.location = (x - (ca * ox - sa * oy), y - (sa * ox + ca * oy), it.get("z", 0.0))
        g.rotation_euler = (0, 0, a)
        placed.append((x, y, w, d, a))
        out.append(it)
    return out
