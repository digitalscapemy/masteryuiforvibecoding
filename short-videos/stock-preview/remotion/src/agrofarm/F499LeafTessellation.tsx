import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mozek seramik: tesselasi daun yang terbuka dan tertutup mengikut gelombang, sayu berkilat dan garis emas. */
const S = 192, C = 12, R = 8;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
const A1 = ['#1f7a5c', '#2fa39a', '#8fbf4a', '#145a5c'], A2 = ['#7fd08a', '#9fe6d2', '#e2ee8a', '#4fb0a8'];
const Leaf: React.FC<{x: number; y: number; v: boolean; t: number; k: number}> = ({x, y, v, t, k}) => {
  const d = Math.hypot(x - 700, y - 420), q = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - d / 760)), w = 0.42 + 0.58 * q, L = S / 2 - 5, h = S * 0.207 * 1.0 * w - 2, gl = Math.exp(-((((((x + y * 0.6) / 1700 - t * 2 + 6) % 1) - 0.5) / 0.09) ** 2));
  const top = `M${-L} 0C${-L * 0.55} ${-h * 1.32} ${L * 0.55} ${-h * 1.32} ${L} 0Z`, bot = `M${-L} 0C${-L * 0.55} ${h * 1.32} ${L * 0.55} ${h * 1.32} ${L} 0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${v ? 90 : 0})`}>
      <path d={`${top}${bot}`} fill="#04211f" opacity={0.5} transform={v ? 'translate(7 -5)' : 'translate(5 7)'} />
      <path d={top} fill={mix(A1[k], A2[k], 0.35 + 0.5 * q)} /><path d={bot} fill={mix(A1[k], A2[k], 0.02 + 0.32 * q)} />
      <path d={`M${-L * 0.72} ${-h * 0.3}C${-L * 0.4} ${-h * 0.86} ${L * 0.1} ${-h * 0.92} ${L * 0.42} ${-h * 0.62}`} stroke="#fff" strokeWidth={5.5} strokeLinecap="round" fill="none" opacity={0.22 + 0.75 * gl} />
      <path d={`M${-L} 0H${L}`} stroke="#f0c65a" strokeWidth={4.5} strokeLinecap="round" />{[-0.5, -0.2, 0.1, 0.4].map((u) => <path key={u} d={`M${u * L} 0L${(u + 0.2) * L} ${-h * 0.62}M${u * L} 0L${(u + 0.2) * L} ${h * 0.62}`} stroke="#f0c65a" strokeWidth={2.8} strokeLinecap="round" opacity={0.75} />)}
      <path d={`${top}${bot}`} fill="none" stroke="#e8f7ea" strokeWidth={2} opacity={0.3} />
    </g>
  );
};
export const F499LeafTessellation: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#0c3a3a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.36" cy="0.38" r="0.9"><stop offset="0" stopColor="#1a5a58" /><stop offset="1" stopColor="#07262a" /></radialGradient><radialGradient id="vg" cx="0.36" cy="0.38" r="0.95"><stop offset="0.4" stopColor="#021314" stopOpacity="0" /><stop offset="1" stopColor="#021314" stopOpacity="0.62" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* kepingan segi antara daun */}
        {Array.from({length: C * R}, (_, i) => { const x = (i % C) * S - 96 + S / 2, y = Math.floor(i / C) * S - 130 + S / 2, d = Math.hypot(x - 700, y - 420), q = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - d / 760)), k = (i % C + Math.floor(i / C)) % 2, r = 58 - 15 * q; return <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 ${-r * 1.34}Q${r * 0.2} ${-r * 0.2} ${r * 1.34} 0Q${r * 0.2} ${r * 0.2} 0 ${r * 1.34}Q${-r * 0.2} ${r * 0.2} ${-r * 1.34} 0Q${-r * 0.2} ${-r * 0.2} 0 ${-r * 1.34}Z`} fill={k ? '#d98a3a' : '#e8dcc0'} stroke="#062022" strokeWidth={3} transform="rotate(45)" /><g transform={`rotate(${t * 90 * (k ? 1 : -1)})`}>{[0, 90, 180, 270].map((a) => <path key={a} d="M0 0C-9 -11 -8 -22 0 -29C8 -22 9 -11 0 0Z" fill={k ? '#ffe2a0' : '#c4552f'} transform={`rotate(${a})`} />)}</g><circle r={6} fill="#0c3a3a" /></g>; })}
        {Array.from({length: C * (R + 1)}, (_, i) => { const a = i % C, b = Math.floor(i / C); return <Leaf key={`h${i}`} x={a * S - 96 + S / 2} y={b * S - 130} v={false} t={t} k={(a + b * 2) % 4} />; })}
        {Array.from({length: (C + 1) * R}, (_, i) => { const a = i % (C + 1), b = Math.floor(i / (C + 1)); return <Leaf key={`v${i}`} x={a * S - 96} y={b * S - 130 + S / 2} v t={t} k={(a * 3 + b + 1) % 4} />; })}
        {Array.from({length: (C + 1) * (R + 1)}, (_, i) => { const x = (i % (C + 1)) * S - 96, y = Math.floor(i / (C + 1)) * S - 130; return <g key={i} transform={`translate(${x} ${y})`}><circle cx={3} cy={4} r={16} fill="#04211f" opacity={0.55} /><circle r={15} fill="#f0c65a" /><circle r={15} fill="none" stroke="#a87822" strokeWidth={2.5} /><circle cx={-4} cy={-5} r={4.4 + 0.8 * wave(t, 2, x / 500)} fill="#fff3c4" /></g>; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
