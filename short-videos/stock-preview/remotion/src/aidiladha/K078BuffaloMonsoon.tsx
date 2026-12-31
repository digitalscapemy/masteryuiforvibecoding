import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Linocut dua warna: kerbau berteduh di bawah daun pisang gergasi, hujan tengkujuh condong, titis memercik dari daun. */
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
const GN = '#0f3d34', PP = '#f3efdf', LM = '#a9c94a';
const cut = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${f1(x)} ${f1(y)}Q${f1(x + c * l * 0.5 - s * w)} ${f1(y + s * l * 0.5 + c * w)} ${f1(x + c * l)} ${f1(y + s * l)}Q${f1(x + c * l * 0.5 + s * w)} ${f1(y + s * l * 0.5 - c * w)} ${f1(x)} ${f1(y)}Z`; };
const RN = (() => { const r = mulberry32(6); return Array.from({length: 190}, () => ({x: r() * 2500 - 60, p: r(), l: 60 + r() * 120, w: 2 + r() * 3.4})); })();
const HR = (() => { const r = mulberry32(16); return Array.from({length: 330}, () => ({x: -180 + r() * 350, y: -278 + r() * 150, l: 14 + r() * 20, p: r()})); })();
export const K078BuffaloMonsoon: React.FC = () => {
  const t = useT(), P = beast('buffalo', {h: -6 + wave(t, 1) * 4, j: 0.5 + 0.5 * wave(t, 7), w: wave(t, 2) * 0.7, e: wave(t, 3) * 1.2}), gust = wave(t, 1, 0.1) * 3 + wave(t, 3) * 1.6;
  const leaf = (x: number, y: number, a: number, l: number, w: number, ph: number, k: number) => { const b = gust + wave(t, 2, ph) * 3, up = (u: number) => -w * Math.sin(Math.PI * Math.min(1, u * 0.96 + 0.04)) ** 0.7, mid = (u: number) => u * u * (l * 0.18 + b * 4); const top: Pt[] = Array.from({length: 12}, (_, i) => { const u = i / 11; return [u * l, mid(u) + up(u)]; }), bot: Pt[] = Array.from({length: 12}, (_, i) => { const u = 1 - i / 11; return [u * l, mid(u) - up(u) * 0.86]; }); return <g key={k} transform={`translate(${x} ${y}) rotate(${a + b * 0.7})`}><path d={curve([...top, ...bot])} fill={k % 2 ? GN : LM} stroke={PP} strokeWidth={9} strokeLinejoin="round" /><path d={curve(Array.from({length: 9}, (_, i): Pt => [(i / 8) * l, mid(i / 8)]), false)} stroke={PP} strokeWidth={13} fill="none" strokeLinecap="round" />{Array.from({length: 22}, (_, i) => { const u = 0.06 + i * 0.042; return [-1, 1].map((s) => <path key={i + '-' + s} d={cut(u * l, mid(u) + s * 9, s * 1.12, Math.abs(up(u)) * 0.9, 4.6)} fill={k % 2 ? PP : GN} opacity={0.94} />); })}
    {/* titis mengalir ke hujung */}{[0, 0.5].map((o) => { const u = (t * 3 + o + ph) % 1; return <g key={o} transform={`translate(${f1((0.4 + u * 0.6) * l)} ${f1(mid(0.4 + u * 0.6))})`}><circle r={12 * Math.sin(Math.PI * Math.min(1, u + 0.1))} fill={PP} stroke={GN} strokeWidth={3} /></g>; })}</g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="bd"><path d={P.find((p) => p.n === 'body')!.d} /></clipPath><pattern id="gn" width="280" height="280" patternUnits="userSpaceOnUse">{Array.from({length: 120}, (_, i) => <circle key={i} cx={(i * 79) % 280} cy={(i * 137) % 280} r={0.8 + (i % 4) * 0.5} fill={PP} opacity={0.6} />)}</pattern></defs>
        <rect width={W} height={H} fill={PP} />
        {/* langit bergaris ukiran */}
        {Array.from({length: 26}, (_, j) => Array.from({length: 9}, (_, i) => { const u = ((i / 9 + t * (j % 2 ? 1 : 2) + j * 0.13) % 1); return <path key={i + '-' + j} d={cut(u * 2300 - 260, 16 + j * 21, 0.03, 190 - j * 3, 5.6 - j * 0.12)} fill={GN} opacity={0.85 - j * 0.026} />; }))}
        <path d="M0 600C240 520 420 560 640 590C900 500 1140 520 1380 580C1600 520 1780 540 1920 580V760H0Z" fill={GN} />{Array.from({length: 74}, (_, i) => <path key={i} d={cut(i * 26, 612 + 18 * Math.sin(i * 0.4), 1.2, 60 + (i % 4) * 16, 4.6)} fill={PP} />)}
        <rect y={700} width={W} height={380} fill={LM} />
        {/* sawah beriak */}
        {Array.from({length: 11}, (_, j) => Array.from({length: 13}, (_, i) => { const y = 726 + j * 34, x = ((i * 164 + (j % 2) * 82 + wave(t, 2, j * 0.1) * 14)); return <path key={i + '-' + j} d={cut(x - 40, y, 0, 100 + j * 5, 5 + j * 0.5)} fill={j % 3 ? GN : PP} opacity={0.9} />; }))}
        {Array.from({length: 15}, (_, i) => { const u = (t * 5 + i * 0.381) % 1, x = 80 + ((i * 233) % 1800), y = 770 + ((i * 97) % 270); return <g key={i}><ellipse cx={x} cy={y} rx={10 + u * 74} ry={3 + u * 19} fill="none" stroke={PP} strokeWidth={7 * (1 - u)} opacity={1 - u} />{u < 0.3 && [-1, 0, 1].map((s) => <path key={s} d={cut(x + s * (6 + u * 50), y - u * 60, -Math.PI / 2 + s * 0.6, 26, 4)} fill={GN} />)}</g>; })}
        {/* kerbau */}
        <g transform="translate(1090 965) scale(1.5)"><ellipse cy={-2} rx={250} ry={20} fill={GN} />
          {P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={p.n === 'horn' ? LM : p.n === 'eye' ? PP : GN} stroke={p.n === 'eye' ? 'none' : p.n === 'horn' ? GN : PP} strokeWidth={4.6} strokeLinejoin="round" />)}
          <path d={P.find((p) => p.n === 'neck')!.d} fill={GN} transform="translate(-6 0) scale(.98)" />
          <g clipPath="url(#bd)">{HR.map((h, i) => <path key={i} d={cut(h.x, h.y, 1.5 + (h.x > 60 ? -0.4 : 0.2) + wave(t, 2, h.p * 0.2 - h.x / 700) * 0.1, h.l, 2.6)} fill={i % 7 === 0 ? LM : PP} />)}</g>{Array.from({length: 30}, (_, i) => <path key={i} d={cut(130 + (i % 10) * 10, -276 + Math.floor(i / 10) * 40 + (i % 10) * 3, 1.3, 22, 2.4)} fill={PP} />)}
          <g transform={P.find((p) => p.n === 'horn')!.m}>{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-10 - i * 11} ${-44 - (i > 8 ? (i - 8) * 9 : 0)}q-6 10 -2 ${20 - i * 0.8}`} stroke={GN} strokeWidth={3} fill="none" />)}</g><g transform={P.find((p) => p.n === 'head')!.m}><circle cx={26} cy={-8} r={2.6} fill={GN} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={cut(38 + i * 8, 0 + i * 5, 0.9, 22, 2)} fill={PP} />)}<path d="M84 24q10 -2 10 10" stroke={PP} strokeWidth={4} fill="none" strokeLinecap="round" /></g></g>
        {/* pokok pisang */}
        <path d="M1780 1000C1750 800 1770 560 1760 330H1850C1870 560 1880 800 1900 1000Z" fill={GN} stroke={PP} strokeWidth={9} />{Array.from({length: 22}, (_, i) => <path key={i} d={cut(1784 + (i % 4) * 24, 380 + i * 28, 1.52, 74, 4.6)} fill={i % 5 === 0 ? LM : PP} />)}
        {leaf(1810, 350, -38, 560, 104, 0.6, 1)}{leaf(1800, 330, 200, 760, 128, 0.1, 2)}{leaf(1800, 340, 187, 1040, 140, 0.35, 3)}{leaf(1820, 340, 240, 520, 100, 0.8, 4)}
        {/* titis jatuh dari hujung daun */}
        {[[770, 380, 0.1], [1500, 500, 0.6], [1330, 480, 0.35]].flatMap(([x, y, p], k) => [0, 1].map((i) => { const u = (t * 4 + p + i / 2) % 1; return <path key={k + '-' + i} transform={`translate(${x} ${f1(y + u * u * (980 - y))})`} d="M0 -18C10 -2 14 6 14 12A14 14 0 0 1 -14 12C-14 6 -10 -2 0 -18Z" fill={PP} stroke={GN} strokeWidth={4} opacity={u > 0.95 ? 0 : 1} />; }))}
        {RN.map((r, i) => { const u = (t * 6 + r.p) % 1, y = -180 + u * 1440, x = r.x - u * 430; return <path key={i} d={cut(x, y, 1.86, r.l, r.w)} fill={i % 3 ? PP : GN} stroke={i % 3 ? GN : 'none'} strokeWidth={i % 3 ? 1.4 : 0} />; })}
        <rect width={W} height={H} fill="url(#gn)" />
      </svg>
    </AbsoluteFill>
  );
};
