// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const K = 6.3, DX = 1100, DY = 560, r = mulberry32(5), ST = rg(90, () => [r() * 6400 - 2400, r() * 2500 - 2000, 2 + r() * 4]);
const P = [{sky: ['#3c2a6b', '#c45c7c', '#ffb36b'], sun: '#ffe2a6', d: ['#b65a5e', '#d9774f', '#ef9a55', '#f7b66a'], f: '#3b2150'}, {sky: ['#0d1440', '#2c3a86', '#6f6bc0'], sun: '#f3f1ff', d: ['#3a3f8c', '#4b4fa3', '#625fb8', '#7d76cf'], f: '#f0c987'}];
const Scene = ({p, k}) => <g>
  <rect x={-3000} y={-2600} width={8000} height={3400} fill={`url(#s${k})`} />
  {k === 1 && ST.map((s, i) => <circle key={i} cx={s[0]} cy={s[1] * 0.9} r={s[2]} fill="#fff" opacity={0.8} />)}
  <circle cx={470} cy={430} r={k ? 74 : 120} fill={p.sun} /><circle cx={470} cy={430} r={k ? 120 : 190} fill={p.sun} opacity={0.18} />
  <path d="M-3000 690C-1400 560 -600 690 100 640S900 600 1300 660S2400 560 5000 680V4000H-3000Z" fill={p.d[0]} />
  <path d="M-3000 760C-1200 700 -200 720 500 700S1400 780 2100 700S3600 760 5000 720V4000H-3000Z" fill={p.d[1]} />
  <path d="M500 700C900 690 1000 800 1500 1000L1100 1400L-400 1300C300 900 300 760 500 700Z" fill="#000" opacity={0.1} />
  <path d="M-3000 900C-1000 760 -300 900 400 840S1500 740 2200 850S4000 800 5000 900V4000H-3000Z" fill={p.d[2]} />
  <path d="M-3000 1120C-900 900 0 1060 800 980S1800 960 2500 1060S4200 980 5000 1100V4000H-3000Z" fill={p.d[3]} />
  {rg(6, (i) => <path key={i} d={`M${-200 + i * 60} ${1030 + i * 44}C${500} ${960 + i * 52} ${900} ${1060 + i * 40} ${1900 - i * 40} ${1010 + i * 46}`} stroke="#fff" strokeWidth={4} opacity={0.14} fill="none" />)}
  <path d={`M${DX - 224} 808L${DX + 224} 808L${DX - 300} 1010L${DX - 760} 960Z`} fill="#000" opacity={0.2} />
</g>;
/** pintu di padang pasir, di dalamnya pintu sama tanpa henti: zum masuk tanpa henti (Droste). */
export const Z0802DuneDoorways: React.FC = () => {
  const t = useT();
  const z = K ** (2 * t);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>{P.map((p, k) => <LG key={k} id={`s${k}`} u={[0, -500, 0, 700]} s={p.sky.map((q, i) => [i / 2, q])} />)}<clipPath id="o"><path d={`M${DX - 180} 806V430A180 180 0 0 1 ${DX + 180} 430V806Z`} /></clipPath></defs>
        {(() => { const lvl = (n) => { const k = n % 2, p = P[k]; return <g transform={n ? `translate(${DX} ${DY}) scale(${1 / K}) translate(${-DX} ${-DY})` : undefined}>
          <Scene p={p} k={k} />
          <path d={`M${DX - 222} 812V430A222 222 0 0 1 ${DX + 222} 430V812Z`} fill={p.f} /><path d={`M${DX - 222} 812V430A222 222 0 0 1 ${DX} 208V230A200 200 0 0 0 ${DX - 200} 430V812Z`} fill="#fff" opacity={0.25} />
          {n < 5 && <g clipPath="url(#o)">{lvl(n + 1)}</g>}
          <path d={`M${DX - 180} 806V430A180 180 0 0 1 ${DX + 180} 430V806`} fill="none" stroke="#000" strokeWidth={10} opacity={0.3} />
          <path d={`M${DX - 250} 806h500v26h-500Z`} fill={p.f} /><path d={`M${DX - 250} 806h500v7h-500Z`} fill="#fff" opacity={0.35} />
        </g>; }; return <g transform={`translate(${DX} ${DY}) scale(${z}) translate(${-DX} ${-DY})`}>{lvl(0)}</g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
