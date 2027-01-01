// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** panel interkom dinding berbentuk geometri | bar suara berdenyut, butang menyala | dinding | depan | bauhaus | merah, kuning, biru | kiri */
export const U0434WallIntercom: React.FC = () => {
  const t = useT();
  const on = (i) => pulse(t, 0.12 + i * 0.25, 0.07);
  return (
    <AbsoluteFill style={{background: '#f1e8d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="pa" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#7a6a4a" opacity=".16" /></pattern></defs>
        <rect width={W} height={H} fill="#f1e8d6" /><path d="M0 0H300V1080H0Z" fill="#e8dcc3" /><circle cx={260} cy={900} r={240} fill="#e5d6b6" />
        <rect x={1006} y={126} width={660} height={860} fill="#1b1b1e" opacity={0.18} transform="translate(26 30)" /><rect x={1000} y={110} width={660} height={860} fill="#fbf6ea" /><rect x={1000} y={110} width={660} height={860} fill="none" stroke="#1b1b1e" strokeWidth={10} />
        <path d="M1000 110H1330V440H1000Z" fill="#d9372a" /><path d="M1000 440A330 330 0 0 1 1330 110V440Z" fill="#1b1b1e" />{A(6, (i) => <path key={i} d={`M1330 ${440 - 50 * (i + 1)}A${50 * (i + 1)} ${50 * (i + 1)} 0 0 0 ${1330 - 50 * (i + 1)} 440`} fill="none" stroke="#fbf6ea" strokeWidth={9 + 9 * pulse(fr(t * 3 - i / 6), 0.5, 0.18)} opacity={0.9} />)}
        <path d="M1330 110H1660V440H1330Z" fill="#f2b81e" /><g transform="translate(1495 275)"><circle r={118} fill="#1b1b1e" /><g transform={`rotate(${90 * (ss(0.05, 0.15, t) + ss(0.3, 0.4, t) + ss(0.55, 0.65, t) + ss(0.8, 0.9, t))})`}><path d="M0 -118A118 118 0 0 1 118 0H0Z" fill="#fbf6ea" /><path d="M0 118A118 118 0 0 1 -118 0H0Z" fill="#d9372a" /></g><circle r={26} fill="#f2b81e" /></g>
        <rect x={1000} y={440} width={660} height={270} fill="#1f4fa3" />{A(15, (i) => { const e = Math.sin((i + 0.5) / 15 * Math.PI), h = 24 + 190 * e * Math.abs(0.55 * wave(t, 4, i * 0.13) + 0.45 * wave(t, 7, i * 0.31)); return <rect key={i} x={1030 + i * 41} y={575 - h / 2} width={25} height={h} fill={i % 5 === 2 ? '#f2b81e' : i % 5 === 4 ? '#d9372a' : '#fbf6ea'} />; })}
        <path d="M1000 440H1660M1000 710H1660M1330 110V440" stroke="#1b1b1e" strokeWidth={10} />
        {[['#d9372a', (k) => <circle r={56 * k} />], ['#f2b81e', (k) => <path d={`M0 ${-62 * k}L${62 * k} ${50 * k}H${-62 * k}Z`} />], ['#1f4fa3', (k) => <rect x={-52 * k} y={-52 * k} width={104 * k} height={104 * k} />]].map(([c, f], i) => <g key={i} transform={`translate(${1110 + i * 220} 840)`}><circle r={88} fill={c} opacity={0.25 * on(i)} /><g fill="#1b1b1e" opacity={0.25} transform="translate(8 10)">{f(1)}</g><g fill={c}>{f(1 - 0.16 * on(i))}</g></g>)}
        <path d="M0 520H1000" stroke="#1b1b1e" strokeWidth={6} /><circle cx={840} cy={520} r={18 + 6 * wave(t, 2)} fill="#d9372a" />
        <rect width={W} height={H} fill="url(#pa)" />
      </svg>
    </AbsoluteFill>
  );
};
