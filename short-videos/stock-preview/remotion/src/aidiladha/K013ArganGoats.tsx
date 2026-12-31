import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Siluet kambing berdiri di dahan pokok argan waktu senja Maghribi: dahan berayun, daun gugur. */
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
/** Satu haiwan: warna ikut bahagian (body jadi lalai), kaki di (x,y). */
const Beast: React.FC<{k: Kind; x: number; y: number; s?: number; flip?: boolean; c: Record<string, string>; o?: Parameters<typeof beast>[1]; st?: string; sw?: number}> = ({k, x, y, s = 1, flip, c, o, st, sw = 3}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${flip ? -s : s} ${s})`}>
    {beast(k, o).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={c[p.n] ?? (p.n === 'farhoof' ? c.hoof : p.n === 'far' ? c.leg : undefined) ?? c.body} stroke={p.n === 'eye' ? undefined : st} strokeWidth={sw} strokeLinejoin="round" />)}
  </g>
);
const INK = '#2a0f2e';
const sil = {body: INK, eye: INK};
/** Dahan utama: titik kawalan; kambing berpijak pada pecahan u. */
const BR: {p: Pt[]; w: number[]; ph: number}[] = [
  {p: [[1300, 800], [1210, 660], [1060, 590], [900, 560], [760, 566]], w: [70, 52, 38, 24, 10], ph: 0.1},
  {p: [[1320, 800], [1370, 600], [1500, 510], [1660, 480], [1800, 496]], w: [70, 50, 36, 24, 10], ph: 0.5},
  {p: [[1310, 780], [1280, 560], [1200, 420], [1090, 350], [980, 336]], w: [60, 44, 34, 22, 9], ph: 0.3},
  {p: [[1320, 720], [1390, 460], [1470, 330], [1590, 262], [1700, 256]], w: [54, 40, 30, 20, 8], ph: 0.7},
];
const LEAF = (() => { const r = mulberry32(17), o: {b: number; u: number; dx: number; dy: number; a: number; s: number; c: string}[] = []; for (let i = 0; i < 520; i++) { const b = i % 4, g = Math.sqrt(-2 * Math.log(r() + 1e-3)), q = r() * TAU; o.push({b, u: 0.35 + r() * 0.65, dx: g * Math.cos(q) * 62, dy: Math.abs(g * Math.sin(q)) * 42 * (r() > 0.68 ? 0.7 : -0.0) + g * Math.sin(q) * 26 + 26, a: r() * 360, s: 0.7 + r() * 0.8, c: ['#3a1438', '#4d1a40', '#2a0f2e', '#6b2445'][Math.floor(r() * 4)]}); } return o; })();
export const K013ArganGoats: React.FC = () => {
  const t = useT();
  const bend = (b: (typeof BR)[0]) => b.p.map(([x, y], i): Pt => { const k = (i / 4) ** 2; return [x + wave(t, 1, b.ph) * 6 * k, y + (wave(t, 2, b.ph) * 9 + 4) * k]; });
  const B = BR.map(bend);
  const at = (b: number, u: number): Pt => { const f = u * 4, i = Math.min(3, Math.floor(f)), k = f - i, p = B[b]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k - (BR[b].w[i] * (1 - k) + BR[b].w[i + 1] * k) / 2]; };
  const goat = (b: number, u: number, s: number, flip: boolean, ph: number, h = 0) => { const [x, y] = at(b, u); return <Beast key={b + '' + u} k="goat" x={x} y={y + 5} s={s} flip={flip} c={sil} o={{h: h + wave(t, 2, ph) * 5, j: 0.5 + 0.5 * wave(t, 8, ph), w: wave(t, 5, ph), e: wave(t, 3, ph)}} />; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1f5c" /><stop offset=".35" stopColor="#c23a5e" /><stop offset=".62" stopColor="#f5793b" /><stop offset=".82" stopColor="#ffc25e" /></linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fff6cf" /><stop offset=".27" stopColor="#ffe89b" /><stop offset=".29" stopColor="#ffcf6b" stopOpacity=".5" /><stop offset="1" stopColor="#ff9a4a" stopOpacity="0" /></radialGradient>
          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a43a52" /><stop offset="1" stopColor="#e0673f" /></linearGradient><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1c44" /><stop offset="1" stopColor="#2a0f2e" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        <circle cx={560} cy={760} r={620 + 14 * wave(t, 1)} fill="url(#sun)" />
        {[0, 1, 2, 3, 4].map((i) => { const x = ((i * 0.23 + t) % 1) * 2700 - 500; return <path key={i} d={`M${x} ${150 + i * 82}q130 -22 270 2q130 -16 210 4q-240 22 -480 -6Z`} fill="#ffd59a" opacity={0.3} />; })}
        <path d="M0 800C200 740 320 770 480 790C700 740 900 760 1100 800C1400 740 1640 770 1920 800V1080H0Z" fill="url(#g1)" />
        {[90, 260, 420, 700, 1690, 1840].map((x, i) => <g key={x} transform={`translate(${x} ${822 + (i % 3) * 14}) scale(${0.5 + (i % 3) * 0.14})`}><path d="M-6 0C-2 -40 -20 -60 -30 -80L-20 -84L0 -56L20 -90L30 -84C14 -60 8 -40 10 0Z" fill="#6b2445" /><path d="M-100 -80C-90 -130 -40 -140 0 -136C50 -146 96 -124 104 -80C50 -66 -40 -64 -100 -80Z" fill="#6b2445" /></g>)}
        <path d="M0 880C300 846 700 870 1000 860S1600 846 1920 876V1080H0Z" fill="url(#g2)" />
        {/* pokok */}
        <path d="M1190 902C1250 872 1262 840 1256 760C1262 700 1290 690 1312 700C1340 690 1366 720 1362 770C1360 840 1384 876 1450 904C1370 896 1340 900 1310 900C1270 900 1240 896 1190 902Z" fill={INK} />
        {[2, 3, 0, 1].map((i) => <g key={i}><path d={tube(B[i], BR[i].w)} fill={INK} />{[0.45, 0.62, 0.8, 0.95].map((u, k) => { const [x, y] = at(i, u); return <path key={k} d={`M${x} ${y + 8}q${(k % 2 ? 1 : -1) * 22} -40 ${(k % 2 ? 1 : -1) * 30 + wave(t, 2, k * 0.2) * 5} -78`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>)}
        {LEAF.map((l, i) => { const [x, y] = at(l.b, l.u), s = wave(t, 3, l.u + l.b * 0.2 + (i % 7) * 0.04); return <ellipse key={i} cx={f1(x + l.dx + s * 3)} cy={f1(y + l.dy)} rx={f1(13 * l.s)} ry={f1(5.4 * l.s)} fill={l.c} transform={`rotate(${f1(l.a + s * 14)} ${f1(x + l.dx)} ${f1(y + l.dy)})`} />; })}
        {goat(0, 0.86, 0.72, true, 0.1)}{goat(0, 0.5, 0.86, false, 0.45, 22)}{goat(1, 0.62, 0.84, false, 0.3)}{goat(2, 0.8, 0.66, true, 0.7)}{goat(3, 0.74, 0.56, false, 0.9, 10)}{goat(1, 0.96, 0.5, true, 0.15)}
        <Beast k="goat" x={820} y={908} s={0.95} c={sil} o={{h: 48 + wave(t, 2) * 6, j: 0.5 + 0.5 * wave(t, 9), w: wave(t, 4)}} />
        <Beast k="goat" x={1640} y={912} s={0.9} flip c={sil} o={{h: -14 + wave(t, 1) * 5, w: wave(t, 6), e: wave(t, 4)}} />
        {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.29) % 1, x = 760 + ((i * 193) % 1080) - u * 260 + Math.sin(u * 9 + i) * 34, y = 420 + ((i * 71) % 240) + u * 440; return <ellipse key={i} cx={x} cy={y} rx={10} ry={4} fill="#6b2445" transform={`rotate(${u * 700 + i * 50} ${x} ${y})`} opacity={Math.min(1, Math.sin(Math.PI * u) * 3)} />; })}
        {Array.from({length: 90}, (_, i) => { const x = i * 22, h = 26 + ((i * 47) % 40), s = wave(t, 2, i / 30) * 9; return <path key={i} d={`M${x} 1090Q${x + s * 0.3} ${1080 - h * 0.5} ${x + s + 6} ${1076 - h}Q${x + 8} ${1080 - h * 0.4} ${x + 9} 1090Z`} fill="#170819" />; })}
      </svg>
    </AbsoluteFill>
  );
};
