import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Malam gurun: unta melutut berehat di sisi khemah bulu hitam, api berkelip menerangi badan, asap naik ke langit berbintang. */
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
const FX = 1110, FY = 905;
const STAR = (() => { const r = mulberry32(21); return Array.from({length: 190}, () => [r() * W, r() ** 1.3 * 640, 0.8 + r() * 2.2, r(), 1 + Math.floor(r() * 3)]); })();
const DN: Record<string, string> = {body: '#8a5232', neck: '#94593a', head: '#a5673f', jaw: '#7a452a', mark: '#7a452a', ear: '#7a452a', eye: '#1a0d10', tail: '#6b3a26', tuft: '#4a2620'};
const flame = (t: number, s: number, k: number, p: number) => { const n = 9, l: Pt[] = [], r: Pt[] = []; for (let i = 0; i <= n; i++) { const u = i / n, w = Math.sin(Math.PI * Math.pow(u, 0.6)) * 58 * s * (1 - u * 0.45), x = (Math.sin(TAU * (t * k - u * 0.9 + p)) * 20 + Math.sin(TAU * (t * (k + 5) - u * 1.6 + p)) * 9) * u * s, y = -u * 210 * s * (1 + 0.1 * Math.sin(TAU * (t * (k - 2) + p))); l.push([x - w, y]); r.unshift([x + w, y]); } return curve([...l, ...r]); };
export const K096BedouinNight: React.FC = () => {
  const t = useT(), fl = 0.82 + 0.09 * wave(t, 11) + 0.06 * wave(t, 17, 0.3) + 0.03 * wave(t, 29, 0.6);
  const P = beast('camel', {h: 6 + wave(t, 1) * 5, j: 0.5 + 0.5 * wave(t, 9), w: 0, e: wave(t, 3)}).filter((p) => !['leg', 'hoof', 'far', 'farhoof', 'tail', 'tuft'].includes(p.n));
  const CS = 1.42, CX = 640, CY = 905 + 182 * CS;
  const dune = (y: number, a: number, w: number, p: number) => `M0 1080V${y}` + Array.from({length: 49}, (_, i) => `L${i * 40} ${f1(y + Math.sin((i * 40) / w + p) * a + Math.abs(Math.sin((i * 40) / (w * 1.7) + p)) * a * 0.5)}`).join('') + 'V1080Z';
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d0f33" /><stop offset=".45" stopColor="#23225c" /><stop offset=".7" stopColor="#4a3478" /></linearGradient><radialGradient id="gl"><stop offset="0" stopColor="#ffb347" stopOpacity=".85" /><stop offset=".3" stopColor="#ff7a2e" stopOpacity=".38" /><stop offset="1" stopColor="#ff7a2e" stopOpacity="0" /></radialGradient><radialGradient id="mw"><stop offset="0" stopColor="#a08fe0" stopOpacity=".34" /><stop offset="1" stopColor="#a08fe0" stopOpacity="0" /></radialGradient><radialGradient id="sm"><stop offset="0" stopColor="#8f84b0" /><stop offset="1" stopColor="#8f84b0" stopOpacity="0" /></radialGradient><radialGradient id="lt" gradientUnits="userSpaceOnUse" cx={(FX - CX) / CS} cy={(FY - 60 - CY) / CS} r="400"><stop offset="0" stopColor="#ffb866" stopOpacity=".95" /><stop offset=".45" stopColor="#ff8a3c" stopOpacity=".5" /><stop offset="1" stopColor="#ff8a3c" stopOpacity="0" /></radialGradient>
          <linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a356a" /><stop offset="1" stopColor="#2a2050" /></linearGradient><linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a4258" /><stop offset="1" stopColor="#241838" /></linearGradient>
          <clipPath id="cb">{P.filter((p) => p.n !== 'eye').map((p, i) => <path key={i} d={p.d} transform={p.m} />)}</clipPath></defs>
        <rect width={W} height={H} fill="url(#sk)" /><ellipse cx={760} cy={260} rx={900} ry={150} fill="url(#mw)" transform="rotate(-22 760 260)" /><ellipse cx={760} cy={260} rx={620} ry={70} fill="url(#mw)" transform="rotate(-22 760 260)" />
        {STAR.map(([x, y, r, p, k], i) => <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill={p < 0.2 ? '#ffd9b0' : '#fff'} opacity={(0.55 + 0.4 * wave(t, k * 2, p)).toFixed(3)} />)}
        {(() => { const u = Math.min(1, Math.max(0, (t - 0.4) / 0.09)), o = Math.sin(Math.PI * u); return <path d={`M${f1(300 + u * 420)} ${f1(120 + u * 150)}l-150 -54`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={o.toFixed(3)} />; })()}
        <circle cx={230} cy={210} r={66} fill="#fff0d0" /><circle cx={258} cy={192} r={58} fill="#17173f" />
        <path d={dune(690, 34, 260, 0.4)} fill="url(#d1)" /><path d={dune(770, 26, 330, 2.2)} fill="#33244f" /><path d={dune(850, 12, 420, 4)} fill="url(#d2)" />
        <ellipse cx={FX} cy={FY + 20} rx={780} ry={170} fill="url(#gl)" opacity={(fl * 0.85).toFixed(3)} />
        {/* khemah bulu hitam */}
        <g><path d="M1240 860L1330 600C1400 640 1440 640 1500 540C1560 630 1610 630 1680 556C1740 640 1800 650 1960 640V880H1240Z" fill="#14101f" />
          <path d="M1330 640C1400 670 1450 660 1500 588C1560 660 1610 664 1680 604C1740 676 1810 690 1960 684V872H1300Z" fill="#7a3324" /><path d="M1330 640C1400 670 1450 660 1500 588C1560 660 1610 664 1680 604C1740 676 1810 690 1960 684V872H1300Z" fill="url(#gl)" opacity={(fl * 0.6).toFixed(3)} transform="translate(0 0)" />
          {[0, 1, 2, 3].map((j) => <path key={j} d={`M1316 ${724 + j * 34}` + Array.from({length: 17}, (_, i) => `L${1336 + i * 40} ${724 + j * 34 + (i % 2 ? 9 : -9)}`).join('')} stroke={['#f2b632', '#1a1230', '#e8dcc0', '#d9472f'][j]} strokeWidth={8} fill="none" opacity={0.85} />)}
          {[[1330, 590], [1500, 530], [1680, 546]].map(([x, y]) => <path key={x} d={`M${x} ${y}V872`} stroke="#c98a4a" strokeWidth={12} strokeLinecap="round" />)}
          <path d={`M1200 ${716 + wave(t, 2) * 5}L1330 596C1400 640 1444 636 1500 536C1560 628 1612 626 1680 552C1740 636 1800 646 1960 636V${716 + wave(t, 2, 0.2) * 4}C1840 ${716 + wave(t, 2, 0.15) * 7} 1760 ${706 + wave(t, 2, 0.1) * 7} 1680 648C1620 ${700 + wave(t, 2, 0.05) * 7} 1560 700 1500 634C1450 ${700 + wave(t, 2) * 7} 1400 704 1330 676Z`} fill="#1a1428" />{[0, 1].map((k) => <path key={k} d={`M${1236 + k * 34} ${690 - k * 30}L1330 ${620 + k * 22}C1400 ${660 + k * 18} 1444 ${656 + k * 18} 1500 ${560 + k * 30}C1560 ${650 + k * 20} 1612 ${648 + k * 20} 1680 ${574 + k * 28}C1740 ${658 + k * 20} 1800 ${668 + k * 20} 1960 ${660 + k * 20}`} stroke={k ? '#5f4a78' : '#e8dcc0'} strokeWidth={k ? 5 : 7} strokeDasharray={k ? undefined : '26 14'} fill="none" opacity={0.75} />)}
          <path d="M1330 596L1150 872M1330 596L1210 880M1200 716L1130 868" stroke="#a08a6a" strokeWidth={4} />{[1150, 1130, 1210].map((x, i) => <path key={i} d={`M${x} ${858 + (i % 2) * 10}l-8 26`} stroke="#c98a4a" strokeWidth={8} strokeLinecap="round" />)}
          {/* bantal + tikar + tembikar */}<path d="M1330 874H1960V930H1290Z" fill="#8a2a2a" /><path d="M1310 902H1960" stroke="#f2b632" strokeWidth={9} strokeDasharray="22 16" /><path d="M1440 874C1420 830 1450 812 1510 816C1570 812 1590 834 1574 874Z" fill="#d9a03a" /><path d="M1590 874C1574 836 1600 818 1654 822C1710 818 1730 840 1714 874Z" fill="#3f6a9a" /><path d="M1780 874C1740 850 1750 800 1784 790V766H1826V790C1860 800 1870 850 1830 874Z" fill="#b5653a" /></g>
        {/* unta melutut */}
        <ellipse cx={610} cy={912} rx={330} ry={26} fill="#150e26" opacity={0.6} />
        <g transform={`translate(${CX} ${f1(CY)}) scale(${CS})`}>
          <g fill="#5a3024"><path d={tube([[84, -236], [146, -214], [136, -190], [60, -187]], [56, 36, 26, 24])} /><path d={tube([[-60, -240], [-26, -206], [-70, -190], [-150, -188]], [70, 46, 26, 20])} /></g>
          <path d={tube([[-134, -262], [-160, -240], [-168, -206], [-150 + wave(t, 2) * 10, -188]], [14, 10, 8, 14])} fill="#5a3024" />
          {P.map((p, i) => <path key={i} d={p.d} transform={p.m} fill={DN[p.n] ?? '#8a5232'} />)}
          <g fill="#7d482d"><path d={tube([[-104, -262], [-52, -222], [-84, -196], [-186, -190]], [86, 60, 32, 22])} /><path d={tube([[92, -258], [158, -216], [150, -194], [66, -190]], [66, 42, 30, 26])} /></g>
          <g clipPath="url(#cb)"><rect x={-300} y={-480} width={800} height={400} fill="url(#lt)" opacity={fl.toFixed(3)} /></g>
          {/* pelana */}<path d="M-92 -322C-54 -404 26 -408 62 -330L52 -232Q-16 -212 -84 -236Z" fill="#a3262c" /><path d="M-84 -290Q-14 -268 58 -292M-86 -254Q-16 -232 54 -254" stroke="#f2b632" strokeWidth={8} fill="none" /><path d="M-82 -272Q-14 -250 56 -273" stroke="#fff0d0" strokeWidth={6} strokeDasharray="10 9" fill="none" />{[-74, -48, -22, 4, 28, 48].map((x, i) => <path key={x} d={`M${x} ${-230 + Math.abs(i - 2.5) * -2}l${f1(wave(t, 2, i * 0.1) * 3)} 26`} stroke={i % 2 ? '#f2b632' : '#fff0d0'} strokeWidth={7} strokeLinecap="round" />)}<path d="M-92 -322C-54 -404 26 -408 62 -330L52 -232Q-16 -212 -84 -236Z" fill="url(#lt)" opacity={(fl * 0.55).toFixed(3)} />
          <g transform={P.find((p) => p.n === 'head')!.m}><path d="M44 -14C38 0 42 14 46 24M-12 -16C4 0 24 8 44 6" stroke="#f2b632" strokeWidth={5} fill="none" /><circle cx={46} cy={26} r={5} fill="#d9472f" /></g></g>
        {/* api */}
        <circle cx={FX} cy={FY - 60} r={300} fill="url(#gl)" opacity={fl.toFixed(3)} />
        {Array.from({length: 12}, (_, i) => { const u = (t * 2 + i / 12) % 1; return <ellipse key={i} cx={f1(FX + Math.sin(u * 5 + i * 0.4) * 34 * u + u * u * 150)} cy={f1(FY - 180 - u * 620)} rx={f1(26 + u * 96)} ry={f1(22 + u * 72)} fill="url(#sm)" opacity={(Math.sin(Math.PI * Math.sqrt(u)) * 0.24).toFixed(3)} />; })}
        <g transform={`translate(${FX} ${FY})`}><g transform="translate(0 6)">{[[-74, 8, 14], [70, 10, -16], [-30, 20, -6]].map(([x, y, a], i) => <g key={i} transform={`translate(${x * 0.3} ${y}) rotate(${a})`}><rect x={-92} y={-13} width={184} height={26} rx={12} fill="#4a261c" /><path d="M-70 -4H60" stroke="#ff8a3c" strokeWidth={5} opacity={fl.toFixed(3)} strokeDasharray="30 14 12 18" /></g>)}</g>
          <path d={flame(t, 1.08, 9, 0)} fill="#ff5a24" /><path d={flame(t, 0.7, 11, 0.4)} fill="#ff5a24" transform="translate(-42 4) rotate(-9)" /><path d={flame(t, 0.7, 10, 0.7)} fill="#ff5a24" transform="translate(42 4) rotate(9)" /><path d={flame(t, 0.76, 11, 0.2)} fill="#ff9d2e" transform="translate(0 4)" /><path d={flame(t, 0.46, 13, 0.5)} fill="#ffe27a" transform="translate(0 6)" />
          {Array.from({length: 11}, (_, i) => { const a = (i / 11) * TAU, x = Math.cos(a) * 128, y = 22 + Math.sin(a) * 26; return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={26} ry={18} fill={y < 22 ? '#3a2a3f' : '#4a364a'} stroke="#ff9d4a" strokeOpacity={0.4} strokeWidth={3} />; })}
          {Array.from({length: 20}, (_, i) => { const u = (t * (3 + (i % 3)) + i * 0.618) % 1; return <circle key={i} cx={f1(((i * 37) % 80 - 40) + Math.sin(u * 7 + i) * 34 * u)} cy={f1(-90 - u * 420)} r={f1(4.4 * (1 - u) + 0.6)} fill="#ffc24a" opacity={(Math.min(1, u * 8) * (1 - u)).toFixed(3)} />; })}</g>
        {/* teko */}<g transform="translate(1262 925)"><path d="M-30 0C-42 -40 -20 -56 -14 -78H14C20 -56 42 -40 30 0Z" fill="#d9a03a" /><path d="M-28 -36C-58 -46 -54 -74 -74 -80C-56 -92 -40 -70 -22 -60Z" fill="#d9a03a" /><path d="M26 -28C58 -30 54 -74 16 -70" stroke="#d9a03a" strokeWidth={8} fill="none" /><path d="M-16 -78H16L0 -104Z" fill="#b57d24" /><path d="M-22 -10C-30 -34 -14 -50 -8 -70" stroke="#fff0b0" strokeWidth={6} fill="none" opacity={fl} strokeLinecap="round" /></g>
        <path d={dune(1010, 10, 300, 1)} fill="#1a1230" />
      </svg>
    </AbsoluteFill>
  );
};
