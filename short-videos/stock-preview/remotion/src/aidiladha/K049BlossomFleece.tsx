import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ilustrasi botani: biri-biri berbulu bunga; kuntum mekar dan menguncup bergilir, rama-rama hinggap, paku-pakis beralun. */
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
type Fl = {x: number; y: number; r: number; k: number; c: string[]; p: number; a: number};
const PAL = [['#ff9db0', '#e8607f', '#ffd9de'], ['#fff3e4', '#f0c9a8', '#ffffff'], ['#f7b267', '#e07f3c', '#ffe0b0'], ['#c94f6d', '#8f2c4a', '#f093a6'], ['#f7d3dc', '#e39ab0', '#ffffff']];
const FL: Fl[] = (() => { const r = mulberry32(27), o: Fl[] = []; let n = 0; while (o.length < 96 && n++ < 6000) { const a = r() * TAU, q = Math.sqrt(r()), x = -8 + Math.cos(a) * 128 * q, y = -158 + Math.sin(a) * 76 * q, R = 11 + r() * 15; if (o.some((f) => Math.hypot(f.x - x, f.y - y) < (f.r + R) * 0.62)) continue; o.push({x, y, r: R, k: 5 + Math.floor(r() * 3), c: PAL[Math.floor(r() * 5)], p: (x + 140) / 300 + r() * 0.12, a: r() * 360}); } for (let i = 0; i < 13; i++) { const u = i / 12; o.push({x: 74 + u * 46 + (i % 2) * 16 - 8, y: -186 - u * 42 + (i % 3) * 14, r: 12 + (i % 3) * 3, k: 5, c: PAL[i % 5], p: 0.75 + u * 0.1, a: i * 50}); } return o.sort((a, b) => a.r - b.r); })();
const Leaf: React.FC<{x: number; y: number; a: number; l: number; c: string; v: string; w?: number}> = ({x, y, a, l, c, v, w = 0.24}) => <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`}><path d={`M0 0C${l * 0.25} ${-l * w} ${l * 0.7} ${-l * w} ${l} 0C${l * 0.7} ${l * w} ${l * 0.25} ${l * w} 0 0Z`} fill={c} /><path d={`M0 0H${l * 0.94}M${l * 0.25} 0l${l * 0.14} ${-l * w * 0.55}M${l * 0.25} 0l${l * 0.14} ${l * w * 0.55}M${l * 0.5} 0l${l * 0.14} ${-l * w * 0.55}M${l * 0.5} 0l${l * 0.14} ${l * w * 0.55}`} stroke={v} strokeWidth={l * 0.018 + 0.8} fill="none" opacity={0.75} /></g>;
const Bloom: React.FC<{f: Fl; o: number}> = ({f, o}) => { const R = f.r * (0.55 + o * 0.62); return <g transform={`translate(${f1(f.x)} ${f1(f.y)}) rotate(${f1(f.a + o * 26)})`}>{Array.from({length: f.k}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / f.k})`}><path d={`M0 0C${f1(R * (0.18 + o * 0.42))} ${f1(-R * 0.35)} ${f1(R * (0.16 + o * 0.4))} ${f1(-R * 1.02)} 0 ${f1(-R)}C${f1(-R * (0.16 + o * 0.4))} ${f1(-R * 1.02)} ${f1(-R * (0.18 + o * 0.42))} ${f1(-R * 0.35)} 0 0Z`} fill={f.c[0]} stroke={f.c[1]} strokeWidth={0.9} /><path d={`M0 ${f1(-R * 0.2)}V${f1(-R * 0.72)}`} stroke={f.c[2]} strokeWidth={1.3} opacity={0.8} strokeLinecap="round" /></g>)}<circle r={R * 0.24} fill="#f2b233" stroke={f.c[1]} strokeWidth={0.8} />{o > 0.45 && Array.from({length: 6}, (_, i) => <circle key={i} cx={f1(Math.cos(i * 1.05) * R * 0.36)} cy={f1(Math.sin(i * 1.05) * R * 0.36)} r={R * 0.05} fill="#8f4a1c" />)}</g>; };
export const K049BlossomFleece: React.FC = () => {
  const t = useT(), P = beast('ram', {h: 2 + wave(t, 1) * 4, j: 0.4, e: wave(t, 3), w: 0}), C: Record<string, string> = {leg: '#5a3d34', far: '#38241f', hoof: '#241613', farhoof: '#1a0f0d', head: '#5a3d34', mark: '#3a2620', jaw: '#4a3029', ear: '#7a5548', eye: '#120a08', horn: '#e6c48f'};
  const fern = (x: number, y: number, l: number, a: number, c: string, v: string, ph: number, k: number) => { const n = 13, sw = wave(t, 1, ph) * 3; return <g key={k} transform={`translate(${x} ${y}) rotate(${a + sw})`}><path d={`M0 0Q${l * 0.5} ${-l * 0.12} ${l} ${l * 0.05}`} stroke={v} strokeWidth={5} fill="none" />{Array.from({length: n}, (_, i) => { const u = (i + 1) / (n + 0.6), px = l * u, py = -l * 0.24 * u * (1 - u) + l * 0.05 * u * u, s = Math.sin(Math.PI * (0.12 + u * 0.86)) * l * 0.26; return [-1, 1].map((d) => <Leaf key={i + '-' + d} x={px} y={py} a={d * (58 - u * 14) + wave(t, 2, ph + u * 0.3) * 4} l={s} c={c} v={v} w={0.2} />); })}</g>; };
  const bf = (x: number, y: number, s: number, c: string, c2: string, ph: number, k: number) => { const f = Math.abs(wave(t, 9, ph)) * 0.8 + 0.2; return <g key={k} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(-18 + wave(t, 2, ph) * 10)}) scale(${s})`}>{[-1, 1].map((d) => <g key={d} transform={`scale(${(d * f).toFixed(3)} 1)`}><path d="M2 -4C20 -50 66 -56 70 -26C72 -4 34 6 2 4Z" fill={c} stroke={c2} strokeWidth={3.4} /><path d="M2 2C26 4 48 16 42 36C32 50 8 30 2 10Z" fill={c2} /><circle cx={50} cy={-28} r={7} fill="#fff3e4" /></g>)}<path d="M0 -18V24" stroke="#2a1a16" strokeWidth={7} strokeLinecap="round" /><path d="M0 -18Q-6 -34 -14 -38M0 -18Q6 -34 14 -38" stroke="#2a1a16" strokeWidth={2} fill="none" /></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".4" cy=".45" r=".85"><stop offset="0" stopColor="#1f5a4a" /><stop offset=".6" stopColor="#123c33" /><stop offset="1" stopColor="#08211d" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#04120f" stopOpacity=".75" /><stop offset="1" stopColor="#04120f" stopOpacity="0" /></radialGradient><radialGradient id="hl"><stop offset="0" stopColor="#f7d9a0" stopOpacity=".34" /><stop offset="1" stopColor="#f7d9a0" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={720} cy={520} r={700} fill="url(#hl)" />
        {[[-40, 260, 420, 20], [-30, 640, 460, -14], [40, 1090, 520, -58], [340, 1120, 420, -84], [1920, 1100, 480, -140], [1960, 760, 330, 196]].map(([x, y, l, a], i) => fern(x, y, l, a, '#1d5545', '#2f7a62', i * 0.17, i))}
        <ellipse cx={700} cy={966} rx={440} ry={42} fill="url(#sh)" />
        <g transform="translate(690 954) scale(2.5)">
          {P.filter((p) => ['far', 'farhoof', 'leg', 'hoof'].includes(p.n)).map((p, i) => <path key={i} d={p.d} fill={C[p.n]} />)}
          {[...P.filter((p) => p.n === 'body' || p.n === 'neck' || p.n === 'tail')].map((p, i) => <path key={i} d={p.d} fill="#2f6b4a" />)}
          {Array.from({length: 46}, (_, i) => { const a = (i / 46) * TAU; return <Leaf key={i} x={-8 + Math.cos(a) * 110} y={-158 + Math.sin(a) * 62} a={(a * 360) / TAU + wave(t, 2, i / 23) * 7} l={30 + (i % 3) * 7} c={['#5fa86a', '#3f8a5a', '#8cc27a'][i % 3]} v="#235a40" />; })}
          {[0, 1, 2, 3].map((i) => <Bloom key={'t' + i} f={{x: -132 - (i % 2) * 16, y: -170 + i * 15, r: 14, k: 5, c: PAL[i], p: 0, a: i * 40}} o={0.5 + 0.5 * wave(t, 1, -i * 0.05)} />)}
          {FL.map((f, i) => <Bloom key={i} f={f} o={0.5 + 0.5 * wave(t, 1, -f.p)} />)}
          {P.filter((p) => p.m).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={C[p.n]} />)}
          {P.filter((p) => p.n === 'horn').map((p, i) => <g key={i} transform={p.m}>{Array.from({length: 11}, (_, j) => { const a = -1.5 - j * 0.38, r = 34 - j * 1.35; return <path key={j} d={`M${f1(-8 + Math.cos(a) * (r - 8))} ${f1(Math.sin(a) * (r - 8))}L${f1(-8 + Math.cos(a) * (r + 8))} ${f1(Math.sin(a) * (r + 8))}`} stroke="#9c7440" strokeWidth={1.7} />; })}<circle cx={27} cy={-10} r={1.6} fill="#fff" /><Bloom f={{x: 14, y: -30, r: 12, k: 6, c: PAL[0], p: 0, a: 0}} o={0.7 + 0.3 * wave(t, 1)} /><Bloom f={{x: 30, y: -26, r: 8, k: 5, c: PAL[1], p: 0, a: 20}} o={0.7 + 0.3 * wave(t, 1, 0.2)} /></g>)}
        </g>
        {Array.from({length: 13}, (_, i) => { const x = 30 + i * 158, s = 0.7 + (i % 3) * 0.24, h = 130 * s + (i % 2) * 40, b = wave(t, 2, i * 0.11) * 9, f = {x: 0, y: 0, r: 26 * s, k: 5 + (i % 3), c: PAL[i % 5], p: 0, a: i * 30}; return <g key={i}><path d={`M${x} 1090Q${x + b * 0.3} ${1090 - h * 0.5} ${x + b} ${1090 - h}`} stroke="#3f8a5a" strokeWidth={6 * s} fill="none" /><Leaf x={x} y={1080 - h * 0.3} a={-34 + b} l={70 * s} c="#3f8a5a" v="#1d5545" /><Leaf x={x} y={1080 - h * 0.44} a={-146 + b} l={64 * s} c="#5fa86a" v="#1d5545" /><g transform={`translate(${f1(x + b)} ${f1(1090 - h)})`}><Bloom f={f} o={0.5 + 0.5 * wave(t, 1, -i / 13)} /></g></g>; })}
        {bf(1210 + wave(t, 1) * 150, 330 + wave(t, 2, 0.2) * 70, 0.9, '#f7b267', '#c9512f', 0.1, 1)}{bf(1080 + wave(t, 1, 0.5) * 90, 640 + wave(t, 2, 0.6) * 60, 0.6, '#9fd3e6', '#3f79ab', 0.4, 2)}{bf(410 + wave(t, 1, 0.3) * 120, 230 + wave(t, 2, 0.8) * 46, 0.7, '#ffd9de', '#c94f6d', 0.7, 3)}
        {Array.from({length: 34}, (_, i) => { const u = (t + i * 0.618) % 1; return <circle key={i} cx={((i * 227) % 1900) + Math.sin(u * TAU + i) * 36} cy={1040 - u * 1000} r={1.6 + (i % 3)} fill="#ffe6b0" opacity={Math.sin(Math.PI * u) * 0.65} />; })}
      </svg>
    </AbsoluteFill>
  );
};
