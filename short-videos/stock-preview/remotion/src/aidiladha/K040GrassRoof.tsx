import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gouache naif: kambing meragut di atas bumbung rumput rumah kayu merah, asap cerobong berpusar. */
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
/** Satu haiwan: warna ikut bahagian (body jadi lalai), kaki di (x,y). */
const Beast: React.FC<{k: Kind; x: number; y: number; s?: number; flip?: boolean; c: Record<string, string>; o?: Parameters<typeof beast>[1]; st?: string; sw?: number}> = ({k, x, y, s = 1, flip, c, o, st, sw = 3}) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${flip ? -s : s} ${s})`}>
    {beast(k, o).map((p, i) => <path key={i} d={p.d} transform={p.m} fill={c[p.n] ?? (p.n === 'farhoof' ? c.hoof : p.n === 'far' ? c.leg : undefined) ?? c.body} stroke={p.n === 'eye' ? undefined : st} strokeWidth={sw} strokeLinejoin="round" />)}
  </g>
);
const roof = (x: number) => (x < 1240 ? 430 + (1240 - x) * 0.33 : 430 + (x - 1240) * 0.33) - 12 * Math.sin(x / 60);
const GR = (() => { const r = mulberry32(5); return Array.from({length: 360}, () => { const x = 640 + r() * 1200; return {x, h: 20 + r() * 34, p: r(), c: ['#3f8f3c', '#5aa845', '#2f7a38', '#8cc152', '#b8d45a'][Math.floor(r() * 5)], d: r() * 50}; }).sort((a, b) => a.d - b.d); })();
const FL = (() => { const r = mulberry32(15); return Array.from({length: 60}, (_, i) => ({x: i < 22 ? 660 + r() * 1160 : r() * W, r: i < 22, y: 900 + r() * 150, s: 0.7 + r() * 0.7, c: ['#ffd84d', '#ffffff', '#ff7f6b', '#c98fe8'][Math.floor(r() * 4)], p: r()})); })();
const G = [{body: '#fff8ea', leg: '#e3cfae', far: '#b9a280', hoof: '#3a2c26', head: '#fff8ea', mark: '#e9a898', jaw: '#e3cfae', ear: '#f3b9a6', horn: '#8a7462', beard: '#fff', eye: '#20130c', tail: '#fff8ea'}, {body: '#5a3a2e', leg: '#43291f', far: '#2c1a14', hoof: '#160c08', head: '#fff3dc', mark: '#5a3a2e', jaw: '#e0cda9', neck: '#fff3dc', ear: '#5a3a2e', horn: '#c9ab80', beard: '#fff3dc', eye: '#20130c', tail: '#43291f'}];
export const K040GrassRoof: React.FC = () => {
  const t = useT();
  const flower = (x: number, y: number, s: number, c: string, p: number, k: number) => { const b = wave(t, 2, p) * 7 * s; return <g key={k}><path d={`M${f1(x)} ${f1(y)}q${f1(b * 0.3)} ${-26 * s} ${f1(b)} ${-48 * s}`} stroke="#2f7a38" strokeWidth={4 * s} fill="none" />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={f1(x + b)} cy={f1(y - 48 * s - 10 * s)} rx={7 * s} ry={11 * s} fill={c} transform={`rotate(${a + b} ${f1(x + b)} ${f1(y - 48 * s)})`} />)}<circle cx={f1(x + b)} cy={f1(y - 48 * s)} r={6 * s} fill="#e8952c" /></g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb3d9" /><stop offset="1" stopColor="#d8f0e6" /></linearGradient><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc152" /><stop offset="1" stopColor="#3f8f3c" /></linearGradient><linearGradient id="hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c23b2c" /><stop offset="1" stopColor="#9c2a22" /></linearGradient>
          <pattern id="br" width="320" height="180" patternUnits="userSpaceOnUse">{Array.from({length: 44}, (_, i) => <path key={i} d={`M${(i * 71) % 320} ${(i * 43) % 180}q${14 + (i % 4) * 8} ${(i % 7) - 3} ${36 + (i % 5) * 9} ${(i % 3) - 1}`} stroke={i % 2 ? '#fff' : '#1f3a2a'} strokeWidth={3} opacity={i % 2 ? 0.14 : 0.06} fill="none" strokeLinecap="round" />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {[0, 1, 2].map((i) => { const x = ((i * 0.36 + t) % 1) * 2600 - 350; return <path key={i} transform={`translate(${x} ${120 + i * 86}) scale(${1.25 - i * 0.2})`} d="M-160 34C-190 4 -120 -28 -88 -12C-74 -62 10 -66 34 -24C76 -50 134 -24 128 12C170 12 180 38 150 38Z" fill="#fffdf4" opacity={0.92} />; })}
        <path d="M-20 700L160 420L250 520L420 280L560 480L660 400L900 700Z" fill="#7fa8b8" /><path d="M420 280L560 480L500 460L450 500L400 440L340 470L346 384Z" fill="#fffdf4" /><path d="M160 420L226 494L180 486L140 510L112 494Z" fill="#fffdf4" />
        <path d="M-20 720C200 640 480 640 760 700C1100 620 1500 620 1940 700V900H-20Z" fill="#6fae5a" />
        {[70, 180, 300, 420, 540].map((x, i) => <g key={x} transform={`translate(${x} ${712 + (i % 2) * 14}) scale(${0.8 + (i % 3) * 0.15}) rotate(${wave(t, 1, i * 0.2) * 1.3})`}><rect x={-6} y={-20} width={12} height={26} fill="#6b4630" />{[0, 1, 2].map((k) => <path key={k} d={`M${-52 + k * 11} ${-16 - k * 40}L0 ${-92 - k * 38}L${52 - k * 11} ${-16 - k * 40}Z`} fill={['#23674a', '#2c7a55', '#378a60'][k]} />)}</g>)}
        <path d="M-20 860C400 800 900 830 1300 820S1800 830 1940 840V1100H-20Z" fill="url(#fd)" />
        {/* rumah */}
        <path d="M720 600L1240 424L1760 600V900H720Z" fill="url(#hs)" />{Array.from({length: 27}, (_, i) => <path key={i} d={`M${730 + i * 39} ${f1(Math.max(440, roof(730 + i * 39) + 40))}V900`} stroke="#7a1f1a" strokeWidth={5} opacity={0.55} />)}<path d="M720 890H1760V916H720Z" fill="#8f9aa0" /><path d="M722 600V900M1758 600V900" stroke="#fff4dc" strokeWidth={22} />
        {[[880, 700], [1470, 700]].map(([x, y], i) => <g key={i}><rect x={x - 14} y={y - 14} width={168} height={158} fill="#fff4dc" /><rect x={x} y={y} width={140} height={130} fill="#ffd98a" /><path d={`M${x + 70} ${y}v130M${x} ${y + 65}h140`} stroke="#fff4dc" strokeWidth={11} /><path d={`M${x} ${y}q36 40 0 ${90 + wave(t, 1, i * 0.4) * 8}ZM${x + 140} ${y}q-36 40 0 ${90 - wave(t, 1, i * 0.4) * 8}Z`} fill="#fff" opacity={0.85} /><rect x={x - 22} y={y + 140} width={184} height={30} rx={6} fill="#6b4630" />{[0, 1, 2, 3, 4].map((k) => flower(x + 8 + k * 31, y + 144, 0.75, ['#ff7f6b', '#ffd84d', '#fff'][k % 3], k * 0.17 + i * 0.3, k))}</g>)}
        <rect x={1156} y={680} width={168} height={222} fill="#fff4dc" /><rect x={1172} y={696} width={136} height={206} fill="#1f6f72" /><path d="M1240 696V902M1172 770H1308" stroke="#14504f" strokeWidth={5} /><circle cx={1262} cy={806} r={9} fill="#ffd84d" /><circle cx={1240} cy={572} r={42} fill="#fff4dc" /><circle cx={1240} cy={572} r={30} fill="#ffd98a" /><path d="M1210 572h60M1240 542v60" stroke="#fff4dc" strokeWidth={7} />
        {/* cerobong & asap */}
        <rect x={1500} y={336} width={84} height={190} fill="#8f9aa0" />{[0, 1, 2, 3].map((j) => <path key={j} d={`M1500 ${366 + j * 40}h84M${1528 + (j % 2) * 28} ${346 + j * 40}v20`} stroke="#66727a" strokeWidth={5} />)}<rect x={1488} y={322} width={108} height={26} rx={5} fill="#66727a" />
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1, x = 1542 + u * 190 + Math.sin(u * 7) * 26, y = 316 - u * 300, r = 18 + u * 54; return <g key={i} opacity={Math.min(1, u * 8) * (1 - u)}><circle cx={f1(x)} cy={f1(y)} r={f1(r)} fill="#fff" /><path d={`M${f1(x - r * 0.5)} ${f1(y)}a${f1(r * 0.45)} ${f1(r * 0.45)} 0 1 1 ${f1(r * 0.6)} ${f1(r * 0.35)}`} stroke="#b9cdd6" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
        {/* bumbung tanah + rumput */}
        <path d={`M620 ${roof(620) + 24}` + Array.from({length: 63}, (_, i) => `L${620 + i * 20} ${f1(roof(620 + i * 20))}`).join('') + `L1860 ${roof(1860) + 44}L1240 ${476}L620 ${roof(620) + 44}Z`} fill="#6b4630" /><path d={`M620 ${roof(620)}` + Array.from({length: 63}, (_, i) => `L${620 + i * 20} ${f1(roof(620 + i * 20) - 8)}`).join('') + Array.from({length: 63}, (_, i) => `L${1860 - i * 20} ${f1(roof(1860 - i * 20) + 22 + (i % 2) * 7)}`).join('') + 'Z'} fill="#3f8f3c" />
        {FL.filter((f) => f.r && Math.abs(f.x - 1540) > 60).map((f, i) => flower(f.x, roof(f.x) + 4, f.s * 0.8, f.c, f.p, i))}
        <g transform={`rotate(-17.6 960 ${roof(960)})`}><Beast k="goat" x={960} y={roof(960) + 4} s={0.98} c={G[0]} o={{h: 46 + wave(t, 2) * 9, j: 0.5 + 0.5 * wave(t, 10), w: wave(t, 4), e: wave(t, 3)}} /></g>
        <g transform={`rotate(4 1255 430)`}><Beast k="goat" x={1262} y={440} s={0.8} flip c={G[1]} o={{h: -4 + wave(t, 1) * 7, j: 0.5 + 0.5 * wave(t, 8), w: wave(t, 5), e: wave(t, 4)}} /></g>
        <g transform={`rotate(17.6 1690 ${roof(1690)})`}><Beast k="goat" x={1700} y={roof(1690) + 4} s={0.52} c={G[0]} o={{h: 30 + wave(t, 3) * 12, w: wave(t, 8), e: wave(t, 5)}} /></g>
        {GR.map((g, i) => { const y = roof(g.x) + 6 + g.d * 0.4, s = wave(t, 2, -g.x / 700 + g.p * 0.1) * 7 + 3; return <path key={i} d={`M${f1(g.x - 4)} ${f1(y)}Q${f1(g.x + s * 0.3)} ${f1(y - g.h * 0.6)} ${f1(g.x + s)} ${f1(y - g.h)}Q${f1(g.x + 5)} ${f1(y - g.h * 0.4)} ${f1(g.x + 5)} ${f1(y)}Z`} fill={g.c} />; })}
        {/* tangga & laluan */}
        <path d="M1172 902C1150 960 1040 1000 980 1090H1330C1330 1010 1310 960 1308 902Z" fill="#e3cfa0" />{[[1210, 940], [1170, 984], [1230, 1030]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={42} ry={13} fill="#b9b4a6" />)}
        <path d="M640 905L742 590M694 905L790 575" stroke="#d9a66a" strokeWidth={13} strokeLinecap="round" />{[0.1, 0.26, 0.42, 0.58, 0.74, 0.9].map((k) => <path key={k} d={`M${640 + 102 * k} ${905 - 315 * k}L${694 + 96 * k} ${905 - 330 * k}`} stroke="#b97f45" strokeWidth={11} strokeLinecap="round" />)}
        {FL.filter((f) => !f.r).map((f, i) => (f.x > 960 && f.x < 1360 ? null : flower(f.x, f.y, f.s * 1.3, f.c, f.p, i)))}
        <rect width={W} height={H} fill="url(#br)" />
      </svg>
    </AbsoluteFill>
  );
};
