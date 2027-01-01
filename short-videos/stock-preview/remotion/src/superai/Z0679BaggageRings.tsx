import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** karusel bagasi lapangan terbang diisih | bagasi beredar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Cahaya lembut (gradient, tanpa blur). */
const Gl: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => {
  const id = `g${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.35} stopColor={c} stopOpacity={0.45} /><stop offset={0.7} stopColor={c} stopOpacity={0.1} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} opacity={o} /></>;
};

const BG2 = ['#ff6f59', '#3f8efc', '#ffd166', '#43b581', '#9b6bd6', '#f2f2f2', '#ff9f6b', '#2f4858'];
const S0: React.FC = () => {
  const t = useT();
const ring = (A: number, B: number, s: number) => { const L = 2 * (A - B) * 2 + TAU * B, h = A - B, x = 960, y = 540; let q = mod(s) * L; if (q < 2 * h) return [x - h + q, y - B, 0]; q -= 2 * h; if (q < Math.PI * B) { const a = q / B; return [x + h + Math.sin(a) * B, y - Math.cos(a) * B, a * 180 / Math.PI]; } q -= Math.PI * B; if (q < 2 * h) return [x + h - q, y + B, 180]; q -= 2 * h; const a = q / B; return [x - h - Math.sin(a) * B, y + Math.cos(a) * B, 180 + a * 180 / Math.PI]; };
const belt = (A: number, B: number, w: number, n: number, d: number, k: number) => <g key={k}><rect x={960 - A - w / 2 - 14} y={540 - B - w / 2 - 14} width={2 * A + w + 28} height={2 * B + w + 28} rx={B + w / 2 + 14} fill="#20303e" opacity={0.3} transform="translate(10 16)" /><rect x={960 - A} y={540 - B} width={2 * A} height={2 * B} rx={B} fill="none" stroke="#dfe6ea" strokeWidth={w + 30} /><rect x={960 - A} y={540 - B} width={2 * A} height={2 * B} rx={B} fill="none" stroke="#46535f" strokeWidth={w} />{N(n).map((i) => { const p = ring(A, B, i / n + d * t * 12 / n); return <path key={i} d={`M0 ${-w / 2}Q${-16} 0 0 ${w / 2}`} stroke="#2c3843" strokeWidth={6} fill="none" transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]})`} />; })}</g>;
const bag = (p: number[], i: number, s: number) => { const c = BG2[i % 8], T = i % 3; return <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2] + [0, 90, -12, 8][i % 4]}) scale(${s})`}><rect x={-54} y={-36} width={112} height={76} rx={T === 2 ? 34 : 14} fill="#111a22" opacity={0.35} transform="translate(6 9)" /><rect x={-66} y={-14} width={16} height={28} rx={6} fill="none" stroke="#1d2730" strokeWidth={6} /><rect x={-56} y={-38} width={112} height={76} rx={T === 2 ? 34 : 14} fill={c} /><path d={T === 0 ? 'M-34 -38V38M-10 -38V38M14 -38V38M38 -38V38' : T === 1 ? 'M-56 0H56M0 -38V38' : 'M-40 -10H40'} stroke={sh(c, -0.25)} strokeWidth={7} /><rect x={-50} y={-32} width={60} height={9} rx={4} fill="#fff" opacity={0.4} /><circle cx={34} cy={18} r={8} fill={['#7dffb0', '#ffe36a', '#7df0ff'][i % 3]} /></g>; };
return <>
  <rect width={W} height={H} fill="#cfd8dd" /><path d={N(17).map((i) => `M${i * 120} 0V1080`).join('') + N(10).map((i) => `M0 ${i * 120}H1920`).join('')} stroke="#bcc8cf" strokeWidth={4} />
  {[[130, 140], [1790, 140], [130, 940], [1790, 940]].map(([x, y], i) => <g key={i}><circle cx={x + 8} cy={y + 12} r={66} fill="#20303e" opacity={0.25} />{N(8).map((j) => <path key={j} d="M0 0Q34 -44 8 -98Q-34 -48 0 0Z" fill={j % 2 ? '#4f9a62' : '#73b87c'} transform={`translate(${x} ${y}) rotate(${j * 45 + 4 * wave(t, 2, j * 0.12 + i * 0.2)})`} />)}<circle cx={x} cy={y} r={18} fill="#8a5a3c" /></g>)}
  {belt(790, 400, 128, 72, 1, 0)}{belt(560, 210, 112, 48, -1, 1)}
  {N(16).map((i) => bag(ring(790, 400, i / 16 + t / 2), i, 1))}{N(8).map((i) => bag(ring(560, 210, i / 8 - t), i * 3 + 1, 0.86))}
  <rect x={470} y={430} width={980} height={220} rx={110} fill="#eef3f5" /><rect x={470} y={430} width={980} height={220} rx={110} fill="none" stroke="#fff" strokeWidth={8} />
  {[[960, 76], [960, 1004]].map(([x, y], i) => { const q = mod(t * 8 + i * 0.5); return <g key={i}><rect x={x - 30} y={y - 74} width={60} height={148} rx={14} fill="#ff9f43" opacity={0.92} /><rect x={x - 8} y={y - 64 + 110 * q} width={16} height={18} rx={6} fill="#fff8d8" /><Gl x={x} y={y} r={110} c="#ffe08a" o={0.4 + 0.3 * pulse(q, 0.5, 0.2)} /></g>; })}
</>;
};

export const Z0679BaggageRings: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
