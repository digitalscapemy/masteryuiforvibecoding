// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 690, Y = 540;
const Hat = (x0, x1, f, g, n) => rg(n, (i) => { const y = lp(x0, x1, (i + 0.5) / n); return [f(y), y, g(y)]; });
/** roket sulaman dalam ram bulat: api jahitan, bintang berkelip. */
export const Z0989HoopRocket: React.FC = () => {
  const t = useT();
  const St = ({L, c, w = 7}) => <g strokeLinecap="round">{L.map(([a, y, b], i) => Math.abs(b - a) > 3 && <g key={i}><path d={`M${a} ${y + 2}L${b} ${y + 2}`} stroke="#0a1230" strokeWidth={w} opacity={0.35} /><path d={`M${a} ${y}L${b} ${y}`} stroke={i % 2 ? c[0] : c[1]} strokeWidth={w} /><path d={`M${a + 4} ${y - 1.6}L${lp(a, b, 0.6)} ${y - 1.6}`} stroke="#fff" strokeWidth={1.8} opacity={0.4} /></g>)}</g>;
  const bw = (y) => 92 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, (y + 250) / 470) * 0.62 + 0.02)), 0.75) * (y > 120 ? 1 - (y - 120) / 400 : 1), fb = (y, p) => 12 * wave(t, 4, y / 120 + p);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wv" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 2H10M2 0V10" stroke="#fff" strokeWidth="1.6" opacity="0.07" /><path d="M0 7H10M7 0V10" stroke="#000" strokeWidth="1.6" opacity="0.14" /></pattern><LG id="tb" u={[0, 0, W, H]} s={[[0, '#f3e6d6'], [1, '#dcc4a8']]} /><LG id="wd" u={[X - 480, 60, X + 480, 1020]} s={[[0, '#f2cf94'], [0.5, '#c98f4c'], [1, '#8a5a28']]} /></defs>
        <rect width={W} height={H} fill="url(#tb)" />{rg(7, (i) => <path key={i} d={`M0 ${i * 160 + 50}Q600 ${i * 160 + 20} 1100 ${i * 160 + 56}T1920 ${i * 160 + 40}`} stroke="#b8946c" strokeWidth={3} fill="none" opacity={0.3} />)}
        <path d="M150 200Q40 420 120 620T210 1000L640 1060L1160 1000Q1290 700 1220 460T1100 130L640 40Z" fill="#8a6a4c" opacity={0.3} transform="translate(16 22)" /><path d="M150 200Q40 420 120 620T210 1000L640 1060L1160 1000Q1290 700 1220 460T1100 130L640 40Z" fill="#1f2f63" /><path d="M150 200Q40 420 120 620T210 1000L640 1060L1160 1000Q1290 700 1220 460T1100 130L640 40Z" fill="url(#wv)" />
        <circle cx={X + 8} cy={Y + 14} r={466} fill="none" stroke="#0a1230" strokeWidth={46} opacity={0.5} /><circle cx={X} cy={Y} r={450} fill="#24376f" /><circle cx={X} cy={Y} r={450} fill="url(#wv)" />
        {/* bulan, bintang jahit */}<g transform={`translate(${X + 250} ${Y - 220})`}><St L={Hat(-74, 74, (y) => -Math.sqrt(74 * 74 - y * y), (y) => y * y < 60 * 60 ? 34 - Math.sqrt(Math.max(0, 66 * 66 - y * y)) - 4 : Math.sqrt(74 * 74 - y * y) * 0.3, 19)} c={['#f7d98a', '#ffe9b0']} /></g>
        {rg(26, (i) => { const a = hs(i, 1) * TAU, q = 170 + 250 * Math.sqrt(hs(i, 2)), p = pol(X, Y, q, a), s = (0.55 + 0.6 * hs(i, 3)) * (0.75 + 0.25 * wave(t, 1 + (i % 3), hs(i, 4))), k = ['#fff3c8', '#8fd0f0', '#ffb0a0'][i % 3]; return Math.abs(p[0] - X) > 130 + (p[1] > Y + 90 ? 70 : 0) && Math.hypot(p[0] - X - 250, p[1] - Y + 220) > 100 && <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s}) rotate(${hs(i, 5) * 40})`} stroke={k} strokeWidth={7} strokeLinecap="round">{[0, 45, 90, 135].map((d, j) => <path key={d} d={j % 2 ? 'M-14 0H14' : 'M-26 0H26'} transform={`rotate(${d})`} />)}</g>; })}
        <g fill="none" stroke="#8fd0f0" strokeWidth={6} strokeLinecap="round" strokeDasharray="22 15">{[[-250, 250, 90], [230, 210, 64]].map(([x, y, r], i) => <circle key={i} cx={X + x} cy={Y + y} r={r} strokeDashoffset={(i ? 1 : -1) * t * 148} />)}</g><g transform={`translate(${X - 250} ${Y + 250})`}><St L={Hat(-56, 56, (y) => -Math.sqrt(3136 - y * y), (y) => Math.sqrt(3136 - y * y), 15)} c={['#e88aa8', '#f7b0c4']} /></g><g transform={`translate(${X + 230} ${Y + 210})`}><St L={Hat(-34, 34, (y) => -Math.sqrt(1156 - y * y), (y) => Math.sqrt(1156 - y * y), 9)} c={['#5fc0a8', '#8fe0c8']} /></g>
        <g transform={`translate(${X} ${Y - 30 + 8 * wave(t, 2)}) rotate(9)`}>
          <St L={Hat(206, 380, (y) => -60 * Math.pow(Math.max(0, 1 - (y - 206) / 174), 0.8) + fb(y, 0), (y) => 60 * Math.pow(Math.max(0, 1 - (y - 206) / 174), 0.8) + fb(y, 0), 22)} c={['#f58a2a', '#ffa84a']} /><St L={Hat(206, 310, (y) => -32 * (1 - (y - 206) / 104) + fb(y, 0), (y) => 32 * (1 - (y - 206) / 104) + fb(y, 0), 13)} c={['#ffe27a', '#fff3b8']} />
          {[-1, 1].map((s) => <St key={s} L={Hat(70, 234, (y) => s * (bw(y) - 6), (y) => s * (bw(y) + 78 * Math.sin(Math.PI * 0.5 * (y - 70) / 164)), 20)} c={['#d8402c', '#f0634a']} />)}
          <St L={Hat(-250, 200, (y) => -bw(y), (y) => bw(y), 56)} c={['#f4ecd8', '#fffaf0']} /><St L={Hat(-250, -140, (y) => -bw(y), (y) => bw(y), 14)} c={['#d8402c', '#f0634a']} /><St L={Hat(140, 200, (y) => -bw(y), (y) => bw(y), 7)} c={['#f5a02a', '#ffc04a']} />
          <circle cy={-40} r={54} fill="#f5a02a" />{rg(30, (i) => <path key={i} d="M0 -36V-56" stroke={i % 2 ? '#ffc04a' : '#e88a1a'} strokeWidth={9} strokeLinecap="round" transform={`translate(0 -40) rotate(${i * 12})`} />)}<g transform="translate(0 -40)"><St L={Hat(-34, 34, (y) => -Math.sqrt(1156 - y * y), (y) => Math.sqrt(1156 - y * y), 9)} c={['#3f9fd8', '#7fcaf0']} /></g></g>
        <circle cx={X} cy={Y} r={462} fill="none" stroke="url(#wd)" strokeWidth={38} /><circle cx={X} cy={Y} r={478} fill="none" stroke="#fff3d8" strokeWidth={4} opacity={0.5} /><circle cx={X} cy={Y} r={462} fill="none" stroke="#8a5a28" strokeWidth={3} opacity={0.7} /><g transform={`translate(${X} ${Y - 490})`}><rect x={-46} y={-30} width={38} height={46} rx={6} fill="#c98f4c" /><rect x={8} y={-30} width={38} height={46} rx={6} fill="#c98f4c" /><rect x={-66} y={-15} width={132} height={13} rx={6} fill="#d8c27a" /><circle cx={72} cy={-9} r={17} fill="#e8d48a" /></g>
        {/* jarum, benang */}<path d={`M1290 800C1400 ${700 + 10 * wave(t, 1)} 1500 ${940 + 10 * wave(t, 1, 0.3)} 1640 860S1800 900 1940 840`} stroke="#d8402c" strokeWidth={8} fill="none" /><path d="M1180 900L1300 792" stroke="#8f98a8" strokeWidth={10} strokeLinecap="round" /><path d="M1184 894L1296 794" stroke="#fff" strokeWidth={3} /><g transform="translate(1660 180)">{['#f5a02a', '#3f9fd8'].map((k, i) => <g key={k} transform={`translate(${i * 120} ${i * 40})`}><rect x={-40} y={-64} width={80} height={16} rx={6} fill="#c98f4c" /><rect x={-40} y={48} width={80} height={16} rx={6} fill="#c98f4c" /><rect x={-32} y={-50} width={64} height={100} rx={8} fill={k} />{rg(8, (j) => <path key={j} d={`M-32 ${-42 + j * 12}L32 ${-38 + j * 12}`} stroke="#fff" strokeWidth={3} opacity={0.35} />)}</g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
