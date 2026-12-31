import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Lembu Brahman berbonggol di lautan lalang emas waktu petang: ekor melibas, lalang beralun, bangau di belakang. */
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
const GR = [0, 1, 2, 3].map((z) => { const r = mulberry32(z * 9 + 2), n = [170, 170, 150, 80][z]; return Array.from({length: n}, (_, i) => ({x: ((i + r()) / n) * 2080 - 80, y: r() * 34, h: [70, 120, 190, 330][z] * (0.65 + r() * 0.7), p: r(), c: [['#e9b65a', '#d9a046', '#f3cd7c'], ['#cf9238', '#e6b04e', '#b97a2c'], ['#a8692a', '#c98a36', '#8a5424'], ['#4a2c1a', '#5e3a20', '#3a2214']][z][Math.floor(r() * 3)], hd: r() > 0.4})); });
export const K051BrahmanGold: React.FC = () => {
  const t = useT(), P = beast('cow', {h: -2 + wave(t, 1) * 5, j: 0.5 + 0.5 * wave(t, 9), w: wave(t, 3) * 0.9, e: wave(t, 2) + pulse(t, 0.3, 0.02) * 2});
  const C: Record<string, string> = {leg: 'url(#lg)', far: '#8a6a56', hoof: '#33241f', farhoof: '#241815', body: 'url(#bd)', neck: 'url(#nk)', dewlap: '#d9bfa0', head: 'url(#hd)', mark: '#4a3830', jaw: '#a98d78', ear: '#c9a98c', horn: '#5a463a', eye: '#140c0a', tail: '#d9c2a6', tuft: '#33241f'};
  const layer = (z: number, y: number) => <g>{GR[z].map((b, i) => { const s = (wave(t, 2, -b.x / 1100 + b.p * 0.07) * 0.8 + 0.5 + 0.2 * wave(t, 5, -b.x / 500)) * b.h * 0.24, yy = y + b.y, tx = b.x + s, ty = yy - b.h, w = 2.4 + z * 1.2; return <g key={i}><path d={`M${f1(b.x - w)} ${f1(yy)}Q${f1(b.x + s * 0.2)} ${f1(yy - b.h * 0.6)} ${f1(tx)} ${f1(ty)}Q${f1(b.x + w + s * 0.25)} ${f1(yy - b.h * 0.5)} ${f1(b.x + w)} ${f1(yy)}Z`} fill={b.c} />{b.hd && <ellipse cx={f1(tx + 2)} cy={f1(ty + b.h * 0.06)} rx={2.6 + z * 1.4} ry={b.h * 0.11} fill={b.c} transform={`rotate(${f1(s * 0.6)} ${f1(tx)} ${f1(ty)})`} />}</g>; })}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d9a8a" /><stop offset=".4" stopColor="#e9cf96" /><stop offset=".75" stopColor="#ffb95e" /></linearGradient><radialGradient id="sn"><stop offset="0" stopColor="#fffbe0" /><stop offset=".13" stopColor="#fff2bd" /><stop offset=".16" stopColor="#ffe08f" stopOpacity=".6" /><stop offset="1" stopColor="#ffc060" stopOpacity="0" /></radialGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6e6" /><stop offset=".45" stopColor="#e9d3b8" /><stop offset="1" stopColor="#a07c64" /></linearGradient><linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3e2ca" /><stop offset="1" stopColor="#b08e74" /></linearGradient><linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0dcc2" /><stop offset="1" stopColor="#a98870" /></linearGradient><linearGradient id="lg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e6cfb4" /><stop offset="1" stopColor="#94745f" /></linearGradient><clipPath id="bc"><path d={P.find((p) => p.n === 'body')!.d} /></clipPath>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3c468" /><stop offset="1" stopColor="#8a5424" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={520} cy={560} r={680 * (1 + 0.03 * wave(t, 1))} fill="url(#sn)" />
        {[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${((i * 0.28 + t) % 1) * 2600 - 420} ${130 + (i % 3) * 90})`} d="M0 0q130 -26 260 -4q90 -18 200 4q-220 26 -460 0Z" fill="#fff0c8" opacity={0.5} />)}
        <path d="M0 640C300 560 560 600 860 620C1200 560 1500 570 1920 610V800H0Z" fill="#b99a62" /><path d="M0 700C400 650 900 690 1920 660V1080H0Z" fill="url(#fd)" />
        {[140, 330, 760, 1010, 1820].map((x, i) => <g key={x} transform={`translate(${x} ${668 + (i % 2) * 8}) scale(${0.7 + (i % 3) * 0.2})`}><path d="M-5 0L-3 -60H5L7 0Z" fill="#7a5a34" /><path d="M-90 -58C-80 -100 -30 -104 0 -100C40 -110 90 -92 96 -58C40 -46 -40 -44 -90 -58Z" fill="#8f7a40" /></g>)}
        {Array.from({length: 9}, (_, i) => { const u = (t + i * 0.021) % 1, x = -150 + u * 2300 - (i % 2) * 60, y = 300 + Math.sin(u * TAU) * 60 + (i % 3) * 34, f = wave(t, 11, i * 0.2) * 17; return <path key={i} d={`M${f1(x - 34)} ${f1(y - f)}Q${f1(x - 10)} ${f1(y - 11)} ${f1(x)} ${f1(y)}Q${f1(x + 10)} ${f1(y - 11)} ${f1(x + 34)} ${f1(y - f)}Q${f1(x + 10)} ${f1(y)} ${f1(x)} ${f1(y + 7)}Q${f1(x - 10)} ${f1(y)} ${f1(x - 34)} ${f1(y - f)}Z`} fill="#fffaf0" />; })}
        {layer(0, 770)}{layer(1, 860)}
        <g transform={`translate(1230 965) scale(1.86)`}>
          {P.filter((p) => !p.m).map((p, i) => <path key={i} d={p.d} fill={C[p.n]} />)}
          <g clipPath="url(#bc)"><path d="M56 -304L86 -346L118 -352L138 -318L150 -250C120 -220 80 -250 56 -304Z" fill="#8a6a58" opacity={0.22} /><path d="M-200 -180C-60 -130 60 -140 180 -210V-120H-200Z" fill="#6b4a3a" opacity={0.3} /><path d="M-180 -286C-100 -304 0 -296 50 -304" stroke="#fffdf4" strokeWidth={9} fill="none" opacity={0.7} /></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${196 - i * 16} ${-262 + i * 12}Q${206 - i * 20} ${-220 + i * 10} ${166 - i * 14} ${-176 + i * 4}`} stroke="#a88a70" strokeWidth={3} fill="none" opacity={0.6} />)}
          {P.filter((p) => p.m).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={C[p.n]} />)}
          <g transform={P.find((p) => p.n === 'head')!.m}><circle cx={28} cy={-8} r={1.8} fill="#fff" /><path d="M14 -18q12 -8 24 0" stroke="#6b5040" strokeWidth={3} fill="none" /><path d="M82 34q6 -2 8 5" stroke="#1a100c" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
        </g>
        {layer(2, 1010)}{layer(3, 1130)}
        {Array.from({length: 44}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={u * 2050 - 60} cy={420 + ((i * 131) % 560) + Math.sin(TAU * (u * 2 + i)) * 24} r={1.6 + (i % 4)} fill="#fff0b8" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
