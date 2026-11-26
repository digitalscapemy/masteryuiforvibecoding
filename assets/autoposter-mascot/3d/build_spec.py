"""Author object-sculpt-spec.json for the AutoPoster mascot from spec-skeleton.json.

Units: body width = 1.0. Frame: +Y up, +Z forward (the face), figure's own left = +X.
Proportions measured on the sheet's back/side views (see image-analysis.md):
body W:H:D = 1 : 0.85 : 0.8, corner radius ~0.22 W, feet ~0.17 W tall.
"""
import copy
import json
import math

SK = json.load(open("spec-skeleton.json", encoding="utf-8"))
TEMPLATE = SK["componentTree"][0]
MAT_TEMPLATE = SK["materials"][0]

ORANGE, WHITE, BLACK, PINK, PEACH = "#FF6A00", "#FFFFFF", "#111111", "#FF8A9A", "#FFE2C6"
BODY_W, BODY_H, BODY_D = 1.0, 0.85, 0.8
FOOT_H = 0.17
BODY_Y = FOOT_H + BODY_H / 2 - 0.03          # body centre (slight overlap with the feet)
FRONT_Z = BODY_D / 2                         # body front plane (relative to body centre)


def rounded_rect(w, h, r, n=6, cx=0.0, cy=0.0):
    pts = []
    for qx, qy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        ox, oy = cx + qx * (w / 2 - r), cy + qy * (h / 2 - r)
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n)
            pts.append([round(ox + r * math.cos(a), 4), round(oy + r * math.sin(a), 4)])
    return pts


def d_shape(w, h, n=10):
    """Open-mouth 'D': flat top edge, round bottom."""
    pts = [[-w / 2, 0.0], [w / 2, 0.0]]
    for i in range(1, n):
        a = math.radians(-180 * i / n)
        pts.append([round(w / 2 * math.cos(a), 4), round(h * math.sin(a), 4)])
    return pts


def comp(cid, name, level, role, primitive, material, parent, pos, rot=(0, 0, 0), dims=(1, 1, 1),
         descriptor=None, topology=("assembled-solid", "Separate rigid part assembled onto the body."),
         importance=0.8, confidence=0.8, anim="static-part", detail=None):
    c = copy.deepcopy(TEMPLATE)
    c.update({
        "id": cid, "name": name, "level": level, "role": role, "primitive": primitive,
        "importance": importance, "confidence": confidence,
        "topologyClass": topology[0], "topologyRationale": topology[1],
        "parent": parent, "material": material, "materialLayers": [material],
        "dimensions": {"width": dims[0], "height": dims[1], "depth": dims[2], "units": "body-width",
                       "confidence": confidence},
        "transform": {"position": list(pos), "rotation": list(rot), "scale": list(dims)},
        "evidenceRefs": ["full-object"],
        "fidelityTier": "form",
    })
    gd = c["geometryDescriptor"]
    gd["topologyIntent"] = "stylized toy form, smooth shading"
    gd["edgeTreatment"] = {"type": "rounded", "bevelRadius": 0.0, "segments": 1}
    if descriptor:
        gd.update(descriptor)
    c["actionProfile"]["animationRole"] = anim
    c["actionProfile"]["pivot"]["mode"] = "center"
    c["actionProfile"]["destruction"]["fractureGroup"] = cid
    c["localFeatures"] = []
    if detail:
        c["localFeatures"].append(detail)
    return c


comps = []

# --- body: rounded box as an implicit surface (box ∩ ellipsoid 1.3x the half-sizes) ---------
hx, hy, hz = BODY_W / 2, BODY_H / 2, BODY_D / 2
k = 1.3
comps.append(comp(
    "body", "Body", "macro", "body", "box", "orange", None, (0, BODY_Y, 0),
    descriptor={"sdf": {
        "primitives": [
            {"id": "core", "type": "box", "size": [BODY_W, BODY_H, BODY_D]},
            {"id": "round", "type": "ellipsoid", "radii": [hx * k, hy * k, hz * k]},
        ],
        "operations": [{"id": "body", "type": "intersect", "left": "core", "right": "round"}],
        "resolution": 64,
        "bounds": {"min": [-0.55, -0.48, -0.45], "max": [0.55, 0.48, 0.45]},
    }},
    topology=("implicit", "One continuous rounded-box mass: box intersected with an ellipsoid at 1.3x "
                          "the half-sizes gives flat faces with large rounded edges and corners."),
    importance=1.0, confidence=0.85, anim="root",
    detail={"id": "body-corner-rounding", "kind": "bevel", "description": "large corner radius ~0.22 W",
            "effect": "rounded edges from the ellipsoid intersection"},
))

# --- face panel -----------------------------------------------------------------------------
FACE_W, FACE_H, FACE_Y = 0.68, 0.42, 0.10      # centre 0.10 above body centre
comps.append(comp(
    "face-panel", "Face panel", "macro", "face", "extrude", "white", "body", (0, FACE_Y, FRONT_Z - 0.035),
    descriptor={"profile2D": {"points": rounded_rect(FACE_W, FACE_H, 0.13), "depth": 0.06}},
    importance=0.95, anim="face",
    detail={"id": "face-panel-proud", "kind": "contour",
            "description": "white plate proud of the front surface by ~0.025 W"},
))
FZ = FRONT_Z + 0.03                            # face front surface
comps.append(comp(
    "eye-open", "Open eye", "meso", "eye", "ellipsoid", "black", "body", (-0.12, FACE_Y + 0.03, FZ),
    dims=(0.085, 0.12, 0.03), importance=0.9, anim="blink",
))
comps.append(comp(
    "eye-wink", "Wink eye", "meso", "eye", "tube", "black", "body", (0.0, 0.0, 0.0),
    descriptor={"tubePath": {"points": [[0.17, FACE_Y + 0.07, FZ], [0.115, FACE_Y + 0.035, FZ + 0.004],
                                        [0.105, FACE_Y + 0.02, FZ + 0.004], [0.115, FACE_Y + 0.005, FZ + 0.004],
                                        [0.17, FACE_Y - 0.03, FZ]],
                             "radius": 0.016, "radialSegments": 10}},
    importance=0.9, anim="blink",
))
comps.append(comp(
    "mouth", "Mouth", "meso", "mouth", "extrude", "black", "body", (0.01, FACE_Y - 0.06, FZ - 0.005),
    descriptor={"profile2D": {"points": d_shape(0.13, 0.1), "depth": 0.012}}, importance=0.9, anim="talk",
))
comps.append(comp(
    "tongue", "Tongue", "micro", "mouth", "extrude", "pink", "body", (0.01, FACE_Y - 0.06, FZ + 0.006),
    descriptor={"profile2D": {"points": d_shape(0.095, 0.075), "depth": 0.006}}, importance=0.7, anim="talk",
))

# --- arms -----------------------------------------------------------------------------------
comps.append(comp(
    "fist", "Thumbs-up fist (figure right)", "macro", "arm", "ellipsoid", "orange", "body",
    (-0.53, -0.1, 0.12), dims=(0.26, 0.24, 0.26), importance=0.85, anim="wave",
))
comps.append(comp(
    "thumb", "Thumb", "meso", "arm", "ellipsoid", "orange", "body",
    (-0.56, 0.06, 0.13), rot=(0, 0, 0.25), dims=(0.12, 0.2, 0.12), importance=0.8, anim="wave",
))
comps.append(comp(
    "hand-left", "Card-holding hand (figure left)", "macro", "arm", "ellipsoid", "orange", "body",
    (0.5, 0.06, 0.3), dims=(0.22, 0.19, 0.2), importance=0.8, anim="hold",
))

# --- feet -----------------------------------------------------------------------------------
for side, x in (("r", -0.17), ("l", 0.17)):
    comps.append(comp(
        f"foot-{side}", f"Foot ({'figure right' if side == 'r' else 'figure left'})", "macro", "foot",
        "ellipsoid", "orange", "body", (x, -BODY_Y + FOOT_H / 2 + 0.01, 0.04),
        dims=(0.26, FOOT_H + 0.05, 0.34), importance=0.75, anim="step",
    ))

# --- post card (held prop) ------------------------------------------------------------------
CARD_ROT = (0.0, -0.25, -0.24)                 # yaw toward the viewer, roll ~ -14 deg
comps.append(comp(
    "card", "Post card", "macro", "prop", "extrude", "white", "body", (0.42, -0.14, 0.44), rot=CARD_ROT,
    descriptor={"profile2D": {"points": rounded_rect(0.44, 0.36, 0.05, cy=0.0), "depth": 0.035}},
    importance=0.85, anim="held-prop",
))
CZ = 0.04                                      # card front, local to the card pivot
comps.append(comp(
    "card-image", "Card image panel", "meso", "prop", "extrude", "peach", "card", (0, 0.06, CZ),
    descriptor={"profile2D": {"points": rounded_rect(0.34, 0.16, 0.025), "depth": 0.004}}, importance=0.7,
))
comps.append(comp(
    "card-mountains", "Card mountains", "micro", "prop", "extrude", "orange", "card", (0, 0.06, CZ + 0.004),
    descriptor={"profile2D": {"points": [[-0.17, -0.08], [-0.07, 0.02], [0.0, -0.03], [0.05, 0.0],
                                         [0.17, -0.08]], "depth": 0.003}}, importance=0.6,
))
comps.append(comp(
    "card-sun", "Card sun", "micro", "prop", "ellipsoid", "orange", "card", (0.11, 0.1, CZ + 0.006),
    dims=(0.045, 0.045, 0.01), importance=0.5,
))
for i, (w, y) in enumerate(((0.32, -0.07), (0.22, -0.12))):
    comps.append(comp(
        f"card-line-{i + 1}", f"Card text line {i + 1}", "micro", "prop", "box", "black", "card",
        (-0.06 + w / 2 - 0.1, y, CZ), dims=(w, 0.025, 0.008), importance=0.5,
    ))


def material(mid, name, color, rough):
    m = copy.deepcopy(MAT_TEMPLATE)
    m.update({"id": mid, "name": name, "type": "standard", "baseColor": color, "color": color,
              "roughness": rough, "metalness": 0.0})
    m["albedo"] = {"dominant": color, "secondary": [color], "samplingNotes": "flat illustration fill"}
    m["colorVariation"] = {"palette": [color], "pattern": "none", "amplitude": 0.0, "heightCorrelation": 0.0}
    return m


spec = copy.deepcopy(SK)
spec["componentTree"] = comps
spec["materials"] = [
    material("orange", "Orange vinyl", ORANGE, 0.55),
    material("white", "White vinyl", WHITE, 0.4),
    material("black", "Black paint", BLACK, 0.6),
    material("pink", "Pink tongue", PINK, 0.5),
    material("peach", "Peach print", PEACH, 0.6),
]
spec["coordinateFrame"] = {"up": "+Y", "forward": "+Z", "handedness": "right",
                           "characterLeft": "+X", "units": "body width = 1.0"}
spec["assumptions"] = [
    "Spark strokes are 2D motion marks and are not modelled.",
    "Card thickness is hidden in every view; a thin plate is assumed.",
    "Toon outline of the illustration is a look-dev effect (inverted hull in the viewer), not geometry.",
]
json.dump(spec, open("object-sculpt-spec.json", "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print(len(comps), "components")
