import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;
const DO = [[330, 250, 0], [520, 480, 1], [250, 620, 2], [700, 300, 3], [1560, 300, 1], [1700, 620, 0], [1480, 560, 3]];
/** Roket pensel berlepas dari halaman buku nota dengan asap coretan, cetakan riso. */
export const N0714PencilRocket: React.FC = () => {
  const t = useT();
  const y = 430 + wave(t, 3) * 10 + wave(t, 2, 0.2) * 14, x = 1060 + wave(t, 1) * 12, fl = 0.85 + 0.15 * wave(t, 20);
  return (
    <AbsoluteFill style={{background: '#fdf1e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx={6} cy={6} r={3.3} fill="#e8453c" /></pattern><pattern id="k" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx={6} cy={6} r={3.2} fill="#2a53b0" /></pattern></defs>
<rect width={W} height={H} fill="#fdf1e0" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M0 ${md(i * 68 + t * 68 * 4, 1224) - 60}H1920`} stroke="#9db8e8" strokeWidth={4} opacity={0.8} />)}<path d="M180 0V1080" stroke="#e8453c" strokeWidth={6} opacity={0.6} />
{DO.map(([a, b, k], i) => <g key={i} transform={`translate(${a} ${md(b + t * 1240, 1240) - 80}) rotate(${wave(t, 1, i * 0.2) * 10})`} stroke="#2a53b0" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round">{k === 0 ? <path d="M0 -40L11 -12L42 -12L17 7L27 38L0 20L-27 38L-17 7L-42 -12L-11 -12Z" fill="#ffd0c0" /> : k === 1 ? <><circle r={34} fill="url(#h)" /><path d="M-60 12Q0 40 60 -12" /></> : k === 2 ? <path d="M-46 20Q-60 -14 -26 -16Q-16 -46 16 -34Q48 -36 46 -6Q62 20 40 22Z" fill="#fff" /> : <path d="M-34 0H34M0 -34V34M-22 -22L22 22M22 -22L-22 22" stroke="#e8453c" />}</g>)}
{Array.from({length: 30}, (_, i) => { const u = md(t * 2 + i / 30), s = (((i * 37) % 21) / 10 - 1), q = 40 + u * 190; return <g key={i} transform={`translate(${1060 + s * (40 + u * 330)} ${780 + u * 360})`} opacity={cl(u * 10) * cl((1 - u) * 4)}><circle r={q} fill="#fff" /><circle r={q} fill={i % 2 ? 'url(#h)' : 'url(#k)'} opacity={0.5} /><path d={`M${-q * 0.8} ${q * 0.3}A${q} ${q} 0 0 1 ${q * 0.3} ${-q * 0.85}`} stroke="#2a53b0" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
<g transform={`translate(${x} ${y}) rotate(${wave(t, 1, 0.2) * 2})`}><g opacity={0.35} transform="translate(12 10)"><path d="M0 -330L90 -150V300H-90V-150Z" fill="#2a53b0" /></g><path d={`M-56 350Q-70 ${440 + fl * 40} 0 ${520 + fl * 90}Q70 ${440 + fl * 40} 56 350Z`} fill="#e8453c" /><path d={`M-28 350Q-34 ${400 + fl * 20} 0 ${450 + fl * 40}Q34 ${400 + fl * 20} 28 350Z`} fill="#ffd66b" /><path d="M-90 160L-190 330V390L-90 330ZM90 160L190 330V390L90 330Z" fill="#2a53b0" /><path d="M-90 160L-190 330V390L-90 330ZM90 160L190 330V390L90 330Z" fill="url(#h)" opacity={0.5} /><path d="M-90 -150L0 -330L90 -150Z" fill="#ffe0b8" /><path d="M-30 -270L0 -330L30 -270Q0 -256 -30 -270Z" fill="#2a53b0" /><path d="M-90 -150Q-60 -176 -30 -150Q0 -176 30 -150Q60 -176 90 -150V240H-90Z" fill="#ffc53c" /><path d="M-30 -150Q0 -176 30 -150V240H-30Z" fill="#ffe08a" /><path d="M30 -150Q60 -176 90 -150V240H30Z" fill="url(#h)" opacity={0.6} /><rect x={-94} y={240} width={188} height={56} fill="#9db8e8" /><path d="M-94 254H94M-94 268H94M-94 282H94" stroke="#2a53b0" strokeWidth={5} /><path d="M-90 296H90V330Q90 352 66 352H-66Q-90 352 -90 330Z" fill="#e8453c" /><circle cy={-10} r={56} fill="#2a53b0" /><circle cy={-10} r={42} fill="#fdf1e0" /><path d="M-30 -18A32 32 0 0 1 0 -42" stroke="#9db8e8" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
