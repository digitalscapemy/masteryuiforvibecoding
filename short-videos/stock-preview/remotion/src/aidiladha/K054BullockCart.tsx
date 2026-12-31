import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Papercut: kereta lembu Melaka beratap lentik di jalan kampung; roda berputar, pokok kelapa dan rumah melintas. */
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
const Pp: React.FC<{d: string; f: string; tr?: string; s?: number}> = ({d, f, tr, s = 1}) => <g transform={tr}><path d={d} fill="#1a2a1c" opacity={0.24} transform={`translate(${7 * s} ${10 * s})`} /><path d={d} fill={f} /></g>;
const RW = 128, STEP = (2 * 48 * 1.42) / 0.6, SC = Math.ceil(1920 / STEP) * STEP; // tatal = bilangan langkah bulat
const CY = Math.round(SC / STEP), SPK = 12, ROT = (Math.round((SC / (TAU * RW)) * (SPK / 2)) / (SPK / 2)) * TAU;
const FC: Record<string, string> = {body: '#fff4dc', neck: '#fff4dc', dewlap: '#efdcb8', head: '#fff4dc', mark: '#c98a5c', jaw: '#e3cba0', ear: '#e9b894', horn: '#d9912c', leg: '#efdcb8', far: '#c9ab7c', hoof: '#5a3a24', farhoof: '#432a1a', tail: '#efdcb8', tuft: '#5a3a24', eye: '#2a1810'};
export const K054BullockCart: React.FC = () => {
  const t = useT(), P = beast('cow', {g: t * CY, h: 4 + wave(t, CY) * 3, w: wave(t, 3) * 0.7, e: wave(t, 4), j: 0.2}), bump = Math.abs(wave(t, CY)) * 4;
  const rep = (n: number, f: (i: number) => React.ReactNode, w = SC) => [0, 1].map((k) => <g key={k} transform={`translate(${f1(k * w * 1 - ((t * n) % 1) * w)} 0)`}>{f(k)}</g>);
  const palm = (x: number, y: number, s: number, c: string, c2: string, ph: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><Pp f="#8a5a34" d="M-14 0C-6 -140 -20 -260 20 -380L38 -376C14 -250 16 -140 16 0Z" />{[-170, -142, -112, -78, -46, -16, 14].map((a, i) => <Pp key={a} tr={`translate(28 -378) rotate(${a + wave(t, 2, ph + i * 0.07) * 4})`} f={i % 2 ? c : c2} d="M0 -8C60 -44 140 -40 196 18L172 16L166 30L142 14L132 30L108 10L96 24L76 8L64 20L46 6L0 12Z" />)}{[0, 22, 44].map((q, i) => <circle key={i} cx={8 + q} cy={-362 + (i % 2) * 12} r={16} fill="#d9912c" />)}</g>;
  const house = (x: number) => <g key={x} transform={`translate(${x} 742)`}>{[-150, -60, 60, 150].map((p) => <rect key={p} x={p - 8} y={-70} width={16} height={72} fill="#7a4a2a" />)}<Pp f="#e3a35c" d="M-176 -200H176V-66H-176Z" />{[-120, 0, 120].map((q) => <g key={q}><rect x={q - 30} y={-176} width={60} height={82} fill="#5a3320" /><path d={`M${q} -176v82M${q - 30} -136h60`} stroke="#fff4dc" strokeWidth={5} /></g>)}<Pp f="#c9502e" d="M-226 -190C-160 -220 -120 -280 -96 -330H96C120 -280 160 -220 226 -190Z" /><Pp f="#e0693f" d="M-110 -330L-128 -362L0 -340L128 -362L110 -330Z" /><path d="M-20 -66L-60 2H60L20 -66Z" fill="#fff4dc" /></g>;
  const g = (x: number, y: number, s: number, c: string, k: number) => <Pp key={k} s={0.7} tr={`translate(${x} ${y}) scale(${s})`} f={c} d={`M-70 0L${-58 + wave(t, 3, k * 0.1) * 5} -56L-36 -16L${-20 + wave(t, 3, k * 0.1) * 7} -92L0 -14L${26 + wave(t, 3, k * 0.1) * 6} -74L36 -12L${62 + wave(t, 3, k * 0.1) * 5} -48L72 0Z`} />;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ffe39a" />{[430, 330, 240].map((r, i) => <circle key={r} cx={1480} cy={300} r={r + wave(t, 1, i * 0.2) * 8} fill={['#ffd67c', '#ffc45c', '#ff9f43'][i]} />)}
        {[0, 1, 2].map((i) => <Pp key={i} f="#fffdf2" tr={`translate(${((i * 0.35 + 1 - t) % 1) * 2500 - 300} ${130 + i * 84}) scale(${1.1 - i * 0.2})`} d="M-160 34C-190 4 -120 -28 -88 -12C-74 -62 10 -66 34 -24C76 -50 134 -24 128 12C170 12 180 38 150 38Z" />)}
        {rep(1, () => <Pp f="#a9cf8a" d={`M0 640C${SC * 0.2} 480 ${SC * 0.35} 520 ${SC * 0.5} 600S${SC * 0.8} 540 ${SC + 2} 640V900H0Z`} />)}
        {rep(1, () => <><Pp f="#6fae6a" d={`M0 700C${SC * 0.25} 640 ${SC * 0.4} 740 ${SC * 0.6} 690S${SC * 0.85} 650 ${SC + 2} 700V900H0Z`} />{palm(260, 740, 0.72, '#3f8a56', '#5aa86a', 0.1)}{palm(1140, 740, 0.62, '#3f8a56', '#5aa86a', 0.5)}{house(690)}{palm(1500, 742, 0.86, '#2f7a4a', '#4a9a5c', 0.8)}</>)}
        {rep(1, () => <Pp f="#4a9a5c" d={`M0 770C${SC * 0.3} 730 ${SC * 0.7} 790 ${SC + 2} 770V1000H0Z`} />)}
        <Pp f="#d9a05c" d="M-20 850C500 836 1300 862 1940 846V1100H-20Z" /><path d="M-20 900H1940M-20 990H1940" stroke="#c4884a" strokeWidth={9} strokeDasharray="70 38" strokeDashoffset={((t * Math.round(SC / 108)) % 1) * 108} opacity={0.6} />
        {/* kereta */}
        <g transform={`translate(560 ${880 - bump * 0.6})`}>
          <g transform={`translate(-30 -150) rotate(${(ROT * t * 360) / TAU})`} opacity={0.5}><circle r={RW} fill="none" stroke="#6b3a20" strokeWidth={24} /></g>
          <path d="M150 -196C360 -210 520 -236 690 -262" stroke="#6b3a20" strokeWidth={22} strokeLinecap="round" fill="none" />
          <Pp f="#c9502e" d="M-280 -240H200L180 -170H-260Z" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M${-262 + i * 40} -232L${-242 + i * 40} -205L${-262 + i * 40} -178L${-282 + i * 40} -205Z`} fill={i % 2 ? '#ffd67c' : '#2f7a4a'} transform="translate(14 0)" />)}
          {[-250, -90, 70, 176].map((x) => <rect key={x} x={x} y={-440} width={14} height={206} fill="#8a4a28" />)}<Pp f="#fff4dc" d="M-250 -330Q-40 -300 190 -330V-300Q-40 -270 -250 -300Z" /><path d={`M-236 -430Q${-180 + wave(t, 2) * 14} -360 -226 -250M176 -430Q${126 + wave(t, 2) * 14} -360 170 -250`} stroke="#e0693f" strokeWidth={34} fill="none" opacity={0.95} />
          <Pp f="#e0a24c" d="M-350 -486C-300 -470 -270 -440 -250 -420H190C214 -440 250 -470 300 -492C250 -520 210 -590 176 -640C80 -590 -130 -590 -226 -640C-262 -590 -300 -520 -350 -486Z" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-206 + i * 30} ${-622 + Math.sin((i / 12) * Math.PI) * 26}L${-262 + i * 39} -430`} stroke="#b97f34" strokeWidth={6} />)}<Pp f="#c9502e" d="M-250 -676C-230 -640 -200 -620 -170 -616C-90 -596 40 -596 120 -616C150 -620 180 -640 200 -676C170 -650 110 -640 -25 -636C-160 -640 -220 -650 -250 -676Z" />
          {[-200, -100, 0, 100].map((x, i) => <g key={x} transform={`translate(${x} -418) rotate(${wave(t, 4, i * 0.12) * 10})`}><path d="M0 0V16" stroke="#6b3a20" strokeWidth={4} /><path d="M-15 16H15L10 52H-10Z" fill={i % 2 ? '#2f7a4a' : '#ffd67c'} /><path d="M-8 52L-10 66M0 52V68M8 52L10 66" stroke="#c9502e" strokeWidth={4} /></g>)}
          <g transform={`translate(-60 ${-RW - 8})`}><circle r={RW} cx={8} cy={11} fill="none" stroke="#1a2a1c" strokeWidth={26} opacity={0.24} /><g transform={`rotate(${(ROT * t * 360) / TAU})`}>{Array.from({length: SPK}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / SPK})`} d="M-7 0L-5 -122H5L7 0Z" fill={i % 2 ? '#e0a24c' : '#c98a34'} />)}<circle r={RW - 15} fill="none" stroke="#ffd67c" strokeWidth={5} strokeDasharray={`${((RW - 15) * TAU) / 96}`}/></g><circle r={RW} fill="none" stroke="#7a4424" strokeWidth={26} /><circle r={32} fill="#c9502e" /><circle r={14} fill="#ffd67c" /></g>
        </g>
        {/* lembu */}
        <g transform="translate(1222 890) scale(1.42)">{P.map((p, i) => <g key={i} transform={p.m}><path d={p.d} fill="#1a2a1c" opacity={p.n === 'body' || p.n === 'head' || p.n === 'horn' ? 0.24 : 0} transform="translate(5 7)" /><path d={p.d} fill={FC[p.n]} /></g>)}
          <path d="M-100 -300C-60 -314 10 -308 40 -304L56 -220C10 -190 -70 -190 -112 -214Z" fill="#2f7a4a" /><path d="M-104 -282C-60 -296 10 -290 46 -284M-112 -226C-70 -202 10 -202 54 -232" stroke="#ffd67c" strokeWidth={7} fill="none" />{[-76, -40, -4, 28].map((x) => <path key={x} d={`M${x} -270L${x + 13} -250L${x} -230L${x - 13} -250Z`} fill="#e0693f" />)}
          <path d="M136 -340C176 -300 186 -240 168 -196" stroke="#c9502e" strokeWidth={13} fill="none" /><g transform={`translate(172 -186) rotate(${wave(t, CY) * 15})`}><path d="M-14 30C-12 8 -9 2 0 2C9 2 12 8 14 30Z" fill="#ffc93c" /><circle cy={34} r={6} fill="#7a4424" /></g>
          <g transform={P.find((p) => p.n === 'head')!.m}><circle cx={6} cy={-46} r={10} fill="#e0693f" /><circle cx={14} cy={-64} r={7} fill="#ffd67c" /></g></g>
        {rep(1, () => <>{Array.from({length: 13}, (_, i) => g((i * SC) / 13 + 40, 1000 + (i % 3) * 18, 1 + (i % 3) * 0.24, ['#2f7a4a', '#1f5a3a', '#3f9a5a'][i % 3], i))}</>)}
        {rep(2, () => <>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${(i * SC) / 9 + 90} ${1096}) rotate(${wave(t, 2, i * 0.13) * 3})`}>{[-52, -26, 0, 26, 52].map((a, k) => <Pp key={a} s={0.8} tr={`rotate(${a})`} f={k % 2 ? '#174a30' : '#215f3e'} d="M0 0C-26 -60 -18 -130 0 -172C18 -130 26 -60 0 0Z" />)}{i % 2 === 0 && <g transform="translate(0 -160)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-20} rx={13} ry={20} fill="#e0693f" transform={`rotate(${a})`} />)}<circle r={10} fill="#ffd67c" /></g>}</g>)}</>)}
      </svg>
    </AbsoluteFill>
  );
};
