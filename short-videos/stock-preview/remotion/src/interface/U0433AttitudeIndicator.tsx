// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** ufuk tiruan kokpit kaca | ufuk berguling dan angguk | kokpit | depan | instrumen skeumorf | biru, coklat | sisi */
export const U0433AttitudeIndicator: React.FC = () => {
  const t = useT();
  const rl = 24 * wave(t, 1), pt = 60 * wave(t, 2, 0.15), X = 960, Y = 540;
  const tape = (x, s, v) => <g><clipPath id={`t${x}`}><rect x={x - 75} y={250} width={150} height={580} rx={18} /></clipPath><rect x={x - 75} y={250} width={150} height={580} rx={18} fill="#0e1116" stroke="#3a404b" strokeWidth={5} /><g clipPath={`url(#t${x})`}>{A(24, (i) => { const y = 200 + fr(i / 24 + v) * 720, m = i % 4 === 0; return <rect key={i} x={s > 0 ? x - 70 : x + 70 - (m ? 64 : 34)} y={y - 3} width={m ? 64 : 34} height={6} fill="#fff" opacity={m ? 1 : 0.55} />; })}<rect x={s > 0 ? x - 75 : x + 61} y={430} width={14} height={220} fill="#3ddc84" /></g><path d={s > 0 ? `M${x - 92} 540l44 -32h70v64h-70Z` : `M${x + 92} 540l-44 -32h-70v64h70Z`} fill="#0e1116" stroke="#ffd23c" strokeWidth={6} /><circle cx={x - s * 8 + 0} cy={540} r={10} fill="#ffd23c" /></g>;
  return (
    <AbsoluteFill style={{background: '#1b1e24'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.5" cy="0.4" r="0.8" c="#3a3f49,#1f232a,#121419" /><LG id="sk" c="#0f4fa8,#3d93e8,#a9d8ff" /><LG id="gd" c="#a3683a,#6c4020,#432610" /><clipPath id="c"><circle cx={X} cy={Y} r={320} /></clipPath><LG id="rm" d c="#a7adb8,#434954,#1b1e24,#6b717c" /><pattern id="lt" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#000" opacity=".3" /><circle cx="6.5" cy="6.5" r="1.1" fill="#fff" opacity=".05" /></pattern></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#lt)" />
        {[[70, 70], [1850, 70], [70, 1010], [1850, 1010]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={26} fill="#8b919c" /><circle cx={x} cy={y} r={26} fill="none" stroke="#0c0e11" strokeWidth={4} /><path d={`M${x - 16} ${y - 8}L${x + 16} ${y + 8}`} stroke="#22262d" strokeWidth={7} /></g>)}
        <circle cx={X + 8} cy={Y + 20} r={392} fill="#000" opacity={0.4} /><circle cx={X} cy={Y} r={384} fill="url(#rm)" /><circle cx={X} cy={Y} r={350} fill="#0c0e12" />
        <g clipPath="url(#c)"><g transform={`rotate(${rl} ${X} ${Y}) translate(0 ${pt})`}><rect x={300} y={-460} width={1320} height={1000} fill="url(#sk)" /><rect x={300} y={540} width={1320} height={1000} fill="url(#gd)" /><rect x={300} y={536} width={1320} height={8} fill="#fff" />{A(7, (i) => <path key={i} d={`M${X} 540L${X - 900 + i * 300} 1100`} stroke="#fff" strokeWidth={3} opacity={0.18} />)}{[-3, -2, -1, 1, 2, 3].map((i) => <g key={i} fill="#fff"><rect x={X - 90 + Math.abs(i % 2) * 36} y={Y + i * 70 - 3} width={180 - Math.abs(i % 2) * 72} height={6} rx={3} /></g>)}</g>
          <g transform={`rotate(${rl} ${X} ${Y})`}>{[-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60].map((d) => <rect key={d} x={X - 3} y={Y - 316} width={6} height={d % 30 ? 24 : 40} fill="#fff" transform={`rotate(${d} ${X} ${Y})`} />)}</g><path d={`M${X} ${Y - 262}l-20 34h40Z`} fill="#ffd23c" /></g>
        <path d={`M${X - 210} ${Y}h120l30 34h120l30 -34h120`} fill="none" stroke="#000" strokeWidth={22} strokeLinejoin="round" /><path d={`M${X - 210} ${Y}h120l30 34h120l30 -34h120`} fill="none" stroke="#ffd23c" strokeWidth={13} strokeLinejoin="round" /><circle cx={X} cy={Y} r={11} fill="#ffd23c" stroke="#000" strokeWidth={4} />
        <path d={`M${X - 250} ${Y - 170}A302 302 0 0 1 ${X - 40} ${Y - 300}`} fill="none" stroke="#fff" strokeWidth={22} opacity={0.14} strokeLinecap="round" />
        {tape(420, -1, t * 2 + 0.08 * wave(t, 1))}{tape(1500, 1, -t + 0.06 * wave(t, 2))}
      </svg>
    </AbsoluteFill>
  );
};
