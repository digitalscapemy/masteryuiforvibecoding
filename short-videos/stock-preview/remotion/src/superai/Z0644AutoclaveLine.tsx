import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** bekas kultur bergerak pada penghantar ke pengimbas | jalan penghantar */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);

const SP = 320;
const S0: React.FC = () => {
  const t = useT();
const off = SP * 4 * t, sc = mod(t * 4);
const bot = (i: number) => { const x = i * SP + off - SP * 5 + 60, ok = x > 1180, K = [['#ff8f7a', '#ffc2b0'], ['#5fb8e8', '#b2e0f7'], ['#ffcf66', '#ffe9b3'], ['#7fd0a5', '#c6efd8']][mod(i, 4)], sl = 6 * wave(t, 4); return <g key={i} transform={`translate(${x} 0)`}>
  <ellipse cy={806} rx={98} ry={12} fill="#20405a" opacity={0.2} /><path d="M-34 470V520C-34 548 -92 556 -92 606V780Q-92 802 -70 802H70Q92 802 92 780V606C92 556 34 548 34 520V470Z" fill="#ffffff" opacity={0.75} /><path d={`M-84 ${640 + sl}Q-40 ${630 - sl} 0 640T84 ${640 - sl}V776Q84 794 66 794H-66Q-84 794 -84 776Z`} fill={K[0]} />{N(4).map((j) => { const u = mod(t * 4 + j / 4 + i * 0.3); return <circle key={j} cx={-54 + j * 36} cy={780 - u * 120} r={5 + j % 2 * 3} fill={K[1]} opacity={Math.sin(Math.PI * u)} />; })}<path d="M-34 470V520C-34 548 -92 556 -92 606V780Q-92 802 -70 802H70Q92 802 92 780V606C92 556 34 548 34 520V470Z" fill="none" stroke="#8fb2c8" strokeWidth={6} /><path d="M-70 616V760" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><rect x={-44} y={430} width={88} height={48} rx={10} fill="#33526b" /><rect x={-44} y={430} width={88} height={16} rx={8} fill="#4d7390" /><g transform="translate(30 716)" opacity={ss(1180, 1240, x)}><circle r={30} fill="#37b87c" /><path d="M-13 1L-3 11L14 -9" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></g>; };
return <>
  <Bg c={['#eaf4fb', '#d5e8f4']} />{N(7).map((i) => <g key={i}><rect x={60 + i * 290} y={360} width={200} height={330} rx={20} fill="#c3dcec" /><rect x={84 + i * 290} y={384} width={152} height={140} rx={12} fill="#deeef8" /></g>)}<rect y={690} width={W} height={400} fill="#b9d3e4" />
  <path d="M900 800V300Q900 260 940 260H1180Q1220 260 1220 300V800H1160V330H960V800Z" fill="#3f617c" opacity={0.85} transform="translate(20 -14)" />
  {N(13).map(bot)}
  <rect y={806} width={W} height={34} fill="#33526b" /><path d={`M0 823H${W}`} stroke="#6f93ac" strokeWidth={10} strokeDasharray="40 40" strokeDashoffset={-off} /><rect y={840} width={W} height={60} fill="#4d7390" />{N(14).map((i) => <g key={i} transform={`translate(${70 + i * 140} 870) rotate(${360 * 8 * t})`}><circle r={22} fill="#dfeaf2" /><path d="M-22 0H22M0 -22V22" stroke="#33526b" strokeWidth={6} /></g>)}{[240, 960, 1680].map((x) => <rect key={x} x={x - 26} y={900} width={52} height={190} fill="#3f617c" />)}
  <path d="M870 806V290Q870 230 930 230H1170Q1230 230 1230 290V806H1170V310Q1170 290 1150 290H950Q930 290 930 310V806Z" fill="#ff7f66" /><path d="M870 806V290Q870 230 930 230H1170Q1200 230 1216 246H950Q900 246 900 300V806Z" fill="#ff9c87" />
  <path d={`M1050 300L${930} 806H1170Z`} fill="#8af0ff" opacity={0.28 * pulse(sc, 0.25, 0.2)} /><rect x={990} y={286} width={120} height={34} rx={10} fill="#33526b" /><path d={`M940 ${420 + 370 * mod(t * 4 + 0.5)}H1160`} stroke="#5df2ff" strokeWidth={7} strokeLinecap="round" opacity={0.85} /><circle cx={1050} cy={200} r={20} fill={cm('#1e8f5b', '#6dffb0', pulse(sc, 0.6, 0.15))} /><rect x={1042} y={212} width={16} height={22} fill="#33526b" />
</>;
};

export const Z0644AutoclaveLine: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
