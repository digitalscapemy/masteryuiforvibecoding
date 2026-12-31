import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kambing berteduh bawah bumbung zink waktu hujan lebat: titis jatuh dari alur bumbung, lopak beriak, lampu jingga hangat. */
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
const A = {body: '#e9d8bf', leg: '#a88d74', far: '#4b4650', hoof: '#221d24', head: '#c78b58', mark: '#6a4530', jaw: '#a86f43', neck: '#e9d8bf', ear: '#d99d6b', horn: '#6a5648', beard: '#f5ead8', eye: '#150c0a', tail: '#c78b58'};
const B2 = {body: '#7a4a33', leg: '#54321f', far: '#2f2228', hoof: '#171014', head: '#6a3d29', mark: '#e6cfae', jaw: '#54301f', neck: '#7a4a33', ear: '#94603f', horn: '#c2a27a', beard: '#e6cfae', eye: '#120a08', tail: '#54321f'};
const C3 = {body: '#4a4552', leg: '#332f3a', far: '#201d26', hoof: '#120f16', head: '#4a4552', mark: '#a49fac', jaw: '#3a3641', neck: '#4a4552', ear: '#625c6b', horn: '#a89478', beard: '#cfcad6', eye: '#ffd77a', tail: '#332f3a'};
const RN = (z: number, n: number) => { const r = mulberry32(z * 7 + 3); return Array.from({length: n}, () => ({x: r() * 2300 - 100, p: r(), l: 40 + r() * 60})); };
const R1 = RN(1, 150), R2 = RN(2, 90);
export const K035RainShelter: React.FC = () => {
  const t = useT(), fl = 0.93 + 0.04 * wave(t, 7) + 0.03 * wave(t, 13), rf = (x: number) => 330 + (x - 90) * 0.075, storm = pulse(t, 0.38, 0.01) + 0.6 * pulse(t, 0.405, 0.008);
  const rip = (x: number, y: number, k: number, n = 3) => Array.from({length: n}, (_, i) => { const u = (t * 6 + i / n + k * 0.37) % 1; return <ellipse key={k + '-' + i} cx={x} cy={y} rx={6 + u * 58} ry={2 + u * 13} fill="none" stroke="#bfe0f2" strokeWidth={3.4 * (1 - u)} opacity={(1 - u) * 0.85} />; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#263a52" /><stop offset=".6" stopColor="#4f6d86" /><stop offset="1" stopColor="#8aa3b0" /></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f6a60" /><stop offset="1" stopColor="#22353a" /></linearGradient>
          <radialGradient id="lp"><stop offset="0" stopColor="#ffe6a0" stopOpacity=".95" /><stop offset=".25" stopColor="#ffb24d" stopOpacity=".55" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a3a2a" /><stop offset=".5" stopColor="#8a5732" /><stop offset="1" stopColor="#4a3026" /></linearGradient>
          <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa6b2" /><stop offset="1" stopColor="#516773" /></linearGradient><linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f9db0" /><stop offset="1" stopColor="#3d5668" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={H} fill="#dfeeff" opacity={storm * 0.45} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${((i * 0.24 + t) % 1) * 2700 - 500} ${50 + (i % 3) * 60}) scale(${2 + (i % 2) * 0.5})`} d="M-150 30C-170 0 -110 -24 -84 -10C-70 -52 6 -54 28 -20C64 -40 118 -20 112 8C150 8 160 32 136 32Z" fill="#1f3046" opacity={0.6} />)}
        {/* pokok & rumah jauh */}
        <path d="M0 640C300 560 700 590 1000 620S1600 560 1920 610V900H0Z" fill="#3f5b66" />
        {[1240, 1420, 1640, 1830].map((x, i) => { const s = wave(t, 2, i * 0.17) * 8 + 10; return <g key={x}><path d={`M${x} 720C${x + s * 0.2} 600 ${x + s} 500 ${x + s * 1.6} ${400 + (i % 2) * 50}`} stroke="#2b4250" strokeWidth={13} fill="none" />{[-150, -120, -80, -40, 0, 30, 180].map((a, k) => <path key={k} transform={`translate(${x + s * 1.6} ${400 + (i % 2) * 50}) rotate(${a + 14 + wave(t, 3, i * 0.2 + k * 0.08) * 6})`} d="M0 0C36 -20 84 -16 122 22C80 6 36 8 0 10Z" fill={k % 2 ? '#34525c' : '#3f6468'} />)}</g>; })}
        <g transform="translate(1520 700)"><rect x={-110} y={-90} width={220} height={100} fill="#4a5f6c" /><path d="M-140 -88L-90 -160H90L140 -88Z" fill="#33485a" /><rect x={-70} y={-60} width={44} height={40} fill="#ffcf7a" opacity={fl} /><rect x={30} y={-60} width={44} height={40} fill="#ffcf7a" opacity={fl * 0.9} /></g>
        <path d="M0 740C500 700 1200 730 1920 716V1080H0Z" fill="url(#gr)" />
        {R1.map((r, i) => { const u = (t * 7 + r.p) % 1, y = -120 + u * 1240, x = r.x - u * 150; return <path key={i} d={`M${f1(x)} ${f1(y)}l${f1(-r.l * 0.12)} ${f1(r.l)}`} stroke="#c9deea" strokeWidth={2} opacity={0.4} />; })}
        {/* bangsal */}
        <rect x={110} y={380} width={940} height={530} fill="url(#wl)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${118 + i * 56} 380V910`} stroke="#33201a" strokeWidth={5} opacity={0.7} />)}
        <circle cx={560} cy={520} r={620 * fl} fill="url(#lp)" opacity={0.85} />
        <rect x={110} y={880} width={960} height={60} fill="#7a5a34" />{Array.from({length: 90}, (_, i) => <path key={i} d={`M${120 + ((i * 97) % 930)} ${892 + (i * 13) % 42}l${20 + (i % 4) * 9} ${(i % 5) - 2}`} stroke={['#e3b860', '#c7963f', '#f2d089'][i % 3]} strokeWidth={5} strokeLinecap="round" />)}
        {/* palang jerami */}
        <g transform="translate(300 880)"><rect x={-130} y={-104} width={260} height={110} rx={10} fill="#d9a848" />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${-124 + (i * 47) % 240} ${-98 + (i * 23) % 96}h${14 + (i % 3) * 8}`} stroke={i % 2 ? '#f6d27c' : '#a87a2c'} strokeWidth={4} />)}<path d="M-60 -104V6M60 -104V6" stroke="#a8432c" strokeWidth={8} /></g>
        <Beast k="goat" x={330} y={780} s={1.02} c={C3} o={{h: wave(t, 2) * 6, w: wave(t, 5), e: wave(t, 4)}} />
        <Beast k="goat" x={540} y={916} s={1.5} c={B2} o={{h: 10 + wave(t, 1, 0.2) * 7, j: 0.5 + 0.5 * wave(t, 9), w: wave(t, 4, 0.2), e: wave(t, 3, 0.2)}} />
        <Beast k="goat" x={850} y={934} s={1.72} c={A} o={{h: -12 + wave(t, 1) * 7, j: 0.3, w: wave(t, 6, 0.1), e: wave(t, 3) * 1.4}} />
        {[118, 1040].map((x) => <g key={x}><rect x={x} y={360} width={34} height={590} fill="#5a3a26" /><rect x={x} y={360} width={10} height={590} fill="#c98a52" opacity={0.7} /></g>)}
        {/* lampu */}
        <path d={`M560 ${rf(560) + 30}V452`} stroke="#1a1210" strokeWidth={5} /><path d="M524 470C528 440 592 440 596 470Z" fill="#33485a" /><circle cx={560} cy={484} r={19} fill="#fff3c4" /><circle cx={560} cy={484} r={150 * fl} fill="url(#lp)" />
        {/* bumbung zink */}
        <path d={`M30 ${rf(30) - 60}L1160 ${rf(1160) - 90}L1190 ${rf(1190)}L0 ${rf(0)}Z`} fill="url(#rf)" />{Array.from({length: 35}, (_, i) => { const x = i * 34 + 6; return <path key={i} d={`M${30 + (x / 1190) * 1130} ${rf(30 + (x / 1190) * 1130) - 60 - (x / 1190) * 30}L${x} ${rf(x)}`} stroke={i % 2 ? '#c3d3da' : '#3f5461'} strokeWidth={6} opacity={0.75} />; })}<path d={`M0 ${rf(0)}L1190 ${rf(1190)}`} stroke="#33485a" strokeWidth={9} />
        {Array.from({length: 60}, (_, i) => { const u = (t * 8 + i * 0.618) % 1, x = 20 + ((i * 167) % 1130), y = rf(x) - 30 - (i % 3) * 12; return <path key={i} d={`M${x - u * 13} ${y - u * 17}q${u * 13} -9 ${u * 26} 0`} stroke="#e9f6ff" strokeWidth={3} fill="none" opacity={(1 - u) * 0.9} />; })}
        {/* titisan dari alur */}
        {Array.from({length: 17}, (_, i) => { const x = 40 + i * 70; return Array.from({length: 3}, (_, k) => { const u = (t * 7 + k / 3 + i * 0.29) % 1, y0 = rf(x), y = y0 + 8 + u * u * (965 - y0); return <path key={i + '-' + k} d={`M${x} ${f1(y)}c7 12 8 22 0 24c-8 -2 -7 -12 0 -24Z`} fill="#dff2ff" opacity={0.9} />; }); })}
        {/* lopak */}
        <path d="M0 960C160 936 420 948 700 950C1000 940 1300 960 1500 948C1700 940 1840 956 1920 950V1080H0Z" fill="#2b3f45" /><path d="M-20 1010C120 976 460 970 760 984C1060 966 1240 976 1330 1006C1390 1040 1200 1066 900 1064S100 1076 -20 1050Z" fill="url(#pd)" /><path d="M1460 1000C1560 976 1760 980 1860 1000C1900 1030 1760 1046 1640 1044S1420 1030 1460 1000Z" fill="url(#pd)" />
        <ellipse cx={600} cy={1020} rx={330} ry={26} fill="#ffb24d" opacity={0.35 * fl} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${420 + i * 40 + wave(t, 3, i * 0.2) * 14} ${1006 + i * 11}h${260 - i * 46}`} stroke="#ffd98a" strokeWidth={4} opacity={0.5} strokeLinecap="round" />)}
        {[[110, 1010], [320, 1030], [530, 1000], [740, 1036], [950, 1004], [1150, 1026], [1560, 1012], [1700, 1026], [1800, 1006]].map(([x, y], i) => rip(x, y, i))}
        {/* daun keladi depan */}
        {[[1350, 1000, 1.1], [1480, 1050, 0.9], [1880, 1040, 1.2]].map(([x, y, s], i) => { const b = wave(t, 4, i * 0.3) * 5; return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${b * 0.5})`}><path d="M0 40C-6 -20 -10 -60 -30 -96" stroke="#2f6b4a" strokeWidth={9} fill="none" /><path transform={`translate(-30 -96) rotate(${b})`} d="M0 6C-60 -34 -92 14 -78 70C-44 44 -20 44 0 74C22 44 44 40 78 62C88 8 56 -34 0 6Z" fill="#3f8a5a" /><path transform={`translate(-30 -96) rotate(${b})`} d="M0 6V66M0 20L-56 40M0 20L56 34" stroke="#8fcf9a" strokeWidth={4} fill="none" /></g>; })}
        {R2.map((r, i) => { const u = (t * 9 + r.p) % 1, y = -160 + u * 1320, x = r.x - u * 170; if (x < 1180 && y < 960) return null; return <path key={i} d={`M${f1(x)} ${f1(y)}l${f1(-r.l * 0.17)} ${f1(r.l * 1.4)}`} stroke="#eaf6ff" strokeWidth={3.4} opacity={0.5} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
