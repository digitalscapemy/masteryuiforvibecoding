import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dakwat sumi: bakteria berenang mengelilingi laluan enso, ekor flagela berpilin seperti sapuan berus. */
const r = mulberry32(316);
const CX = 660, CY = 545, RX = 400, RY = 330;
const FIB = Array.from({length: 420}, () => [r() * W, r() * H, (r() - 0.5) * 30, (r() - 0.5) * 14]);
const SPL = Array.from({length: 46}, () => { const a = r() * TAU, d = 1.05 + r() * 0.5; return [CX + Math.cos(a) * RX * d, CY + Math.sin(a) * RY * d, 1.5 + r() * r() * 14, r()]; });
const BR = Array.from({length: 26}, (_, i) => ({o: (i / 26 - 0.5) * 74, w: 1.6 + r() * 5, a: 0.12 + r() * 0.42, s: r() * 0.5, l: 4.9 + r() * 1.1}));
const at = (u: number, k = 1) => [CX + Math.cos(u * TAU) * RX * k, CY + Math.sin(u * TAU) * RY * k];
const Bug: React.FC<{u: number; s: number; t: number; k?: number; red?: boolean; ph: number}> = ({u, s, t, k = 1, red, ph}) => {
  const [x, y] = at(u, k), [x2, y2] = at(u + 0.004, k), a = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
  const tail = (o: number, amp: number) => { const p: string[] = [], q: string[] = []; for (let i = 0; i <= 44; i++) { const z = i / 44, X = -78 - z * 250, Y = o * (1 - z * 0.4) + amp * Math.min(1, z * 4) * Math.sin(z * 15 - TAU * (t * 12 + ph)), w = 5.4 * (1 - z) + 0.7; p.push(`${i ? 'L' : 'M'}${X.toFixed(1)} ${(Y - w).toFixed(1)}`); q.unshift(`L${X.toFixed(1)} ${(Y + w).toFixed(1)}`); } return p.join('') + q.join('') + 'Z'; };
  const c = red ? '#c8321f' : '#15151a';
  return <g transform={`translate(${x} ${y}) rotate(${a + 5 * wave(t, 4, ph)}) scale(${s})`}>{[[-20, 26], [0, 32], [20, 24]].map(([o, m], i) => <path key={i} d={tail(o, m)} fill={c} opacity={[0.55, 0.9, 0.65][i]} />)}<path d="M-88 -4C-92 -46 -52 -54 0 -52C58 -52 98 -40 98 -2C98 40 56 52 -4 50C-58 52 -86 40 -88 -4Z" fill={c} opacity={0.93} /><path d="M-70 -14C-60 -38 -20 -40 22 -39M-40 4C-10 -8 30 -8 62 0M-52 26C-20 18 24 18 58 24" stroke="#f3ecdc" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.42} /><ellipse cx={-6} cy={0} rx={110} ry={66} fill={c} opacity={0.1} /></g>;
};

export const D316FlagellaInk: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="p" cx="0.4" cy="0.45" r="0.9"><stop offset="0" stopColor="#fbf6ea" /><stop offset="1" stopColor="#e4d8bd" /></radialGradient><radialGradient id="w"><stop offset="0" stopColor="#3a3a44" stopOpacity="0.24" /><stop offset="0.7" stopColor="#3a3a44" stopOpacity="0.09" /><stop offset="1" stopColor="#3a3a44" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#p)" />
      <ellipse cx={CX} cy={CY} rx={640} ry={520} fill="url(#w)" /><ellipse cx={1640} cy={980} rx={520} ry={190} fill="url(#w)" /><ellipse cx={1560} cy={90} rx={360} ry={120} fill="url(#w)" opacity={0.7} />
      {/* enso: bulu berus */}
      {BR.map((b, i) => <path key={i} d={Array.from({length: 90}, (_, j) => { const a = -0.9 + b.s * 0.5 + (j / 89) * b.l, q = 1 + b.o / 400 + 0.012 * Math.sin(a * 3 + i); return `${j ? 'L' : 'M'}${(CX + Math.cos(a) * RX * q).toFixed(1)} ${(CY + Math.sin(a) * RY * q).toFixed(1)}`; }).join('')} fill="none" stroke="#2a2a33" strokeWidth={b.w} opacity={b.a * 0.55} strokeLinecap="round" />)}
      {[0, 1, 2, 3, 4].map((k) => { const q = (t * 2 + k / 5) % 1; return <ellipse key={k} cx={CX} cy={CY} rx={30 + 270 * q} ry={24 + 220 * q} fill="none" stroke="#3a3a44" strokeWidth={9 * (1 - q)} opacity={0.24 * Math.sin(Math.PI * q)} />; })}
      {SPL.map(([x, y, s, p], i) => <circle key={i} cx={x} cy={y} r={s * (1 + 0.12 * wave(t, 1, p))} fill="#1d1d24" opacity={0.6} />)}
      <Bug u={t} s={1.02} t={t} ph={0} red /><Bug u={t + 0.36} s={0.82} t={t} ph={0.3} k={1.02} /><Bug u={t + 0.68} s={0.7} t={t} ph={0.6} k={0.97} />
      {[[1500, 250, -0.2, 0.34], [1730, 420, 0.3, 0.26], [1420, 900, 0.1, 0.3]].map(([x, y, p, s], i) => <g key={i} transform={`translate(${x - CX * s * 1.4 + 0} ${y - CY * s}) scale(${s})`} opacity={0.32}><Bug u={(i % 2 ? t : t) + p} s={0.7} t={t} ph={p} k={0.6} /></g>)}
      {/* cap merah abstrak */}
      <g transform="translate(1760 930)"><rect x={-44} y={-44} width={88} height={88} rx={12} fill="#c8321f" opacity={0.88} /><circle r={20} fill="none" stroke="#f3ecdc" strokeWidth={8} /><path d="M-30 -30h16M30 30h-16" stroke="#f3ecdc" strokeWidth={7} strokeLinecap="round" /></g>
      {FIB.map((f, i) => <path key={i} d={`M${f[0]} ${f[1]}q${f[2]} ${f[3]} ${f[2] * 1.6} ${-f[3]}`} stroke={i % 2 ? '#a08a5c' : '#fff'} strokeWidth={1.2} fill="none" opacity={0.25} />)}
    </svg>
  );
};
