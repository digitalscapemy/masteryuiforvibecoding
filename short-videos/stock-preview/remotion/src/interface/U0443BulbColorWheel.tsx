// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

const hs = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = (n) => { const k = (n + h * 12) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return `#${[f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, '0')).join('')}`; };

/** mentol pintar dengan roda warna | penunjuk roda mengubah warna cahaya | dinding | depan | gradien cahaya | pelangi, hitam | kiri */
export const U0443BulbColorWheel: React.FC = () => {
  const t = useT();
  const c0 = hs(t, 0.95, 0.6), c1 = hs(t, 1, 0.82), X = 1440, Y = 430, CX = 820, CY = 640;
  return (
    <AbsoluteFill style={{background: '#08080c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="gw" c={`${c0}cc,${c0}66,${c0}22,${c0}00`} /><RG id="bu" cx="0.5" cy="0.55" r="0.6" c={`#ffffff,${c1},${c0}`} /><LG id="sc" h c="#5f636d,#e8eaf0,#7c808a,#3a3d45" /><RG id="in" c={`${c0}55,#14151c`} /><pattern id="bk" width="260" height="120" patternUnits="userSpaceOnUse"><path d="M0 0H260M0 60H260M0 120H260M60 0V60M190 60V120" stroke="#fff" strokeWidth="3" opacity=".05" /></pattern></defs>
        <rect width={W} height={H} fill="#0b0b11" /><circle cx={X} cy={Y} r={900} fill="url(#gw)" opacity={0.75} /><rect width={W} height={H} fill="url(#bk)" />
        <path d={`M${X} -10V120`} stroke="#25262d" strokeWidth={16} /><path d={`M${X - 62} 120H${X + 62}L${X + 54} 236H${X - 54}Z`} fill="url(#sc)" />{[150, 178, 206].map((y) => <path key={y} d={`M${X - 60} ${y}L${X + 60} ${y + 8}`} stroke="#2e3037" strokeWidth={9} />)}
        <circle cx={X} cy={Y} r={320} fill="url(#gw)" /><path d={`M${X - 52} 236C${X - 60} 300 ${X - 170} 330 ${X - 170} 450A170 170 0 0 0 ${X + 170} 450C${X + 170} 330 ${X + 60} 300 ${X + 52} 236Z`} fill="url(#bu)" /><path d={`M${X - 30} 250L${X - 46} 400L${X - 16} 370L${X} 410L${X + 16} 370L${X + 46} 400L${X + 30} 250`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.9} /><path d={`M${X - 128} 430Q${X - 124} 370 ${X - 84} 340`} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />
        <circle cx={CX} cy={CY} r={246} fill="#000" opacity={0.5} />{A(72, (i) => <path key={i} d="M-10.5 -220L10.5 -220L7.2 -150H-7.2Z" fill={hs(i / 72, 0.95, 0.58)} transform={`translate(${CX} ${CY}) rotate(${i * 5})`} />)}<circle cx={CX} cy={CY} r={144} fill="url(#in)" /><circle cx={CX} cy={CY} r={144} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={4} />
        <g transform={`translate(${CX} ${CY}) rotate(${360 * t})`}><path d="M0 -60V-140" stroke="#fff" strokeWidth={8} strokeLinecap="round" /><circle cy={-185} r={50} fill="#000" opacity={0.35} /><circle cy={-185} r={42} fill={c0} stroke="#fff" strokeWidth={10} /></g><circle cx={CX} cy={CY} r={56} fill={c0} /><path d={`M${CX - 18} ${CY - 12}a24 24 0 1 0 36 0M${CX} ${CY - 28}v24`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
