// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const Rl = ({d, f = '#d9ae72', w = 0, t: tr}) => <g transform={tr}><path d={d} fill="#5f3c1a" opacity={0.6} transform="translate(7 9)" /><path d={d} fill="#fff0cf" transform="translate(-3.5 -4)" /><path d={d} fill={f} /></g>;
/** bahtera timbul membawa orb matahari: dayung bergerak, alun. */
export const Z0968SunBargeOrb: React.FC = () => {
  const t = useT();
  const by = 9 * wave(t, 2), ro = 1.1 * wave(t, 2, 0.25);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" u={[0, 0, W, H]} s={[[0, '#e9c48c'], [0.5, '#d6a869'], [1, '#b07f45']]} /><RG id="or" c={[0.4, 0.35, 0.75]} s={[[0, '#fffbe0'], [0.45, '#ffdd7a'], [1, '#e8932c']]} /><RG id="g" u={[960, 500, 800]} s={[[0, '#fff3c0', 0.9], [0.3, '#ffdd8a', 0.4], [1, '#ffdd8a', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(150, (i) => <ellipse key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * H} rx={4 + 30 * hs(i, 3)} ry={2 + 7 * hs(i, 4)} fill={i % 2 ? '#8a5f30' : '#fff0cf'} opacity={0.11} />)}{[[0, 360], [700, 200], [1310, 420]].map(([x, y], i) => <path key={i} d={`M${x} ${y}l60 30 20 70 70 26 14 60`} stroke="#8a5f30" strokeWidth={4} fill="none" opacity={0.5} />)}<path d="M0 372H1920M640 0V372M1290 0V372" stroke="#8a5f30" strokeWidth={6} opacity={0.35} /><path d="M0 377H1920M645 0V372M1295 0V372" stroke="#fff0cf" strokeWidth={3} opacity={0.45} />
        <rect width={W} height={H} fill="url(#g)" opacity={0.8 + 0.2 * wave(t, 2)} />
        <g transform={`translate(0 ${by}) rotate(${ro} 960 760)`}>
          {rg(24, (i) => { const a = -Math.PI + (i + 0.5) * TAU / 24, k = 24 * wave(t, 3, i / 12); return <Rl key={i} d={pl([pol(960, 480, 176, a - 0.035), pol(960, 480, 236 + k, a), pol(960, 480, 176, a + 0.035)])} f="#e9c06a" />; })}
          <circle cx={969} cy={491} r={148} fill="#5f3c1a" opacity={0.6} /><circle cx={956} cy={475} r={148} fill="#fff0cf" /><circle cx={960} cy={480} r={146} fill="url(#or)" /><g fill="none" stroke="#b5701c" strokeWidth={5} opacity={0.65}><circle cx={960} cy={480} r={112} strokeDasharray="28 14" transform={`rotate(${t * 360} 960 480)`} /><circle cx={960} cy={480} r={72} /><circle cx={960} cy={480} r={34} fill="#fffbe0" /></g>
          <Rl d="M330 560Q300 480 350 420Q400 380 420 430Q380 450 400 520Q420 640 540 690H1380Q1500 640 1520 520Q1540 450 1500 430Q1520 380 1570 420Q1620 480 1590 560Q1560 760 1340 800H580Q360 760 330 560Z" /><Rl d="M560 720H1360L1346 744H574Z" f="#2f5f9a" /><Rl d="M590 760H1330L1310 780H610Z" f="#e9c06a" />
          <Rl d="M800 690V620H1120V690Z" f="#c99a5c" /><Rl d="M780 620Q960 570 1140 620L1120 636H800Z" f="#2f5f9a" />{rg(5, (i) => <Rl key={i} d={`M${826 + i * 60} 686V646H${854 + i * 60}V686Z`} f="#e9c06a" />)}
          {[[650, 1], [1270, -1]].map(([x, s], i) => <g key={i}><Rl d={`M${x - 9} 690V470H${x + 9}V690Z`} f="#c99a5c" /><Rl d={`M${x - 44} 470Q${x} ${388} ${x + 44} 470Q${x + 20} 486 ${x} 486T${x - 44} 470Z`} f="#2f5f9a" /><Rl d={`M${x - 22} 462Q${x} 410 ${x + 22} 462Z`} f="#c2502c" /></g>)}
          {rg(7, (i) => { const x = 620 + i * 112, a = 24 + 22 * wave(t, 2, -i * 0.05), l = 1 - 0.1 * wave(t, 2, 0.25 - i * 0.05); return <Rl key={i} d="M-6 -60H6V150Q28 170 22 236Q0 258 -22 236Q-28 170 -6 150Z" f={i % 2 ? '#c99a5c' : '#d9ae72'} t={`translate(${x} 752) rotate(${a}) scale(1 ${l})`} />; })}</g>
        {/* air zigzag */}{[0, 1, 2, 3].map((r0) => { const y = 880 + r0 * 50, o = (r0 % 2 ? -1 : 1) * t * 160, d = `M-200 ${y}${rg(30, () => 'l40 -20l40 20').join('')}v16${rg(30, () => 'l-40 -20l-40 20').join('')}Z`; return <Rl key={r0} d={d} f={['#3f7fb5', '#2f5f9a', '#3f7fb5', '#24497c'][r0]} t={`translate(${o + (r0 % 2) * 40} 0)`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
