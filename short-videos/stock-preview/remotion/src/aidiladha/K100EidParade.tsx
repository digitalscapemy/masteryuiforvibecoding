import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache naif: unta, lembu dan kambing berhias bunga berarak waktu fajar di depan bandar berkubah; bunting dan konfeti. */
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
const V = 1920; // jarak skrol tanah setiap gelung
const GR = (() => { const r = mulberry32(5); return Array.from({length: 150}, () => [r() * V, 905 + r() * 170, 14 + r() * 34, Math.floor(r() * 4)]); })();
const CITY = [[0, 1, 120, 150, 0], [150, 0, 90, 210, 1], [270, 1, 170, 190, 2], [470, 2, 34, 320, 0], [540, 1, 210, 230, 1], [780, 2, 34, 350, 2], [850, 1, 140, 170, 0], [1010, 0, 110, 200, 2], [1140, 1, 190, 210, 1], [1360, 2, 34, 300, 0], [1430, 0, 100, 160, 1], [1560, 1, 150, 190, 2], [1740, 2, 34, 330, 1], [1800, 0, 110, 180, 0]];
const PAL = ['#ffd45c', '#ff7a5c', '#fff3dc', '#5fd0c4', '#ff9fc0'];
const Flower: React.FC<{x: number; y: number; r: number; c: string; m?: string}> = ({x, y, r, c, m = '#ffd45c'}) => <g transform={`translate(${f1(x)} ${f1(y)})`}>{Array.from({length: 6}, (_, i) => <circle key={i} cx={f1(Math.cos((i / 6) * TAU) * r * 0.62)} cy={f1(Math.sin((i / 6) * TAU) * r * 0.62)} r={f1(r * 0.46)} fill={c} />)}<circle r={f1(r * 0.4)} fill={m} /></g>;
export const K100EidParade: React.FC = () => {
  const t = useT();
  const city = (off: number, sp: number, y: number, s: number, cs: string[], win: string) => [0, 1].map((q) => <g key={q} transform={`translate(${f1((q - ((t * sp + off) % 1)) * V)} ${y})`}>{CITY.map(([x, k, w, h, c], i) => { const f = cs[c], H2 = h * s; return <g key={i} transform={`translate(${x} 0)`} fill={f}>{k === 2 ? <><rect y={-H2} width={w} height={H2 + 80} /><rect x={-9} y={-H2 * 0.76} width={w + 18} height={13} /><path d={`M-5 ${-H2}C-8 ${-H2 - 34} ${w / 2 - 4} ${-H2 - 40} ${w / 2} ${-H2 - 74}C${w / 2 + 4} ${-H2 - 40} ${w + 8} ${-H2 - 34} ${w + 5} ${-H2}Z`} /></> : <><rect y={-H2 * 0.62} width={w} height={H2 * 0.62 + 80} />{k === 1 && <path d={`M${w * 0.08} ${-H2 * 0.61}C${-w * 0.06} ${-H2 * 0.95} ${w * 0.4} ${-H2 * 1.06} ${w / 2} ${-H2 * 1.3}C${w * 0.6} ${-H2 * 1.06} ${w * 1.06} ${-H2 * 0.95} ${w * 0.92} ${-H2 * 0.61}Z`} />}{k === 0 && [0, 1, 2, 3].map((j) => <rect key={j} x={(j * w) / 4 + 3} y={-H2 * 0.62 - 14} width={w / 6} height={16} />)}{Array.from({length: Math.floor(w / 44)}, (_, j) => <path key={j} d={`M${22 + j * 44 - 8} ${-H2 * 0.2}V${-H2 * 0.38}Q${22 + j * 44} ${-H2 * 0.38 - 13} ${22 + j * 44 + 8} ${-H2 * 0.38}V${-H2 * 0.2}Z`} fill={win} opacity={(0.7 + 0.3 * wave(t, 2, i * 0.3 + j * 0.2)).toFixed(3)} />)}</>}</g>; })}</g>);
  const bunting = (y: number, sag: number, n: number, p: number, o: number) => { const q = (u: number): Pt => [u * 2040 - 60, y + sag * Math.pow(Math.sin(Math.PI * ((u * 3) % 1)), 1) + wave(t, 1, p) * 5]; return <g><path d={'M' + Array.from({length: 61}, (_, i) => q(i / 60).map(f1).join(' ')).join('L')} stroke="#4a2360" strokeWidth={5} fill="none" />{Array.from({length: n}, (_, i) => { const [x, yy] = q((i + 0.5) / n), w = wave(t, 3, -i * 0.09 + p) * 13; return <path key={i} d={`M${f1(x - 25)} ${f1(yy)}H${f1(x + 25)}Q${f1(x + 16 + w * 0.5)} ${f1(yy + 32)} ${f1(x + w)} ${f1(yy + 62)}Q${f1(x - 14 + w * 0.5)} ${f1(yy + 32)} ${f1(x - 25)} ${f1(yy)}Z`} fill={PAL[(i + o) % 5]} />; })}</g>; };
  const animal = (k: 'camel' | 'cow' | 'goat', x: number, s: number, c: Record<string, string>, g0: number, extra: (P: Part[]) => React.ReactNode) => { const n = k === 'goat' ? 10 : 8, P = beast(k, {g: t * n + g0, h: wave(t, n, g0) * 2.6, w: wave(t, 4, g0) * 0.8, e: wave(t, 4, g0 + 0.2), amp: 0.92}), b = Math.abs(wave(t, n, g0 + 0.12)) * -5; return <g transform={`translate(${x} ${f1(935 + b * 0.4)}) scale(${s})`}><ellipse cy={6} rx={k === 'goat' ? 130 : 200} ry={13} fill="#3a1a52" opacity={0.4} />{P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={c[p.n] ?? c.body} />)}{extra(P)}</g>; };
  const hm = (P: Part[]) => P.find((p) => p.n === 'head')!.m;
  const tas = (xs: number[], y: (x: number) => number, l: number) => xs.map((x, i) => <g key={x}><path d={`M${x} ${f1(y(x))}l${f1(wave(t, 8, i * 0.12) * 6)} ${l}`} stroke={PAL[i % 5]} strokeWidth={8} strokeLinecap="round" /><circle cx={x} cy={y(x)} r={5} fill="#fff3dc" /></g>);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2a7a" /><stop offset=".4" stopColor="#a04a8c" /><stop offset=".64" stopColor="#ff8f6a" /><stop offset=".8" stopColor="#ffd27a" /></linearGradient><pattern id="br" width="300" height="300" patternUnits="userSpaceOnUse">{Array.from({length: 46}, (_, i) => <path key={i} d={`M${(i * 67) % 300} ${(i * 109) % 300}q${16 + (i % 4) * 6} ${(i % 5) - 2} ${40 + (i % 5) * 9} 0`} stroke={i % 2 ? '#fff' : '#3a1a52'} strokeWidth={4} opacity={0.09} fill="none" strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {Array.from({length: 34}, (_, i) => <circle key={i} cx={(i * 331) % 1920} cy={(i * 97) % 330} r={2 + (i % 3)} fill="#fff3dc" opacity={(0.5 + 0.4 * wave(t, 2 + (i % 2), i * 0.17)).toFixed(3)} />)}
        <circle cx={1000} cy={690} r={210 + wave(t, 1) * 6} fill="#fff0b8" /><circle cx={1000} cy={690} r={290 + wave(t, 1, 0.2) * 10} fill="#fff0b8" opacity={0.28} />
        {[[260, 400, 1], [1540, 350, 1.2], [860, 300, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1, i * 0.3) * 40)} ${y}) scale(${s})`} fill="#ffb59a" opacity={0.8}><path d="M-190 20C-150 -6 -90 -4 -60 -14C-10 -34 70 -30 100 -8C140 -8 180 6 200 20C100 34 -80 34 -190 20Z" /></g>)}
        {city(0.3, 1, 800, 1.0, ['#b0568c', '#a34d88', '#ba6090'], '#ffd9a0')}{city(0, 1, 860, 0.84, ['#6a2f7c', '#5c2872', '#763788'], '#ffcf5c')}
        <path d="M0 846C300 826 700 836 960 850C1300 832 1600 830 1920 848V1080H0Z" fill="#c9682f" /><path d="M0 880C400 862 900 872 1200 886C1500 872 1700 870 1920 882V1080H0Z" fill="#e8924a" />
        {GR.map(([x, y, w, c], i) => { const X = ((x - t * V * 1) % V + V) % V; return [0, V].map((q) => { const xx = X - q; return xx < -80 || xx > 1980 ? null : c === 0 ? <Flower key={i + '-' + q} x={xx} y={y} r={13} c={PAL[i % 5]} m="#fff" /> : <path key={i + '-' + q} d={`M${f1(xx)} ${f1(y)}q${f1(w)} -6 ${f1(w * 2)} 0`} stroke={['', '#ffc27a', '#c9682f', '#a84f2a'][c]} strokeWidth={8} strokeLinecap="round" fill="none" />; }); })}
        {/* unta depan */}
        {animal('cow', 910, 1.1, {body: '#fff0d6', head: '#fff6e6', neck: '#fff0d6', jaw: '#e6c9a0', mark: '#ffb09a', leg: '#f2dcb8', far: '#c9a47c', hoof: '#6a3a2c', farhoof: '#532c24', tail: '#e6c9a0', tuft: '#8a4a30', ear: '#ffb09a', eye: '#2a1020', horn: '#ffd45c', dewlap: '#e6c9a0'}, 0.3, (P) => <><path d="M-120 -304C-60 -312 10 -300 56 -308L64 -190Q-26 -164 -122 -194Z" fill="#2f9f98" /><path d="M-120 -270Q-30 -244 60 -272M-122 -218Q-28 -190 62 -216" stroke="#ffd45c" strokeWidth={9} fill="none" />{[-90, -50, -10, 30].map((x, i) => <path key={x} d={`M${x} ${-258 + Math.abs(i - 1.5) * -4}l16 20l-16 20l-16 -20Z`} fill={i % 2 ? '#fff3dc' : '#ff7a5c'} />)}{tas([-112, -84, -56, -28, 0, 28, 56], (x) => -192 + (1 - ((x + 28) / 90) ** 2) * 20, 24)}{Array.from({length: 7}, (_, i) => { const u = i / 6; return <Flower key={i} x={124 + u * 92} y={-206 - u * 46 + Math.sin(u * Math.PI) * 26} r={19} c={PAL[(i * 2 + 1) % 5]} m="#fff3dc" />; })}<g transform={hm(P)}>{[-16, 6, 26].map((x, i) => <Flower key={i} x={x} y={-34} r={15} c={['#ff7a5c', '#ff9fc0', '#5fd0c4'][i]} />)}<path d="M58 -2C54 20 52 34 56 50" stroke="#ff7a5c" strokeWidth={8} fill="none" /></g></>)}
        {animal('camel', 1440, 1.2, {body: '#d9914a', neck: '#d9914a', head: '#e3a05a', jaw: '#b87434', mark: '#b87434', leg: '#cf8540', far: '#9c5a2a', hoof: '#6a3a2c', farhoof: '#532c24', tail: '#b87434', tuft: '#7a4424', ear: '#b87434', eye: '#2a1020'}, 0, (P) => <><path d="M-96 -316C-56 -402 28 -406 66 -326L78 -214Q-14 -182 -104 -218Z" fill="#d9385a" /><path d="M-98 -288Q-14 -258 70 -290M-104 -240Q-14 -208 76 -238" stroke="#ffd45c" strokeWidth={9} fill="none" />{[-66, -32, 2, 36].map((x, i) => <circle key={x} cx={x} cy={-248 + Math.abs(i - 1.5) * -5} r={11} fill={i % 2 ? '#fff3dc' : '#5fd0c4'} />)}<path d="M-40 -384C-30 -420 10 -424 20 -386Z" fill="#ffd45c" /><circle cx={-10} cy={-424} r={9} fill="#fff3dc" />{tas([-94, -66, -38, -10, 18, 46, 70], (x) => -214 + (1 - ((x + 12) / 90) ** 2) * 20, 26)}{Array.from({length: 7}, (_, i) => { const u = i / 6; return <Flower key={i} x={112 + u * 84} y={-226 - u * 40 + Math.sin(u * Math.PI) * 24} r={17} c={PAL[(i * 2) % 5]} m="#fff3dc" />; })}<g transform={hm(P)}><path d="M44 -14C38 0 42 14 46 26M-14 -14C6 2 24 8 44 6" stroke="#d9385a" strokeWidth={7} fill="none" /><Flower x={-4} y={-26} r={15} c="#ff9fc0" /><path d={`M46 26l${f1(wave(t, 8) * 5)} 24`} stroke="#ffd45c" strokeWidth={8} strokeLinecap="round" /></g></>)}
        {animal('goat', 400, 1.22, {body: '#5a3a4a', neck: '#5a3a4a', head: '#6a4656', jaw: '#432a38', mark: '#fff0d6', leg: '#4e3040', far: '#38202e', hoof: '#2a1622', farhoof: '#1f101a', tail: '#fff0d6', ear: '#432a38', eye: '#ffd45c', horn: '#e6c9a0', beard: '#fff0d6'}, 0.6, (P) => <><path d="M-72 -194C-30 -188 20 -186 58 -194L62 -122Q-6 -104 -74 -124Z" fill="#ffb52e" /><path d="M-72 -166Q-6 -150 60 -166" stroke="#d9385a" strokeWidth={8} fill="none" />{[-46, -8, 30].map((x) => <circle key={x} cx={x} cy={-137} r={7} fill="#2f9f98" />)}{tas([-66, -42, -18, 6, 30, 54], (x) => -122 + (1 - ((x + 6) / 70) ** 2) * 10, 18)}{Array.from({length: 5}, (_, i) => { const u = i / 4; return <Flower key={i} x={84 + u * 54} y={-172 - u * 32 + Math.sin(u * Math.PI) * 18} r={14} c={PAL[(i * 2 + 2) % 5]} m="#fff3dc" />; })}<g transform={hm(P)}><Flower x={6} y={-24} r={13} c="#ff7a5c" /></g></>)}
        {/* bunting + konfeti */}
        {bunting(-6, 88, 30, 0, 0)}{bunting(-60, 210, 27, 0.4, 2)}
        {Array.from({length: 70}, (_, i) => { const u = (t * (1 + (i % 3)) + i * 0.618) % 1, x = ((i * 277) % 1960) + Math.sin(u * TAU * 2 + i) * 34, y = -30 + u * 1150, r = u * 720 + i * 40, q = Math.cos(u * TAU * 5 + i); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(1 ${q.toFixed(3)})`}>{i % 3 ? <rect x={-9} y={-6} width={18} height={12} fill={PAL[i % 5]} /> : <circle r={8} fill={PAL[(i + 2) % 5]} />}</g>; })}
        <rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
