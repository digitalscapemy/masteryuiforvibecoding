import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kawanan zebu pulang waktu senja, menghadap kamera di jalan tanah: debu bergulung, sinar matahari menembusi celah pokok. */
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
/** Muka depan haiwan, simetri x=0, dahi ~y -150, muncung ~y 150. e = gerak telinga, j = kunyah. */
const mir = (p: Pt[]): Pt[] => [...p, ...[...p].reverse().map(([x, y]): Pt => [-x, y])];
const flipP = (p: Pt[], s: number): Pt[] => p.map(([x, y]) => [x * s, y]);
const face = (k: 'ram' | 'goat' | 'cow' | 'buffalo' | 'camel', o: {e?: number; j?: number} = {}) => {
  const {e = 0, j = 0} = o, out: {n: string; d: string; s?: number}[] = [];
  const two = (n: string, f: (s: number) => string) => [-1, 1].forEach((s) => out.push({n, d: f(s), s}));
  const jx = j * 9;
  const head: Record<string, Pt[]> = {
    ram: [[24, -150], [66, -122], [80, -62], [66, 10], [50, 80], [44, 124], [22, 148]],
    goat: [[20, -146], [58, -120], [72, -66], [58, 6], [42, 80], [38, 120], [18, 142]],
    cow: [[30, -156], [84, -132], [94, -66], [72, 20], [60, 80], [74, 122], [52, 156], [20, 166]],
    buffalo: [[40, -148], [96, -120], [98, -56], [74, 24], [64, 80], [80, 122], [58, 156], [22, 166]],
    camel: [[18, -120], [52, -104], [66, -52], [54, 0], [56, 50], [64, 96], [44, 130], [14, 142]],
  };
  if (k === 'ram') two('horn', (s) => tube(flipP(Array.from({length: 15}, (_, i): Pt => { const a = -2.35 + i * 0.44, r = 92 - i * 4.4; return [118 + Math.cos(a) * r, -76 + Math.sin(a) * r]; }), s), Array.from({length: 15}, (_, i) => 54 - i * 3.4)));
  if (k === 'goat') two('horn', (s) => tube(flipP([[24, -132], [40, -200], [76, -262], [130, -300]], s), [32, 27, 18, 4]));
  if (k === 'cow') two('horn', (s) => tube(flipP([[62, -138], [116, -168], [150, -218], [146, -272]], s), [34, 30, 20, 4]));
  if (k === 'buffalo') two('horn', (s) => tube(flipP([[56, -128], [130, -124], [206, -150], [250, -216], [236, -280]], s), [48, 48, 38, 24, 4]));
  const E: Record<string, [Pt[], number[]]> = {
    ram: [[[66, -84], [112, -66 + e * 10], [160, -30 + e * 22]], [22, 40, 6]], goat: [[[60, -92], [112, -78 + e * 12], [166, -38 + e * 28]], [22, 44, 6]],
    cow: [[[80, -112], [138, -100 + e * 12], [198, -62 + e * 30]], [26, 56, 7]], buffalo: [[[84, -84], [140, -66 + e * 12], [196, -30 + e * 26]], [24, 52, 7]],
    camel: [[[40, -106], [62, -132 - e * 6], [72, -166 - e * 10]], [20, 30, 6]],
  };
  two('ear', (s) => tube(flipP(E[k][0], s), E[k][1]));
  two('inner', (s) => tube(flipP(E[k][0].map(([x, y]): Pt => [x + 6, y + 3]), s), E[k][1].map((v) => v * 0.5)));
  if (k === 'goat') out.push({n: 'beard', d: curve(mir([[2, 226 + j * 6], [18, 190 + j * 5], [30, 138]]))});
  out.push({n: 'jaw', d: curve(mir(head[k].slice(-3).map(([x, y]): Pt => [x * 0.8, y + 10 + j * 7])).map(([x, y]): Pt => [x + jx, y]))});
  out.push({n: 'head', d: curve(mir(head[k]))});
  const my = k === 'camel' ? 92 : 116, mw = k === 'cow' || k === 'buffalo' ? 68 : k === 'camel' ? 56 : 38, mh = k === 'cow' || k === 'buffalo' ? 44 : 32;
  out.push({n: 'muzzle', d: curve(mir([[mw * 0.5, my - mh], [mw, my - 4], [mw * 0.72, my + mh * 0.75], [mw * 0.2, my + mh]]))});
  two('nostril', (s) => tube(flipP([[mw * 0.34, my - 6], [mw * 0.52, my - 14]], s), [9, 12]));
  const ex = k === 'cow' ? 66 : k === 'buffalo' ? 72 : k === 'camel' ? 48 : 52, ey = k === 'camel' ? -58 : -62;
  two('eye', (s) => `M${s * ex - 13} ${ey}a13 12 0 1 0 26 0a13 12 0 1 0 -26 0Z`);
  two('glint', (s) => `M${s * ex - 1} ${ey - 4}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z`);
  return out;
};
const HD = [{x: 960, y: 640, s: 0.98, p: 0}, {x: 660, y: 596, s: 0.7, p: 0.35}, {x: 1262, y: 590, s: 0.72, p: 0.6}, {x: 480, y: 556, s: 0.5, p: 0.8}, {x: 830, y: 548, s: 0.5, p: 0.15}, {x: 1096, y: 544, s: 0.48, p: 0.5}, {x: 1430, y: 552, s: 0.5, p: 0.25}, {x: 720, y: 524, s: 0.34, p: 0.7}, {x: 960, y: 520, s: 0.33, p: 0.4}, {x: 1210, y: 522, s: 0.34, p: 0.9}].sort((a, b) => a.s - b.s);
const DU = (() => { const r = mulberry32(4); return Array.from({length: 74}, () => ({x: r(), y: r(), r: 70 + r() * 150, k: 1 + Math.floor(r() * 2), p: r(), z: r()})); })();
export const K069DustHerd: React.FC = () => {
  const t = useT();
  const cow = (h: (typeof HD)[0], i: number) => {
    const st = 5, g = (q: number) => wave(t, st, h.p + q), bob = Math.abs(wave(t, st, h.p)) * 12, sway = wave(t, st, h.p) * 9, d = (h.s - 0.33) / 0.65, dk = [Math.round(70 - d * 52), Math.round(32 - d * 22), Math.round(16 - d * 10)], ink = `rgb(${dk.join(',')})`, rim = `rgba(255,${Math.round(190 + d * 20)},110,${0.95})`;
    const leg = (x: number, q: number) => { const l = Math.max(0, g(q)); return <g><path d={tube([[x, 230], [x * 0.98, 330 - l * 20], [x * 0.94, 440 - l * 52]], [72, 46, 34])} fill={ink} /><path d={`M${x * 0.94 - 24} ${430 - l * 52}h48l6 30h-60Z`} fill={ink} /></g>; };
    return (
      <g key={i} transform={`translate(${f1(h.x + sway * h.s)} ${f1(h.y - 60 * h.s - bob * h.s)}) scale(${h.s})`}>
        <ellipse cx={0} cy={462 + bob} rx={230} ry={30} fill="#1a0803" opacity={0.6} />
        {leg(-104, 0)}{leg(104, 0.5)}
        <path d="M-190 60C-214 160 -196 280 -120 330C-60 352 60 352 120 330C196 280 214 160 190 60C170 -20 120 -50 74 -66C50 -130 -50 -130 -74 -66C-120 -50 -170 -20 -190 60Z" fill={ink} /><path d="M-190 60C-170 -20 -120 -50 -74 -66C-50 -130 50 -130 74 -66C120 -50 170 -20 190 60" stroke={rim} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={`M-46 170C-40 290 ${-20 + g(0.1) * 12} 350 ${g(0.1) * 16} 356C${20 + g(0.1) * 12} 350 40 290 46 170Z`} fill={ink} />
        <g transform={`translate(${g(0.2) * 6} ${70 + bob * 0.5}) rotate(${g(0.15) * 3}) scale(1.04)`}>{face('cow', {e: g(0.3) * 0.9, j: 0.3}).map((p, j) => { const rm = p.n === 'horn' || p.n === 'ear' || p.n === 'head'; return <path key={j} d={p.d} fill={p.n === 'eye' ? '#b06a30' : p.n === 'glint' ? ink : p.n === 'muzzle' ? `rgb(${dk.map((c) => Math.round(c * 1.5 + 14)).join(',')})` : p.n === 'nostril' ? '#0a0302' : p.n === 'inner' ? `rgb(${dk.map((c) => Math.round(c * 1.6 + 20)).join(',')})` : ink} stroke={rm ? rim : 'none'} strokeWidth={rm ? 3.6 : 0} strokeOpacity={p.n === 'head' ? 0.35 : 1} />; })}</g>
      </g>);
  };
  const dust = (lo: number, hi: number, key: string) => DU.map((d, i) => { if (d.z < lo || d.z >= hi) return null; const u = (t * d.k + d.p) % 1, x = -200 + d.x * 2320 + Math.sin(u * TAU + d.p * 9) * 60 + (d.x - 0.5) * u * 300, y = 1010 - d.y * 180 - u * (190 + d.y * 170), r = d.r * (0.5 + u * 1.2); return <circle key={key + i} cx={f1(x)} cy={f1(y)} r={f1(r)} fill="url(#du)" opacity={Math.sin(Math.PI * u) * (0.72 + d.z * 0.28)} />; });
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="sk" gradientUnits="userSpaceOnUse" cx={960} cy={330} r={1250}><stop offset="0" stopColor="#fff0b8" /><stop offset=".14" stopColor="#ffc658" /><stop offset=".42" stopColor="#e06a1c" /><stop offset=".75" stopColor="#7a2408" /><stop offset="1" stopColor="#2a0a04" /></radialGradient><radialGradient id="du"><stop offset="0" stopColor="#ffb458" stopOpacity=".8" /><stop offset=".6" stopColor="#e8842c" stopOpacity=".3" /><stop offset="1" stopColor="#e8842c" stopOpacity="0" /></radialGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".7" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9741f" /><stop offset=".4" stopColor="#8a3a10" /><stop offset="1" stopColor="#210a04" /></linearGradient><radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={960} cy={480} r={1150}><stop offset=".45" stopColor="#120402" stopOpacity="0" /><stop offset="1" stopColor="#120402" stopOpacity=".88" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={960} cy={330} r={104 + 3 * wave(t, 1)} fill="#fffbe6" />
        <path d="M0 520C400 490 700 505 960 500S1500 490 1920 520V1080H0Z" fill="url(#gd)" /><path d="M900 500H1020L1700 1080H220Z" fill="#e88a34" opacity={0.42} />
        {/* terowong pokok */}
        {[[70, 1.9], [330, 1.15], [500, 0.7], [1850, 1.95], [1590, 1.2], [1420, 0.72]].map(([x, s], i) => { const f = x > 960 ? -1 : 1, b = 520 + s * 160, c = `rgb(${[78, 28, 10].map((q) => Math.round(q * (1.25 - s * 0.5))).join(',')})`; return <g key={i} transform={`translate(${x} ${b}) scale(${f * s} ${s})`}><path d="M-34 20C-20 -120 -30 -260 20 -400L60 -396C30 -270 34 -120 44 20Z" fill={c} /><path d="M20 -330C60 -400 130 -430 210 -440L200 -424C140 -410 90 -380 52 -310Z" fill={c} />{Array.from({length: 17}, (_, k) => { const a = k * 2.4, q = 34 + k * 9; return <ellipse key={k} cx={70 + Math.cos(a) * q * 1.3 + wave(t, 1, i * 0.2 + k * 0.05) * 5} cy={-450 + Math.sin(a) * q * 0.6} rx={74} ry={44} fill={c} />; })}</g>; })}
        {[-152, -138, -121, -106, -92, -77, -62, -45, -30].map((a, i) => <path key={a} transform={`translate(960 330) rotate(${-a + wave(t, 1, i * 0.17) * 1.4})`} d="M90 -5L1300 -52L1300 52L90 5Z" fill="url(#ry)" opacity={0.3 + 0.16 * wave(t, 1 + (i % 2), i * 0.23)} />)}
        {dust(0, 0.35, 'a')}{HD.filter((h) => h.s < 0.4).map(cow)}{dust(0.35, 0.55, 'b')}{HD.filter((h) => h.s >= 0.4 && h.s < 0.6).map(cow)}{dust(0.55, 0.75, 'c')}{HD.filter((h) => h.s >= 0.6).map(cow)}{dust(0.75, 1.01, 'd')}
        {Array.from({length: 70}, (_, i) => { const u = (t * (1 + (i % 3)) + i * 0.618) % 1; return <circle key={i} cx={((i * 131) % 1920) + Math.sin(u * TAU + i) * 40} cy={960 - ((i * 53) % 300) - u * 420} r={1.4 + (i % 4)} fill="#ffe0a0" opacity={Math.sin(Math.PI * u) * 0.8} />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
