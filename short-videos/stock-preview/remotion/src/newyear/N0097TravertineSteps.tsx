import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, wave} from '../lib';
import {Svg, mod} from './kit0104';
/** Cat air: teres batu kapur berkolam biru, air melimpah dari satu teres ke teres bawah. */
const r0 = mulberry32(97), T0 = [[1430, 300, 330, 46], [1000, 350, 300, 46], [1690, 430, 300, 54], [620, 440, 330, 56], [1230, 490, 360, 62], [260, 560, 330, 62], [1660, 630, 360, 72], [820, 650, 400, 78], [330, 800, 420, 88], [1320, 840, 470, 96], [760, 980, 480, 104], [1790, 1010, 420, 100]].map(([x, y, a, b], i) => ({x, y, a, b, i, p: Array.from({length: 61}, (_, k) => { const q = (k / 60) * TAU, r = 1 + 0.07 * Math.sin(q * 5 + i) + 0.05 * Math.sin(q * 9 + i * 2) + 0.02 * Math.sin(q * 17); return [Math.cos(q) * a * r, Math.sin(q) * b * r]; })}));
const ring = (T: (typeof T0)[0], k: number, dy = 0) => `M${T.p.map((p) => `${(T.x + p[0] * k).toFixed(1)} ${(T.y + dy + p[1] * k).toFixed(1)}`).join('L')}Z`;
export const N0097TravertineSteps: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#f9cfc0,#fbe6d4 30%,#f3e9df)'}}>
      <Svg>
        <defs><linearGradient id="pl97" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8eef2" /><stop offset="0.6" stopColor="#7cccd9" /><stop offset="1" stopColor="#56b0c6" /></linearGradient><linearGradient id="lm97" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf2" /><stop offset="0.5" stopColor="#f3dfd0" /><stop offset="1" stopColor="#d9b9a8" /></linearGradient></defs>
        {Array.from({length: 22}, (_, i) => <ellipse key={i} cx={(i * 411) % 1920} cy={40 + ((i * 97) % 260)} rx={150 + (i % 4) * 60} ry={34 + (i % 3) * 20} fill={['#f5a8a0', '#fff3df', '#c9b7d9'][i % 3]} opacity={0.17} />)}
        <circle cx={430} cy={220} r={74} fill="#fff6df" /><circle cx={430} cy={220} r={130} fill="#fff6df" opacity={0.35} />
        <path d="M0 330Q260 200 520 290T1000 230T1500 190T1920 250V500H0Z" fill="#b9a5c4" opacity={0.55} /><path d="M0 390Q360 300 700 350T1920 290V700H0Z" fill="#dcc3c0" opacity={0.75} />
        {T0.map((T) => <g key={T.i}>
          <path d={`M${T.x - T.a} ${T.y}C${T.x - T.a * 1.03} ${T.y + 130} ${T.x - T.a * 0.96} ${T.y + 230} ${T.x - T.a * 0.86} ${T.y + 330}H${T.x + T.a * 0.86}C${T.x + T.a * 0.96} ${T.y + 230} ${T.x + T.a * 1.03} ${T.y + 130} ${T.x + T.a} ${T.y}Z`} fill="url(#lm97)" />
          {Array.from({length: 17}, (_, k) => { const q = -0.96 + (k / 16) * 1.92, x = T.x + q * T.a, y = T.y + T.b * Math.sqrt(Math.max(0, 1 - q * q)) * 0.96, l = 90 + ((k * 37 + T.i * 11) % 90); return <g key={k}><path d={`M${x - 13} ${y}Q${x - 9} ${y + l * 0.6} ${x} ${y + l}Q${x + 9} ${y + l * 0.6} ${x + 13} ${y}Z`} fill={k % 2 ? '#e8cbbb' : '#fff8ef'} opacity={0.75} />{(k + T.i) % 2 === 0 && <path d={`M${x} ${y - 4}V${y + l * 1.15}`} stroke="#9fdde6" strokeWidth={9} strokeLinecap="round" strokeDasharray="26 20" strokeDashoffset={-t * 46 * 8} opacity={0.72} />}</g>; })}
          <path d={ring(T, 1, 5)} fill="#e3c6b5" /><path d={ring(T, 1)} fill="#fffaf2" /><path d={ring(T, 0.93)} fill="url(#pl97)" /><path d={ring(T, 0.93)} fill="none" stroke="#4fa5ba" strokeWidth={3} opacity={0.5} /><path d={ring(T, 0.66, 4)} fill="#5cbccf" opacity={0.3} />
          {[0, 0.5].map((o) => { const q = mod(t * 2 + o + T.i * 0.17); return <path key={o} d={ring(T, 0.15 + q * 0.75)} fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.6 * Math.sin(q * Math.PI)} />; })}
          <path d={`M${T.x - T.a * 0.5 + 16 * wave(t, 1, T.i * 0.2)} ${T.y - T.b * 0.24}h${T.a * 0.44}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
        </g>)}
        {Array.from({length: 26}, (_, i) => { const q = mod(t + i * 0.137 * 3), T = T0[i % 12], x = T.x + (((i * 97) % 100) / 50 - 1) * T.a * 0.6 + 50 * Math.sin(q * 5 + i), y = T.y - q * 230, r = 40 + q * 90; return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#fff" opacity={0.19 * Math.sin(q * Math.PI)} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
