import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Isometrik: potongan basbousa berlian naik turun mengikut gelombang, sirap berkilau. */
const S = 100, C = 0.866, OX = 960, OY = 330, NX = 9, NY = 9;
const P = (x: number, y: number, z: number) => [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z];
const pg = (...q: number[][]) => q.map((v, i) => `${i ? 'L' : 'M'}${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('') + 'Z';
const CELL = Array.from({length: NX * NY}, (_, k) => ({i: k % NX, j: Math.floor(k / NX)})).sort((a, b) => a.i + a.j - b.i - b.j);
const lerp = (a: number[], b: number[], f: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, f)))).join(',')})`;

export const M092BasbousaGrid: React.FC = () => {
  const t = useT(), G = 0.045, HT = 70, D = 34;
  return (
    <AbsoluteFill style={{background: '#0f6b5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a8a76" /><stop offset="1" stopColor="#0a4a42" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 9}, (_, r) => Array.from({length: 16}, (_, i) => <path key={`${r}${i}`} transform={`translate(${i * 130 + (r % 2) * 65} ${r * 130})`} d="M0 -40L34 0L0 40L-34 0Z" fill="none" stroke="#5fd0b4" strokeWidth={3} opacity={0.1} />))}
        {/* dulang */}
        <path d={pg(P(-0.7, -0.7, -120), P(NX + 1.4, -0.7, -120), P(NX + 1.4, NY + 1.4, -120), P(-0.7, NY + 1.4, -120))} fill="#06302b" opacity={0.6} />
        <path d={pg(P(-0.4, -0.4, 0), P(NX + 0.4, -0.4, 0), P(NX + 0.4, NY + 0.4, 0), P(-0.4, NY + 0.4, 0))} fill="#7a4a1c" /><path d={pg(P(-0.4, -0.4, D), P(NX + 0.4, -0.4, D), P(NX + 0.4, -0.4, 0), P(-0.4, -0.4, 0))} fill="#b5813c" /><path d={pg(P(-0.4, -0.4, D), P(-0.4, NY + 0.4, D), P(-0.4, NY + 0.4, 0), P(-0.4, -0.4, 0))} fill="#94642a" />
        {CELL.map(({i, j}, n) => { const d = Math.hypot(i - 4, j - 4), w = wave(t, 2, -d / 6.2), z = 26 + 48 * (0.5 + 0.5 * w) ** 1.6 + 0, l = 0.5 + 0.5 * w; const a = i + G, b = i + 1 - G, c = j + G, e = j + 1 - G; const ct = P(i + 0.5, j + 0.5, z + HT * 0.42), tp = z + HT * 0.42; const gl = Math.pow(Math.max(0, Math.cos(TAU * ((i + j) / 14 - t))), 14);
          return <g key={n}>
            <path d={pg(P(a, e, tp), P(b, e, tp), P(b, e, 2), P(a, e, 2))} fill={lerp([176, 98, 26], [222, 142, 48], l)} /><path d={pg(P(b, c, tp), P(b, e, tp), P(b, e, 2), P(b, c, 2))} fill={lerp([128, 64, 14], [170, 94, 26], l)} />
            <path d={pg(P(a, e, tp), P(b, e, tp), P(b, e, tp - 13), P(a, e, tp - 13))} fill="#a8621a" /><path d={pg(P(b, c, tp), P(b, e, tp), P(b, e, tp - 13), P(b, c, tp - 13))} fill="#854408" />
            <path d={pg(P(a, c, tp), P(b, c, tp), P(b, e, tp), P(a, e, tp))} fill={lerp([222, 138, 40], [255, 190, 82], l)} /><path d={pg(P(a + 0.07, c + 0.07, tp), P(b - 0.07, c + 0.07, tp), P(b - 0.07, e - 0.07, tp), P(a + 0.07, e - 0.07, tp))} fill={lerp([236, 158, 56], [255, 206, 108], l)} />
            {[[0.22, 0.3], [0.7, 0.2], [0.3, 0.74], [0.78, 0.66], [0.52, 0.16], [0.16, 0.54]].map((q, k) => { const p = P(i + q[0], j + q[1], tp); return <ellipse key={k} cx={p[0]} cy={p[1]} rx={5} ry={2.8} fill="#b86a1c" opacity={0.5} />; })}
            <path d={pg(P(a, c + 0.24, tp), P(a + 0.3, c, tp), P(a + 0.5, c, tp), P(a, c + 0.42, tp))} fill="#fff7d8" opacity={0.28 + gl * 0.7} /><path d={pg(P(a, e, tp), P(a, c, tp), P(b, c, tp))} fill="none" stroke="#ffe7a8" strokeWidth={3} opacity={0.35 + gl * 0.6} />
            <g transform={`translate(${ct[0]} ${ct[1]})`}><ellipse cx={4} cy={6} rx={27} ry={12} fill="#8a4a10" opacity={0.5} /><path d="M-28 0C-20 -17 12 -17 29 -1C12 13 -18 14 -28 0Z" fill={(i + j) % 2 ? '#fff0d2' : '#e8f0b4'} /><path d="M-28 0C-20 -17 12 -17 29 -1C12 13 -18 14 -28 0Z" fill="none" stroke={(i + j) % 2 ? '#d9a868' : '#8fae4a'} strokeWidth={3.4} /><path d="M-17 -3Q2 -10 18 -3" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
          </g>; })}
        {/* bibir dulang depan */}
        <path d={pg(P(-0.4, NY + 0.4, D), P(NX + 0.4, NY + 0.4, D), P(NX + 0.4, NY + 0.4, -16), P(-0.4, NY + 0.4, -16))} fill="#e8b868" /><path d={pg(P(NX + 0.4, -0.4, D), P(NX + 0.4, NY + 0.4, D), P(NX + 0.4, NY + 0.4, -16), P(NX + 0.4, -0.4, -16))} fill="#b5813c" />
      </svg>
    </AbsoluteFill>
  );
};
