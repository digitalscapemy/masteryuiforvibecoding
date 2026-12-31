import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Gaya cetakan blok kain; dhow berlayar lateen membawa dua unta di laut Arab, ikan melompat. */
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
/** Satu haiwan: warna ikut bahagian (body jadi lalai), kaki di (x,y). */
const Beast: React.FC<{k: Kind; x: number; y: number; s?: number; flip?: boolean; c: Record<string, string>; o?: Parameters<typeof beast>[1]; st?: string; sw?: number}> = ({k, x, y, s = 1, flip, c, o, st, sw = 3}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${flip ? -s : s} ${s})`}>
    {beast(k, o).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={c[p.n] ?? (p.n === 'farhoof' ? c.hoof : p.n === 'far' ? c.leg : undefined) ?? c.body} stroke={p.n === 'eye' ? undefined : st} strokeWidth={sw} strokeLinejoin="round" />)}
  </g>
);
const IK = '#1a2f5c', CR = '#fbf1da', IN = '#2c5aa0', TR = '#c9502e', TQ = '#4fa8a8', OC = '#e0a03c';
const CM = {body: OC, leg: OC, far: '#b3772a', hoof: '#5a3a1a', head: OC, mark: '#b3772a', jaw: '#c98a30', ear: '#b3772a', eye: IK, tail: OC, tuft: IK, neck: OC};
export const K061DhowCamels: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 14, rk = wave(t, 2, 0.2) * 2.8, puff = wave(t, 2, 0.05) * 20;
  // ombak sisik: barisan kipas bergerak
  const scale = (y: number, sp: number, r: number, i0: number) => { const n = Math.ceil(W / (r * 2)) + 3, off = ((t * sp * (i0 % 2 ? 1 : -1)) % 1 + 1) % 1; return <g key={y} transform={`translate(${f1(off * r * 4 - r * 5 + (i0 % 2) * r)} ${f1(y + wave(t, 2, i0 * 0.17) * 6)})`}>{Array.from({length: n + 3}, (_, i) => <g key={i} transform={`translate(${i * r * 2} 0)`}><path d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0V${r * 1.4}H${-r}Z`} fill={i % 2 ? IN : '#3f74b8'} stroke={CR} strokeWidth={5} />{[0.72, 0.46].map((k) => <path key={k} d={`M${-r * k} 0A${r * k} ${r * k} 0 0 1 ${r * k} 0`} fill="none" stroke={CR} strokeWidth={4} />)}<circle cy={-r * 0.12} r={r * 0.13} fill={i % 2 ? OC : TR} /></g>)}</g>; };
  const sail = `M-40 -620C${120 + puff} -520 ${300 + puff} -330 ${330 + puff * 0.7} -150C${180 + puff * 0.5} -110 -60 -110 -300 -136C-250 -300 -150 -480 -40 -620Z`;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="sl"><path d={sail} /></clipPath><pattern id="bt" width="64" height="64" patternUnits="userSpaceOnUse"><circle cx={16} cy={16} r={4} fill={TR} opacity={0.28} /><circle cx={48} cy={48} r={4} fill={TR} opacity={0.28} /></pattern><pattern id="gr" width="280" height="280" patternUnits="userSpaceOnUse">{Array.from({length: 110}, (_, i) => <circle key={i} cx={(i * 83) % 280} cy={(i * 131) % 280} r={0.8 + (i % 4) * 0.6} fill={CR} opacity={0.55} />)}</pattern></defs>
        <rect width={W} height={H} fill={CR} /><rect width={W} height={H} fill="url(#bt)" />
        {/* matahari berwajah kelopak */}
        <g transform="translate(1530 300)"><g transform={`rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d={i % 2 ? 'M-15 -132Q0 -214 15 -132Z' : 'M-18 -132L0 -196L18 -132Z'} fill={i % 2 ? OC : TR} />)}</g><circle r={134} fill={TR} /><circle r={112} fill={OC} /><g transform={`rotate(${-t * 45})`}>{Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0C26 -30 26 -70 0 -96C-26 -70 -26 -30 0 0Z" fill={i % 2 ? CR : TR} stroke={IK} strokeWidth={3} />)}</g><circle r={20} fill={IK} /></g>
        {/* awan bergulung */}
        {[0, 1, 2].map((i) => { const x = ((i * 0.37 + t) % 1) * 2500 - 300; return <g key={i} transform={`translate(${x} ${150 + (i % 2) * 150 + i * 20}) scale(${1 - i * 0.12})`}><path d="M-150 30H150A40 40 0 0 0 130 -44A56 56 0 0 0 30 -70A64 64 0 0 0 -90 -40A36 36 0 0 0 -150 30Z" fill={TQ} stroke={IK} strokeWidth={5} />{[[-90, 0, 30], [-20, -20, 40], [66, -14, 34]].map(([a, b, r], k) => <path key={k} d={`M${a - r} ${b + 10}a${r} ${r} 0 1 1 ${r * 1.7} ${r * 0.4}a${r * 0.5} ${r * 0.5} 0 1 1 ${-r * 0.8} ${-r * 0.5}`} stroke={CR} strokeWidth={5} fill="none" />)}</g>; })}
        {/* pelabuhan jauh */}
        <g transform="translate(60 690)"><path d="M-80 60V-40H40V-90H120V-30H210V-120H250V-30H350V20H460V60Z" fill="#f0dcb4" stroke={IK} strokeWidth={5} /><path d="M40 -90A40 40 0 0 1 120 -90Z" fill={TQ} stroke={IK} strokeWidth={5} /><path d="M206 -120H254L230 -166Z" fill={TR} stroke={IK} strokeWidth={5} />{[-50, 0, 60, 90, 160, 280, 320, 400].map((x, i) => <path key={i} d={`M${x} 40v-26a12 12 0 0 1 24 0v26Z`} fill={IK} />)}</g>
        {scale(760, 1, 62, 0)}{scale(806, 1, 62, 1)}
        <g transform={`translate(900 ${800 + bob}) rotate(${rk})`}>
          <path d="M-60 0L30 -640" stroke={IK} strokeWidth={26} strokeLinecap="round" /><path d="M-60 0L30 -640" stroke="#a8683a" strokeWidth={16} strokeLinecap="round" />
          <path d={sail} fill={CR} stroke={IK} strokeWidth={7} /><g clipPath="url(#sl)">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-340 ${-170 - i * 90}Q${60 + puff} ${-110 - i * 90} 420 ${-190 - i * 90}`} stroke={i % 2 ? TR : IN} strokeWidth={i % 2 ? 26 : 13} fill="none" />)}{Array.from({length: 22}, (_, i) => <path key={i} d={`M${-300 + (i % 8) * 88} ${-206 - Math.floor(i / 8) * 180}l13 -17l13 17l-13 17Z`} fill={OC} />)}</g>
          <path d="M-330 -112L-20 -660" stroke={IK} strokeWidth={15} strokeLinecap="round" /><path d={`M${330 + puff * 0.7} -150L470 -80M-330 -112L-430 -60`} stroke={IK} strokeWidth={5} fill="none" />
          <Beast k="camel" x={-240} y={-30} s={0.62} c={CM} st={IK} sw={6} o={{h: wave(t, 2, 0.1) * 10, w: wave(t, 4), j: 0.5 + 0.5 * wave(t, 8)}} /><Beast k="camel" x={150} y={-30} s={0.72} c={{...CM, body: '#d98a4a', neck: '#d98a4a', leg: '#d98a4a', head: '#d98a4a', tail: '#d98a4a'}} st={IK} sw={6} o={{h: 6 + wave(t, 2, 0.45) * 10, w: wave(t, 3), j: 0.5 + 0.5 * wave(t, 8, 0.4)}} />
          <path d="M-206 -240C-190 -262 -260 -262 -290 -240L-280 -196H-206Z" fill={TQ} stroke={IK} strokeWidth={5} /><path d="M176 -282C196 -306 106 -306 84 -280L94 -228H182Z" fill={TR} stroke={IK} strokeWidth={5} />
          <path d="M-560 -170L-470 -190L-420 -84C-250 -50 260 -50 440 -96L600 -190C590 -40 500 80 340 116H-330C-470 90 -540 -20 -560 -170Z" fill="#8a4a2c" stroke={IK} strokeWidth={8} /><path d="M-530 -92C-440 -30 -250 -10 0 -10S430 -30 586 -134" stroke={OC} strokeWidth={20} fill="none" /><path d="M-500 -20C-420 40 -250 56 0 56S400 44 548 -56" stroke={CR} strokeWidth={6} fill="none" strokeDasharray="22 14" />{Array.from({length: 15}, (_, i) => { const x = -430 + i * 62; return <path key={i} d={`M${x} ${-26 + ((x / 430) ** 2) * -26}l12 -15l12 15l-12 15Z`} fill={i % 2 ? TR : IK} />; })}<path d="M-560 -170L-470 -190L-462 -150L-548 -128Z" fill={OC} stroke={IK} strokeWidth={5} />
          <path d={`M30 -640q${70 + wave(t, 4) * 10} ${-10 + wave(t, 6) * 12} 120 ${14 + wave(t, 6, 0.2) * 10}q-60 10 -122 34Z`} fill={TR} stroke={IK} strokeWidth={5} />
        </g>
        {scale(868, 1, 74, 2)}
        {[0, 1].map((i) => { const u = (t * 2 + i * 0.5) % 1, x = 1330 + u * 330 + i * 60, y = 900 - Math.sin(u * Math.PI) * 190; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(-58 + u * 116)}) scale(${i ? 0.8 : 1})`}><path d="M-66 0C-40 -34 20 -34 58 0C20 34 -40 34 -66 0Z" fill={TQ} stroke={IK} strokeWidth={5} /><path d="M-60 0L-96 -28L-88 0L-96 28Z" fill={TR} stroke={IK} strokeWidth={5} /><circle cx={34} cy={-6} r={6} fill={IK} />{[-20, -2, 14].map((q) => <path key={q} d={`M${q} -16q10 16 0 32`} stroke={CR} strokeWidth={4} fill="none" />)}</g>; })}
        {scale(938, 2, 86, 3)}{scale(1020, 2, 98, 4)}
        <rect width={W} height={H} fill="url(#gr)" /><rect x={22} y={22} width={W - 44} height={H - 44} fill="none" stroke={IK} strokeWidth={9} /><rect x={38} y={38} width={W - 76} height={H - 76} fill="none" stroke={TR} strokeWidth={4} strokeDasharray={`${TAU * 3} 12`} />
      </svg>
    </AbsoluteFill>
  );
};
