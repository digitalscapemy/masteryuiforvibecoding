import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Automaton kadbod: engkol memutar gear dan sesondol, batang tolak menganjak tiga biri-biri kadbod naik turun. */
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
const KR = '#c99a62', KD = '#8f6236', KL = '#e6c08c', RD = '#d2452f', CR = '#fff1da', BL = '#2f6f8f';
const Ed: React.FC<{d: string; f: string; th?: number; tr?: string}> = ({d, f, th = 10, tr}) => <g transform={tr}><path d={d} fill="#6b4522" transform={`translate(${th * 0.7} ${th})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.35} /></g>;
const gear = (n: number, r: number, h: number) => { const p: string[] = []; for (let i = 0; i < n; i++) for (const [a, q] of [[-0.3, r], [-0.17, r + h], [0.17, r + h], [0.3, r]]) { const b = ((i + a) / n) * TAU; p.push(`${f1(Math.cos(b) * q)} ${f1(Math.sin(b) * q)}`); } return 'M' + p.join('L') + 'Z'; };
export const K050CrankAutomaton: React.FC = () => {
  const t = useT(), K = 2, sh = t * TAU * K, CX = [560, 960, 1360], ecc = 50, AX = 800;
  const lift = (i: number) => -Math.sin(sh + (i * TAU) / 3) * ecc; // sesondol eksentrik
  const cols = [{b: CR, h: '#4a3226', horn: KR}, {b: RD, h: '#3a2018', horn: CR}, {b: CR, h: '#4a3226', horn: KR}];
  const sheep = (i: number) => { const P = beast('ram', {h: wave(t, K, i / 3 + 0.1) * 10, e: wave(t, K, i / 3)}), c = cols[i], g = (n: string[]) => P.filter((p) => n.includes(p.n)); return (
    <g transform={`translate(${CX[i]} ${392 + lift(i)}) rotate(${wave(t, K, i / 3 + 0.25) * 4}) scale(.98)`}>
      {[...g(['far', 'leg']), ...g(['tail'])].map((p, j) => <Ed key={j} d={p.d} f={p.n === 'tail' ? c.b : KD} th={7} />)}
      {g(['body']).map((p, j) => <Ed key={j} d={p.d} f={c.b} th={12} />)}{Array.from({length: 12}, (_, j) => { const a = j * 2.4, r = 16 + j * 7; const x = -8 + Math.cos(a) * r, y = -156 + Math.sin(a) * r * 0.55; return <path key={j} d={`M${f1(x - 11)} ${f1(y)}a12 12 0 1 1 15 9`} stroke={c.b === RD ? '#8a2418' : '#d9b98c'} strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {[...g(['neck']), ...P.filter((p) => p.m && !['eye', 'jaw', 'mark'].includes(p.n))].map((p, j) => <Ed key={'h' + j} d={p.d} tr={p.m} f={p.n === 'neck' ? c.b : p.n === 'horn' ? c.horn : c.h} th={6} />)}{g(['eye']).map((p, j) => <path key={'e' + j} d={p.d} transform={p.m} fill="#fff" />)}
      <circle cx={-8} cy={-96} r={11} fill="#d9b04a" stroke="#8a6518" strokeWidth={4} /><circle cx={-11} cy={-99} r={3} fill="#fff3c8" />
    </g>); };
  const flute = (x: number, y: number, w: number) => <g><rect x={x} y={y} width={w} height={26} fill={KL} /><path d={'M' + Array.from({length: Math.floor(w / 13) + 1}, (_, i) => `${x + i * 13} ${y + (i % 2 ? 22 : 4)}`).join('L')} stroke={KD} strokeWidth={4} fill="none" strokeLinejoin="round" /><path d={`M${x} ${y + 2}H${x + w}M${x} ${y + 25}H${x + w}`} stroke={KD} strokeWidth={4} /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fc3cf" /><stop offset="1" stopColor="#4f8fa3" /></linearGradient><linearGradient id="bx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5230" /><stop offset="1" stopColor="#54351c" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9d3b4" /><stop offset="1" stopColor="#b98f62" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#3a2412" stopOpacity=".6" /><stop offset="1" stopColor="#3a2412" stopOpacity="0" /></radialGradient>
          <pattern id="fb" width="240" height="160" patternUnits="userSpaceOnUse">{Array.from({length: 60}, (_, i) => <path key={i} d={`M${(i * 53) % 240} ${(i * 37) % 160}l${8 + (i % 5) * 4} ${(i % 3) - 1}`} stroke={i % 2 ? '#fff' : '#5a3a1c'} strokeWidth={1.6} opacity={0.2} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[0, 1, 2].map((i) => { const x = 300 + i * 640 + wave(t, 1, i * 0.3) * 60; return <g key={i}><path d={`M${x} -10V${66 + (i % 2) * 34}`} stroke="#fff" strokeWidth={3} opacity={0.6} /><Ed f="#fff" th={7} tr={`translate(${x} ${96 + (i % 2) * 34})`} d="M-96 24C-116 4 -76 -18 -52 -6C-42 -42 14 -44 28 -12C54 -28 90 -12 84 10C112 10 116 30 96 30H-84Z" /></g>; })}
        <rect y={960} width={W} height={120} fill="url(#tb)" /><path d="M0 960H1920" stroke="#fff3df" strokeWidth={5} /><ellipse cx={960} cy={988} rx={860} ry={44} fill="url(#sh)" />
        {/* batang tolak di belakang papan atas */}
        {CX.map((x, i) => <g key={x}><rect x={x - 9} y={310 + lift(i)} width={18} height={400} fill={KL} /><rect x={x - 9} y={310 + lift(i)} width={5} height={400} fill="#fff1d4" /></g>)}
        {sheep(0)}{sheep(2)}{sheep(1)}
        {/* rumput kadbod */}
        {Array.from({length: 30}, (_, i) => <Ed key={i} th={5} f={i % 2 ? '#6b9c4a' : '#4f8038'} d={`M${300 + i * 45} 566L${306 + i * 45 + wave(t, 2, i * 0.1) * 4} ${510 - (i % 3) * 13}L${318 + i * 45} 540L${330 + i * 45 + wave(t, 2, i * 0.1) * 4} ${516 - (i % 2) * 15}L${342 + i * 45} 566Z`} />)}
        {/* kotak */}
        <rect x={250} y={560} width={1420} height={410} fill="url(#bx)" />
        {/* aci */}
        <rect x={220} y={AX - 11} width={1520} height={22} rx={8} fill={KL} /><path d={`M220 ${AX - 6}H1740`} stroke="#fff1d4" strokeWidth={5} />
        {CX.map((x, i) => { const a = sh + (i * TAU) / 3, ex = Math.cos(a) * ecc, ey = -Math.sin(a) * ecc; return <g key={x}><rect x={x - 9} y={600} width={18} height={AX - 96 - 600 + lift(i)} fill={KL} /><Ed f={KR} th={8} d={`M${x - 72} ${f1(AX - 108 + lift(i))}H${x + 72}V${f1(AX - 86 + lift(i))}H${x - 72}Z`} /><g transform={`translate(${f1(x + ex)} ${f1(AX + ey)}) rotate(${f1((-a * 360) / TAU)})`}><circle cx={7} cy={10} r={84} fill="#3a2412" opacity={0.6} /><circle r={84} fill={i === 1 ? RD : KR} /><circle r={84} fill="none" stroke="#fff" strokeWidth={3} opacity={0.4} />{[0, 60, 120, 180, 240, 300].map((q) => <circle key={q} cx={Math.cos((q * TAU) / 360) * 54} cy={Math.sin((q * TAU) / 360) * 54} r={12} fill="#54351c" />)}<circle cx={-ecc} r={15} fill={CR} stroke={KD} strokeWidth={5} /></g></g>; })}
        {/* gear kiri */}
        <g transform={`translate(390 ${AX}) rotate(${(-sh * 360) / TAU})`}><Ed f={BL} th={7} d={gear(12, 56, 18)} /><circle r={18} fill={CR} stroke={KD} strokeWidth={5} /></g><g transform={`translate(390 ${AX + 112}) rotate(${(sh * 360) / TAU + 15})`}><Ed f="#d9b04a" th={7} d={gear(12, 40, 17)} /><circle r={12} fill={CR} stroke={KD} strokeWidth={5} /></g>
        {/* bingkai depan */}
        <path d="M250 560H1670V970H250ZM300 624V930H1620V624Z" fillRule="evenodd" fill={KR} /><path d="M300 624V930H1620V624Z" fill="none" stroke="#54351c" strokeWidth={7} /><path d="M250 560H1670V970H250Z" fill="none" stroke={KL} strokeWidth={4} />{flute(236, 552, 1448)}{flute(236, 950, 1448)}
        {[[275, 604], [1645, 604], [275, 930], [1645, 930]].map(([x, y], i) => <g key={i}><circle cx={x + 2} cy={y + 4} r={14} fill="#54351c" /><circle cx={x} cy={y} r={14} fill="#d9b04a" /><circle cx={x - 4} cy={y - 4} r={4} fill="#fff3c8" /></g>)}
        {[-1, 0, 1].map((i) => <Ed key={i} f={i ? CR : RD} th={5} tr={`translate(${960 + i * 90} 594) scale(${i ? 0.8 : 1})`} d={'M' + Array.from({length: 10}, (_, k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? 9 : 21; return `${f1(Math.cos(a) * q)} ${f1(Math.sin(a) * q)}`; }).join('L') + 'Z'} />)}
        {/* engkol kanan */}
        {(() => { const a = sh, hx = 1752, hy = AX - Math.sin(a) * 92, w = Math.cos(a) * 26; return <g><path d={`M1700 ${AX}H1752`} stroke={KL} strokeWidth={24} strokeLinecap="round" /><path d={`M${hx} ${AX}L${f1(hx + w)} ${f1(hy)}`} stroke="#6b4522" strokeWidth={34} strokeLinecap="round" transform="translate(5 8)" /><path d={`M${hx} ${AX}L${f1(hx + w)} ${f1(hy)}`} stroke={RD} strokeWidth={32} strokeLinecap="round" /><circle cx={hx} cy={AX} r={10} fill={CR} /><path d={`M${f1(hx + w)} ${f1(hy)}h78`} stroke="#6b4522" strokeWidth={38} strokeLinecap="round" transform="translate(4 7)" /><path d={`M${f1(hx + w)} ${f1(hy)}h78`} stroke={KL} strokeWidth={36} strokeLinecap="round" /><path d={`M${f1(hx + w)} ${f1(hy - 9)}h74`} stroke="#fff1d4" strokeWidth={7} strokeLinecap="round" /></g>; })()}
        <rect width={W} height={H} fill="url(#fb)" />
      </svg>
    </AbsoluteFill>
  );
};
