import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Komik halftone: payung golf berdiri sendiri, hujan serong, kilat berkala, lopak beriak. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const bolt = 'M0 0L-70 130L-20 128L-96 270L40 104L-16 106L46 0Z';

export const P0046RainDelay: React.FC = () => {
  const t = useT();
  const fl = pulse(t, 0.3, 0.02) + pulse(t, 0.37, 0.014) + pulse(t, 0.8, 0.018), f = Math.min(1, fl);
  return (
    <AbsoluteFill style={{background: '#2f6fc4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="d1" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={13} cy={13} r={6} fill="#1b3f8a" /></pattern><pattern id="d2" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={9} cy={9} r={4.6} fill="#0f8a5a" /></pattern><pattern id="d3" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={8} cy={8} r={3.6} fill="#d98a12" /></pattern><LG id="m1" c={['#ffffff', '#ffffff00']} /><mask id="mk"><rect width={W} height={700} fill="url(#m1)" /></mask></defs>
        <rect width={W} height={H} fill={f > 0.5 ? '#9fd0ff' : '#3f86dc'} /><rect width={W} height={700} fill="url(#d1)" mask="url(#mk)" opacity={0.75} />
        {[[330, 150, 1.2], [960, 110, 1.5], [1620, 160, 1.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><path d="M-250 70Q-310 60 -290 10Q-280 -30 -220 -26Q-210 -100 -120 -86Q-70 -150 20 -110Q100 -150 150 -80Q230 -90 240 -20Q300 -10 280 40Q270 76 220 70Z" fill="#54638f" stroke="#101a3c" strokeWidth={9} /><path d="M-240 40Q-120 66 0 40T240 30" stroke="#101a3c" strokeWidth={6} fill="none" opacity={0.5} /><path d="M-200 -14Q-180 -70 -110 -60M-40 -84Q30 -110 90 -70" stroke="#a9b8e0" strokeWidth={11} fill="none" strokeLinecap="round" /></g>)}
        {[[600, 200, 0.3, 1.3], [1440, 220, 0.8, 1.5]].map(([x, y, p, s], i) => { const k = Math.min(1, pulse(t, p, 0.03) * 1.5); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={k}><path d={bolt} fill="#ffe23a" stroke="#101a3c" strokeWidth={8} strokeLinejoin="round" /></g>; })}
        <path d="M0 800Q480 740 960 786T1920 770V1080H0Z" fill="#2fc07a" stroke="#101a3c" strokeWidth={10} /><path d="M0 860Q480 800 960 850T1920 840V1080H0Z" fill="url(#d2)" opacity={0.8} />
        <ellipse cx={1180} cy={942} rx={480} ry={60} fill="#101a3c" opacity={0.35} />{[[520, 960, 250, 36], [1560, 990, 270, 34], [960, 1030, 200, 26]].map(([x, y, a, b], i) => <g key={i}><ellipse cx={x} cy={y} rx={a} ry={b} fill="#7cc4ff" stroke="#101a3c" strokeWidth={8} /><path d={`M${x - a * 0.6} ${y - b * 0.3}H${x - a * 0.1}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />{A(4, (k) => { const u = fr(t * 4 + k / 4 + i * 0.1), cx = x + (k - 1.5) * a * 0.4; return <ellipse key={k} cx={cx} cy={y + ((k % 2) - 0.5) * b * 0.5} rx={6 + u * 56} ry={2 + u * 9} fill="none" stroke="#fff" strokeWidth={5 * (1 - u) + 0.5} opacity={Math.sin(Math.PI * u)} />; })}</g>)}
        {[680, 1660].map((x) => <g key={x}><path d={`M${x - 44} 900a44 50 0 0 1 88 0Z`} fill="#ff4f4f" stroke="#101a3c" strokeWidth={9} /><path d={`M${x - 22} 874q6 -18 22 -20`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        <g transform={`rotate(${9 + 3 * wave(t, 2)} 1180 940)`}><path d="M1172 940V360H1188V940Z" fill="#fff" stroke="#101a3c" strokeWidth={7} /><path d="M1164 940V850H1196V940Q1180 956 1164 940Z" fill="#7a4a2c" stroke="#101a3c" strokeWidth={8} />
          {(() => { const c = ['#ff4f4f', '#fff', '#ff4f4f', '#fff', '#ff4f4f', '#fff'], n = 6, L = A(n + 1, (i) => 1180 - 400 * Math.cos((i / n) * Math.PI)); return <g stroke="#101a3c" strokeWidth={9} strokeLinejoin="round">{A(n, (i) => { const a = L[i], b = L[i + 1], ya = 560 - 14 * Math.sin((i / n) * Math.PI), yb = 560 - 14 * Math.sin(((i + 1) / n) * Math.PI); return <path key={i} d={`M1180 300C${lp(1180, a, 0.62)} 300 ${a} ${400} ${a} ${ya}Q${(a + b) / 2} ${ya - 40} ${b} ${yb}C${b} 400 ${lp(1180, b, 0.62)} 300 1180 300Z`} fill={c[i]} />; })}</g>; })()}<path d="M1180 300C1430 300 1580 400 1580 560Q1560 530 1526 542Q1490 400 1180 300Z" fill="url(#d3)" opacity={0.55} /><path d="M830 470Q880 370 1000 336" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} /><path d="M1172 306V268a8 8 0 0 1 16 0V306Z" fill="#101a3c" />
          {A(7, (i) => { const u = fr(t * 4 + i * 0.29), x = 800 + i * 127; return <path key={i} d={`M${x} ${572 + u * u * 320}q9 14 0 20q-9 -6 0 -20Z`} fill="#bfe4ff" stroke="#101a3c" strokeWidth={3} opacity={1 - u * 0.3} transform={`rotate(-9 ${x} 572)`} />; })}</g>
        {A(64, (i) => { const u = fr(t * (4 + (i % 3)) + i * 0.618), x = ((i * 137) % 2200) - 60 - u * 260, y = u * 1240 - 120, l = 50 + (i % 4) * 22; return <path key={i} d={`M${x} ${y}l${-l * 0.21} ${l}`} stroke={i % 4 ? '#dff1ff' : '#101a3c'} strokeWidth={4 + (i % 3) * 1.5} strokeLinecap="round" opacity={0.75} />; })}<rect width={W} height={H} fill="#fff" opacity={f * 0.35} />
      </svg>
    </AbsoluteFill>
  );
};
