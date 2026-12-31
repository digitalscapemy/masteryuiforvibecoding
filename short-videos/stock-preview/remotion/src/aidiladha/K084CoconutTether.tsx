import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lembu tertambat pada pohon kelapa condong di tepi pantai: tali melentur, lembu meragut, ombak datang dan surut. */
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
const C = {body: '#f7b64c', neck: '#f7b64c', dewlap: '#e39a30', head: '#f3aa3e', mark: '#a85a1c', jaw: '#dc902a', ear: '#e39a30', horn: '#7a4a24', leg: '#e8a13a', far: '#b9741f', hoof: '#6b3a14', farhoof: '#532c0e', tail: '#e39a30', tuft: '#6b3a14', eye: '#331a08'} as Record<string, string>;
export const K084CoconutTether: React.FC = () => {
  const t = useT(), g = Math.max(0, wave(t, 1, 0.05)), hd = 50 + wave(t, 2, 0.1) * 9 + g * 4, P = beast('cow', {h: hd, j: 0.5 + 0.5 * wave(t, 10), w: wave(t, 3) * 0.9, e: wave(t, 3, 0.2) * 1.2}), CX = 690, S = 1.42, CY = 905;
  const m = P.find((p) => p.n === 'head')!.m!.match(/-?[\d.]+/g)!.map(Number), loc = (x: number, y: number): Pt => [CX + S * (m[0] * x + m[2] * y + m[4]), CY + S * (m[1] * x + m[3] * y + m[5])], nz = loc(60, 40), nk: Pt = [1420, 720];
  const sag = 130 + wave(t, 2, 0.3) * 24, rope: Pt[] = Array.from({length: 16}, (_, i) => { const u = i / 15; return [nz[0] + (nk[0] - nz[0]) * u + wave(t, 3, u * 0.4) * 5 * Math.sin(Math.PI * u), nz[1] + (nk[1] - nz[1]) * u + Math.sin(Math.PI * u) * sag * (1 - u * 0.3)]; });
  const tk = (u: number): Pt => [1470 - 210 * u * u + 40 * u + wave(t, 1, 0.1) * 10 * u * u, 930 - 760 * u];
  const tide = 0.5 + 0.5 * wave(t, 2, -0.25), shore = (o: number) => 'M-20 ' + f1(640 + o + tide * 46) + Array.from({length: 50}, (_, i) => { const x = i * 40; return `L${x} ${f1(640 + o + tide * 46 + 15 * Math.sin(x / 150 + 1) + 9 * Math.sin(x / 62 + TAU * t * 2) + (x / W) * -54)}`; }).join('');
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35c0d6" /><stop offset="1" stopColor="#c9f3ee" /></linearGradient><linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1590b8" /><stop offset="1" stopColor="#5fdcd0" /></linearGradient><linearGradient id="sd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdeab8" /><stop offset="1" stopColor="#f0c878" /></linearGradient><clipPath id="bd"><path d={P.find((p) => p.n === 'body')!.d} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={330} cy={210} r={104} fill="#fff6c9" /><circle cx={330} cy={210} r={150 + 7 * wave(t, 1)} fill="#fff6c9" opacity={0.3} />
        {[0, 1, 2].map((i) => { const x = ((i * 0.36 + t) % 1) * 2600 - 360; return <g key={i} transform={`translate(${x} ${140 + i * 74}) scale(${1.25 - i * 0.22})`}><path d="M-160 34C-190 4 -120 -28 -88 -12C-74 -62 10 -66 34 -24C76 -50 134 -24 128 12C170 12 180 38 150 38Z" fill="#fff" /><path d="M-160 34C-150 20 -100 22 -70 26C-20 12 60 14 150 38Z" fill="#d3f0ef" /></g>; })}
        <path d="M980 470C1060 420 1160 390 1240 400C1330 380 1420 420 1500 470Z" fill="#2f9f8f" /><path d="M1240 400C1330 380 1420 420 1500 470H1280Z" fill="#23857a" />
        <rect y={468} width={W} height={330} fill="url(#se)" />{Array.from({length: 26}, (_, i) => { const y = 486 + (i * 37) % 150, x = (i * 211) % 1920, s = wave(t, 2, i * 0.17) * 26; return <path key={i} d={`M${f1(x + s)} ${y}q${14 + (y - 480) / 8} -7 ${34 + (y - 480) / 3} 0`} stroke="#eafff8" strokeWidth={3 + (y - 480) / 44} fill="none" strokeLinecap="round" opacity={0.6 + 0.35 * wave(t, 2, i * 0.23)} />; })}
        {/* perahu layar kecil */}<g transform={`translate(${620 + wave(t, 1) * 60} ${490 + wave(t, 3) * 3}) rotate(${wave(t, 3, 0.2) * 2})`}><path d="M-60 0H64L44 24H-40Z" fill="#d9472f" /><path d="M0 -4V-96L58 -10Z" fill="#fff" /><path d="M-6 -10V-80L-44 -10Z" fill="#ffd45c" /></g>
        <path d={shore(-6) + 'V1100H-20Z'} fill="#fff" /><path d={shore(22) + 'V1100H-20Z'} fill="#e6c98c" /><path d={shore(52) + 'V1100H-20Z'} fill="url(#sd)" />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 197) % 1920} cy={800 + ((i * 83) % 270)} r={2 + (i % 3)} fill={i % 2 ? '#d9a854' : '#fff6da'} />)}
        {/* bayang pokok & rumput bulat diragut */}
        <path d="M1470 936C1300 950 1000 990 700 1040" stroke="#c99a4c" strokeWidth={34} opacity={0.35} fill="none" strokeLinecap="round" />{[-30, 0, 30, 60, 100, -60].map((a, i) => <path key={a} transform={`translate(640 1046) rotate(${180 + a * 0.5}) scale(1 .35)`} d="M0 0C60 -40 160 -44 230 20C150 0 70 6 0 16Z" fill="#c99a4c" opacity={0.35} />)}
        <ellipse cx={960} cy={950} rx={560} ry={78} fill="#7fc24a" /><ellipse cx={960} cy={940} rx={540} ry={64} fill="#9bd65c" />
        {/* pokok kelapa */}
        <path d={tube(Array.from({length: 12}, (_, i) => tk(i / 11)), Array.from({length: 12}, (_, i) => 78 - i * 3.6))} fill="#b97a40" />{Array.from({length: 19}, (_, i) => { const u = (i + 0.5) / 19, p = tk(u), w = 38 - u * 20; return <path key={i} d={`M${f1(p[0] - w)} ${f1(p[1] + 4)}q${f1(w)} ${13} ${f1(w * 2)} -2`} stroke="#8a5424" strokeWidth={6} fill="none" strokeLinecap="round" />; })}<path d={curve(Array.from({length: 9}, (_, i): Pt => { const p = tk(i / 8.4); return [p[0] - 20 + i * 1.2, p[1]]; }), false)} stroke="#e0a868" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
        <g transform={`translate(${tk(1).map(f1).join(' ')})`}>{[-176, -150, -122, -94, -64, -34, -6, 20, 200].map((a, i) => <g key={a} transform={`rotate(${f1(a + wave(t, 2, i * 0.09) * 5 + wave(t, 1, 0.1) * 3)})`}><path d="M0 -8C80 -64 230 -60 330 40C300 34 290 44 276 34C262 24 250 38 236 26C222 14 208 30 192 18C176 8 164 24 148 14C130 4 118 20 100 12C80 6 60 18 0 14Z" fill={i % 2 ? '#2f9f55' : '#4fc067'} /><path d="M6 0C90 -40 210 -36 306 34" stroke="#c9f08a" strokeWidth={6} fill="none" /></g>)}{[[-30, 20], [4, 34], [36, 18], [12, 6]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={25} fill={i % 2 ? '#a8d94a' : '#7fb52f'} /><circle cx={x - 7} cy={y - 8} r={7} fill="#e9ffb0" opacity={0.7} /></g>)}</g>
        {/* tali */}
        <path d={curve(rope.map(([x, y]): Pt => [x, y + 26]), false)} stroke="#5f9a35" strokeWidth={9} fill="none" opacity={0.3} />{[0, 14, 28].map((q) => <path key={q} d={`M${nk[0] - 6} ${nk[1] - 14 + q}q46 14 92 -4`} stroke={q % 28 ? '#f3dcae' : '#d9b77a'} strokeWidth={13} strokeLinecap="round" fill="none" />)}
        {/* lembu */}
        <g transform={`translate(${CX} ${CY}) scale(${S})`}><ellipse cy={4} rx={230} ry={20} fill="#4f8a2c" opacity={0.42} />
          {P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={C[p.n]} />)}<g clipPath="url(#bd)"><path d="M-200 -190C-80 -140 60 -140 190 -210V-120H-200Z" fill="#c97a1c" opacity={0.3} /><path d={curve([[-150, -300], [-60, -310], [-30, -250], [-90, -210], [-160, -230]])} fill="#fff3d8" /><path d={curve([[10, -240], [60, -250], [70, -200], [20, -190]])} fill="#fff3d8" /></g>
          <g transform={P.find((p) => p.n === 'head')!.m}><path d="M22 -30C40 0 44 30 36 46" stroke="#d9472f" strokeWidth={9} fill="none" /><path d="M58 -2C54 20 52 34 56 50" stroke="#d9472f" strokeWidth={9} fill="none" /><path d="M30 6L56 18" stroke="#d9472f" strokeWidth={7} /><circle cx={27} cy={-8} r={2} fill="#fff" /></g></g>
        <path d={curve(rope, false)} stroke="#a87c3c" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={curve(rope, false)} stroke="#f7e3b4" strokeWidth={7} strokeDasharray="13 9" fill="none" />
        {(() => { const r = mulberry32(7); return Array.from({length: 110}, (_, i) => { const x = 440 + r() * 1060, y = 916 + r() * 90, h = 24 + r() * 40, s = wave(t, 2, -x / 800 + r() * 0.1) * 8, near = Math.abs(x - nz[0]) < 60 ? 0.6 : 1; return <path key={i} d={`M${f1(x - 5)} ${f1(y)}Q${f1(x + s * 0.3)} ${f1(y - h * 0.6)} ${f1(x + s)} ${f1(y - h * near)}Q${f1(x + 6)} ${f1(y - h * 0.4)} ${f1(x + 5)} ${f1(y)}Z`} fill={['#5fa835', '#7fc24a', '#4a8f2c', '#b9e07a'][i % 4]} />; }); })()}
        {/* ketam & kerang */}
        <g transform={`translate(${1640 + wave(t, 1, 0.3) * 130} 1010)`}>{[-1, 1].map((s) => <g key={s}><path d={`M${s * 24} -6L${s * 48} ${-20 + wave(t, 12, s * 0.2) * 5}L${s * 60} 6M${s * 24} 2L${s * 46} ${-4 + wave(t, 12, 0.3) * 5}L${s * 54} 16`} stroke="#c93a24" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cx={s * 46} cy={-34 + wave(t, 4, s * 0.1) * 5} r={13} fill="#e8553a" /><path d={`M${s * 10} -18V-34`} stroke="#c93a24" strokeWidth={5} /><circle cx={s * 10} cy={-38} r={7} fill="#fff" /><circle cx={s * 10 + 2} cy={-38} r={3.4} fill="#2a1008" /></g>)}<ellipse rx={34} ry={22} fill="#e8553a" /><path d="M-14 4q14 10 28 0" stroke="#8a1f10" strokeWidth={4} fill="none" /></g>
        <path d="M1780 940C1760 900 1800 880 1816 900C1832 880 1872 900 1852 940Z" fill="#ffb9a0" /><path d="M1816 938V904M1800 938L1796 906M1832 938L1838 906" stroke="#e8805f" strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
