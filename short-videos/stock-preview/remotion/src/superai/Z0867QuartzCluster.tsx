// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1240, Y = 930, CR = [[-330, -33, 330, 56], [330, 36, 340, 58], [-210, -22, 520, 70], [235, 24, 500, 74], [-95, -9, 690, 88], [110, 10, 640, 84], [10, 1, 830, 108], [-280, -44, 220, 50], [290, 46, 230, 52], [-150, -15, 340, 74], [165, 17, 320, 70], [10, 2, 400, 86], [-60, -26, 190, 54], [90, 28, 180, 52]];
/** gugusan kuarza tinggi berdenyut dari dalam: cahaya merambat dari tapak ke hujung. */
export const Z0867QuartzCluster: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[X, 720, 1300]} s={[[0, '#7a3a9a'], [0.4, '#3a1c5c'], [1, '#120822']]} /><RG id="g" u={[X, 800, 700]} s={[[0, '#ffb3dc', 0.75], [0.4, '#ff8ac8', 0.25], [1, '#ff8ac8', 0]]} />{CR.map(([x, a, h, w], i) => { const y = lp(Y + 400, Y - 1250, fr(t * 2)), S = (A, B, C) => [[0, A], [0.36, B], [0.5, C], [0.64, B], [1, A]]; return [['#ffd0ea', '#ffe6f5', '#ffffff'], ['#f08cc4', '#ffb3dc', '#fff6fb'], ['#a8418f', '#d065ae', '#ffd6ec']].map((c, k) => <LG key={`${i}${k}`} id={`q${i}-${k}`} u={[0, y + 300 - Y, 0, y - 300 - Y]} s={S(...c)} />); })}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M0 0H1920V210L1800 130L1700 300L1590 120L1450 220L1330 70L1180 190L1040 60L900 230L760 90L640 330L540 140L400 280L260 100L130 380L0 200Z" fill="#1d0e35" /><path d="M0 1080V560L120 700L190 620L300 860L430 780L600 940L1920 900V700L1830 800L1760 690L1640 1080Z" fill="#1d0e35" /><path d="M0 1080V720L90 820L210 760L340 950L1920 960V820L1800 900V1080Z" fill="#2a1548" />
        {rg(4, (i) => <path key={i} d={`M${120 + i * 130} ${1000 - i * 14}l20-${90 - i * 14} 22 ${90 - i * 14}Z`} fill={i % 2 ? '#8a3f9a' : '#b65ab0'} opacity={0.75} />)}
        <rect width={W} height={H} fill="url(#g)" opacity={0.7 + 0.3 * pulse(fr(t * 2), 0.15, 0.2)} /><ellipse cx={X} cy={955} rx={560} ry={64} fill="#0e061c" opacity={0.7} />
        {CR.map(([x, a, h, w], i) => { const tp = w * 0.95, L = -w / 2, m1 = -w * 0.2, m2 = w * 0.22, R = w / 2, tx = w * 0.06; return <g key={i} transform={`translate(${X + x * 0.62} ${Y - Math.abs(x) * 0.02}) rotate(${a})`} strokeLinejoin="round"><path d={`M${L} 20V${-h + tp}L${tx} ${-h}L${m1} ${-h + tp * 1.12}V20Z`} fill={`url(#q${i}-0)`} /><path d={`M${m1} 20V${-h + tp * 1.12}L${tx} ${-h}L${m2} ${-h + tp * 1.1}V20Z`} fill={`url(#q${i}-1)`} /><path d={`M${m2} 20V${-h + tp * 1.1}L${tx} ${-h}L${R} ${-h + tp * 0.96}V20Z`} fill={`url(#q${i}-2)`} /><path d={`M${L} ${-h + tp}L${m1} ${-h + tp * 1.12}L${m2} ${-h + tp * 1.1}L${R} ${-h + tp * 0.96}M${m1} 20V${-h + tp * 1.12}L${tx} ${-h}`} stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.65} /><path d={`M${L + 8} ${-h * 0.28}l${w * 0.18} -${h * 0.16}v40l-${w * 0.18} ${h * 0.16}Z`} fill="#fff" opacity={0.3} /></g>; })}
        <path d={`M${X - 430} 990L${X - 350} 910L${X - 240} 940L${X - 130} 900L${X} 936L${X + 120} 904L${X + 250} 944L${X + 350} 906L${X + 450} 990Z`} fill="#3a1f5e" /><path d={`M${X - 350} 910L${X - 240} 940L${X - 260} 990H${X - 430}ZM${X + 120} 904L${X + 250} 944L${X + 200} 990H${X + 60}Z`} fill="#553080" />
        {rg(34, (i) => { const k = fr(t * (1 + (i % 2)) + hs(i, 1)), x = X + (hs(i, 2) - 0.5) * 900 + 30 * wave(t, 1, hs(i, 3)), y = 940 - 820 * k, R = (3 + 6 * hs(i, 4)) * Math.sin(Math.PI * k); return <path key={i} d={`M${x} ${y - R * 2}L${x + R} ${y}L${x} ${y + R * 2}L${x - R} ${y}Z`} fill="#ffe0f2" />; })}
      </svg>
    </AbsoluteFill>
  );
};
