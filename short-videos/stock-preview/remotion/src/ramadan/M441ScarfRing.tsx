import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Selendang sutera mengalir melalui gelang loyang; kain mengecil di gelang dan mengembang semula. */
const N = 74, S = 56, RX = 960, RY = 540;
const mixc = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const STOP = [[255, 190, 92], [255, 112, 84], [226, 44, 110], [150, 28, 140], [84, 34, 150]];
const col = (u: number) => { const q = Math.max(0, Math.min(3.999, u * 4)), i = Math.floor(q); return mixc(STOP[i], STOP[i + 1], q - i); };
const R = mulberry32(71);
const DUST = Array.from({length: 34}, () => ({x: R() * W, y: R() * H, r: 2 + R() * 5, p: R()}));
export const M441ScarfRing: React.FC = () => {
  const t = useT();
  const wd = (x: number) => { const d = Math.abs(x - RX) / 960; return 58 + 330 * (1 - Math.exp(-((d / 0.42) ** 2))) * (0.9 + 0.1 * Math.sin(x / 260)); };
  const P = (x: number, u: number) => { // u 0..1 melintang
    const d = Math.min(1, Math.abs(x - RX) / 620), fl = x / 560 - t * 2, w = wd(x), f = Math.sin(TAU * (fl + u * 1.4)) * 0.55 + Math.sin(TAU * (x / 1120 - t + u * 0.6)) * 0.45;
    return [x, RY + (x - RX) * -0.05 + (u - 0.5) * 2 * w * (0.82 + 0.18 * Math.sin(TAU * (x / 1120 - t))) + d * (52 * f + 60 * Math.sin(TAU * (x / 1120 - t * 1)))] as [number, number];
  };
  const shade = (x: number, u: number) => { const d = Math.min(1, 0.35 + Math.abs(x - RX) / 500), fold = Math.sin(TAU * (x / 560 - t * 2 + u * 1.4 + 0.18)) * 0.55 + Math.sin(TAU * (u * 5 + 0.5 * Math.sin(TAU * (x / 1120 - t)))) * 0.45; return fold * d + (Math.exp(-(((x - RX) / 90) ** 2)) * (Math.sin(TAU * u * 5) * 0.5 - 0.1)); };
  const xs = Array.from({length: S + 1}, (_, i) => -30 + (i * (W + 60)) / S);
  const strands = Array.from({length: N}, (_, j) => {
    const u0 = j / N, u1 = (j + 1.25) / N, a = xs.map((x) => P(x, u0)), b = xs.map((x) => P(x, u1)), c = col(j / N);
    const stops = Array.from({length: 25}, (_, k) => { const x = (k / 24) * W, s = shade(x, u0), hi = Math.max(0, s) ** 2.2, q = s > 0 ? mixc(c, [255, 236, 214], hi * 0.72) : mixc(c, [44, 6, 48], -s * 0.62); return <stop key={k} offset={k / 24} stopColor={`rgb(${q.map((v) => Math.round(v)).join(' ')})`} />; });
    return {j, d: 'M' + a.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'L' + b.reverse().map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z', stops};
  });
  const hem = (u: number) => 'M' + xs.map((x) => P(x, u).map((n) => n.toFixed(1)).join(' ')).join('L');
  const ring = (front: boolean) => { const sw = 1.2 * wave(t, 1); return <g transform={`translate(${RX} ${RY}) rotate(${-3 + sw})`}>{[[34, '#6d4210'], [27, 'url(#gd)'], [7, '#fff3c4']].map(([w, c], i) => <path key={i} d={front ? 'M0 -128A44 128 0 0 1 0 128' : 'M0 -128A44 128 0 0 0 0 128'} transform={i === 2 ? `translate(${front ? 5 : -7} 0)` : undefined} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="butt" opacity={i === 2 ? 0.85 : 1} />)}{front && Array.from({length: 9}, (_, i) => { const a = -1.25 + i * 0.3125; return <circle key={i} cx={44 * Math.cos(a)} cy={128 * Math.sin(a)} r={5} fill="#7a4b12" />; })}</g>; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.42" r="0.8"><stop offset="0" stopColor="#fff5ee" /><stop offset="0.6" stopColor="#fbdcd3" /><stop offset="1" stopColor="#e7b3b8" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.35" stopColor="#dc9f36" /><stop offset="0.6" stopColor="#ffe594" /><stop offset="1" stopColor="#9a6418" /></linearGradient>
          {strands.map((s) => <linearGradient key={s.j} id={`s${s.j}`} gradientUnits="userSpaceOnUse" x1={0} x2={W} y1={0} y2={0}>{s.stops}</linearGradient>)}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {DUST.map((d, i) => <circle key={i} cx={d.x + 20 * wave(t, 1, d.p)} cy={d.y + 16 * wave(t, 1, d.p + 0.3)} r={d.r} fill="#fff" opacity={0.55 + 0.35 * wave(t, 2, d.p)} />)}
        <path d={hem(0) + 'L' + xs.slice().reverse().map((x) => P(x, 1).map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z'} fill="#8a3a5a" opacity={0.16} transform="translate(16 46)" />
        {ring(false)}
        {strands.map((s) => <path key={s.j} d={s.d} fill={`url(#s${s.j})`} />)}
        {[0.012, 0.99].map((u) => <path key={u} d={hem(u)} stroke="#ffdf9a" strokeWidth={7} fill="none" opacity={0.95} />)}{[0.05, 0.95].map((u) => <path key={u} d={hem(u)} stroke="#ffe9bd" strokeWidth={6} fill="none" strokeDasharray="3 25" strokeDashoffset={-t * 28 * 40} strokeLinecap="round" opacity={0.9} />)}
        {ring(true)}
        <path d={`M${RX + 14} ${RY - 150}q4 -26 26 -30q-22 -4 -26 -30q-4 26 -26 30q22 4 26 30Z`} fill="#fff" opacity={0.4 + 0.6 * Math.max(0, wave(t, 3))} />
      </svg>
    </AbsoluteFill>
  );
};
