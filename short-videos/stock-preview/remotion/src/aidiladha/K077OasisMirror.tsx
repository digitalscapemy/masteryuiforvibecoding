import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Gouache minimal: dua unta menunduk minum di oasis; pantulan cermin terhiris jalur riak yang beralun. */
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
const HZ = 640, TQ = '#2f8f95';
const CA = {body: '#d98a52', neck: '#d98a52', leg: '#c27540', far: '#9c5a30', hoof: '#5f321c', farhoof: '#5f321c', head: '#d98a52', mark: '#9c5a30', jaw: '#c27540', ear: '#9c5a30', eye: '#3a1c10', tail: '#c27540', tuft: '#5f321c'}, CB = {body: '#f0c08a', neck: '#f0c08a', leg: '#dca56c', far: '#b98350', hoof: '#6b4328', farhoof: '#6b4328', head: '#f0c08a', mark: '#b98350', jaw: '#dca56c', ear: '#b98350', eye: '#3a1c10', tail: '#dca56c', tuft: '#6b4328'};
export const K077OasisMirror: React.FC = () => {
  const t = useT(), dip = (p: number) => 0.94 + 0.08 * wave(t, 1, p) + 0.03 * wave(t, 3, p);
  const camel = (x: number, s: number, f: number, C: Record<string, string>, p: number, cl: string[]) => { const P = beast('camel', {bow: dip(p), h: 30 + wave(t, 1, p) * 8, j: 0.5 + 0.5 * wave(t, 6, p), w: wave(t, 2, p) * 0.7, e: wave(t, 3, p)}); return <g transform={`translate(${x} ${HZ + 12}) scale(${f * s} ${s})`}>{P.map((q, i) => <path key={i} d={q.d} transform={q.m} fill={C[q.n]} />)}<path d="M-96 -304C-72 -330 -62 -372 -42 -394H18C38 -372 48 -330 86 -304L74 -244H-86Z" fill={cl[0]} /><path d="M-90 -270H78M-92 -254H76" stroke={cl[1]} strokeWidth={6} />{[-70, -46, -22, 2, 26, 50].map((q) => <path key={q} d={`M${q} -286l9 -11l9 11l-9 11Z`} fill={cl[1]} />)}{[-80, -56, -32, -8, 16, 40, 64].map((q, i) => <path key={q} d={`M${q} -244V-228`} stroke={i % 2 ? cl[1] : cl[2]} strokeWidth={7} strokeLinecap="round" />)}</g>; };
  const palm = (x: number, y: number, s: number, b: number, p: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d={tube([[0, 0], [b * 0.3, -130], [b * 0.8, -250], [b + wave(t, 1, p) * 4, -350]], [30, 22, 18, 16])} fill="#8a4f30" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${b * (i / 9) ** 1.3 - 11} ${-24 - i * 35}q11 8 22 0`} stroke="#6b3a22" strokeWidth={4} fill="none" />)}<g transform={`translate(${b + wave(t, 1, p) * 4} -352)`}>{[-172, -146, -116, -88, -60, -30, -4, 18, 198].map((a, i) => <path key={a} transform={`rotate(${f1(a + wave(t, 2, p + i * 0.08) * 4)})`} d="M0 0C46 -34 120 -34 176 22C120 2 54 4 0 12Z" fill={i % 2 ? '#1f6b5a' : '#2f8a6b'} />)}{[-16, 0, 16].map((q, i) => <circle key={q} cx={q} cy={14 + (i % 2) * 7} r={11} fill="#c9502e" />)}</g></g>;
  const land = (
    <g>
      <path d={`M0 ${HZ - 130}C200 ${HZ - 260} 420 ${HZ - 250} 640 ${HZ - 140}C820 ${HZ - 210} 1000 ${HZ - 240} 1220 ${HZ - 150}C1440 ${HZ - 280} 1700 ${HZ - 250} 1920 ${HZ - 130}V${HZ}H0Z`} fill="#f0a87a" /><path d={`M420 ${HZ - 247}C540 ${HZ - 240} 600 ${HZ - 170} 640 ${HZ - 140}C560 ${HZ - 80} 480 ${HZ - 50} 380 ${HZ - 20}C420 ${HZ - 100} 430 ${HZ - 180} 420 ${HZ - 247}ZM1560 ${HZ - 250}C1700 ${HZ - 240} 1840 ${HZ - 180} 1920 ${HZ - 130}V${HZ}H1500C1560 ${HZ - 80} 1580 ${HZ - 170} 1560 ${HZ - 250}Z`} fill="#d97f55" />
      <path d={`M0 ${HZ - 40}C300 ${HZ - 80} 640 ${HZ - 60} 960 ${HZ - 40}S1600 ${HZ - 80} 1920 ${HZ - 40}V${HZ + 30}H0Z`} fill="#f7c990" />
      {palm(190, HZ - 6, 1.02, 60, 0.1)}{palm(330, HZ - 2, 0.7, -34, 0.5)}{palm(1740, HZ - 6, 1.06, -64, 0.7)}{palm(1600, HZ - 2, 0.68, 30, 0.3)}
      {camel(590, 1.02, 1, CA, 0, ['#1f6b6f', '#fbe7c0', '#c9502e'])}{camel(1340, 1.02, -1, CB, 0.42, ['#b8402c', '#fbe7c0', '#1f6b6f'])}
      {[80, 420, 470, 1490, 1850].map((x, i) => <g key={x} transform={`translate(${x} ${HZ + 14})`}>{[-30, -15, 0, 14, 28].map((a, k) => <path key={a} transform={`rotate(${a + wave(t, 2, i * 0.2 + k * 0.05) * 4})`} d={`M-5 0Q-4 -40 0 ${-70 - (k % 2) * 20}Q6 -40 5 0Z`} fill={k % 2 ? '#2f8a6b' : '#5fae7a'} />)}</g>)}
    </g>
  );
  const N = 40, bh = (H - HZ) / N;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3937a" /><stop offset=".5" stopColor="#f9bf96" /><stop offset="1" stopColor="#fde7c0" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0c4" /><stop offset="1" stopColor="#1f6f7c" /></linearGradient><g id="ld">{land}</g>{Array.from({length: N}, (_, i) => <clipPath key={i} id={`b${i}`}><rect x={-80} y={HZ + i * bh} width={W + 160} height={bh + 0.8} /></clipPath>)}<pattern id="bs" width="300" height="160" patternUnits="userSpaceOnUse">{Array.from({length: 34}, (_, i) => <path key={i} d={`M${(i * 83) % 300} ${(i * 47) % 160}q${18 + (i % 4) * 8} ${(i % 5) - 2} ${44 + (i % 4) * 12} 0`} stroke={i % 2 ? '#fff' : '#7a3a20'} strokeWidth={3} opacity={i % 2 ? 0.12 : 0.05} fill="none" strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={HZ + 20} fill="url(#sk)" /><circle cx={960} cy={300} r={126} fill="#fff4d8" /><circle cx={960} cy={300} r={176 + 7 * wave(t, 1)} fill="#fff4d8" opacity={0.3} />
        {[0, 1, 2].map((i) => { const x = ((i * 0.36 + t) % 1) * 2700 - 420; return <path key={i} d={`M${x} ${130 + i * 74}q110 -22 240 2q120 -20 240 2q-220 28 -480 -4Z`} fill="#fff" opacity={0.55} />; })}
        <use href="#ld" />
        <rect y={HZ + 8} width={W} height={H - HZ} fill="url(#wt)" />
        {/* pantulan: hirisan mendatar yang beralun lebih besar bila dekat */}
        {Array.from({length: N}, (_, i) => { const u = i / N, dx = wave(t, 3, -i * 0.11) * (2 + u * 26) + wave(t, 5, i * 0.17) * u * 7; return <g key={i} clipPath={`url(#b${i})`} opacity={0.62 - u * 0.3}><g transform={`translate(${f1(dx)} ${2 * HZ + 24}) scale(1 -1)`}><use href="#ld" /></g></g>; })}
        <ellipse cx={960} cy={HZ + 340} rx={130} ry={30} fill="#fff4d8" opacity={0.24} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${960 - 120 + i * 7 + wave(t, 3, i * 0.13) * 22} ${HZ + 250 + i * 15}h${240 - i * 14}`} stroke="#fff4d8" strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
        {[[872, 0], [1058, 0.42]].flatMap(([x, p], k) => [0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4 + p) % 1; return <ellipse key={k + '-' + i} cx={x} cy={HZ + 44} rx={16 + u * 210} ry={4 + u * 42} fill="none" stroke="#f2fff4" strokeWidth={6 * (1 - u)} opacity={Math.min(1, u * 8) * (1 - u)} />; }))}
        {Array.from({length: 26}, (_, i) => { const y = HZ + 60 + ((i * 61) % 360), x = (i * 227) % 1920, s = wave(t, 2, i * 0.19) * 24; return <path key={i} d={`M${f1(x + s)} ${y}q${20 + (i % 3) * 10} -6 ${50 + (i % 4) * 24} 0`} stroke={i % 3 ? '#d8fff0' : TQ} strokeWidth={4 + (y - HZ) / 110} fill="none" strokeLinecap="round" opacity={0.42 + 0.3 * wave(t, 2, i * 0.27)} />; })}
        {Array.from({length: 5}, (_, i) => { const u = (t + i * 0.035) % 1, x = 2000 - u * 2150 + i * 34, y = 210 + Math.sin(u * TAU) * 40 + (i % 3) * 28, f = wave(t, 11, i * 0.2) * 14; return <path key={i} d={`M${f1(x - 30)} ${f1(y - f)}Q${f1(x - 9)} ${f1(y - 9)} ${f1(x)} ${f1(y)}Q${f1(x + 9)} ${f1(y - 9)} ${f1(x + 30)} ${f1(y - f)}`} stroke="#8a3f2c" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        <rect width={W} height={H} fill="url(#bs)" />
      </svg>
    </AbsoluteFill>
  );
};
