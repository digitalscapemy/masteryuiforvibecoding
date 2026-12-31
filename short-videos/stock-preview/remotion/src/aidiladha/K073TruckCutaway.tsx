import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Infografik keratan rentas: lori ternakan selesa bergerak; aliran udara, tangki air, jerami dan kipas kelihatan. */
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
const C1 = {body: '#fff3df', neck: '#fff3df', dewlap: '#ecd8b8', head: '#fff3df', mark: '#e3a893', jaw: '#ecd8b8', ear: '#f0b9a4', horn: '#a88a62', leg: '#ecd8b8', far: '#cdb48e', hoof: '#5a4638', farhoof: '#453529', tail: '#ecd8b8', tuft: '#5a4638', eye: '#1f1510'}, C2 = {body: '#b0683a', neck: '#b0683a', dewlap: '#94532b', head: '#a65f33', mark: '#5a2f1a', jaw: '#8a4c28', ear: '#c27a4a', horn: '#f0dcb4', leg: '#a05c32', far: '#6f3d1f', hoof: '#33201a', farhoof: '#271813', tail: '#94532b', tuft: '#33201a', eye: '#170d08'};
export const K073TruckCutaway: React.FC = () => {
  const t = useT(), R = 74, SC = 1920 * 2, turn = Math.round(SC / (TAU * R)), jig = wave(t, 12) * 1.8 + wave(t, 5) * 1.6;
  const rep = (k: number, el: React.ReactNode) => [0, 1].map((i) => <g key={i} transform={`translate(${f1(i * W - ((t * k) % 1) * W)} 0)`}>{el}</g>);
  const wheel = (x: number) => <g key={x} transform={`translate(${x} 872)`}><circle r={R} fill="#22303a" /><circle r={R - 8} fill="none" stroke="#3d4f5c" strokeWidth={6} strokeDasharray="12 8" /><g transform={`rotate(${t * turn * 360})`}><circle r={42} fill="#dfe8ec" /><circle r={16} fill="#8fa3ae" />{Array.from({length: 6}, (_, i) => <circle key={i} cx={Math.cos((i / 6) * TAU) * 29} cy={Math.sin((i / 6) * TAU) * 29} r={5.4} fill="#5f7480" />)}</g></g>;
  const air = (y: number, x0: number, len: number, d: number, k: number) => { const u = (t * 2 + d) % 1, x = x0 + len - u * len; return <g key={k} opacity={Math.sin(Math.PI * u)}><path d={`M${f1(x)} ${y}q34 -15 68 0t68 0t68 0`} stroke="#29b6e8" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${f1(x + 18)} ${y - 17}L${f1(x - 5)} ${y}L${f1(x + 18)} ${y + 17}`} stroke="#29b6e8" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; };
  const tip = (x: number, y: number, tx: number, ty: number, ic: React.ReactNode, k: number) => <g key={k}><path d={`M${x} ${y + 52}V${ty - 40}L${tx} ${ty}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinejoin="round" /><circle cx={tx} cy={ty} r={9} fill="#ffb92c" stroke="#fff" strokeWidth={4} /><g transform={`translate(${x} ${y}) scale(${1 + 0.05 * wave(t, 2, k * 0.2)})`}><circle r={58} cy={6} fill="#1f5f86" opacity={0.25} /><circle r={56} fill="#fff" />{ic}</g></g>;
  const lvl = wave(t, 3) * 5;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fc8ee" /><stop offset="1" stopColor="#dff3f7" /></linearGradient><linearGradient id="in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6da" /><stop offset="1" stopColor="#f3dca8" /></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffcb45" /><stop offset="1" stopColor="#ee9a16" /></linearGradient><clipPath id="tk"><rect x={1206} y={500} width={86} height={170} rx={16} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {rep(1, <>{[[180, 150, 1], [820, 110, 0.8], [1420, 180, 1.1]].map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-150 32C-176 2 -110 -26 -82 -10C-68 -56 10 -60 32 -22C70 -46 126 -22 120 12C160 12 168 36 140 36Z" fill="#fff" opacity={0.9} />)}<path d="M0 740C260 600 480 640 700 700C980 580 1260 620 1480 690C1660 640 1800 660 1920 740V900H0Z" fill="#a9d9c4" /></>)}
        {rep(2, <><path d="M0 800C300 740 620 770 960 790S1600 750 1920 800V920H0Z" fill="#7fc295" />{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${i * 213 + 60} ${800 - (i % 3) * 6}) scale(${0.8 + (i % 3) * 0.2})`}><rect x={-7} y={-50} width={14} height={60} fill="#6b5a44" /><ellipse cy={-90} rx={46} ry={62} fill={i % 2 ? '#4f9f72' : '#5fb080'} /><path d="M0 -150A46 62 0 0 1 0 -28Z" fill="#3a8560" opacity={0.5} /></g>)}</>)}
        <rect y={900} width={W} height={180} fill="#5f7480" /><rect y={900} width={W} height={12} fill="#8fa3ae" />{rep(2, <>{Array.from({length: 8}, (_, i) => <rect key={i} x={i * 240} y={990} width={130} height={14} rx={7} fill="#fff" />)}</>)}
        <ellipse cx={900} cy={946} rx={860} ry={20} fill="#22303a" opacity={0.4} />
        <g transform={`translate(0 ${f1(jig)})`}>
          <rect x={130} y={800} width={1590} height={34} rx={8} fill="#33454f" />
          {/* badan lori: dinding keratan */}
          <path d="M150 330Q150 296 184 296H1300Q1334 296 1334 330V806H150Z" fill="#2f86b8" /><path d="M176 346Q176 322 200 322H1284Q1308 322 1308 346V780H176Z" fill="url(#in)" /><path d="M150 330Q150 296 184 296H1300Q1334 296 1334 330V806H150Z" fill="none" stroke="#1f5f86" strokeWidth={6} /><path d="M176 346Q176 322 200 322H1284Q1308 322 1308 346V780H176Z" fill="none" stroke="#1f5f86" strokeWidth={5} />{Array.from({length: 62}, (_, i) => <path key={i} d={`M${160 + i * 19} 320l-9 -20`} stroke="#8fd0f0" strokeWidth={4} opacity={0.75} />)}
          {/* bukaan angin atas */}{[250, 430, 860, 1040].map((x) => <g key={x}><rect x={x} y={360} width={120} height={56} rx={10} fill="#bfe8f8" stroke="#1f5f86" strokeWidth={5} />{[374, 388, 402].map((y) => <path key={y} d={`M${x + 10} ${y}h100`} stroke="#1f5f86" strokeWidth={5} strokeLinecap="round" />)}</g>)}
          {/* kipas bumbung */}<g transform="translate(700 300)"><path d="M-66 0V-30H66V0Z" fill="#dfe8ec" stroke="#1f5f86" strokeWidth={5} /><g transform={`translate(0 52) scale(${wave(t, 24).toFixed(3)} 1)`}><ellipse cx={-44} rx={42} ry={11} fill="#5f7480" /><ellipse cx={44} rx={42} ry={11} fill="#5f7480" /></g><rect x={-9} y={16} width={18} height={44} rx={6} fill="#33454f" /></g>
          <rect x={176} y={742} width={1132} height={38} fill="#d9a94e" />{Array.from({length: 120}, (_, i) => <path key={i} d={`M${184 + ((i * 97) % 1100)} ${742 + ((i * 13) % 34)}l${16 + (i % 4) * 7} ${(i % 7) - 5}`} stroke={['#f7dc8c', '#b8842c', '#ffecb0'][i % 3]} strokeWidth={5} strokeLinecap="round" />)}
          <rect x={700} y={420} width={14} height={330} fill="#2f86b8" />{[470, 560, 650].map((y) => <rect key={y} x={640} y={y} width={134} height={10} rx={5} fill="#2f86b8" />)}
          <Beast k="cow" x={436} y={750} s={0.96} c={C1} o={{h: wave(t, 1) * 5, j: 0.5 + 0.5 * wave(t, 8), w: wave(t, 3) * 0.8, e: wave(t, 2)}} /><Beast k="cow" x={962} y={750} s={0.96} c={C2} o={{h: 20 + wave(t, 2, 0.3) * 7, j: 0.5 + 0.5 * wave(t, 10), w: wave(t, 3, 0.4) * 0.8, e: wave(t, 2, 0.5)}} />
          {/* tangki air & palung */}<rect x={1206} y={500} width={86} height={170} rx={16} fill="#e9f7fc" /><g clipPath="url(#tk)"><path d={`M1200 ${566 + lvl}q24 ${-9 - lvl} 48 0t48 0V680H1200Z`} fill="#29b6e8" />{[0, 1, 2, 3].map((i) => { const u = (t * 3 + i / 4) % 1; return <circle key={i} cx={1224 + i * 17} cy={668 - u * 94} r={5} fill="#fff" opacity={Math.sin(Math.PI * u)} />; })}</g><rect x={1206} y={500} width={86} height={170} rx={16} fill="none" stroke="#1f5f86" strokeWidth={5} /><path d="M1206 640H1176V596" stroke="#5f7480" strokeWidth={11} fill="none" /><path d="M1112 574H1200L1190 622H1122Z" fill="#8fa3ae" stroke="#1f5f86" strokeWidth={5} /><path d={`M1120 582q18 ${-5 + lvl * 0.6} 36 0t36 0`} stroke="#29b6e8" strokeWidth={8} fill="none" />
          {air(388, 180, 1130, 0, 1)}{air(440, 180, 1130, 0.42, 2)}{air(420, 180, 1130, 0.74, 3)}
          {/* kabin */}<path d="M1346 804V470Q1346 440 1376 440H1540Q1572 440 1590 470L1650 600L1718 640Q1738 652 1738 680V804Z" fill="url(#cb)" stroke="#a8650c" strokeWidth={5} /><path d="M1470 480H1534Q1550 480 1558 494L1612 606H1470Z" fill="#bfe8f8" stroke="#a8650c" strokeWidth={5} /><path d="M1490 500L1530 596M1512 492L1558 596" stroke="#fff" strokeWidth={8} opacity={0.75} /><path d="M1440 470V790" stroke="#a8650c" strokeWidth={4} /><rect x={1484} y={650} width={48} height={12} rx={6} fill="#a8650c" /><rect x={1690} y={690} width={46} height={42} rx={10} fill="#fff8d8" stroke="#a8650c" strokeWidth={4} /><rect x={1336} y={770} width={410} height={50} rx={14} fill="#33454f" /><path d="M1740 700L1920 660V790Z" fill="#fff8d8" opacity={0.4} />
          <path d="M1360 440V340" stroke="#8fa3ae" strokeWidth={17} />
        </g>
        {[300, 470, 1080].map(wheel)}{wheel(1580)}
        {Array.from({length: 7}, (_, i) => { const u = (t * 5 + i / 7) % 1; return <circle key={i} cx={1360 - u * 420} cy={330 - u * 70 + Math.sin(u * 7 + i) * 10} r={12 + u * 40} fill="#fff" opacity={(1 - u) * Math.min(1, u * 8) * 0.5} />; })}
        {tip(330, 170, 310, 388, <path d="M-32 -12q16 -12 32 0t32 0M-32 12q16 -12 32 0t32 0" stroke="#29b6e8" strokeWidth={9} fill="none" strokeLinecap="round" />, 1)}{tip(820, 170, 716, 352, <g transform={`rotate(${t * 720})`}>{[0, 120, 240].map((q) => <path key={q} transform={`rotate(${q})`} d="M0 0C-20 -14 -16 -38 4 -40C20 -34 14 -12 0 0Z" fill="#2f86b8" />)}<circle r={8} fill="#1f5f86" /></g>, 2)}{tip(1180, 170, 1250, 520, <path d="M0 -36C22 -8 26 6 26 14A26 26 0 0 1 -26 14C-26 6 -22 -8 0 -36Z" fill="#29b6e8" />, 3)}
      </svg>
    </AbsoluteFill>
  );
};
