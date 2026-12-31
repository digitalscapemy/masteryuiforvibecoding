import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Fatamorgana: kafilah unta di kuali garam dipotong jalur mendatar yang beralun, matahari gergasi, pantulan berkilau. */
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
const HZ = 690, N = 60; // jalur
const C = (a: string, b: string, r: string) => ({body: a, neck: a, head: a, jaw: b, mark: b, leg: a, far: b, hoof: b, farhoof: b, tail: b, tuft: b, ear: b, eye: '#fff0ea', rug: r});
const COL = [C('#7a1f52', '#5a1240', '#ffd45c'), C('#8c2a58', '#661a46', '#fff0ea'), C('#6a1a4c', '#4c0f38', '#ff8a5c')];
export const K090MirageCaravan: React.FC = () => {
  const t = useT();
  const herd = <g id="herd">{[0, 1, 2, 3, 4].map((i) => { const x = 560 + i * 215 + wave(t, 1, i * 0.05) * 16, s = [0.62, 0.68, 0.6, 0.66, 0.44][i], c = COL[i % 3]; return <g key={i}><Beast k="camel" x={x} y={HZ} s={s} c={c} o={{g: t * 8 + i * 0.27, h: wave(t, 8, i * 0.2) * 3, w: wave(t, 4, i * 0.2)}} />{i < 4 && <g transform={`translate(${f1(x)} ${HZ}) scale(${s})`}><path d="M-84 -330C-50 -400 20 -402 56 -330L40 -238Q-14 -222 -70 -240Z" fill={c.rug} /><path d="M-76 -286Q-14 -266 48 -286M-72 -262Q-14 -242 44 -262" stroke={c.body} strokeWidth={9} fill="none" />{[-60, -36, -12, 12, 34].map((q) => <path key={q} d={`M${q} -236l${f1(wave(t, 8, i * 0.2) * 5)} 24`} stroke={c.rug} strokeWidth={7} strokeLinecap="round" />)}</g>}{i < 4 && <path d={`M${f1(x + 238 * s)} ${f1(HZ - 392 * s)}Q${f1(x + 250 * s)} ${HZ - 130} ${f1(x + 215 - 100)} ${f1(HZ - 170)}`} stroke="#5a1240" strokeWidth={3} fill="none" opacity={0} />}</g>; })}</g>;
  // anjakan jalur: kuat berhampiran ufuk, tenang di atas
  const dx = (y: number, m: number) => { const d = Math.abs(y - HZ), k = m > 0 ? 7 + d * 0.13 : Math.max(0, 1 - d / 210) * 26; return k * (Math.sin(TAU * (t * 3 - y / 90)) * 0.7 + Math.sin(TAU * (t * 2 + y / 41)) * 0.45); };
  const top = 380, sh = (HZ - top) / 26, rows = Array.from({length: 26}, (_, i) => top + i * sh), low = Array.from({length: N - 26}, (_, i) => HZ + i * 9.4);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9fb0" /><stop offset=".55" stopColor="#ffc3bd" /><stop offset="1" stopColor="#fff0e6" /></linearGradient><linearGradient id="su" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff4f6a" /><stop offset="1" stopColor="#ff9a5c" /></linearGradient><linearGradient id="sa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6f0" /><stop offset=".4" stopColor="#ffd9d4" /><stop offset="1" stopColor="#f2a0b0" /></linearGradient>
          
          <g id="cv">{herd}</g>
          {rows.map((y, i) => <clipPath key={i} id={`a${i}`}><rect x={-200} y={f1(y)} width={2400} height={f1(sh + 0.7)} /></clipPath>)}{low.map((y, i) => <clipPath key={i} id={`b${i}`}><rect x={-200} y={f1(y)} width={2400} height={7.2} /></clipPath>)}</defs>
        <rect width={W} height={HZ + 4} fill="url(#sk)" />
        {/* matahari dipotong jalur, dua hujung bergetar */}
        {Array.from({length: 44}, (_, i) => { const y = 160 + i * 12.1, r = 270, d = y + 6 - 430; if (Math.abs(d) >= r || y > HZ) return null; const w = Math.sqrt(r * r - d * d), o = Math.max(0, (y - 380) / 310) * 26 * Math.sin(TAU * (t * 2 - y / 120)), gap = Math.max(0, (y - 330) / 360) * 5.5; return <rect key={i} x={f1(960 - w + o)} y={f1(y)} width={f1(w * 2)} height={f1(12.5 - gap)} rx={6} fill={`rgb(255,${Math.round(74 + i * 2.4)},${Math.round(104 - i * 0.4)})`} />; })}
        {/* gunung terapung */}
        {[[150, 300, 60], [1560, 420, 84], [1780, 260, 54]].map(([x, w, h], k) => <g key={k}>{Array.from({length: 9}, (_, i) => { const u = i / 8, y = HZ - 14 - h + u * h, ww = w * (0.25 + 0.75 * Math.sin(Math.min(1, u * 1.2) * Math.PI * 0.5)) * (u > 0.75 ? 1 - (u - 0.75) * 2.2 : 1); return <rect key={i} x={f1(x - ww / 2 + 12 * u * Math.sin(TAU * (t * 2 - y / 60)))} y={f1(y)} width={f1(ww)} height={h / 9 + 1} rx={4} fill="#e8839c" opacity={0.75} />; })}</g>)}
        {/* tanah garam */}
        <rect y={HZ} width={W} height={H - HZ} fill="url(#sa)" />{low.map((y, i) => { const r = 270, q = (y - HZ) * 1.5, d = 430 - (HZ - q) , a = Math.abs(d) < r ? Math.sqrt(r * r - d * d) : 0; return a ? <rect key={i} x={f1(960 - a * 0.92 + dx(y, 1) * 1.6)} y={f1(y)} width={f1(a * 1.84)} height={5.2} rx={2.6} fill="#ff7a72" opacity={(0.6 - i * 0.012).toFixed(2)} /> : null; })}
        {/* kafilah berjalur */}
        {rows.map((_, i) => <g key={i} clipPath={`url(#a${i})`}><use href="#cv" x={f1(dx(rows[i], 0))} /></g>)}
        {low.map((y, i) => <g key={i} clipPath={`url(#b${i})`} opacity={(0.62 - i * 0.016).toFixed(3)}><g transform={`translate(${f1(dx(y, 1))} ${HZ * 2}) scale(1 -1)`}><use href="#cv" /></g></g>)}
        {/* kilau ufuk */}
        {Array.from({length: 46}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, x = (i * 281) % 1920, y = HZ - 8 + ((i * 17) % 30); return <rect key={i} x={f1(x - 70 + Math.sin(TAU * t + i) * 20)} y={y} width={f1(60 + (i * 37) % 130)} height={3.4} rx={1.7} fill="#fff" opacity={(Math.sin(Math.PI * u) * 0.85).toFixed(3)} />; })}
        {/* retak garam heksagon berperspektif */}
        <g stroke="#e58a9e" strokeWidth={2.6} fill="none" opacity={0.6}>{Array.from({length: 7}, (_, j) => { const y = 830 + j * j * 5.6 + j * 9, h = 9 + j * 6, w = 52 + j * 25; return Array.from({length: Math.ceil(2000 / w / 1.5) + 1}, (_, i) => { const x = (i - 0.5) * w * 1.5 - 20, o = i % 2 ? h * 0.8 : 0; return <path key={j + '-' + i} d={`M${f1(x - w)} ${f1(y + o)}L${f1(x - w / 2)} ${f1(y + o - h * 0.8)}H${f1(x + w / 2)}L${f1(x + w)} ${f1(y + o)}`} opacity={0.3 + j * 0.1} />; }); })}</g>
      </svg>
    </AbsoluteFill>
  );
};
