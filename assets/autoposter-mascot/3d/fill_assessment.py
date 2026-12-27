"""Fill the img2threejs pre-spec assessment from image-analysis.md (observed values)."""
import json

p = "assessment.json"
a = json.load(open(p, encoding="utf-8"))
pa = a["preSpecAssessment"]

pa["objectClass"] = {
    "primaryType": "mascot figurine (stylized vinyl toy)",
    "primaryDomain": "object",
    "formLanguage": ["sculptural", "character-like"],
    "structureKind": ["compound object", "articulated assembly"],
    "motionPotential": ["whole-object transform", "articulated"],
    "materialFamilies": ["plastic"],
    "notes": "Rounded-box body with a front face panel, two stub arms (thumbs-up fist, card-holding "
             "hand), two stub feet, and a held post-card prop. No human anatomy (no neck/limb joints), "
             "so the object track is used, not the character head-unit track.",
}
pa["complexity"] = {
    "tier": "moderate",
    "scores": {"silhouetteComplexity": 1, "componentCount": 2, "hierarchyDepth": 2,
               "repetitionDensity": 0, "materialLayerCount": 2, "localDetailDensity": 1,
               "occlusionRisk": 1, "actionReadinessNeed": 1},
    "estimatedCounts": {"macroComponents": 6, "mesoComponents": 9, "microFeatureGroups": 2,
                        "materialLayers": 5, "repetitionSystems": 0},
    "reasoning": [
        "Back view: body width 474px, height ~400px; side view depth ~380px -> W:H:D = 1:0.85:0.8.",
        "Corner radius ~0.22 x width (width 323px at y=50, 424px at y=100 on the back view).",
        "Six macro parts (body, face panel, 2 arms, 2 feet) + post-card prop; flat colours, no texture.",
    ],
}
pa["specDepthDecision"].update({
    "requiredDepth": "moderate",
    "needsActionReadyHierarchy": True,
    "rationale": "Several distinct parts with a shallow hierarchy (body -> face/arms/feet, arm -> card).",
})
pa["unknownsToResolveBeforeImplementation"] = [
    "Post-card thickness is hidden in every view: assume a thin plate (~4% of body width).",
    "Fist/thumb shape is stylized and partly occluded: approximate with capsules + ellipsoid.",
    "Spark strokes are 2D effect marks: omitted from geometry (stylization, reported).",
]

qc = a["qualityContract"]
qc["definitionOfDone"] = [
    "Front view reads as the reference: orange rounded-box body, white face panel with one open eye, "
    "one wink and an open pink-tongue smile, thumbs-up on the figure's right, post card on its left.",
    "Side and back views match the sheet: plain orange back, face panel proud of the front surface.",
    "Every part carries a dark toon outline (inverted hull) like the illustration.",
]
qc["visualDeltaChecks"] = [
    "body W:H:D within 10% of 1:0.85:0.8",
    "face panel covers ~62% of body width and the upper ~55% of the front",
    "card tilted about -14 deg roll, in front of the lower body on the figure's left",
]
json.dump(a, open(p, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("assessment filled")
