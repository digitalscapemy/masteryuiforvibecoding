import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Udara tegak: unta kecil dari atas, bayang panjang berbentuk unta berjalan di atas riak pasir jingga. */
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
const DX = 1920 + 520; // jarak perjalanan satu loop di arah laluan
const CAM = [[0.04, 800, 1], [0.24, 850, 1.04], [0.44, 792, 0.98], [0.64, 846, 1.02], [0.84, 810, 0.82]];
const GR = (() => { const r = mulberry32(3); return Array.from({length: 900}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.8, d: r() > 0.5})); })();
export const K055CamelShadows: React.FC = () => {
  const t = useT(), A = 56, s0 = 1.1, step = (2 * A * s0) / 0.6, cyc = Math.round(DX / step);
  const rip = (y: number, i: number) => 'M-20 ' + f1(y) + Array.from({length: 33}, (_, k) => { const x = k * 62; return `L${x} ${f1(y + 15 * Math.sin(x / 190 + y / 130) + 8 * Math.sin(x / 74 - y / 60) + (i % 2) * 5)}`; }).join('');
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7ab4e" /><stop offset=".5" stopColor="#e88a2e" /><stop offset="1" stopColor="#c4651c" /></linearGradient><linearGradient id="dn" x1="0" y1="0" x2="1" y2=".7"><stop offset="0" stopColor="#7a3410" stopOpacity=".55" /><stop offset="1" stopColor="#7a3410" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sd)" />
        {Array.from({length: 40}, (_, i) => { const y = -20 + i * 29; return <g key={i}><path d={rip(y, i)} stroke="#c9661c" strokeWidth={7} fill="none" opacity={0.36} strokeLinejoin="round" /><path d={rip(y - 7, i)} stroke="#ffcf86" strokeWidth={4} fill="none" opacity={0.38} strokeLinejoin="round" /></g>; })}
        <path d="M-40 170C300 230 700 60 1100 90S1700 20 1960 60V-20H-40Z" fill="url(#dn)" /><path d="M-40 170C300 230 700 60 1100 90S1700 20 1960 60" stroke="#ffdca0" strokeWidth={6} fill="none" opacity={0.75} />
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.d ? '#a8500f' : '#ffd998'} opacity={0.5} />)}
        {/* jejak tapak */}
        {[[806, 1], [838, 1]].map(([y, s], k) => Array.from({length: 48}, (_, i) => <ellipse key={k + '-' + i} cx={i * 42 + (k % 2) * 20} cy={y + 24 + Math.sin(i / 5) * 5 + (i % 2) * 16} rx={7 * s} ry={5 * s} fill="#a8500f" opacity={0.42} />))}
        {CAM.map(([o, y, s], i) => {
          const x = ((o + t) % 1) * DX - 260, g = t * cyc + i * 0.29, P = beast('camel', {g, h: 6 + wave(t, cyc, i * 0.2) * 5, w: wave(t, 3, i * 0.2) * 0.5});
          const yy = y + wave(t, 1, i * 0.17) * 7, sw = wave(t, cyc, i * 0.29);
          return <g key={i}>
            {/* bayang memanjang: unta sisi dicondongkan ke bawah kanan */}
            <g transform={`translate(${f1(x)} ${f1(yy - 6)}) matrix(1 0 -0.24 1.36 0 0) scale(${s * s0} ${s * s0})`} fill="#4a1d10" opacity={0.86}>{P.filter((p) => p.n !== 'eye').map((p, j) => <path key={j} d={p.d} transform={p.m} />)}<path d="M-96 -304C-70 -330 -60 -372 -40 -396H16C36 -372 46 -330 84 -306L64 -262H-80Z" /></g>
            {/* unta dari atas */}
            <g transform={`translate(${f1(x)} ${f1(yy)}) scale(${s * s0})`}>
              {[[-98, 1], [-98, -1], [92, 1], [92, -1]].map(([lx, sd], j) => <ellipse key={j} cx={lx + Math.sin((g + [0, 0.5, 0.75, 0.25][j]) * Math.PI * 2) * 22} cy={sd * 17} rx={15} ry={8} fill="#a8713a" />)}
              <path d={tube([[-128, 0], [-150, sw * 5], [-172, sw * 9]], [12, 7, 9])} fill="#8f5c2c" /><path d={curve([[-136, 0], [-116, -26], [-50, -34], [30, -32], [104, -25], [128, 0], [104, 25], [30, 32], [-50, 34], [-116, 26]])} fill="#e3b06c" /><path d={curve([[-136, 0], [-116, 26], [-50, 34], [30, 32], [104, 25], [128, 0], [40, 12], [-60, 12]])} fill="#b9803f" opacity={0.7} />
              <path d={tube([[112, 0], [160, sw * 3], [206, sw * 5], [234, sw * 5]], [40, 24, 19, 22])} fill="#e3b06c" /><path d={curve([[226, sw * 5 - 12], [250, sw * 5 - 13], [284, sw * 5 - 7], [296, sw * 5], [284, sw * 5 + 7], [250, sw * 5 + 13], [226, sw * 5 + 12]])} fill="#cf9650" /><path d={`M232 ${sw * 5 - 12}l-9 -9M232 ${sw * 5 + 12}l-9 9`} stroke="#8f5c2c" strokeWidth={7} strokeLinecap="round" />
              <path d="M-74 -38H46V38H-74Z" fill={['#b3272d', '#1f6f7a', '#f2e2c0', '#8a2a5a', '#d9952c', '#2f5a9c'][i % 6]} /><path d="M-74 -38H46V-29H-74ZM-74 29H46V38H-74Z" fill="#f7d27c" />{[-54, -30, -6, 18, 38].map((q) => <path key={q} d={`M${q} -24l7 -7l7 7l-7 7ZM${q} 24l7 -7l7 7l-7 7Z`} fill="#fff1d0" opacity={0.85} />)}<ellipse cx={-14} rx={32} ry={18} fill="#c9954f" /><ellipse cx={-18} cy={-5} rx={20} ry={9} fill="#f3cd8f" />
            </g>
          </g>;
        })}
        {Array.from({length: 10}, (_, i) => { const u = (t * 2 + i / 10) % 1; return <path key={i} d={`M${-300 + u * 2500} ${80 + ((i * 197) % 960)}q90 -16 180 0t180 -4`} stroke="#ffe2ad" strokeWidth={5} fill="none" opacity={Math.sin(Math.PI * u) * 0.32} strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
