import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: rod bakteria memanjang, dinding genting di tengah, jadi dua; kedua-dua anak hanyut lalu pusingan disambung nod lain. */
const r = mulberry32(315);
const E = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const B = [[560, 560, -24, 1.5, 0.42, 0], [1130, 250, 40, 0.8, 0.35, 1], [1010, 860, 8, 0.86, 0.68, 1], [1560, 620, -50, 0.62, 0.15, 0], [150, 190, 62, 0.6, 0.5, 1], [1720, 180, 14, 0.42, 0.8, 0], [130, 930, -12, 0.52, 0.27, 0], [1480, 960, 30, 0.45, 0.58, 1]];
const DOTS = Array.from({length: 120}, () => [r() * W, r() * H, 1.5 + r() * 3, r()]);
const Cell: React.FC<{u: number; c: string; c2: string; k: number}> = ({u, c, c2, k}) => {
  const g = E(u / 0.55), pin = E((u - 0.35) / 0.3), sep = E((u - 0.65) / 0.35), h = 62, L = 105 + 105 * g, m = h * (1 - pin), fade = Math.min(1, u * 9) * Math.min(1, (1 - u) * 7);
  const half = (s: number) => { const gap = sep * 150, x1 = L + gap, x0 = gap; return <g transform={`rotate(${s * sep * 16}) scale(${s} 1)`}><path d={`M${x0} ${-m}C${x0 + 24} ${-m} ${x0 + 30} ${-h} ${x0 + 62} ${-h}H${x1 - h * 0.5}A${h} ${h} 0 0 1 ${x1 - h * 0.5} ${h}H${x0 + 62}C${x0 + 30} ${h} ${x0 + 24} ${m} ${x0} ${m}`} fill={c} fillOpacity={0.13} stroke={c} strokeWidth={26} strokeOpacity={0.14} /><path d={`M${x0} ${-m}C${x0 + 24} ${-m} ${x0 + 30} ${-h} ${x0 + 62} ${-h}H${x1 - h * 0.5}A${h} ${h} 0 0 1 ${x1 - h * 0.5} ${h}H${x0 + 62}C${x0 + 30} ${h} ${x0 + 24} ${m} ${x0} ${m}`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" /><path d={`M${x0} ${-m}C${x0 + 24} ${-m} ${x0 + 30} ${-h} ${x0 + 62} ${-h}H${x1 - h * 0.5}A${h} ${h} 0 0 1 ${x1 - h * 0.5} ${h}H${x0 + 62}C${x0 + 30} ${h} ${x0 + 24} ${m} ${x0} ${m}`} fill="none" stroke="#fff" strokeWidth={2.5} strokeOpacity={0.85} />
    {(() => { const cx = gap + 20 * (1 - g) + L * 0.46 * g + 14, d = Array.from({length: 46}, (_, i) => { const a = i * 0.73 + k, R = 9 + 30 * Math.abs(Math.sin(i * 1.31 + k)); return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * R * 1.25 + 3 * Math.sin(TAU * u * 3 + i)).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join(''); return <g fill="none" strokeLinejoin="round"><path d={d} stroke={c2} strokeWidth={12} strokeOpacity={0.18} /><path d={d} stroke={c2} strokeWidth={3.6} /></g>; })()}
    {[0.75, 0.6, 0.9].map((q, i) => <circle key={i} cx={x0 + (x1 - x0) * q - 24} cy={[-32, 34, 6][i]} r={5} fill={c} />)}</g>; };
  return <g opacity={fade}>{half(1)}{half(-1)}</g>;
};

export const D315RodFission: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.3" cy="0.5" r="0.85"><stop offset="0" stopColor="#0c2f2c" /><stop offset="0.5" stopColor="#08131f" /><stop offset="1" stopColor="#04060d" /></radialGradient>
        <radialGradient id="g1"><stop offset="0" stopColor="#3dff9a" stopOpacity="0.3" /><stop offset="1" stopColor="#3dff9a" stopOpacity="0" /></radialGradient><radialGradient id="g2"><stop offset="0" stopColor="#ff3dbd" stopOpacity="0.26" /><stop offset="1" stopColor="#ff3dbd" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {[260, 420, 580, 740, 900].map((R, i) => <circle key={i} cx={560} cy={560} r={R} fill="none" stroke="#3dff9a" strokeWidth={1.5} strokeDasharray="2 14" opacity={0.28 - i * 0.04} />)}
      {DOTS.map(([x, y, s, p], i) => <circle key={i} cx={x + 14 * wave(t, 1, p)} cy={y + 14 * wave(t, 1, p + 0.25)} r={s} fill={i % 3 ? '#3dff9a' : '#ff6fd0'} opacity={0.3 + 0.25 * wave(t, 2, p)} />)}
      {B.map(([x, y, a, s, p, m], i) => <g key={i} transform={`translate(${x + 12 * wave(t, 1, p)} ${y + 10 * wave(t, 1, p + 0.3)}) rotate(${a + 5 * wave(t, 1, p)}) scale(${s})`} opacity={s < 0.7 ? 0.6 : 1}><circle r={420} fill={`url(#${m ? 'g2' : 'g1'})`} />
        <Cell u={(t + p) % 1} c={m ? '#ff4fc3' : '#46ffa2'} c2={m ? '#7be8ff' : '#fff06b'} k={i} />
        {/* generasi seterusnya: sel tunggal muncul semasa anak hanyut pudar */}</g>)}
    </svg>
  );
};
