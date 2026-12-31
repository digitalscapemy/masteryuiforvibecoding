import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tingkap lengkung kaca warna: unta di bukit pasir, matahari bersinar berputar; setiap keping menyala bila sinar melaluinya. */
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
const mix = (a: string, b: string, k: number) => { k = Math.max(0, Math.min(1, k)); return '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join(''); };
const LD = '#14100f', SX = 1150, SY = 330;
const ARCHD = 'M760 1020V470C760 250 960 130 1200 40C1440 130 1640 250 1640 470V1020Z';
export const K065GlassCamel: React.FC = () => {
  const t = useT(), N = 28, ang = (t * TAU) / N * 4;
  const beam = (x: number, y: number) => { const a = Math.atan2(y - SY, x - SX), d = Math.hypot(x - SX, y - SY); return 0.25 + 0.3 * wave(t, 1, -d / 1300) + 0.3 * Math.max(0, Math.cos((a - ang) * 7)); };
  const rays = [[140, 260, ['#ffb627', '#ff8c1a']], [260, 420, ['#e8471f', '#ff8c1a', '#c92a2a']], [420, 620, ['#a81e4a', '#c92a2a', '#7a1a5a']], [620, 1000, ['#2a3f9c', '#1f6fb8', '#3a2a8a', '#1a8a9c']]] as [number, number, string[]][];
  const p = (r: number, a: number) => `${f1(SX + Math.cos(a) * r)} ${f1(SY + Math.sin(a) * r)}`;
  const dune = (d: string, c: string, x: number, y: number, k: number) => <path key={k} d={d} fill={mix(c, '#fff0b8', beam(x, y) * 0.55)} stroke={LD} strokeWidth={9} strokeLinejoin="round" />;
  const P = beast('camel', {h: 4}), CC: Record<string, string> = {body: '#e0903a', neck: '#e8a04a', head: '#d9822c', leg: '#c9702a', far: '#8a4420', hoof: '#4a2412', farhoof: '#3a1c10', tail: '#c9702a', tuft: '#4a2412', ear: '#c9702a', jaw: '#c9702a', mark: '#8a4420', eye: '#14100f'};
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="ar"><path d={ARCHD} /></clipPath><linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a4a3c" /><stop offset=".5" stopColor="#8a7258" /><stop offset="1" stopColor="#4a3c30" /></linearGradient><radialGradient id="hl"><stop offset="0" stopColor="#ffd98a" stopOpacity=".75" /><stop offset="1" stopColor="#ffb04a" stopOpacity="0" /></radialGradient>
          <pattern id="br" width="160" height="90" patternUnits="userSpaceOnUse"><path d="M0 1H160M0 46H160M40 0V46M120 46V90" stroke="#2e241c" strokeWidth={4} opacity={0.5} /><path d="M4 6H34M46 6H150M8 51H110M126 51H156" stroke="#e9cfa4" strokeWidth={3} opacity={0.22} /></pattern><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6b5642" /><stop offset="1" stopColor="#2e241c" /></linearGradient><clipPath id="bd"><path d={P.find((q) => q.n === 'body')!.d} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#wl)" /><rect width={W} height={H} fill="url(#br)" />
        <ellipse cx={1200} cy={520} rx={900} ry={760} fill="url(#hl)" opacity={0.65 + 0.06 * wave(t, 1)} />
        {/* cahaya warna jatuh ke dinding & lantai kiri */}
        <rect y={1000} width={W} height={80} fill="url(#fl)" />
        {Array.from({length: 26}, (_, i) => { const u = i % 6, v = Math.floor(i / 6), c = ['#e8471f', '#ffb627', '#1f6fb8', '#a81e4a', '#1a8a9c'][(u + v * 2) % 5]; const x = 130 + u * 82 + v * 34 + wave(t, 1) * 26, y = 360 + v * 116; return <path key={i} d={`M${f1(x)} ${y}l70 26l22 92l-70 -26Z`} fill={c} opacity={0.18 + 0.2 * Math.max(0, wave(t, 2, -u * 0.13 - v * 0.1))} />; })}
        <path d="M720 1040V470C720 220 940 90 1200 -10C1460 90 1680 220 1680 470V1040Z" fill="#3a2e24" /><path d="M736 1034V470C736 232 946 106 1200 10C1454 106 1664 232 1664 470V1034Z" fill="#a88f70" />
        <g clipPath="url(#ar)"><rect width={W} height={H} fill={LD} />
          {rays.flatMap(([r0, r1, c], k) => Array.from({length: N}, (_, i) => { const a0 = ang + ((i + (k % 2) * 0.5) / N) * TAU, a1 = a0 + TAU / N, m = (a0 + a1) / 2, rm = (r0 + r1) / 2; return <path key={k + '-' + i} d={`M${p(r0, a0)}L${p(r1, a0)}A${r1} ${r1} 0 0 1 ${p(r1, a1)}L${p(r0, a1)}A${r0} ${r0} 0 0 0 ${p(r0, a0)}Z`} fill={mix(c[i % (k === 2 ? 2 : c.length === 3 ? 2 : c.length)], '#ffe9a8', beam(SX + Math.cos(m) * rm, SY + Math.sin(m) * rm) * (0.75 - k * 0.12))} stroke={LD} strokeWidth={7} />; }))}
          <circle cx={SX} cy={SY} r={140} fill={mix('#ffd23f', '#fffbe0', 0.5 + 0.3 * wave(t, 2))} stroke={LD} strokeWidth={9} /><circle cx={SX} cy={SY} r={92} fill={mix('#fff0a8', '#ffffff', 0.4 + 0.3 * wave(t, 2, 0.2))} stroke={LD} strokeWidth={7} />
          {dune('M740 760C880 690 1010 700 1120 760L1000 860L740 900Z', '#d98a2c', 900, 780, 1)}{dune('M1120 760C1280 680 1480 700 1660 780V900L1300 850Z', '#c9702a', 1450, 780, 2)}{dune('M740 890C900 840 1100 830 1310 850L1240 960L740 1000Z', '#f0b04a', 950, 910, 3)}{dune('M1310 850C1440 860 1560 880 1660 900V1030L1240 960Z', '#a8501f', 1500, 930, 4)}{dune('M740 1000L1240 960L1660 1030V1060H740Z', '#e0903a', 1100, 1010, 5)}
          <g transform="translate(1150 962) scale(1.28)">
            {P.map((q, i) => <path key={i} d={q.d} transform={q.m} fill={mix(CC[q.n], '#fff0b8', q.n === 'eye' ? 0 : beam(1150 + (i % 5) * 50 - 100, 700) * 0.42)} stroke={q.n === 'eye' ? 'none' : LD} strokeWidth={6} strokeLinejoin="round" />)}
            <g clipPath="url(#bd)"><path d="M-84 -316L-14 -290L50 -324M-14 -290L-20 -200M-138 -250L-70 -262L-14 -290L60 -262L130 -250M-70 -262L-84 -210M60 -262L70 -200" stroke={LD} strokeWidth={5} fill="none" /><path d="M-84 -316L-46 -382L-14 -408L20 -386L50 -324L-14 -290Z" fill={mix('#c92a2a', '#ffb8a0', beam(1100, 560) * 0.7)} stroke={LD} strokeWidth={5} /><path d="M-60 -346L-14 -362L34 -350M-14 -408V-290" stroke={LD} strokeWidth={4.5} fill="none" /></g>
          </g>
          {[[820, 640, 1], [1580, 660, 0.86]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke={LD} strokeWidth={7} strokeLinejoin="round"><path d="M-12 170L-6 0H8L14 170Z" fill={mix('#8a4a22', '#ffd98a', beam(x, y) * 0.4)} />{[-165, -125, -90, -55, -15].map((a, k) => <path key={a} transform={`rotate(${a})`} d="M0 0C34 -26 80 -24 118 0C80 24 34 22 0 0Z" fill={mix(k % 2 ? '#1a8a5a' : '#2fae6a', '#e9ffb8', beam(x + k * 20 - 40, y - 60) * 0.6)} />)}</g>)}
        </g>
        <path d={ARCHD} fill="none" stroke={LD} strokeWidth={16} /><path d="M722 1034H1678V1062H722Z" fill="#c9b08c" /><path d="M722 1034H1678" stroke="#f3dfba" strokeWidth={5} />
        {Array.from({length: 38}, (_, i) => { const u = (t + i * 0.618) % 1, r = mulberry32(i + 3); return <circle key={i} cx={1000 - u * 820 + r() * 180} cy={230 + r() * 560 + u * 130} r={1.5 + r() * 2.4} fill="#ffe9b4" opacity={Math.sin(Math.PI * u) * 0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
