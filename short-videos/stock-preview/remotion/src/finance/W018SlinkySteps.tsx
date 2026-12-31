import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Spring mainan menuruni bar carta seperti tangga; kamera mengikut, lima langkah setiap pusingan. */
const N = 30, SX = 300, SY = 150, K = 5, COL = ['#8fd6c1', '#f7c59f', '#a9c7f0', '#f3a7b5', '#d9c3f2'];
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
export const W018SlinkySteps: React.FC = () => {
  const t = useT(), k = t * K, st = Math.floor(k), f = k - st, cam = st + f;
  const X = (i: number) => 760 + (i - cam) * SX, Y = (i: number) => 560 + (i - cam) * SY;
  const sQ = ez(f / 0.62), sP = ez((f - 0.38) / 0.62), ax = X(st), ay = Y(st);
  const rings = Array.from({length: N}, (_, i) => {
    const u = i / (N - 1), s = sP + (sQ - sP) * (u * 0.6 + 0.4 * u * u * (3 - 2 * u)), a = Math.PI * s, stA = i * 6.2, stB = (N - 1 - i) * 6.2;
    const x = ax + SX * (0.5 - 0.5 * Math.cos(a)), y = ay + SY * s - Math.sin(a) * 270 * (0.4 + 0.6 * Math.max(0.0, Math.sin(Math.PI * Math.min(1, (sQ - sP) * 0.5 + 0.5)))) - (stA * (1 - s) + stB * s) * (0.35 + 0.65 * (1 - (sQ - sP))) - 12;
    return {x, y, a: s * 180, i, u};
  });
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg, #fdf0e6 0%, #fbdcd3 55%, #f3c6cd 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          {COL.map((c, i) => <linearGradient key={c} id={'w18c' + i} x1="0" x2="1"><stop offset="0" stopColor={c} /><stop offset=".6" stopColor={c} /><stop offset="1" stopColor="#fff" stopOpacity=".0" /></linearGradient>)}
          <linearGradient id="w18v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".32" /><stop offset=".3" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#7a4a66" stopOpacity=".28" /></linearGradient>
          <radialGradient id="w18s"><stop offset="0" stopColor="#6b3a55" stopOpacity=".5" /><stop offset="1" stopColor="#6b3a55" stopOpacity="0" /></radialGradient>
          <linearGradient id="w18r" x1="0" x2="1"><stop offset="0" stopColor="#c42a30" /><stop offset=".5" stopColor="#ff6a58" /><stop offset="1" stopColor="#c42a30" /></linearGradient>
        </defs>
        {Array.from({length: 7}, (_, i) => { const x = ((i * 380 - t * 2660) % 2660 + 2660) % 2660 - 300, y = 130 + ((i * 167) % 330); return <g key={i} opacity={0.6}><circle cx={x} cy={y} r={34 + (i % 3) * 22} fill="none" stroke="#fff" strokeWidth={12} /><circle cx={x + 190} cy={y + 150} r={10} fill="#fff" /></g>; })}
        {Array.from({length: 11}, (_, q) => { const i = st - 3 + q, c = ((i % K) + K) % K, x = X(i), y = Y(i); return (
          <g key={i}>
            <path d={`M${x + 122} ${y}l46 -34V1200h-46Z`} fill={COL[c]} /><path d={`M${x + 122} ${y}l46 -34V1200h-46Z`} fill="#7a4a66" opacity={0.3} />
            <path d={`M${x - 122} ${y}l46 -34h244l-46 34Z`} fill={COL[c]} /><path d={`M${x - 122} ${y}l46 -34h244l-46 34Z`} fill="#fff" opacity={0.42} />
            <rect x={x - 122} y={y} width={244} height={Math.max(0, 1210 - y)} fill={COL[c]} /><rect x={x - 122} y={y} width={244} height={Math.max(0, 1210 - y)} fill="url(#w18v)" />
          </g>); })}
        <ellipse cx={ax + 14} cy={ay - 14} rx={122} ry={20} fill="url(#w18s)" opacity={1 - sP} /><ellipse cx={ax + SX + 14} cy={ay + SY - 14} rx={122} ry={20} fill="url(#w18s)" opacity={sQ} />
        {[...rings].sort((a, b) => (sP > 0.5 ? b.i - a.i : a.i - b.i)).map((q) => <g key={q.i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`}><ellipse rx={92} ry={27} fill="none" stroke="#8d1822" strokeWidth={9} /><ellipse rx={92} ry={27} fill="none" stroke="url(#w18r)" strokeWidth={7.5} /><path d="M-86 -9A92 27 0 0 1 -60 -20M86 9A92 27 0 0 1 60 20" stroke="#ffd6cb" strokeWidth={3.4} fill="none" strokeLinecap="round" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
