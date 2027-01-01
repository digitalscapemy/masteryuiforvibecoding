import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** gear halus dan gear besar bertaut sempurna bentuk daun | gear berputar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const S0: React.FC = () => {
  const t = useT();
const GX = 1250, GY = 560, lf = (n: number, r: number, h: number, c: string, c2: string) => <g>{N(n).map((i) => <g key={i} transform={`rotate(${i * 360 / n}) translate(0 ${-r})`}><path d={`M0 ${h * 0.35}C${-h * 0.62} ${h * 0.1} ${-h * 0.5} ${-h * 0.6} 0 ${-h}C${h * 0.5} ${-h * 0.6} ${h * 0.62} ${h * 0.1} 0 ${h * 0.35}Z`} fill={i % 2 ? c : c2} /><path d={`M0 ${h * 0.25}V${-h * 0.75}M0 ${-h * 0.1}L${h * 0.24} ${-h * 0.36}M0 ${-h * 0.1}L${-h * 0.24} ${-h * 0.36}`} stroke="#fff6de" strokeWidth={h * 0.05} opacity={0.7} strokeLinecap="round" /></g>)}</g>, G = (x: number, y: number, n: number, r: number, h: number, d: number, ph: number, c: string, c2: string, k: number, inr: React.ReactNode) => { const a = d * 360 / n * 12 * t + ph, body = <g transform={`rotate(${a})`}>{lf(n, r, h, c, c2)}<circle r={r + 4} fill={c} /></g>; return <g key={k}><g transform={`translate(${x + 13} ${y + 19})`} opacity={0.28}><g transform={`rotate(${a})`}>{N(n).map((i) => <path key={i} transform={`rotate(${i * 360 / n}) translate(0 ${-r})`} d={`M0 ${h * 0.35}C${-h * 0.62} ${h * 0.1} ${-h * 0.5} ${-h * 0.6} 0 ${-h}C${h * 0.5} ${-h * 0.6} ${h * 0.62} ${h * 0.1} 0 ${h * 0.35}Z`} fill="#3a2410" />)}<circle r={r + 4} fill="#3a2410" /></g></g><g transform={`translate(${x} ${y})`}>{body}{inr}</g></g>; };
return <>
  <rect width={W} height={H} fill="#cfa877" /><Gr c="#8a6238" o={0.25} n={1300} s={6} /><Gr c="#f2dcb8" o={0.35} n={800} s={5} /><path d={blob(1300, 560, 640, 470, 5, 0.08)} fill="#3a2410" opacity={0.2} transform="translate(12 18)" /><path d={blob(1300, 560, 640, 470, 5, 0.08)} fill="#f4ead2" /><path d={blob(1480, 300, 260, 190, 9, 0.14)} fill="#f2b84b" opacity={0.85} /><path d={blob(1020, 860, 260, 130, 13, 0.14)} fill="#e0764a" opacity={0.8} />{N(7).map((i) => <path key={i} d={`M${980 + i * 22} 200v${120 + (i % 3) * 20}`} stroke="#2f5a44" strokeWidth={6} opacity={0.5} />)}{N(20).map((i) => <circle key={i} cx={1560 + (i % 5) * 34} cy={760 + Math.floor(i / 5) * 34} r={8} fill="#2f5a44" opacity={0.6} />)}
  {G(GX - 30, GY + 10, 24, 230, 66, 1, 0, '#3f8f5a', '#5fb06f', 0, <g><circle r={190} fill="#f4ead2" /><circle r={190} fill="none" stroke="#2f5a44" strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-34 * 6 * t} /><g transform={`rotate(${360 * t})`}>{N(6).map((i) => <g key={i} transform={`rotate(${i * 60})`}><path d="M0 -50C-44 -90 -36 -150 0 -172C36 -150 44 -90 0 -50Z" fill={i % 2 ? '#2f7a4c' : '#86c27a'} /><path d="M0 -60V-150" stroke="#f4ead2" strokeWidth={5} /></g>)}</g><circle r={50} fill="#e0764a" /><circle r={21} fill="#f4ead2" /></g>)}
  {G(GX + 318, GY - 178, 12, 108, 62, -1, 9, '#2f6f8f', '#5aa0b8', 1, <g><circle r={80} fill="#f4ead2" /><g transform={`rotate(${-720 * t})`}>{N(4).map((i) => <rect key={i} x={-10} y={-68} width={20} height={44} rx={8} fill="#2f6f8f" transform={`rotate(${i * 90})`} />)}</g><circle r={26} fill="#f2b84b" /></g>)}{G(GX + 268, GY + 260, 12, 108, 62, -1, 12, '#d9633c', '#f2975a', 2, <g><circle r={80} fill="#f4ead2" /><g transform={`rotate(${-720 * t})`}>{N(3).map((i) => <circle key={i} cy={-46} r={20} fill="#d9633c" transform={`rotate(${i * 120})`} />)}</g><circle r={20} fill="#2f5a44" /></g>)}
  {N(8).map((i) => { const u = mod(t + i / 8), x = 700 + i * 140 + 60 * Math.sin(u * TAU), y = -60 + u * 1220; return <path key={i} d="M0 20C-26 6 -22 -26 0 -42C22 -26 26 6 0 20Z" fill={['#5fb06f', '#f2b84b', '#e0764a'][i % 3]} transform={`translate(${x} ${y}) rotate(${60 * Math.sin(u * TAU * 2 + i)}) scale(0.8)`} opacity={0.9} />; })}
</>;
};

export const Z0794LockstepGears: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
