import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pasu tembikar gaya black-figure berputar: barisan kambing dan daun mengelilingi badan pasu (unjuran silinder dikira sendiri). */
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
const beast = (k: Kind, o: {g?: number | null; h?: number; j?: number; w?: number; e?: number; amp?: number} = {}): Part[] => {
  const {g = null, h = 0, j = 0, w = 0, e = 0, amp = 1} = o, s = SPEC[k], A = s.A * amp;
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
    const q = h * 0.5, nx = q * 0.5, ny = q * 1.3;
    out.push(...near, {n: 'neck', d: tube([[70, -262], [134, -238], [186, -252 + ny * 0.2], [214 + nx * 0.5, -310 + ny * 0.6], [226 + nx, -374 + ny], [238 + nx, -404 + ny]], [100, 82, 58, 44, 36, 34])});
    out.push({n: 'body', d: curve([[-138, -250], [-124, -290], [-84, -316], [-46, -382], [-14, -408], [20, -386], [50, -324], [92, -306], [124, -276], [124, -232], [92, -204], [20, -200], [-60, -214], [-120, -222]])});
    const c = [238 + nx, -408 + ny] as const;
    H1('jaw', curve([[4, 12], [36, 20 + j * 5], [62, 28 + j * 9], [70, 20 + j * 5], [30, 8]]), ...c);
    H1('head', curve([[-20, 2], [-10, -20], [14, -25], [42, -13], [72, -2], [84, 10], [80, 22], [60, 25], [28, 20], [2, 18], [-14, 14]]), ...c);
    H1('mark', curve([[66, -3], [84, 10], [80, 22], [62, 25], [60, 12]]), ...c);
    H1('ear', tube([[-8, -16], [-14, -28 - e * 3], [-14, -40 - e * 4]], [9, 13, 3]), ...c);
    H1('eye', 'M20 -10a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z', ...c);
  }
  return out;
};
const X = 1220, TC = '#c8693a', BK = '#1c1412', CR = '#f0c9a0';
const PROF: [number, number][] = [[150, 128], [168, 150], [190, 138], [240, 104], [310, 100], [360, 150], [430, 262], [520, 330], [620, 344], [720, 306], [810, 220], [880, 142], [930, 122], [968, 168], [992, 172]];
const rad = (y: number) => { const n = PROF.length; for (let i = 0; i < n - 1; i++) if (y <= PROF[i + 1][0]) { const [a, b] = PROF[i], [c, d] = PROF[i + 1], h = c - a, u = Math.max(0, (y - a) / h), m = (k: number) => (k <= 0 || k >= n - 1 ? 0 : (PROF[k + 1][1] - PROF[k - 1][1]) / (PROF[k + 1][0] - PROF[k - 1][0])); return (2 * u ** 3 - 3 * u * u + 1) * b + (u ** 3 - 2 * u * u + u) * h * m(i) + (-2 * u ** 3 + 3 * u * u) * d + (u ** 3 - u * u) * h * m(i + 1); } return 172; };
/** Tukar path mutlak (M/L/C/A/Z) ke titik pada silinder: sudut = x/344, tinggi = y. */
const flat = (d: string, m?: string) => { // sampel path kepada poligon
  const n = (m ?? 'matrix(1,0,0,1,0,0)').match(/-?[\d.]+/g)!.map(Number), T = (x: number, y: number): Pt => [n[0] * x + n[2] * y + n[4], n[1] * x + n[3] * y + n[5]], o: Pt[] = []; let p: Pt = [0, 0];
  for (const s of d.match(/[MLCAZ][^MLCAZ]*/g) ?? []) { const v = (s.slice(1).match(/-?[\d.]+/g) ?? []).map(Number); if (s[0] === 'M' || s[0] === 'L') { p = [v[0], v[1]]; o.push(T(...p)); } else if (s[0] === 'C') { for (let i = 1; i <= 4; i++) { const u = i / 4, w = 1 - u; o.push(T(w ** 3 * p[0] + 3 * w * w * u * v[0] + 3 * w * u * u * v[2] + u ** 3 * v[4], w ** 3 * p[1] + 3 * w * w * u * v[1] + 3 * w * u * u * v[3] + u ** 3 * v[5])); } p = [v[4], v[5]]; } else if (s[0] === 'A') { const q: Pt = [v[5], v[6]], dx = q[0] - p[0], dy = q[1] - p[1]; for (let i = 1; i <= 4; i++) { const u = i / 4, h = Math.sin(u * Math.PI) * 0.42; o.push(T(p[0] + dx * u + dy * h, p[1] + dy * u - dx * h)); } p = q; } }
  return o;
};
export const K044FriezeVase: React.FC = () => {
  const t = useT(), N = 6, rot = -t * TAU * (2 / N);
  const pj = (a: number, y: number): [number, number, number] => { const r = rad(y); return [X + Math.sin(a) * r, y + Math.cos(a) * r * 0.13 - 40, Math.cos(a)]; };
  const wrap = (pts: Pt[], a0: number, y0: number, s: number, f: string, key: string, st?: string) => { const q = pts.map(([x, y]) => pj(a0 + rot + (x * s) / 330, y0 + y * s)); const c = q.reduce((z, p) => z + p[2], 0) / q.length; if (c < 0.02) return null; const e = q.map((p) => (p[2] < 0 ? ([X + Math.sign(p[0] - X) * rad(y0 + pts[0][1] * s), p[1]] as Pt) : ([p[0], p[1]] as Pt))); return <path key={key} d={'M' + e.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L') + 'Z'} fill={f} stroke={st} strokeWidth={st ? 2 : 0} strokeLinejoin="round" />; };
  const cap = (y: number) => rad(y) * 0.13;
  const band = (y0: number, y1: number, f: string, k: string) => { const S = Array.from({length: 9}, (_, i) => y0 + ((y1 - y0) * i) / 8); return <path key={k} d={`M${f1(X - rad(y0) - 1)} ${y0 - 40}A${f1(rad(y0))} ${f1(cap(y0))} 0 0 0 ${f1(X + rad(y0) + 1)} ${y0 - 40}` + S.map((y) => `L${f1(X + rad(y) + 1)} ${f1(y - 40)}`).join('') + `A${f1(rad(y1))} ${f1(cap(y1))} 0 0 1 ${f1(X - rad(y1) - 1)} ${y1 - 40}` + [...S].reverse().map((y) => `L${f1(X - rad(y) - 1)} ${f1(y - 40)}`).join('') + 'Z'} fill={f} />; };
  const body = `M${X - PROF[0][1]} ${PROF[0][0] - 40}` + Array.from({length: 85}, (_, i) => `L${f1(X - rad(150 + i * 10))} ${110 + i * 10}`).join('') + `A172 22 0 0 0 ${X + 172} 952` + Array.from({length: 85}, (_, i) => `L${f1(X + rad(990 - i * 10))} ${950 - i * 10}`).join('') + 'Z';
  const goats = Array.from({length: N}, (_, i) => { const P = beast('goat', {g: t * 6 + (i % 2) * 0.5, h: 4 + wave(t, 2, (i % 2) / 2) * 5, w: wave(t, 2, (i % 2) / 2) * 0.6}); return P.map((p, j) => (p.n === 'eye' ? null : wrap(flat(p.d, p.m), (i / N) * TAU, 690, 0.88, p.n === 'beard' || p.n === 'mark' ? '#7a2f1c' : BK, `${i}-${j}`, p.n === 'neck' || p.n === 'body' || p.n === 'far' ? CR : undefined))).concat(P.filter((p) => p.n === 'eye').map((p) => wrap(flat(tube([[20, -7], [32, -7]], [9, 9]), p.m), (i / N) * TAU, 690, 0.88, CR, `e${i}`))); });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1e4d3" /><stop offset="1" stopColor="#c9a98c" /></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f4322" /><stop offset=".3" stopColor="#dd8450" /><stop offset=".62" stopColor={TC} /><stop offset="1" stopColor="#7a3519" /></linearGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1a0a04" stopOpacity=".55" /><stop offset=".22" stopColor="#1a0a04" stopOpacity="0" /><stop offset=".3" stopColor="#fff" stopOpacity=".26" /><stop offset=".4" stopColor="#fff" stopOpacity="0" /><stop offset=".7" stopColor="#1a0a04" stopOpacity=".05" /><stop offset="1" stopColor="#1a0a04" stopOpacity=".7" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3a2010" stopOpacity=".7" /><stop offset="1" stopColor="#3a2010" stopOpacity="0" /></radialGradient><linearGradient id="mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efe6da" /><stop offset="1" stopColor="#a99682" /></linearGradient><clipPath id="vc"><path d={body} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d={`M${-200 + wave(t, 1) * 26} 0H520L1360 1080H500Z`} fill="#fff" opacity={0.26} /><path d={`M${640 + wave(t, 1) * 26} 0H760L1600 1080H1470Z`} fill="#fff" opacity={0.2} />
        <rect y={930} width={W} height={150} fill="url(#mb)" /><path d="M0 930H1920" stroke="#fff" strokeWidth={4} opacity={0.7} />{[[80, 1010, 420], [700, 980, 260], [1500, 1030, 330]].map(([x, y, l], i) => <path key={i} d={`M${x} ${y}q${l / 3} -26 ${l / 2} 4t${l / 2} -8`} stroke="#8d7a68" strokeWidth={3} fill="none" opacity={0.45} />)}
        <ellipse cx={X + 90} cy={964} rx={420} ry={42} fill="url(#sh)" />
        {[-1, 1].map((s) => <g key={s}><path d={curve([[X + s * 100, 190], [X + s * 200, 180], [X + s * 262, 250], [X + s * 250, 340], [X + s * 206, 400]], false)} stroke={BK} strokeWidth={36} fill="none" strokeLinecap="round" /><path d={curve([[X + s * 100, 184], [X + s * 204, 174], [X + s * 270, 246], [X + s * 258, 338]], false)} stroke="#8a6a58" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g>)}
        <path d={body} fill="url(#cl)" />
        <g clipPath="url(#vc)">
          {band(150, 194, BK, 'a')}{band(236, 330, BK, 'b')}{band(400, 412, BK, 'c')}{band(462, 472, BK, 'd')}{band(706, 718, BK, 'e')}{band(770, 782, BK, 'f')}{band(850, 1000, BK, 'g')}
          {/* daun leher */}
          {Array.from({length: 18}, (_, i) => wrap([[0, 0], [16, -22], [0, -62], [-16, -22]], (i / 18) * TAU * 1, 322, 1.0, CR, 'n' + i))}
          {/* kunci Yunani ringkas -> gelombang segi */}
          {Array.from({length: 24}, (_, i) => wrap([[-34, 0], [-34, -36], [22, -36], [22, -12], [-6, -12], [-6, -22], [10, -22], [10, -28], [-24, -28], [-24, -6], [36, -6], [36, 0]], (i / 24) * TAU, 456, 1, BK, 'k' + i))}
          {goats}
          {Array.from({length: N}, (_, i) => [0, 1, 2, 3, 4].map((j) => wrap([[0, 0], [15, -12], [36, -14], [22, 4]].map(([x, y]): Pt => [(j % 2 ? x : -x), y - j * 34]), ((i + 0.52) / N) * TAU, 676, 1, BK, `l${i}-${j}`)).concat([wrap([[-3, 10], [3, 10], [3, -160], [-3, -160]], ((i + 0.52) / N) * TAU, 680, 1, BK, 'lt' + i)]))}
          {Array.from({length: 24}, (_, i) => wrap([[0, 0], [20, -20], [0, -40], [-20, -20]], (i / 24) * TAU, 764, 1, i % 2 ? BK : '#7a2f1c', 'd' + i))}
          {Array.from({length: 24}, (_, i) => wrap([[-12, 0], [12, 0], [0, -84]], (i / 24) * TAU, 936, 0.8, TC, 'r' + i))}
          <path d={body} fill="url(#sd)" />
        </g>
        <ellipse cx={X} cy={110} rx={128} ry={17} fill="#0d0706" /><ellipse cx={X} cy={110} rx={128} ry={17} fill="none" stroke="#5a4036" strokeWidth={5} />
        <g transform="translate(560 930)">{[[-60, 6, 62], [40, 14, 52], [-6, -46, 50]].map(([x, y, r], i) => <g key={i}><ellipse cx={x + 16} cy={y + r * 0.72} rx={r * 1.2} ry={14} fill="#3a2010" opacity={0.25} /><circle cx={x} cy={y} r={r} fill={['#7d8f3c', '#8f9f48', '#6b7d30'][i]} /><circle cx={x - r * 0.3} cy={y - r * 0.34} r={r * 0.26} fill="#d9e08f" opacity={0.7} /></g>)}</g>
        {Array.from({length: 26}, (_, i) => { const u = (t + i * 0.618) % 1; return <circle key={i} cx={260 + ((i * 131) % 1200) + u * 130} cy={120 + ((i * 197) % 760) - u * 80} r={1.5 + (i % 3)} fill="#fff" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
