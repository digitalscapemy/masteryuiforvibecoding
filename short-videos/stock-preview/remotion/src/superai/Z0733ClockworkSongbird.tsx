import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** burung mekanikal menyanyi, not terbang | paruh, sayap */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [k, q] of [[0, 0], [0.16, 1], [0.38, 1], [0.54, 0]]) { const a = ((i + k) / n) * TAU, m = r + q * h; d += `${d ? 'L' : 'M'}${(Math.cos(a) * m).toFixed(1)} ${(Math.sin(a) * m).toFixed(1)}`; } return d + 'Z'; };

const S0: React.FC = () => {
  const t = useT();
const op = Math.max(0, wave(t, 6)) * (0.5 + 0.5 * wave(t, 1)), wg = 14 * Math.max(0, wave(t, 6, 0.1)) * (0.5 + 0.5 * wave(t, 1)), GR = (x: number, y: number, n: number, r: number, h: number, c: string, d: number, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${d * 360 / n * 12 * t})`}><path d={gear(n, r, h)} fill={sh(c, -0.35)} transform="translate(3 4)" /><path d={gear(n, r, h)} fill={c} /><circle r={r * 0.72} fill={sh(c, -0.18)} />{N(5).map((i) => <path key={i} d={`M0 0V${-r * 0.7}`} stroke={c} strokeWidth={r * 0.17} transform={`rotate(${i * 72})`} />)}<circle r={r * 0.24} fill="#f7e6b0" /></g>;
return <>
  <Bg c={['#bfe3dc', '#e3f1e4', '#fbf0d6']} /><circle cx={640} cy={470} r={400} fill="#fff8e6" opacity={0.75} />{N(3).map((i) => { const u = mod(t * 2 + i / 3); return <path key={i} d={`M${930 + u * 160} ${330 - u * 30}a${70 + u * 90} ${70 + u * 90} 0 0 1 0 ${120 + u * 130}`} stroke="#e8a23f" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.7} />; })}
  <path d="M-20 800Q300 760 620 800T1160 760Q1220 740 1290 690" stroke="#7a4f30" strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M-20 790Q300 750 620 790T1160 750" stroke="#a87448" strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M980 775Q1060 850 1130 870M260 775Q220 700 150 670" stroke="#7a4f30" strokeWidth={24} fill="none" strokeLinecap="round" />
  {[[1290, 690, -40], [1130, 870, 30], [1200, 740, -90], [150, 670, 200], [210, 700, 260], [1060, 840, 110], [80, 780, 100]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 7 * wave(t, 2, i * 0.17)})`}><path d="M0 0C30 -34 90 -34 122 0C90 30 30 30 0 0Z" fill={i % 2 ? '#3f9a80' : '#5fb58f'} /><path d="M8 0H108" stroke="#2c7a66" strokeWidth={5} /></g>)}
  <g transform={`translate(0 ${-4 * op})`}><path d="M420 560C330 600 240 690 196 770L300 740L330 780C390 720 450 680 500 650Z" fill="#1f6f74" /><path d="M420 590L226 756M450 620L312 758" stroke="#8fd0c4" strokeWidth={7} strokeLinecap="round" /><path d="M580 760V800M660 750V796" stroke="#8a5f1c" strokeWidth={15} /><path d="M548 800H606M630 796H690" stroke="#8a5f1c" strokeWidth={13} strokeLinecap="round" />
    <path d="M400 600C400 450 520 350 660 340C740 330 800 370 800 440C806 600 740 760 590 770C470 776 404 710 400 600Z" fill="#d9a23c" /><path d="M470 690C520 750 600 764 660 740C740 700 780 600 794 500C740 620 620 700 470 690Z" fill="#b57d22" /><circle cx={596} cy={570} r={138} fill="#3a2a16" /><circle cx={596} cy={570} r={138} fill="none" stroke="#f2c968" strokeWidth={13} />{GR(560, 590, 14, 62, 13, '#e8b64a', 1, 0)}{GR(654, 530, 8, 32, 12, '#c9783a', -1.0, 1)}{GR(646, 636, 10, 40, 11, '#9fb4b0', -1, 2)}{GR(560, 490, 8, 26, 10, '#f2d27a', -1, 3)}<path d="M500 520A116 116 0 0 1 560 464" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.55} />
    <g transform={`rotate(${-wg} 440 520)`}><path d="M430 500C380 560 330 640 320 730C400 700 470 640 500 560Z" fill="#2f8f8f" /><path d="M424 540L340 704M452 558L392 668" stroke="#a9e0d4" strokeWidth={7} strokeLinecap="round" /><circle cx={450} cy={524} r={20} fill="#f2c968" /><circle cx={450} cy={524} r={8} fill="#7a5418" /></g>
    <g transform={`rotate(${-9 * op} 740 380)`}><circle cx={752} cy={330} r={112} fill="#2f8f8f" /><path d="M670 406A112 112 0 0 0 850 384Q780 420 670 406Z" fill="#1f6f74" /><path d="M700 236Q690 180 720 150Q734 190 742 222M744 222Q748 170 784 156Q784 196 776 224" fill="#e8704a" /><g transform={`rotate(${-15 * op} 846 330)`}><path d="M846 296L956 326L850 340Z" fill="#f2b43c" /></g><g transform={`rotate(${17 * op} 846 336)`}><path d="M850 338L936 346L846 366Z" fill="#d98f1f" /></g><circle cx={790} cy={306} r={33} fill="#f7e6b0" /><circle cx={790} cy={306} r={33} fill="none" stroke="#b57d22" strokeWidth={7} /><circle cx={796} cy={304} r={15} fill="#26323a" /><circle cx={802} cy={298} r={5} fill="#fff" />{N(4).map((i) => <circle key={i} cx={690 + i * 16} cy={376 + i * 7} r={6} fill="#f2c968" />)}</g>
    <g transform={`translate(412 640) rotate(${360 * 2 * t})`}><path d="M-40 -20A22 22 0 1 0 -40 20L0 7V-7ZM40 -20A22 22 0 1 1 40 20L0 7V-7Z" fill="#c9d2d6" transform="scale(1 0.9)" /></g></g>
  {N(7).map((i) => { const u = mod(t * 2 + i / 7), x = 960 + u * 560, y = 320 - 120 * Math.sin(u * 4 + i * 0.9) - u * 60 + (i % 3) * 50, c = ['#e8704a', '#2f8f8f', '#e8a23f'][i % 3]; return <g key={i} transform={`translate(${x} ${y}) rotate(${12 * Math.sin(u * 7)}) scale(${0.6 + u * 0.7})`} opacity={Math.min(1, u * 7, (1 - u) * 4)}><ellipse cx={-10} cy={26} rx={18} ry={13} fill={c} transform="rotate(-18 -10 26)" /><path d={i % 2 ? 'M6 22V-44Q32 -28 28 2' : 'M6 22V-44H56V14'} stroke={c} strokeWidth={8} fill="none" />{i % 2 === 0 && <ellipse cx={41} cy={18} rx={18} ry={13} fill={c} transform="rotate(-18 41 18)" />}</g>; })}
</>;
};

export const Z0733ClockworkSongbird: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
