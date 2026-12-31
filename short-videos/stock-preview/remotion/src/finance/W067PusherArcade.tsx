import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mesin tolak syiling arked: rak ungu bergerak ke depan dan belakang, timbunan syiling bergeser dan jatuh dari tepi. */
const r = mulberry32(167);
const mk = (n: number, d: number) => { const o: {x: number; d: number; p: number; c: number}[] = []; for (let j = 0; j < n; j++) for (let i = 0; i < 15; i++) o.push({x: -850 + i * 122 + (j % 2) * 61 + (r() - 0.5) * 30, d: j * d + (r() - 0.5) * 14, p: r(), c: r()}); return o; };
const UP = mk(4, 50), LO = mk(4, 78), FA = Array.from({length: 9}, (_, i) => ({x: -760 + i * 190 + (r() - 0.5) * 80, p: (i * 0.37) % 1}));
const persp = (x: number, d: number, y: number) => { const k = 0.7 + d * 0.00105; return [960 + x * k, y + d * 0.55, k]; };
const Coin: React.FC<{x: number; y: number; k: number; c?: number; o?: number}> = ({x, y, k, c = 0.5, o = 1}) => <g transform={`translate(${x} ${y}) scale(${k})`} opacity={o}><path d="M-62 0V13A62 29 0 0 0 62 13V0Z" fill="#9a5a10" /><ellipse rx={62} ry={29} fill={c > 0.75 ? '#ffdf7a' : '#f8bf3a'} /><ellipse rx={45} ry={20} fill="none" stroke="#c07c18" strokeWidth={5} /><ellipse rx={18} ry={8} fill="#d9962a" /><path d="M-48 -8A52 24 0 0 1 -14 -24" stroke="#fff8d6" strokeWidth={6} strokeLinecap="round" fill="none" /></g>;
export const W067PusherArcade: React.FC = () => {
  const t = useT(), ps = 46 * wave(t, 4);
  // syiling maju mengikut gerakan rak (berkala: satu baris setiap denyut, 4 denyut setiap pusingan)
  const f = (t * 4) % 1, e = Math.floor(t * 4) + (f < 0.75 ? 0.5 - 0.5 * Math.cos((f / 0.75) * Math.PI) : 1);
  const pos = (d: number, row: number, st: number) => (((d + e * st) % (row * st)) + row * st) % (row * st);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1c0b3f 0%, #3d1468 40%, #7a1f86 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w67s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f4be0" /><stop offset="1" stopColor="#5a21a8" /></linearGradient><linearGradient id="w67e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7ad9" /><stop offset="1" stopColor="#c22a9a" /></linearGradient><linearGradient id="w67l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b2fa8" /><stop offset="1" stopColor="#2a1670" /></linearGradient>
          <radialGradient id="w67g"><stop offset="0" stopColor="#ffe9a0" stopOpacity=".9" /><stop offset="1" stopColor="#ff9adf" stopOpacity="0" /></radialGradient>
        </defs>
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M960 330L${-400 + i * 194} -40h97Z`} fill="#ff7ad9" opacity={0.08 + 0.05 * wave(t, 3, i / 7)} />)}
        <path d="M250 330H1670L1740 480H180Z" fill="#2c0f58" />
        {Array.from({length: 19}, (_, i) => { const b = 0.5 + 0.5 * wave(t, 5, -i / 5); return <g key={i} transform={`translate(${150 + i * 90} ${286})`}><circle r={50} fill="url(#w67g)" opacity={b * 0.8} /><circle r={15} fill={b > 0.5 ? '#fff6cf' : '#b86ad9'} /></g>; })}<path d="M90 322H1830" stroke="url(#w67e)" strokeWidth={18} strokeLinecap="round" />
        {(() => { const y = 400 + ps * 0.55; const a = persp(-1000, 0, y), b = persp(1000, 0, y), c = persp(1000, 200, y), d = persp(-1000, 200, y); return <g><path d={`M${a[0]} ${a[1] - 40}L${b[0]} ${b[1] - 40}L${c[0]} ${c[1]}L${d[0]} ${d[1]}Z`} fill="url(#w67s)" />
          {UP.map((q, i) => { const dd = pos(q.d, 4, 50), p = persp(q.x, dd, y - 8); return {i, q, p, dd}; }).sort((m, n) => m.dd - n.dd).map(({i, q, p, dd}) => <Coin key={i} x={p[0]} y={p[1]} k={p[2] * Math.min(1, dd / 26)} c={q.c} />)}
          <path d={`M${d[0]} ${d[1]}L${c[0]} ${c[1]}V${c[1] + 66}H${d[0]}Z`} fill="url(#w67e)" /><path d={`M${d[0]} ${d[1] + 8}H${c[0]}`} stroke="#ffd0f2" strokeWidth={7} />{Array.from({length: 16}, (_, i) => <path key={i} d={`M${70 + i * 120} ${d[1] + 24}l34 26h-68Z`} fill="#ffe27a" opacity={0.85} />)}</g>; })()}
        <path d="M10 590H1910L1960 868H-40Z" fill="url(#w67l)" /><path d={`M10 590H1910L1916 ${612 + ps * 0.4}H4Z`} fill="#150638" opacity={0.6} />
        {(() => { const y = 596; return LO.map((q, i) => { const dd = pos(q.d, 4, 78), p = persp(q.x * 1.06, dd * 1.45 + 150, y - 66), en = Math.min(1, dd / 30); return {i, q, p, dd, en}; }).sort((m, n) => m.dd - n.dd).map(({i, q, p, en}) => <Coin key={i} x={p[0]} y={p[1]} k={p[2] * en} c={q.c} />); })()}
        <path d="M-40 866H1960V914H-40Z" fill="url(#w67e)" /><path d="M-40 872H1960" stroke="#ffd0f2" strokeWidth={8} />
        {FA.map((q, i) => { const u = (t * 3 + q.p) % 1, y = 850 + 300 * u * u + 20 * u; return <g key={i} transform={`translate(${960 + q.x * 1.12} ${y}) rotate(${u * 200 - 40})`}><Coin x={0} y={0} k={1.12 * Math.min(1, u * 6)} c={i % 2} /></g>; })}
        <path d="M-40 1010H1960V1090H-40Z" fill="#12052e" /><path d="M-40 1010H1960" stroke="#8f4be0" strokeWidth={8} />
        {[[260, 640], [900, 560], [1500, 700], [1200, 470], [600, 760]].map(([x, y], i) => { const k = Math.max(0, wave(t, 3, i * 0.21)) ** 4; return <path key={i} transform={`translate(${x} ${y}) scale(${k * 1.6})`} d="M0 -34L7 -7L34 0L7 7L0 34L-7 7L-34 0L-7 -7Z" fill="#fff" />; })}
        <path d="M60 340L-60 1010M1860 340L1980 1010" stroke="#fff" strokeWidth={9} opacity={0.35} /><path d={`M300 340L150 1000h110L400 340Z`} fill="#fff" opacity={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
