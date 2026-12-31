import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Penunjuk angin lembu jantan tembaga atas bumbung genting: berayun dalam angin dengan ketebalan 3D ringan, awan retro laju. */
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
const VX = 1290, VY = 640;
export const K099BullVane: React.FC = () => {
  const t = useT(), yaw = 0.34 * wave(t, 1) + 0.2 * wave(t, 3, 0.15) + 0.07 * wave(t, 7), cs = Math.cos(yaw), sn = Math.sin(yaw), P = beast('cow', {h: -4});
  const cloud = (i: number) => { const sp = 1 + (i % 2), L = 2900, x = ((i * 0.23 + t * sp) % 1) * L - 480, y = [120, 330, 210, 470, 60, 400][i], s = [1.25, 0.8, 1, 0.62, 0.7, 1.05][i]; return <g key={i} transform={`translate(${f1(x)} ${y}) scale(${s})`}><path d="M-260 44C-330 44 -330 -14 -262 -14C-262 -72 -170 -88 -130 -50C-100 -116 20 -116 46 -54C96 -84 170 -62 172 -14C260 -22 280 44 208 44Z" fill="#fff6e2" /><path d="M-260 44C-300 44 -314 24 -304 6C-200 30 80 26 240 8C250 30 236 44 208 44Z" fill="#f2cfa8" /><path d="M-380 20H-300M250 66H380M-180 70H60" stroke="#fff6e2" strokeWidth={12} strokeLinecap="round" /></g>; };
  // satu lapisan plat rata pada kedalaman z
  const plate = (z: number, f: (n: string) => string, k: string, st?: string) => <g key={k} transform={`translate(${f1(VX + sn * z)} ${VY}) scale(${cs.toFixed(4)} 1)`}><g transform="translate(0 -52) scale(1.12)">{P.map((p, i) => p.n === 'eye' ? null : <path key={i} d={p.d} transform={p.m} fill={f(p.n)} stroke={st} strokeWidth={3} strokeLinejoin="round" />)}</g><path d="M-330 -52H330V-32H-330Z" fill={f('bar')} /><path d="M320 -84L410 -42L320 0L338 -42Z" fill={f('leg')} /><path d="M-330 -42L-300 -90H-410L-378 -42L-410 6H-300Z" fill={f('leg')} /></g>;
  const face = (n: string) => ({far: '#9c4f2a', farhoof: '#7a3a1e', leg: '#d9814a', hoof: '#b0602f', body: '#e8935a', neck: '#e8935a', head: '#f0a56a', jaw: '#c97340', mark: '#d9814a', ear: '#c97340', horn: '#ffd9a0', tail: '#c97340', tuft: '#a5552c', dewlap: '#d9814a', bar: '#e8935a'} as Record<string, string>)[n] ?? '#e8935a';
  const sh = (t * 3) % 1, tile = '#c9503a';
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f7fb8" /><stop offset="1" stopColor="#a4dde0" /></linearGradient><linearGradient id="po" x1="0" x2="1"><stop offset="0" stopColor="#7a3a1e" /><stop offset=".35" stopColor="#ffc08a" /><stop offset="1" stopColor="#8a4424" /></linearGradient><radialGradient id="ba" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffe6c4" /><stop offset=".4" stopColor="#e8935a" /><stop offset="1" stopColor="#7a3a1e" /></radialGradient><clipPath id="bd"><path d={P.find((p) => p.n === 'body')!.d} /></clipPath><clipPath id="rf"><path d="M620 1080L1236 836H1344L1960 1080Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#sk)" /><g transform="translate(330 300)"><g transform={`rotate(${t * 45})`}>{Array.from({length: 16}, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-16 -150L0 -1500L16 -150Z" fill="#fff2c4" opacity={0.14} />)}</g><circle r={118} fill="#ffe9a8" /><circle r={146 + wave(t, 2) * 5} fill="none" stroke="#ffe9a8" strokeWidth={10} opacity={0.5} /></g>
        {[0, 1, 2, 3, 4, 5].map(cloud)}
        {/* garis angin */}
        {Array.from({length: 9}, (_, i) => { const u = (t * (3 + (i % 3)) + i * 0.618) % 1, x = -500 + u * 2700, y = 90 + ((i * 139) % 700); return <path key={i} d={`M${f1(x)} ${y}q110 -26 220 0t220 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} pathLength={100} strokeDasharray="70 100" />; })}
        {/* daun ditiup */}
        {Array.from({length: 10}, (_, i) => { const u = (t * (3 + (i % 2)) + i * 0.37) % 1, x = -80 + u * 2100, y = 180 + ((i * 173) % 760) + Math.sin(u * TAU * 2 + i) * 60; return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(u * 720 + i * 50)}) scale(1 ${(0.5 + 0.5 * Math.abs(Math.sin(u * 20 + i))).toFixed(2)})`} d="M-22 0C-10 -16 12 -16 24 0C12 14 -10 14 -22 0Z" fill={i % 2 ? '#f2a33a' : '#d9633a'} />; })}
        {/* bumbung */}
        <path d="M600 1080L1236 828H1344L1980 1080Z" fill="#8a2f22" /><g clipPath="url(#rf)"><rect x={600} y={820} width={1400} height={270} fill={tile} />{Array.from({length: 8}, (_, j) => { const y = 846 + j * 34, w = 46; return Array.from({length: 32}, (_, i) => { const x = 1290 + (i - 16 + (j % 2) / 2) * w; return <path key={j + '-' + i} d={`M${x - 23} ${y - 14}V${y + 8}Q${x} ${y + 34} ${x + 23} ${y + 8}V${y - 14}Z`} fill={['#d9614a', '#c9503a', '#b84431', '#e0745a'][(i * 7 + j * 3) % 4]} stroke="#7a261a" strokeWidth={3.4} />; }); }).reverse()}</g><path d="M600 1080L1236 828M1344 828L1980 1080" stroke="#f7e3c4" strokeWidth={20} strokeLinecap="round" /><path d="M1212 826H1368L1352 862H1228Z" fill="#f7e3c4" stroke="#7a261a" strokeWidth={5} />
        {/* tiang + bebola + lengan arah */}
        <rect x={VX - 9} y={596} width={18} height={236} fill="url(#po)" /><circle cx={VX} cy={810} r={27} fill="url(#ba)" />
        <g>{[0, 1].map((k) => <g key={k} transform={`translate(${VX} 742) rotate(${k ? 13 : -9})`}><rect x={-128} y={-6} width={256} height={12} rx={6} fill={k ? '#c97340' : '#a5552c'} />{[-1, 1].map((s) => <circle key={s} cx={s * 134} r={16} fill="url(#ba)" />)}</g>)}<circle cx={VX} cy={742} r={22} fill="url(#ba)" />{[-1, 1].map((s) => <path key={s} d={`M${VX + s * 14} 700C${VX + s * 70} 706 ${VX + s * 66} 664 ${VX + s * 36} 668C${VX + s * 18} 672 ${VX + s * 26} 692 ${VX + s * 40} 688`} stroke="#c97340" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
        {/* lembu: tepi tebal, kemudian muka */}
        {Array.from({length: 9}, (_, i) => plate(-34 + i * 7.5, () => '#6b2f18', 'e' + i, '#6b2f18'))}{plate(34, face, 'f', '#a5552c')}
        <g transform={`translate(${f1(VX + sn * 34)} ${VY}) scale(${cs.toFixed(4)} 1)`}><g transform="translate(0 -52) scale(1.12)"><g clipPath="url(#bd)"><path d={`M${f1(-420 + sh * 900)} -400h70l-120 320h-70Z`} fill="#fff2d4" opacity={0.6} /><path d="M-190 -190C-60 -140 80 -150 180 -210V-120H-190Z" fill="#b0602f" opacity={0.55} /></g><path d="M-150 -272C-90 -286 -10 -276 50 -286" stroke="#ffd9a8" strokeWidth={9} fill="none" strokeLinecap="round" />{[[-140, -230], [-60, -190], [30, -196], [110, -230], [96, -316]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#8a4424" />)}<g transform={P.find((p) => p.n === 'head')!.m}><circle cx={26} cy={-5} r={8} fill="#5a2614" /></g></g>
          {[-250, -90, 90, 250].map((x) => <circle key={x} cx={x} cy={-42} r={6} fill="#8a4424" />)}</g>
        <circle cx={VX} cy={612} r={20} fill="url(#ba)" />
        {/* burung layang */}{[0, 1, 2].map((i) => { const u = (t + i * 0.09) % 1, f = wave(t, 16, i * 0.3); return <path key={i} transform={`translate(${f1(2050 - u * 2250)} ${f1(560 + i * 50 + Math.sin(u * TAU * 2) * 80)})`} d={`M-22 0C-8 -8 12 -6 34 6L46 -2L42 8L48 16C20 14 -8 10 -22 0ZM0 -2C6 ${f1(-26 * f)} 24 ${f1(-46 * f)} 44 ${f1(-52 * f)}C30 ${f1(-26 * f)} 24 ${f1(-8 * f)} 16 4Z`} fill="#1b3f5a" />; })}
      </svg>
    </AbsoluteFill>
  );
};
