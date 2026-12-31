import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Seni quilling: badan unta diisi gulungan kertas pastel yang membuka dan menutup perlahan, jalur kertas berdiri dengan bayang. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
type Kind = 'ram' | 'goat' | 'cow' | 'buffalo' | 'camel';
type Part = {n: string; d: string; m?: string};
const rotM = (deg: number, x: number, y: number) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return `matrix(${c.toFixed(4)},${s.toFixed(4)},${(-s).toFixed(4)},${c.toFixed(4)},${f1(x)},${f1(y)})`; };
const scallop = (cx: number, cy: number, rx: number, ry: number, n: number, k = 1.12) => {
  const p = Array.from({length: n}, (_, i): Pt => [cx + Math.cos((i / n) * TAU) * rx, cy + Math.sin((i / n) * TAU) * ry]);
  return `M${f1(p[0][0])} ${f1(p[0][1])}` + p.map((a, i) => { const b = p[(i + 1) % n], r = (Math.hypot(b[0] - a[0], b[1] - a[1]) / 2) * k; return `A${f1(r)} ${f1(r)} 0 0 1 ${f1(b[0])} ${f1(b[1])}`; }).join('') + 'Z';
};
const SPEC = {
  ram: {hip: [-78, 76], top: -112, w: [40, 19, 13], A: 26, sp: 20, tail: [[-124, -168], [-146, -150], [-150, -118]], tw: [34, 40, 22]},
  goat: {hip: [-86, 78], top: -138, w: [52, 20, 13], A: 32, sp: 22, tail: [[-112, -184], [-132, -206], [-138, -226]], tw: [20, 18, 6]},
  cow: {hip: [-146, 122], top: -196, w: [84, 34, 22], A: 48, sp: 30, tail: [[-180, -284], [-206, -250], [-208, -180], [-212, -120]], tw: [18, 12, 9, 7]},
  buffalo: {hip: [-150, 124], top: -176, w: [92, 38, 26], A: 44, sp: 32, tail: [[-186, -262], [-210, -230], [-212, -170], [-216, -120]], tw: [18, 12, 9, 7]},
  camel: {hip: [-98, 92], top: -236, w: [72, 28, 19], A: 56, sp: 26, tail: [[-134, -262], [-154, -230], [-156, -180]], tw: [14, 9, 8]},
} as const;
/** Haiwan sisi menghadap kanan, tapak kaki y=0. g = fasa jalan (kitaran) atau null berdiri; h = tunduk kepala darjah; j = kunyah 0..1; w = kibas ekor -1..1; e = telinga. */
const beast = (k: Kind, o: {g?: number | null; h?: number; j?: number; w?: number; e?: number; amp?: number; bow?: number} = {}): Part[] => {
  const {g = null, h = 0, j = 0, w = 0, e = 0, amp = 1, bow = 0} = o, s = SPEC[k], A = s.A * amp;
  const leg = (front: boolean, far: boolean, ph: number): Part[] => {
    let dx = 0, up = 0;
    if (g !== null) { const p = (((g + ph) % 1) + 1) % 1; if (p < 0.6) dx = A * (1 - p / 0.3); else { const q = (p - 0.6) / 0.4; dx = -A * Math.cos(q * Math.PI); up = Math.sin(q * Math.PI); } }
    const x = s.hip[front ? 1 : 0] + (far ? s.sp : -s.sp * 0.3), L = -s.top, fx = x + dx, fy = -up * L * 0.14, b = front ? 1 : -1;
    const kx = x + dx * 0.45 + b * (front ? 2 : 10) * (L / 130) + up * L * (front ? 0.13 : 0.05), ky = -L * (front ? 0.47 : 0.5) - up * L * 0.05;
    const ax = fx - (front ? 1 : 3) * (L / 130) - up * L * 0.05, ay = fy - L * 0.13;
    const n = far ? 'far' : 'leg', hw = s.w[2];
    return [{n, d: tube([[x - b * 4, s.top - L * 0.16], [x + dx * 0.12 - (front ? 0 : 3), s.top + L * 0.16], [kx, ky], [ax, ay], [fx, fy - 6]], [s.w[0], s.w[0] * 0.8, s.w[1], hw, hw * 1.1])},
      {n: far ? 'farhoof' : 'hoof', d: `M${f1(fx - hw * 0.6)} ${f1(fy - hw * 0.9)}L${f1(fx + hw * 0.55)} ${f1(fy - hw * 0.9)}L${f1(fx + hw * 1.0)} ${f1(fy)}L${f1(fx - hw * 0.75)} ${f1(fy)}Z`}];
  };
  const out: Part[] = [...leg(false, true, 0.5), ...leg(true, true, 0.25)];
  const tl = s.tail.map(([x, y], i): Pt => [x + w * i * i * (k === 'goat' ? 4 : 7), y + Math.abs(w) * -i * 3]);
  out.push({n: 'tail', d: tube(tl, [...s.tw])});
  if (k === 'cow' || k === 'buffalo' || k === 'camel') { const [tx, ty] = tl[tl.length - 1]; out.push({n: 'tuft', d: tube([[tx, ty - 6], [tx + w * 8, ty + 22], [tx + w * 16, ty + 48]], [8, 20, 5])}); }
  const near = [...leg(false, false, 0), ...leg(true, false, 0.75)];
  const hd = (x: number, y: number, r = h) => rotM(r, x, y);
  const H1 = (n: string, d: string, x: number, y: number) => out.push({n, d, m: hd(x, y)});
  if (k === 'ram') {
    out.push(...near, {n: 'body', d: scallop(-8, -156, 124, 70, 17)}, {n: 'neck', d: tube([[62, -170], [98, -196], [122, -222]], [96, 78, 52])});
    const c = [120, -224] as const;
    H1('jaw', curve([[6, 18], [40, 26 + j * 5], [62, 30 + j * 7], [66, 22 + j * 4], [30, 12]]), ...c);
    H1('head', curve([[-16, -8], [0, -27], [26, -25], [54, -4], [73, 14], [74, 27], [60, 31], [30, 26], [4, 22], [-12, 12]]), ...c);
    H1('mark', curve([[56, 2], [73, 14], [74, 27], [60, 31], [54, 18]]), ...c);
    H1('ear', tube([[-6, -4], [-24, 4 + e * 4], [-42, 16 + e * 9]], [12, 20, 5]), ...c);
    H1('eye', 'M20 -8a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
    H1('horn', tube(Array.from({length: 13}, (_, i): Pt => { const a = -1.35 - i * 0.43, r = 34 - i * 1.55; return [-8 + Math.cos(a) * r, 0 + Math.sin(a) * r]; }), Array.from({length: 13}, (_, i) => 21 - i * 1.45)), ...c);
  } else if (k === 'goat') {
    out.push(...near, {n: 'body', d: curve([[-118, -178], [-84, -194], [-30, -186], [30, -184], [74, -198], [104, -180], [112, -146], [96, -112], [40, -100], [-36, -100], [-84, -114], [-120, -136]])}, {n: 'neck', d: tube([[70, -158], [104, -204], [132, -254]], [84, 56, 38])});
    const c = [134, -258] as const;
    H1('horn', tube([[6, -20], [2, -50], [-18, -80], [-50, -98]], [15, 13, 9, 3]), ...c);
    H1('beard', curve([[42, 26], [62, 30], [60, 54], [48 + w * 5, 80], [44, 54]]), ...c);
    H1('jaw', curve([[6, 14], [36, 26 + j * 5], [60, 34 + j * 7], [68, 26 + j * 4], [30, 10]]), ...c);
    H1('head', curve([[-16, -4], [-2, -23], [20, -24], [48, -6], [74, 12], [78, 25], [66, 32], [36, 26], [6, 20], [-12, 12]]), ...c);
    H1('mark', curve([[60, 4], [74, 12], [78, 25], [66, 32], [58, 20]]), ...c);
    H1('ear', tube([[-4, -10], [-26, -4 + e * 5], [-48, 8 + e * 10]], [11, 19, 4]), ...c);
    H1('eye', 'M22 -7a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
  } else if (k === 'cow') {
    out.push(...near, {n: 'dewlap', d: curve([[204, -262], [212, -226], [186, -182], [150, -150], [120, -170], [150, -240]])});
    out.push({n: 'body', d: curve([[-186, -266], [-160, -300], [-90, -300], [0, -292], [56, -304], [86, -346], [118, -352], [138, -318], [168, -274], [172, -218], [148, -172], [80, -148], [-40, -144], [-120, -160], [-176, -196]])}, {n: 'neck', d: tube([[118, -240], [178, -284], [222, -312]], [136, 98, 64])});
    const c = [224, -318] as const;
    H1('horn', tube([[2, -28], [2, -56], [18, -82]], [18, 13, 3]), ...c);
    H1('jaw', curve([[6, 26], [46, 46 + j * 7], [78, 62 + j * 10], [88, 52 + j * 6], [40, 26]]), ...c);
    H1('head', curve([[-24, -4], [-10, -30], [20, -31], [56, -4], [90, 30], [98, 48], [86, 62], [48, 50], [10, 38], [-18, 20]]), ...c);
    H1('mark', curve([[72, 16], [90, 30], [98, 48], [86, 62], [68, 52]]), ...c);
    H1('ear', tube([[-12, -14], [-42, -2 + e * 8], [-70, 18 + e * 16]], [14, 28, 5]), ...c);
    H1('eye', 'M20 -6a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', ...c);
  } else if (k === 'buffalo') {
    out.push(...near, {n: 'body', d: curve([[-192, -250], [-164, -286], [-90, -280], [0, -270], [80, -284], [140, -284], [178, -244], [178, -186], [140, -142], [60, -122], [-50, -120], [-130, -136], [-184, -180]])}, {n: 'neck', d: tube([[120, -218], [184, -240], [232, -256]], [128, 100, 72])});
    const c = [238, -266] as const;
    H1('horn', tube([[4, -22], [-40, -42], [-92, -40], [-136, -62], [-160, -92]], [26, 27, 21, 13, 3]), ...c);
    H1('jaw', curve([[6, 28], [46, 46 + j * 7], [80, 58 + j * 10], [90, 48 + j * 6], [40, 26]]), ...c);
    H1('head', curve([[-24, -4], [-10, -32], [20, -33], [58, -8], [94, 20], [104, 38], [92, 56], [52, 50], [10, 40], [-18, 22]]), ...c);
    H1('mark', curve([[78, 8], [94, 20], [104, 38], [92, 56], [74, 46]]), ...c);
    H1('ear', tube([[-12, -8], [-42, 2 + e * 8], [-68, 18 + e * 14]], [14, 26, 5]), ...c);
    H1('eye', 'M20 -8a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z', ...c);
  } else {
    const q = h * 0.5, nx = q * 0.5, ny = q * 1.3, LOW: Pt[] = [[70, -262], [136, -222], [192, -170], [226, -110], [248, -58], [258, -34]];
    const NK = ([[70, -262], [134, -238], [186, -252 + ny * 0.2], [214 + nx * 0.5, -310 + ny * 0.6], [226 + nx, -374 + ny], [238 + nx, -404 + ny]] as Pt[]).map(([x, y], i): Pt => [x + (LOW[i][0] - x) * bow + Math.sin(bow * Math.PI) * i * 6, y + (LOW[i][1] - y) * bow]);
    out.push(...near, {n: 'neck', d: tube(NK, [100, 82, 58, 44, 36, 34])});
    out.push({n: 'body', d: curve([[-138, -250], [-124, -290], [-84, -316], [-46, -382], [-14, -408], [20, -386], [50, -324], [92, -306], [124, -276], [124, -232], [92, -204], [20, -200], [-60, -214], [-120, -222]])});
    const c = [NK[5][0], NK[5][1] - 4] as const;
    H1('jaw', curve([[4, 12], [36, 20 + j * 5], [62, 28 + j * 9], [70, 20 + j * 5], [30, 8]]), ...c);
    H1('head', curve([[-20, 2], [-10, -20], [14, -25], [42, -13], [72, -2], [84, 10], [80, 22], [60, 25], [28, 20], [2, 18], [-14, 14]]), ...c);
    H1('mark', curve([[66, -3], [84, 10], [80, 22], [62, 25], [60, 12]]), ...c);
    H1('ear', tube([[-8, -16], [-14, -28 - e * 3], [-14, -40 - e * 4]], [9, 13, 3]), ...c);
    H1('eye', 'M20 -10a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
  }
  return out;
};
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
/** Bahagian haiwan mana yang menutup titik (x,y): untuk mozek, piksel, jahitan, cakera. */
const hitter = (c: CanvasRenderingContext2D, parts: {n: string; d: string; m?: string}[]) => {
  const P = parts.map((p) => { const q = new Path2D(); q.addPath(new Path2D(p.d), p.m ? new DOMMatrix(p.m) : undefined); return {n: p.n, q}; }).reverse();
  return (x: number, y: number) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); let r = ''; for (const p of P) if (c.isPointInPath(p.q, x, y)) { r = p.n; break; } c.restore(); return r; };
};
const X = 1190, Y = 900, S = 1.72;
const PAL = [['#f6a6b8', '#e07f98'], ['#f9d08b', '#e0ab58'], ['#9fd8c8', '#6fb8a6'], ['#b9b3ea', '#8f86d0'], ['#f7b48f', '#e08a5e'], ['#a9d3f2', '#78add8']];
type Coil = {x: number; y: number; r: number; c: number; p: number; d: number; k: string};
export const K092QuillingCamel: React.FC = () => {
  const t = useT(), R = React.useRef<Coil[] | null>(null);
  const init = (c: CanvasRenderingContext2D) => {
    const hit = hitter(c, beast('camel', {h: 0})), out: Coil[] = [], rs = [46, 38, 31, 25, 20, 16, 12.5, 10]; let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (const r of rs) for (let q = 0; q < 2600; q++) { const x = 680 + rnd() * 1040, y = 140 + rnd() * 770; let n = hit((x - X) / S, (y - Y) / S); if (!n) continue; let ok = true; for (let a = 0; a < 12 && ok; a++) { const w = (a / 12) * TAU; if (!hit((x + Math.cos(w) * r * 0.97 - X) / S, (y + Math.sin(w) * r * 0.97 - Y) / S)) ok = false; } if (!ok) continue; for (const o of out) if ((o.x - x) ** 2 + (o.y - y) ** 2 < (o.r + r + 1) ** 2) { ok = false; break; } if (!ok) continue; if (n === 'eye') n = 'head'; out.push({x, y, r, c: n === 'body' ? [0, 1, 4, 0, 3][Math.floor(rnd() * 5)] : n === 'far' ? 3 : n === 'neck' ? [4, 1][Math.floor(rnd() * 2)] : n === 'leg' ? [1, 4][Math.floor(rnd() * 2)] : n === 'head' ? 1 : 0, p: (x + y) / 900, d: rnd() < 0.5 ? 1 : -1, k: n}); }
    R.current = out;
  };
  const spiral = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string[], op: number, d: number, a0: number, w = 3.6) => {
    // op 0..1: ketat -> longgar; jalur luar kekal bulat
    const n = Math.max(2.4, Math.min(6.5, r / 6.2)), st = Math.ceil(n * 22); c.beginPath();
    for (let i = 0; i <= st; i++) { const u = i / st, q = Math.pow(u, 0.72 + op * 0.65) * r, a = a0 + d * u * n * TAU, X0 = x + Math.cos(a) * q, Y0 = y + Math.sin(a) * q; if (i) c.lineTo(X0, Y0); else c.moveTo(X0, Y0); }
    c.strokeStyle = 'rgba(70,40,60,.26)'; c.lineWidth = w; c.save(); c.translate(4, 5.5); c.stroke(); c.restore(); c.strokeStyle = col[1]; c.lineWidth = w + 1.4; c.stroke(); c.strokeStyle = col[0]; c.lineWidth = w * 0.66; c.stroke();
    c.beginPath(); c.arc(x, y, r, 0, TAU); c.strokeStyle = col[1]; c.lineWidth = w + 1.2; c.stroke(); c.strokeStyle = '#fff'; c.globalAlpha = 0.5; c.lineWidth = 1.2; c.stroke(); c.globalAlpha = 1;
  };
  const strip = (c: CanvasRenderingContext2D, d: Path2D, col: string[], w = 6) => { c.save(); c.translate(6, 8); c.strokeStyle = 'rgba(70,40,60,.24)'; c.lineWidth = w; c.stroke(d); c.restore(); c.strokeStyle = col[1]; c.lineWidth = w + 1.4; c.stroke(d); c.strokeStyle = col[0]; c.lineWidth = w * 0.55; c.stroke(d); };
  const draw = (c: CanvasRenderingContext2D) => {
    if (!R.current) init(c); c.lineCap = 'round'; c.lineJoin = 'round';
    c.fillStyle = '#fbf6ee'; c.fillRect(0, 0, W, H); for (let i = 0; i < 700; i++) { c.fillStyle = i % 2 ? 'rgba(200,180,160,.14)' : 'rgba(255,255,255,.8)'; c.fillRect((i * 7919) % 1920, (i * 104729) % 1080, 3 + (i % 5) * 3, 1.6); }
    // matahari gulung
    spiral(c, 640, 250, 104, PAL[1], 0.5 + 0.5 * wave(t, 1), 1, t * TAU, 6); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU - t * TAU / 8, r1 = 122, r2 = 170 + 14 * wave(t, 2, i / 2), tx = -Math.sin(a) * 17, ty = Math.cos(a) * 17, cx = 640, cy = 250; const p = new Path2D(`M${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}Q${cx + Math.cos(a) * 146 + tx} ${cy + Math.sin(a) * 146 + ty} ${cx + Math.cos(a) * r2} ${cy + Math.sin(a) * r2}Q${cx + Math.cos(a) * 146 - tx} ${cy + Math.sin(a) * 146 - ty} ${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}`); strip(c, p, PAL[i % 2 ? 4 : 1], 4.4); }
    // bukit pasir: jalur kertas selari
    for (let k = 0; k < 7; k++) { const b = 900 + k * 27; let d = ''; for (let x = -20; x <= 1960; x += 40) d += `${d ? 'L' : 'M'}${x} ${(b + Math.sin(x / 330 + k * 0.32 + 0.6) * 26 + Math.sin(TAU * (t + x / 1960) + k * 0.5) * 5).toFixed(1)}`; strip(c, new Path2D(d), PAL[[2, 5, 2, 1, 2, 5, 2][k]], 7); }
    const parts = beast('camel', {h: 0});
    for (const p of parts) { if (p.n === 'eye' || p.n === 'mark') continue; const q = new Path2D(); q.addPath(new Path2D(p.d), new DOMMatrix([S, 0, 0, S, X, Y]).multiply(p.m ? new DOMMatrix(p.m) : new DOMMatrix())); c.fillStyle = p.n === 'far' || p.n === 'farhoof' ? '#e9e4f7' : '#fff6e6'; c.fill(q); }
    for (const o of R.current!) spiral(c, o.x, o.y, o.r, PAL[o.c], 0.5 + 0.5 * wave(t, 1, o.p), o.d, o.p * 9 + wave(t, 1, o.p + 0.2) * 0.9, o.r > 24 ? 3.8 : o.r > 14 ? 3 : 2.3);
    for (const p of parts) { if (p.n === 'eye' || p.n === 'mark' || p.n === 'jaw') continue; const q = new Path2D(); q.addPath(new Path2D(p.d), new DOMMatrix([S, 0, 0, S, X, Y]).multiply(p.m ? new DOMMatrix(p.m) : new DOMMatrix())); strip(c, q, p.n === 'far' || p.n === 'farhoof' ? ['#c9c3f0', '#9d94d8'] : ['#d98a5a', '#b0653a'], 6.5); }
    c.fillStyle = '#5a3040'; c.beginPath(); c.arc(X + S * 263, Y + S * -418, 8.5, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(X + S * 263 + 3, Y + S * -418 - 3, 2.8, 0, TAU); c.fill();
    // bunga quilling + daun kiri bawah
    [[150, 900, 1.1, 0], [330, 965, 0.85, 3], [1800, 940, 0.95, 5]].forEach(([x, y, s, k], i) => { const sw = wave(t, 2, i * 0.3) * 0.05; c.save(); c.translate(x, y + 60); c.rotate(sw); c.scale(s, s); strip(c, new Path2D('M0 40C-8 -20 6 -70 0 -120'), PAL[2], 6); strip(c, new Path2D('M0 -10C40 -50 84 -44 104 -70C80 -8 40 6 0 -10M0 10C-40 -30 -84 -20 -104 -44C-84 20 -40 26 0 10'), PAL[2], 5); for (let a = 0; a < 6; a++) { const w = (a / 6) * TAU + t * TAU / 6; spiral(c, Math.cos(w) * 44, -160 + Math.sin(w) * 44, 23, PAL[k], 0.5 + 0.5 * wave(t, 1), 1, w, 3.4); } spiral(c, 0, -160, 18, PAL[1], 0.3, 1, 0, 3); c.restore(); });
    // awan gulung
    [[200, 190, 0], [930, 130, 0.4]].forEach(([x0, y, p]) => { const x = x0 + wave(t, 1, p) * 26; [[-70, 12, 32], [-14, -14, 46], [52, 6, 38]].forEach(([a, b, r], i) => spiral(c, x + a, y + b, r, PAL[5], 0.5 + 0.5 * wave(t, 1, p + i * 0.2), i % 2 ? 1 : -1, p + i, 4)); });
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
