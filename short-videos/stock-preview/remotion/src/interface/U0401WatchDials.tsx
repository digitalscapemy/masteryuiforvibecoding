// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** jam pintar berganti muka dial | jarum, bar dan gelombang bertukar rupa | studio | depan | render licin | koral, hitam | kiri */
export const U0401WatchDials: React.FC = () => {
  const t = useT();
  const v = (i) => { const q = fr(t - i / 3 + 0.04); return ss(0, 0.07, q) - ss(0.333, 0.403, q); };
  const bob = wave(t, 1) * 10, X = 1330, Y = 540;
  const dial = (i, ch) => <g opacity={v(i)} transform={`translate(${X} ${Y}) scale(${0.86 + 0.14 * v(i)})`}>{ch}</g>;
  return (
    <AbsoluteFill style={{background: '#f2765f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.68" cy="0.42" r="0.85" c="#ffa487,#f2765f,#c94a45" /><LG id="cs" h c="#565b66,#14161b,#2b2e36,#0c0d10,#4a4f5a" /><LG id="st" h c="#1c1e24,#3b3f49,#24272e,#121317" /><RG id="sc" cx="0.35" cy="0.2" r="1" c="#24283a,#0b0d16" /><LG id="wv" c="#5fe0d0,#2b6bff" /></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {A(4, (i) => <circle key={i} cx={X} cy={Y} r={430 + i * 130 + wave(t, 1, i * 0.12) * 14} fill="none" stroke="#fff" strokeWidth={2} opacity={0.2 - i * 0.04} />)}
        <g transform={`translate(0 ${bob})`}>
          <ellipse cx={X + 60} cy={Y + 40} rx={330} ry={400} fill="#8d2c30" opacity={0.25} />
          <path d={`M${X - 170} -60H${X + 170}L${X + 205} 300H${X - 205}Z`} fill="url(#st)" /><path d={`M${X - 205} 780H${X + 205}L${X + 170} 1160H${X - 170}Z`} fill="url(#st)" />
          {A(5, (i) => <rect key={i} x={X - 22} y={890 + i * 52} width={44} height={22} rx={11} fill="#08090c" />)}
          <rect x={X + 268} y={450} width={34} height={92} rx={14} fill="url(#cs)" />{A(8, (i) => <rect key={i} x={X + 272} y={458 + i * 10} width={28} height={3} fill="#000" opacity={0.5} />)}
          <rect x={X - 275} y={215} width={550} height={650} rx={165} fill="url(#cs)" /><rect x={X - 266} y={224} width={532} height={632} rx={157} fill="none" stroke="#9aa3b5" strokeWidth={3} opacity={0.5} />
          <rect x={X - 246} y={244} width={492} height={592} rx={140} fill="url(#sc)" />
          {dial(0, <>{A(60, (i) => <rect key={i} x={-3} y={-212} width={i % 5 ? 4 : 9} height={i % 5 ? 14 : 34} rx={3} fill={i % 5 ? '#5d6785' : '#ffe6d8'} transform={`rotate(${i * 6})`} />)}
            <circle r={58} cy={104} fill="none" stroke="#39415e" strokeWidth={10} /><circle r={58} cy={104} fill="none" stroke="#ffcf5c" strokeWidth={10} strokeLinecap="round" strokeDasharray={`${364 * (0.55 + 0.15 * wave(t, 1))} 400`} transform="rotate(-90 0 104)" />
            <rect x={-9} y={-112} width={18} height={130} rx={9} fill="#fff" transform="rotate(305)" /><rect x={-6} y={-178} width={12} height={200} rx={6} fill="#fff" transform={`rotate(${52 + 6 * t})`} />
            <rect x={-2.5} y={-196} width={5} height={240} fill="#ff6a4d" transform={`rotate(${360 * t})`} /><circle r={14} fill="#ff6a4d" /></>)}
          {dial(1, <>{A(7, (i) => { const h = 90 + 120 * (0.5 + 0.5 * wave(t, 2, i * 0.17)); return <g key={i}><rect x={-180 + i * 53} y={-120} width={34} height={250} rx={17} fill="#232842" /><rect x={-180 + i * 53} y={130 - h} width={34} height={h} rx={17} fill={['#ff7a6b', '#ffb35c', '#ffe066', '#7be08a', '#4fd1e0', '#6c8bff', '#c77bff'][i]} /></g>; })}
            <rect x={-120} y={172} width={240} height={18} rx={9} fill="#39415e" /><rect x={-120} y={172} width={150 + 60 * wave(t, 1)} height={18} rx={9} fill="#fff" /><circle cy={-185} r={20} fill="#ffcf5c" /></>)}
          {dial(2, <><clipPath id="cw"><rect x={-246} y={-296} width={492} height={592} rx={140} /></clipPath><g clipPath="url(#cw)">{A(4, (k) => <path key={k} d={'M-260 320' + A(27, (i) => `L${-260 + i * 20} ${-40 + k * 75 + 34 * Math.sin(TAU * (i / 13 + t * (k % 2 ? 1 : -1) * 2 + k * 0.3))}`).join('') + 'V320Z'} fill="url(#wv)" opacity={0.35 + k * 0.18} />)}<circle cx={0} cy={-150} r={54} fill="#ffd9a0" /></g></>)}
          <path d={`M${X - 215} 420C${X - 215} 320 ${X - 160} 275 ${X - 60} 272`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.22} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
