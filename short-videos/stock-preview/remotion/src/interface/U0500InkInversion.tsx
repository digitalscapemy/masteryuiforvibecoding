// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mx = (a: number, b: number, k: number) => a + (b - a) * k;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');

/** titisan dakwat menterbalikkan halaman | bulatan dakwat merebak lalu surut | kertas | depan | dakwat cair | hitam, putih, merah | kiri */
export const U0500InkInversion: React.FC = () => {
  const t = (useT() + 0.28) % 1;
  const k = t < 0.5 ? ss(0.14, 0.46, t) : 1 - ss(0.62, 0.94, t), R = 1950 * k ** 1.6, cx = 1180, cy = 520, N = 420, rr = (a, r) => r * (1 + 0.1 * Math.sin(a * 5 + 1 + TAU * t) + 0.06 * Math.sin(a * 11 + 2 - TAU * t) + 0.035 * Math.sin(a * 23 + 4) + 0.01 * Math.sin(a * 41)), bl = (r) => pts(A(N, (i) => { const a = i * TAU / N, q = rr(a, r); return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }));
  const fall = ss(0.02, 0.14, t) ** 2, dy = mx(-120, cy, fall);
  const pg = (b, x, m) => <g><rect width={W} height={H} fill={b} /><rect x={140} y={120} width={60} height={60} rx={12} fill="#c9362b" /><rect x={224} y={140} width={150} height={20} rx={10} fill={x} />{[0, 1, 2].map((i) => <rect key={i} x={1400 + i * 130} y={142} width={90} height={14} rx={7} fill={m} />)}<rect x={140} y={360} width={620} height={58} rx={12} fill={x} /><rect x={140} y={442} width={470} height={58} rx={12} fill={x} />{[0, 1, 2].map((i) => <rect key={i} x={140} y={556 + i * 40} width={540 - i * 90} height={15} rx={7} fill={m} />)}<rect x={140} y={706} width={210} height={66} rx={33} fill="none" stroke={x} strokeWidth={6} /><circle cx={cx} cy={cy} r={250} fill="none" stroke={x} strokeWidth={34} strokeDasharray="1330 240" strokeLinecap="round" transform={`rotate(${-60 + 6 * wave(t, 1)} ${cx} ${cy})`} /><circle cx={cx} cy={cy} r={238} fill="none" stroke={m} strokeWidth={5} strokeDasharray="900 500" transform={`rotate(30 ${cx} ${cy})`} />{[0, 1, 2].map((i) => <rect key={i} x={140 + i * 560} y={900} width={500} height={6} rx={3} fill={m} />)}{[0, 1, 2].map((i) => <rect key={i} x={140 + i * 560} y={934} width={260 - i * 30} height={18} rx={9} fill={x} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#f5f2ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><clipPath id="c"><path d={bl(Math.max(0.1, R))} /></clipPath></defs>
        {pg('#f5f2ea', '#1b1a1c', '#c4bfb2')}
        {R > 1 && <><path d={bl(R * 1.05 + 16)} fill="#1b1a1c" opacity={0.18} /><path d={bl(R * 1.02 + 7)} fill="#1b1a1c" opacity={0.35} /><g clipPath="url(#c)">{pg('#17161a', '#f5f2ea', '#57545c')}</g>{A(16, (i) => { const r = mulberry32(i + 5), a = r() * TAU, d = rr(a, R) * (1.06 + r() * 0.16) + 16; return <circle key={i} cx={cx + d * Math.cos(a)} cy={cy + d * Math.sin(a)} r={(4 + r() * 14) * Math.min(1, R / 200) * (1 - ss(900, 1400, R))} fill="#1b1a1c" />; })}</>}
        {t > 0.02 && t < 0.15 && <path d={`M${cx} ${dy - 62}C${cx + 12} ${dy - 30} ${cx + 27} ${dy - 14} ${cx + 27} ${dy + 5}A27 27 0 0 1 ${cx - 27} ${dy + 5}C${cx - 27} ${dy - 14} ${cx - 12} ${dy - 30} ${cx} ${dy - 62}Z`} fill="#1b1a1c" />}
      </svg>
    </AbsoluteFill>
  );
};
