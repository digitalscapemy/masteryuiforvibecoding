import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** kipas kad sampel warna tanpa tulisan: kad terbuka dan menutup. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const R = (a: number, b = a) => ({width: a, height: b});
const C = ['#e85d5d', '#ef7f5c', '#f4a261', '#f2c265', '#d9cf6e', '#a7c77b', '#6fb58a', '#4fa3a0', '#4b8db8', '#5b74bd', '#7a66b5', '#a566ad', '#cf6b9b', '#e07f92'];

export const N0997SwatchFan: React.FC = () => {
  const t = useT();
const k = 0.5 + 0.5 * Math.cos(TAU * t);
  return (
    <AbsoluteFill style={{background: '#f6f0e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="c" s="#fff@0.28 #fff@0:0.5 #000@0.08" a={0} /></defs><rect {...R(W, H)} fill="#f6f0e4" /><circle cx={700} cy={990} r={930 - 60 * k} fill="#efe6d4" />
<g transform="translate(700 950)">{C.map((c, i) => { const a = (i - 6.5) * (1.6 + 9 * k), z = (i * 3) % 5; return <g key={i} transform={`rotate(${a})`}><path d="M-72 -790H72A18 18 0 0 1 90 -772V60A18 18 0 0 1 72 78H-72A18 18 0 0 1 -90 60V-772A18 18 0 0 1 -72 -790Z" fill="#4a3620" opacity={0.16} transform="translate(9 7)" /><rect x={-90} y={-790} width={180} height={868} rx={18} fill="#fffdf8" /><path d="M-72 -790H72A18 18 0 0 1 90 -772V-210H-90V-772A18 18 0 0 1 -72 -790Z" fill={c} />{[0.3, 0.55].map((q, j) => <rect key={j} x={-90} y={-390 + j * 90} width={180} height={90} fill={lit(c, q)} />)}<rect x={-90} y={-790} width={180} height={868} rx={18} fill="url(#c)" /><g fill="#c9bda6">{[0, 1, 2].map((j) => <rect key={j} x={-66} y={-170 + j * 22} width={[92, 64 + z * 9, 40][j]} height={7} rx={3.5} />)}</g></g>; })}<circle r={24} cy={30} fill="#b9ab92" /><circle r={17} cy={27} fill="#f3ead8" /><path d="M-9 27H9" stroke="#9b8c70" strokeWidth={4} /></g>
      </svg>
    </AbsoluteFill>
  );
};
