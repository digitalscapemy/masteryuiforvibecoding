// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** depoh kereta api bulat jadi dewan data | meja putar berpusing, rel menyala | depoh lama | atas | garis tebal retro | kuning, navy | sudut */
export const U0585RoundhouseHall: React.FC = () => {
  const t = useT();
  const X = 1240, Y = 540, N = 12, a0 = 200, sp = 320 / N, ang = (i) => a0 - 200 + i * 30, e = (x) => x - Math.sin(TAU * x) / TAU, st = t * 6, k = Math.floor(st + 1e-9), f = st - k, rot = (k + ss(0.35, 0.85, f)) * 60, sl = f < 0.18 ? ss(0, 0.18, f) : 1, K2 = '#15264d';
  return (
    <AbsoluteFill style={{background: '#ffcf3f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="dt" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="23" cy="23" r="3.4" fill="#f0b31c" /></pattern></defs><rect width={W} height={H} fill="#ffcf3f" /><rect width={W} height={H} fill="url(#dt)" />
        <g fill="none"><path d={`M-20 540H${X - 200}`} stroke={K2} strokeWidth={70} /><path d={`M-20 540H${X - 200}`} stroke="#fff6dc" strokeWidth={58} /><path d={`M-20 540H${X - 200}`} stroke={K2} strokeWidth={62} strokeDasharray="10 26" /><path d={`M-20 522H${X - 200}M-20 558H${X - 200}`} stroke={K2} strokeWidth={9} /></g>
        <path d={(() => { const q = (r, a) => `${X + r * Math.cos(a * Math.PI / 180)} ${Y + r * Math.sin(a * Math.PI / 180)}`; return `M${q(505, 196)}A505 505 0 1 1 ${q(505, 164)}L${q(212, 164)}A212 212 0 1 0 ${q(212, 196)}Z`; })()} fill="#fff6dc" stroke={K2} strokeWidth={16} strokeLinejoin="round" />
        {A(11, (i) => { const a = 210 + i * 30, lit = [0, 1, 2, 3, 4, 5].some((q) => ((k * 60 + q * 60 + 180) % 360) === a % 360 && q === 0) ; const on = pulse(fr(t), fr(((a - 180) / 360) ), 0.1); return <g key={i} transform={`translate(${X} ${Y}) rotate(${a})`}><path d="M214 -18H300M214 18H300" stroke={K2} strokeWidth={9} /><path d="M222 -30V30M246 -30V30M270 -30V30" stroke={K2} strokeWidth={8} /><rect x={300} y={-62} width={176} height={124} rx={8} fill="#2f6fc4" stroke={K2} strokeWidth={11} />{A(5, (j) => <g key={j}><rect x={316 + j * 31} y={-46} width={20} height={92} rx={3} fill={j % 2 ? '#fff6dc' : '#ffcf3f'} stroke={K2} strokeWidth={5} /><circle cx={326 + j * 31} cy={32 * wave(t, 2, j * 0.2 + i * 0.13)} r={5.5} fill="#e5402f" /></g>)}<path d="M484 -54V54" stroke="#e5402f" strokeWidth={12} strokeDasharray="20 10" /></g>; })}
        {A(11, (i) => <path key={i} d="M218 0H498" stroke={K2} strokeWidth={9} transform={`translate(${X} ${Y}) rotate(${195 + i * 30})`} />)}<path d="M218 0H498" stroke={K2} strokeWidth={9} transform={`translate(${X} ${Y}) rotate(165)`} />
        <circle cx={X} cy={Y} r={206} fill="#e5a512" stroke={K2} strokeWidth={14} /><circle cx={X} cy={Y} r={182} fill="none" stroke={K2} strokeWidth={6} strokeDasharray="14 12" />
        <g transform={`translate(${X} ${Y}) rotate(${rot})`}><rect x={-190} y={-46} width={380} height={92} rx={8} fill="#fff6dc" stroke={K2} strokeWidth={12} />{A(13, (i) => <path key={i} d={`M${-168 + i * 28} -34V34`} stroke={K2} strokeWidth={8} />)}<path d="M-186 -18H186M-186 18H186" stroke={K2} strokeWidth={9} /><g><rect x={-118} y={-38} width={236} height={76} rx={14} fill="#e5402f" stroke={K2} strokeWidth={11} />{[-84, -42, 0, 42, 84].map((x, i) => <g key={x}><rect x={x - 14} y={-24} width={28} height={48} rx={4} fill="#fff6dc" stroke={K2} strokeWidth={6} /><path d={`M${x - 6} ${-10 + 10 * wave(t, 6, i * 0.2)}H${x + 6}`} stroke="#2f6fc4" strokeWidth={7} strokeLinecap="round" /></g>)}</g></g><circle cx={X} cy={Y} r={15} fill="#ffcf3f" stroke={K2} strokeWidth={8} />
        <g transform={`translate(${-300 + 920 * (0.5 - 0.5 * Math.cos(TAU * t))} 540)`} ><g>{[0].map((q) => <g key={q} opacity={1}><rect x={-110} y={-34} width={200} height={68} rx={12} fill="#2f6fc4" stroke={K2} strokeWidth={11} />{[-76, -34, 8, 50].map((x) => <rect key={x} x={x - 12} y={-20} width={26} height={40} rx={4} fill="#ffcf3f" stroke={K2} strokeWidth={6} />)}</g>)}</g></g>
      </svg>
    </AbsoluteFill>
  );
};
