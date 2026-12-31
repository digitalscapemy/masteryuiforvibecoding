import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Kampung plastisin atas bukit mini: lampu tingkap menyala bergilir, asap gebu, awan digantung tali. */
const ID = 'c';
const Clay: React.FC<{d: string; c: string; s?: number; k?: string}> = ({d, c, s = 1, k}) => (
  <g key={k}><path d={d} fill={c} stroke={c} strokeWidth={9 * s} strokeLinejoin="round" /><path d={d} fill={`url(#${ID}h)`} stroke={`url(#${ID}h)`} strokeWidth={9 * s} strokeLinejoin="round" /></g>
);
const DENT = (() => { const r = mulberry32(9); return Array.from({length: 210}, () => ({x: r() * W, y: 560 + r() * 520, s: 5 + r() * 15, a: r() * 180, k: r()})); })();
type Hs = {x: number; y: number; s: number; w: string; r: string; k: number; p: number};
const HS: Hs[] = [
  {x: 1330, y: 470, s: 0.92, w: '#fff0d8', r: '#3f9f98', k: 3, p: 0.0}, {x: 1080, y: 560, s: 0.82, w: '#f7b5a0', r: '#7b5ea8', k: 0, p: 0.14}, {x: 1590, y: 570, s: 0.86, w: '#ffd98a', r: '#d9583f', k: 1, p: 0.28},
  {x: 890, y: 700, s: 0.98, w: '#a9dcd0', r: '#e0803a', k: 1, p: 0.42}, {x: 1250, y: 690, s: 1.05, w: '#fbd0b8', r: '#c94a5a', k: 2, p: 0.56}, {x: 1730, y: 730, s: 1, w: '#cfc4ec', r: '#4a6cb0', k: 0, p: 0.7}, {x: 1490, y: 770, s: 1.12, w: '#fff0d8', r: '#e8a02e', k: 0, p: 0.84},
];
const House: React.FC<{h: Hs; t: number}> = ({h, t}) => {
  const on = Math.min(1, pulse(t, h.p, 0.24) * 1.25), bob = 0.8 * wave(t, 2, h.p), lit = (d: string, k: number) => <g key={k}><path d={d} fill="#5b3d5a" stroke="#fff6e2" strokeWidth={8} strokeLinejoin="round" /><path d={d} fill="#ffdf7a" opacity={on} /></g>;
  return <g transform={`translate(${h.x} ${h.y}) scale(${h.s}) rotate(${bob})`}>
    <ellipse cx={20} cy={8} rx={118} ry={24} fill="#3a2a4a" opacity={0.32} />
    <circle cy={-50} r={190} fill="url(#wg)" opacity={on * 0.8} />
    {h.k === 0 && <><Clay d="M-80 0L-76 -108Q0 -118 76 -108L80 0Q0 10 -80 0Z" c={h.w} /><Clay d="M44 -148V-204Q56 -210 68 -204V-130Z" c="#c98a6a" s={0.8} /><Clay d="M-104 -98Q-60 -170 -12 -196Q0 -202 12 -196Q60 -170 104 -98Q0 -112 -104 -98Z" c={h.r} />{[-58, -20, 20, 58].map((x, i) => <path key={i} d={`M${x} -108q-4 -28 ${-x * 0.4} -56`} stroke="#fff" strokeWidth={7} opacity={0.24} fill="none" strokeLinecap="round" />)}<Clay d="M-18 2V-50Q0 -72 18 -50V2Z" c="#8a4f3a" s={0.7} /><circle cx={9} cy={-24} r={4.5} fill="#ffdf7a" />{lit('M-62 -44V-74H-34V-44Z', 0)}{lit('M34 -44V-74H62V-44Z', 1)}</>}
    {h.k === 1 && <><Clay d="M-70 0L-68 -156Q0 -166 68 -156L70 0Q0 10 -70 0Z" c={h.w} /><Clay d="M-86 -150Q-50 -214 0 -218Q50 -214 86 -150Q0 -164 -86 -150Z" c={h.r} /><Clay d="M-9 -226A11 11 0 1 1 9 -226A11 11 0 1 1 -9 -226Z" c="#ffd35a" s={0.6} />{lit('M-46 -96V-124Q-32 -140 -18 -124V-96Z', 0)}{lit('M18 -96V-124Q32 -140 46 -124V-96Z', 1)}{lit('M-46 -34V-62Q-32 -78 -18 -62V-34Z', 2)}<Clay d="M12 2V-54Q31 -76 50 -54V2Z" c="#6a4a8a" s={0.7} /><Clay d="M-74 -80Q0 -72 74 -80V-70Q0 -62 -74 -70Z" c={h.r} s={0.5} /></>}
    {h.k === 2 && <><Clay d="M-104 0L-100 -86Q0 -96 100 -86L104 0Q0 12 -104 0Z" c={h.w} /><Clay d="M-116 -80Q0 -96 116 -80L108 -100Q0 -114 -108 -100Z" c={h.r} s={0.8} /><Clay d="M-52 -106C-60 -176 60 -176 52 -106Q0 -114 -52 -106Z" c={h.r} /><Clay d="M-8 -172Q0 -196 8 -172Z" c="#ffd35a" s={0.6} />{lit('M-80 -34V-58Q-66 -74 -52 -58V-34Z', 0)}{lit('M52 -34V-58Q66 -74 80 -58V-34Z', 1)}<Clay d="M-26 3V-46Q0 -80 26 -46V3Z" c="#3f7f8a" s={0.8} /></>}
    {h.k === 3 && <><Clay d="M88 0L92 -210Q112 -216 132 -210L136 0Z" c={h.w} s={0.9} /><Clay d="M80 -206Q112 -196 144 -206V-222Q112 -214 80 -222Z" c={h.r} s={0.6} /><Clay d="M92 -226Q94 -262 112 -284Q130 -262 132 -226Z" c={h.r} s={0.8} /><Clay d="M-106 0L-102 -104Q0 -116 72 -104L76 0Q0 12 -106 0Z" c={h.w} /><Clay d="M-90 -112C-108 -214 76 -214 58 -112Q-16 -124 -90 -112Z" c={h.r} /><Clay d="M-22 -206Q-14 -246 -6 -206Z" c="#ffd35a" s={0.7} />{lit('M-84 -38V-70Q-70 -88 -56 -70V-38Z', 0)}{lit('M26 -38V-70Q40 -88 54 -70V-38Z', 1)}{lit('M103 -110V-134Q112 -146 121 -134V-110Z', 2)}<Clay d="M-42 3V-56Q-15 -96 12 -56V3Z" c="#8a4f3a" s={0.8} /></>}
  </g>;
};
const Tree: React.FC<{x: number; y: number; s: number; c: string; t: number; p: number; k?: number}> = ({x, y, s, c, t, p, k = 0}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${2.4 * wave(t, 1, p)})`}><ellipse cx={8} cy={6} rx={40} ry={11} fill="#3a2a4a" opacity={0.3} /><Clay d="M-8 4L-6 -44H6L8 4Z" c="#a8704a" s={0.7} />{k ? <><Clay d="M-46 -34Q0 -22 46 -34L20 -84H-20Z" c={c} /><Clay d="M-34 -76Q0 -66 34 -76L6 -136H-6Z" c={c} /></> : <><Clay d="M-44 -74A44 42 0 1 1 44 -74A44 42 0 1 1 -44 -74Z" c={c} />{[[-16, -92], [14, -64], [18, -100]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#fff" opacity={0.22} />)}</>}</g>;

export const M047ClayVillage: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#7f86c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f69b4" /><stop offset="0.6" stopColor="#b79bd0" /><stop offset="1" stopColor="#ffc7b0" /></linearGradient>
          <linearGradient id="ch" x1="0.05" y1="0" x2="0.95" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.6" stopColor="#3a1a4a" stopOpacity="0.03" /><stop offset="1" stopColor="#3a1a4a" stopOpacity="0.42" /></linearGradient>
          <radialGradient id="wg"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></radialGradient>
          <radialGradient id="mo" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffbe0" /><stop offset="1" stopColor="#f0bd52" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {/* bintang + bulan + awan bergantung tali */}
        {[[520, 250, 0.2], [820, 150, 0.6], [180, 400, 0.4], [1700, 210, 0.1], [980, 330, 0.8]].map(([x, y, p], i) => <g key={i} transform={`rotate(${3 * wave(t, 1, p)} ${x} -60)`}><path d={`M${x} -60V${y - 26}`} stroke="#fff" strokeWidth={2.6} opacity={0.6} /><g transform={`translate(${x} ${y})`}><Clay d="M0 -28L8 -9L28 -8L12 5L18 25L0 13L-18 25L-12 5L-28 -8L-8 -9Z" c="#ffd35a" s={0.7} /></g></g>)}
        <g transform={`rotate(${2 * wave(t, 1, 0.3)} 330 -80)`}><path d="M330 -80V90" stroke="#fff" strokeWidth={3} opacity={0.6} /><g transform="translate(330 200)"><path d="M26 -108A112 112 0 1 0 98 62A92 92 0 1 1 26 -108Z" fill="url(#mo)" stroke="#f6cc68" strokeWidth={9} strokeLinejoin="round" /><circle cx={-66} cy={-8} r={11} fill="#d99a2e" opacity={0.42} /><circle cx={-44} cy={52} r={8} fill="#d99a2e" opacity={0.42} /></g></g>
        {[[660, 420, 1, 0.5], [1810, 390, 0.9, 0.15], [1140, 190, 1.1, 0.75]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 34 * wave(t, 1, p)} ${y}) scale(${s})`}><path d="M-46 -40V-560M50 -40V-560" stroke="#fff" strokeWidth={2.6} opacity={0.5} /><Clay d="M-116 22C-146 -6 -112 -40 -80 -28C-72 -70 -14 -76 2 -44C24 -70 78 -56 76 -20C116 -26 128 14 100 24C40 34 -70 34 -116 22Z" c="#fff4ee" /></g>)}
        {/* bukit plastisin bertingkat */}
        <Clay d="M-60 760C120 640 380 640 560 740C660 800 760 860 700 1100H-60Z" c="#6fae8e" s={2} /><Tree x={150} y={700} s={1} c="#4f9a7a" t={t} p={0.2} k={1} /><Tree x={300} y={690} s={0.8} c="#e58a6a" t={t} p={0.5} /><Tree x={440} y={730} s={1.1} c="#4f9a7a" t={t} p={0.8} k={1} />
        <Clay d="M760 700C900 540 1080 430 1330 424C1580 430 1800 520 2000 680V1100H640C640 900 700 760 760 700Z" c="#8cc78a" s={2} /><House h={HS[0]} t={t} /><Tree x={1500} y={490} s={0.72} c="#f0a04a" t={t} p={0.1} /><Tree x={1190} y={500} s={0.7} c="#4f9a7a" t={t} p={0.6} k={1} />
        <Clay d="M620 860C760 640 960 560 1240 580C1500 560 1760 580 2000 740V1100H560C560 980 580 900 620 860Z" c="#7ab87c" s={2} />{[1, 2].map((i) => <House key={i} h={HS[i]} t={t} />)}<Tree x={960} y={620} s={0.85} c="#4f9a7a" t={t} p={0.3} k={1} /><Tree x={1410} y={600} s={0.75} c="#e58a6a" t={t} p={0.9} /><Tree x={1760} y={640} s={0.8} c="#4f9a7a" t={t} p={0.4} k={1} />
        <Clay d="M520 980C660 780 900 710 1180 740C1480 700 1780 740 2000 860V1120H480Z" c="#69a86f" s={2} />{[3, 4, 5].map((i) => <House key={i} h={HS[i]} t={t} />)}<Tree x={1060} y={760} s={0.95} c="#f0a04a" t={t} p={0.15} /><House h={HS[6]} t={t} />
        {/* laluan batu */}
        {Array.from({length: 13}, (_, i) => { const u = i / 12, x = 1240 - 130 * Math.sin(u * 3.4) - u * 330, y = 730 + u * 320; return <Clay key={i} d={`M${x - 24 - u * 22} ${y}Q${x} ${y - 14 - u * 8} ${x + 24 + u * 22} ${y}Q${x} ${y + 15 + u * 9} ${x - 24 - u * 22} ${y}Z`} c={i % 2 ? '#f3dcc0' : '#e6c4a4'} s={0.5} />; })}
        <Clay d="M-60 960C200 890 560 900 800 990C1100 1060 1500 960 1980 990V1140H-60Z" c="#5a9966" s={2} />
        <Tree x={90} y={980} s={1.5} c="#e58a6a" t={t} p={0.7} /><Tree x={620} y={1000} s={1.3} c="#4f9a7a" t={t} p={0.25} k={1} /><Tree x={1800} y={1010} s={1.4} c="#f0a04a" t={t} p={0.55} />
        {/* pagar + biri-biri */}
        {Array.from({length: 6}, (_, i) => <Clay key={i} d={`M${196 + i * 62} 1010V950Q${204 + i * 62} 938 ${212 + i * 62} 950V1010Z`} c="#c98a5a" s={0.6} />)}<Clay d="M180 966H534V976H180Z" c="#d99a68" s={0.5} />
        <g transform={`translate(${330} ${932 - Math.abs(wave(t, 3)) * 10})`}>{[-22, -8, 14, 26].map((x) => <path key={x} d={`M${x} 10V34`} stroke="#4a3550" strokeWidth={9} strokeLinecap="round" />)}<Clay d="M-46 0C-56 -22 -36 -40 -20 -34C-10 -50 14 -48 22 -34C44 -38 56 -14 44 2C36 18 -34 18 -46 0Z" c="#fff6ee" /><Clay d="M38 -30Q60 -40 66 -18Q62 -2 44 -8Z" c="#4a3550" s={0.7} /><circle cx={56} cy={-20} r={4} fill="#fff" /></g>
        {DENT.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y + 180} rx={d.s} ry={d.s * 0.4} transform={`rotate(${d.a * 0.2} ${d.x} ${d.y + 180})`} fill={d.k > 0.5 ? '#fff' : '#234a34'} opacity={0.09} />)}
        {/* asap cerobong */}
        {[1, 5, 6].map((i) => { const h = HS[i]; return [0, 1, 2, 3].map((k) => { const u = (t * 2 + k / 4 + h.p) % 1, s = h.s * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (0.6 + u * 0.7); return s > 0.02 && <g key={i + '-' + k} transform={`translate(${h.x + 56 * h.s + 26 * Math.sin(TAU * (u + h.p)) * u + 40 * u} ${h.y - 212 * h.s - u * 150}) scale(${s})`}><Clay d="M-30 10C-44 -8 -26 -28 -10 -22C-2 -40 28 -34 28 -14C46 -8 40 16 22 16C6 24 -18 22 -30 10Z" c="#fff6f2" s={0.7} /></g>; }); })}
      </svg>
    </AbsoluteFill>
  );
};
