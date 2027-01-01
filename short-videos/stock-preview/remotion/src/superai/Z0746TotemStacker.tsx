import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** bentuk bertindih jadi totem haiwan geometri | susun, goyang */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };

const TC = ['#c8412f', '#2f6f5a', '#e8a732', '#26466b', '#f4ead2'];
const S0: React.FC = () => {
  const t = (useT() + 0.45) % 1;
const PC = (n: number, w: number, y: number, c: string, d: number) => <>{N(n).map((i) => <path key={i} d={`M${-w / 2 + (i + 0.5) * w / n} ${y}l${w / n * 0.36} ${d}l${-w / n * 0.36} ${d}l${-w / n * 0.36} ${-d}Z`} fill={c} />)}</>, eye = (x: number, y: number, r: number, c = '#f4ead2') => <g key={x}><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x} cy={y} r={r * 0.5 * 1} fill="#1f2430" /><circle cx={x + r * 0.2} cy={y - r * 0.2} r={r * 0.16} fill="#fff" /></g>;
const AN = [<g key="b"><rect x={-170} y={-200} width={340} height={200} rx={70} fill={TC[3]} /><circle cx={-120} cy={-196} r={42} fill={TC[3]} /><circle cx={120} cy={-196} r={42} fill={TC[3]} /><circle cx={-120} cy={-196} r={20} fill={TC[0]} /><circle cx={120} cy={-196} r={20} fill={TC[0]} />{eye(-72, -126, 24)}{eye(72, -126, 24)}<ellipse cy={-76} rx={60} ry={42} fill={TC[4]} /><path d="M-20 -92H20L0 -70Z" fill="#1f2430" />{PC(6, 260, -26, TC[2], 12)}</g>, <g key="f"><path d="M-160 0L-130 -150L-150 -240L-60 -176H60L150 -240L130 -150L160 0Z" fill={TC[0]} strokeLinejoin="round" stroke={TC[0]} strokeWidth={16} /><path d="M-136 -18L0 -60L136 -18L0 0Z" fill={TC[4]} /><path d="M-130 -200L-118 -150L-84 -170ZM130 -200L118 -150L84 -170Z" fill={TC[2]} />{eye(-64, -106, 22)}{eye(64, -106, 22)}<circle cy={-40} r={17} fill="#1f2430" />{N(3).map((i) => <path key={i} d={`M${-20 + i * 20} -164v24`} stroke={TC[2]} strokeWidth={9} strokeLinecap="round" />)}</g>, <g key="o"><path d="M-130 0V-150Q-130 -230 -150 -262Q-70 -236 0 -236T150 -262Q130 -230 130 -150V0Z" fill={TC[1]} />{eye(-58, -160, 48, TC[2])}{eye(58, -160, 48, TC[2])}<path d="M-20 -140H20L0 -96Z" fill={TC[0]} />{N(3).flatMap((r) => N(4 - r % 2).map((i) => <path key={`${r}${i}`} d={`M${-72 + i * 48 + (r % 2) * 24} ${-80 + r * 26}a24 24 0 0 0 48 0Z`} fill={r % 2 ? TC[4] : TC[2]} />))}</g>, <g key="r"><path d="M-90 0Q-120 -120 0 -130Q120 -120 90 0Z" fill={TC[2]} /><path d="M-40 -110Q-60 -200 -34 -230Q-8 -200 -14 -122ZM14 -122Q8 -200 34 -230Q60 -200 40 -110Z" fill={TC[2]} /><path d="M-34 -130Q-44 -190 -32 -208Q-20 -190 -22 -130ZM22 -130Q20 -190 32 -208Q44 -190 34 -130Z" fill={TC[0]} />{eye(-36, -66, 17)}{eye(36, -66, 17)}<path d="M-9 -42H9L0 -30Z" fill={TC[0]} /><circle cx={-62} cy={-36} r={11} fill={TC[0]} opacity={0.7} /><circle cx={62} cy={-36} r={11} fill={TC[0]} opacity={0.7} /></g>], HT = [198, 176, 232, 130];
let y = 0; const sway = (i: number) => 2.2 * (i + 1) * 0.5 * wave(t, 2, i * 0.07);
return <>
  <rect width={W} height={H} fill="#f4ead2" /><path d="M-20 900Q480 830 960 890T1940 870V1100H-20Z" fill={TC[1]} /><path d={N(24).map((i) => `M${i * 84} ${960 + (i % 3) * 30}l14 22l-14 22l-14 -22Z`).join('')} fill={TC[2]} />
  {N(9).map((i) => <g key={i} transform={`translate(${90 + i * 225} ${130 + (i % 2) * 90}) rotate(${(i % 2 ? 1 : -1) * 45 * t * 2})`} opacity={0.9}>{N(8).map((j) => <path key={j} d="M0 -8L9 -34L0 -50L-9 -34Z" fill={TC[(i + (j % 2)) % 4]} transform={`rotate(${j * 45})`} />)}<circle r={9} fill={TC[2]} /></g>)}
  {[[230, 1], [700, -1], [1760, -1]].map(([x, s], i) => <g key={i} transform={`translate(${x} ${900 - (i % 2) * 20}) scale(${s} 1)`}><path d="M0 0V-250" stroke={TC[3]} strokeWidth={13} />{N(5).map((j) => <g key={j} transform={`translate(0 ${-60 - j * 44}) rotate(${4 * wave(t, 2, j * 0.1 + i * 0.3)})`}><path d="M0 0Q30 -46 84 -40Q62 4 0 0ZM0 0Q-30 -46 -84 -40Q-62 4 0 0Z" fill={j % 2 ? TC[1] : TC[0]} /></g>)}<circle cy={-272} r={28} fill={TC[2]} /><circle cy={-272} r={12} fill={TC[0]} /></g>)}
  <ellipse cx={1260} cy={905} rx={230} ry={24} fill="#1f2430" opacity={0.25} />
  {AN.map((a, i) => { const Y = y; y += HT[i]; const u = mod(t - i * 0.1), dr = ss(0.04, 0.15, u), ot = ss(0.68 + (3 - i) * 0.0, 0.8, mod(t - (i ? 0 : 0) + (i - 3) * -0.0 - 0.06 * (3 - i) * 1 + 0.0)), b = pulse(u, 0.165, 0.02), X = 1260 + Y * 0.045 * wave(t, 2, 0.1) + (ot > 0 && u > 0.5 ? 0 : 0), fy = (1 - dr) ** 1 * -1150 + (u > 0.5 ? -1250 * ss(0.72 - i * 0.02, 0.88 - i * 0.02, u) : 0); return <g key={i} transform={`translate(${X} ${900 - Y + (u < 0.5 ? fy : fy)}) rotate(${sway(i)}) scale(${1 + 0.09 * b} ${1 - 0.1 * b})`}>{a}</g>; })}
  <Gr c="#1f2430" o={0.1} n={700} />
</>;
};

export const Z0746TotemStacker: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
