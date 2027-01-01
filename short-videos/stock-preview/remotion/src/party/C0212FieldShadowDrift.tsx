import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon udara dilihat dari atas dengan bayangnya | petak ladang bergulir | ladang tampalan | atas tegak | kolaj kertas | hijau, kuning, merah | kanan */
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
/** Lengkung licin melalui titik. */
const sp = (p: number[][], z = false) => { const n = p.length, q = (i: number) => z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 0; i < (z ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + (z ? 'Z' : ''); };
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
const P = 1440, F = many(40, 15, (r, i) => ({x: (i % 5) * 400 - 60, y: Math.floor(i / 5) * 180, c: ['#8dbb4f', '#d9c35a', '#5f9e4c', '#b9d36c', '#e5a94b', '#7cae86', '#c98a52'][Math.floor(r() * 7)], k: Math.floor(r() * 3), j: r()}));
const X = (i: number, y: number) => i * 400 - 60 + Math.sin((y / P) * TAU + i) * 46;

export const C0212FieldShadowDrift: React.FC = () => {
  const t = useT();
const y0 = t * P, sway = wave(t, 1) * 70, bx = 620 + sway, by = 520 + wave(t, 2) * 16, sh = 1 + wave(t, 1, 0.2) * 0.06;
  const tile = <g>{F.map((f, i) => { const a = Math.floor(i % 5), q = pl([[X(a, f.y), f.y], [X(a + 1, f.y), f.y], [X(a + 1, f.y + 180), f.y + 180], [X(a, f.y + 180), f.y + 180]]); return <g key={i}><path d={q} fill={f.c} stroke="#fdf6e3" strokeWidth={7} strokeLinejoin="round" />{Array.from({length: f.k === 0 ? 8 : 0}, (_, j) => <path key={j} d={`M${X(a, f.y) + 46 + j * 44} ${f.y + 14}V${f.y + 166}`} stroke="#4d3a12" strokeOpacity={0.16} strokeWidth={11} />)}{f.k === 1 && Array.from({length: 18}, (_, j) => <g key={j}><circle cx={X(a, f.y) + 52 + (j % 6) * 56 + 6} cy={f.y + 40 + Math.floor(j / 6) * 50 + 7} r={17} fill="#2b3d18" opacity={0.28} /><circle cx={X(a, f.y) + 52 + (j % 6) * 56} cy={f.y + 40 + Math.floor(j / 6) * 50} r={17} fill="#3f7d3c" /></g>)}</g>; })}
    <path d={sp(Array.from({length: 13}, (_, i) => [1160 + Math.sin((i / 12) * TAU) * 150, (i / 12) * P]))} stroke="#fdf6e3" strokeWidth={66} fill="none" /><path d={sp(Array.from({length: 13}, (_, i) => [1160 + Math.sin((i / 12) * TAU) * 150, (i / 12) * P]))} stroke="#58a9c9" strokeWidth={50} fill="none" />
    <g transform="translate(330 610)"><rect x={8} y={10} width={120} height={80} fill="#2b2410" opacity={0.3} /><rect width={120} height={80} fill="#c44536" /><path d="M0 40H120" stroke="#f6d8b8" strokeWidth={5} /></g></g>;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#8dbb4f" /><g transform={`translate(0 ${y0})`}>{[-P, 0].map((d) => <g key={d} transform={`translate(0 ${d})`}>{tile}</g>)}</g>
    <rect x={1330} width={600} height={H} fill="#fdf6e3" /><path d={pl([[1330, 0], [1344, 180], [1324, 390], [1346, 600], [1326, 820], [1340, 1080], [1300, 1080], [1300, 0]])} fill="#fdf6e3" />
    <g transform={`translate(${bx + 190} ${by + 250}) scale(${sh})`} opacity={0.34}><circle r={205} fill="#15240a" /><rect x={110} y={180} width={60} height={60} fill="#15240a" /></g>
    <g transform={`translate(${bx} ${by}) rotate(${wave(t, 1, 0.1) * 24})`}><circle cx={12} cy={16} r={256} fill="#15240a" opacity={0.2} /><circle r={256} fill="#fdf6e3" />{Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, b = ((i + 1) / 16) * TAU; return <path key={i} d={`M0 0L${Math.cos(a) * 246} ${Math.sin(a) * 246}A246 246 0 0 1 ${Math.cos(b) * 246} ${Math.sin(b) * 246}Z`} fill={['#e4473b', '#fbe7bd', '#f0a02e', '#fbe7bd'][i % 4]} />; })}<circle r={150} fill="none" stroke="#2c5f8a" strokeWidth={30} /><circle r={58} fill="#fdf6e3" /><circle r={48} fill="#2c5f8a" /></g>
    {[[300, 0.2, 1], [1060, 0.65, 0.8]].map((c, i) => <g key={i} transform={`translate(${c[0]} ${md(c[1] + t) * 1500 - 220}) scale(${c[2]})`}><path d="M-170 30Q-190 -30 -110 -34Q-80 -90 -10 -66Q60 -100 100 -40Q180 -40 170 30Q90 60 0 46Q-90 62 -170 30Z" fill="#15240a" opacity={0.18} transform="translate(20 26)" /><path d="M-170 30Q-190 -30 -110 -34Q-80 -90 -10 -66Q60 -100 100 -40Q180 -40 170 30Q90 60 0 46Q-90 62 -170 30Z" fill="#fffdf6" /></g>)}
  </Svg></AbsoluteFill>;
};
