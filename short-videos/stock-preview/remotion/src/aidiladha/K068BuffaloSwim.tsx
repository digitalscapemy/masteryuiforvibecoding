import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Belahan air-udara: kerbau berenang menyeberang sungai, kaki mengayuh di bawah permukaan, buih dan ikan kecil mengiringi. */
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
const surf = (x: number, t: number) => 470 + 11 * Math.sin(TAU * (x / 640 - t * 2)) + 6 * Math.sin(TAU * (x / 320 - t * 4 + 0.3));
const FISH = (() => { const r = mulberry32(5); return Array.from({length: 16}, () => ({y: 720 + r() * 260, p: r(), s: 0.5 + r() * 0.7, k: 1, c: ['#ffd76b', '#ff9a5a', '#d9f3e6'][Math.floor(r() * 3)]})); })();
export const K068BuffaloSwim: React.FC = () => {
  const t = useT(), bob = wave(t, 2) * 8, X = 860, S = 1.86, BY = 830;
  const P = beast('buffalo', {g: t * 6, amp: 1.05, h: -20 + wave(t, 2, 0.2) * 4, e: wave(t, 3) * 1.2, w: wave(t, 3) * 0.6});
  const CA: Record<string, string> = {body: '#4f4a52', neck: '#4f4a52', leg: '#433e47', far: '#2e2a33', hoof: '#1e1b22', farhoof: '#15131a', head: '#565059', mark: '#2e2a33', jaw: '#433e47', ear: '#6b6470', horn: '#b9a784', eye: '#0f0d12', tail: '#433e47', tuft: '#1e1b22'};
  const CB: Record<string, string> = {body: '#2f6b66', neck: '#2f6b66', leg: '#2a605c', far: '#1d4a4a', hoof: '#153838', farhoof: '#112f30', head: '#347470', mark: '#1d4a4a', jaw: '#2a605c', ear: '#3f827c', horn: '#8fc4a8', eye: '#0f2a2a', tail: '#2a605c', tuft: '#153838'};
  const line = 'M-20 ' + f1(surf(-20, t)) + Array.from({length: 99}, (_, i) => `L${i * 20} ${f1(surf(i * 20, t))}`).join('');
  const buf = (C: Record<string, string>) => <g transform={`translate(${X} ${BY + bob}) rotate(-5) scale(${S})`}>{P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={C[p.n]} />)}</g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d9d0" /><stop offset="1" stopColor="#f7ecc4" /></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fc4a8" /><stop offset=".35" stopColor="#2a8f86" /><stop offset="1" stopColor="#0a3a44" /></linearGradient><clipPath id="up"><path d={line + 'V-20H-20Z'} /></clipPath><clipPath id="dn"><path d={line + 'V1100H-20Z'} /></clipPath><linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9ffd8" stopOpacity=".5" /><stop offset="1" stopColor="#e9ffd8" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1560} cy={170} r={76} fill="#fffbe4" /><circle cx={1560} cy={170} r={124 + 6 * wave(t, 1)} fill="#fffbe4" opacity={0.3} />
        {/* tebing jauh bergeser */}
        {[0, 1].map((k) => <g key={k} transform={`translate(${f1(k * 1920 - t * 1920)} 0)`}><path d="M0 330C200 250 420 280 640 330C860 260 1100 240 1320 320C1540 270 1760 280 1920 330V560H0Z" fill="#8fbf9a" />{Array.from({length: 15}, (_, i) => { const x = i * 128 + 30, y = 372 + (i % 3) * 14, s = 0.6 + (i % 4) * 0.16; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-7 90L-3 -20H6L9 90Z" fill="#5a6b4a" />{i % 2 ? <path d="M-80 0C-90 -50 -40 -90 0 -86C50 -96 96 -50 84 0C50 24 -50 24 -80 0Z" fill="#4f9470" /> : [-160, -125, -90, -55, -20].map((a) => <path key={a} transform={`translate(2 -20) rotate(${a + wave(t, 2, i * 0.1) * 3})`} d="M0 0C30 -20 80 -20 112 10C76 4 34 8 0 10Z" fill="#3f8260" />)}</g>; })}<path d="M0 420C300 404 700 430 1000 414S1600 404 1920 420V600H0Z" fill="#6fae7a" /></g>)}
        <g clipPath="url(#up)">{buf(CA)}<g transform={`translate(${X} ${BY + bob}) rotate(-5) scale(${S})`}><g transform={P.find((p) => p.n === 'head')!.m}><circle cx={29} cy={-11} r={2} fill="#fff" /><path d="M86 22q8 -3 9 7" stroke="#0f0d12" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
          {/* bangau menumpang */}<g transform={`translate(-60 -278) scale(${1 / S * 1.5})`}><path d="M-6 0V26M8 0V26" stroke="#e0912c" strokeWidth={4} /><path d="M-54 -8C-30 -34 20 -36 36 -14C30 6 -20 12 -54 -8Z" fill="#fffdf4" /><path d={`M22 -14C40 -26 ${22 + wave(t, 2) * 5} -46 34 -62C46 -70 58 -60 54 -50C44 -40 46 -20 28 -6Z`} fill="#fffdf4" /><path d="M54 -60l30 5l-30 5Z" fill="#f0a02c" /><circle cx={46} cy={-58} r={3} fill="#1a1210" /></g></g></g>
        {/* bawah air */}
        <g clipPath="url(#dn)"><rect width={W} height={H} fill="url(#wt)" />
          {Array.from({length: 8}, (_, i) => { const x = 60 + i * 260 + wave(t, 1, i * 0.17) * 46; return <path key={i} d={`M${x} 440L${x + 90} 440L${x - 110} 1100L${x - 330} 1100Z`} fill="url(#ry)" opacity={0.42 + 0.3 * wave(t, 2, i * 0.23)} />; })}
          {[0, 1].map((k) => <g key={k} transform={`translate(${f1(k * 1920 - ((t * 2) % 1) * 1920)} 0)`}><path d="M0 1010C240 970 480 1030 760 1000C1100 970 1400 1040 1920 1010V1100H0Z" fill="#0c4448" />{Array.from({length: 17}, (_, i) => { const x = i * 114 + 20; return <g key={i}>{[-22, -6, 10, 26].map((q, j) => { const h = 80 + ((i * 37 + j * 29) % 110), s = wave(t, 2, i * 0.11 + j * 0.06) * 16 - 24; return <path key={j} d={`M${x + q - 5} 1080C${x + q - 8} ${1080 - h * 0.5} ${x + q + s} ${1080 - h * 0.7} ${x + q + s * 1.6} ${1080 - h}C${x + q + s + 9} ${1080 - h * 0.6} ${x + q + 7} ${1080 - h * 0.4} ${x + q + 6} 1080Z`} fill={j % 2 ? '#1f7a62' : '#2f9470'} />; })}<ellipse cx={x + 66} cy={1050} rx={34} ry={20} fill="#145054" /></g>; })}</g>)}
          {FISH.map((f, i) => { const u = (f.p - t * f.k + 1) % 1, x = -80 + u * 2080, y = f.y + wave(t, 3, f.p) * 14; return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${-f.s} ${f.s})`}><path d="M-40 0C-20 -20 16 -20 38 0C16 20 -20 20 -40 0Z" fill={f.c} opacity={0.85} /><path d={`M-34 0L-62 ${-15 + wave(t, 12, f.p) * 5}L-56 0L-62 ${15 + wave(t, 12, f.p) * 5}Z`} fill={f.c} opacity={0.85} /><circle cx={22} cy={-4} r={3.4} fill="#0a3a44" /></g>; })}
          {buf(CB)}
          {Array.from({length: 56}, (_, i) => { const u = (t * (3 + (i % 2)) + i * 0.618) % 1, l = [X - 260, X + 250, X - 200, X + 180][i % 4], x = l - u * 190 + ((i * 29) % 90) - 40 + Math.sin(u * 9 + i) * 10, y = 880 + ((i * 41) % 100) - u * 400; return <g key={i} opacity={Math.min(1, u * 8) * 0.9}><circle cx={f1(x)} cy={f1(y)} r={4 + (i % 5) * 3} fill="#d8fff0" opacity={0.28} stroke="#eafff6" strokeWidth={2.4} /><circle cx={f1(x - 2 - (i % 5))} cy={f1(y - 2 - (i % 5))} r={1.6 + (i % 3) * 0.7} fill="#fff" /></g>; })}
        </g>
        {/* garis air & percikan */}
        <path d={line} stroke="#f2fff4" strokeWidth={9} fill="none" /><path d={line} stroke="#7fd9bf" strokeWidth={5} fill="none" transform="translate(0 11)" opacity={0.8} />
        {Array.from({length: 11}, (_, i) => { const u = (t * 3 + i / 11) % 1, x = X + 400 - u * 960; return <path key={i} d={`M${f1(x)} ${f1(surf(x, t) + 4)}q${30 + u * 20} -${15 * (1 - u)} ${70 + u * 30} 0`} stroke="#f2fff4" strokeWidth={7 * (1 - u) + 1} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}
        {Array.from({length: 18}, (_, i) => { const u = (t * 4 + i * 0.618) % 1, x = X + 330 + ((i * 23) % 80) + u * (40 + (i % 4) * 22), y = surf(x, t) - Math.sin(u * Math.PI) * (40 + (i % 5) * 16); return <circle key={i} cx={f1(x)} cy={f1(y)} r={3 + (i % 3) * 2} fill="#f2fff4" opacity={Math.sin(Math.PI * u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
