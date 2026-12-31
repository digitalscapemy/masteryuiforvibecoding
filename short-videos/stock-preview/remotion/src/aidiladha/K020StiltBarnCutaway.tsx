import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas kandang panggung: kambing di lantai bilah, angin melalui dinding, jerami di loteng, baja di bawah. */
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
const G1 = {body: '#fdf3e0', leg: '#e2cba6', far: '#b89a78', hoof: '#4a3226', head: '#a4552f', mark: '#6b3420', jaw: '#8a4526', neck: '#fdf3e0', ear: '#c97a4e', horn: '#7a624c', beard: '#fff', eye: '#1a0f0a', tail: '#a4552f'};
const G2 = {body: '#7b4630', leg: '#5a3224', far: '#40231a', hoof: '#26150f', head: '#5a3224', mark: '#f1dfc4', jaw: '#4a281c', ear: '#8f5a40', horn: '#c9ab80', beard: '#f1dfc4', eye: '#fff', tail: '#5a3224'};
const G3 = {body: '#3d3b45', leg: '#2b2932', far: '#1c1b22', hoof: '#100f14', head: '#3d3b45', mark: '#a5a0a8', jaw: '#2b2932', ear: '#5a5764', horn: '#a08f78', beard: '#d9d5da', eye: '#ffd76b', tail: '#2b2932'};
const X = 640, B = 1720, FL = 640;
const Palm: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-9 0C-2 -120 -14 -220 14 -330L28 -330C10 -220 18 -120 14 0Z" fill="#8a6a45" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M-6 ${-30 - i * 32}q10 6 22 0`} stroke="#6b4f32" strokeWidth={4} fill="none" />)}
    <g transform={`translate(${20 + wave(t, 1, p) * 4} -330)`}>{[-168, -140, -110, -80, -50, -20, 8, 190].map((a, i) => <g key={a} transform={`rotate(${a + wave(t, 2, p + i * 0.08) * 4})`}><path d="M0 0C50 -30 120 -26 172 26C120 4 50 4 0 12Z" fill={i % 2 ? '#2f8a57' : '#46a868'} /><path d="M10 -2C60 -20 110 -14 164 22" stroke="#9fdc8f" strokeWidth={3} fill="none" opacity={0.6} /></g>)}{[-10, 8, 22].map((q, i) => <circle key={i} cx={q} cy={16 + (i % 2) * 6} r={12} fill="#c98a3c" />)}</g></g>
);
export const K020StiltBarnCutaway: React.FC = () => {
  const t = useT(), cx = (X + B) / 2;
  const wind = (y: number, k: number, d: number) => { const u = (t * 2 + d) % 1, x = X - 330 + u * 1500; return <path key={k} d={`M${x} ${y}q40 -18 80 0t80 0t80 0`} stroke="#e9fbff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={Math.sin(Math.PI * u) * 0.9} />; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd0d6" /><stop offset="1" stopColor="#e3f6dc" /></linearGradient><linearGradient id="so" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a34" /><stop offset="1" stopColor="#4a2c1a" /></linearGradient><linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98f58" /><stop offset="1" stopColor="#f0c48a" /></linearGradient><linearGradient id="pt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b97a48" /><stop offset="1" stopColor="#7a4a2a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={250} cy={190} r={86} fill="#fff3b8" />{Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(250 190) rotate(${i * 30 + t * 30})`} d="M108 -7L150 0L108 7Z" fill="#fff3b8" />)}
        {[0, 1, 2].map((i) => { const x = ((i * 0.36 + t) % 1) * 2500 - 300; return <path key={i} transform={`translate(${x} ${110 + i * 90}) scale(${1 - i * 0.2})`} d="M-130 30C-150 0 -90 -22 -66 -8C-54 -48 14 -50 30 -18C64 -36 110 -18 106 8C140 8 146 30 126 30Z" fill="#fff" opacity={0.8} />; })}
        <path d="M0 720C200 620 380 660 560 700C900 620 1300 640 1920 690V1080H0Z" fill="#a9dba0" /><path d="M0 800C260 740 520 760 800 800H1920V1080H0Z" fill="#7cc383" />
        <Palm x={130} y={880} s={1.25} t={t} p={0.1} /><Palm x={390} y={880} s={0.9} t={t} p={0.5} /><Palm x={1850} y={880} s={1.2} t={t} p={0.8} />
        {/* tanah keratan */}
        <rect y={870} width={W} height={210} fill="url(#so)" /><path d={`M0 870` + Array.from({length: 97}, (_, i) => `L${i * 20} ${862 - (i % 2) * 12}`).join('') + 'V884H0Z'} fill="#4f9a55" />
        {Array.from({length: 46}, (_, i) => <ellipse key={i} cx={(i * 173) % 1920} cy={910 + (i * 61) % 150} rx={8 + (i % 4) * 6} ry={5 + (i % 3) * 4} fill={i % 2 ? '#a8784a' : '#3a2214'} opacity={0.6} />)}
        {/* tiang & bahagian bawah */}
        {[X + 20, X + 360, B - 390, B - 50].map((x) => <g key={x}><rect x={x - 26} y={FL} width={30} height={230} fill="url(#pt)" /><path d={`M${x - 50} 868h78l-10 74h-58Z`} fill="#c9c2b4" /><path d={`M${x - 50} 868h78l-3 14h-73Z`} fill="#e9e3d6" /></g>)}
        <path d={`M${X + 90} 872Q${cx - 120} ${776} ${cx} 790Q${cx + 160} 776 ${B - 120} 872Z`} fill="#5b3b22" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={X + 170 + ((i * 97) % 800)} cy={858 - Math.sin((((i * 97) % 800) / 800) * Math.PI) * 60 * (((i * 13) % 10) / 10)} r={6} fill={i % 2 ? '#7a5232' : '#3f2716'} />)}
        {Array.from({length: 12}, (_, i) => { const u = (t * 3 + i / 12) % 1; return <circle key={i} cx={X + 200 + ((i * 211) % 720)} cy={FL + 26 + u * u * 150} r={5} fill="#5b3b22" opacity={Math.min(1, (1 - u) * 6)} />; })}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${X + 210 + i * 330} 820)`}><path d={`M0 0C-8 -30 -4 -46 ${wave(t, 2, i * 0.3) * 5} -64`} stroke="#5fbf5a" strokeWidth={7} fill="none" /><path d={`M${wave(t, 2, i * 0.3) * 5} -60q-34 -20 -40 4q22 14 40 -4q34 -22 42 0q-22 16 -42 0Z`} fill="#7ed66a" /></g>)}
        {/* badan kandang */}
        <rect x={X} y={330} width={B - X} height={FL - 330} fill="url(#in)" />
        {Array.from({length: 27}, (_, i) => <rect key={i} x={X + i * 40.4} y={330} width={24} height={FL - 330} fill="#a8683a" opacity={0.5} />)}
        <rect x={X} y={452} width={B - X} height={12} fill="#8a522c" /><rect x={X} y={530} width={B - X} height={12} fill="#8a522c" />
        {/* loteng jerami & bumbung */}
        <path d={`M${X - 110} 344L${cx} 74L${B + 110} 344Z`} fill="#6b3f24" /><path d={`M${X + 20} 326L${cx} 122L${B - 20} 326Z`} fill="#3f2415" />
        {Array.from({length: 190}, (_, i) => { const u = ((i * 0.618) % 1), x = X + 120 + u * (B - X - 240), top = 326 - (1 - Math.abs(u - 0.5) * 2) * 130, y = top + (((i * 37) % 100) / 100) * (326 - top); return <path key={i} d={`M${x} ${y}l${Math.cos(i) * 34} ${Math.sin(i) * 12}`} stroke={['#f6d06b', '#e3b34a', '#fbe29a', '#c99534'][i % 4]} strokeWidth={6} strokeLinecap="round" />; })}
        <rect x={X - 10} y={322} width={B - X + 20} height={20} fill="#b97a48" /><rect x={X - 10} y={322} width={B - X + 20} height={6} fill="#e8b07a" />
        {[-1, 1].map((s) => <g key={s}>{Array.from({length: 13}, (_, i) => { const k = i / 13, a = cx + s * (k * (B + 118 - cx)), b = cx + s * ((k + 1 / 13 + 0.012) * (B + 118 - cx)), y1 = 58 + k * 290, y2 = 58 + (k + 1 / 13 + 0.012) * 290; return <path key={i} d={`M${a} ${y1}L${b} ${y2}L${b - s * 6} ${y2 + 28}L${a - s * 6} ${y1 + 28}Z`} fill={i % 2 ? '#c4553a' : '#d96a48'} />; })}</g>)}
        <circle cx={cx} cy={64} r={18} fill="#a8432c" />
        {/* palung */}
        <path d={`M${cx - 130} 560H${cx + 130}L${cx + 104} 632H${cx - 104}Z`} fill="#8a522c" /><path d={`M${cx - 130} 560H${cx + 130}L${cx + 126} 572H${cx - 126}Z`} fill="#d9a066" />
        {Array.from({length: 34}, (_, i) => <path key={i} d={`M${cx - 112 + i * 6.8} 566q${Math.sin(i * 2) * 12} -20 ${Math.sin(i * 3) * 26 + wave(t, 2, i * 0.07) * 4} ${-34 - (i % 4) * 9}`} stroke={i % 2 ? '#5fbf5a' : '#8fd66f'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        {/* jerami jatuh dari loteng */}
        <rect x={cx - 34} y={320} width={68} height={24} fill="#3f2415" />{Array.from({length: 16}, (_, i) => { const u = (t * 2 + i / 16) % 1; return <rect key={i} x={cx - 24 + ((i * 17) % 48)} y={334 + u * 200} width={26} height={5} rx={2} fill="#f6d06b" transform={`rotate(${u * 300 + i * 40} ${cx - 12 + ((i * 17) % 48)} ${336 + u * 200})`} opacity={Math.min(1, (1 - u) * 5)} />; })}
        <Beast k="goat" x={cx - 330} y={FL} s={0.94} c={G1} o={{h: 22 + wave(t, 2) * 9, j: 0.5 + 0.5 * wave(t, 12), w: wave(t, 4), e: wave(t, 3)}} />
        <Beast k="goat" x={cx + 330} y={FL} s={0.94} flip c={G2} o={{h: 22 + wave(t, 2, 0.5) * 9, j: 0.5 + 0.5 * wave(t, 12, 0.3), w: wave(t, 5), e: wave(t, 3, 0.4)}} />
        <Beast k="goat" x={cx + 60 + wave(t, 1) * 0} y={FL} s={0.52} c={G3} o={{h: wave(t, 2) * 9, w: wave(t, 9), e: wave(t, 4)}} />
        {/* lantai bilah */}
        {Array.from({length: 31}, (_, i) => <g key={i}><rect x={X - 16 + i * 36} y={FL} width={27} height={24} rx={4} fill="#d49a62" /><rect x={X - 16 + i * 36} y={FL} width={27} height={6} rx={3} fill="#f3c890" /></g>)}<rect x={X - 20} y={FL + 22} width={B - X + 40} height={14} fill="#8a522c" />
        {[X, B - 24].map((x) => <rect key={x} x={x} y={330} width={24} height={312} fill="url(#pt)" />)}
        {/* tangga */}
        <path d={`M${X - 6} ${FL + 10}L${X - 180} 872M${X + 44} ${FL + 10}L${X - 126} 872`} stroke="#b97a48" strokeWidth={14} />{[0.15, 0.35, 0.55, 0.75, 0.92].map((k) => <path key={k} d={`M${X - 8 - k * 174} ${FL + 10 + k * 222}h54`} stroke="#e8b07a" strokeWidth={13} strokeLinecap="round" />)}
        {[420, 496, 590].map((y, i) => wind(y, i, i * 0.31))}{[430, 510, 585].map((y, i) => wind(y, i + 5, i * 0.31 + 0.5))}{[730, 790].map((y, i) => wind(y, i + 10, 0.2 + i * 0.4))}
      </svg>
    </AbsoluteFill>
  );
};
