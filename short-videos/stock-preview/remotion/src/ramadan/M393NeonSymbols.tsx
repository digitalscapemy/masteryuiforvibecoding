import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lorong kedai malam: papan tanda neon bersimbol (teko, tanglung, ikan, bulan) menyala bergilir, pantulan pada jalan basah. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(393);
const VX = 960, VY = 500;
const C = {pk: '#ff3f9e', cy: '#35e8ff', ye: '#ffd23f', gr: '#4dffa6', or: '#ff8a3c', vi: '#a86bff'};
const SY: Record<string, string> = {
  pot: 'M-46 20C-46 -26 46 -26 46 20C46 44 26 54 0 54C-26 54 -46 44 -46 20ZM46 6C70 4 70 -26 88 -30M-46 4C-80 -2 -80 40 -42 36M-22 -14C-18 -30 18 -30 22 -14M0 -28V-38',
  moon: 'M32 -52A62 62 0 1 0 32 52A48 48 0 1 1 32 -52ZM44 -14L50 0L64 2L53 12L56 26L44 18L31 26L34 12L24 2L38 0Z',
  lamp: 'M0 -66V-48M-22 -46H22L42 0L22 46H-22L-42 0ZM-12 -46L-18 0L-12 46M12 -46L18 0L12 46M-42 0H42M-16 46L-8 62H8L16 46',
  fish: 'M-54 0C-30 -36 26 -36 48 0C26 36 -30 36 -54 0ZM48 0L78 -26V26ZM-30 -6h.1M-10 -24C2 -8 2 8 -10 24M12 -22C22 -8 22 8 12 22',
  cup: 'M-40 -10H40C40 30 24 50 0 50C-24 50 -40 30 -40 -10ZM40 0C66 -4 66 32 34 30M-54 62H54M-18 -26q-10 -12 0 -24M4 -26q-10 -12 0 -24M26 -26q-10 -12 0 -24',
  palm: 'M-4 62C0 20 4 -4 14 -24M14 -24C-4 -50 -36 -44 -46 -20M14 -24C-10 -34 -34 -14 -34 8M14 -24C30 -54 58 -48 66 -24M14 -24C36 -32 56 -12 54 10M14 -24C10 -46 24 -60 40 -62M4 -6h.1M22 -4h.1',
  star: 'M0 -60L17 -17L60 0L17 17L0 60L-17 17L-60 0L-17 -17ZM-34 -34L34 -34L34 34L-34 34Z',
  dome: 'M-50 50V4H-40C-46 -30 -10 -36 0 -62C10 -36 46 -30 40 4H50V50ZM-14 50V26A14 16 0 0 1 14 26V50M0 -62V-74M-50 4H50',
  bread: 'M-58 26C-70 -14 -30 -34 0 -34C30 -34 70 -14 58 26ZM-26 -20L-14 8M0 -26L12 4M26 -20L36 6',
};
type S = {side: number; z: number; y: number; s: string; c: string; k: number; p: number};
const SIGNS: S[] = [
  {side: -1, z: 1.0, y: -150, s: 'pot', c: C.pk, k: 1, p: 0}, {side: -1, z: 1.55, y: -330, s: 'moon', c: C.ye, k: 1, p: 0.2}, {side: -1, z: 1.62, y: -60, s: 'fish', c: C.cy, k: 2, p: 0.5}, {side: -1, z: 2.4, y: -270, s: 'cup', c: C.gr, k: 1, p: 0.35}, {side: -1, z: 2.5, y: 0, s: 'lamp', c: C.or, k: 2, p: 0.1}, {side: -1, z: 3.7, y: -210, s: 'star', c: C.vi, k: 1, p: 0.7}, {side: -1, z: 5.2, y: -110, s: 'dome', c: C.cy, k: 1, p: 0.15},
  {side: 1, z: 1.0, y: -290, s: 'lamp', c: C.or, k: 1, p: 0.55}, {side: 1, z: 1.08, y: -10, s: 'bread', c: C.ye, k: 2, p: 0.8}, {side: 1, z: 1.7, y: -190, s: 'dome', c: C.cy, k: 1, p: 0.05}, {side: 1, z: 2.3, y: -370, s: 'palm', c: C.gr, k: 1, p: 0.6}, {side: 1, z: 2.45, y: -60, s: 'pot', c: C.vi, k: 2, p: 0.4}, {side: 1, z: 3.6, y: -240, s: 'moon', c: C.pk, k: 1, p: 0.85}, {side: 1, z: 5.2, y: -80, s: 'cup', c: C.or, k: 1, p: 0.3},
].sort((a, b) => b.z - a.z);
const on = (t: number, k: number, p: number) => { const u = (t * k + p) % 1; const base = u < 0.72 ? 1 : 0.14; const fl = u < 0.05 ? (Math.sin(u * 420) > 0 ? 1 : 0.25) : u > 0.68 && u < 0.72 ? (Math.sin(u * 500) > 0 ? 0.35 : 1) : 1; const f = u > 0.985 ? 0.14 + (u - 0.985) * 40 : base; return Math.min(1, f * fl); };
const pr = (x: number, y: number, z: number) => [VX + x / z, VY + y / z];
const pp = (p: number[][]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
const Neon: React.FC<{d: string; c: string; o: number; w?: number}> = ({d, c, o, w = 5}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#3a3550" strokeWidth={w * 1.1} /><g opacity={o}><path d={d} stroke={c} strokeWidth={w * 6} opacity={0.1} /><path d={d} stroke={c} strokeWidth={w * 3.4} opacity={0.2} /><path d={d} stroke={c} strokeWidth={w * 1.7} opacity={0.75} /><path d={d} stroke="#fff" strokeWidth={w * 0.72} opacity={0.95} /></g></g>;
const RAIN = N(60, () => ({x: r() * W, p: r(), k: 5 + Math.floor(r() * 4), l: 20 + r() * 34}));

export const M393NeonSymbols: React.FC = () => {
  const t = useT(), WX = 860;
  return (
    <AbsoluteFill style={{background: '#0b0a1c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="sk" gradientUnits="userSpaceOnUse" cx={VX} cy={VY} r={700}><stop offset="0" stopColor="#5a2a7a" /><stop offset="0.5" stopColor="#241a4a" /><stop offset="1" stopColor="#0b0a1c" /></radialGradient>{Object.entries(C).map(([k, c]) => <radialGradient key={k} id={`g${k}`}><stop offset="0" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.14" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>)}<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1636" stopOpacity="0" /><stop offset="1" stopColor="#0b0a1c" stopOpacity="0.85" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {N(40, (i) => <circle key={i} cx={740 + (i * 97) % 440} cy={(i * 61) % 330} r={1.2 + (i % 3) * 0.6} fill="#fff" opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), i * 0.2)} />)}
        <g transform="translate(960 150) scale(0.9)"><Neon d="M45 -72A86 86 0 1 0 45 72A66 66 0 1 1 45 -72Z" c={C.ye} o={0.85 + 0.12 * wave(t, 2)} w={6} /></g>
        {/* menara hujung lorong */}
        <g fill="#160f30"><path d="M900 520V440C890 410 940 404 960 372C980 404 1030 410 1020 440V520ZM868 520V390L876 352L884 390V520ZM1036 520V390L1044 352L1052 390V520Z" /></g>{N(5, (i) => <rect key={i} x={914 + i * 20} y={466} width={10} height={24} rx={5} fill={C.ye} opacity={0.75} />)}
        {/* dinding kedai */}
        {[-1, 1].map((s) => <g key={s}>{N(7, (i) => 6 - i).map((i) => { const z0 = 0.62 + i * 0.86, z1 = z0 + 0.86, h = 700 + ((i * 137 + (s > 0 ? 80 : 0)) % 240), c = ['#1d1840', '#231a4a', '#19153a', '#281c4e'][(i + (s > 0 ? 1 : 0)) % 4]; const q = (x: number, y: number, z: number) => pr(s * x, y, z); return <g key={i}><polygon points={pp([q(WX, 420, z0), q(WX, -h, z0), q(WX, -h, z1), q(WX, 420, z1)])} fill={c} /><polygon points={pp([q(WX, -h, z0), q(WX + 300, -h, z0), q(WX + 300, 420, z0), q(WX, 420, z0)])} fill="#0e0b24" /><polygon points={pp([q(WX, -h, z0), q(WX, -h, z1), q(WX, -h + 26, z1), q(WX, -h + 26, z0)])} fill="#3a2c6a" />
          {N(3, (w) => N(2, (v) => { const a = z0 + 0.86 * (0.12 + w * 0.29), b = a + 0.86 * 0.17, y = -h + 80 + v * 150; return <polygon key={w + '-' + v} points={pp([q(WX, y, a), q(WX, y, b), q(WX, y + 90, b), q(WX, y + 90, a)])} fill={(w + v + i) % 3 ? '#2f2560' : '#ffb35a'} opacity={(w + v + i) % 3 ? 0.9 : 0.55 + 0.3 * wave(t, 1, i * 0.2 + w * 0.3)} />; }))}
          <polygon points={pp([q(WX, 150, z0 + 0.08), q(WX, 150, z1 - 0.08), q(WX, 420, z1 - 0.08), q(WX, 420, z0 + 0.08)])} fill="#0e0b24" /><polygon points={pp([q(WX, 166, z0 + 0.12), q(WX, 166, z1 - 0.12), q(WX, 404, z1 - 0.12), q(WX, 404, z0 + 0.12)])} fill={[C.or, C.pk, C.cy, C.vi][(i + (s > 0 ? 2 : 0)) % 4]} opacity={0.26 + 0.07 * wave(t, 2, i * 0.3)} />
          {N(5, (w) => { const a = z0 + 0.12 + (w / 5) * 0.62, b = a + 0.124; return <polygon key={w} points={pp([q(WX, 96, a), q(WX, 96, b), q(WX - 130, 156, b), q(WX - 130, 156, a)])} fill={w % 2 ? '#e9e2ff' : ['#c93a6a', '#2f7fa8', '#b8662a', '#5a3aa8'][(i + (s > 0 ? 1 : 0)) % 4]} opacity={0.75} />; })}</g>; })}</g>)}
        {/* jalan basah */}
        <polygon points={pp([pr(-WX, 420, 0.5), pr(-WX, 420, 6.6), pr(WX, 420, 6.6), pr(WX, 420, 0.5)])} fill="#141030" />
        {N(16, (i) => { const z = 0.6 + i * i * 0.026; return <path key={i} d={`M${pr(-WX, 420, z).join(' ')}L${pr(WX, 420, z).join(' ')}`} stroke="#2c2358" strokeWidth={3 / z} />; })}{N(11, (i) => <path key={i} d={`M${pr(-WX + i * 172, 420, 0.5).join(' ')}L${pr(-WX + i * 172, 420, 6.6).join(' ')}`} stroke="#241c4a" strokeWidth={2.4} />)}
        {/* pantulan papan tanda: jalur menegak berombak */}
        {SIGNS.map((q, i) => { const o = on(t, q.k, q.p), [x, y] = pr(q.side * (WX - 190), 420, q.z), key = Object.entries(C).find((e) => e[1] === q.c)![0]; return <g key={i} opacity={o}><ellipse cx={x} cy={y + 90 / q.z} rx={210 / q.z} ry={150 / q.z} fill={`url(#g${key})`} />{N(9, (k) => <ellipse key={k} cx={x + Math.sin(k * 2.1 + i) * 14 / q.z + wave(t, 3, k * 0.17 + i * 0.1) * 12 / q.z} cy={y + (14 + k * 24) / q.z} rx={(74 - k * 5) / q.z} ry={5.4 / q.z} fill={q.c} opacity={0.55 - k * 0.045} />)}</g>; })}
        {/* untaian lampu melintang */}
        {[5.4, 3.9, 2.8, 1.95, 1.3].map((z, j) => <g key={z}>{N(17, (i) => { const u = i / 16, [x, y] = pr(-WX + u * WX * 2, -470 + Math.sin(u * Math.PI) * (150 + wave(t, 1, j * 0.2) * 12), z), c = [C.ye, C.pk, C.cy][(i + j) % 3], o = 0.45 + 0.55 * wave(t, 3, i / 6 + j * 0.2); return <g key={i}><circle cx={x} cy={y} r={20 / z} fill={c} opacity={0.18 + 0.12 * o} /><circle cx={x} cy={y} r={7 / z} fill="#fff" opacity={0.7} /><circle cx={x} cy={y} r={9 / z} fill={c} opacity={0.6} /></g>; })}</g>)}
        {/* papan tanda neon tergantung */}
        {SIGNS.map((q, i) => { const o = on(t, q.k, q.p), s = 1 / q.z, [x, y] = pr(q.side * (WX - 190), q.y, q.z), [wx] = pr(q.side * WX, q.y, q.z), key = Object.entries(C).find((e) => e[1] === q.c)![0], sw = wave(t, 2, i * 0.13) * 1.6; return <g key={i}><path d={`M${wx} ${y - 104 * s}H${x}M${wx} ${y - 60 * s}L${x} ${y - 104 * s}`} stroke="#0a0818" strokeWidth={9 * s} fill="none" /><g transform={`translate(${x} ${y - 104 * s}) rotate(${sw}) translate(0 ${104 * s}) scale(${s})`}><circle r={250} fill={`url(#g${key})`} opacity={o} /><rect x={-112} y={-96} width={224} height={192} rx={26} fill="#120e2a" stroke="#2c2358" strokeWidth={5} opacity={0.94} /><g opacity={0.9}><Neon d="M-82 -80H82Q96 -80 96 -66V66Q96 80 82 80H-82Q-96 80 -96 66V-66Q-96 -80 -82 -80Z" c={i % 2 ? C.cy : C.pk} o={0.35 + 0.5 * o} w={3} /></g><Neon d={SY[q.s]} c={q.c} o={o} w={5.4} /></g></g>; })}
        {RAIN.map((q, i) => { const u = (t * q.k + q.p) % 1; return <path key={i} d={`M${q.x - u * 60} ${-60 + u * 1200}l-3 ${q.l}`} stroke="#c9c4ff" strokeWidth={2} opacity={0.22} />; })}<rect y={760} width={W} height={320} fill="url(#wt)" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
