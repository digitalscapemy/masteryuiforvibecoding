import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Relief tembaga ketuk (repousse): unta, matahari dan bukit pasir timbul pada plat berketuk; cahaya hangat menyapu permukaan. */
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
const CW = 960, CHH = 540;
export const K093CopperCamel: React.FC = () => {
  const t = useT(), F = React.useRef<{nx: Float32Array; ny: Float32Array; p: Float32Array} | null>(null), off = React.useRef<HTMLCanvasElement | null>(null);
  const init = (c: CanvasRenderingContext2D) => {
    const N = CW * CHH, hit = hitter(c, beast('camel', {h: 0})), S = 1.78, lab = new Uint8Array(N), G: Record<string, number> = {body: 1, neck: 2, head: 3, jaw: 4, mark: 5, ear: 6, eye: 7, leg: 8, hoof: 9, tail: 10, tuft: 11, far: 12, farhoof: 13};
    for (let y = 0; y < CHH; y++) for (let x = 0; x < CW; x++) { const h = hit((x * 2 - 640) / S, (y * 2 - 900) / S); if (h) lab[y * CW + x] = G[h]; }
    // jarak ke sempadan bahagian (chamfer dua laluan)
    const d = new Float32Array(N).fill(1e4); for (let y = 1; y < CHH - 1; y++) for (let x = 1; x < CW - 1; x++) { const i = y * CW + x; if (lab[i] !== lab[i + 1] || lab[i] !== lab[i + CW]) d[i] = 0; }
    for (let y = 1; y < CHH; y++) for (let x = 1; x < CW - 1; x++) { const i = y * CW + x; d[i] = Math.min(d[i], d[i - 1] + 1, d[i - CW] + 1, d[i - CW - 1] + 1.414, d[i - CW + 1] + 1.414); }
    for (let y = CHH - 2; y >= 0; y--) for (let x = CW - 2; x > 0; x--) { const i = y * CW + x; d[i] = Math.min(d[i], d[i + 1] + 1, d[i + CW] + 1, d[i + CW + 1] + 1.414, d[i + CW - 1] + 1.414); }
    // pusat ketukan tukul
    const cell = 22, gx = Math.ceil(CW / cell) + 2, rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5; return s - Math.floor(s); };
    let h = new Float32Array(N); const p = new Float32Array(N);
    for (let y = 0; y < CHH; y++) for (let x = 0; x < CW; x++) {
      const i = y * CW + x, X = x * 2, Y = y * 2, cx = Math.floor(x / cell), cy = Math.floor(y / cell); let m = 1e9;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = (cy + b + 1) * gx + cx + a + 1, u = (cx + a + 0.5 + (rnd(k) - 0.5) * 0.8) * cell - x, v = (cy + b + 0.5 + (rnd(k + 5000) - 0.5) * 0.8) * cell - y; m = Math.min(m, u * u + v * v); }
      const dim = Math.min(1, m / (cell * cell * 0.5)) * 2.6; let z = dim, pat = 0;
      const L = lab[i], bd = Math.min(X, Y, W - X, H - Y);
      // bukit pasir berlapis
      const d1 = Y - (838 + 46 * Math.sin(X / 300 + 0.8)), d2 = Y - (930 + 34 * Math.sin(X / 240 + 3)); if (d1 > 0) z = 3 + Math.min(5, d1 * 0.12) + Math.sin(d1 / 5.4) * 0.85 * Math.min(1, d1 / 20) + dim * 0.2; if (d2 > 0) z = 7 + Math.min(6, d2 * 0.14) + Math.sin(d2 / 5.8 + X / 90) * 0.85 + dim * 0.2;
      // matahari + sinar
      const sx = X - 1000, sy = Y - 300, sr = Math.hypot(sx, sy), sa = Math.atan2(sy, sx); if (d1 <= 0) { if (sr < 118) z = 3 + Math.sqrt(Math.max(0, 1 - (sr / 118) ** 2)) * 13 + dim * 0.3; else if (sr > 134 && sr < 250) { const w = Math.abs(((sa / TAU) * 20 + 20.5) % 1 - 0.5) * 2, k = (1 - (sr - 134) / 116) * 0.8; if (w < k) z = dim * 0.3 + 2 + (k - w) * 9; } }
      // unta
      if (L) { const e = d[i], far = L === 12 || L === 13; z = (far ? 4 : 9) + Math.pow(Math.min(e, 34), 0.62) * (far ? 1.7 : 2.5) + (L === 1 ? Math.sin((X * 0.5 + Y) / 9) * 0.35 : 0) + dim * 0.16; if (L === 7) z = 11; } else { const e = d[i]; if (e < 9 && d1 < 0) pat = 1 - e / 9; }
      // bingkai tali
      if (bd < 58) { const q = (bd - 32) / 22; z = Math.abs(q) < 1 ? 5 + Math.sqrt(1 - q * q) * 9 + Math.sin((X + Y + (Y < 60 || Y > H - 60 ? 0 : Y * 0)) / 9 + q * 1.8) * 1.5 : 1; if (bd > 50) pat = 0.8; }
      h[i] = z; p[i] = Math.min(1, pat * 0.8 + (L ? 0 : Math.max(0, 0.5 + 0.5 * Math.sin(X / 170 + Math.sin(Y / 120) * 1.6) * Math.cos(Y / 140 + 1) - 0.62) * 1.7) + (1 - dim / 2.6) * 0.1);
    }
    for (let q = 0; q < 2; q++) { const o = new Float32Array(N); for (let y = 0; y < CHH; y++) for (let x = 0; x < CW; x++) { let a = 0, m = 0; for (let j = -1; j <= 1; j++) for (let l = -1; l <= 1; l++) { const X = x + l, Y = y + j; if (X < 0 || Y < 0 || X >= CW || Y >= CHH) continue; const w = j && l ? 1 : j || l ? 2 : 4; a += h[Y * CW + X] * w; m += w; } o[y * CW + x] = a / m; } h = o; }
    const nx = new Float32Array(N), ny = new Float32Array(N); for (let y = 0; y < CHH; y++) for (let x = 0; x < CW; x++) { const i = y * CW + x, a = -(h[y * CW + Math.min(CW - 1, x + 1)] - h[y * CW + Math.max(0, x - 1)]) * 0.62, b = -(h[Math.min(CHH - 1, y + 1) * CW + x] - h[Math.max(0, y - 1) * CW + x]) * 0.62, l = 1 / Math.sqrt(a * a + b * b + 1); nx[i] = a * l; ny[i] = b * l; }
    F.current = {nx, ny, p}; off.current = document.createElement('canvas'); off.current.width = CW; off.current.height = CHH;
  };
  const draw = (c: CanvasRenderingContext2D) => {
    if (!F.current) init(c); const {nx, ny, p} = F.current!, o = off.current!.getContext('2d', {willReadFrequently: true})!, im = o.createImageData(CW, CHH), px = im.data;
    const a = -2.2 + wave(t, 1) * 0.75, lx = Math.cos(a) * 0.72, ly = Math.sin(a) * 0.72, lz = 0.69, sw = t * 3400 - 700; // cahaya bergoyang + jalur sapuan
    for (let y = 0; y < CHH; y++) for (let x = 0; x < CW; x++) { const i = y * CW + x, n = nx[i], m = ny[i], z = Math.sqrt(Math.max(0, 1 - n * n - m * m)), df = Math.max(0, n * lx + m * ly + z * lz), rz = 2 * df * z - lz, sp = Math.pow(Math.max(0, rz), 18), q = (x * 2 + y * 0.9 - sw) / 210, bd = Math.exp(-q * q), v = 1.02 - 0.34 * (((x - 480) / 620) ** 2 + ((y - 270) / 400) ** 2), k = (0.16 + df * 1.02 + bd * (0.16 + 0.55 * Math.max(0, n * 0.5 + z * 0.55))) * v, pa = p[i], j = i * 4;
      px[j] = Math.min(255, (214 - pa * 130) * k + 255 * sp * 0.5 * (1 - pa * 0.6) + bd * 14); px[j + 1] = Math.min(255, (118 + pa * 44) * k + 206 * sp * 0.5 + bd * 9); px[j + 2] = Math.min(255, (72 + pa * 76) * k + 160 * sp * 0.46 + bd * 5); px[j + 3] = 255; }
    o.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(off.current!, 0, 0, W, H);
  };
  return (
    <AbsoluteFill>
      <Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}><defs><radialGradient id="rv" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#ffe2c0" /><stop offset=".35" stopColor="#d9814a" /><stop offset="1" stopColor="#5a2614" /></radialGradient></defs>
        {[[104, 104], [1816, 104], [104, 976], [1816, 976]].map(([x, y], i) => <g key={i}><circle cx={x + 4} cy={y + 6} r={23} fill="#2a100a" opacity={0.55} /><circle cx={x} cy={y} r={21} fill="url(#rv)" /></g>)}
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 2 + i * 0.37) % 1, s = Math.sin(Math.PI * u) ** 4; return <path key={i} transform={`translate(${[430, 905, 730, 1010, 560][i]} ${[196, 160, 520, 215, 420][i]}) scale(${(s * 0.8).toFixed(3)}) rotate(${i * 18})`} d="M0 -52L6 -6L52 0L6 6L0 52L-6 6L-52 0L-6 -6Z" fill="#fff4de" />; })}</svg>
    </AbsoluteFill>
  );
};
