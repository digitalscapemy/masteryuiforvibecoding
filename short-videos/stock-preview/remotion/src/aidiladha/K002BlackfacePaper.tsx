import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Papercut berlapis: biri-biri muka hitam berjalan sebaris meniti bukit yang bergeser. */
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
const FL = {body: '#fbf6ea', neck: '#fbf6ea', tail: '#e6dcc6', leg: '#2d2f33', far: '#17191c', hoof: '#0f1012', head: '#2d2f33', mark: '#1c1e21', jaw: '#1c1e21', ear: '#44474d', eye: '#fbf6ea', horn: '#d8b77c'};
/** Garis bukit berkala W: tatal penuh satu W setiap loop. */
const ridge = (y: number, a: number, k: number, ph: number) => (x: number) => y + a * Math.sin(TAU * ((k * x) / W + ph)) + a * 0.45 * Math.sin(TAU * (((k + 1) * x) / W + ph * 2.3));
const LAY = [
  {f: ridge(470, 60, 1, 0.1), c: '#cfdccb', n: 1}, {f: ridge(570, 52, 2, 0.5), c: '#aac5ac', n: 1}, {f: ridge(672, 40, 1, 0.75), c: '#7fa78b', n: 1},
];
const FG = [{f: ridge(930, 26, 2, 0.2), c: '#3f7363', n: 2}, {f: ridge(1010, 24, 1, 0.6), c: '#234f49', n: 3}];
const walk = ridge(815, 24, 1, 0.33);
const hillD = (f: (x: number) => number) => `M-20 1100` + Array.from({length: 99}, (_, i) => `L${i * 40 - 20} ${f1(f(i * 40 - 20))}`).join('') + 'V1100Z';
const Tree: React.FC<{x: number; y: number; s: number; c: string; c2: string}> = ({x, y, s, c, c2}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-5} y={-40} width={10} height={50} fill={c2} /><path d="M0 -170C44 -120 46 -60 0 -30C-46 -60 -44 -120 0 -170Z" fill={c} /><path d="M0 -170C44 -120 46 -60 0 -30Z" fill={c2} opacity={0.35} /></g>
);
export const K002BlackfacePaper: React.FC = () => {
  const t = useT(), N = 6;
  const layer = (l: (typeof LAY)[0], i: number, tree = true) => {
    const X = -((t * l.n) % 1) * W;
    return (
      <g key={i} transform={`translate(${f1(X)} 0)`}>
        <path d={hillD(l.f)} fill="#143a36" opacity={0.18} transform="translate(-4 -10)" />
        {tree && [0, 1].map((r) => [0.12, 0.17, 0.46, 0.71, 0.76, 0.8].map((u, j) => <Tree key={r + '-' + j} x={(u + i * 0.09) * W + r * W} y={l.f((u + i * 0.09) * W) + 6} s={0.55 + i * 0.22 + (j % 3) * 0.1} c={['#9dbca0', '#6f9c80', '#4f8570'][i]} c2={['#7fa78b', '#4f8570', '#336657'][i]} />))}
        <path d={hillD(l.f)} fill={l.c} /><path d={hillD(l.f)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />
      </g>
    );
  };
  const ws = 1.18, step = 26 * ws * (2 / 0.6), sc = W * 2; // kawanan bergerak ke kanan relatif bukit
  const cyc = Math.round(sc / step);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7ecd6" /><stop offset="1" stopColor="#f3d9b4" /></linearGradient>
          <pattern id="fib" width="180" height="180" patternUnits="userSpaceOnUse">{Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i * 53) % 180} ${(i * 97) % 180}l${6 + (i % 5) * 3} ${(i % 7) - 3}`} stroke={i % 2 ? '#fff' : '#5b4a30'} strokeWidth={1} opacity={0.13} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[250, 200, 150].map((r, i) => <g key={r}><circle cx={1440} cy={305} r={r + 5} fill="#a5703a" opacity={0.12} transform="translate(5 9)" /><circle cx={1440} cy={305} r={r + wave(t, 1, i * 0.2) * 7} fill={['#f8dfb0', '#f5c988', '#ef9f5c'][i]} /></g>)}
        {[0, 1, 2].map((i) => { const x = ((i * 0.37 + 0.1 - t + 2) % 1) * (W + 700) - 350, y = 150 + i * 95, d = 'M-150 30C-160 0 -110 -20 -84 -6C-70 -48 -4 -52 16 -20C48 -44 100 -24 100 6C140 2 154 24 140 30Z'; return <g key={i} transform={`translate(${f1(x)} ${y}) scale(${1 - i * 0.18})`}><path d={d} fill="#a5703a" opacity={0.16} transform="translate(6 12)" /><path d={d} fill="#fffaf0" /></g>; })}
        {LAY.map((l, i) => layer(l, i))}
        <g transform={`translate(${f1(-((t * 2) % 1) * W)} 0)`}><path d={hillD(walk)} fill="#143a36" opacity={0.2} transform="translate(-4 -12)" /><path d={hillD(walk)} fill="#5b8f74" /><path d={hillD(walk)} fill="none" stroke="#c9e0c4" strokeWidth={3} opacity={0.6} />
          {[0, 1].map((r) => Array.from({length: 26}, (_, j) => { const x = (j / 26) * W + r * W; return <path key={r + '-' + j} d={`M${f1(x)} ${f1(walk(x) + 34 + (j % 4) * 13)}l5 -17l4 17l7 -13l1 13Z`} fill="#3f7363" />; }))}</g>
        {Array.from({length: N}, (_, i) => {
          const x = 90 + i * 350, wx = x + ((t * 2) % 1) * W, y = walk(wx) + 5, sl = Math.atan((walk(wx + 60) - walk(wx - 60)) / 120) * (180 / Math.PI), s = i % 3 === 2 ? 0.8 : ws, cy = i % 3 === 2 ? Math.round(cyc * 1.47) : cyc;
          const o = {g: t * cy + i * 0.31, h: 4 + wave(t, 4, i * 0.2) * 5, w: wave(t, 5, i * 0.3) * 0.4, e: wave(t, 4, i * 0.4)};
          return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(sl)})`}><g opacity={0.22}><Beast k="ram" x={7} y={9} s={s} c={{body: '#0d2b27'}} o={o} /></g><Beast k="ram" x={0} y={0} s={s} c={i % 2 ? FL : {...FL, horn: 'none'}} o={o} /></g>;
        })}
        {FG.map((l, i) => layer(l, i + 3, false))}
        {[0, 1].map((r) => Array.from({length: 11}, (_, j) => { const x = (((j / 11 + r) * W - ((t * 3) % 1) * W) + W * 2) % (W * 2) - 60, y = FG[1].f(x + ((t * 3) % 1) * W) + 12; return <g key={r + '-' + j} transform={`translate(${f1(x)} ${f1(y)})`}>{[-34, -12, 12, 34].map((a, k) => <path key={k} transform={`rotate(${a + wave(t, 2, j * 0.2) * 4})`} d="M0 0C-16 -40 -10 -84 0 -110C10 -84 16 -40 0 0Z" fill={k % 2 ? '#2f655a' : '#1b423d'} />)}</g>; }))}
        <rect width={W} height={H} fill="url(#fib)" />
      </svg>
    </AbsoluteFill>
  );
};
