import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

/** gulungan pita washi membentang jalur | gulungan berputar bentangkan pita bercorak | papan putih | atas | grafik rata | pastel Jepun | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const T = [[150, '#f7a8b8', 0, 1180], [305, '#a8d8c8', 0.16, 900], [460, '#f9d98a', 0.33, 1260], [615, '#b9b4ea', 0.5, 1000], [770, '#9ccbee', 0.66, 1200], [925, '#f5b58c', 0.83, 860]] as [number, string, number, number][];

export const C0268WashiRoll: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#fdfaf5" />{Array.from({length: 26}, (_, i) => Array.from({length: 15}, (_, j) => <circle key={`${i}${j}`} cx={40 + i * 75} cy={30 + j * 75} r={2.6} fill="#d8cfc2" />))}
    {T.map(([y, c, p, L], k) => { const u = md(t + p), e = hold(u, 0.0, 0.42, 0.55, 0.97), x = 120 + e * (L - 120), R = 74 - e * 14, rot = ((x - 120) / R) * 57.3, dk = mix(c, '#4a3050', 0.25), w = 84; return <g key={k}>
      <rect x={-20} y={y - w / 2 + 6} width={x + 24} height={w} fill="#6a5040" opacity={0.1} /><rect x={-20} y={y - w / 2} width={x + 20} height={w} fill={c} opacity={0.88} />
      <clipPath id={`w${k}`}><rect x={-20} y={y - w / 2} width={x + 20} height={w} /></clipPath><g clipPath={`url(#w${k})`}>{k % 6 === 0 && Array.from({length: 54}, (_, i) => <circle key={i} cx={i * 26} cy={y + (i % 2 ? 18 : -18)} r={8} fill="#fff" />)}{k % 6 === 1 && Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 34 - 40} ${y + 50}l60 -100`} stroke="#fff" strokeWidth={10} />)}{k % 6 === 2 && Array.from({length: 22}, (_, i) => <g key={i} transform={`translate(${i * 60 + 10} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-15} rx={8} ry={14} fill="#fff" transform={`rotate(${a})`} />)}<circle r={6} fill="#e58a3c" /></g>)}{k % 6 === 3 && Array.from({length: 18}, (_, i) => [0, 1, 2].map((j) => <path key={`${i}${j}`} d={`M${i * 76 + (j % 2) * 38 - 34} ${y + 30 - j * 26}a34 34 0 0 1 68 0M${i * 76 + (j % 2) * 38 - 18} ${y + 30 - j * 26}a18 18 0 0 1 36 0`} stroke="#fff" strokeWidth={4} fill={c} />))}{k % 6 === 4 && <path d={`M-20 ${y - 20}` + Array.from({length: 60}, (_, i) => `l24 ${i % 2 ? -34 : 34}`).join('') + `M-20 ${y + 6}` + Array.from({length: 60}, (_, i) => `l24 ${i % 2 ? -34 : 34}`).join('')} stroke="#fff" strokeWidth={7} fill="none" />}{k % 6 === 5 && Array.from({length: 32}, (_, i) => <g key={i}><rect x={i * 44} y={y - 42} width={10} height={84} fill="#fff" opacity={0.6} /><rect x={-20} y={y - 24 + (i % 3) * 20} width={i === 0 ? 1400 : 0} height={6} fill="#fff" /></g>)}</g>
      <ellipse cx={x + 12} cy={y + 20} rx={R + 10} ry={R + 4} fill="#6a5040" opacity={0.2} /><circle cx={x} cy={y} r={R} fill={dk} /><circle cx={x} cy={y} r={R - 5} fill={c} />{[0.9, 0.8, 0.7].map((m) => <circle key={m} cx={x} cy={y} r={R * m} fill="none" stroke={dk} strokeWidth={2} opacity={0.5} />)}<circle cx={x} cy={y} r={44} fill="#c9a47a" /><circle cx={x} cy={y} r={36} fill="#fdfaf5" /><g transform={`translate(${x} ${y}) rotate(${rot})`}><path d="M-4 -44H4V-36H-4Z" fill="#8a6a48" /><path d="M-3 36H3V44H-3Z" fill="#8a6a48" /><path d={`M${R * 0.86} 0A${R * 0.86} ${R * 0.86} 0 0 1 ${R * 0.6} ${R * 0.6}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} /></g></g>; })}
  </Svg></AbsoluteFill>;
};
