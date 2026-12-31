import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Papan hitam: garis kapur melukis pertumbuhan anak biri-biri menjadi jantan dewasa, kemudian dilap bersih dan dilukis semula. */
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
const DUST = (() => { const r = mulberry32(4); return Array.from({length: 700}, () => ({x: r() * W, y: r() * H, s: 0.6 + r() * 1.5, o: r() * 0.35})); })();
const clamp = (x: number) => Math.max(0, Math.min(1, x));
/** Fasa lukis: mula lukis pada a, siap b, dilap pada c..d (0..1 loop). */
const draw = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const Chalk: React.FC<{d: string; k: number; c?: string; w?: number; m?: string}> = ({d, k, c = '#f4f4ea', w = 5, m}) => (k <= 0 ? null : <g transform={m} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength={100} stroke={c} strokeWidth={w} strokeDasharray={`${k * 100} 101`} opacity={0.88} /><path d={d} pathLength={100} stroke={c} strokeWidth={w * 1.7} strokeDasharray={`${k * 100} 101`} opacity={0.16} transform="translate(1.4 1)" /></g>);
const ST = [{x: 300, s: 0.72, a: 0.03, horn: 0, lamb: 1}, {x: 740, s: 1.12, a: 0.17, horn: 0.35, lamb: 0.4}, {x: 1330, s: 1.9, a: 0.33, horn: 1, lamb: 0}];
export const K029ChalkGrowth: React.FC = () => {
  const t = (useT() + 0.72) % 1, wipe = clamp((t - 0.86) / 0.11), wx = -260 + wipe * (W + 560), live = t < 0.985;
  const tips: Pt[] = [];
  const sheep = (q: (typeof ST)[0], i: number) => {
    const P = beast('ram', {h: 4 + wave(t, 4, i * 0.2) * 5, w: wave(t, 6, i * 0.3) * 0.3, e: wave(t, 4, i * 0.3)}), by = (n: string) => P.filter((p) => p.n === n), s = q.a;
    const seq: [string, number, number][] = [['body', 0, 0.075], ['neck', 0.04, 0.07], ['tail', 0.05, 0.08], ['far', 0.06, 0.1], ['leg', 0.06, 0.1], ['hoof', 0.09, 0.115], ['head', 0.085, 0.12], ['ear', 0.11, 0.13], ['horn', 0.12, 0.17], ['eye', 0.13, 0.14]];
    return <g key={i} transform={`translate(${q.x} 850) scale(${q.s})`}>
      {seq.flatMap(([n, a, b]) => by(n).map((p, j) => { const k = draw(t, s + a, s + b); if (n === 'horn' && q.horn === 0) return null; if (k > 0 && n === 'body') tips.push([0, 0]); return <g key={n + j}>{k > 0.6 && ['body', 'head', 'neck'].includes(n) && <path d={p.d} transform={p.m} fill={n === 'head' ? '#2b4a3c' : '#355a49'} opacity={(k - 0.6) * 2.5} />}<Chalk d={n === 'horn' && q.horn < 1 ? tube([[-8, -20], [-20, -44], [-40, -48]], [13, 9, 3]) : p.d} m={p.m} k={k} c={n === 'horn' ? '#ffd87a' : n === 'eye' ? '#fff' : n === 'far' ? '#a9beb0' : '#f4f4ea'} w={5 / q.s ** 0.6} /></g>; }))}
      {Array.from({length: 15}, (_, j) => { const a = j * 2.4, r = 18 + j * 5.4, x = -10 + Math.cos(a) * r, y = -156 + Math.sin(a) * r * 0.52; return <Chalk key={j} d={`M${f1(x - 10)} ${f1(y)}a11 11 0 1 1 14 8`} k={draw(t, s + 0.09 + j * 0.004, s + 0.105 + j * 0.004)} c="#cfe0d4" w={3.4 / q.s ** 0.5} />; })}
    </g>;
  };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bd" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#3f6b56" /><stop offset=".7" stopColor="#2e5344" /><stop offset="1" stopColor="#1c372d" /></radialGradient><clipPath id="wp"><rect x={wx} y={0} width={W * 2} height={H} /></clipPath><linearGradient id="fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c58d55" /><stop offset="1" stopColor="#7c4d28" /></linearGradient><linearGradient id="sm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8efe6" stopOpacity="0" /><stop offset="1" stopColor="#e8efe6" stopOpacity=".22" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bd)" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${(i * 331) % 1900 - 200} ${90 + (i * 173) % 860}q300 ${-60 + (i % 5) * 26} 640 ${(i % 3) * 20}`} stroke="#dfeadf" strokeWidth={60 + (i % 3) * 30} fill="none" opacity={0.035} strokeLinecap="round" />)}
        {DUST.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.s} fill="#eef3ea" opacity={d.o} />)}
        {live && <g clipPath="url(#wp)">
          <Chalk d="M90 858C500 846 1000 866 1830 852" k={draw(t, 0.0, 0.06)} w={6} />
          {Array.from({length: 38}, (_, i) => <Chalk key={i} d={`M${110 + i * 46} 856q${wave(t, 3, i * 0.1) * 4} -20 ${(i % 3) * 8 - 8 + wave(t, 3, i * 0.1) * 6} -${24 + (i % 4) * 9}`} k={draw(t, 0.02 + i * 0.012, 0.05 + i * 0.012)} c="#9fd7a4" w={4} />)}
          {ST.map(sheep)}
          {/* anak panah pertumbuhan */}
          {[[330, 600, 640, 520, 0.15], [770, 470, 1090, 360, 0.31]].map(([a, b, c, d, s], i) => <g key={i}><Chalk d={`M${a} ${b}Q${(a + c) / 2} ${b - 170} ${c} ${d}`} k={draw(t, s, s + 0.045)} c="#ff9fa8" w={7} /><Chalk d={`M${c - 40} ${d - 26}L${c} ${d}L${c - 10} ${d - 48}`} k={draw(t, s + 0.042, s + 0.06)} c="#ff9fa8" w={7} /></g>)}
          {/* pokok & matahari */}
          <Chalk d={'M' + Array.from({length: 40}, (_, i) => `${f1(1700 + Math.cos((i / 39) * TAU) * 62)} ${f1(230 + Math.sin((i / 39) * TAU) * 62)}`).join('L')} k={draw(t, 0.54, 0.58)} c="#ffd87a" w={7} />
          {Array.from({length: 12}, (_, i) => { const a = (i / 12) * TAU + t * 0.8, r = 84 + 5 * wave(t, 4, i / 6); return <Chalk key={i} d={`M${1700 + Math.cos(a) * r} ${230 + Math.sin(a) * r}L${1700 + Math.cos(a) * (r + 36)} ${230 + Math.sin(a) * (r + 36)}`} k={draw(t, 0.57 + i * 0.004, 0.59 + i * 0.004)} c="#ffd87a" w={7} />; })}
          {[[520, 0.6], [1000, 0.63]].map(([x, s], i) => <g key={i}>{[-28, 0, 28].map((a) => <Chalk key={a} d={`M${x} 852Q${x + a * 0.3} 810 ${x + a} ${784 + Math.abs(a) * 0.5}`} k={draw(t, s, s + 0.03)} c="#9fd7a4" w={5} />)}{[-28, 0, 28].map((a) => <Chalk key={a + 'f'} d={'M' + Array.from({length: 31}, (_, q) => { const an = (q / 30) * TAU, r = 13 * (0.7 + 0.4 * Math.cos(an * 5)); return `${f1((x as number) + a + Math.cos(an) * r)} ${f1(776 + Math.abs(a) * 0.5 + Math.sin(an) * r)}`; }).join('L')} k={draw(t, s + 0.025, s + 0.045)} c="#ffb7bd" w={4} />)}</g>)}
        </g>}
        {/* pemadam menyapu */}
        {wipe > 0 && wipe < 1 && <g><rect x={wx - 520} y={60} width={520} height={860} fill="url(#sm)" opacity={1 - wipe * 0.9} /><g transform={`translate(${wx} ${480 + Math.sin(wipe * TAU * 4) * 330}) rotate(${76 + Math.cos(wipe * TAU * 4) * 9})`}><rect x={-150} y={-52} width={300} height={104} rx={14} fill="#1a2b24" opacity={0.4} transform="translate(12 16)" /><rect x={-150} y={-52} width={300} height={104} rx={14} fill="#d9a066" /><rect x={-150} y={8} width={300} height={44} rx={10} fill="#3c4a63" /><rect x={-138} y={-42} width={276} height={16} rx={8} fill="#f3cb95" /></g>{Array.from({length: 26}, (_, i) => <circle key={i} cx={wx - 60 - ((i * 53) % 260)} cy={120 + ((i * 157) % 800) + wipe * 90} r={2 + (i % 4)} fill="#f4f4ea" opacity={0.4} />)}</g>}
        <rect y={1010} width={W} height={70} fill="url(#fr)" /><rect y={1010} width={W} height={8} fill="#eebf88" />
        {[['#f4f4ea', 300], ['#ffd87a', 440], ['#ff9fa8', 1500], ['#9fd7a4', 1620]].map(([c, x], i) => <g key={i} transform={`translate(${x} ${1004}) rotate(${i % 2 ? 2 : -2})`}><rect width={100} height={20} rx={9} fill={c as string} /><rect y={12} width={100} height={8} rx={4} fill="#000" opacity={0.16} /></g>)}
        <rect width={W} height={14} fill="url(#fr)" />
      </svg>
    </AbsoluteFill>
  );
};
