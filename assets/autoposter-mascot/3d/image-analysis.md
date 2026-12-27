# Image analysis — AutoPoster mascot

Reference: `ref/reference.png` (hero pose, 3x crop of the character sheet).
Extra orthographic-ish views from the same sheet: `ref/ref-front.png`, `ref/ref-side.png`,
`ref/ref-back.png`, `ref/ref-34-left.png`, `ref/ref-34-right.png`.
Measurements below are pixels on the 3x crops of the back and side views (same scale).

## Layer 1 — Identification & classification
- Observed: a stylized brand mascot figure, single body volume with a face panel, two stub arms,
  two stub feet, holding a flat post card (image icon + text lines) in the figure's left hand
  (viewer's right). Toon / flat-vector illustration with a thick dark outline.
- Work type: mascot figurine. Broad class: stylized character toy. `primaryDomain`: `object`
  (no human anatomy: no neck, no limb joints, no fingers) — inference: the `character` track
  (head units, facial landmarks) does not apply; a toy-figure object profile does.
- Confidence: 0.9.

## Layer 2 — Overall form & silhouette
- Body: one rounded cuboid ("superellipsoid / rounded box"). Back view width 474, height ~400
  (y 50→450), side-view depth ~380 (excluding the face panel and arm). Ratio W:H:D ≈ 1 : 0.85 : 0.8.
- Corner rounding radius ≈ 0.22 × width (top rows: width 323 at y=50, 424 at y=100).
- Symmetry: body bilateral; pose asymmetric (one arm thumbs-up, other arm holds the card).
- Shape language: geometric-soft (rounded primitives, no sharp edges).

## Layer 3 — Macro → meso → micro
- Macro: `body` (rounded box) · `face-panel` (white rounded-rect plate on the front) ·
  `arm-r` (thumbs-up fist) · `arm-l` (holding hand) · `foot-l`, `foot-r` · `post-card` (prop).
- Meso: face → `eye-l` (vertical ellipse, open), `eye-r` (wink: curved stroke), `mouth`
  (open D-shape with pink tongue); arm-r → `fist` + `thumb`; post-card → `card-plate`,
  `image-frame` (peach panel), `mountains`, `sun`, `text-line-1`, `text-line-2`.
- Micro: dark outline on every part (toon outline), 3 orange "spark" strokes above-right (2D
  motion marks — inference: an effect, not a solid part; optional).

## Layer 4 — Spatial relationships
- `<face-panel, embedded-in, body front>` — protrudes slightly (side view shows a curved white
  plate proud of the front surface); covers ~62% of body width, upper 55% of the front.
- `<foot-l/r, attached-to, body underside>` — short rounded cylinders/capsules, overlap.
- `<arm-r, attached-to, body lateral (figure right), mid height>` — fist + raised thumb.
- `<arm-l, attached-to, body lateral (figure left), upper-mid>`; `<post-card, held-by, arm-l>`,
  card tilted ~ -14° (roll) and angled toward the viewer, in front of the body's lower right.

## Layer 5 — Materials & surface (PBR)
- body/arms/feet: vivid orange plastic, dielectric, metalness 0, roughness ~0.55 (satin vinyl toy).
- face-panel, card-plate: white, metalness 0, roughness ~0.4.
- eyes/wink/outline/text lines: near-black #111111, roughness 0.6.
- mouth tongue: pink #FF8A9A; card image: peach #FFE2C6 with orange mountains/sun.
- Inference: the illustration is flat-shaded; the 3D model should read as a toon/vinyl toy, so a
  toon-style outline (inverted-hull) is the identity carrier for "bold outline".

## Layer 6 — Color & finish
- Orange #FF6A00 (vivid, mid-high value), black #111111, white #FFFFFF, peach #FFE2C6,
  pink #FF8A9A. Finish: satin, no gradients in the source (flat fills).

## Layer 7 — Identity-defining features
1. Rounded-box body proportion (W:H:D ≈ 1:0.85:0.8) and big corner radius.
2. White face panel with one open eye + one wink + open smiling mouth (pink tongue).
3. Thick dark outline around every part.
4. Thumbs-up fist on the figure's right.
5. Post card with image icon + two text lines, held on the figure's left, tilted.
6. Two short feet, no legs.

## Layer 8 — Uncertainty & single-image limits
- Body depth and back shape come from the sheet's side/back views (drawn, not photographed);
  they agree with each other within ~5%. Back is plain orange (confirmed by back view).
- Thickness of the post card: hidden — assume thin plate (~4% of body width).
- Spark strokes are 2D effect marks: omitted from geometry (flag as stylization).
- Exact fist/thumb geometry is stylized and partially occluded: approximate with capsules.
