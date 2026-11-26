import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

// ---------- which version / mode ----------
// Each page sets window.MASCOT before loading this file:
//   index.html  { logos: true }                 interactive, with the social-media logos
//   plain.html  { logos: false }                interactive, mascot only
//   loop.html   { logos: false, mode: 'loop' }  the cute 15 s seamless loop (video preview)
// URL overrides: ?logos=0|1, ?bg=000000, ?render=1&size=1080&ss=2 (frame-exact render, used by tools/render.mjs)
const params = new URLSearchParams(location.search);
const CFG = Object.assign({ logos: true, mode: 'interactive' }, window.MASCOT || {});
if (params.has('logos')) CFG.logos = params.get('logos') !== '0';
const RENDER = params.get('render') === '1';
const LOOP = CFG.mode === 'loop' || RENDER;
if (LOOP) CFG.logos = false;                     // the logo parade is not a 15 s loop (yet)
const $ = id => document.getElementById(id);
const on = (id, fn) => { const el = $(id); if (el) el.onclick = fn; return el; };
const OUT = +(params.get('size') || 1080);       // video frame size (square)
const SS = RENDER ? +(params.get('ss') || 1) : 1; // supersampling for the render

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
if (LOOP) {                                       // fixed square frame; CSS scales it to fit
  renderer.setPixelRatio(1);
  renderer.setSize(OUT * SS, OUT * SS, false);
} else {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
}
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = false;            // only the soft blob below, no cast shadows
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
($('stage') || document.body).appendChild(renderer.domElement);

const scene = new THREE.Scene();
// background colour: ?bg=000000 (hex, or "black" / "white"), default white
const BG = (params.get('bg') || CFG.bg || 'ffffff').replace(/^#/, '');
const BG_COLOR = /^[0-9a-f]{6}$/i.test(BG) ? '#' + BG : BG;
scene.background = new THREE.Color(BG_COLOR);
if (params.has('bg') || CFG.bg) document.body.style.background = BG_COLOR;
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(30, LOOP ? 1 : innerWidth / innerHeight, 0.1, 100);
// logos need room around the mascot; without them the camera comes closer
const HOME = CFG.logos ? new THREE.Vector3(0, 0.5, 9.8) : new THREE.Vector3(0, 0.45, 7.6);
camera.position.copy(HOME);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.25, 0);
controls.enableDamping = true;
controls.minDistance = 3.5;
controls.maxDistance = 14;
controls.update();

// lights: soft key from top-left (highlight on upper-left of ball), fill, rim
const key = new THREE.DirectionalLight(0xffffff, 2.2);
key.position.set(-1.2, 6, 2.2);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.radius = 12;
key.shadow.blurSamples = 20;
key.shadow.camera.left = -3; key.shadow.camera.right = 3;
key.shadow.camera.top = 3; key.shadow.camera.bottom = -3;
key.shadow.bias = -0.0002; key.shadow.normalBias = 0.02;
scene.add(key);
const fill = new THREE.DirectionalLight(0xfff1e0, 0.6);
fill.position.set(4, 1, 3);
scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 0.8);
rim.position.set(0, 3, -5);
scene.add(rim);
scene.add(new THREE.HemisphereLight(0xffffff, 0xffd2a8, 0.5));

// ---------- materials ----------
const orange = new THREE.MeshPhysicalMaterial({
  color: 0xff7a00, roughness: 0.55, metalness: 0,
  clearcoat: 0.15, clearcoatRoughness: 0.5,
  sheen: 0.15, sheenColor: new THREE.Color(0xffa040), sheenRoughness: 0.6,
});
const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.2 });
const black = new THREE.MeshPhysicalMaterial({ color: 0x120a08, roughness: 0.38, clearcoat: 0.25, clearcoatRoughness: 0.5 });

// ---------- body + horns: one smooth signed-distance shape ----------
// Everything below is MEASURED from ref/reference.png by tools/measure.py (ball radius = 1,
// centre = 0, +x = viewer's right). Re-run that script if the reference changes.
//
// Body: not a perfect ball - the top of the head is a little flatter (0.954 high), the bottom 0.99.
// Horns: centre line (medial axis) of each horn in the reference + the distance to its edge at each
// point (= horn radius there). Spheres swept along that line rebuild the front silhouette exactly,
// including the wide base that melts into the head; seen from the side the horn is round.
// The two horns are measured separately: the left one is bigger.
const HORN_DATA = {
  left: [
    [-0.3822, 0.2789, 0.5590],
    [-0.4079, 0.3069, 0.5202],
    [-0.4360, 0.3325, 0.4889],
    [-0.4654, 0.3566, 0.4634],
    [-0.4955, 0.3799, 0.4422],
    [-0.5258, 0.4029, 0.4244],
    [-0.5558, 0.4262, 0.4090],
    [-0.5852, 0.4503, 0.3953],
    [-0.6137, 0.4755, 0.3830],
    [-0.6408, 0.5021, 0.3713],
    [-0.6661, 0.5305, 0.3600],
    [-0.6890, 0.5608, 0.3486],
    [-0.7090, 0.5930, 0.3369],
    [-0.7257, 0.6271, 0.3246],
    [-0.7385, 0.6629, 0.3116],
    [-0.7473, 0.6999, 0.2977],
    [-0.7518, 0.7376, 0.2832],
    [-0.7522, 0.7756, 0.2679],
    [-0.7489, 0.8134, 0.2522],
    [-0.7422, 0.8509, 0.2362],
    [-0.7326, 0.8876, 0.2201],
    [-0.7202, 0.9235, 0.2039],
    [-0.7053, 0.9585, 0.1878],
    [-0.6881, 0.9924, 0.1721],
    [-0.6687, 1.0251, 0.1569],
    [-0.6471, 1.0563, 0.1426],
    [-0.6231, 1.0858, 0.1297],
    [-0.5963, 1.1127, 0.1201],
  ],
  right: [
    [0.3857, 0.3707, 0.4972],
    [0.4034, 0.3992, 0.4636],
    [0.4237, 0.4259, 0.4352],
    [0.4460, 0.4511, 0.4115],
    [0.4693, 0.4752, 0.3917],
    [0.4934, 0.4986, 0.3750],
    [0.5176, 0.5219, 0.3609],
    [0.5416, 0.5454, 0.3488],
    [0.5651, 0.5694, 0.3383],
    [0.5877, 0.5942, 0.3288],
    [0.6091, 0.6201, 0.3201],
    [0.6288, 0.6473, 0.3117],
    [0.6466, 0.6758, 0.3035],
    [0.6619, 0.7056, 0.2950],
    [0.6746, 0.7367, 0.2862],
    [0.6842, 0.7688, 0.2768],
    [0.6906, 0.8018, 0.2668],
    [0.6936, 0.8352, 0.2560],
    [0.6935, 0.8688, 0.2445],
    [0.6903, 0.9022, 0.2323],
    [0.6842, 0.9352, 0.2195],
    [0.6753, 0.9676, 0.2061],
    [0.6636, 0.9990, 0.1921],
    [0.6494, 1.0294, 0.1777],
    [0.6326, 1.0585, 0.1629],
    [0.6130, 1.0857, 0.1478],
    [0.5909, 1.1110, 0.1338],
    [0.5685, 1.1360, 0.1209],
  ],
};
const HORN_Z = -0.03;                            // horns sit a hair behind the face plane

function makeHorn(data, n = 160) {
  // positions and radii go through the same uniform Catmull-Rom, so they stay in step; the
  // measured points are evenly spaced along the horn, so uniform parameter = arc length
  const pc = new THREE.CatmullRomCurve3(data.map(([x, y]) => new THREE.Vector3(x, y, HORN_Z)), false, 'catmullrom', 0.5);
  const rc = new THREE.CatmullRomCurve3(data.map(([, , r]) => new THREE.Vector3(r, 0, 0)), false, 'catmullrom', 0.5);
  const hp = [], hr = [];
  for (let i = 0; i <= n; i++) {
    hp.push(pc.getPoint(i / n));
    hr.push(rc.getPoint(i / n).x);
  }
  const box = new THREE.Box3().setFromPoints(hp).expandByScalar(Math.max(...hr) + 0.15);
  return { hp, hr, n, box };
}
const HORN_L = makeHorn(HORN_DATA.left);
const HORN_R = makeHorn(HORN_DATA.right);

function sdHorn(H, x, y, z) {
  const { hp, hr, n } = H;
  let d = 1e9;
  for (let i = 0; i < n; i++) {
    const a = hp[i], b = hp[i + 1];
    const bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z;
    const px = x - a.x, py = y - a.y, pz = z - a.z;
    let h = (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz);
    h = h < 0 ? 0 : h > 1 ? 1 : h;
    const dx = px - bx * h, dy = py - by * h, dz = pz - bz * h;
    const v = Math.sqrt(dx * dx + dy * dy + dz * dz) - (hr[i] + (hr[i + 1] - hr[i]) * h);
    if (v < d) d = v;
  }
  return d;
}
function smin(a, b, k) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}
// head: slightly flattened on top (measured), radii x / y(top..bottom) / z
const BODY = { rx: 0.995, rz: 1.0 };
const bodyRy = y => 0.972 - 0.018 * Math.tanh(3 * y);   // 0.954 at the top, 0.99 at the bottom
function sdBody(x, y, z) {
  const ry = bodyRy(y), { rx, rz } = BODY;
  const k0 = Math.sqrt((x / rx) ** 2 + (y / ry) ** 2 + (z / rz) ** 2);
  const k1 = Math.sqrt((x / rx / rx) ** 2 + (y / ry / ry) ** 2 + (z / rz / rz) ** 2) || 1e-6;
  return k0 * (k0 - 1) / k1;
}
function sdMascot(x, y, z) {
  const ball = sdBody(x, y, z);
  if (ball < -0.3) return ball;                     // deep inside the head
  const H = x < 0 ? HORN_L : HORN_R, b = H.box;
  if (x < b.min.x || x > b.max.x || y < b.min.y || y > b.max.y || z < b.min.z || z > b.max.z) return ball;
  // the measured silhouette already holds the horn-to-head fillet; a small blend only
  // softens the crease on the front/back where the silhouette says nothing
  return smin(ball, sdHorn(H, x, y, z), 0.035);
}

function buildBody(res) {
  const S = 1.5, CY = 0.2;                        // cube half-size and centre (local units)
  const mc = new MarchingCubes(res, orange, false, false, 700000);
  mc.isolation = 0;
  const half = res / 2;
  for (let k = 0; k < res; k++) {
    const z = ((k - half) / half) * S;
    for (let j = 0; j < res; j++) {
      const y = ((j - half) / half) * S + CY;
      for (let i = 0; i < res; i++) {
        const x = ((i - half) / half) * S;
        mc.field[i + j * res + k * res * res] = -sdMascot(x, y, z);   // inside > 0
      }
    }
  }
  mc.update();
  mc.scale.setScalar(S);
  mc.position.y = CY;
  mc.castShadow = true;
  return mc;
}

// ---------- mascot ----------
const pivot = new THREE.Group();      // sits on the floor under the ball: rock, lean, spin
pivot.position.y = -1;
pivot.rotation.order = 'YXZ';
const mascot = new THREE.Group();     // whole character (interactive spin / sway)
mascot.position.y = 1;
const rig = new THREE.Group();        // squash & stretch around the bottom
mascot.add(rig);
pivot.add(mascot);
scene.add(pivot);
rig.add(buildBody(210));

// eyes: glossy black capsules, size / place / glint measured from the reference
// (the face sits a little to the viewer's right of the ball centre, as in the reference)
const EYE = { r: 0.0832, len: 0.2028, glint: [0.0336, 0.1216, 0.0230] };
const eyes = [];
const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
const SHOW_GLINT = false;                         // white dot in the eyes: off (set true to bring it back)
// thick arc with round ends, for "^" smile eyes and the smile: radius R, thickness r,
// from angle a0 to a1 (0 = right, pi/2 = top), flattened like the eye capsules
function roundArc(R, r, a0, a1) {
  const pts = [];
  for (let i = 0; i <= 24; i++) { const a = a0 + (a1 - a0) * i / 24; pts.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0)); }
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 20, false), black));
  for (const q of [pts[0], pts[24]]) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), black);
    c.position.copy(q);
    g.add(c);
  }
  return g;
}

// heart for the love eyes: rounded, ~0.42 wide, tip down, back face at z = 0
const heartGeo = (() => {
  const h = new THREE.Shape();                    // three.js heart outline (units ~22 wide)
  h.moveTo(5, 5);
  h.bezierCurveTo(5, 5, 4, 0, 0, 0);
  h.bezierCurveTo(-6, 0, -6, 7, -6, 7);
  h.bezierCurveTo(-6, 11, -3, 15.4, 5, 19);
  h.bezierCurveTo(12, 15.4, 16, 11, 16, 7);
  h.bezierCurveTo(16, 7, 16, 0, 10, 0);
  h.bezierCurveTo(7, 0, 5, 5, 5, 5);
  const g = new THREE.ExtrudeGeometry(h, { depth: 1.5, bevelEnabled: true, bevelThickness: 2,
    bevelSize: 1.6, bevelSegments: 6, curveSegments: 24 });
  g.translate(-5, -9.5, 0);
  g.rotateZ(Math.PI);                             // the outline is drawn tip-up: turn it tip-down
  const k = 0.42 / 22;                            // heart ~0.42 wide
  g.scale(k, k, k * 0.8);
  g.computeBoundingBox();
  g.translate(0, 0, -g.boundingBox.min.z - 0.012);
  return g;
})();
const heartMat = new THREE.MeshPhysicalMaterial({ color: 0xf0103a, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15 });

function makeEye(x, y) {
  const ry = bodyRy(y);
  const z = BODY.rz * Math.sqrt(Math.max(0, 1 - (x / BODY.rx) ** 2 - (y / ry) ** 2));
  const nrm = new THREE.Vector3(x / BODY.rx ** 2, y / ry ** 2, z / BODY.rz ** 2).normalize();
  const g = new THREE.Group();
  g.position.set(x, y, z).addScaledVector(nrm, -0.012);
  g.lookAt(g.position.clone().add(nrm));
  const lid = new THREE.Group();     // scaled on Y for blinks
  g.add(lid);
  const cap = new THREE.Mesh(new THREE.CapsuleGeometry(EYE.r, EYE.len, 16, 32), black);
  cap.scale.z = 0.45;                // flattened, so it reads as a painted-on bump
  lid.add(cap);
  const glint = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), glintMat);
  const [gx, gy, gr] = EYE.glint;
  glint.scale.set(gr, gr, 0.008);
  glint.position.set(gx, gy, EYE.r * 0.45 - 0.004);
  if (SHOW_GLINT) lid.add(glint);
  // happy closed eye "^": half a torus, shown instead of the capsule when the mascot is happy
  const happy = new THREE.Group();                // smile eye "^"
  const arc = roundArc(0.115, 0.042, 0.1 * Math.PI, 0.9 * Math.PI);   // bigger "^"
  arc.position.y = -0.06;
  arc.scale.z = 0.5;
  happy.add(arc);
  happy.position.z = 0.012;
  happy.visible = false;
  g.add(happy);
  // love eye: glossy red 3D heart in place of the capsule
  const heart = new THREE.Mesh(heartGeo, heartMat);
  heart.visible = false;
  g.add(heart);
  rig.add(g);
  eyes.push({ lid, happy, heart });
}
makeEye(-0.1381, 0.1421);
makeEye(0.3564, 0.1421);

// small smile "u" under the eyes, for the smile and love expressions: off for now
const SHOW_MOUTH = false;
const mouth = (() => {
  const x = 0.109, y = -0.13;                     // centred between the eyes, below them
  const ry = bodyRy(y);
  const z = BODY.rz * Math.sqrt(Math.max(0, 1 - (x / BODY.rx) ** 2 - (y / ry) ** 2));
  const nrm = new THREE.Vector3(x / BODY.rx ** 2, y / ry ** 2, z / BODY.rz ** 2).normalize();
  const g = new THREE.Group();
  g.position.set(x, y, z).addScaledVector(nrm, -0.006);
  g.lookAt(g.position.clone().add(nrm));
  const m = roundArc(0.065, 0.02, 1.15 * Math.PI, 1.85 * Math.PI);   // lower arc = a smile
  m.position.y = 0.03;
  m.scale.set(1.15, 1, 0.5);
  g.add(m);
  g.visible = false;
  rig.add(g);
  return g;
})();

// pink blush under each eye (soft round glow); fades in only when the loop says so
const blushTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,70,110,1)'); gr.addColorStop(0.55, 'rgba(255,70,110,0.55)'); gr.addColorStop(1, 'rgba(255,70,110,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const blushes = [];
for (const [x, y] of [[-0.27, -0.09], [0.485, -0.09]]) {   // a bit lower: bigger eyes above
  const ry = bodyRy(y);
  const z = BODY.rz * Math.sqrt(Math.max(0, 1 - (x / BODY.rx) ** 2 - (y / ry) ** 2));
  const nrm = new THREE.Vector3(x / BODY.rx ** 2, y / ry ** 2, z / BODY.rz ** 2).normalize();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.15),
    new THREE.MeshBasicMaterial({ map: blushTex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
  m.position.set(x, y, z).addScaledVector(nrm, 0.012);
  m.lookAt(m.position.clone().add(nrm));
  m.visible = false;
  rig.add(m);
  blushes.push(m);
}

// head turns a little toward the mouse
const look = new THREE.Vector2(0, 0);

// straight front view, same as the reference
const BASE_YAW = 0;
mascot.rotation.y = BASE_YAW;

// ---------- social logos orbiting the mascot ----------
// Glyphs: Simple Icons (CC0), pinned version, loaded from the CDN like three.js. Each logo is a
// small glossy 3D badge: a brand-colour tile with the white glyph raised on both faces.
const ICONS = 'https://cdn.jsdelivr.net/npm/simple-icons@16.38.1/icons/';
const BADGE = 0.6;                                 // tile width (ball radius = 1)
const TILE_D = 0.12;                               // tile thickness
const glossy = (color, extra = {}) => new THREE.MeshPhysicalMaterial({
  color, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.15, ...extra });
const glyphWhite = glossy(0xffffff, { roughness: 0.35, clearcoat: 0.5 });

function igTexture() {                             // Instagram gradient, warm bottom-left -> violet
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 270, 10, 64, 270, 330);
  [[0, '#FED373'], [0.22, '#F58529'], [0.45, '#DD2A7B'], [0.7, '#8134AF'], [1, '#515BD4']]
    .forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / BADGE, 1 / BADGE); t.offset.set(0.5, 0.5);   // extrude UVs are shape x/y
  return t;
}

function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
// tile centred on z = 0, rounded edges
function tileGeo(shape) {
  const bev = 0.03;
  const g = new THREE.ExtrudeGeometry(shape, { depth: TILE_D - 2 * bev, bevelEnabled: true,
    bevelThickness: bev, bevelSize: bev, bevelSegments: 6, curveSegments: 32 });
  g.translate(0, 0, -(TILE_D - 2 * bev) / 2);
  return g;
}
// SVG (24x24, y down) -> extruded glyph `size` wide, front face up (+z), back at z = 0
function glyphGeo(svgText, size, depth = 0.045) {
  const k = 24 / size;                             // build in SVG units, then scale down
  const shapes = new SVGLoader().parse(svgText).paths.flatMap(p => SVGLoader.createShapes(p));
  const g = new THREE.ExtrudeGeometry(shapes, { depth: depth * k, bevelEnabled: true,
    bevelThickness: 0.012 * k, bevelSize: 0.008 * k, bevelSegments: 3, curveSegments: 16 });
  g.translate(-12, -12, 0);
  g.scale(1 / k, 1 / k, 1 / k);
  g.rotateX(Math.PI);                              // y up again; a rotation, so faces stay outward
  g.computeBoundingBox();
  g.translate(0, 0, -g.boundingBox.min.z);
  return g;
}
// same glyph on the front and (turned round) on the back face of the tile
function addGlyph(group, geo, mat, dx = 0, dy = 0, lift = 0) {
  for (const side of [1, -1]) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(dx * side, dy, side * (TILE_D / 2 - 0.006 + lift));
    if (side < 0) m.rotation.y = Math.PI;
    group.add(m);
  }
}

const LOGOS = [
  { key: 'facebook', build(svg) {
      // the icon is the blue disc with the "f" cut out: extrude it blue, put a white core inside
      const g = new THREE.Group();
      const shapes = new SVGLoader().parse(svg).paths.flatMap(p => SVGLoader.createShapes(p));
      const k = 24 / BADGE, bev = 0.03 * k;
      const disc = new THREE.ExtrudeGeometry(shapes, { depth: TILE_D * k - 2 * bev, bevelEnabled: true,
        bevelThickness: bev, bevelSize: bev * 0.6, bevelSegments: 6, curveSegments: 48 });
      disc.translate(-12, -12, 0); disc.scale(1 / k, 1 / k, 1 / k); disc.rotateX(Math.PI);
      disc.computeBoundingBox();
      disc.translate(0, 0, -(disc.boundingBox.min.z + disc.boundingBox.max.z) / 2);
      g.add(new THREE.Mesh(disc, glossy(0x0866ff)));
      const core = new THREE.Mesh(new THREE.CylinderGeometry(BADGE * 0.49, BADGE * 0.49, TILE_D * 0.55, 64), glyphWhite);
      core.rotation.x = Math.PI / 2;
      g.add(core);
      return g;
  } },
  { key: 'instagram', build(svg) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(tileGeo(roundedRect(BADGE, BADGE, 0.17)), glossy(0xffffff, { map: igTexture() })));
      addGlyph(g, glyphGeo(svg, BADGE * 0.66), glyphWhite);
      return g;
  } },
  { key: 'threads', build(svg) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(tileGeo(roundedRect(BADGE, BADGE, 0.17)), glossy(0x111111)));
      addGlyph(g, glyphGeo(svg, BADGE * 0.6), glyphWhite);
      return g;
  } },
  { key: 'x', build(svg) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(tileGeo(roundedRect(BADGE, BADGE, 0.17)), glossy(0x111111)));
      addGlyph(g, glyphGeo(svg, BADGE * 0.54), glyphWhite);
      return g;
  } },
  { key: 'tiktok', build(svg) {
      // white note with the cyan / red offset copies behind it, like the real logo
      const g = new THREE.Group();
      g.add(new THREE.Mesh(tileGeo(roundedRect(BADGE, BADGE, 0.17)), glossy(0x111111)));
      const geo = glyphGeo(svg, BADGE * 0.58, 0.03), o = 0.016;
      addGlyph(g, geo, glossy(0x25f4ee, { roughness: 0.4, clearcoat: 0.4 }), -o, o, 0);
      addGlyph(g, geo, glossy(0xfe2c55, { roughness: 0.4, clearcoat: 0.4 }), o, -o, 0.002);
      addGlyph(g, geo, glyphWhite, 0, 0, 0.004);
      return g;
  } },
];

const logoRing = new THREE.Group();               // holds the badges (one switch to hide them)
logoRing.position.y = 0.1;
scene.add(logoRing);
const ORBIT_R = 1.85;
const badges = [];

// Fun track, not a flat circle: the whole parade swings (speeds up, slows down), each badge rides
// a roller-coaster (3 bumps a lap), weaves in and out, and breathes bigger / smaller.
function badgePath(i, T) {
  const th = 0.42 * T + 0.5 * Math.sin(0.5 * T);            // always forward, but swingy
  const a = th + (i / LOGOS.length) * Math.PI * 2 + 0.35;
  const r = ORBIT_R + 0.25 * Math.sin(2 * a + i * 1.1);       // in and out
  // up and down; passing in front it dips under the face (and waves less) so the eyes stay clear
  const front = Math.max(0, Math.cos(a)) ** 2;
  const y = 0.32 * (1 - 0.6 * front) * Math.sin(3 * a + i * 1.3) - 0.55 * front;
  return { a, x: Math.sin(a) * r, y, z: Math.cos(a) * r };
}
const easeInOut = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
let orbitT = 0;
if (CFG.logos) Promise.all(LOGOS.map(l => fetch(ICONS + l.key + '.svg').then(r => {
  if (!r.ok) throw new Error(l.key + ': HTTP ' + r.status);
  return r.text();
}))).then(svgs => {
  svgs.forEach((svg, i) => {
    const holder = new THREE.Group();
    holder.rotation.order = 'YXZ';
    const badge = LOGOS[i].build(svg);
    badge.traverse(o => { if (o.isMesh) o.castShadow = true; });
    holder.add(badge);
    logoRing.add(holder);
    badges.push({ holder, badge, i, nextFlip: 1.2 + i * 1.4, flipStart: -1, flipType: 'spin' });
  });
}).catch(err => console.warn('logos not loaded:', err));

// ---------- shadow: one soft black contact blob under the mascot (no cast shadows) ----------
const blobTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(0,0,0,0.42)');
  gr.addColorStop(0.45, 'rgba(0,0,0,0.14)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
})();
const blob = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3),
  new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
blob.rotation.x = -Math.PI / 2;
blob.position.y = -1.025;
scene.add(blob);

// ---------- compare with the reference ----------
// "Banding": straight front view through an orthographic camera, with the reference laid over
// it at 50% so that its fitted ball circle lands exactly on the 3D ball.
const REF_PX = { cx: 262.8, cy: 283.17, R: 219.42, W: 512 };
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
ortho.position.set(0, 0, 10);
const refImg = document.getElementById('ref');
function layoutCompare() {
  const W = innerWidth, H = innerHeight, Rp = Math.min(W, H) * 0.3;   // ball radius on screen
  Object.assign(ortho, { left: -W / 2 / Rp, right: W / 2 / Rp, top: H / 2 / Rp, bottom: -H / 2 / Rp });
  ortho.updateProjectionMatrix();
  const k = Rp / REF_PX.R;
  if (refImg) Object.assign(refImg.style, {
    width: REF_PX.W * k + 'px', left: W / 2 - REF_PX.cx * k + 'px', top: H / 2 - REF_PX.cy * k + 'px',
  });
}
layoutCompare();

// ---------- interaction ----------
const state = { idle: true, spin: false, follow: true, logos: CFG.logos, cmp: params.get('cmp') === '1' };
function applyCompare() {
  $('cmp')?.classList.toggle('on', state.cmp);
  if (refImg) refImg.style.display = state.cmp && params.get('ref') !== '0' ? 'block' : 'none';
  blob.visible = !state.cmp;
  logoRing.visible = state.logos && !state.cmp;
}
on('cmp', () => { state.cmp = !state.cmp; applyCompare(); });
on('logos', ev => {
  state.logos = !state.logos; ev.currentTarget.classList.toggle('on', state.logos); applyCompare();
});
applyCompare();
const mouse = new THREE.Vector2(0, 0);
addEventListener('pointermove', e => {
  mouse.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
});
const toggle = (id, k) => on(id, ev => {
  state[k] = !state[k]; ev.currentTarget.classList.toggle('on', state[k]);
});
toggle('idle', 'idle'); toggle('spin', 'spin'); toggle('look', 'follow');
on('reset', () => {
  camera.position.copy(HOME); controls.target.set(0, 0.25, 0); mascot.rotation.y = BASE_YAW;
});
on('png', () => {
  const a = document.createElement('a');
  a.download = 'horn-ball-3d.png';
  a.href = renderer.domElement.toDataURL('image/png');
  a.click();
});
if (!LOOP) addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  layoutCompare();
});

// ---------- loop ----------
const clock = new THREE.Clock();
let nextBlink = 2, blinkT = -1;
function tick() {
  const dt = Math.min(clock.getDelta(), 0.05), t = clock.elapsedTime;

  if (state.spin && !state.cmp) mascot.rotation.y += dt * 0.6;
  if (state.cmp) mascot.rotation.set(0, 0, 0);

  // idle bounce with squash & stretch (pivot at the bottom so it stays on the floor)
  let hop = 0, sq = 1;
  if (state.idle && !state.cmp) {
    const ph = (t * 0.9) % 1;
    hop = Math.max(0, Math.sin(ph * Math.PI * 2)) * 0.12;
    sq = 1 + Math.sin(ph * Math.PI * 2) * 0.035;
  }
  rig.position.y = hop;
  rig.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
  rig.position.y += (sq - 1) * 1.0;   // keep bottom planted while stretching
  mascot.rotation.z = state.idle && !state.cmp ? Math.sin(t * 1.3) * 0.03 : 0;
  const k = 1 - hop * 2.5;
  blob.scale.set(k, k, k); blob.material.opacity = 0.6 + k * 0.4;

  // logos: ride the fun track; every few seconds each one jumps and spins (or somersaults)
  if (state.idle && !state.cmp) orbitT += dt;
  for (const b of badges) {
    const T = orbitT, p = badgePath(b.i, T), p2 = badgePath(b.i, T + 0.05);
    b.holder.position.set(p.x, p.y, p.z);
    // face outward, glance left / right now and then, lean with the slope of the track
    const slope = (p2.y - p.y) / (Math.hypot(p2.x - p.x, p2.z - p.z) || 1e-6);
    b.holder.rotation.set(-slope * 0.5, p.a + 0.35 * Math.sin(T * 0.9 + b.i * 2), slope * 0.35);

    let size = 1 + 0.28 * Math.sin(2.5 * p.a + b.i * 0.9 + T * 0.6);   // big <-> small
    let hop = Math.sin(T * 2 + b.i) * 0.05, spinX = 0, spinY = 0, sx = 1, sy = 1;
    if (state.idle && b.flipStart < 0 && T > b.nextFlip) {
      b.flipStart = T;
      b.flipType = Math.random() < 0.6 ? 'spin' : 'flip';
    }
    if (b.flipStart >= 0) {
      const u = (T - b.flipStart) / 1.0;
      if (u >= 1) { b.flipStart = -1; b.nextFlip = T + 2.5 + Math.random() * 3.5; }
      else {
        const e = easeInOut(u);
        if (b.flipType === 'spin') spinY = e * Math.PI * 2; else spinX = e * Math.PI * 2;
        hop += Math.sin(Math.PI * u) * 0.38;                       // jump
        size *= 1 + 0.22 * Math.sin(Math.PI * u);                  // pop bigger in the air
        sy = 1 + Math.sin(2 * Math.PI * u) * 0.14;                 // stretch going up, squash coming down
        sx = 1 / Math.sqrt(sy);
      }
    }
    b.badge.position.y = hop;
    b.badge.rotation.set(spinX + Math.sin(T * 1.1 + b.i) * 0.1, spinY, Math.sin(T * 1.4 + b.i * 0.7) * 0.12);
    b.badge.scale.set(size * sx, size * sy, size * sx);
  }

  // head follows mouse
  look.lerp(state.follow && !state.cmp ? mouse : new THREE.Vector2(0, 0), 1 - Math.exp(-dt * 6));
  rig.rotation.y = look.x * 0.35;
  rig.rotation.x = -look.y * 0.18;

  // blink
  if (state.idle && !state.cmp && t > nextBlink && blinkT < 0) blinkT = 0;
  if (blinkT >= 0) {
    blinkT += dt;
    const b = blinkT / 0.16;
    const s = b < 1 ? 1 - Math.sin(b * Math.PI) * 0.92 : 1;
    for (const e of eyes) e.lid.scale.y = s;
    if (b >= 1) { blinkT = -1; nextBlink = t + 2 + Math.random() * 3; }
  }

  if (state.cmp) {
    if (look.lengthSq() > 1e-6) look.set(0, 0);
    rig.rotation.set(0, 0, 0);
    renderer.render(scene, ortho);
  } else {
    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
}
if (!LOOP) tick();                               // loop mode starts at the end of the file

// =====================================================================================
// ---------- cute 15 s seamless loop (video) ----------
// Everything is a pure function of time t (0..15 s), so a frame at t is always the same frame
// and frame 15.0 is frame 0: the video loops without a seam. The mascot stays on the floor and
// keeps its size the whole time (no jumps, no squash, no zoom). Beats:
//   0   - 2.3  gentle sway, a blink
//   2.3 - 4.8  look right, look left, head tilted ("hmm?"), eyes glance, blink
//   4.9 - 6.4  turns round once on the spot
//   6.5 - 9.3  SMILE: happy wiggle dance, "^ ^" eyes, smile, pink cheeks
//   9.6, 9.85  double blink (normal eyes)
//  10.2 - 12.8 LOVE: leans toward the camera, eyes turn into red hearts, smile, cheeks
//  13.0 - 14.0 two little nods, blink, then settles into the start pose
// Expressions: normal (black capsule eyes) the rest of the time.
// =====================================================================================
const LOOP_LEN = 15;
const TAU = Math.PI * 2;
const clamp01 = x => Math.min(1, Math.max(0, x));
const smooth = u => u * u * (3 - 2 * u);
const easeIO = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
// keyframes [[time, value], ...]: eased between keys, held before the first / after the last
function keys(t, ks, ease = easeIO) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    const [t0, v0] = ks[i - 1], [t1, v1] = ks[i];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return ks[ks.length - 1][1];
}
const easeOutBack = u => 1 + 2.70158 * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2);
const blinkAt = (t, tb) => { const u = (t - tb) / 0.16; return u > 0 && u < 1 ? 1 - 0.92 * Math.sin(Math.PI * u) : 1; };
const BLINKS = [1.2, 3.45, 9.6, 9.85, 14.4];

function animAt(t) {
  t = ((t % LOOP_LEN) + LOOP_LEN) % LOOP_LEN;
  // look right, then left, head tilted
  let yaw = keys(t, [[2.3, 0], [2.75, 0.45], [3.35, 0.45], [3.85, -0.45], [4.35, -0.45], [4.75, 0]]);
  let roll = keys(t, [[2.3, 0], [2.75, -0.12], [3.35, -0.12], [3.85, 0.12], [4.35, 0.12], [4.75, 0]]);
  const glance = keys(t, [[2.3, 0], [2.6, 1], [3.4, 1], [3.75, -1], [4.4, -1], [4.7, 0]]);
  // turn round once on the spot (2 pi = facing front again)
  yaw += TAU * easeIO(clamp01((t - 4.9) / 1.5));
  // happy wiggle dance (rocking on the floor)
  const env = smooth(clamp01((t - 6.5) / 0.4)) * smooth(clamp01((9.3 - t) / 0.4));
  roll += 0.16 * Math.sin(TAU * (t - 6.5) / 0.7) * env;
  const smile = keys(t, [[6.5, 0], [6.65, 1], [9.15, 1], [9.3, 0]]);
  const love = keys(t, [[10.45, 0], [10.65, 1], [12.6, 1], [12.8, 0]]);
  // curious lean toward the camera, springs back upright
  let pitch = 0.16 * keys(t, [[10.2, 0], [10.75, 1], [11.5, 1], [11.85, 0]]);
  const back = t - 11.85;
  if (back > 0 && back < 1.5) pitch -= 0.06 * Math.exp(-5 * back) * Math.sin(14 * back);
  // two little nods
  if (t > 13.0 && t < 14.0) pitch += 0.12 * Math.sin(Math.PI * (t - 13.0) / 0.5) ** 2;
  roll += 0.04 * Math.sin(TAU * t / 5);                         // gentle sway (3 per loop)
  let eye = 1;
  for (const b of BLINKS) eye = Math.min(eye, blinkAt(t, b));
  return { yaw, roll, pitch, eye, glance, smile, love };
}

function applyAnim(a) {
  pivot.rotation.set(a.pitch, a.yaw, a.roll, 'YXZ');            // rocks / leans around the floor contact
  mascot.rotation.set(0, 0, 0);
  rig.rotation.set(0, 0, 0);
  rig.scale.set(1, 1, 1);
  rig.position.y = 0;
  const glad = Math.max(a.smile, a.love);
  for (const e of eyes) {
    const open = a.eye * (1 - a.smile) * (1 - a.love);         // capsule gives way to "^" / heart
    e.lid.visible = open > 0.03;                                // a flattened capsule shows as a line: hide it
    e.lid.scale.set(1, Math.max(0.001, open), 1);
    e.lid.position.x = a.glance * 0.035;
    e.happy.visible = a.smile > 0.01;
    e.happy.scale.set(1, a.smile, 1);                          // "^" opens vertically, same width
    e.heart.visible = a.love > 0.01;
    e.heart.scale.setScalar(Math.max(0.001, easeOutBack(a.love)));   // heart pops in
  }
  mouth.visible = SHOW_MOUTH && glad > 0.01;
  mouth.scale.set(1, Math.max(0.001, glad), 1);
  for (const b of blushes) { b.visible = glad > 0.01; b.material.opacity = 0.75 * glad; }
  blob.scale.set(1, 1, 1);
  blob.material.opacity = 1;
}

function startLoop() {
  controls.enabled = false;
  camera.position.set(0, 0.5, 6.3);
  camera.lookAt(0, 0.12, 0);
  camera.updateProjectionMatrix();
  const frame = t => { applyAnim(animAt(t)); renderer.render(scene, camera); };
  // render hook for tools/render.mjs
  window.renderFrame = frame;
  window.LOOP_LEN = LOOP_LEN;
  if (RENDER) { frame(0); window.__ready = true; return; }

  // preview: play / pause, scrub, 0.5x speed
  const scrub = $('scrub'), time = $('time'), play = $('play'), slow = $('slow');
  let playing = true, speed = 1, tNow = 0, last = performance.now();
  scrub.max = LOOP_LEN;
  const show = () => { scrub.value = tNow; time.textContent = tNow.toFixed(2) + ' / ' + LOOP_LEN.toFixed(2) + ' s'; };
  play.onclick = () => { playing = !playing; play.textContent = playing ? 'Pause' : 'Main'; play.classList.toggle('on', playing); };
  slow.onclick = () => { speed = speed === 1 ? 0.5 : 1; slow.classList.toggle('on', speed !== 1); };
  scrub.oninput = () => { tNow = +scrub.value; if (playing) play.onclick(); };
  addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); play.onclick(); }
    if (e.code === 'ArrowRight') { tNow = (tNow + 1 / 60) % LOOP_LEN; if (playing) play.onclick(); }
    if (e.code === 'ArrowLeft') { tNow = (tNow - 1 / 60 + LOOP_LEN) % LOOP_LEN; if (playing) play.onclick(); }
  });
  (function run(now) {
    const dt = Math.min((now - last) / 1000, 0.1); last = now;
    if (playing) tNow = (tNow + dt * speed) % LOOP_LEN;
    frame(tNow); show();
    requestAnimationFrame(run);
  })(performance.now());
}

if (LOOP) startLoop();
