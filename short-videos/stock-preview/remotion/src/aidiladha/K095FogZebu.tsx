import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Monokrom minimal: zebu di padang subuh, lapisan pokok dan bukit tenggelam dalam kabus hanyut, bangau putih terbang. */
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
/** Satu haiwan: warna ikut bahagian (body jadi lalai), kaki di (x,y). */
const Beast: React.FC<{k: Kind; x: number; y: number; s?: number; flip?: boolean; c: Record<string, string>; o?: Parameters<typeof beast>[1]; st?: string; sw?: number}> = ({k, x, y, s = 1, flip, c, o, st, sw = 3}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${flip ? -s : s} ${s})`}>
    {beast(k, o).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={c[p.n] ?? (p.n === 'farhoof' ? c.hoof : p.n === 'far' ? c.leg : undefined) ?? c.body} stroke={p.n === 'eye' ? undefined : st} strokeWidth={sw} strokeLinejoin="round" />)}
  </g>
);
const mono = (c: string, e = c) => ({body: c, neck: c, head: c, jaw: c, mark: c, leg: c, far: e, hoof: c, farhoof: e, tail: c, tuft: c, ear: e, eye: c, horn: c, dewlap: c});
const tree = (x: number, y: number, s: number, c: string, k: number, t: number) => { const w = wave(t, 1, k * 0.2) * 3; return <g key={k} transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d={tube([[0, 10], [-6, -70], [8, -140], [2, -200]], [30, 20, 15, 8])} /><path d={tube([[0, -90], [44, -140], [70, -190]], [12, 9, 4])} /><path d={tube([[2, -120], [-40, -160], [-66, -200]], [11, 8, 4])} />{[[0, -262, 92, 56], [-76, -218, 70, 40], [78, -214, 74, 42], [-30, -300, 60, 36], [44, -296, 58, 34]].map(([a, b, r, q], i) => <ellipse key={i} cx={a + w * (1 + i * 0.2)} cy={b} rx={r} ry={q} />)}</g>; };
export const K095FogZebu: React.FC = () => {
  const t = useT();
  const fog = (y: number, h: number, o: number, dir: number, k: number) => <g key={'f' + k} opacity={o}>{[0, 1, 2, 3, 4].map((i) => { const L = 3600, x = (((i / 5 + dir * t + k * 0.13) % 1) + 1) % 1 * L - 840; return <ellipse key={i} cx={f1(x)} cy={f1(y + ((i * 37) % 40) - 20 + wave(t, 1, i * 0.2) * 8)} rx={760} ry={h} fill="url(#fo)" />; })}</g>;
  const hill = (y: number, a: number, w: number, p: number) => `M0 1080V${y}` + Array.from({length: 33}, (_, i) => `L${i * 60} ${f1(y + Math.sin((i * 60) / w + p) * a + Math.sin((i * 60) / (w * 0.37) + p * 2) * a * 0.3)}`).join('') + 'V1080Z';
  const egret = (i: number) => { const u = (t + i * 0.045) % 1, x = -160 + u * 2240, y = 470 - i * 26 + ((i * 53) % 90) - Math.sin(u * Math.PI) * 130, f = wave(t, 14, i * 0.17), s = 0.8 + (i % 3) * 0.13; return <g key={i} transform={`translate(${f1(x)} ${f1(y - f * 5)}) scale(${s})`} fill="#fff"><path d="M-46 4C-20 -8 14 -8 30 -2C40 -10 50 -12 58 -8L78 -2L58 -1C50 8 36 10 26 8C6 14 -20 12 -46 4Z" /><path d="M-44 4L-80 10L-44 8Z" /><path d={`M-6 -2C-14 ${f1(-30 * f - 6)} -34 ${f1(-62 * f - 8)} -58 ${f1(-74 * f + 2)}C-44 ${f1(-40 * f)} -30 ${f1(-14 * f)} 14 0Z`} /><path d={`M4 -2C6 ${f1(-34 * f - 4)} -4 ${f1(-66 * f - 6)} -22 ${f1(-84 * f + 2)}C-20 ${f1(-46 * f)} -14 ${f1(-14 * f)} 20 0Z`} fill="#e3ecf2" /></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9cad8" /><stop offset=".5" stopColor="#dde7ee" /><stop offset=".75" stopColor="#eef3f6" /></linearGradient><radialGradient id="fo"><stop offset="0" stopColor="#f1f5f8" stopOpacity=".95" /><stop offset=".55" stopColor="#eef3f7" stopOpacity=".5" /><stop offset="1" stopColor="#eef3f7" stopOpacity="0" /></radialGradient><radialGradient id="su"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          {[['g1', '#a9bccb'], ['g2', '#86a0b4'], ['g3', '#5f7c93'], ['g4', '#35516a']].map(([id, c]) => <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} /><stop offset=".9" stopColor={c} stopOpacity=".5" /></linearGradient>)}</defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1330} cy={400} r={330 + wave(t, 1) * 14} fill="url(#su)" /><circle cx={1330} cy={400} r={92} fill="#fff" />
        <path d={hill(560, 60, 260, 1)} fill="#c6d4df" />{fog(610, 90, 0.9, 1, 1)}
        {[[180, 640, 0.62], [330, 632, 0.46], [840, 640, 0.52], [1610, 634, 0.66], [1770, 640, 0.44]].map(([x, y, s], i) => tree(x, y, s, '#a9bccb', i, t))}<path d={hill(640, 22, 330, 3)} fill="url(#g1)" />
        {[[980, 0.24, 0.1], [1090, 0.21, 0.6], [560, 0.22, 0.4]].map(([x, s, p], i) => <Beast key={i} k="cow" x={x} y={668} s={s} flip={i === 1} c={mono('#94aabb')} o={{h: 50 + wave(t, 2, p) * 6, w: wave(t, 3, p)}} />)}{fog(690, 84, 0.95, -1, 2)}
        {tree(1500, 770, 0.98, '#7f99ae', 6, t)}{tree(90, 770, 0.8, '#7f99ae', 7, t)}<path d={hill(770, 20, 300, 5)} fill="url(#g2)" />
        <Beast k="cow" x={1240} y={806} s={0.5} flip c={mono('#6d899f', '#7f99ae')} o={{h: wave(t, 2) * 5, j: 0.5 + 0.5 * wave(t, 8), w: wave(t, 3, 0.2)}} /><Beast k="cow" x={1000} y={800} s={0.42} c={mono('#7690a5', '#879fb2')} o={{h: 54 + wave(t, 2, 0.3) * 6, w: wave(t, 4)}} />{fog(830, 82, 0.9, 1, 3)}
        <path d={hill(890, 16, 350, 0)} fill="url(#g3)" />
        {/* zebu utama */}
        <ellipse cx={560} cy={942} rx={280} ry={16} fill="#2c475e" opacity={0.35} /><Beast k="cow" x={560} y={944} s={1.12} c={{...mono('#35516a', '#4d6a82'), jaw: '#2c475e', dewlap: '#3d5a73', horn: '#24394c', tuft: '#24394c', hoof: '#24394c', eye: '#dfe9f0'}} o={{h: wave(t, 1) * 5, j: 0.5 + 0.5 * wave(t, 8), w: wave(t, 3) * 0.9, e: wave(t, 3, 0.2)}} />
        {/* bangau atas belakang lembu */}<g transform={`translate(520 ${606 + wave(t, 2) * 2})`} fill="#fff"><path d={`M-54 -34C-30 -62 10 -66 26 -50C36 -80 22 -96 ${34 + wave(t, 2) * 5} -112L${76 + wave(t, 2) * 5} -106L${44 + wave(t, 2) * 5} -98C44 -78 50 -60 32 -38C10 -20 -26 -22 -54 -34Z`} /><path d="M-6 -26V8M10 -28V8" stroke="#35516a" strokeWidth={4} /></g>
        {/* nafas */}{[0, 1, 2].map((i) => { const u = (t * 5 + i / 3) % 1; return <ellipse key={i} cx={f1(934 + u * 90)} cy={f1(654 - u * 26)} rx={f1(8 + u * 40)} ry={f1(5 + u * 22)} fill="url(#fo)" opacity={(Math.sin(Math.PI * u) * 0.85).toFixed(3)} />; })}
        {fog(980, 74, 0.8, -1, 4)}<path d={hill(1010, 12, 380, 2)} fill="url(#g4)" />
        {Array.from({length: 110}, (_, i) => { const x = i * 17.6, h = 34 + ((i * 43) % 58), s = wave(t, 2, -x / 960) * 9; return <path key={i} d={`M${f1(x - 5)} 1085Q${f1(x + s * 0.3)} ${1085 - h * 0.8} ${f1(x + s + 5)} ${1064 - h * 1.25}Q${f1(x + 7)} ${1080 - h * 0.5} ${f1(x + 6)} 1085Z`} fill={['#24394c', '#2c475e', '#35516a'][i % 3]} />; })}
        {Array.from({length: 7}, (_, i) => egret(i))}
      </svg>
    </AbsoluteFill>
  );
};
