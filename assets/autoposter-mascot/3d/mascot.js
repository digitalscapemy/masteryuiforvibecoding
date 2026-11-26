// AutoPoster mascot — procedural Three.js model (code only, no mesh files).
// Proportions from object-sculpt-spec.json / image-analysis.md:
//   units: body width = 1.0, +Y up, +Z forward (face), figure's own left = +X.
//   body W:H:D = 1 : 1.0 : 0.8 (hero pose: body is about as tall as wide), corner radius ~0.24 W,
//   feet ~0.15 W tall. Part positions measured on ref/reference.png (x/765, y/820 of the body box).
//
// Ink lines are NOT geometry. Every part carries `userData.inkGroup`; the viewer draws one line
// wherever the visible ink group changes (part against part, part against background). Parts that
// share a group (features on the face screen, prints on the card) get no line between them.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const PALETTE = {
  orange: 0xff6a00,
  white: 0xffffff,
  black: 0x111111,
  pink: 0xff8a9a,
  peach: 0xffe2c6,
};

// Shading: volumes (body, fist, hand, feet) get soft smooth Lambert shading -- a toon ramp on a
// rounded box gave jagged, faceted shadow bands. Flat printed parts (face screen + features, card
// and its print) are unlit, so they stay pure illustration colours from every angle.
function makeMaterials() {
  const m = { flat: {} };
  for (const [k, c] of Object.entries(PALETTE)) {
    m[k] = new THREE.MeshLambertMaterial({ color: c });
    m.flat[k] = new THREE.MeshBasicMaterial({ color: c });
  }
  return m;
}

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function plate(shape, depth, bevel) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 24,
  });
  g.computeVertexNormals();
  return g;
}

/** One named part. `ink` = the ink group it belongs to (default: its own name). */
function part(name, geometry, material, { ink = name } = {}) {
  const g = new THREE.Group();
  g.name = name;
  g.userData.inkGroup = ink;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = `${name}-mesh`;
  g.add(mesh);
  return g;
}

function ellipsoid(rx, ry, rz) {
  const g = new THREE.SphereGeometry(1, 48, 32);
  g.scale(rx, ry, rz);
  return g;
}

export function createAutoPosterMascot() {
  const mats = makeMaterials();
  const root = new THREE.Group();
  root.name = 'autoposter-mascot';
  const FACE = { ink: 'body' }; // face frame is already black geometry: no ink between face and body
  const CARD = { ink: 'card' };

  const BODY = { w: 1.0, h: 1.0, d: 0.8, r: 0.24 };
  const FOOT_H = 0.15;
  const bodyY = FOOT_H + BODY.h / 2 - 0.03;

  // ---- body (pivot at body centre; everything else hangs off it) ---------------------------
  const body = part('body', new RoundedBoxGeometry(BODY.w, BODY.h, BODY.d, 8, BODY.r), mats.orange);
  body.position.set(0, bodyY, 0);
  root.add(body);
  const front = BODY.d / 2;

  // ---- face panel ---------------------------------------------------------------------------
  const face = new THREE.Group();
  face.name = 'face';
  face.position.set(0, 0.07, front - 0.02);
  body.add(face);
  // thick black frame around the white screen: a designed border (thicker than an ink line),
  // so it is real geometry.
  const frame = part('face-frame', plate(roundedRect(0.69 + 0.07, 0.48 + 0.07, 0.2), 0.016, 0.01), mats.flat.black, FACE);
  frame.position.z = -0.004;
  face.add(frame);
  const screen = part('face-panel', plate(roundedRect(0.69, 0.48, 0.17), 0.02, 0.012), mats.flat.white, FACE);
  screen.position.z = 0.01;
  face.add(screen);
  const FZ = 0.044; // face front surface, local to `face`

  const eye = part('eye-open', ellipsoid(0.058, 0.077, 0.02), mats.flat.black, FACE);
  eye.position.set(-0.16, 0.021, FZ);
  face.add(eye);

  const winkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.262, 0.08, FZ), new THREE.Vector3(0.19, 0.064, FZ + 0.004),
    new THREE.Vector3(0.132, 0.014, FZ + 0.006), new THREE.Vector3(0.19, -0.004, FZ + 0.004),
    new THREE.Vector3(0.262, -0.014, FZ),
  ]);
  const wink = part('eye-wink', new THREE.TubeGeometry(winkCurve, 48, 0.021, 10, false), mats.flat.black, FACE);
  face.add(wink);
  for (const p of [winkCurve.points[0], winkCurve.points[4]]) { // round caps
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.021, 12, 8), mats.flat.black);
    cap.position.copy(p);
    wink.add(cap);
  }

  // mouth: open "D" (flat top, round bottom) with a pink tongue in the lower half
  const mouthShape = new THREE.Shape();
  mouthShape.moveTo(-0.085, 0);
  mouthShape.lineTo(0.085, 0);
  mouthShape.absellipse(0, 0, 0.085, 0.12, 0, -Math.PI, true);
  // mouth group pivots on the mouth's flat top edge, so scaling Y opens/closes the mouth downward
  const mouthG = new THREE.Group();
  mouthG.name = 'mouth-pivot';
  mouthG.position.set(0.017, -0.04, 0);
  face.add(mouthG);
  const mouth = part('mouth', plate(mouthShape, 0.004, 0.006), mats.flat.black, FACE);
  mouth.position.set(0, 0, FZ - 0.006);
  mouthG.add(mouth);
  const tongueShape = new THREE.Shape();
  tongueShape.absellipse(0, 0, 0.058, 0.048, 0, Math.PI * 2, false);
  const tongue = part('tongue', plate(tongueShape, 0.004, 0.003), mats.flat.pink, FACE);
  tongue.position.set(0, -0.07, FZ + 0.002);
  mouthG.add(tongue);

  // ---- arms ---------------------------------------------------------------------------------
  // figure's right (-X): thumbs-up fist
  const armR = new THREE.Group();
  armR.name = 'arm-r';
  armR.position.set(-0.45, -0.2, 0.38);
  body.add(armR);
  // mitten: a soft rounded block + a thumb, one ink group so they read as one outlined hand
  const fist = part('fist', new RoundedBoxGeometry(0.27, 0.29, 0.26, 6, 0.11), mats.orange, { ink: 'hand-r' });
  fist.rotation.z = 0.12;
  armR.add(fist);
  const thumb = part('thumb', new THREE.CapsuleGeometry(0.06, 0.11, 8, 24), mats.orange, { ink: 'hand-r' });
  thumb.position.set(-0.03, 0.17, 0.04);
  thumb.rotation.z = 0.35;
  armR.add(thumb);

  // figure's left (+X): hand gripping the post card
  const armL = new THREE.Group();
  armL.name = 'arm-l';
  armL.position.set(0.53, -0.05, 0.42);
  body.add(armL);

  // ---- post card (held prop, child of the left hand so it moves with it) ------------------
  const card = new THREE.Group();
  card.name = 'post-card';
  card.position.set(-0.13, -0.26, 0.04);
  card.rotation.set(0, -0.2, -0.2); // yaw toward the viewer, roll ~ -11 deg (top edge drops to the right)
  armL.add(card);
  card.add(part('card-plate', plate(roundedRect(0.52, 0.48, 0.06), 0.008, 0.005), mats.flat.white, CARD));
  const CZ = 0.015;
  const img = part('card-image', plate(roundedRect(0.4, 0.21, 0.03), 0.002, 0), mats.flat.orange, CARD);
  img.position.set(0, 0.08, CZ);
  card.add(img);
  const mShape = new THREE.Shape();
  mShape.moveTo(-0.2, -0.105); mShape.lineTo(-0.2, -0.06); mShape.lineTo(-0.08, 0.04); mShape.lineTo(0.03, -0.04);
  mShape.lineTo(0.09, 0.0); mShape.lineTo(0.2, -0.08); mShape.lineTo(0.2, -0.105); mShape.lineTo(-0.2, -0.105);
  const mountains = part('card-mountains', plate(mShape, 0.002, 0), mats.flat.peach, CARD);
  mountains.position.set(0, 0.08, CZ + 0.002);
  card.add(mountains);
  const sun = part('card-sun', new THREE.CircleGeometry(0.032, 24), mats.flat.white, CARD);
  sun.position.set(0.12, 0.12, CZ + 0.003);
  card.add(sun);
  [[0.34, -0.1], [0.22, -0.16]].forEach(([w, y], i) => {
    const line = part(`card-line-${i + 1}`, new RoundedBoxGeometry(w, 0.032, 0.006, 2, 0.003), mats.flat.black, CARD);
    line.position.set(-0.19 + w / 2, y, CZ);
    card.add(line);
  });
  const hand = part('hand-left', ellipsoid(0.1, 0.09, 0.09), mats.orange);
  hand.position.set(0, 0, 0.11); // in front of the card's top edge, gripping it
  armL.add(hand);

  // ---- feet ---------------------------------------------------------------------------------
  const feet = [];
  for (const [side, x] of [['r', -0.19], ['l', 0.16]]) {
    const foot = part(`foot-${side}`, new RoundedBoxGeometry(0.25, FOOT_H + 0.06, 0.3, 6, 0.1), mats.orange);
    foot.position.set(x, FOOT_H / 2, 0.04);
    root.add(foot);
    feet.push(foot);
  }

  root.userData = {
    body, bodyY, face, eye, wink, mouthG, armR, armL, card, feet, materials: mats,
    rest: { armR: armR.position.clone(), armL: armL.position.clone(), feetY: FOOT_H / 2 },
  };
  return root;
}

/** Ink group of a mesh: the nearest ancestor (or itself) that declares one. */
export function inkGroupOf(object) {
  for (let o = object; o; o = o.parent) if (o.userData?.inkGroup) return o.userData.inkGroup;
  return null;
}

// ---- animation ----------------------------------------------------------------------------
const TAU = Math.PI * 2;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const bump = (x, a, b) => (x < a || x > b ? 0 : Math.sin(Math.PI * (x - a) / (b - a))); // 0 -> 1 -> 0 over [a, b]

/**
 * Non-stop cute loop, purely a function of time `t` (seconds), so it never drifts and can be
 * scrubbed or exported frame by frame. Layers:
 *  - hop: anticipation squash -> jump with stretch -> landing squash (volume kept: sx = 1/sqrt(sy))
 *  - sway + slow look-around of the whole figure, head tilt in rhythm with the hop
 *  - thumbs-up pump on the right hand, card wave on the left
 *  - blink every ~3.2 s (open eye squeezes shut), happy mouth chatter
 *  - little foot kick in the air
 */
export function animateMascot(mascot, t) {
  const { body, bodyY, eye, mouthG, armR, armL, feet, rest } = mascot.userData;
  const HOP = 1.4;                       // seconds per hop
  const p = (t % HOP) / HOP;             // hop phase 0..1

  // hop + squash & stretch (pivot = ground, the root origin)
  const air = bump(p, 0.18, 0.66);
  const sy = 1 - 0.08 * bump(p, 0.0, 0.18) - 0.1 * bump(p, 0.66, 0.86) + 0.05 * air;
  const sxz = 1 / Math.sqrt(sy);
  mascot.scale.set(sxz, sy, sxz);
  mascot.position.y = 0.13 * air;

  // sway every two hops + slow look around
  mascot.rotation.z = 0.05 * Math.sin(TAU * t / (2 * HOP));
  mascot.rotation.y = 0.28 * Math.sin(TAU * t / 7);
  body.position.y = bodyY;
  body.rotation.z = 0.06 * Math.sin(TAU * t / (2 * HOP) + 0.6);
  body.rotation.x = -0.05 * air;         // nods up a little in the air

  // thumbs-up pump (twice per hop) and card wave
  const pump = Math.max(0, Math.sin(TAU * t * 2 / HOP));
  armR.position.set(rest.armR.x, rest.armR.y + 0.04 * pump, rest.armR.z);
  armR.rotation.z = -0.1 + 0.22 * pump;
  armL.position.set(rest.armL.x, rest.armL.y + 0.03 * Math.sin(TAU * t / HOP + 1.2), rest.armL.z);
  armL.rotation.z = 0.1 * Math.sin(TAU * t / (2 * HOP) + 1);
  armL.rotation.y = 0.12 * Math.sin(TAU * t / 3.5);

  // blink: quick close/open every 3.2 s
  const b = (t % 3.2) / 3.2;
  eye.scale.y = 1 - 0.9 * bump(b, 0.0, 0.05);

  // mouth: open wider in the air, little chatter on the ground
  mouthG.scale.y = 1 + 0.25 * air + 0.08 * Math.sin(TAU * t * 2.2) * (1 - air);

  // feet: kick back alternately while airborne
  feet.forEach((f, i) => {
    f.position.y = rest.feetY + 0.03 * air * (i ? clamp01(Math.sin(TAU * p)) : clamp01(-Math.sin(TAU * p)) + 0.4);
    f.rotation.x = -0.35 * air * (i ? 0.6 : 1);
  });
}
