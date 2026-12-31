import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Lapisan grafik: gelombang otak dari pantas dan gelap di atas hingga perlahan dan dalam di bawah, bergerak seperti laut. */
const R = mulberry32(162);
const L = [{y: 330, a: 15, n: 26, v: 9, c: ['#ffd7a0', '#f3a67e']}, {y: 425, a: 27, n: 15, v: 6, c: ['#f59b8c', '#dd7389']}, {y: 530, a: 44, n: 9, v: 4, c: ['#c871a0', '#9c529a']}, {y: 650, a: 66, n: 5, v: 3, c: ['#7a56ac', '#57429a']}, {y: 790, a: 88, n: 3, v: 2, c: ['#45408f', '#2d2f78']}, {y: 950, a: 104, n: 2, v: 1, c: ['#23296a', '#141a4c']}];
const ST = Array.from({length: 80}, () => ({x: R() * W, y: R() * 300, r: 0.8 + R() * 2, p: R()}));
export const D162SleepStages: React.FC = () => {
  const t = useT();
  const f = (i: number, x: number) => { const l = L[i], u = x / W, m = 0.72 + 0.28 * Math.sin(TAU * (u * 1 - t + i * 0.17)); return l.y - l.a * m * (Math.sin(TAU * (l.n * u - l.v * t)) + 0.32 * Math.sin(TAU * (l.n * 2 * u - (l.v + 1) * t + i * 0.3))); };
  const path = (i: number, o = 0) => { let d = ''; const s = i < 2 ? 6 : 12; for (let x = -12; x <= W + 12; x += s) d += `${x < 0 && !d ? 'M' : 'L'}${x} ${(f(i, x) + o).toFixed(1)}`; return d; };
  return (
    <AbsoluteFill style={{background: '#fff1dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6e6" /><stop offset="0.35" stopColor="#ffe3bf" /></linearGradient>
          {L.map((l, i) => <linearGradient key={i} id={`g${i}`} gradientUnits="userSpaceOnUse" x1="0" y1={l.y - l.a} x2="0" y2={l.y + 220}><stop offset="0" stopColor={l.c[0]} /><stop offset="1" stopColor={l.c[1]} /></linearGradient>)}
          <radialGradient id="sn"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#fff4d8" /><stop offset="0.32" stopColor="#ffe9bd" stopOpacity="0.55" /><stop offset="1" stopColor="#ffe9bd" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={1500} cy={250} r={330} fill="url(#sn)" />
        {ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#f0a987" opacity={0.3 * pulse(t, s.p, 0.14)} />)}
        {L.map((l, i) => <g key={i}>
          <path d={`${path(i, 16)}V1100H-12Z`} fill="#3a1f58" opacity={0.12} /><path d={`${path(i)}V1100H-12Z`} fill={`url(#g${i})`} /><path d={path(i)} stroke="#fff" strokeWidth={5 + i * 0.6} fill="none" opacity={0.75 - i * 0.07} strokeLinejoin="round" />
          {i > 1 && [26, 50].map((o) => <path key={o} d={path(i, o)} stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.13} />)}
          {/* pelampung cahaya menunggang setiap lapisan */}
          {(() => { const x = ((0.12 + i * 0.29 + t) % 1) * (W + 160) - 80, y = f(i, Math.min(W, Math.max(0, x))); return <g transform={`translate(${x} ${y - 10})`}><circle r={26 + i * 3} fill="#fff" opacity={0.25} /><circle r={12 + i * 1.5} fill="#fffaf0" /></g>; })()}
        </g>)}
        {Array.from({length: 26}, (_, i) => { const u = (i * 0.618 + t) % 1; return <circle key={i} cx={(i * 283) % W} cy={1060 - u * 190} r={1.5 + (i % 3) * 1.2} fill="#cfd6ff" opacity={0.6 * Math.sin(Math.PI * u)} />; })}
        <g transform={`translate(${W * 0.5 + 200} 985) rotate(${6 * Math.sin(TAU * t)})`}><path d="M8 -46A48 48 0 1 0 46 14A40 40 0 0 1 8 -46Z" fill="#ffe9b0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
