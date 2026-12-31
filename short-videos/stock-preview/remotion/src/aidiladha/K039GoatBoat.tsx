import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Cetakan blok kayu: bot sungai bertiang membawa kambing di atas ombak bergulung biru Prusia. */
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
const PB = '#15396b', MB = '#3f79ab', LB = '#9cc4d6', CR = '#f3e8cd', INK = '#13233f', RD = '#c9462f';
const G = [{body: CR, leg: '#d9c49c', far: '#a8946c', hoof: INK, head: '#a5552f', mark: INK, jaw: '#8a4526', ear: '#c06c40', horn: '#6a5a4a', beard: CR, eye: INK, tail: '#a5552f', neck: CR}, {body: '#8a4a2c', leg: '#6a3822', far: '#42231a', hoof: INK, head: '#6a3822', mark: CR, jaw: '#54301f', ear: '#a5552f', horn: '#d9b272', beard: CR, eye: CR, tail: '#6a3822', neck: '#8a4a2c'}, {body: '#3a3f52', leg: '#2a2f40', far: '#1a1e2c', hoof: '#0d1018', head: '#3a3f52', mark: '#b9bdc9', jaw: '#2a2f40', ear: '#565c72', horn: '#c9a878', beard: '#e3e0d6', eye: '#f0c060', tail: '#2a2f40', neck: '#3a3f52'}];
export const K039GoatBoat: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 13, rock = wave(t, 2, 0.18) * 2.6;
  const swell = (x: number, y: number, A: number, k: number, sp: number, ph: number) => y + A * Math.sin(TAU * ((k * x) / W - t * sp + ph)) + A * 0.3 * Math.sin(TAU * ((2 * k * x) / W - t * sp * 2 + ph * 2));
  const wv = (y: number, A: number, k: number, sp: number, ph: number, c: string, lines: string, n: number) => <g><path d={`M-10 1100` + Array.from({length: 98}, (_, i) => `L${i * 20 - 10} ${f1(swell(i * 20 - 10, y, A, k, sp, ph))}`).join('') + 'V1100Z'} fill={c} />
    {Array.from({length: n}, (_, j) => <path key={j} d={'M' + Array.from({length: 98}, (_, i) => `${i * 20 - 10} ${f1(swell(i * 20 - 10, y, A * (1 - j * 0.09), k, sp, ph) + 9 + j * 13)}`).join('L')} stroke={lines} strokeWidth={j ? 3.2 : 6} fill="none" opacity={j ? 0.65 : 1} strokeDasharray={j ? `${90 + j * 30} ${26 + j * 12}` : undefined} />)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f79ab" /><stop offset=".16" stopColor="#9cc4d6" /><stop offset=".45" stopColor={CR} /><stop offset=".72" stopColor="#f6c9a0" /></linearGradient>
          <pattern id="wg" width="400" height="260" patternUnits="userSpaceOnUse">{Array.from({length: 40}, (_, i) => <path key={i} d={`M0 ${i * 6.6 + 2}C${90 + (i % 5) * 20} ${i * 6.6 - 3 + (i % 4) * 2} ${250 - (i % 3) * 30} ${i * 6.6 + 6} 400 ${i * 6.6 + 2}`} stroke="#5a4320" strokeWidth={1.2} fill="none" opacity={0.13} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={420} cy={330} r={112} fill={RD} />
        {[0, 1, 2, 3].map((i) => { const x = ((i * 0.29 + t) % 1) * 2700 - 450; return <g key={i} transform={`translate(${x} ${150 + (i % 2) * 130 + i * 20})`}><path d="M-230 0H190Q216 0 216 12T190 24H60Q40 24 40 36T60 48H150" stroke={CR} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-230 -13H194M-150 13H34" stroke={MB} strokeWidth={3} fill="none" opacity={0.7} /></g>; })}
        {/* gunung & kampung */}
        <path d="M980 640C1180 560 1330 380 1450 330C1490 312 1520 316 1550 336C1660 400 1780 560 1960 630V760H980Z" fill={MB} /><path d="M1360 404C1400 366 1430 338 1450 330C1490 312 1520 316 1550 336C1580 354 1616 386 1650 426L1604 412L1570 442L1528 402L1486 446L1440 404L1400 432Z" fill={CR} /><path d="M980 640C1180 560 1330 380 1450 330M1550 336C1660 400 1780 560 1960 630" stroke={INK} strokeWidth={4} fill="none" />
        <path d="M-20 660C200 610 420 640 640 652S1100 640 1300 662V760H-20Z" fill="#5f8f7a" /><path d="M-20 660C200 610 420 640 640 652S1100 640 1300 662" stroke={INK} strokeWidth={4} fill="none" />
        {[60, 150, 250, 720, 820].map((x, i) => <g key={x} transform={`translate(${x} ${642 + (i % 2) * 8}) scale(.8)`}><rect x={-34} y={-40} width={68} height={44} fill={CR} stroke={INK} strokeWidth={4} /><path d="M-52 -36Q-20 -52 0 -84Q20 -52 52 -36Z" fill={PB} stroke={INK} strokeWidth={4} /></g>)}
        {wv(706, 14, 3, 2, 0.1, LB, CR, 3)}{wv(768, 26, 2, 2, 0.45, MB, LB, 4)}
        {/* bot */}
        <g transform={`translate(1010 ${812 + bob}) rotate(${rock})`}>
          <path d="M-30 -40V-560" stroke={INK} strokeWidth={22} /><path d="M-30 -40V-560" stroke="#b9824c" strokeWidth={13} />
          {/* layar jalur buluh */}
          {(() => { const b = 34 + wave(t, 2, 0.05) * 16; return <g>{Array.from({length: 7}, (_, i) => { const y = -540 + i * 62, w0 = -210 + i * 5, w1 = 230 + i * 12; return <path key={i} d={`M${w0} ${y}Q${b} ${y + b * 0.7} ${w1} ${y}L${w1 + 12} ${y + 60}Q${b} ${y + 60 + b * 0.7} ${w0 + 5} ${y + 60}Z`} fill={i % 2 ? '#e3cf9f' : CR} stroke={INK} strokeWidth={4} />; })}<path d={`M20 -${470}Q${70 + b * 0.4} -440 70 -350Q20 -300 -30 -350Q-30 -440 20 -470Z`} fill={RD} transform="translate(10 40)" /><path d={`M-210 -540L-30 -580L230 -540`} stroke={INK} strokeWidth={5} fill="none" /><path d={`M235 -110L420 -90M300 -110L-30 -560`} stroke={INK} strokeWidth={4} fill="none" /></g>; })()}
          <Beast k="goat" x={-250} y={-24} s={0.78} c={G[0]} o={{h: wave(t, 2, 0.1) * 6, w: wave(t, 4), e: wave(t, 3)}} st={INK} sw={4} />
          <Beast k="goat" x={230} y={-24} s={0.86} c={G[1]} o={{h: -6 + wave(t, 2, 0.3) * 6, w: wave(t, 5), e: wave(t, 3, 0.4)}} st={INK} sw={4} />
          <Beast k="goat" x={-20} y={-18} s={0.68} flip c={G[2]} o={{h: 6 + wave(t, 2, 0.6) * 7, w: wave(t, 4, 0.5), e: wave(t, 4)}} st={INK} sw={4} />
          {[-372, -300, -200, -100, 0, 100, 200, 300, 372].map((x) => <rect key={x} x={x - 5} y={-86 - Math.abs(x) * 0.05} width={10} height={76} fill="#b9824c" stroke={INK} strokeWidth={3} />)}<path d="M-420 -112Q0 -56 430 -118" stroke={INK} strokeWidth={16} fill="none" /><path d="M-420 -112Q0 -56 430 -118" stroke="#d9a66a" strokeWidth={9} fill="none" />
          <path d="M-520 -110C-440 -10 -300 0 0 0S430 -14 540 -140C520 20 420 110 280 126H-290C-420 112 -500 20 -520 -110Z" fill="#a8683a" stroke={INK} strokeWidth={7} /><path d="M-496 -56C-420 36 -300 44 0 44S440 34 528 -72M-470 4C-400 82 -280 86 0 86S420 74 500 -12" stroke={INK} strokeWidth={4} fill="none" /><path d="M-516 -96C-436 10 -300 20 0 20S434 8 536 -122" stroke={CR} strokeWidth={9} fill="none" />
          <circle cx={440} cy={-40} r={19} fill={CR} stroke={INK} strokeWidth={5} /><circle cx={444} cy={-40} r={8} fill={INK} />
          <path d={`M-30 -596l${74 + wave(t, 4) * 8} ${16 + wave(t, 6) * 9}l-74 22Z`} fill={RD} stroke={INK} strokeWidth={4} />
        </g>
        {wv(886, 46, 2, 2, 0.8, PB, LB, 5)}{wv(992, 60, 1, 1, 0.3, '#0f2c57', MB, 6)}
        {Array.from({length: 26}, (_, i) => { const u = (t * 2 + i * 0.618) % 1, x = 520 + ((i * 131) % 1000), y = 880 - Math.sin(Math.PI * u) * (60 + (i % 4) * 22); return <circle key={i} cx={x + u * 50} cy={y} r={3 + (i % 3) * 2} fill={CR} stroke={PB} strokeWidth={1.6} opacity={Math.sin(Math.PI * u)} />; })}
        {Array.from({length: 6}, (_, i) => { const u = (t + i / 6) % 1, x = 1960 - u * 2100, y = 250 + (i % 3) * 60 + Math.sin(u * TAU * 2 + i) * 30, f = wave(t, 10, i * 0.3) * 17; return <path key={i} d={`M${f1(x - 40)} ${f1(y - f)}Q${f1(x - 14)} ${f1(y - 14)} ${f1(x)} ${f1(y)}Q${f1(x + 14)} ${f1(y - 14)} ${f1(x + 40)} ${f1(y - f)}Q${f1(x + 12)} ${f1(y - 2)} ${f1(x)} ${f1(y + 8)}Q${f1(x - 12)} ${f1(y - 2)} ${f1(x - 40)} ${f1(y - f)}Z`} fill={CR} stroke={INK} strokeWidth={3} />; })}
        <rect width={W} height={H} fill="url(#wg)" />
      </svg>
    </AbsoluteFill>
  );
};
