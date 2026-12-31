import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Abstrak: enam jalur sutera merah terjun mengikut bentuk garisan harga, lipatan cahaya mengalir sepanjang kain. */
const N = 60;
const base = (u: number) => 170 + 760 * u + 90 * Math.sin(u * 9.5) * (1 - u * 0.4) - 60 * Math.sin(u * 4.2);
const RB = [{o: -210, w: 150, c: ['#ffb199', '#ff7a62'], p: 0.1, k: 1}, {o: -90, w: 210, c: ['#ff8a6b', '#e8402f'], p: 0.42, k: 2}, {o: 40, w: 240, c: ['#f04a3a', '#a81626'], p: 0.7, k: 1}, {o: 190, w: 190, c: ['#c4243a', '#6e0c28'], p: 0.25, k: 2}, {o: 330, w: 230, c: ['#8f1636', '#3f0822'], p: 0.55, k: 1}];
export const W047FallingSilk: React.FC = () => {
  const t = useT();
  const line = (o: number, p: number, k: number, w: number, q: number) => Array.from({length: N + 1}, (_, i) => { const u = i / N, x = 330 + u * 1750 + o * 0.35, tw = 0.62 + 0.38 * Math.sin(TAU * (u * 1.3 - t * k + p)); return [x + q * w * 0.22, base(u) - 170 + o + 34 * Math.sin(TAU * (u * 1.6 - t * k + p)) + 16 * Math.sin(TAU * (u * 3.1 - t * (k + 1) + p * 2)) + q * w * tw]; });
  const d = (a: number[][]) => 'M' + a.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: 'linear-gradient(115deg, #fff3ee 0%, #ffe0d6 34%, #f3a493 100%)'}}>
      <svg width={W} height={H}>
        <defs>{RB.map((b, i) => <linearGradient key={i} id={'w47' + i} gradientUnits="userSpaceOnUse" x1={320} y1={0} x2={1700} y2={0}><stop offset="0" stopColor={b.c[0]} stopOpacity="0" /><stop offset=".16" stopColor={b.c[0]} stopOpacity=".95" /><stop offset=".5" stopColor={b.c[1]} /><stop offset=".72" stopColor={b.c[0]} /><stop offset="1" stopColor={b.c[1]} /></linearGradient>)}
          <linearGradient id="w47h" gradientUnits="userSpaceOnUse" x1={300} y1={0} x2={1800} y2={0}><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".3" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#ffd9cc" stopOpacity=".35" /></linearGradient>
          <linearGradient id="w47d" gradientUnits="userSpaceOnUse" x1={300} y1={0} x2={1800} y2={0}><stop offset="0" stopColor="#4a0618" stopOpacity="0" /><stop offset=".3" stopColor="#4a0618" stopOpacity=".3" /><stop offset="1" stopColor="#2a0210" stopOpacity=".5" /></linearGradient></defs>
        {[...RB].reverse().map((b, ri) => {
          const i = RB.length - 1 - ri, A = line(b.o, b.p, b.k, b.w, 0), B = line(b.o, b.p, b.k, b.w, 1);
          return (
            <g key={i}>
              <path d={`${d(A)}L${[...B].reverse().map((v) => `${v[0].toFixed(1)} ${(v[1] + 46).toFixed(1)}`).join('L')}Z`} fill="url(#w47d)" opacity={0.5} />
              <path d={`${d(A)}L${[...B].reverse().map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L')}Z`} fill={`url(#w47${i})`} />
              {Array.from({length: 13}, (_, k) => { const q = (k + 0.5) / 13, f = 0.5 + 0.5 * wave(t, b.k, b.p + q * 0.9); return <path key={k} d={d(line(b.o, b.p, b.k, b.w, q))} fill="none" stroke={k % 3 === 0 ? 'url(#w47h)' : 'url(#w47d)'} strokeWidth={k % 3 === 0 ? 3 + 12 * f : 5 + 9 * (1 - f)} opacity={k % 3 === 0 ? 0.12 + 0.24 * f : 0.22} />; })}
              <path d={d(A)} fill="none" stroke="url(#w47h)" strokeWidth={4.5} /><path d={d(B)} fill="none" stroke="url(#w47h)" strokeWidth={2.5} opacity={0.6} />
            </g>
          );
        })}
        {Array.from({length: 22}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.273) % 1; return <circle key={i} cx={560 + u * 1300 + (i * 67) % 160} cy={base(u) - 330 + ((i * 83) % 260)} r={(3 + (i % 4) * 2.4) * Math.sin(u * Math.PI)} fill="#fff" opacity={0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
