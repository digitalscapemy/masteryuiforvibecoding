import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buruj unta di langit gurun: bintang bersambung satu demi satu dengan garis perak, tahi bintang dan Bima Sakti. */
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
const OX = 1240, OY = 850, S = 1.75;
const N: Pt[] = ([[-138, -248], [-96, -310], [-50, -376], [-14, -408], [22, -384], [54, -322], [118, -272], [176, -246], [214, -306], [228, -376], [240, -424], [278, -420], [322, -396], [306, -384], [262, -386], [246, -330], [212, -232], [128, -206], [104, -110], [112, -4], [70, -200], [64, -96], [80, -2], [-60, -214], [-96, -110], [-84, -4], [-122, -218], [-140, -104], [-122, -2], [-166, -180]] as Pt[]).map(([x, y]) => [OX + x * S, OY + y * S]);
const E: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 19], [17, 20], [20, 21], [21, 22], [20, 23], [23, 24], [24, 25], [23, 26], [26, 27], [27, 28], [26, 0], [0, 29]];
const ST = (() => { const r = mulberry32(9); return Array.from({length: 620}, () => { const mw = r() > 0.55, x = r() * W, b = 640 - x * 0.36; return {x, y: mw ? b + (r() + r() + r() - 1.5) * 230 : r() * 860, r: 0.6 + r() ** 3 * 2.6, p: r(), k: 1 + Math.floor(r() * 3), c: ['#ffffff', '#cfe0ff', '#ffe9c4', '#c9c4ff'][Math.floor(r() * 4)]}; }); })();
export const K071CamelConstellation: React.FC = () => {
  const t0 = useT(), t = (t0 + 0.6) % 1, show = (i: number) => { const a = i / E.length * 0.42, u = Math.max(0, Math.min(1, (t - a) / 0.045)), o = Math.max(0, Math.min(1, (t - 0.86 - (i / E.length) * 0.08) / 0.05)); return {u, o: 1 - o}; };
  const sil = beast('camel', {}), glow = Math.max(0, Math.min(1, (t - 0.44) / 0.1)) * (1 - Math.max(0, Math.min(1, (t - 0.84) / 0.08)));
  const star = (x: number, y: number, r: number, k: number) => <g key={k} transform={`translate(${f1(x)} ${f1(y)})`}><circle r={r * 4.4} fill="url(#gl)" /><path d={`M0 ${-r * 3.2}L${r * 0.42} ${-r * 0.42}L${r * 3.2} 0L${r * 0.42} ${r * 0.42}L0 ${r * 3.2}L${-r * 0.42} ${r * 0.42}L${-r * 3.2} 0L${-r * 0.42} ${-r * 0.42}Z`} fill="#fff" /><circle r={r} fill="#fff" /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050a24" /><stop offset=".6" stopColor="#132a5c" /><stop offset="1" stopColor="#3a5a94" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#dbe9ff" stopOpacity=".85" /><stop offset=".3" stopColor="#9fc0ff" stopOpacity=".28" /><stop offset="1" stopColor="#9fc0ff" stopOpacity="0" /></radialGradient><radialGradient id="mw"><stop offset="0" stopColor="#b9b4ff" stopOpacity=".3" /><stop offset=".6" stopColor="#7f9ae6" stopOpacity=".12" /><stop offset="1" stopColor="#7f9ae6" stopOpacity="0" /></radialGradient><linearGradient id="d1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3f5f96" /><stop offset="1" stopColor="#14254f" /></linearGradient><linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3567" /><stop offset="1" stopColor="#070d26" /></linearGradient><linearGradient id="tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g transform="rotate(-20 960 300)">{[[300, 330, 700, 120], [900, 300, 800, 150], [1500, 320, 760, 130], [1000, 330, 500, 70], [500, 300, 400, 64]].map(([x, y, a, b], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={b * (1 + 0.05 * wave(t0, 1, i * 0.2))} fill="url(#mw)" />)}</g>
        {ST.map((s, i) => <circle key={i} cx={f1(s.x)} cy={f1(s.y)} r={f1(s.r)} fill={s.c} opacity={f1(0.35 + 0.65 * Math.abs(wave(t0, s.k, s.p)))} />)}
        {/* bayang halus badan unta */}
        <g transform={`translate(${OX} ${OY}) scale(${S})`} opacity={glow * 0.17}>{sil.filter((p) => p.n !== 'eye').map((p, i) => <path key={i} d={p.d} transform={p.m} fill="#a9c6ff" />)}</g>
        {E.map(([a, b], i) => { const {u, o} = show(i), p = N[a], q = N[b]; if (u <= 0 || o <= 0) return null; const x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u; return <g key={i} opacity={o}><path d={`M${f1(p[0])} ${f1(p[1])}L${f1(x)} ${f1(y)}`} stroke="#7fa6f0" strokeWidth={9} opacity={0.22} strokeLinecap="round" /><path d={`M${f1(p[0])} ${f1(p[1])}L${f1(x)} ${f1(y)}`} stroke="#d8e6ff" strokeWidth={2.8} strokeLinecap="round" />{u < 1 && <circle cx={x} cy={y} r={7} fill="#fff" />}</g>; })}
        {N.map(([x, y], i) => { const f = E.findIndex((e) => e[0] === i || e[1] === i), on = show(f), k = on.u * on.o; return star(x, y, (3.4 + (i % 4) * 0.9) * (0.75 + k * 0.6) * (1 + 0.16 * wave(t0, 3, i * 0.17)), i); })}
        {[[0.18, 420, 120, 1], [0.52, 900, 60, 0.7], [0.8, 260, 330, 0.8]].map(([c, x, y, s], i) => { const u = ((t0 - c + 1) % 1) / 0.07; if (u > 1) return null; return <g key={i} transform={`translate(${x - u * -420 * s} ${y + u * 200 * s}) rotate(25)`} opacity={Math.sin(Math.PI * u)}><rect x={-230 * s} y={-2.4} width={230 * s} height={4.8} rx={2.4} fill="url(#tl)" /><circle r={5} fill="#fff" /></g>; })}
        {/* bukit pasir */}
        <path d="M0 850C260 780 480 790 700 850C940 800 1300 820 1500 880C1680 840 1800 840 1920 860V1080H0Z" fill="#28427a" /><path d="M0 910C300 820 560 850 820 930C1060 860 1420 880 1920 960V1080H0Z" fill="url(#d1)" /><path d="M820 930C1060 860 1420 880 1920 960V1080H1100C1000 1030 920 980 820 930Z" fill="#0f1d44" opacity={0.65} /><path d="M0 910C300 820 560 850 820 930" stroke="#a9c6ff" strokeWidth={4} fill="none" opacity={0.55} />
        <path d="M0 1010C400 960 900 1040 1920 1000V1080H0Z" fill="url(#d2)" />
        {/* khemah kecil berlampu */}
        <g transform="translate(330 912)"><circle r={120} cy={-20} fill="url(#gl)" opacity={0.35} /><path d="M-90 20L-50 -46Q0 -30 0 -62Q0 -30 50 -46L90 20Z" fill="#0b1330" /><path d="M-20 20L0 -30L20 20Z" fill="#ffcf7a" opacity={0.85 + 0.12 * wave(t0, 7)} /></g>
      </svg>
    </AbsoluteFill>
  );
};
