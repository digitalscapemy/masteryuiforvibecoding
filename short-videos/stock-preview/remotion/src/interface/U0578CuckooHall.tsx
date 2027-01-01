// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** jam kukuk berbentuk dewan data | burung keluar masuk, bandul pelayan | dinding kayu | depan | ukiran kayu warna | merah, putih, kayu | kiri */
export const U0578CuckooHall: React.FC = () => {
  const t = (useT() + 0.25) % 1;
  const X = 1260, sw = 13 * Math.sin(TAU * t * 5), pk = pulse(fr(t * 2), 0.5, 0.2), po = ss(0, 1, pk * 1.6), door = ss(0, 1, pk * 2.4), lf = (x, y, r, s, k) => <g key={k} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C30 -26 74 -30 112 -4C76 24 32 24 0 0Z" fill="#6f9a4a" stroke="#3f2412" strokeWidth={5} /><path d="M6 -1H96M34 -1L52 -15M34 -1L54 12M60 -1L76 -12" stroke="#3f2412" strokeWidth={4} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: '#f6ead2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="wd" width="260" height="60" patternUnits="userSpaceOnUse"><rect width="260" height="60" fill="#a8683a" /><path d="M0 12Q65 4 130 13T260 12M0 32Q80 42 150 31T260 32M0 52Q60 46 130 53T260 52" stroke="#8a4f28" strokeWidth="4" fill="none" /></pattern><pattern id="wl" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M75 38q14 -22 28 0q-10 20 -28 30q-18 -10 -28 -30q14 -22 28 0Z" fill="#ecd9b4" /></pattern></defs>
        <rect width={W} height={H} fill="#f6ead2" /><rect width={W} height={H} fill="url(#wl)" />
        <g transform={`rotate(${sw} ${X} 560)`}><rect x={X - 7} y={560} width={14} height={270} fill="#3f2412" /><rect x={X - 66} y={800} width={132} height={196} rx={12} fill="#3f2412" /><rect x={X - 56} y={810} width={112} height={176} rx={8} fill="#f8f1e0" />{A(5, (i) => <g key={i}><rect x={X - 46} y={820 + i * 33} width={92} height={24} rx={4} fill={i % 2 ? '#c9372c' : '#6e4023'} /><circle cx={X + 14} cy={832 + i * 33} r={5} fill="#ffe08a" opacity={0.35 + 0.65 * wave(t, 3, i * 0.2)} /><circle cx={X + 32} cy={832 + i * 33} r={5} fill="#a8e08a" opacity={0.35 + 0.65 * wave(t, 2, i * 0.31)} /></g>)}</g>
        {[-1, 1].map((s) => { const y = 800 + s * 70 * Math.sin(TAU * t); return <g key={s}><path d={`M${X + s * 210} 690V${y}`} stroke="#3f2412" strokeWidth={7} strokeDasharray="11 6" /><path d={`M${X + s * 210} ${y}q26 24 22 74q-4 46 -22 56q-18 -10 -22 -56q-4 -50 22 -74Z`} fill="#8a5a30" stroke="#3f2412" strokeWidth={6} /><path d={`M${X + s * 210 - 18} ${y + 50}l18 12l18 -12M${X + s * 210 - 20} ${y + 76}l20 12l20 -12`} stroke="#3f2412" strokeWidth={4} fill="none" /></g>; })}
        <g stroke="#3f2412" strokeWidth={8} strokeLinejoin="round"><path d={`M${X - 300} 340H${X + 300}V690H${X - 300}Z`} fill="url(#wd)" /><path d={`M${X - 330} 690H${X + 330}V728H${X - 330}Z`} fill="#c9372c" /><path d={`M${X} 70L${X + 400} 350L${X + 360} 400L${X} 156L${X - 360} 400L${X - 400} 350Z`} fill="#c9372c" /><path d={`M${X} 156L${X + 276} 342H${X - 276}Z`} fill="#8a4f28" /></g><path d={`M${X} 100L${X + 372} 360M${X} 100L${X - 372} 360`} stroke="#f8f1e0" strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" />
        <g><path d={`M${X - 62} 320V240Q${X - 62} 186 ${X} 186Q${X + 62} 186 ${X + 62} 240V320Z`} fill="#2a160a" stroke="#3f2412" strokeWidth={7} /><g transform={`translate(${X} ${288 + 10 * (1 - po)}) scale(${0.45 + 0.75 * po})`} opacity={cl(po * 5)}><ellipse cy={14} rx={42} ry={34} fill="#c9372c" stroke="#3f2412" strokeWidth={5} /><circle cy={-24} r={27} fill="#c9372c" stroke="#3f2412" strokeWidth={5} /><path d={`M-10 -20L0 ${-10 + 6 * wave(t, 12)}L10 -20L0 -28Z`} fill="#ffc23a" stroke="#3f2412" strokeWidth={4} strokeLinejoin="round" /><circle cx={-12} cy={-32} r={4.5} fill="#fff" /><circle cx={12} cy={-32} r={4.5} fill="#fff" /><path d={`M-40 8Q${-70} ${-8 - 16 * wave(t, 8)} -50 30M40 8Q70 ${-8 - 16 * wave(t, 8)} 50 30`} fill="#f8f1e0" stroke="#3f2412" strokeWidth={5} /><path d="M-14 22q14 14 28 0" stroke="#f8f1e0" strokeWidth={5} fill="none" /></g>{[-1, 1].map((s) => <g key={s} transform={`translate(${X + s * 62} 0) scale(${s * (1 - 1.5 * door)} 1)`}><path d="M0 320V240Q-4 192 -61 187V320Z" fill="#e0b074" stroke="#3f2412" strokeWidth={6} /><path d="M-32 232q9 -14 18 0q-6 13 -18 20q-11 -7 -16 -20q8 -14 16 0Z" fill="#c9372c" /></g>)}</g>
        <g>{[0, 1, 2].map((j) => <g key={j} transform={`translate(${X - 250 + j * 176} 388)`}><rect width={148} height={264} rx={10} fill="#f8f1e0" stroke="#3f2412" strokeWidth={7} />{A(7, (i) => <g key={i}><rect x={14} y={14 + i * 35} width={120} height={26} rx={5} fill="#6e4023" /><path d={`M24 ${27 + i * 35}H70`} stroke="#c99a68" strokeWidth={5} strokeDasharray="5 6" />{[0, 1, 2].map((k) => <circle key={k} cx={88 + k * 16} cy={27 + i * 35} r={5} fill={['#ffe08a', '#a8e08a', '#ff8a72'][k]} opacity={0.25 + 0.75 * Math.max(0, wave(t, 2 + (i + k + j) % 3, (i * 5 + j * 3 + k) * 0.13))} />)}</g>)}</g>)}</g>
        {[-1, 1].map((s) => [[300, 700, 24], [320, 610, -30], [316, 500, 14], [350, 420, -40]].map(([x, y, r], i) => lf(X + s * x, y, s > 0 ? r : 180 - r, 0.95, `${s}${i}`)))}{[-1, 1].map((s) => <circle key={s} cx={X + s * 306} cy={690} r={20} fill="#c9372c" stroke="#3f2412" strokeWidth={6} />)}<path d={`M${X - 60} 84C${X - 30} 20 ${X + 30} 20 ${X + 60} 84C${X + 20} 110 ${X - 20} 110 ${X - 60} 84Z`} fill="#6f9a4a" stroke="#3f2412" strokeWidth={7} />
      </svg>
    </AbsoluteFill>
  );
};
