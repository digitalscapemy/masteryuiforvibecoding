import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Garis kapur berbintik dilukis mengikut kapur; pemadam menyapu kanan ke kiri; habuk kapur jatuh. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const CK: [string, number, string, number][] = [['M260 860Q420 560 760 640Q1060 720 1180 480Q1260 330 1480 300Q1700 300 1690 440Q1660 570 1480 560Q1360 560 1300 690Q1180 900 820 850Q560 800 440 930Q280 980 260 860Z', 0.0, '#f2f5ee', 7], ['M1440 430A96 60 0 1 0 1632 430A96 60 0 1 0 1440 430', 0.1, '#bff2b5', 6], ['M1540 430V250L1620 280L1540 312', 0.15, '#ff9f8f', 8], ['M960 560Q1010 500 1080 540Q1100 600 1030 610Q950 620 960 560Z', 0.2, '#ffe28a', 6], ['M700 920Q760 880 840 910Q850 960 780 966Q700 970 700 920Z', 0.23, '#ffe28a', 6], ['M1330 740Q1400 700 1470 740Q1480 790 1400 796Q1320 790 1330 740Z', 0.26, '#8fd6ff', 6], ['M346 870Q560 380 860 740', 0.32, '#ffffff', 7], ['M826 690L862 742L806 752', 0.4, '#ffffff', 7], ['M880 750Q1180 300 1520 420', 0.43, '#ffffff', 7], ['M1466 378L1524 420L1462 446', 0.5, '#ffffff', 7], ['M346 880Q700 980 1120 800Q1300 620 1380 600', 0.53, '#ffb86a', 5]];

export const P0178ChalkStrategy: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.69), er = ss(0.78, 0.93, u), ex = lp(2050, -260, er), D = CK.map(([, a]) => cl((u - 0.03 - a) / (a > 0.3 ? 0.09 : 0.08))), ai = D.findIndex((d) => d > 0 && d < 1);
  return (
    <AbsoluteFill style={{background: '#23493a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.5} cy={0.45} r={0.85} c={['#386b55', '#27503f', '#173529']} /><LG id="w" c={['#c98f5a', '#8a5a32']} /><clipPath id="c"><rect x={0} y={0} width={Math.max(0, er > 0 ? ex + 90 : W)} height={H} /></clipPath><RG id="d" c={['#ffffff1f', '#ffffff00']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(9, (i) => <ellipse key={i} cx={200 + i * 200} cy={300 + ((i * 190) % 560)} rx={280} ry={90} fill="url(#d)" transform={`rotate(-14 ${200 + i * 200} 400)`} />)}
        <g clipPath="url(#c)">{CK.map(([d, a, c, w], i) => D[i] > 0 && <g key={i} fill="none" strokeLinecap="round"><path d={d} pathLength={100} stroke={c} strokeWidth={w} strokeDasharray="100 200" strokeDashoffset={100 * (1 - D[i])} opacity={0.82} /><path d={d} pathLength={100} stroke={c} strokeWidth={w * 2.2} strokeDasharray="100 200" strokeDashoffset={100 * (1 - D[i])} opacity={0.13} /><path d={d} pathLength={100} stroke="#27503f" strokeWidth={w * 0.5} strokeDasharray={`${a > 0.3 ? '0.5 1.7' : '0.2 0.9'}`} opacity={0.75} transform="translate(2 1)" /></g>)}{[[346, 872], [868, 746], [1530, 428]].map(([x, y], i) => { const k = ss([0.3, 0.44, 0.55][i], [0.33, 0.47, 0.58][i], u); return k > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><circle r={20} fill="#f2f5ee" opacity={0.95} />{[[-7, -6], [6, -8], [-2, 4], [9, 5]].map(([p, q], j) => <circle key={j} cx={p} cy={q} r={3} fill="#27503f" />)}</g>; })}{A(26, (i) => { const k = ss(0.16 + i * 0.004, 0.2 + i * 0.004, u), x = [180, 560, 640, 1240, 1180, 1780, 1740][i % 7] + (i * 37) % 70, y = [640, 480, 430, 250, 900, 620, 760][i % 7] + (i * 23) % 60; return k > 0 && <path key={i} d={`M${x} ${y}l22 -46l22 46Z`} stroke="#a9e0b5" strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.8 * k} />; })}</g>
        {er > 0 && er < 1 && <g transform={`translate(${ex} ${540 + 330 * Math.sin(er * 26)}) rotate(8)`}><rect x={-90} y={-150} width={180} height={300} rx={14} fill="#1f2a26" /><rect x={-76} y={-150} width={152} height={300} rx={12} fill="url(#w)" /><rect x={-76} y={-150} width={34} height={300} rx={12} fill="#e9b67f" /></g>}{A(24, (i) => { const r = mulberry32(i + 3), v = fr(t * 2 + r()); return <circle key={i} cx={er > 0 && er < 1 ? ex + (r() - 0.5) * 300 : r() * W} cy={200 + r() * 500 + v * 320} r={1.500 + r() * 3} fill="#fff" opacity={0.45 * Math.sin(Math.PI * v) * (er > 0 && er < 1 ? 1 : 0.35)} />; })}
        <path d="M0 0H1920V34H0ZM0 1020H1920V1080H0ZM0 0H34V1080H0ZM1886 0H1920V1080H1886Z" fill="url(#w)" /><path d="M0 1020H1920V1030H0ZM0 34H1920V40H0Z" fill="#5a3818" /><rect x={260} y={1004} width={110} height={20} rx={9} fill="#fff" /><rect x={400} y={1006} width={80} height={18} rx={9} fill="#ffe28a" /><rect x={510} y={1006} width={92} height={18} rx={9} fill="#ff9f8f" />
      </svg>
    </AbsoluteFill>
  );
};
