import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cat air: lembu Bali merah bata berstokin putih di pematang sawah teres, air memantul langit, kabus gunung. */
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
const blob = (x: number, y: number, rx: number, ry: number, seed: number, n = 14, j = 0.18) => { const r = mulberry32(seed); return curve(Array.from({length: n}, (_, i): Pt => { const a = (i / n) * TAU, k = 1 + (r() - 0.5) * 2 * j; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; })); };
const Wash: React.FC<{d: string; c: string; o?: number; tr?: string}> = ({d, c, o = 0.5, tr}) => <g transform={tr}><path d={d} fill={c} opacity={o} /><path d={d} fill={c} opacity={o * 0.5} transform="translate(6 -5)" /><path d={d} fill="none" stroke={c} strokeWidth={3} opacity={o} /></g>;
const TER = [600, 660, 730, 812, 910, 1024];
const lip = (y: number, i: number) => (x: number) => y + 34 * Math.sin(x / (360 + i * 40) + i * 1.3) + 12 * Math.sin(x / 130 + i);
export const K070BaliCattle: React.FC = () => {
  const t = useT(), P = beast('cow', {h: 26 + wave(t, 1) * 12, j: 0.5 + 0.5 * wave(t, 9), w: wave(t, 3) * 0.9, e: wave(t, 2) * 1.2}), BODY = P.find((p) => p.n === 'body')!.d;
  const C: Record<string, string> = {body: '#b5562f', neck: '#b5562f', dewlap: '#a34a28', head: '#a84e2b', mark: '#4a2418', jaw: '#8f3f22', ear: '#c26a42', horn: '#5a4a40', leg: '#b5562f', far: '#8a4530', hoof: '#3a2620', farhoof: '#3a2620', tail: '#a34a28', tuft: '#33201a', eye: '#1a0f0b'};
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pp" cx=".4" cy=".3" r="1"><stop offset="0" stopColor="#fffdf7" /><stop offset="1" stopColor="#f2ecdd" /></radialGradient><clipPath id="bd"><path d={BODY} /></clipPath><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffdf7" stopOpacity="0" /><stop offset=".5" stopColor="#fffdf7" stopOpacity=".8" /><stop offset="1" stopColor="#fffdf7" stopOpacity="0" /></linearGradient>
          <pattern id="tx" width="220" height="220" patternUnits="userSpaceOnUse">{Array.from({length: 130}, (_, i) => <circle key={i} cx={(i * 67) % 220} cy={(i * 101) % 220} r={0.8 + (i % 4) * 0.5} fill={i % 2 ? '#fff' : '#7a6a4a'} opacity={i % 2 ? 0.45 : 0.1} />)}</pattern></defs>
        <rect width={W} height={H} fill="url(#pp)" />
        {[[500, 150, 460, 110, '#9fcfe0'], [1300, 110, 520, 100, '#b5dbe6'], [960, 260, 420, 80, '#fbd9bd'], [250, 300, 280, 70, '#f7cbc0']].map(([x, y, a, b, c], i) => <Wash key={i} d={blob((x as number) + wave(t, 1, i * 0.2) * 26, y as number, a as number, b as number, i + 3)} c={c as string} o={0.32} />)}
        <Wash d="M-20 640C100 560 210 420 330 330C380 296 420 300 470 350C580 460 700 560 840 610L1000 660H-20Z" c="#6f93a8" o={0.42} /><Wash d="M700 650C860 590 1000 500 1120 480C1260 490 1400 580 1600 560C1760 520 1880 560 1940 590V700H700Z" c="#7fae9a" o={0.4} />
        <rect y={500 + wave(t, 1) * 10} width={W} height={170} fill="url(#ms)" />
        {[[1180, 590, 1], [1300, 600, 0.8], [1720, 575, 1.2], [1840, 585, 0.95], [90, 600, 1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 30Q${6 + wave(t, 1, i * 0.2) * 3} -50 ${16 + wave(t, 1, i * 0.2) * 6} -120`} stroke="#8a6f50" strokeWidth={7} fill="none" opacity={0.75} />{[-170, -140, -105, -70, -35, 0].map((a, k) => <path key={a} transform={`translate(${16 + wave(t, 1, i * 0.2) * 6} -120) rotate(${a + wave(t, 2, i * 0.2 + k * 0.08) * 5})`} d="M0 0C24 -20 62 -18 92 10C60 6 26 8 0 8Z" fill={k % 2 ? '#4f8f5a' : '#7fb26a'} opacity={0.78} />)}</g>)}
        {/* teres: air + benteng hijau */}
        {TER.map((y, i) => { const f = lip(y, i), nx = i < 5 ? lip(TER[i + 1], i + 1) : () => 1120, d = 'M-20 ' + f1(f(-20)) + Array.from({length: 50}, (_, k) => `L${k * 40} ${f1(f(k * 40))}`).join('') + 'V1120H-20Z', g = 'M-20 ' + f1(f(-20)) + Array.from({length: 50}, (_, k) => `L${k * 40} ${f1(f(k * 40))}`).join('') + Array.from({length: 50}, (_, k) => { const x = 1960 - k * 40; return `L${x} ${f1(f(x) + 20 + i * 6)}`; }).join('') + 'Z';
          return <g key={i}><path d={d} fill="#fffdf7" /><path d={d} fill={['#b9dbe0', '#a9d3dd', '#9fcfd6', '#94c9d0', '#8cc3ca', '#84bcc4'][i]} opacity={0.75} />{Array.from({length: 11}, (_, k) => { const x = ((k * 197 + i * 90) % 1900), yy = f(x) + 32 + i * 7 + (k % 3) * (6 + i * 5), s = wave(t, 2, k * 0.13 + i * 0.2) * 16; return yy < nx(x) ? <path key={k} d={`M${f1(x + s)} ${f1(yy)}q30 -5 ${70 + i * 10} 0`} stroke={k % 3 ? '#fffdf7' : '#f7cbb0'} strokeWidth={4 + i} fill="none" opacity={0.55 + 0.4 * wave(t, 2, k * 0.21)} strokeLinecap="round" /> : null; })}
            <path d={g} fill="#6fa653" opacity={0.85} /><path d={g} fill="#3f7f48" opacity={0.4} transform={`translate(0 ${6 + i * 2})`} />
            {Array.from({length: 64}, (_, k) => { const x = k * 30.5 + (i % 2) * 14, h = 16 + i * 8 + ((k * 37) % 13), s = wave(t, 2, -x / 900 + i * 0.1) * (3 + i * 1.6), yy = f(x) + 7; return <path key={k} d={`M${f1(x - 3)} ${f1(yy)}Q${f1(x + s * 0.3)} ${f1(yy - h * 0.6)} ${f1(x + s - 5)} ${f1(yy - h)}M${f1(x + 2)} ${f1(yy)}Q${f1(x + s * 0.3 + 3)} ${f1(yy - h * 0.6)} ${f1(x + s + 7)} ${f1(yy - h * 0.86)}`} stroke={['#5f9a48', '#7fb857', '#4a8542', '#a3c95f'][k % 4]} strokeWidth={2.4 + i * 0.5} fill="none" strokeLinecap="round" opacity={0.85} />; })}</g>; })}
        {/* lembu di pematang */}
        <path d={blob(690, 962, 420, 30, 9)} fill="#2f5a38" opacity={0.42} />
        <g transform="translate(690 954) scale(1.5)">
          {['far', 'farhoof', 'tail', 'tuft', 'leg', 'hoof'].flatMap((n) => P.filter((p) => p.n === n).map((p, i) => <g key={n + i}><path d={p.d} fill="#fffdf7" /><path d={p.d} fill={C[n]} opacity={0.82} /><path d={p.d} fill="none" stroke={C[n]} strokeWidth={2.4} opacity={0.7} /></g>))}
          {/* stokin putih */}
          {P.filter((p) => p.n === 'leg' || p.n === 'far').map((p, i) => { return <g key={i}><clipPath id={`s${i}`}><path d={p.d} /></clipPath><rect x={-260} y={-104} width={520} height={92} fill="#fffaf0" clipPath={`url(#s${i})`} opacity={p.n === 'far' ? 0.72 : 1} /></g>; })}
          {['dewlap', 'body', 'neck'].flatMap((n) => P.filter((p) => p.n === n).map((p, i) => <g key={n + i}><path d={p.d} fill="#fffdf7" /><path d={p.d} fill={C[n]} opacity={0.86} /></g>))}
          <g clipPath="url(#bd)"><path d={blob(-150, -190, 60, 74, 4)} fill="#fffaf0" opacity={0.92} /><path d={blob(-20, -170, 170, 34, 5)} fill="#6b2a18" opacity={0.3} /><path d={blob(-30, -270, 150, 26, 6)} fill="#f3a878" opacity={0.5} /><path d={blob(80, -250, 60, 50, 7)} fill="#7a2f1a" opacity={0.26} /><path d="M-176 -292C-90 -304 0 -296 56 -304L86 -340" stroke="#33180f" strokeWidth={7} fill="none" opacity={0.6} /></g><path d={BODY} fill="none" stroke="#7a2f1a" strokeWidth={2.6} opacity={0.6} />
          {P.filter((p) => p.m).map((p, i) => <g key={i} transform={p.m}><path d={p.d} fill="#fffdf7" /><path d={p.d} fill={C[p.n]} opacity={0.9} /><path d={p.d} fill="none" stroke="#5a2414" strokeWidth={2} opacity={0.6} /></g>)}
          <g transform={P.find((p) => p.n === 'head')!.m}><circle cx={28} cy={-8} r={2} fill="#fff" /><path d="M76 44q10 6 18 0" stroke="#fffaf0" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" /></g>
        </g>
        {Array.from({length: 44}, (_, k) => { const x = 330 + k * 17, h = 50 + ((k * 41) % 50), s = wave(t, 2, -x / 900) * 9; return <path key={k} d={`M${x} 986Q${f1(x + s * 0.3)} ${986 - h * 0.6} ${f1(x + s)} ${986 - h}`} stroke={['#4a8542', '#7fb857', '#a3c95f'][k % 3]} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />; })}
        {Array.from({length: 6}, (_, i) => { const u = (t + i * 0.03) % 1, x = -100 + u * 2150 - i * 26, y = 240 + Math.sin(u * TAU) * 60 + (i % 3) * 30, f = wave(t, 10, i * 0.2) * 16; return <path key={i} d={`M${f1(x - 34)} ${f1(y - f)}Q${f1(x - 10)} ${f1(y - 10)} ${f1(x)} ${f1(y)}Q${f1(x + 10)} ${f1(y - 10)} ${f1(x + 34)} ${f1(y - f)}`} stroke="#5a7a8a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />; })}
        {[[1800, 130, 24], [1740, 190, 9], [80, 120, 14]].map(([x, y, r], i) => <path key={i} d={blob(x, y, r, r, i + 40, 8)} fill={['#b5562f', '#7fb26a', '#9fcfe0'][i]} opacity={0.4} />)}
        <rect width={W} height={H} fill="url(#tx)" />
      </svg>
    </AbsoluteFill>
  );
};
