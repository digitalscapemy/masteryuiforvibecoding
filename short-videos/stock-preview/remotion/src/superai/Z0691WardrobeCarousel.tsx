import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** almari berputar memilih baju ikut cuaca | penyangkut beredar */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);

const S0: React.FC = () => {
  const t = useT();
const IK = '#1b1b1b', C0 = [960, 470], n = 7, cl = (i: number, c: string) => i % 4 === 0 ? <><path d="M-60 20L-110 70L-84 120L-58 98V290H58V98L84 120L110 70L60 20Q0 44 -60 20Z" fill={c} /><path d="M0 34V290M-34 190h20M14 190h20" /></> : i % 4 === 1 ? <><path d="M-42 16L-34 110L-104 300Q0 330 104 300L34 110L42 16Q0 54 -42 16Z" fill={c} /><path d="M-36 112H36M-40 140L-60 300M0 140V312M40 140L60 300" /></> : i % 4 === 2 ? <><path d="M-56 18L-128 64L-100 124L-58 94V250H58V94L100 124L128 64L56 18Q0 70 -56 18Z" fill={c} /><circle cy={160} r={32} fill="#fff" /></> : <><path d="M-50 18H50L60 130L72 320H16L0 170L-16 320H-72L-60 130Z" fill={c} /><path d="M-56 60H56M-34 84h20M14 84h20" /></>;
const CO = ['#ffcf2e', '#ff5a6a', '#35c2b0', '#3f7ff0', '#ff914d', '#b06bf0', '#7ed957', '#ff8fb8'], st = t * 7, f = Math.floor(st) + ss(0.35, 0.9, st - Math.floor(st));
const it = N(n).map((i) => { const a = ((i - f) / n) * TAU; return {i, a, z: Math.cos(a), x: C0[0] + Math.sin(a) * 640, s: 0.62 + 0.42 * (Math.cos(a) + 1) / 2}; }).sort((a, b) => a.z - b.z);
return <>
  <rect width={W} height={H} fill="#ffc9a8" />{N(36).map((i) => <path key={i} d={`M960 560L${960 + Math.cos(i * TAU / 36 + TAU * t / 18) * 1400} ${560 + Math.sin(i * TAU / 36 + TAU * t / 18) * 1400}L${960 + Math.cos((i + 0.5) * TAU / 36 + TAU * t / 18) * 1400} ${560 + Math.sin((i + 0.5) * TAU / 36 + TAU * t / 18) * 1400}Z`} fill="#ffb58a" />)}{N(13).flatMap((j) => N(33).map((i) => { const y = 660 + j * 36; return <circle key={`${i}${j}`} cx={i * 60 + (j % 2) * 30} cy={y} r={2 + j * 1.15} fill="#2fa57a" />; }))}
  <ellipse cx={960} cy={470 - 44} rx={650} ry={130} fill="none" stroke={IK} strokeWidth={26} /><ellipse cx={960} cy={470 - 44} rx={650} ry={130} fill="none" stroke="#dfe6ea" strokeWidth={12} /><path d="M960 -10V300" stroke={IK} strokeWidth={34} /><path d="M960 -10V300" stroke="#dfe6ea" strokeWidth={18} /><ellipse cx={960} cy={300} rx={90} ry={20} fill="#ffcf2e" stroke={IK} strokeWidth={8} />
  {it.map((o) => <g key={o.i} transform={`translate(${o.x} ${C0[1] - 44 + o.z * 130}) rotate(${3 * wave(t, 8, o.i / 8)}) scale(${o.s * 1.18})`} stroke={IK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" fill="none"><path d="M0 -4Q16 -18 4 -28M0 -4L-70 26H70Z" />{o.z > 0.9 && <g stroke="none">{N(12).map((j) => <path key={j} d="M0 -215L13 -262H-13Z" fill="#fff" stroke={IK} strokeWidth={6} transform={`translate(0 160) rotate(${j * 30 + 15}) scale(${0.9 + 0.1 * wave(t, 8)})`} opacity={(o.z - 0.9) * 10} />)}</g>}{cl(o.i === 6 ? 1 : o.i, CO[o.i])}</g>)}
</>;
};

export const Z0691WardrobeCarousel: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
