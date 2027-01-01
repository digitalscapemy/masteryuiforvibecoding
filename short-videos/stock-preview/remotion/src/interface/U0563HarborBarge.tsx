// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** tongkang data di pelabuhan | tongkang beralun, camar, air | pelabuhan | sisi | ukiyo-e | indigo, krim | atas */
export const U0563HarborBarge: React.FC = () => {
  const t = useT();
  const wv = (y, a, n, s, c, c2, k) => { const L = 1920 / n, off = fr(t * s) * L; return <g key={k}>{A(n + 2, (i) => { const x = (i - 1) * L + (s > 0 ? off : off), e = Math.sin(TAU * (t + i * 0)) ; return <g key={i} transform={`translate(${x} ${y + 7 * wave(t, 1, k * 0.2)})`}><path d={`M0 0Q${L * 0.22} ${-a * 0.2} ${L * 0.42} ${-a}Q${L * 0.56} ${-a * 1.25} ${L * 0.66} ${-a * 0.9}Q${L * 0.54} ${-a * 0.8} ${L * 0.58} ${-a * 0.42}Q${L * 0.66} 0 ${L + 1} 0V420H0Z`} fill={c} stroke="#14264a" strokeWidth={5} strokeLinejoin="round" /><path d={`M${L * 0.14} ${a * 0.3}Q${L * 0.3} ${a * 0.12} ${L * 0.46} ${-a * 0.56}M${L * 0.3} ${a * 0.5}Q${L * 0.42} ${a * 0.3} ${L * 0.5} ${-a * 0.2}M${L * 0.66} ${a * 0.42}Q${L * 0.8} ${a * 0.2} ${L * 0.96} ${a * 0.32}`} stroke={c2} strokeWidth={6} fill="none" strokeLinecap="round" />{A(5, (j) => <circle key={j} cx={L * (0.44 + j * 0.056)} cy={-a * (1.02 + 0.16 * Math.sin(j * 1.3)) - 4} r={a * (0.1 + 0.03 * (j % 2))} fill="#fbf4e0" stroke="#14264a" strokeWidth={3.5} />)}</g>; })}</g>; };
  const bob = 12 * wave(t, 1), rl = 1.6 * wave(t, 1, 0.25);
  return (
    <AbsoluteFill style={{background: '#f0e3c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#c9d6cf,#f0e3c4,#f3c9a0" /><pattern id="gr" width="220" height="26" patternUnits="userSpaceOnUse"><path d="M0 6Q55 2 110 7T220 6M0 18Q55 23 110 17T220 18" stroke="#8a6f3c" strokeWidth="2" opacity=".14" fill="none" /></pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={360} cy={270} r={110} fill="#d9503a" />{[[0, 210, 620], [60, 250, 480], [1180, 160, 700], [1260, 204, 520]].map(([x, y, w], i) => <path key={i} d={`M${x + 24 * wave(t, 1, i * 0.2)} ${y}h${w}a18 18 0 0 1 0 36h${-w}a18 18 0 0 1 0 -36Z`} fill="#fbf4e0" opacity={0.9} />)}
        <path d="M420 680L760 330Q820 300 880 330L1240 680Z" fill="#4a6a94" stroke="#14264a" strokeWidth={6} /><path d="M650 444L760 330Q820 300 880 330L996 444L930 430L890 476L836 424L790 484L740 432L700 470Z" fill="#fbf4e0" stroke="#14264a" strokeWidth={5} strokeLinejoin="round" /><path d="M0 640L200 560L420 640L560 600V760H0ZM1300 660L1500 560L1700 620L1920 540V760H1300Z" fill="#7f97a8" stroke="#14264a" strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => { const u = fr(t + i * 0.25), x = -100 + u * 2120, y = 360 + i * 46 + 50 * Math.sin(u * 7 + i), f = 22 * Math.sin(TAU * t * 8 + i * 2); return <g key={i} transform={`translate(${x} ${y}) scale(${0.9 + i * 0.12})`}><path d={`M-60 ${-f}Q-30 -18 0 0Q30 -18 60 ${-f}Q34 2 0 16Q-34 2 -60 ${-f}Z`} fill="#fbf4e0" stroke="#14264a" strokeWidth={4.5} strokeLinejoin="round" /><path d="M0 4L24 10L4 18Z" fill="#d9503a" /></g>; })}
        {wv(760, 46, 7, 1, '#7fa9bd', '#dfeaea', 1)}
        <g transform={`translate(1150 ${bob}) rotate(${rl} 0 800)`} stroke="#14264a" strokeWidth={6} strokeLinejoin="round"><path d="M-470 760H480L420 880H-410Z" fill="#8a3a2a" /><path d="M-470 760H480L470 790H-455Z" fill="#d9503a" /><path d="M-380 560H300V760H-380Z" fill="#fbf4e0" /><path d="M-400 530H320V562H-400Z" fill="#35507c" />{A(8, (i) => <g key={i}><rect x={-356 + i * 81} y={592} width={60} height={136} fill={i % 3 === 1 ? '#f2b84a' : '#35507c'} /><path d={`M${-346 + i * 81} 622h40M${-346 + i * 81} 652h40M${-346 + i * 81} 682h40`} stroke={i % 3 === 1 ? '#8a5a1c' : '#9fb8d0'} strokeWidth={5} /></g>)}<path d="M330 760V600H430V760Z" fill="#f2d9a0" /><path d="M318 572H442V604H318Z" fill="#35507c" /><rect x={348} y={624} width={64} height={48} fill="#9fc4d6" />{[-300, -160, -20, 120].map((x, i) => <g key={x}><rect x={x} y={492} width={80} height={38} fill="#9fb0bd" /><g transform={`translate(${x + 40} 490) scale(1 .3)`}><circle r={34} fill="#35507c" /><g transform={`rotate(${360 * t * 5 + i * 30})`}>{[0, 1, 2, 3].map((j) => <path key={j} d="M0 0Q20 -8 20 -30Q0 -32 0 0Z" fill="#fbf4e0" strokeWidth={2} transform={`rotate(${j * 90})`} />)}</g></g></g>)}<path d="M380 572V460M380 470L450 486L380 504" fill="#d9503a" /></g>
        {wv(880, 78, 5, -1, '#3f6f98', '#a9c9d8', 2)}{wv(1000, 104, 4, 1, '#234a7c', '#7fa9c9', 3)}<rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
