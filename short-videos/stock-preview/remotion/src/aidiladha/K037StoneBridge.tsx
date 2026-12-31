import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster gouache: kawanan biri-biri menyeberangi jambatan batu lengkung; pantulan bergelombang di sungai hijau laut. */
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
const deck = (x: number) => 505 + ((x - 960) / 960) ** 2 * 190;
const WL = [{body: '#fff4dc', leg: '#3a2c2a', far: '#241a1a', hoof: '#120d0d', head: '#3a2c2a', mark: '#241a1a', ear: '#594440', eye: '#fff', horn: '#d99a3c', tail: '#ead7b3'}, {body: '#f0cf94', leg: '#6b4028', far: '#432718', hoof: '#1f120b', head: '#6b4028', mark: '#432718', ear: '#8a583a', eye: '#fff', horn: '#fff4dc', tail: '#d9b272'}, {body: '#5a4038', leg: '#2a1c1a', far: '#1a1110', hoof: '#0d0808', head: '#2a1c1a', mark: '#120b0b', ear: '#44302b', eye: '#ffd76b', horn: '#d99a3c', tail: '#44302b'}];
const ST = (() => { const r = mulberry32(5), o: {x: number; y: number; w: number; h: number; c: string}[] = []; for (let j = 0; j < 9; j++) { let x = -20 - r() * 60; while (x < W) { const w = 62 + r() * 56; o.push({x, y: j * 46, w, h: 42, c: ['#b98d5a', '#cda06a', '#a67a4a', '#d9b27c', '#94683c'][Math.floor(r() * 5)]}); x += w + 4; } } return o; })();
export const K037StoneBridge: React.FC = () => {
  const t = useT(), N = 9, P = 2160 / N, st = 26 * 0.86 / 0.6 * 2, sp = P * 3, cyc = Math.round(sp / st); // kawanan bergerak 3 jarak setiap loop
  const flock = Array.from({length: N + 1}, (_, i) => {
    const x = -140 + i * P + ((t * 3) % 1) * P, idx = ((i - Math.floor(t * 3)) % 3 + 3) % 3, y = deck(x) + 3, sl = (Math.atan(((x - 960) / 960) * (2 * 190) / 960) * 180) / Math.PI, lamb = idx === 1;
    const o = {g: t * cyc + idx * 0.37, h: 3 + wave(t, 3, idx / 3) * 5, e: wave(t, 3, idx / 3), w: wave(t, 3, idx / 3) * 0.3};
    return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(sl)})`}><Beast k="ram" x={0} y={0} s={lamb ? 0.62 : 0.86} c={WL[idx]} o={o} /></g>;
  });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9a52c" /><stop offset=".6" stopColor="#f7cf70" /><stop offset="1" stopColor="#fbe7b4" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8f86" /><stop offset="1" stopColor="#0f4f55" /></linearGradient>
          <clipPath id="br"><path d={`M0 1000V${deck(0)}` + Array.from({length: 49}, (_, i) => `L${i * 40} ${f1(deck(i * 40))}`).join('') + `V1000H1360V880A200 230 0 0 0 960 880A200 230 0 0 0 560 880V1000Z`} /></clipPath>
          <pattern id="gg" width="300" height="200" patternUnits="userSpaceOnUse">{Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 67) % 300} ${(i * 41) % 200}q${12 + (i % 4) * 6} ${(i % 5) - 2} ${28 + (i % 5) * 8} 0`} stroke={i % 2 ? '#fff' : '#3a2410'} strokeWidth={2} opacity={i % 2 ? 0.16 : 0.08} fill="none" />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <circle cx={1430} cy={270} r={118} fill="#fff6d8" /><circle cx={1430} cy={270} r={150 + 6 * wave(t, 1)} fill="#fff6d8" opacity={0.3} />
        {[0, 1, 2, 3].map((i) => { const x = ((i * 0.27 + t) % 1) * 2600 - 350; return <path key={i} transform={`translate(${x} ${110 + (i % 3) * 78}) scale(${1.2 - i * 0.14})`} d="M-190 24C-150 -6 -90 0 -70 -14C-30 -44 50 -36 70 -10C120 -20 170 0 196 24C120 34 -110 34 -190 24Z" fill="#fff3d2" opacity={0.85} />; })}
        <path d="M0 520C140 380 240 330 360 400C470 300 560 330 660 450C800 380 960 430 1060 470C1220 330 1330 330 1460 440C1580 370 1760 380 1920 500V800H0Z" fill="#d98a3a" /><path d="M0 600C200 480 420 500 600 580C860 500 1100 540 1300 590C1520 500 1740 520 1920 600V840H0Z" fill="#5f9c74" />
        {Array.from({length: 26}, (_, i) => { const x = i * 78 - 10, y = 590 + ((i * 37) % 40), s = 0.7 + (i % 4) * 0.16; return <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${wave(t, 1, i * 0.1) * 1.6})`}><path d="M0 0C-34 -20 -26 -110 0 -140C26 -110 34 -20 0 0Z" fill={i % 3 ? '#2f7360' : '#3f8a66'} /><path d="M0 -140C26 -110 34 -20 0 0Z" fill="#1f5a50" opacity={0.5} /></g>; })}
        <path d="M0 690C400 650 700 700 960 690S1600 660 1920 690V860H0Z" fill="#8fba6a" />
        {/* sungai */}
        <rect y={800} width={W} height={280} fill="url(#wt)" />
        <g opacity={0.5}>
          {/* pantulan jambatan: jalur mendatar beralun */}
          {Array.from({length: 28}, (_, j) => { const y = 1000 + j * 3; const w = wave(t, 3, j * 0.13) * (4 + j * 0.8); return <path key={j} d={`M${540 + w} ${y}H0M${1380 + w} ${y}H1920M${952 + w} ${y}h16`} stroke={j % 2 ? '#c4975e' : '#8a6238'} strokeWidth={3.2} />; })}</g>
        {Array.from({length: 34}, (_, i) => { const y = 830 + ((i * 53) % 240), x = ((i * 211) % 1920), l = 60 + (i % 5) * 34, s = wave(t, 2, i * 0.17) * 26; return <path key={i} d={`M${x + s} ${y}q${l * 0.25} -8 ${l * 0.5} 0t${l * 0.5} 0`} stroke={i % 3 ? '#8fd6c4' : '#ffe7a8'} strokeWidth={i % 3 ? 5 : 6} fill="none" strokeLinecap="round" opacity={0.6 + 0.35 * wave(t, 2, i * 0.29)} />; })}
        {Array.from({length: 22}, (_, i) => { const u = (t * 2 + i * 0.618) % 1, x = 600 + (i % 2) * 400 + ((i * 47) % 320), y = 840 + u * 240; return <path key={i} d={`M${x} ${f1(y)}q12 14 0 34`} stroke="#c9f0e2" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.65} />; })}
        {/* jambatan */}
        <g clipPath="url(#br)"><rect width={W} height={H} fill="#7a5530" />{ST.map((s, i) => { const y = deck(s.x + s.w / 2) + 26 + s.y; return <rect key={i} x={s.x} y={f1(y)} width={s.w} height={s.h} rx={7} fill={s.c} />; })}</g>
        {[560, 960].map((x0) => Array.from({length: 13}, (_, i) => { const a = Math.PI + ((i + 0.5) / 13) * Math.PI, cx = x0 + 200, r = (k: number, b: number) => `${f1(cx + Math.cos(b) * (200 + k))} ${f1(880 + Math.sin(b) * (230 + k))}`, d = Math.PI / 26 - 0.012; return <path key={x0 + '-' + i} d={`M${r(-2, a - d)}L${r(52, a - d)}L${r(52, a + d)}L${r(-2, a + d)}Z`} fill={i % 2 ? '#ecc98f' : '#d9ae70'} stroke="#7a5530" strokeWidth={3} />; }))}
        <path d="M900 860L960 830L1020 860L1040 1010H880Z" fill="#c4975e" /><path d="M960 830L1020 860L1040 1010H960Z" fill="#8a6238" />
        {/* tembok belakang, kawanan, tembok depan */}
        {flock}
        <path d={`M-10 ${deck(0) + 40}` + Array.from({length: 49}, (_, i) => `L${i * 40} ${f1(deck(i * 40) - 4)}`).join('') + `V${deck(W) + 40}` + Array.from({length: 49}, (_, i) => `L${W - i * 40} ${f1(deck(W - i * 40) + 30)}`).join('') + 'Z'} fill="#f3d79f" /><path d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${f1(deck(i * 40) + 30)}`).join('L')} stroke="#7a5530" strokeWidth={6} fill="none" />
        {/* tebing & buluh air */}
        <path d="M0 860C120 850 240 900 330 990C370 1040 380 1080 380 1080H0Z" fill="#3f8a56" /><path d="M1920 850C1800 850 1680 900 1590 990C1550 1040 1540 1080 1540 1080H1920Z" fill="#3f8a56" />
        {Array.from({length: 26}, (_, i) => { const x = i < 13 ? 20 + i * 27 : 1580 + (i - 13) * 27, y = 1090, h = 130 + ((i * 53) % 110), s = wave(t, 2, i * 0.07) * 12; return <g key={i}><path d={`M${x - 6} ${y}Q${x + s * 0.3} ${y - h * 0.6} ${x + s} ${y - h}Q${x + s * 0.4 + 8} ${y - h * 0.5} ${x + 7} ${y}Z`} fill={i % 2 ? '#1f5a50' : '#2f7360'} />{i % 4 === 0 && <rect x={x + s - 7} y={y - h - 34} width={13} height={46} rx={6} fill="#7a4a24" transform={`rotate(${s} ${x + s} ${y - h})`} />}</g>; })}
        {Array.from({length: 5}, (_, i) => { const u = (t + i * 0.2) % 1, x = -80 + u * 2080, y = 200 + i * 34 + Math.sin(u * TAU * 2 + i) * 24, f = wave(t, 12, i * 0.3) * 13; return <path key={i} d={`M${f1(x - 30)} ${f1(y - f)}Q${f1(x - 12)} ${f1(y - 10)} ${f1(x)} ${f1(y)}Q${f1(x + 12)} ${f1(y - 10)} ${f1(x + 30)} ${f1(y - f)}`} stroke="#5a3a1e" strokeWidth={6} fill="none" strokeLinecap="round" />; })}
        <rect width={W} height={H} fill="url(#gg)" />
      </svg>
    </AbsoluteFill>
  );
};
