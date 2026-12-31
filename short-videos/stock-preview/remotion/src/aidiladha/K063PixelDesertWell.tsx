import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 320x180: unta minum di palung perigi gurun; baldi naik turun pada takal, unggun, bintang dan bulan. */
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
type Fr = {w: number; h: number; ox: number; oy: number; d: string[]};
export const K063PixelDesertWell: React.FC = () => {
  const t = useT(), F = Math.floor(t * 120) % 120, T = F / 120, SP = React.useRef<Record<string, Fr>>({});
  // unta dirasterkan daripada bentuk vektor: jadi sprite 1px tepat
  const sprite = (c: CanvasRenderingContext2D, key: string, o: Parameters<typeof beast>[1], s: number): Fr => { if (SP.current[key]) return SP.current[key]; const hit = hitter(c, beast('camel', o)), w = Math.ceil(530 * s), h = Math.ceil(480 * s), d: string[] = []; for (let y = 0; y < h; y++) { let r = ''; for (let x = 0; x < w; x++) { const q = hit((x + 0.5) / s - 180, (y + 0.5) / s - 470); r += !q ? '.' : q === 'far' ? 'f' : q === 'farhoof' || q === 'hoof' ? 'k' : q === 'eye' ? 'e' : q === 'mark' || q === 'jaw' ? 'm' : q === 'tuft' ? 'k' : 'b'; } d.push(r); } return (SP.current[key] = {w, h, ox: 180 * s, oy: 470 * s, d}); };
  const draw = (c: CanvasRenderingContext2D) => {
    const R = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), w, h); };
    ['#0c0f33', '#10143f', '#161b4e', '#1e2360', '#292c70', '#38357e', '#4b3f88', '#63498e'].forEach((k, i) => { R(0, i * 14, 320, 14, k); if (i) for (let x = (i % 2) * 2; x < 320; x += 4) { R(x, i * 14 - 1, 2, 1, k); R(x + 2, i * 14 - 3, 1, 1, k); } });
    const r = mulberry32(8); for (let i = 0; i < 90; i++) { const x = Math.floor(r() * 320), y = Math.floor(r() * 84), q = Math.floor(r() * 60), b = (F + q) % 60; R(x, y, 1, 1, b < 6 ? '#ffffff' : b < 40 ? '#c9c4f0' : '#6f6bb0'); if (i % 13 === 0 && b < 6) { R(x - 1, y, 3, 1, '#fff'); R(x, y - 1, 1, 3, '#fff'); } }
    for (let y = -15; y <= 15; y++) for (let x = -15; x <= 15; x++) { if (x * x + y * y < 230 && (x + 6) ** 2 + (y + 4) ** 2 > 170) R(258 + x, 32 + y, 1, 1, x + y > 8 ? '#fff6cf' : '#ffe59a'); }
    { const u = ((T - 0.3 + 1) % 1) * 9; if (u < 1) for (let i = 0; i < 9; i++) R(170 - u * 110 + i * 2, 14 + u * 34 - i * 0.8, 2, 1, i < 3 ? '#fff' : '#a9a4e0'); }
    const dune = (b: number, a: number, k: number, p: number, f: string, l: string, sh: string) => { for (let x = 0; x < 320; x++) { const y = Math.round(b + a * Math.sin((x / 320) * TAU * k + p) + a * 0.35 * Math.sin((x / 320) * TAU * k * 2.3 + p)), s = Math.cos((x / 320) * TAU * k + p); R(x, y, 1, 180 - y, s > 0.1 ? sh : f); R(x, y, 1, 1, l); if ((x + y) % 2 && Math.abs(s - 0.1) < 0.18) R(x, y + 3, 1, 180 - y, f); } };
    dune(100, 8, 1.3, 0.5, '#5a4584', '#9a7ab0', '#46367a'); dune(114, 6, 2.1, 2.4, '#7a5286', '#c48fa8', '#5f437c');
    dune(130, 2, 1.2, 4, '#b9785e', '#f0b277', '#a8684f'); R(0, 136, 320, 44, '#b9785e'); for (let i = 0; i < 230; i++) R(r() * 320, 134 + r() * 46, 2 + (i % 3), 1, i % 2 ? '#d9996f' : '#96584a');
    // kurma
    const palm = (x: number, y: number, h: number, p: number) => { const s = Math.round(Math.sin(TAU * (T * 2 + p)) * 1); for (let i = 0; i < h; i++) { const q = Math.round((i / h) ** 2 * 5); R(x + q, y - i, 3, 1, i % 4 ? '#6b4048' : '#8f5a52'); } const tx = x + 6, ty = y - h; [[-1, -0.5], [-1, 0.2], [-0.8, 0.9], [1, -0.5], [1, 0.2], [0.8, 0.9], [-0.35, -1], [0.4, -1]].forEach(([dx, dy], j) => { for (let i = 0; i < 15; i++) { const X = tx + dx * i + (i > 8 ? s : 0), Y = ty + dy * i * 0.7 + (i * i) * 0.045; R(X, Y, 2, 1, j % 2 ? '#2f6b62' : '#3f8a72'); if (i % 2 && i > 2) R(X, Y + 1, 1, 2, '#24544f'); } }); R(tx - 2, ty + 2, 2, 2, '#e0913f'); R(tx + 2, ty + 3, 2, 2, '#c9702f'); };
    palm(22, 138, 46, 0); palm(40, 142, 34, 0.4); palm(292, 136, 40, 0.7);
    // perigi
    const wx = 150, wy = 148; R(wx - 22, wy + 6, 60, 3, '#8a4f45'); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) R(wx - 18 + i * 7 - (j % 2) * 3, wy - 14 + j * 5, 6, 4, ['#a9a0b8', '#8f86a4', '#bdb4c8'][(i + j) % 3]); R(wx - 21, wy - 17, 44, 3, '#d3cad8'); R(wx - 16, wy - 15, 34, 1, '#2b2350');
    R(wx - 19, wy - 56, 3, 40, '#7a4a3a'); R(wx + 18, wy - 56, 3, 40, '#7a4a3a'); R(wx - 18, wy - 56, 1, 40, '#b0745a'); for (let i = 0; i < 9; i++) R(wx - 26 + i, wy - 56 - i, 54 - i * 2, 1, i % 3 ? '#c98a4f' : '#e6b06a'); R(wx - 21, wy - 48, 44, 2, '#8f5a42'); const wh = Math.floor(F / 5) % 4; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y < 21) R(wx + 1 + x, wy - 46 + y, 1, 1, (wh % 2 ? Math.abs(x) === Math.abs(y) : x === 0 || y === 0) ? '#ffd98a' : '#8f5a42');
    const bk = Math.round(13 + 12 * Math.cos(TAU * T * 2)); R(wx + 1, wy - 42, 1, bk + 2, '#e9d3a8'); if (bk < 22) { const by = wy - 40 + bk; R(wx - 3, by, 9, 6, '#a8693f'); R(wx - 3, by, 9, 1, '#e6b06a'); R(wx - 2, by + 3, 7, 1, '#6b4030'); for (let i = 0; i < 3; i++) { const u = (T * 10 + i / 3) % 1; R(wx - 2 + i * 3, by + 6 + u * 9, 1, 2, '#8fd3f0'); } R(wx - 3, wy - 17, 9, 2, '#d3cad8'); }
    // palung
    R(178, wy - 4, 44, 9, '#7a4a3a'); R(178, wy - 4, 44, 2, '#b0745a'); R(180, wy - 3, 40, 2, '#5fb3e0'); for (let i = 0; i < 6; i++) R(181 + ((i * 9 + Math.floor(F / 6) * 2) % 36), wy - 3 + (i % 2), 3, 1, '#d8f3ff'); R(181, wy + 5, 3, 3, '#5f3630'); R(216, wy + 5, 3, 3, '#5f3630');
    const put = (s: Fr, x: number, y: number, fl: boolean, P: Record<string, string>, cloth: string) => { R(x - 24, y, 50, 2, '#8a4f45'); s.d.forEach((l, j) => { for (let i = 0; i < l.length; i++) { const q = l[i]; if (q === '.') continue; const X = fl ? x + s.ox - i : x - s.ox + i, Y = y - s.oy + j; let f = P[q]; if (q === 'b' && (j === 0 || s.d[j - 1][i] === '.')) f = P.l; else if (q === 'b' && (j === s.h - 1 || s.d[j + 1]?.[i] === '.' || s.d[j + 2]?.[i] === '.')) f = P.d; const lx = i - s.ox, ly = j - s.oy; if (q === 'b' && lx > -s.w * 0.155 && lx < s.w * 0.075 && ly < -s.oy * 0.52 && ly > -s.oy * 0.78) f = (i + j) % 4 === 0 ? '#ffd98a' : ly > -s.oy * 0.555 ? '#ffd98a' : cloth; R(X, Y, 1, 1, f); } }); };
    const PA = {b: '#d99a5c', l: '#ffd29a', d: '#a86a45', f: '#7f4d40', k: '#3a2238', m: '#a86a45', e: '#1a1030'}, PB = {b: '#f0d6b0', l: '#fff3d8', d: '#c79c7c', f: '#957060', k: '#3a2238', m: '#c79c7c', e: '#1a1030'}, PC = {b: '#a8644a', l: '#d98f66', d: '#7a4438', f: '#5a3030', k: '#2a1830', m: '#7a4438', e: '#1a1030'};
    const q4 = Math.floor(F / 15) % 8, dk = [30, 34, 38, 34, 30, 34, 38, 34][q4], up = [4, 7, 10, 7, 4, 1, -2, 1][q4], tl = [0, 0.5, 1, 0.5, 0, -0.5, -1, -0.5][(q4 * 3) % 8];
    put(sprite(c, 'a' + dk + tl, {h: dk, w: tl, bow: [0.86, 0.9, 0.93, 0.9, 0.86, 0.9, 0.93, 0.9][q4]}, 0.17), 262, 158, true, PA, '#c9434f'); put(sprite(c, 'b' + up + tl, {h: up, w: tl, j: q4 % 2}, 0.19), 96, 160, false, PB, '#2f7f8f'); put(sprite(c, 'c' + up, {h: -up, w: 0, j: (q4 + 1) % 2}, 0.12), 58, 166, false, PC, '#e0913f');
    // unggun
    const fx = 208, fy = 172; for (let y = -7; y <= 5; y++) for (let x = -26; x <= 26; x++) if ((x / 26) ** 2 + (y / 7) ** 2 < 1 && (x + y + (F % 6 < 3 ? 1 : 0)) % 2) R(fx + x, fy + y, 1, 1, 'rgba(255,170,80,.35)'); R(fx - 7, fy, 14, 2, '#5a2f2a'); R(fx - 5, fy - 2, 10, 2, '#7a4034');
    const fr = [[0, 2, 4, 6, 8, 9, 6, 3, 2], [1, 3, 5, 7, 9, 7, 5, 3, 1], [0, 2, 5, 8, 7, 9, 6, 4, 1], [1, 3, 4, 8, 10, 8, 5, 2, 1]][Math.floor(F / 4) % 4]; fr.forEach((h, i) => { R(fx - 4 + i, fy - 2 - h, 1, h, '#ff6b3a'); R(fx - 4 + i, fy - 2 - h * 0.62, 1, Math.ceil(h * 0.62), '#ffb03f'); if (h > 5) R(fx - 4 + i, fy - 2 - h * 0.3, 1, Math.ceil(h * 0.3), '#fff0a8'); });
    for (let i = 0; i < 7; i++) { const u = (T * 5 + i / 7) % 1; R(fx - 3 + ((i * 5) % 8) + Math.sin(u * 7 + i) * 3, fy - 10 - u * 34, 1, 1, u > 0.6 ? '#c9434f' : '#ffb03f'); }
    for (let i = 0; i < 13; i++) { const x = (i * 27) % 320, y = 176 - (i * 7) % 9; R(x, y - 3, 1, 3, '#4f7a5a'); R(x + 2, y - 4, 1, 4, '#3f6650'); R(x - 2, y - 2, 1, 2, '#3f6650'); }
  };
  return <AbsoluteFill><Cv w={320} h={180} q={1} draw={draw} style={{imageRendering: 'pixelated'}} /></AbsoluteFill>;
};
