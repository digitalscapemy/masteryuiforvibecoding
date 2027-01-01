import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** 2028 satu garis berterusan: garis dilukis dan dipadam. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const P = 'M-40 700H240C330 700 372 640 392 540C412 430 520 372 590 400C670 432 652 530 590 590C540 638 470 690 420 700C480 688 570 704 650 700C700 699 745 700 790 700C940 700 940 380 790 380C640 380 640 700 790 700C880 700 925 640 945 540C965 430 1050 372 1120 400C1200 432 1182 530 1120 590C1070 638 1000 690 950 700C1010 688 1100 704 1190 700C1240 699 1280 700 1330 700C1470 700 1460 570 1330 535C1225 505 1232 380 1330 380C1428 380 1435 505 1330 535C1200 570 1190 700 1330 700C1440 700 1560 700 1960 700';

export const N0952OneStrokeYear: React.FC = () => {
  const t = useT();
const q = md(t + 0.3), b = ss(0, 0.5, q), a = ss(0.62, 0.98, q), D = `0 ${a} ${Math.max(0, b - a)} 2`;
  return (
    <AbsoluteFill style={{background: '#fbf3ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#fbf3ea" /><circle cx={790} cy={540} r={270 + 14 * wave(t, 1)} fill="#ffd9c7" /><circle cx={1330} cy={618} r={120 + 10 * wave(t, 1, 0.3)} fill="#cfe4df" />
<rect x={300} y={806} width={1320} height={2} fill="#2b2a33" opacity={0.14} />
<path d={P} fill="none" stroke="#2b2a33" strokeOpacity={0.09} strokeWidth={5} />
<path d={P} fill="none" stroke="#f2664a" strokeWidth={9} pathLength={1} strokeDasharray={D} transform="translate(7 9)" opacity={0.35} />
<path d={P} fill="none" stroke="#2b2a33" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray={D} />
{rep(22, (i) => <circle key={i} cx={330 + i * 60} cy={806} r={4 + 5 * pulse(t, i / 22, 0.07)} fill={i % 4 ? '#2b2a33' : '#f2664a'} />)}
      </svg>
    </AbsoluteFill>
  );
};
