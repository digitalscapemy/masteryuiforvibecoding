import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** satu belon panjang beruas tanpa hujung | ruas mengalir sepanjang simpulan | ruang rata | atas | geometri tebal | magenta, kuning, biru | keliling tepi */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const P = (u: number) => { const a = TAU * u; return [960 + 740 * Math.cos(a) + 150 * Math.cos(9 * a), 540 + 345 * Math.sin(a) + 135 * Math.sin(9 * a), Math.sin(7 * a * 1 + a * 0)]; };
const N = 132, C = ['#ff2e88', '#ffcf26', '#2f7bff', '#ffffff'];

export const C0205SnakeBalloonKnot: React.FC = () => {
  const t = useT();
const it = Array.from({length: N}, (_, i) => { const u = (i + t * 12) / N, p = P(u), q = P(u + 0.002); return {x: p[0], y: p[1], a: (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI, z: Math.cos(TAU * u * 8 + 1.57), c: C[i % 4], i}; }).sort((a, b) => a.z - b.z);
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#12b5a6" />{Array.from({length: 12}, (_, i) => <circle key={i} cx={960} cy={540} r={90 + i * 100 + wave(t, 1, i * 0.08) * 14} fill="none" stroke="#0ea093" strokeWidth={40} />)}
    <rect x={560} y={330} width={800} height={420} rx={210} fill="#0c8f86" opacity={0.55} />
    {it.map((b) => <g key={b.i} transform={`translate(${b.x} ${b.y}) rotate(${b.a})`}><ellipse cx={4} cy={16} rx={44} ry={33} fill="#06544f" opacity={0.45} /><path d="M-38 -7L-50 -13V13L-38 7Z" fill={mix(b.c, '#2a0636', 0.45)} /><ellipse rx={41} ry={32} fill={mix(b.c, '#2a0636', 0.3)} /><g transform={`rotate(${-b.a}) translate(-4 -5) rotate(${b.a})`}><ellipse rx={35} ry={26} fill={b.c} /></g><g transform={`rotate(${-b.a}) translate(-10 -13) rotate(${b.a})`}><ellipse rx={15} ry={6.5} fill="#fff" opacity={0.75} /></g></g>)}
  </Svg></AbsoluteFill>;
};
