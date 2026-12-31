import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: ibu biri-biri menunduk mencium anaknya di padang bunga; tepi warna bertindih seperti cat basah. */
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
const blob = (x: number, y: number, rx: number, ry: number, seed: number, n = 16, j = 0.16) => { const r = mulberry32(seed); return curve(Array.from({length: n}, (_, i): Pt => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; })); };
const Wash: React.FC<{d: string; c: string; o?: number; e?: string}> = ({d, c, o = 0.3, e}) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill={c} opacity={o * 0.7} transform="translate(5 -4)" /><path d={d} fill="none" stroke={e ?? c} strokeWidth={3} opacity={o * 1.1} /></g>;
const FL = (() => { const r = mulberry32(14); return Array.from({length: 74}, () => { const z = r(); return {x: r() * W, y: 800 + z * 250, s: 0.5 + z * 1.1, c: ['#e86a92', '#f29bb7', '#f5b942', '#9a7fd1', '#ffffff', '#e8505b'][Math.floor(r() * 6)], p: r(), k: r() > 0.5}; }).sort((a, b) => a.y - b.y); })();
const Woolly: React.FC<{s: number; t: number; h: number; ph: number; w: number; tone: string[]; horn?: boolean}> = ({t, h, ph, w, tone}) => {
  const P = beast('ram', {h, e: wave(t, 3, ph), j: 0.3, w}), q = (n: string) => P.filter((p) => p.n === n);
  const col: Record<string, string> = {leg: '#6f5a52', far: '#8d7a78', hoof: '#3f3330', farhoof: '#55474a', head: '#6a5550', mark: '#4a3a38', jaw: '#5a4742', ear: '#8a6f66'};
  return (
    <g>
      {['far', 'farhoof', 'leg', 'hoof'].flatMap((n) => q(n).map((p, i) => <g key={n + i}><path d={p.d} fill="#fdfaf2" /><path d={p.d} fill={col[n]} opacity={0.72} /><path d={p.d} fill="none" stroke={col[n]} strokeWidth={2} /></g>))}
      {q('tail').map((p, i) => <g key={i}><path d={p.d} fill="#fffdf8" /><path d={p.d} fill={tone[1]} opacity={0.45} /></g>)}
      {[...q('body'), ...q('neck')].map((p, i) => <path key={i} d={p.d} fill="#fffdf8" />)}
      {q('body').map((p, i) => <path key={i} d={p.d} fill="none" stroke={tone[2]} strokeWidth={2.4} opacity={0.65} />)}
      {[[-20, -110, 100, 34, tone[1], 0.42], [-60, -130, 60, 40, tone[0], 0.35], [50, -128, 54, 36, tone[1], 0.32], [-10, -96, 86, 18, tone[2], 0.4], [20, -178, 60, 26, tone[0], 0.22]].map(([x, y, a, b, c, o], i) => <path key={i} d={blob(x as number, y as number, a as number, b as number, i + 60)} fill={c as string} opacity={(o as number) * (0.9 + 0.1 * wave(t, 1, i * 0.2))} />)}
      {Array.from({length: 24}, (_, i) => { const a = i * 2.4, r = 14 + i * 4.2, x = -8 + Math.cos(a) * r, y = -156 + Math.sin(a) * r * 0.55; return <path key={i} d={`M${f1(x - 10)} ${f1(y)}a11 11 0 1 1 13 9`} stroke={tone[2]} strokeWidth={2.4} fill="none" opacity={0.6} strokeLinecap="round" />; })}
      {['jaw', 'ear', 'head', 'mark'].flatMap((n) => q(n).map((p, i) => <g key={n + i} transform={p.m}><path d={p.d} fill="#fdfaf2" /><path d={p.d} fill={col[n]} opacity={0.8} /><path d={p.d} fill="none" stroke="#3f3330" strokeWidth={1.8} opacity={0.7} /></g>))}
      {q('head').map((p, i) => <g key={i} transform={p.m}><path d={blob(2, -26, 26, 15, 90, 10)} fill="#fffdf8" stroke={tone[2]} strokeWidth={2} /><path d="M18 -4q7 6 15 0" stroke="#1f1715" strokeWidth={3.4} fill="none" strokeLinecap="round" /><path d="M66 16q5 -3 6 4" stroke="#1f1715" strokeWidth={2.4} fill="none" /></g>)}
    </g>
  );
};
export const K017EweNuzzle: React.FC = () => {
  const t = useT(), nz = wave(t, 2);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pp" cx=".7" cy=".3" r="1"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#f4eee0" /></radialGradient>
          <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfd98c" stopOpacity=".5" /><stop offset=".5" stopColor="#8fbf6a" stopOpacity=".75" /><stop offset="1" stopColor="#5b9a5a" stopOpacity=".85" /></linearGradient>
          <pattern id="tx" width="220" height="220" patternUnits="userSpaceOnUse">{Array.from({length: 120}, (_, i) => <circle key={i} cx={(i * 61) % 220} cy={(i * 103) % 220} r={0.8 + (i % 4) * 0.4} fill={i % 2 ? '#fff' : '#8a7a5a'} opacity={i % 2 ? 0.5 : 0.12} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#pp)" />
        {[[360, 260, 420, 170, '#a9d3e6', 0.26], [820, 190, 380, 130, '#bfe0ec', 0.24], [180, 420, 300, 120, '#f7cbd2', 0.24], [700, 400, 420, 110, '#fbdcc4', 0.26], [1180, 330, 300, 120, '#cfe6ee', 0.18]].map(([x, y, a, b, c, o], i) => <Wash key={i} d={blob((x as number) + wave(t, 1, i * 0.21) * 22, y as number, a as number, b as number, i + 2, 18, 0.2)} c={c as string} o={o as number} />)}
        <Wash d="M-20 700C160 560 330 620 480 690C660 560 860 590 1040 700C1260 610 1460 640 1940 720V900H-20Z" c="#9cc4b2" o={0.3} /><Wash d="M-20 780C240 690 520 740 760 770C1040 700 1400 720 1940 790V1000H-20Z" c="#a9cf8c" o={0.36} />
        {[110, 250, 1700, 1830].map((x, i) => <g key={x}><path d={`M${x} 800q6 -70 -4 -150`} stroke="#8a6a50" strokeWidth={9} fill="none" opacity={0.6} /><Wash d={blob(x + wave(t, 1, i * 0.2) * 5, 610 - (i % 2) * 40, 84, 96, i + 30, 12, 0.18)} c={i % 2 ? '#7fb27a' : '#9cc46f'} o={0.42} /></g>)}
        <path d="M-20 850C300 800 800 830 1100 822C1500 810 1700 840 1940 830V1100H-20Z" fill="url(#gr)" />
        {Array.from({length: 12}, (_, i) => <path key={i} d={blob(((i * 311) % 1900), 900 + (i * 67) % 170, 150, 26, i + 44, 12, 0.25)} fill={i % 2 ? '#4f8f55' : '#d4e58f'} opacity={0.28} />)}
        <path d={blob(600, 952, 390, 34, 7)} fill="#3f7050" opacity={0.42} /><path d={blob(1250, 968, 190, 22, 8)} fill="#3f7050" opacity={0.42} />
        <g transform="translate(610 945) scale(2.35)"><Woolly s={1} t={t} h={52 + nz * 3} ph={0.1} w={wave(t, 2, 0.3) * 0.2} tone={['#b9c4e0', '#c9b6c8', '#9a8aa4']} /></g>
        <g transform={`translate(1238 962) scale(-1.42 1.42)`}><Woolly s={1} t={t} h={-30 - nz * 3} ph={0.5} w={wave(t, 10) * 0.5} tone={['#f7cbb8', '#f3d9b0', '#c99a7a']} /></g>
        {FL.map((f, i) => { const s = wave(t, 2, -f.x / 1200 + f.p * 0.2) * 9 * f.s, h = 74 * f.s, X = f.x + s, Y = f.y - h; return <g key={i} opacity={0.92}><path d={`M${f.x} ${f.y + 12}Q${f.x} ${f.y - h * 0.5} ${f1(X)} ${f1(Y)}`} stroke="#4f8f55" strokeWidth={3.4 * f.s} fill="none" /><path d={`M${f.x} ${f.y - h * 0.3}q${22 * f.s} ${-18 * f.s} ${34 * f.s} ${-8 * f.s}q${-14 * f.s} ${16 * f.s} ${-34 * f.s} ${8 * f.s}Z`} fill="#6fae62" opacity={0.75} />{f.k ? [0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={X} cy={Y - 11 * f.s} rx={8 * f.s} ry={12 * f.s} fill={f.c} opacity={0.72} transform={`rotate(${a + s} ${f1(X)} ${f1(Y)})`} />) : <><path d={blob(X, Y, 17 * f.s, 14 * f.s, i, 8, 0.2)} fill={f.c} opacity={0.7} /><path d={blob(X, Y + 4, 11 * f.s, 8 * f.s, i + 3, 8, 0.2)} fill={f.c} opacity={0.6} /></>}<circle cx={X} cy={Y} r={4.6 * f.s} fill="#f0a030" /></g>; })}
        {Array.from({length: 16}, (_, i) => { const u = (t + i * 0.618) % 1; return <path key={i} d={blob(200 + ((i * 263) % 1500) + u * 260, 760 - u * 560 + Math.sin(u * 9 + i) * 30, 9, 6, i, 7)} fill="#f29bb7" opacity={Math.sin(Math.PI * u) * 0.7} transform={`rotate(0)`} />; })}
        {[[60, 90, 26], [1830, 60, 34], [1740, 150, 12], [1500, 1020, 14]].map(([x, y, r], i) => <path key={i} d={blob(x, y, r, r, i + 70, 9, 0.15)} fill={['#9cc46f', '#f29bb7', '#f29bb7', '#7fb27a'][i]} opacity={0.4} />)}
        <rect width={W} height={H} fill="url(#tx)" />
      </svg>
    </AbsoluteFill>
  );
};
