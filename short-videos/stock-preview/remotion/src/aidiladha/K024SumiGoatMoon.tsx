import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sumi-e: kambing memakan daun buluh di bawah bulan penuh; sapuan berus kering, kabus hanyut. */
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
const brush = (p: Pt[], w: number, seed: number, dry = 5) => { const r = mulberry32(seed); return Array.from({length: dry}, (_, i) => { const o = (i / (dry - 1) - 0.5) * w; return {d: curve(p.map(([x, y], k): Pt => [x + o * 0.5 + (r() - 0.5) * 3, y + o * (k / p.length > 0.8 ? 0.4 : 0.9) + (r() - 0.5) * 3]), false), w: (w / dry) * (1 + r() * 0.8), o: 0.35 + r() * 0.5}; }); };
const Leaf: React.FC<{x: number; y: number; a: number; l: number; o: number}> = ({x, y, a, l, o}) => <path transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})`} d={`M0 0C${l * 0.24} ${-l * 0.13} ${l * 0.7} ${-l * 0.09} ${l} 0C${l * 0.66} ${l * 0.06} ${l * 0.24} ${l * 0.08} 0 0Z`} fill="#17191c" opacity={o} />;
const HAIR = (() => { const r = mulberry32(9); return Array.from({length: 260}, () => ({x: -112 + r() * 210, y: -190 + r() * 84, l: 12 + r() * 20, o: 0.12 + r() * 0.5, p: r()})); })();
export const K024SumiGoatMoon: React.FC = () => {
  const t = useT(), sw = wave(t, 1), GP = beast('goat', {h: -16 + wave(t, 2) * 3, j: 0.5 + 0.5 * wave(t, 10), w: wave(t, 3), e: wave(t, 2, 0.2)});
  const stalk = (x: number, lean: number, k: number, o: number, w: number, ph: number) => { const top = -60, seg = 7; const at = (u: number): Pt => [x + lean * u * u + (sw * 20 + wave(t, 2, ph) * 7) * u * u * k, 1100 + (top - 1100) * u]; return <g key={x} opacity={o}>{Array.from({length: seg}, (_, i) => { const [a, b] = at(i / seg + 0.006), [c, d] = at((i + 1) / seg - 0.006); return <g key={i}><path d={`M${f1(a)} ${f1(b)}L${f1(c)} ${f1(d)}`} stroke="#22262a" strokeWidth={w} /><path d={`M${f1(a - w * 0.22)} ${f1(b)}L${f1(c - w * 0.22)} ${f1(d)}`} stroke="#8d9396" strokeWidth={w * 0.3} opacity={0.8} /><path d={`M${f1(c - w * 0.7)} ${f1(d)}q${w * 0.7} 5 ${w * 1.4} 0`} stroke="#0f1012" strokeWidth={5} fill="none" /></g>; })}
    {Array.from({length: 7}, (_, i) => { const u = 0.36 + i * 0.095, [a, b] = at(u), s = i % 2 ? 1 : -1; const bx = a + s * (90 + i * 6), by = b - 34 + sw * 8; return <g key={i}><path d={`M${f1(a)} ${f1(b)}Q${f1(a + s * 40)} ${f1(b - 40)} ${f1(bx)} ${f1(by)}`} stroke="#22262a" strokeWidth={4} fill="none" />{[20, 52, 84, 118, -8].map((q, j) => <Leaf key={j} x={bx - s * j * 11} y={by} a={(s > 0 ? q : 180 - q) + wave(t, 2, ph + i * 0.1 + j * 0.06) * 6} l={118 - j * 10} o={0.55 + (j % 3) * 0.17} />)}</g>; })}</g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pp" cx=".45" cy=".35" r=".95"><stop offset="0" stopColor="#f6f1e4" /><stop offset=".7" stopColor="#e8e0cd" /><stop offset="1" stopColor="#cfc5ad" /></radialGradient>
          <radialGradient id="mn"><stop offset=".45" stopColor="#8f9698" stopOpacity="0" /><stop offset=".47" stopColor="#7d8587" stopOpacity=".62" /><stop offset="1" stopColor="#8f9698" stopOpacity="0" /></radialGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d5559" stopOpacity=".7" /><stop offset="1" stopColor="#4d5559" stopOpacity="0" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2e31" stopOpacity=".85" /><stop offset=".5" stopColor="#4d5559" stopOpacity=".4" /><stop offset="1" stopColor="#4d5559" stopOpacity=".1" /></linearGradient>
          <radialGradient id="mi"><stop offset="0" stopColor="#f6f1e4" stopOpacity=".95" /><stop offset="1" stopColor="#f6f1e4" stopOpacity="0" /></radialGradient><clipPath id="bd"><path d={GP.find((p) => p.n === 'body')!.d} /></clipPath>
          <pattern id="fb" width="260" height="260" patternUnits="userSpaceOnUse">{Array.from({length: 90}, (_, i) => <path key={i} d={`M${(i * 89) % 260} ${(i * 157) % 260}q${(i % 13) - 6} ${(i % 5) - 2} ${((i * 7) % 26) - 13} ${(i % 9) - 4}`} stroke="#8a7a55" strokeWidth={0.9} fill="none" opacity={0.2} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pp)" />
        <circle cx={820} cy={330} r={430 + 6 * wave(t, 1)} fill="url(#mn)" /><circle cx={820} cy={330} r={198} fill="#fbf7ec" />
        <path d="M0 700C140 560 220 470 330 500C420 420 520 520 640 620C760 560 860 620 980 700C1150 640 1300 520 1420 560C1560 470 1700 560 1920 680V940H0Z" fill="url(#mt)" opacity={0.55} />
        <path d="M0 800C240 700 420 640 620 740C860 700 1080 760 1260 800S1700 700 1920 780V1000H0Z" fill="url(#mt)" opacity={0.6} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(((i * 0.27 + t) % 1) * 2900) - 500} cy={720 + (i % 2) * 90} rx={480} ry={72} fill="url(#mi)" opacity={0.85} />)}
        {stalk(1690, -120, 0.6, 0.28, 24, 0.3)}{stalk(1850, -190, 0.8, 0.4, 28, 0.6)}
        {/* cerun */}
        <path d="M520 1100C640 960 820 926 1000 924C1240 916 1480 908 1940 880V1100Z" fill="url(#gd)" />
        {brush([[560, 1010], [760, 934], [1000, 916], [1300, 908], [1940, 872]], 26, 4, 7).map((b, i) => <path key={i} d={b.d} stroke="#17191c" strokeWidth={b.w} fill="none" opacity={b.o} strokeLinecap="round" />)}
        {/* kambing */}
        <g transform="translate(1130 922) scale(2.02)">
          {GP.map((p, i) => { const body = p.n === 'body' || p.n === 'neck'; const f: Record<string, string> = {far: '#7d8587', leg: '#4d5559', hoof: '#0f1012', farhoof: '#4d5559', tail: '#22262a', head: '#e9e2d0', mark: '#22262a', jaw: '#d8d0bb', ear: '#22262a', horn: '#17191c', eye: '#0f1012', beard: '#f6f1e4'}; return <g key={i} transform={p.m}><path d={p.d} fill={body ? '#f3eddd' : f[p.n]} opacity={p.n === 'far' ? 0.75 : 1} />{!['far', 'farhoof', 'eye', 'mark', 'horn'].includes(p.n) && <path d={p.d} fill="none" stroke="#17191c" strokeWidth={p.n === 'body' ? 3.6 : 2.2} opacity={0.82} strokeLinecap="round" strokeDasharray={p.n === 'body' ? '120 5 60 3' : undefined} />}</g>; })}
          <path d={GP.find((p) => p.n === 'neck')!.d} fill="#f3eddd" transform="translate(-2 2)" />
          <g clipPath="url(#bd)"><ellipse cx={-90} cy={-128} rx={70} ry={52} fill="#22262a" opacity={0.75} /><ellipse cx={-60} cy={-112} rx={80} ry={40} fill="#4d5559" opacity={0.35} /><ellipse cx={30} cy={-98} rx={90} ry={16} fill="#4d5559" opacity={0.4} /></g>
          {HAIR.map((h, i) => <path key={i} d={`M${f1(h.x)} ${f1(h.y)}q${f1(-3 + wave(t, 2, h.p * 0.2) * 2)} ${f1(h.l * 0.6)} ${f1(-h.l * 0.45)} ${f1(h.l)}`} stroke="#17191c" strokeWidth={1.3} fill="none" opacity={h.o} />)}
          {Array.from({length: 26}, (_, i) => <path key={i} d={`M${f1(84 + (i % 13) * 3.6)} ${f1(-176 - (i % 13) * 6 + (i > 12 ? 24 : 0))}q-4 12 ${f1(-9 + wave(t, 2, i * 0.03) * 3)} 25`} stroke="#17191c" strokeWidth={1.5} fill="none" opacity={0.55} />)}
        </g>
        {stalk(1600, 70, 1, 0.94, 36, 0)}{stalk(1735, 40, 1, 0.8, 30, 0.45)}
        {/* pucuk yang dimakan */}
        <g transform={`translate(${1428 + wave(t, 10) * 3} ${402 + wave(t, 2) * 7})`}><path d="M215 -90Q90 -40 -6 26" stroke="#22262a" strokeWidth={5} fill="none" />{[150, 176, 200, 128].map((a, i) => <Leaf key={i} x={8 + i * 22} y={16 - i * 14} a={a + wave(t, 5, i * 0.1) * 5} l={100 - i * 8} o={0.9} />)}</g>
        {Array.from({length: 46}, (_, i) => { const x = 700 + i * 27, h = 30 + ((i * 31) % 46), s = wave(t, 2, i / 20) * 8; return <path key={i} d={`M${x} ${934 - (i / 46) * 30}q${s * 0.3} ${-h * 0.6} ${s + 8} ${-h}`} stroke="#17191c" strokeWidth={2 + (i % 3)} fill="none" opacity={0.4 + (i % 4) * 0.14} strokeLinecap="round" />; })}
        {Array.from({length: 9}, (_, i) => { const u = (t + i * 0.618) % 1; return <Leaf key={i} x={1500 - u * 1300 + (i % 4) * 90} y={120 + ((i * 97) % 500) + u * 380 + Math.sin(u * TAU * 2 + i) * 30} a={u * 500 + i * 40} l={64} o={Math.sin(Math.PI * u) * 0.7} />; })}
        {[[130, 120, 9], [170, 170, 5], [90, 190, 4], [330, 930, 7], [380, 970, 4], [250, 1000, 11]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#22262a" opacity={0.35} />)}
        <g transform="translate(150 850) rotate(-3)"><rect width={78} height={78} rx={8} fill="#b8382a" /><path d="M39 12C58 24 62 44 39 66C16 44 20 24 39 12Z" fill="none" stroke="#f6f1e4" strokeWidth={5} /><circle cx={39} cy={40} r={8} fill="#f6f1e4" /></g>
        <rect width={W} height={H} fill="url(#fb)" />
      </svg>
    </AbsoluteFill>
  );
};
