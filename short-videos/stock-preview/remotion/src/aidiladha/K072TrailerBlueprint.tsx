import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Cetak biru ortografik treler ternakan: pandangan sisi, belakang dan atas; pintu tanjakan turun naik, gantungan melantun. */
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
const L = '#e9f3ff', M = '#9fc6f5', Y = '#ffd76b';
export const K072TrailerBlueprint: React.FC = () => {
  const t = useT(), op = (1 - Math.cos(TAU * t)) / 2, a = op * op * (3 - 2 * op), sus = wave(t, 4) * 4, ang = -a * 108; // tanjakan: 0 tegak .. 108 darjah turun
  const St: React.FC<{d: string; w?: number; c?: string; f?: string; o?: number; da?: string}> = ({d, w = 3, c = L, f = 'none', o = 1, da}) => <path d={d} stroke={c} strokeWidth={w} fill={f} opacity={o} strokeDasharray={da} strokeLinejoin="round" strokeLinecap="round" />;
  const dim = (x0: number, y0: number, x1: number, y1: number, k: number) => { const u = 0.5 + 0.5 * wave(t, 1, k * 0.2), dx = x1 - x0, dy = y1 - y0, q = Math.hypot(dx, dy), nx = (-dy / q) * 13, ny = (dx / q) * 13; return <g key={k}><St d={`M${x0} ${y0}L${x1} ${y1}`} w={2} c={M} /><St d={`M${x0 + nx} ${y0 + ny}L${x0 - nx} ${y0 - ny}M${x1 + nx} ${y1 + ny}L${x1 - nx} ${y1 - ny}`} c={M} /><circle cx={x0 + dx * u} cy={y0 + dy * u} r={7} fill="none" stroke={Y} strokeWidth={3.4} /></g>; };
  const wheel = (x: number, y: number, r: number) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#17488c" stroke={L} strokeWidth={4} /><circle r={r * 0.62} fill="none" stroke={L} strokeWidth={2.6} /><g transform={`rotate(${t * 360})`}>{Array.from({length: 6}, (_, i) => <circle key={i} cx={Math.cos((i / 6) * TAU) * r * 0.4} cy={Math.sin((i / 6) * TAU) * r * 0.4} r={r * 0.09} fill="none" stroke={L} strokeWidth={2.2} />)}</g><St d={`M${-r * 1.3} 0H${r * 1.3}M0 ${-r * 1.3}V${r * 1.3}`} w={1.4} c={M} da="12 5 3 5" /></g>;
  const cow = beast('cow', {h: 8 + wave(t, 1) * 6, w: wave(t, 2) * 0.6, e: wave(t, 2)});
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx=".5" cy=".4" r=".85"><stop offset="0" stopColor="#2a66b8" /><stop offset=".65" stopColor="#1a4a94" /><stop offset="1" stopColor="#0f2f66" /></radialGradient><pattern id="g1" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#a9cdf7" strokeWidth={1} opacity={0.16} /></pattern><pattern id="g2" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" fill="none" stroke="#c4defc" strokeWidth={2} opacity={0.2} /></pattern><pattern id="ht" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V13" stroke={M} strokeWidth={2} opacity={0.6} /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={L} strokeWidth={4} opacity={0.8} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}><St d={`M${36 + ((i + 1) * (W - 72)) / 9} 36v18M${36 + ((i + 1) * (W - 72)) / 9} ${H - 36}v-18`} w={2.4} /></g>)}
        {/* pandangan sisi */}
        <g transform={`translate(560 ${sus})`}>
          <St d="M0 190Q0 150 40 150H700Q742 150 742 192V460H0Z" f="#1d549f" w={4.5} /><St d="M40 150C120 118 620 118 700 150" w={3.4} /><St d="M0 420H742" /><rect x={0} y={420} width={742} height={40} fill="url(#ht)" />
          {[0, 1, 2].map((i) => <g key={i}><St d={`M22 ${204 + i * 34}H720V${222 + i * 34}H22Z`} w={2.8} f="#123a78" /></g>)}{Array.from({length: 7}, (_, i) => <St key={i} d={`M${106 + i * 90} 152V420`} w={2} c={M} />)}
          <g transform="translate(330 420) scale(.62)" opacity={0.9}>{cow.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={p.n === 'eye' ? Y : 'none'} stroke={Y} strokeWidth={4} strokeLinejoin="round" strokeDasharray={p.n.startsWith('far') ? '9 7' : undefined} />)}</g>
          <St d="M742 440H880L930 470" w={7} /><St d="M742 440H880L930 470" w={3} c="#1a4a94" /><circle cx={936} cy={474} r={15} fill="#1a4a94" stroke={L} strokeWidth={4} /><St d="M850 446V540M836 540H864" w={4} />
          {/* tanjakan belakang */}
          <g transform={`translate(0 452) rotate(${ang})`}><St d="M-13 0V-296H0V0Z" f="#2f78c8" w={4} />{Array.from({length: 9}, (_, i) => <St key={i} d={`M-13 ${-22 - i * 31}H-22`} w={3} />)}</g><circle cx={-4} cy={452} r={10} fill={Y} /><St d={`M-6 ${452 - 200}A200 200 0 0 0 -196 ${452 + 62}`} c={Y} w={2.6} da="10 8" />
        </g>
        {/* roda & spring */}
        {[830, 960].map((x) => <g key={x}><St d={'M' + Array.from({length: 9}, (_, k) => `${x + (k % 2 ? 17 : -17)} ${f1(462 + sus + (k / 8) * (62 - sus))}`).join('L')} c={Y} w={3.6} />{wheel(x, 532, 56)}</g>)}
        <St d="M280 590H1540" w={2} c={M} da="22 8 5 8" />
        {dim(560, 640, 1302, 640, 1)}{dim(1560, 150, 1560, 590, 2)}{dim(560, 96, 1302, 96, 3)}
        {/* pandangan belakang */}
        <g transform="translate(330 740)"><St d="M-130 220V-10Q-130 -40 -100 -46Q0 -64 100 -46Q130 -40 130 -10V220Z" f="#1d549f" w={4} /><St d={`M-114 ${206}V${206 - 200 * (1 - a) - 6}H114V206Z`} f="#2f78c8" w={3.4} /><St d={`M-114 206L-128 ${206 + a * 62}H128L114 206Z`} f="#17488c" w={3} o={a > 0.03 ? 1 : 0} />{[0, 1, 2, 3].map((i) => <St key={i} d={`M-114 ${206 - i * 50 * (1 - a)}H114`} w={2} c={M} />)}<rect x={-126} y={222} width={34} height={64} rx={8} fill="#17488c" stroke={L} strokeWidth={3.4} /><rect x={92} y={222} width={34} height={64} rx={8} fill="#17488c" stroke={L} strokeWidth={3.4} /><St d="M0 -90V300" w={1.6} c={M} da="16 6 4 6" /></g>
        {/* pandangan atas */}
        <g transform="translate(600 730)"><St d="M0 0H700V220H0Z" f="#1d549f" w={4} /><St d="M12 12H688V208H12Z" w={2} c={M} /><St d="M350 0V220" w={3} /><St d={`M350 12A190 98 0 0 1 ${f1(350 + Math.sin(a * 1.4) * 180)} ${f1(12 + Math.cos(a * 1.4) * 96)}`} c={Y} w={2.6} da="9 7" /><St d={`M350 12L${f1(350 + Math.sin(a * 1.4) * 180)} ${f1(12 + Math.cos(a * 1.4) * 184)}`} c={Y} w={5} /><St d="M700 40L840 104V116L700 180" w={4} /><circle cx={856} cy={110} r={14} fill="none" stroke={L} strokeWidth={4} />
          {[[170, 110], [525, 110]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 1, i * 0.4) * 3})`}><St d={curve([[-110, 0], [-84, -36], [0, -42], [74, -34], [98, 0], [74, 34], [0, 42], [-84, 36]])} c={Y} w={2.8} da="10 6" /><St d={curve([[90, 0], [106, -18], [140, -12], [152, 0], [140, 12], [106, 18]])} c={Y} w={2.8} da="10 6" /></g>)}{Array.from({length: 5}, (_, i) => <St key={i} d={`M${60 + i * 145} 0v-14h40v14M${60 + i * 145} 220v14h40v-14`} w={2.6} />)}</g>
        {dim(600, 990, 1300, 990, 4)}{dim(1480, 730, 1480, 950, 5)}
        {/* butiran bulat */}
        <g transform="translate(1690 380)"><circle r={118} fill="#17488c" stroke={L} strokeWidth={4} /><g transform={`rotate(${t * 180})`}>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-9 -74L-6 -92H6L9 -74Z" fill="none" stroke={L} strokeWidth={3} />)}<circle r={74} fill="none" stroke={L} strokeWidth={3} /></g><g transform={`rotate(${-t * 360})`}><circle r={44} fill="none" stroke={Y} strokeWidth={3.4} strokeDasharray="14 9" /></g><circle r={18} fill="none" stroke={L} strokeWidth={3.4} /></g><St d="M1016 532L1200 560L1572 400" w={2} c={M} />
        <circle cx={1690} cy={820} r={70} fill="none" stroke={M} strokeWidth={2.4} /><St d="M1600 820H1780M1690 730V910" w={2} c={M} da="16 6 4 6" /><St d={`M1690 820L${f1(1690 + Math.cos(t * TAU) * 70)} ${f1(820 + Math.sin(t * TAU) * 70)}`} c={Y} w={3.4} />
      </svg>
    </AbsoluteFill>
  );
};
