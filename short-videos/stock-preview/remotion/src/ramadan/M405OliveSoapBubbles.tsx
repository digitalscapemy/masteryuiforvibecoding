import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kiub sabun minyak zaitun bertindan, buih naik dan pecah. Pastel, rasa 3D lembut. */
const R = mulberry32(31);
const BUB = Array.from({length: 24}, (_, i) => ({x: 180 + R() * 900 + (i % 5 === 0 ? 500 : 0), r: 24 + R() * R() * 84, p: R(), k: 1 + (i % 2), top: 80 + R() * 330, w: 20 + R() * 46, ph: R(), h: R() * 360}));
const FOAM = Array.from({length: 64}, () => { const u = R(); return {x: 150 + u * 960, y: 868 + R() * 44 - 46 * Math.sin(Math.PI * u) * R(), r: 16 + R() * 42, p: R(), k: 1 + Math.floor(R() * 2)}; }).sort((a, b) => a.y - b.y);
const Cube: React.FC<{x: number; y: number; s: number; r: number; hue: number}> = ({x, y, s, r, hue}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-150 -118Q-150 -140 -128 -140L-70 -206Q-60 -216 -40 -216H186Q214 -216 206 -196L148 -132Q140 -118 128 -118Z" fill={`hsl(${hue} 46% 78%)`} />
    <path d="M126 -140L188 -210Q212 -224 212 -196V22Q212 40 200 54L144 122Q128 138 128 110Z" fill={`hsl(${hue} 34% 52%)`} />
    <rect x={-150} y={-142} width={284} height={284} rx={30} fill={`url(#c${hue})`} />
    <rect x={-150} y={-142} width={284} height={284} rx={30} fill="url(#cs)" />
    <g transform="translate(-8 0)" fill="none" stroke={`hsl(${hue} 36% 46%)`} strokeWidth={9} strokeLinejoin="round"><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 56 : 86; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} /><circle r={30} /></g>
    <g transform="translate(-5 4)" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5}><path d={Array.from({length: 16}, (_, i) => { const a = (i * TAU) / 16, q = i % 2 ? 56 : 86; return `${i ? 'L' : 'M'}${Math.cos(a) * q} ${Math.sin(a) * q}`; }).join('') + 'Z'} /><circle r={30} /></g>
    <path d="M-132 -104Q-130 -124 -108 -126H60" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.65} />
  </g>
);
const Bubble: React.FC<{x: number; y: number; r: number; h: number; o: number; sq: number}> = ({x, y, r, h, o, sq}) => (
  <g transform={`translate(${x} ${y}) scale(${r * (1 + sq)} ${r * (1 - sq)})`} opacity={o}>
    <circle r={1} fill="url(#bb)" /><g transform={`rotate(${h})`}><circle r={0.955} fill="none" stroke="url(#ir)" strokeWidth={0.09} opacity={0.8} /></g>
    <path d="M-0.72 -0.28A0.78 0.78 0 0 1 -0.2 -0.74" stroke="#fff" strokeWidth={0.13} strokeLinecap="round" fill="none" /><circle cx={0.44} cy={0.52} r={0.08} fill="#fff" opacity={0.9} />
  </g>
);
export const M405OliveSoapBubbles: React.FC = () => {
  const t = useT(), b = (k: number, p: number) => wave(t, k, p);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9d8" /><stop offset="0.55" stopColor="#ffd3bd" /><stop offset="1" stopColor="#f4b7a4" /></linearGradient>
          {[78, 62, 70].map((h) => <linearGradient key={h} id={`c${h}`} x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor={`hsl(${h} 52% 80%)`} /><stop offset="1" stopColor={`hsl(${h} 38% 60%)`} /></linearGradient>)}
          <radialGradient id="cs" cx="0.3" cy="0.25" r="0.9"><stop offset="0" stopColor="#fff" stopOpacity={0.4} /><stop offset="0.6" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#4a5a1c" stopOpacity={0.25} /></radialGradient>
          <radialGradient id="bb" cx="0.38" cy="0.32" r="0.72"><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="0.62" stopColor="#fff" stopOpacity={0.1} /><stop offset="0.9" stopColor="#ffd7f0" stopOpacity={0.38} /><stop offset="1" stopColor="#fff" stopOpacity={0.75} /></radialGradient>
          <linearGradient id="ir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8fe3ff" /><stop offset="0.35" stopColor="#ffb0e2" /><stop offset="0.65" stopColor="#fff2a0" /><stop offset="1" stopColor="#9dffc9" /></linearGradient>
          <radialGradient id="fo" cx="0.38" cy="0.3" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.7" stopColor="#fff6f0" /><stop offset="1" stopColor="#f2c9ba" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff8f1" /><stop offset="1" stopColor="#e7b9a6" /></linearGradient>
          <radialGradient id="ds"><stop offset="0" stopColor="#8d4a38" stopOpacity={0.5} /><stop offset="1" stopColor="#8d4a38" stopOpacity={0} /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <circle cx={620} cy={520} r={470} fill="#fff3e8" opacity={0.6} /><path d="M1180 1080V520C1180 330 1360 280 1480 180C1600 280 1780 330 1780 520V1080Z" fill="#ffe3d2" opacity={0.55} />
        <path d={`M0 890H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 891H${W}`} stroke="#fff" strokeWidth={5} />
        <ellipse cx={640} cy={925} rx={640} ry={54} fill="url(#ds)" />
        <Cube x={430} y={770} s={0.98} r={0} hue={78} /><Cube x={792} y={778} s={0.92} r={3} hue={62} />
        <Cube x={600} y={496 + 5 * b(1, 0)} s={0.86} r={-8 + b(1, 0.1) * 1.6} hue={70} />
        {/* dahan zaitun */}
        <g transform={`translate(1010 890) rotate(${b(1, 0.2) * 1.5})`}>
          <path d="M-40 0C60 -30 200 -30 330 -96" stroke="#7f6a3a" strokeWidth={10} fill="none" strokeLinecap="round" />
          {[[20, -14, -60], [60, -22, 40], [110, -26, -50], [150, -30, 34], [205, -44, -46], [250, -58, 28], [300, -80, -40], [330, -96, 0]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + b(2, i * 0.13) * 4})`}><path d="M0 0C26 -22 74 -24 108 0C74 18 28 18 0 0Z" fill={i % 2 ? '#8fa65a' : '#6f8a45'} /><path d="M4 0H96" stroke="#d3e0a6" strokeWidth={3} /></g>)}
          {[[90, 12], [180, 0], [236, -14]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={24} ry={30} fill={['#5b6b2c', '#7d8f3a', '#4c4a35'][i]} transform={`rotate(20 ${x} ${y})`} /><ellipse cx={x - 8} cy={y - 10} rx={6} ry={9} fill="#fff" opacity={0.55} /></g>)}
        </g>
        {FOAM.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.r * (1 + 0.13 * b(f.k, f.p))} fill="url(#fo)" />)}
        {BUB.map((q, i) => {
          const p = (t * q.k + q.p) % 1, y = 880 + (q.top - 880) * p, x = q.x + wave(t, 2, q.ph) * q.w, gr = Math.min(1, p / 0.14), pop = Math.max(0, (p - 0.94) / 0.06);
          return pop > 0
            ? <g key={i} transform={`translate(${x} ${y})`} opacity={1 - pop}>{Array.from({length: 10}, (_, k) => { const a = (k * TAU) / 10; return <circle key={k} cx={Math.cos(a) * q.r * (1 + pop * 0.7)} cy={Math.sin(a) * q.r * (1 + pop * 0.7)} r={6 * (1 - pop * 0.7)} fill="#fff" />; })}</g>
            : <Bubble key={i} x={x} y={y} r={q.r * gr * gr * (3 - 2 * gr)} h={q.h + t * 360} o={1} sq={0.04 * wave(t, 4, q.ph)} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
