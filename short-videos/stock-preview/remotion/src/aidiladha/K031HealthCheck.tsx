import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Pemeriksaan kesihatan kambing: kad UI terapung, denyut jantung, tanda semak muncul, stetoskop di badan. */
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
const C: Record<string, string> = {body: '#fff7ea', neck: '#fff7ea', head: '#b4673e', mark: '#7c4024', jaw: '#95532f', ear: '#cf8357', horn: '#8a7462', beard: '#fff', leg: '#e6cfae', far: '#bfa07c', hoof: '#4b3930', farhoof: '#3a2c25', tail: '#b4673e', eye: '#20130c'};
const clamp = (x: number) => Math.max(0, Math.min(1, x)), pop = (u: number) => { const x = clamp(u); return x === 0 ? 0 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
const Card: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode}> = ({x, y, w, h, children}) => <g transform={`translate(${f1(x)} ${f1(y)})`}><rect x={6} y={18} width={w} height={h} rx={32} fill="#0c4f55" opacity={0.18} /><rect width={w} height={h} rx={32} fill="#ffffff" />{children}</g>;
export const K031HealthCheck: React.FC = () => {
  const t = useT(), P = beast('goat', {h: -4 + wave(t, 1) * 5, j: 0.5 + 0.5 * wave(t, 8), w: wave(t, 4), e: wave(t, 3)}), beat = Math.exp(-((((t * 10) % 1) - 0.2) ** 2) / 0.012) + 0.55 * Math.exp(-((((t * 10) % 1) - 0.48) ** 2) / 0.012);
  const ecg = (x: number) => { const u = ((x / 160) % 1 + 1) % 1; return u < 0.3 ? 0 : u < 0.38 ? -10 * Math.sin(((u - 0.3) / 0.08) * Math.PI) : u < 0.44 ? 0 : u < 0.47 ? 14 * ((u - 0.44) / 0.03) : u < 0.52 ? 14 - 92 * ((u - 0.47) / 0.05) : u < 0.57 ? -78 + 104 * ((u - 0.52) / 0.05) : u < 0.61 ? 26 * (1 - (u - 0.57) / 0.04) : u < 0.7 ? 0 : u < 0.84 ? -17 * Math.sin(((u - 0.7) / 0.14) * Math.PI) : 0; };
  const chk = (i: number) => { const a = 0.12 + i * 0.13; return pop((t - a) / 0.05) * (1 - clamp((t - 0.93) / 0.05)); };
  const ic = [<path key="a" d="M-22 8C-22 -10 -8 -14 0 -28C8 -14 22 -10 22 8A22 22 0 0 1 -22 8Z" fill="#35b8c4" />, <g key="b"><rect x={-9} y={-30} width={18} height={42} rx={9} fill="#ffb84d" /><circle cy={16} r={15} fill="#ff7a59" /></g>, <path key="c" d="M-26 -8Q0 -34 26 -8L20 20Q0 32 -20 20ZM-12 -4V16M0 -8V20M12 -4V16" fill="#ffe3b3" stroke="#d99a3e" strokeWidth={5} />, <path key="d" d="M0 -28C-28 -20 -30 14 0 28C30 14 28 -20 0 -28ZM0 24V-14M0 2L12 -8M0 10L-12 0" fill="#7ed08a" stroke="#3d9a55" strokeWidth={4} />];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1f9fa5" /><stop offset="1" stopColor="#0c6a78" /></linearGradient><linearGradient id="ec" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff5d6c" stopOpacity="0" /><stop offset=".25" stopColor="#ff5d6c" /><stop offset="1" stopColor="#ff5d6c" /></linearGradient><clipPath id="ecl"><rect x={30} y={90} width={470} height={150} /></clipPath><radialGradient id="sh"><stop offset="0" stopColor="#053c44" stopOpacity=".6" /><stop offset="1" stopColor="#053c44" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 6}, (_, i) => <circle key={i} cx={760} cy={560} r={(((t * 2 + i / 6) % 1)) * 760 + 200} fill="none" stroke="#fff" strokeWidth={3} opacity={(1 - ((t * 2 + i / 6) % 1)) * 0.3} />)}
        <circle cx={760} cy={560} r={410} fill="#fff" opacity={0.12} /><circle cx={760} cy={560} r={330} fill="#fff" opacity={0.12} />
        {Array.from({length: 40}, (_, i) => { const x = ((i % 10) * 200 + 60), y = Math.floor(i / 10) * 270 + 80; return <g key={i} opacity={0.12} transform={`translate(${x} ${y}) scale(${0.8 + 0.3 * wave(t, 1, i * 0.13)})`}><circle r={6} fill="#fff" /></g>; })}
        {Array.from({length: 14}, (_, i) => { const u = (t * (1 + (i % 2)) + i / 14) % 1, a = i * 2.4; return <g key={i} transform={`translate(${760 + Math.cos(a) * (330 + u * 120)} ${560 + Math.sin(a) * (300 + u * 100) - u * 80}) scale(${Math.sin(Math.PI * u)})`}><path d="M0 -15V15M-15 0H15" stroke="#c9f5e0" strokeWidth={8} strokeLinecap="round" /></g>; })}
        <ellipse cx={760} cy={948} rx={420} ry={38} fill="url(#sh)" />
        <g transform="translate(720 940) scale(2.25)">
          {P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={C[p.n]} />)}
          <path d={curve([[-116, -176], [-84, -192], [-40, -186], [-26, -150], [-50, -120], [-96, -118], [-122, -140]])} fill="#b4673e" /><path d={curve([[10, -184], [44, -184], [50, -160], [26, -146], [6, -160]])} fill="#b4673e" />
          <path d="M-100 -104C-30 -92 50 -92 100 -116" stroke="#d9bf9a" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
          {/* stetoskop */}
          <g transform="translate(66 -138)"><circle r={(16 + beat * 22)} fill="none" stroke="#ff5d6c" strokeWidth={2.4} opacity={Math.max(0, 0.9 - beat * 0.6)} /><circle r={15} fill="#274b57" /><circle r={11} fill="#cfdde2" /><circle r={5} fill="#8fa9b2" /></g>
          <path d={curve([[66, -124], [60, -86], [20, -70], [-40, -72], [-110, -40], [-150, 10], [-190, 40]], false)} stroke="#274b57" strokeWidth={6.5} fill="none" strokeLinecap="round" />
        </g>
        {/* kad denyutan */}
        <Card x={1230} y={86 + wave(t, 1) * 9} w={530} h={270}>
          <g transform={`translate(72 62) scale(${1 + beat * 0.2})`}><path d="M0 24C-40 -4 -26 -36 0 -16C26 -36 40 -4 0 24Z" fill="#ff5d6c" /></g><rect x={122} y={40} width={150} height={16} rx={8} fill="#cfe3e6" /><rect x={122} y={68} width={90} height={12} rx={6} fill="#e4f0f1" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M30 ${110 + i * 42}H500`} stroke="#eaf3f4" strokeWidth={3} />)}
          <g clipPath="url(#ecl)"><path d={'M' + Array.from({length: 236}, (_, i) => `${30 + i * 2} ${f1(178 + ecg(i * 2 + t * 1600))}`).join('L')} stroke="url(#ec)" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={500} cy={178 + ecg(470 + t * 1600)} r={10} fill="#ff5d6c" /></g>
        </Card>
        {/* senarai semak */}
        <Card x={1300} y={404 + wave(t, 1, 0.3) * 9} w={500} h={400}>{ic.map((e, i) => { const k = chk(i); return <g key={i} transform={`translate(0 ${62 + i * 92})`}><circle cx={70} r={39} fill="#eef7f7" /><g transform="translate(70 0)">{e}</g><rect x={130} y={-18} width={[170, 140, 190, 150][i]} height={15} rx={7} fill="#cfe3e6" /><rect x={130} y={8} width={[110, 170, 100, 130][i]} height={12} rx={6} fill="#e4f0f1" /><circle cx={428} r={26} fill="none" stroke="#cfe3e6" strokeWidth={5} /><g transform={`translate(428 0) scale(${k.toFixed(3)})`}><circle r={29} fill="#35c07a" /><path d="M-13 1L-4 11L14 -10" stroke="#fff" strokeWidth={7.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}</Card>
        {/* cip kecil: suhu */}
        <Card x={150} y={150 + wave(t, 1, 0.6) * 10} w={250} h={140}><g transform="translate(66 70)"><rect x={-13} y={-50} width={26} height={76} rx={13} fill="#eef3f4" stroke="#cfdde2" strokeWidth={4} /><circle cy={32} r={21} fill="#ff7a59" /><rect x={-6} y={-6 + wave(t, 2) * 7} width={12} height={44 - wave(t, 2) * 7} rx={6} fill="#ff7a59" /></g>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={116 + i * 23} y={90 - (22 + 16 * wave(t, 2, -i * 0.12) + i * 4)} width={14} height={22 + 16 * wave(t, 2, -i * 0.12) + i * 4} rx={7} fill={i === 4 ? '#35c07a' : '#9fdcd6'} />)}</Card>
        <g transform={`translate(262 ${690 + wave(t, 1, 0.15) * 10})`}><path d="M6 12C48 -14 76 -12 90 -20C92 60 70 108 6 136C-58 108 -80 60 -78 -20C-64 -12 -36 -14 6 12Z" fill="#0c4f55" opacity={0.2} transform="translate(6 14)" /><path d="M0 -40C34 -18 60 -20 84 -26C88 48 66 98 0 126C-66 98 -88 48 -84 -26C-60 -20 -34 -18 0 -40Z" fill="#35c07a" /><path d="M0 -40C34 -18 60 -20 84 -26C88 48 66 98 0 126Z" fill="#2aa568" /><path d="M-32 40L-8 66L36 14" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
