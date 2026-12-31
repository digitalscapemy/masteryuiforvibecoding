import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro: syiling perak berputar di atas meja kaca gelap, menjadi goyah dan hampir rebah, lalu tegak semula. Unjuran cakera 3D sebenar. */
const r = mulberry32(177), CX = 1210, GY = 800, R = 300, BK = Array.from({length: 40}, () => ({x: r() * W, y: r() * 620, s: 20 + r() * 90, o: 0.05 + r() * 0.16, h: r() > 0.7 ? 32 : 210, p: r()}));
export const W077CoinWobble: React.FC = () => {
  const t = useT(), m = 0.5 - 0.5 * Math.cos(TAU * t), tilt = 0.06 + 1.12 * m ** 1.3, ph = TAU * (t * 14) + 1.15, sp = TAU * t * 6; // presesi dan putaran
  // tegak: cakera menegak berputar; condong: normal menghampiri menegak
  const n = [Math.cos(ph) * Math.cos(tilt), Math.sin(tilt), Math.sin(ph) * Math.cos(tilt)], u = [-Math.sin(ph), 0, Math.cos(ph)], v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], s = v[1] < 0 ? -1 : 1, V = v.map((x) => x * s);
  const cy = R * Math.abs(V[1]), el = 0.24, pr = (p: number[]) => { const k = 1500 / (1500 - p[2] * 0.7); return [CX + p[0] * k, GY - (p[1] * 0.97 - p[2] * el) * k]; };
  const P = (a: number, q: number, d: number) => [0, 1, 2].map((i) => u[i] * Math.cos(a) * q + V[i] * Math.sin(a) * q + n[i] * d + (i === 1 ? cy : 0));
  const ring = (q: number, d: number, a0 = 0, m1 = 1) => 'M' + Array.from({length: 49}, (_, i) => { const p = P((i / 48) * TAU + a0, q, d), z = pr([p[0], p[1] * m1, p[2]]); return `${z[0].toFixed(1)} ${z[1].toFixed(1)}`; }).join('L') + 'Z';
  const face = n[2] + n[1] * el > 0 ? 1 : -1, li = Math.abs(n[0] * -0.45 + n[1] * 0.65 + n[2] * 0.6), L = 46 + 46 * li ** 1.4;
  const Coin: React.FC<{m1: number}> = ({m1}) => <g strokeLinejoin="round">
    {[-1, -0.6, -0.2, 0.2, 0.6].map((k, i) => <path key={k} d={ring(R, k * face * 15, 0, m1)} fill={`hsl(212 12% ${i % 2 ? 34 : 56}%)`} stroke={`hsl(212 12% ${i % 2 ? 34 : 56}%)`} strokeWidth={3} />)}
    <path d={ring(R, face * 15, 0, m1)} fill={`hsl(212 16% ${L}%)`} stroke={`hsl(210 30% ${Math.min(97, L + 22)}%)`} strokeWidth={4} /><path d={ring(R * 0.86, face * 15, 0, m1)} fill={`hsl(213 17% ${L * 0.86}%)`} stroke={`hsl(214 18% ${L * 0.55}%)`} strokeWidth={5} />
    {Array.from({length: 36}, (_, i) => { const p = P(sp + (i / 36) * TAU, R * 0.93, face * 15), z = pr([p[0], p[1] * m1, p[2]]); return <circle key={i} cx={z[0]} cy={z[1]} r={5} fill={`hsl(214 18% ${L * 0.5}%)`} />; })}
    <path d={'M' + Array.from({length: 12}, (_, i) => { const p = P(sp + (i / 12) * TAU, i % 2 ? R * 0.26 : R * 0.6, face * 15), z = pr([p[0], p[1] * m1, p[2]]); return `${z[0].toFixed(1)} ${z[1].toFixed(1)}`; }).join('L') + 'Z'} fill={`hsl(210 20% ${Math.min(95, L * 1.12)}%)`} stroke={`hsl(214 18% ${L * 0.5}%)`} strokeWidth={5} />
  </g>;
  const sh = pr([0, 0, 0]), sw = R * (0.35 + 0.75 * Math.abs(Math.cos(ph)) * (1 - m) + 0.72 * m);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#0a1424 0%, #14294a 56%, #24446e 73%, #0c1a30 74.2%, #050b16 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          {[32, 210].map((h) => <radialGradient key={h} id={'w77' + h}><stop offset="0" stopColor={`hsl(${h} 80% 72%)`} /><stop offset=".85" stopColor={`hsl(${h} 80% 66%)`} stopOpacity=".8" /><stop offset="1" stopColor={`hsl(${h} 80% 66%)`} stopOpacity="0" /></radialGradient>)}
          <radialGradient id="w77s"><stop offset="0" stopColor="#000" stopOpacity=".75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient><radialGradient id="w77g"><stop offset="0" stopColor="#9fc6ff" stopOpacity=".4" /><stop offset="1" stopColor="#9fc6ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="w77f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1628" stopOpacity=".35" /><stop offset=".7" stopColor="#060d19" stopOpacity="1" /></linearGradient>
        </defs>
        {BK.map((b, i) => <circle key={i} cx={b.x + 14 * wave(t, 1, b.p)} cy={b.y} r={b.s} fill={`url(#w77${b.h})`} opacity={b.o * (0.8 + 0.2 * wave(t, 2, b.p))} />)}
        <ellipse cx={CX} cy={GY + 10} rx={900} ry={130} fill="url(#w77g)" />
        <g opacity={0.5}><Coin m1={-0.92} /></g><rect y={GY} width={W} height={H - GY} fill="url(#w77f)" />
        <ellipse cx={sh[0] + 20} cy={GY + 8} rx={sw} ry={34 + 54 * m} fill="url(#w77s)" />
        {[0, 1, 2].map((i) => { const q = (t * 7 + i / 3) % 1; return <ellipse key={i} cx={CX} cy={GY + 6} rx={120 + 460 * q} ry={16 + 62 * q} fill="none" stroke="#bcd8ff" strokeWidth={3} opacity={(1 - q) * 0.5 * m} />; })}
        <Coin m1={1} />
      </svg>
    </AbsoluteFill>
  );
};
