import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** bentuk geometri menari membina komposisi | putar, gelongsor */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const K = '#1b1b1b', st = (n: number, o = 0) => { const q = t * n + o, f = Math.floor(q); return f + ss(0.2, 0.8, q - f); }, G = 360, CO = ['#d9382b', '#f0b429', '#2557b5', K, '#f3ead6'];
const cell = (i: number, j: number) => { const k = (i * 5 + j * 7) % 6, a = st(4, ((i + j) % 4) * 0.25), c1 = CO[(i + j * 2) % 3], c2 = CO[(i * 2 + j + 1) % 3], dr = (i + j) % 2 ? 1 : -1; return <g key={`${i}${j}`} transform={`translate(${i * G + 60 + 180} ${j * G + 180})`}><rect x={-180} y={-180} width={G} height={G} fill={['#f3ead6', '#e9dcc0', '#f3ead6', '#dfe3e6'][(i * 3 + j) % 4]} />
  {k === 0 ? <g transform={`rotate(${a * 90 * dr})`}><path d="M-180 180A180 180 0 0 1 180 180Z" fill={c1} transform="translate(0 -90)" /><path d="M-90 -180A90 90 0 0 0 90 -180Z" fill={K} transform="translate(0 90)" /></g> : k === 1 ? <g transform={`rotate(${a * 90 * dr})`}>{N(4).map((q) => <path key={q} d="M0 0V-160A160 160 0 0 1 160 0Z" fill={[c1, '#f3ead6', c2, K][q]} transform={`rotate(${q * 90}) scale(${q % 2 ? 0.7 : 1})`} />)}</g> : k === 2 ? <g>{N(4).map((q) => { const s = 34 * Math.sin(TAU * (t * 2 + q / 4)); return <rect key={q} x={-150 + q * 78 } y={-150 + s} width={54} height={300 - Math.abs(s)} fill={q % 2 ? c1 : K} />; })}<circle cx={-123 + 78 * 3 * (0.5 + 0.5 * wave(t, 2))} cy={-20 - 90 * Math.abs(wave(t, 6))} r={42} fill={c2} /></g> : k === 3 ? <g transform={`rotate(${a * 180 * dr})`}><path d="M0 -165L165 150H-165Z" fill={c1} /><circle cy={40} r={66} fill="#f3ead6" /><circle cy={40} r={30} fill={K} /></g> : k === 4 ? <g>{N(4).map((q) => <circle key={q} r={165 - q * 40} fill={[c1, '#f3ead6', c2, K][q]} cx={q * 15 * Math.cos(TAU * t * 2 + j)} cy={q * 15 * Math.sin(TAU * t * 2 + j)} />)}</g> : <g transform={`rotate(${45 + a * 90 * dr})`}><rect x={-116} y={-116} width={232} height={232} fill={c2} /><path d="M-116 -116H116L-116 116Z" fill={K} /><circle r={46} fill={c1} transform={`translate(${60 * Math.cos(TAU * t * 4)} ${60 * Math.sin(TAU * t * 4)})`} /></g>}</g>; };
return <><rect width={W} height={H} fill="#f3ead6" /><rect width={60} height={H} fill={K} /><rect x={1860} width={60} height={H} fill={CO[0]} />{N(5).flatMap((i) => N(3).map((j) => cell(i, j)))}{N(18).map((i) => <circle key={i} cx={30} cy={mod(i * 60 + 1080 * t, 1080)} r={12} fill={CO[i % 3]} />)}{N(18).map((i) => <rect key={i} x={1876} y={mod(i * 60 - 1080 * t, 1080) - 8} width={28} height={16} fill="#f3ead6" />)}<Gr c={K} o={0.12} n={700} /></>;
};

export const Z0726BauhausDancers: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
