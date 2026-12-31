import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Zoetrope antik: dram bercelah berputar di atas meja; di dinding dalam, dua belas gambar unta menjadi satu unta berjalan. */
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
const X = 1180, YT = 330, RX = 430, RY = 118, HT = 330, N = 12;
export const K081Zoetrope: React.FC = () => {
  const t = useT(), TURN = 2, rot = t * TAU * TURN; // pusingan bulat; 12 gambar = 1 kitaran langkah
  const P = (a: number, y: number): Pt => [X + Math.cos(a) * RX, YT + Math.sin(a) * RY + y];
  const band = (a0: number, a1: number, y0: number, y1: number, n = 6) => 'M' + Array.from({length: n + 1}, (_, i) => P(a0 + ((a1 - a0) * i) / n, y0).map(f1).join(' ')).join('L') + 'L' + Array.from({length: n + 1}, (_, i) => P(a1 - ((a1 - a0) * i) / n, y1).map(f1).join(' ')).join('L') + 'Z';
  const norm = (a: number) => ((a % TAU) + TAU) % TAU;
  // dinding belakang (dalam): sudut 180..360 (sin<0)
  const inner = Array.from({length: N}, (_, i) => { const a = norm((i / N) * TAU + rot), s = Math.sin(a); if (s > -0.12) return null; const [x, y] = P(a, 292), k = -s; const B = beast('camel', {g: i / N, h: 4 + 4 * Math.sin((i / N) * TAU), w: Math.sin((i / N) * TAU) * 0.5}); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${(0.33 * k).toFixed(3)} .33)`} fill="#7a1f1a" opacity={0.55 + k * 0.45}>{B.filter((p) => p.n !== 'eye').map((p, j) => <path key={j} d={p.d} transform={p.m} />)}<path d="M-90 -306C-60 -340 -50 -380 -36 -396H12C32 -374 44 -330 82 -306L70 -256H-80Z" fill="#c9912c" /></g>; });
  const slots = Array.from({length: N}, (_, i) => { const a = norm(((i + 0.5) / N) * TAU + rot); return {a, s: Math.sin(a), i}; });
  const fr = (y0: number, y1: number, f: string, k: string) => <path key={k} d={band(0, Math.PI, y0, y1, 40)} fill={f} />;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={1100} cy={300} r={1250}><stop offset="0" stopColor="#d9b98a" /><stop offset=".5" stopColor="#8a6238" /><stop offset="1" stopColor="#2c190c" /></radialGradient><linearGradient id="dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a120e" /><stop offset=".25" stopColor="#a83226" /><stop offset=".42" stopColor="#d9604a" /><stop offset=".7" stopColor="#8a241a" /><stop offset="1" stopColor="#2c0c08" /></linearGradient><linearGradient id="in" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a6a40" /><stop offset=".5" stopColor="#f7e6c0" /><stop offset="1" stopColor="#a8844e" /></linearGradient><linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6b4414" /><stop offset=".3" stopColor="#f3cf7a" /><stop offset=".5" stopColor="#c9912c" /><stop offset="1" stopColor="#5a380e" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a30" /><stop offset="1" stopColor="#3a2010" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#120804" stopOpacity=".8" /><stop offset="1" stopColor="#120804" stopOpacity="0" /></radialGradient><clipPath id="op"><path d={band(Math.PI, TAU, -4, 320, 40)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kertas dinding damask */}
        {Array.from({length: 6}, (_, j) => Array.from({length: 13}, (_, i) => <g key={i + '-' + j} transform={`translate(${i * 160 + (j % 2) * 80 - 20} ${70 + j * 128})`} opacity={0.16}><path d="M0 -44C24 -20 24 10 0 34C-24 10 -24 -20 0 -44ZM0 34C-34 30 -44 0 -30 -18M0 34C34 30 44 0 30 -18" stroke="#fff0cc" strokeWidth={5} fill="none" /></g>))}
        <rect y={850} width={W} height={230} fill="url(#tb)" /><rect y={850} width={W} height={12} fill="#d99a5a" opacity={0.7} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M0 ${880 + i * 13}C500 ${874 + i * 13 + (i % 3) * 6} 1300 ${890 + i * 13 - (i % 4) * 4} 1920 ${880 + i * 13}`} stroke={i % 2 ? '#1c0e06' : '#b0743c'} strokeWidth={3} fill="none" opacity={0.3} />)}
        <ellipse cx={X + 20} cy={980} rx={440} ry={50} fill="url(#sh)" />
        {/* kaki tembaga */}
        <path d={`M${X - 26} 740L${X - 34} 860C${X - 60} 900 ${X - 150} 920 ${X - 190} 960H${X + 190}C${X + 150} 920 ${X + 60} 900 ${X + 34} 860L${X + 26} 740Z`} fill="url(#br)" stroke="#3a2208" strokeWidth={5} />{[770, 806, 842].map((y, i) => <rect key={y} x={X - 46 + i * 2} y={y} width={92 - i * 4} height={16} rx={8} fill="url(#br)" stroke="#3a2208" strokeWidth={4} />)}<ellipse cx={X} cy={962} rx={192} ry={26} fill="url(#br)" stroke="#3a2208" strokeWidth={5} />
        {/* bahagian dalam belakang */}
        <ellipse cx={X} cy={YT + HT} rx={RX} ry={RY} fill="#5a2a1a" /><ellipse cx={X} cy={YT + HT} rx={RX * 0.8} ry={RY * 0.78} fill="#7a3f26" />
        <path d={band(Math.PI, TAU, 0, HT, 40)} fill="#3a120e" /><g clipPath="url(#op)"><path d={band(Math.PI, TAU, 150, 322, 40)} fill="url(#in)" />{[158, 312].map((y) => <path key={y} d={'M' + Array.from({length: 41}, (_, i) => P(Math.PI + (i / 40) * Math.PI, y).map(f1).join(' ')).join('L')} stroke="#7a1f1a" strokeWidth={5} fill="none" />)}{inner}{slots.map(({a, s, i}) => (s < 0 ? <path key={i} d={band(a - 0.032, a + 0.032, 18, 132, 2)} fill="#f3d9a4" opacity={0.75} /> : null))}</g>
        <path d={'M' + Array.from({length: 41}, (_, i) => P(Math.PI + (i / 40) * Math.PI, 0).map(f1).join(' ')).join('L')} stroke="url(#br)" strokeWidth={15} fill="none" />
        {/* bahagian depan: rendah supaya jalur gambar kelihatan melalui celah */}
        {fr(170, HT + 60, 'url(#dr)', 'a')}
        {slots.map(({a, s, i}) => (s > 0.05 ? <path key={i} d={band(a - 0.034, a + 0.034, 190, 292, 2)} fill="#2c0c08" stroke="#f3cf7a" strokeWidth={3} strokeOpacity={0.75 * s} /> : null))}
        {Array.from({length: N * 2}, (_, i) => { const a = norm((i / (N * 2)) * TAU + rot), s = Math.sin(a); if (s < 0.05) return null; const [x, y] = P(a, 342), w = s; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${w.toFixed(3)} 1)`}>{i % 2 ? <path d="M0 -24L20 0L0 24L-20 0Z" fill="#f3cf7a" /> : <><circle r={17} fill="none" stroke="#f3cf7a" strokeWidth={6} /><circle r={6} fill="#f3cf7a" /></>}</g>; })}
        {[172, 304, 384].map((y) => <path key={y} d={'M' + Array.from({length: 41}, (_, i) => P((i / 40) * Math.PI, y).map(f1).join(' ')).join('L')} stroke="url(#br)" strokeWidth={y === 172 ? 14 : 9} fill="none" />)}
        <path d={band(0, Math.PI, HT + 56, HT + 66, 40) } fill="#1c0805" opacity={0.6} />
        {/* jalur gambar ganti di meja: jalur kertas */}
        <g transform="translate(420 950) rotate(-4)"><path d="M-330 -52H250Q300 -52 300 -10T250 34H-330Z" fill="#120804" opacity={0.35} transform="translate(10 14)" /><path d="M-330 -52H250Q300 -52 300 -10T250 34H-330Z" fill="#f3e0b4" /><path d="M250 -52Q300 -52 300 -10T250 34Q276 30 276 -9T250 -52Z" fill="#c9a86a" />{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${-280 + i * 92} 24) scale(.165)`} fill="#7a1f1a">{beast('camel', {g: i / 6 + 0.02}).filter((p) => p.n !== 'eye').map((p, j) => <path key={j} d={p.d} transform={p.m} />)}</g>)}{Array.from({length: 5}, (_, i) => <path key={i} d={`M${-234 + i * 92} -46V28`} stroke="#c9a86a" strokeWidth={3} />)}</g>
        <path d={`M${1200 + wave(t, 1) * 20} -40L1640 -40L860 900L260 900Z`} fill="#fff0c4" opacity={0.1} />
        {Array.from({length: 40}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1; return <circle key={i} cx={300 + ((i * 163) % 1300) + u * 60} cy={820 - ((i * 97) % 640) - u * 60} r={1.4 + (i % 3)} fill="#ffe9bd" opacity={Math.sin(Math.PI * u) * 0.65} />; })}
      </svg>
    </AbsoluteFill>
  );
};
