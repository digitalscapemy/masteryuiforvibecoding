import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Blueprint rak suapan kambing: bahagian isometrik terpisah lalu bercantum semula, garis dimensi tanpa angka. */
const X0 = 600, Y0 = 630, S = 1.04;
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
const iso = (x: number, y: number, z: number): [number, number] => [X0 + (x - y) * 0.866 * S, Y0 + (x + y) * 0.5 * S - z * S];
const P = (p: [number, number][]) => 'M' + p.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join('L') + 'Z';
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; o?: number; hatch?: boolean}> = ({x, y, z, w, d, h, o = 1, hatch}) => {
  const top = P([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]), l = P([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]), r = P([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)]);
  return <g opacity={o} strokeLinejoin="round" stroke="#eaf4ff" strokeWidth={2.6}><path d={top} fill="#2f78c8" /><path d={l} fill="#1d59a6" /><path d={r} fill="#17498c" />{hatch && <path d={r} fill="url(#ht)" stroke="none" />}</g>;
};
const ease = (x: number) => x * x * (3 - 2 * x);
export const K019FeederBlueprint: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(TAU * t), e = (d: number) => ease(Math.max(0, Math.min(1, u * 1.5 - d))); // 0 cantum .. 1 terpisah
  const roof = e(0) * 118, rack = e(0.12) * 105, tray = e(0.2) * 90, leg = e(0.3) * 60, side = e(0.15) * 120;
  const L = 400, D = 190;
  const dash = (a: [number, number], b: [number, number], k: number) => <path key={k} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke="#9fd0ff" strokeWidth={2} strokeDasharray="9 9" strokeDashoffset={-t * 18 * 8} opacity={0.75 * u} />;
  const legs = [[0, 0], [L - 24, 0], [0, D - 24], [L - 24, D - 24]];
  const slats = Array.from({length: 11}, (_, i) => 18 + i * 34);
  const vline = (x: number, y: number, z: number, y2: number) => { const [a, b] = iso(x, y, z), [c, d] = iso(x, y2, z + 118); return <path key={x + '-' + y} d={`M${a} ${b}L${c} ${d}`} stroke="#eaf4ff" strokeWidth={7} strokeLinecap="round" />; };
  const vin = (x: number, y: number, z: number, y2: number) => { const [a, b] = iso(x, y, z), [c, d] = iso(x, y2, z + 118); return <path key={x + 'i' + y} d={`M${a} ${b}L${c} ${d}`} stroke="#2f78c8" strokeWidth={3} strokeLinecap="round" />; };
  const straw = Array.from({length: 46}, (_, i) => { const [a, b] = iso(24 + ((i * 53) % 350), 60 + ((i * 29) % 70), 196 + rack + ((i * 17) % 60)); const q = i * 1.9; return <path key={i} d={`M${a} ${b}l${Math.cos(q) * 38} ${Math.sin(q) * 20}`} stroke="#cfe6ff" strokeWidth={2.4} opacity={0.7} />; });
  const circ = (a: number, b: number, r: number, k: number) => <g key={k} transform={`translate(${a} ${b}) rotate(${t * 360 * (k % 2 ? 1 : -1)})`} fill="none" stroke="#9fd0ff" strokeWidth={2}><circle r={r} strokeDasharray={`${(r * TAU) / 24} ${(r * TAU) / 24}`} /><circle r={r * 0.72} opacity={0.6} /><path d={`M${-r * 1.25} 0H${r * 1.25}M0 ${-r * 1.25}V${r * 1.25}`} opacity={0.5} /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".45" r=".85"><stop offset="0" stopColor="#1f62b4" /><stop offset=".6" stopColor="#134a92" /><stop offset="1" stopColor="#0b2f66" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#8fc3ff" strokeWidth={1} opacity={0.18} /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#a9d3ff" strokeWidth={2} opacity={0.24} /></pattern>
          <pattern id="ht" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V12" stroke="#a9d3ff" strokeWidth={2} opacity={0.5} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke="#cfe6ff" strokeWidth={3} opacity={0.7} /><rect x={54} y={54} width={W - 108} height={H - 108} fill="none" stroke="#cfe6ff" strokeWidth={1.4} opacity={0.5} />
        {circ(1690, 210, 84, 1)}{circ(196, 200, 78, 2)}
        <path d={P([iso(-70, -60, 0), iso(L + 70, -60, 0), iso(L + 70, D + 60, 0), iso(-70, D + 60, 0)])} fill="none" stroke="#9fd0ff" strokeWidth={2} strokeDasharray="14 8" opacity={0.7} />
        {legs.map(([x, y], i) => dash(iso(x + 12, y + 12, 0), iso(x + 12, y + 12, 430 + roof), i))}
        {/* susunan dari bawah ke atas */}
        {legs.map(([x, y], i) => <Box key={i} x={x + (x ? leg : -leg)} y={y + (y ? leg : -leg)} z={0} w={24} d={24} h={120} hatch />)}
        <g><Box x={-14} y={-10} z={120 + tray * 0.4} w={L + 28} d={D + 20} h={14} />{[[-14, -10, L + 28, 12], [-14, -10, 12, D + 20]].map(([x, y, w, d], i) => <Box key={i} x={x} y={y} z={134 + tray * 0.4} w={w} d={d} h={36} />)}<Box x={L + 2} y={-10} z={134 + tray * 0.4} w={12} d={D + 20} h={36} hatch /><Box x={-14} y={D - 2} z={134 + tray * 0.4} w={L + 28} d={12} h={36} /></g>
        <Box x={-side} y={20} z={190 + rack * 0.5} w={12} d={D - 40} h={128} />
        <g>{slats.map((x) => vline(x, 70, 190 + rack, 6))}{slats.map((x) => vin(x, 70, 190 + rack, 6))}{straw}{slats.map((x) => vline(x, 104, 190 + rack, D - 10))}{slats.map((x) => vin(x, 104, 190 + rack, D - 10))}
          <Box x={0} y={0} z={306 + rack} w={L} d={10} h={12} /><Box x={0} y={D - 14} z={306 + rack} w={L} d={12} h={12} /><Box x={0} y={78} z={182 + rack} w={L} d={26} h={12} /></g>
        <Box x={L - 12 + side} y={20} z={190 + rack * 0.5} w={12} d={D - 40} h={128} hatch />
        {(() => { const z = 340 + roof, a = iso(-40, -40, z), b = iso(L + 40, -40, z), c = iso(L + 40, D + 40, z), d = iso(-40, D + 40, z), r1 = iso(-40, D / 2, z + 96), r2 = iso(L + 40, D / 2, z + 96); return <g stroke="#eaf4ff" strokeWidth={2.8} strokeLinejoin="round"><path d={P([a, b, r2, r1])} fill="#17498c" /><path d={P([b, c, r2])} fill="#1d59a6" /><path d={P([d, c, r2, r1])} fill="#3a86d6" />{Array.from({length: 13}, (_, i) => { const k = (i + 1) / 14; return <path key={i} d={`M${r1[0] + (r2[0] - r1[0]) * k} ${r1[1] + (r2[1] - r1[1]) * k}L${d[0] + (c[0] - d[0]) * k} ${d[1] + (c[1] - d[1]) * k}`} strokeWidth={1.8} opacity={0.7} />; })}</g>; })()}
        {/* garis dimensi tanpa angka */}
        {(() => { const a = iso(0, D + 110, 0), b = iso(L, D + 110, 0), c = iso(L + 110, 0, 0), d = iso(L + 110, D, 0), z0 = iso(-90, D + 20, 0), z1 = iso(-90, D + 20, 436 + roof); const line = (p: number[], q: number[], k: number) => <g key={k}><path d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#eaf4ff" strokeWidth={2.4} /><circle cx={p[0]} cy={p[1]} r={6} fill="#eaf4ff" /><circle cx={q[0]} cy={q[1]} r={6} fill="#eaf4ff" /><circle cx={p[0] + (q[0] - p[0]) * u} cy={p[1] + (q[1] - p[1]) * u} r={9} fill="none" stroke="#ffd76b" strokeWidth={3.4} /></g>; return [line(a, b, 1), line(c, d, 2), line(z0, z1, 3)]; })()}
        {[[iso(L + 40, D / 2, 436 + roof), 1130, 250], [iso(L - 12 + side, 60, 290 + rack * 0.5), 1190, 440], [iso(L + 24, D, 140), 1190, 630]].map(([p, x, y], i) => { const q = p as [number, number]; return <g key={i} stroke="#9fd0ff" strokeWidth={2.2} fill="none"><path d={`M${q[0]} ${q[1]}L${(x as number) - 60} ${y}H${x}`} /><circle cx={(x as number) + 26} cy={y as number} r={26} fill="#134a92" stroke="#eaf4ff" strokeWidth={3} />{Array.from({length: i + 1}, (_, k) => <circle key={k} cx={(x as number) + 26 + (k - i / 2) * 13} cy={y as number} r={4} fill="#ffd76b" stroke="none" />)}</g>; })}
        <g transform="translate(1570 935) scale(-1.42 1.42)" strokeLinejoin="round">{beast('goat', {h: 10 + wave(t, 2) * 7, j: 0.5 + 0.5 * wave(t, 8), w: wave(t, 3), e: wave(t, 2)}).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={p.n === 'eye' ? '#ffd76b' : p.n.startsWith('far') ? '#113f80' : '#1d59a6'} stroke="#eaf4ff" strokeWidth={2.2} />)}<path d="M-176 0H190" stroke="#9fd0ff" strokeWidth={2} strokeDasharray="10 7" /></g>
      </svg>
    </AbsoluteFill>
  );
};
