import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kain batik soga: dua kambing bertentangan antara sulur yang memanjang dan bergulung; titik lilin menyala berderet. */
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
const SOGA = '#7a3e1c', CR = '#f6e6c4', IN = '#1d2b52', GD = '#d99a3e', DK = '#3b1d10';
/** Sulur berpilin: tangkai + daun, tumbuh g 0..1. */
const Sulur: React.FC<{p: Pt[]; w: number; t: number; ph: number; g: number}> = ({p, w, t, ph, g}) => {
  const n = p.length - 1, at = (u: number): Pt => { const f = Math.min(n - 1e-3, u * n), i = Math.floor(f), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  const q = Array.from({length: 46}, (_, i) => at((i / 45) * g)), e = q[45], a0 = Math.atan2(e[1] - q[43][1], e[0] - q[43][0]);
  const curl = Array.from({length: 22}, (_, i): Pt => { const k = i / 21, r = 44 * (1 - k * 0.86), a = a0 - Math.PI / 2 + k * 8.4 + 0.25 * wave(t, 2, ph); return [e[0] + Math.cos(a0 + Math.PI / 2) * 44 + Math.cos(a) * r, e[1] + Math.sin(a0 + Math.PI / 2) * 44 + Math.sin(a) * r]; });
  return <g><path d={curve(q, false)} stroke={CR} strokeWidth={w + 7} fill="none" /><path d={curve(q, false)} stroke={IN} strokeWidth={w} fill="none" /><path d={curve(curl, false)} stroke={CR} strokeWidth={w * 0.8 + 7} fill="none" strokeLinecap="round" /><path d={curve(curl, false)} stroke={IN} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" />
    {Array.from({length: 9}, (_, i) => { const u = 0.08 + i * 0.105; if (u > g) return null; const s = Math.min(1, (g - u) * 7), [x, y] = at(u), [x2, y2] = at(Math.min(1, u + 0.01)), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + (i % 2 ? 58 : -58) + wave(t, 2, ph + i * 0.09) * 6; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(s * 10)}) scale(.1)`}><path d="M0 0C24 -34 70 -34 98 0C70 26 24 28 0 0Z" fill={i % 3 ? GD : IN} stroke={CR} strokeWidth={6} /><path d="M10 0H78M28 -2L42 -16M48 -2L62 -14M28 2L42 14M48 2L62 12" stroke={CR} strokeWidth={3.6} /></g>; })}
  </g>;
};
const V = (pts: Pt[]) => pts;
const S1 = V([[960, 1000], [900, 900], [820, 850], [720, 860], [610, 940], [480, 960], [330, 900], [230, 780], [210, 640], [230, 520], [270, 430]]);
const S2 = V([[960, 1000], [940, 820], [880, 700], [900, 560], [830, 440], [700, 390], [560, 350], [430, 290], [330, 230], [230, 190]]);
export const K028BatikKambing: React.FC = () => {
  const t = useT(), g = 0.8 + 0.2 * wave(t, 1, -0.25), g2 = 0.84 + 0.16 * wave(t, 1, 0.15), P = beast('goat', {h: -8 + wave(t, 2) * 5, w: wave(t, 2, 0.2), e: wave(t, 3), j: 0.4});
  const body = P.find((p) => p.n === 'body')!.d;
  const fl = (x: number, y: number, r: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${(k % 2 ? 1 : -1) * t * 90})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d={`M0 0C${r * 0.36} ${-r * 0.3} ${r * 0.34} ${-r * 0.86} 0 ${-r}C${-r * 0.34} ${-r * 0.86} ${-r * 0.36} ${-r * 0.3} 0 0Z`} fill={i % 2 ? GD : SOGA} stroke={CR} strokeWidth={5} />)}<circle r={r * 0.27} fill={IN} stroke={CR} strokeWidth={5} /><circle r={r * 0.1} fill={CR} /></g>;
  const Half = () => (
    <g>
      <Sulur p={S1} w={13} t={t} ph={0.1} g={g} /><Sulur p={S2} w={13} t={t} ph={0.6} g={g2} />
      <g transform="translate(600 868) scale(1.4)">
        {P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill="none" stroke={CR} strokeWidth={11} strokeLinejoin="round" />)}
        {P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={({far: DK, farhoof: DK, hoof: DK, leg: SOGA, horn: GD, eye: CR, beard: GD, mark: DK, ear: GD, tail: GD} as Record<string, string>)[p.n] ?? '#9a5224'} stroke={p.n === 'body' || p.n === 'neck' || p.n === 'eye' ? 'none' : CR} strokeWidth={2.6} />)}
        <g clipPath="url(#bk)">{Array.from({length: 7}, (_, j) => Array.from({length: 13}, (_, i) => { const x = -122 + i * 20 + (j % 2) * 10, y = -190 + j * 15; return <g key={i + '-' + j}><path d={`M${x} ${y - 7}Q${x + 5} ${y} ${x} ${y + 7}Q${x - 5} ${y} ${x} ${y - 7}Z`} fill={CR} opacity={0.55 + 0.45 * wave(t, 2, -(i + j) / 13)} />{j % 2 === 0 && <circle cx={x + 10} cy={y} r={2} fill={GD} />}</g>; }))}</g>
        <path d={curve([[82, -168], [104, -196], [126, -236]], false)} stroke={CR} strokeWidth={4} strokeDasharray="1 9" strokeLinecap="round" fill="none" />
      </g>
      {fl(150, 420, 62, 1)}{fl(740, 460, 0.1, 2)}{fl(250, 620, 0.1, 3)}
    </g>
  );
  const dots = (x0: number, y0: number, x1: number, y1: number, n: number, o: number) => Array.from({length: n}, (_, i) => { const u = i / n, l = Math.max(0, wave(t, 2, -u * 3 + o)) ** 3; return <circle key={i} cx={x0 + (x1 - x0) * u} cy={y0 + (y1 - y0) * u} r={5 + l * 3.6} fill={l > 0.3 ? '#fff6dc' : CR} />; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="bk"><path d={body} /></clipPath>
          <pattern id="isen" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#a65c28" /><circle cx={11} cy={11} r={3} fill="#e8bf84" opacity={0.7} /><circle cx={33} cy={33} r={3} fill="#e8bf84" opacity={0.7} /><path d="M28 6q8 5 0 10M6 28q8 5 0 10" stroke="#7a3e1c" strokeWidth={3} fill="none" opacity={0.7} /></pattern>
          <pattern id="crk" width="420" height="420" patternUnits="userSpaceOnUse">{Array.from({length: 26}, (_, i) => <path key={i} d={`M${(i * 97) % 420} ${(i * 151) % 420}l${((i * 31) % 40) - 20} ${12 + (i % 5) * 6}l${((i * 17) % 30) - 15} ${10 + (i % 4) * 6}`} stroke={DK} strokeWidth={1.6} fill="none" opacity={0.28} />)}</pattern>
          <pattern id="tmp" width="110" height="96" patternUnits="userSpaceOnUse"><path d="M0 96L55 0L110 96Z" fill={IN} stroke={CR} strokeWidth={5} /><path d="M26 84L55 32L84 84Z" fill={GD} stroke={CR} strokeWidth={4} /><circle cx={55} cy={66} r={7} fill={CR} /></pattern>
          <radialGradient id="mid"><stop offset="0" stopColor="#a65c28" /><stop offset=".6" stopColor="#a65c28" stopOpacity=".8" /><stop offset="1" stopColor="#a65c28" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#isen)" />
        <Half /><g transform={`translate(${W} 0) scale(-1 1)`}><Half /></g>
        {/* medalion tengah kosong untuk teks */}
        <ellipse cx={960} cy={258} rx={320} ry={136} fill={CR} /><ellipse cx={960} cy={258} rx={306} ry={122} fill={IN} /><ellipse cx={960} cy={258} rx={280} ry={98} fill="none" stroke={GD} strokeWidth={4} />{Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU, l = Math.max(0, wave(t, 2, -i / 48)) ** 3; return <circle key={i} cx={960 + Math.cos(a) * 293} cy={258 + Math.sin(a) * 110} r={4 + l * 4} fill={CR} />; })}
        {fl(960, 960, 92, 5)}
        {[0, 1].map((k) => <g key={k} transform={k ? `translate(0 ${H}) scale(1 -1)` : undefined}><rect width={W} height={84} fill={DK} /><rect x={-1920} width={W * 3} height={96} fill="url(#tmp)" transform={`translate(${-((t * 2) % 1) * 110} -12)`} /><rect y={80} width={W} height={10} fill={CR} />{dots(10, 104, W + 10, 104, 64, k * 0.4)}</g>)}
        <rect width={W} height={H} fill="url(#crk)" />
      </svg>
    </AbsoluteFill>
  );
};
