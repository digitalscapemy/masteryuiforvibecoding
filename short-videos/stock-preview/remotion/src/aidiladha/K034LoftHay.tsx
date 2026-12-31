import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bangsal batu gelap satu titik perspektif: cahaya dari lubang loteng, jerami jatuh ke palung, biri-biri menunggu. */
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
const V = {x: 1120, y: 470};
const st = (() => { const r = mulberry32(3); return Array.from({length: 230}, () => ({u: r(), v: r(), side: r() > 0.5 ? 1 : -1, w: 0.02 + r() * 0.03, k: r()})); })();
const HAY = (() => { const r = mulberry32(13); return Array.from({length: 520}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q, y: Math.sin(a) * q, a: r() * 180, l: 22 + r() * 44, c: r()}; }).sort((a, b) => a.y - b.y); })();
export const K034LoftHay: React.FC = () => {
  const t = useT(), g = 0.94 + 0.06 * wave(t, 2);
  const lit = (o: number) => ({body: `rgb(${[232, 196, 138].map((c) => Math.round(c * o)).join(',')})`, leg: '#4a2c18', far: '#1e110a', hoof: '#120a06', head: '#6b4226', mark: '#3a2012', jaw: '#4a2c18', ear: '#83542f', horn: '#d9a860', eye: '#0a0503', tail: '#b98a54'});
  const persp = (d: number, x: number, y: number): Pt => { const k = 1 / (1 + d); return [V.x + x * k, V.y + y * k]; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="rm" gradientUnits="userSpaceOnUse" cx={1160} cy={760} r={1100}><stop offset="0" stopColor="#7a4a22" /><stop offset=".4" stopColor="#3d2412" /><stop offset="1" stopColor="#0d0705" /></radialGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6a8" stopOpacity=".95" /><stop offset=".55" stopColor="#ffc868" stopOpacity=".42" /><stop offset="1" stopColor="#ffb848" stopOpacity=".12" /></linearGradient>
          <radialGradient id="pl"><stop offset="0" stopColor="#ffd98a" stopOpacity=".95" /><stop offset=".55" stopColor="#e09a3c" stopOpacity=".5" /><stop offset="1" stopColor="#e09a3c" stopOpacity="0" /></radialGradient>
          <radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={1160} cy={640} r={1150}><stop offset=".35" stopColor="#050302" stopOpacity="0" /><stop offset="1" stopColor="#050302" stopOpacity=".93" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#0a0503" stopOpacity=".8" /><stop offset="1" stopColor="#0a0503" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#rm)" />
        {/* dinding hujung + pintu cahaya biru */}
        <rect x={V.x - 230} y={V.y - 190} width={460} height={340} fill="#2a180d" /><path d={`M${V.x - 66} ${V.y + 150}V${V.y - 30}A66 66 0 0 1 ${V.x + 66} ${V.y - 30}V${V.y + 150}Z`} fill="#8fb4bd" opacity={0.55 + 0.05 * wave(t, 1)} />
        {/* dinding batu sisi */}
        {st.map((s, i) => { const d0 = s.u * 3.4, d1 = d0 + 0.16 + s.w * 4, y0 = -760 + Math.floor(s.v * 12) * 112, X = s.side * 1240; const a = persp(d0, X, y0), b = persp(d1, X, y0), c = persp(d1, X, y0 + 102), e = persp(d0, X, y0 + 102), m = Math.max(0.12, 0.75 - Math.abs(d0 - 0.9) * 0.45) * (0.75 + s.k * 0.4); return <path key={i} d={`M${a.map(f1).join(' ')}L${b.map(f1).join(' ')}L${c.map(f1).join(' ')}L${e.map(f1).join(' ')}Z`} fill={`rgb(${[126, 80, 44].map((q) => Math.round(q * m)).join(',')})`} stroke="#120a06" strokeWidth={5} strokeLinejoin="round" />; })}
        {/* rasuk siling & lantai loteng */}
        {[2.9, 2.2, 1.6, 1.05, 0.6, 0.2].map((d, i) => { const a = persp(d, -1240, -560), b = persp(d, 1240, -560), h = 74 / (1 + d); return <g key={i}><rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={h} fill={['#2a180d', '#352010', '#442912', '#4f3016', '#33200f', '#1a0f08'][i]} /><rect x={a[0]} y={a[1] + h - 5} width={b[0] - a[0]} height={5} fill="#c98a42" opacity={[0.2, 0.35, 0.6, 0.75, 0.35, 0.1][i]} /></g>; })}
        {[-900, 900].map((x) => { const a = persp(0.75, x, 640), b = persp(0.75, x, -600); return <g key={x}><rect x={a[0] - 26} y={b[1]} width={52} height={a[1] - b[1]} fill="#4a2c15" /><rect x={x < 0 ? a[0] + 18 : a[0] - 26} y={b[1]} width={8} height={a[1] - b[1]} fill="#e0a050" opacity={0.7} /></g>; })}
        {/* lubang loteng & pancaran */}
        <path d={`M960 90L1330 90L1380 190L920 190Z`} fill="#ffeab8" /><path d="M960 90L1330 90L1380 190L920 190Z" fill="none" stroke="#7a4a1e" strokeWidth={18} />
        <path d={`M930 186H1370L${1640 + wave(t, 1) * 14} 990H${660 - wave(t, 1) * 14}Z`} fill="url(#bm)" opacity={0.5 * g} /><path d={`M1010 186H1290L1450 960H850Z`} fill="url(#bm)" opacity={0.45 * g} />
        <ellipse cx={1150} cy={900} rx={640 * g} ry={170} fill="url(#pl)" opacity={0.85} />
        {/* takal & tali */}
        <g transform="translate(1440 170)"><path d="M0 -180V-34" stroke="#1a0f08" strokeWidth={9} /><circle r={42} fill="#3a2212" stroke="#c98a42" strokeWidth={6} /><g transform={`rotate(${t * 720})`}>{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-34 0H34" stroke="#c98a42" strokeWidth={6} />)}</g><circle r={9} fill="#ffdf9a" /><path d="M-41 4V560M41 4V700" stroke="#a87a44" strokeWidth={7} strokeDasharray="13 4" strokeDashoffset={-t * 17 * 14} /></g>
        {/* palung */}
        <ellipse cx={1150} cy={958} rx={420} ry={40} fill="url(#sh)" />
        {HAY.map((h, i) => { const x = 1150 + h.x * 300, y = 806 + h.y * 54 - (1 - h.x * h.x) * 92, a = ((h.a + wave(t, 2, h.c) * 2) * Math.PI) / 180; return <path key={i} d={`M${f1(x)} ${f1(y)}l${f1(Math.cos(a) * h.l)} ${f1(Math.sin(a) * h.l * 0.5)}`} stroke={h.c > 0.7 ? '#fff0b8' : h.c > 0.4 ? '#f6c65c' : h.c > 0.18 ? '#c98f34' : '#7a4f1c'} strokeWidth={5.5} strokeLinecap="round" />; })}
        {/* jerami jatuh */}
        {Array.from({length: 74}, (_, i) => { const u = (t * (2 + (i % 2)) + i * 0.618) % 1, x = 1010 + ((i * 61) % 280) + Math.sin(u * 6 + i) * 34, y = 150 + u * 600, a = u * 7 + i; return <path key={i} d={`M${f1(x)} ${f1(y)}l${f1(Math.cos(a) * 40)} ${f1(Math.sin(a) * 26)}`} stroke={i % 3 ? '#ffe08a' : '#fff6d2'} strokeWidth={5} strokeLinecap="round" opacity={Math.min(1, u * 9, (1 - u) * 9)} />; })}
        <Beast k="ram" x={700} y={930} s={1.45} c={lit(1.06)} o={{h: 14 + wave(t, 2) * 9, j: 0.5 + 0.5 * wave(t, 10), e: wave(t, 3), w: wave(t, 2) * 0.2}} />
        <Beast k="ram" x={1610} y={936} s={1.5} flip c={lit(1)} o={{h: 14 + wave(t, 2, 0.5) * 9, j: 0.5 + 0.5 * wave(t, 10, 0.4), e: wave(t, 3, 0.5), w: wave(t, 3) * 0.2}} />
        <path d="M820 846H1480L1420 966H880Z" fill="#5a3518" /><path d="M820 846H1480L1472 866H828Z" fill="#f0b45a" /><path d="M850 906H1452" stroke="#2a180d" strokeWidth={6} />{[930, 1150, 1370].map((x) => <rect key={x} x={x - 12} y={850} width={24} height={134} fill="#3d2412" />)}
        <Beast k="ram" x={1175} y={1052} s={1.02} c={lit(0.72)} o={{h: -26 + wave(t, 2, 0.2) * 5, e: wave(t, 4), w: wave(t, 8) * 0.3}} />
        {Array.from({length: 90}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={760 + ((i * 113) % 800) + Math.sin(u * TAU + i) * 30} cy={200 + ((i * 197) % 740) - u * 70} r={1.3 + (i % 4) * 0.8} fill="#ffeab0" opacity={Math.sin(Math.PI * u) * 0.75} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
