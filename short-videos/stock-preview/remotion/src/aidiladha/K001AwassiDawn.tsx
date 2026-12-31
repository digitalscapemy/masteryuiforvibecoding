import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Biri-biri Awassi di atas bukit stepa waktu fajar: bulu berhelai-helai mengalir ditiup angin. */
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
const RAM = {x: 1320, y: 900, s: 2.35};
const LOCKS = (() => {
  const r = mulberry32(4), o: {x: number; y: number; l: number; a: number; c: string; w: number}[] = [];
  for (let ry = 0; ry < 15; ry++) {
    const y0 = -230 + ry * 9.8, k = Math.sqrt(Math.max(0, 1 - ((y0 + 158) / 76) ** 2)), n = Math.max(3, Math.round(k * 26));
    for (let i = 0; i < n; i++) {
    const y = y0 + (r() - 0.5) * 8, x = -8 - k * 124 + (i + (ry % 2) / 2 + r() * 0.5) * ((k * 248) / n);
    const lit = 0.55 + 0.45 * (-(y + 156) / 74) + ((x + 130) / 260) * -0.35 + r() * 0.2;
    o.push({x, y, l: 17 + r() * 12, a: 1.9 + r() * 0.5, w: 7 + r() * 3, c: lit > 0.75 ? '#fff1d2' : lit > 0.5 ? '#f3dcb2' : lit > 0.25 ? '#d9b98a' : lit > 0 ? '#b48f66' : '#8c6b51'});
  }}
  return o;
})();
const GRASS = [0, 1, 2].map((z) => { const r = mulberry32(20 + z); return Array.from({length: [170, 150, 90][z]}, (_, i) => ({x: (i + r()) / [170, 150, 90][z] * (W + 80) - 40, y: r() * 40, h: ([34, 62, 150][z]) * (0.6 + r() * 0.8), c: [['#8a7a3e', '#a8904a', '#c9a95a'], ['#5f6a3a', '#7d7b3e', '#a58c45'], ['#1f3a38', '#294842', '#17302f']][z][Math.floor(r() * 3)], p: r()})); });
const hill = (x: number) => 905 - 60 * Math.exp(-(((x - 1330) / 620) ** 2)) + (x < 700 ? (700 - x) * 0.09 : 0) + 58;

export const K001AwassiDawn: React.FC = () => {
  const t = useT(), g = 1 + 0.04 * wave(t, 1);
  const parts = beast('ram', {h: wave(t, 1) * 2.5, j: 0.5 + 0.5 * wave(t, 9), e: wave(t, 2, 0.2), w: wave(t, 2) * 0.25});
  const C: Record<string, string> = {leg: 'url(#lg)', far: '#4a3026', hoof: '#2b1c18', farhoof: '#1d1210', head: 'url(#hd)', mark: '#4b2c20', jaw: '#5b3626', ear: '#6b412c', eye: '#1c110c', horn: 'url(#hn)', tail: '#c7a175', body: '#efd9b2', neck: '#c79f72'};
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f5a66" /><stop offset=".42" stopColor="#6aa79a" /><stop offset=".72" stopColor="#f6cf8c" /><stop offset="1" stopColor="#f2a054" /></linearGradient>
          <radialGradient id="sun"><stop offset="0" stopColor="#fffbe2" /><stop offset=".12" stopColor="#fff0b8" /><stop offset=".17" stopColor="#ffdf95" stopOpacity=".65" /><stop offset="1" stopColor="#ffc46b" stopOpacity="0" /></radialGradient>
          <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d9390" /><stop offset="1" stopColor="#e9bf83" /></linearGradient>
          <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f7473" /><stop offset="1" stopColor="#c79e62" /></linearGradient>
          <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b99a50" /><stop offset=".3" stopColor="#6f7040" /><stop offset="1" stopColor="#1f3a35" /></linearGradient>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c08a5c" /><stop offset="1" stopColor="#603a2a" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5774c" /><stop offset="1" stopColor="#6a3c28" /></linearGradient>
          <linearGradient id="hn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7dcaa" /><stop offset="1" stopColor="#8b6440" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#12241f" stopOpacity=".65" /><stop offset="1" stopColor="#12241f" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        <circle cx={880} cy={690} r={640 * g} fill="url(#sun)" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 560 + wave(t, 1, i * 0.23) * 40} ${190 + (i % 2) * 120}q180 -26 380 -4q120 -20 230 6q-300 26 -610 -2Z`} fill="#ffe7bd" opacity={0.35} />)}
        <path d="M0 700C160 610 280 590 430 660C560 610 690 560 860 650C1010 600 1180 540 1340 630C1500 570 1700 540 1920 640V1080H0Z" fill="url(#m1)" />
        <path d="M0 780C240 700 420 740 620 770C860 720 1080 700 1300 760C1520 700 1740 720 1920 760V1080H0Z" fill="url(#m2)" />
        <path d={`M0 1080` + Array.from({length: 49}, (_, i) => `L${i * 40} ${f1(hill(i * 40) - 50)}`).join('') + 'V1080Z'} fill="url(#hl)" />
        {GRASS.slice(0, 2).map((l, z) => <g key={z}>{l.map((b, i) => { const y = hill(b.x) - 46 + b.y + z * 46, s = (wave(t, 2, -b.x / 900 + b.p * 0.1) + 0.6) * b.h * 0.35; return <path key={i} d={`M${f1(b.x - 3)} ${f1(y)}Q${f1(b.x + s * 0.2)} ${f1(y - b.h * 0.6)} ${f1(b.x + s)} ${f1(y - b.h)}Q${f1(b.x + 4 + s * 0.2)} ${f1(y - b.h * 0.5)} ${f1(b.x + 4)} ${f1(y)}Z`} fill={b.c} />; })}</g>)}
        <ellipse cx={RAM.x} cy={RAM.y + 6} rx={360} ry={34} fill="url(#sh)" />
        <g transform={`translate(${RAM.x} ${RAM.y}) scale(${RAM.s} ${RAM.s * (1 + wave(t, 3) * 0.004)})`}>
          {parts.filter((p) => !p.m).map((p, i) => <path key={i} d={p.d} fill={C[p.n]} />)}
          {LOCKS.map((l, i) => { const a = l.a + 0.34 * wave(t, 2, -l.x / 330 + l.y / 600) + 0.12 * wave(t, 5, l.x / 160), dx = Math.cos(a) * l.l, dy = Math.sin(a) * l.l * 0.85; return <path key={i} d={`M${f1(l.x - l.w / 2)} ${f1(l.y)}Q${f1(l.x - l.w + dx * 0.5)} ${f1(l.y + dy * 0.7)} ${f1(l.x + dx)} ${f1(l.y + dy)}Q${f1(l.x + l.w * 0.7 + dx * 0.3)} ${f1(l.y + dy * 0.5)} ${f1(l.x + l.w / 2)} ${f1(l.y)}Z`} fill={l.c} />; })}
          {Array.from({length: 34}, (_, i) => { const u = (i % 17) / 16, v = i > 16 ? 1 : 0, x = 74 + u * 50 + v * 18, y = -176 - u * 42 + v * 22, a = 2.1 + 0.3 * wave(t, 2, -x / 330); return <path key={i} d={`M${f1(x - 6)} ${f1(y)}Q${f1(x - 10)} ${f1(y + 14)} ${f1(x + Math.cos(a) * 26)} ${f1(y + 26)}Q${f1(x + 5)} ${f1(y + 12)} ${f1(x + 5)} ${f1(y)}Z`} fill={v ? '#e2c290' : '#f6e0b6'} />; })}
          {parts.filter((p) => p.m).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={C[p.n]} />)}
          <g transform={parts.find((p) => p.n === 'horn')!.m}>{Array.from({length: 12}, (_, i) => { const a = -1.5 - i * 0.36, r = 34 - i * 1.3; return <path key={i} d={`M${f1(-8 + Math.cos(a) * (r - 8))} ${f1(Math.sin(a) * (r - 8))}L${f1(-8 + Math.cos(a) * (r + 8))} ${f1(Math.sin(a) * (r + 8))}`} stroke="#7a5636" strokeWidth={1.8} opacity={0.65} />; })}<circle cx={27} cy={-10} r={1.5} fill="#fff" /></g>
        </g>
        {GRASS[2].map((b, i) => { const y = 1100, s = (wave(t, 2, -b.x / 900 + b.p * 0.1) + 0.7) * b.h * 0.35; return <path key={i} d={`M${f1(b.x - 6)} ${y}Q${f1(b.x + s * 0.2)} ${f1(y - b.h * 0.6)} ${f1(b.x + s)} ${f1(y - b.h)}Q${f1(b.x + 9 + s * 0.2)} ${f1(y - b.h * 0.5)} ${f1(b.x + 8)} ${y}Z`} fill={b.c} />; })}
        {Array.from({length: 30}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.37) % 1; return <circle key={i} cx={u * 2000 - 40} cy={560 + ((i * 97) % 420) + Math.sin(TAU * (u * 2 + i)) * 26} r={1.6 + (i % 3)} fill="#ffe9b5" opacity={Math.sin(Math.PI * u) * 0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
